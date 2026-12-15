// @ts-check
/**
 * Notifies IndexNow engines (Bing and others) about pages changed since the
 * last successful production deploy.
 *
 *   node scripts/submit-indexnow.mjs               submit (CI, after deploy)
 *   node scripts/submit-indexnow.mjs --dry-run     plan against the live site, send nothing
 *   node scripts/submit-indexnow.mjs --check-build check dist/ offline, send nothing
 *
 * Environment:
 *   CURRENT_SHA      commit being deployed (defaults to HEAD)
 *   BASE_SHA         compare against this commit instead of the last successful deploy
 *   INDEXNOW_FULL    "true" submits every sitemap URL
 *   GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_WORKFLOW_REF, GITHUB_REF_NAME
 *                    used to find the last successful run of this workflow
 *
 * Every failure exits non-zero with a GitHub error annotation and a job
 * summary, so a missed submission can never pass unnoticed.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFile, readFile } from 'node:fs/promises';
import {
  collectSitemapUrls,
  errorMessage,
  fetchWithRetry,
  isSearchFacing,
  KEY_PATTERN,
  parseNameStatus,
  parseSitemap,
  planSubmission,
  submitUrls,
} from './lib/indexnow.mjs';

const site = new URL('https://suprabhat-dev.com/');
const sitemapIndexUrl = new URL('/sitemap-index.xml', site).href;
const keyLocation = new URL('/indexnow-key.txt', site).href;
const userAgent = 'suprabhat-dev-indexnow/2.0';

const args = new Set(process.argv.slice(2));
const checkBuild = args.has('--check-build');
const dryRun = args.has('--dry-run');
const env = process.env;

/** @type {string[]} */
const summary = [];

/** @param {string} value */
const escapeAnnotation = (value) =>
  value.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');

/**
 * @param {'notice' | 'warning' | 'error'} level
 * @param {string} message
 */
function annotate(level, message) {
  if (env.GITHUB_ACTIONS === 'true') {
    console.log(`::${level} title=IndexNow::${escapeAnnotation(message)}`);
  } else {
    console[level === 'error' ? 'error' : 'log'](
      `${level.toUpperCase()}: ${message}`,
    );
  }
}

async function writeSummary() {
  if (!env.GITHUB_STEP_SUMMARY || summary.length === 0) return;
  await appendFile(
    env.GITHUB_STEP_SUMMARY,
    `## IndexNow\n\n${summary.join('\n')}\n`,
  );
}

/** @param {string} sha */
const isFullSha = (sha) => /^[0-9a-f]{40}$/i.test(sha);

/** @param {string[]} gitArgs */
const git = (gitArgs) =>
  execFileSync('git', gitArgs, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();

/**
 * @param {string} ancestor
 * @param {string} descendant
 */
function isAncestor(ancestor, descendant) {
  const result = spawnSync(
    'git',
    ['merge-base', '--is-ancestor', ancestor, descendant],
    {
      stdio: 'ignore',
    },
  );
  // 0 = ancestor, 1 = not an ancestor, anything else = commit not in history.
  return result.status === 0;
}

/**
 * Fetches text with retries and a cache-busting query, so the CDN cannot
 * hand back the sitemap or key from before this deploy.
 *
 * @param {string} url
 * @param {string} cacheKey
 */
async function fetchLiveText(url, cacheKey) {
  const requestUrl = new URL(url);
  requestUrl.searchParams.set('indexnow', cacheKey);
  const response = await fetchWithRetry({
    fetchImpl: fetch,
    url: requestUrl.href,
    init: { headers: { 'user-agent': userAgent, 'cache-control': 'no-cache' } },
    onRetry: ({ attempt, delayMs, reason }) =>
      console.log(
        `Retrying ${url} after ${reason} (attempt ${attempt}, waiting ${delayMs} ms).`,
      ),
  });
  if (!response.ok) {
    throw new Error(`GET ${url} returned HTTP ${response.status}.`);
  }
  return response.text();
}

/** Reads the key and checks its format. */
async function readRepoKey() {
  const key = (
    await readFile(
      new URL('../public/indexnow-key.txt', import.meta.url),
      'utf8',
    )
  ).trim();
  if (!KEY_PATTERN.test(key)) {
    throw new Error(
      'public/indexnow-key.txt does not hold a valid IndexNow key (8-128 letters, digits or hyphens).',
    );
  }
  return key;
}

/**
 * Last successful run of this workflow on this branch whose commit is an
 * ancestor of the current one. Using it (instead of the push's "before"
 * commit) covers runs that were cancelled or failed before submitting.
 *
 * @param {string} current
 * @returns {Promise<{ sha?: string, note: string }>}
 */
async function findBaseCommit(current) {
  if (env.BASE_SHA) {
    if (!isFullSha(env.BASE_SHA))
      throw new Error('BASE_SHA must be a full commit SHA.');
    return { sha: env.BASE_SHA, note: 'BASE_SHA was set explicitly' };
  }
  const {
    GITHUB_TOKEN,
    GITHUB_REPOSITORY,
    GITHUB_WORKFLOW_REF,
    GITHUB_REF_NAME,
  } = env;
  if (
    !GITHUB_TOKEN ||
    !GITHUB_REPOSITORY ||
    !GITHUB_WORKFLOW_REF ||
    !GITHUB_REF_NAME
  ) {
    return {
      note: 'not running in GitHub Actions, so no earlier deploy is known',
    };
  }
  const workflowFile = GITHUB_WORKFLOW_REF.match(
    /\.github\/workflows\/([^@]+)@/,
  )?.[1];
  if (!workflowFile)
    throw new Error(
      `Cannot read the workflow file from GITHUB_WORKFLOW_REF: ${GITHUB_WORKFLOW_REF}`,
    );
  const api = new URL(
    `/repos/${GITHUB_REPOSITORY}/actions/workflows/${encodeURIComponent(workflowFile)}/runs`,
    env.GITHUB_API_URL ?? 'https://api.github.com',
  );
  api.searchParams.set('branch', GITHUB_REF_NAME);
  api.searchParams.set('status', 'success');
  api.searchParams.set('per_page', '50');

  const response = await fetchWithRetry({
    fetchImpl: fetch,
    url: api.href,
    init: {
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${GITHUB_TOKEN}`,
        'x-github-api-version': '2022-11-28',
        'user-agent': userAgent,
      },
    },
  });
  if (!response.ok) {
    throw new Error(
      `GitHub API returned HTTP ${response.status} while listing earlier deploys.`,
    );
  }
  const data =
    /** @type {{ workflow_runs?: Array<{ head_sha?: unknown, html_url?: unknown }> }} */ (
      await response.json()
    );
  for (const run of data.workflow_runs ?? []) {
    const sha = typeof run.head_sha === 'string' ? run.head_sha : '';
    if (!isFullSha(sha) || sha === current) continue;
    if (isAncestor(sha, current)) {
      return { sha, note: `last successful deploy ${sha.slice(0, 7)}` };
    }
  }
  return { note: 'no earlier successful deploy is an ancestor of this commit' };
}

/**
 * Offline check of the build: the sitemap the live run will read is valid.
 *
 * @param {string} key
 */
async function runBuildCheck(key) {
  const dist = new URL('../dist/', import.meta.url);
  const builtKey = (
    await readFile(new URL('indexnow-key.txt', dist), 'utf8')
  ).trim();
  if (builtKey !== key)
    throw new Error(
      'dist/indexnow-key.txt does not match public/indexnow-key.txt.',
    );

  /** @param {string} url */
  const readFromDist = (url) => {
    const { pathname } = new URL(url);
    return readFile(new URL(`.${pathname}`, dist), 'utf8');
  };
  const urls = await collectSitemapUrls({
    rootUrl: sitemapIndexUrl,
    site,
    fetchText: readFromDist,
  });
  if (!urls.includes(site.href))
    throw new Error(`The sitemap does not list the homepage ${site.href}.`);

  // Every hreflang alternate must itself be listed, or a locale is missing.
  const listed = new Set(urls);
  const index = parseSitemap(await readFromDist(sitemapIndexUrl));
  const sitemapFiles = index.kind === 'index' ? index.locs : [sitemapIndexUrl];
  const missing = new Set();
  for (const file of sitemapFiles) {
    const xml = await readFromDist(file);
    for (const [, href = ''] of xml.matchAll(
      /<xhtml:link\b[^>]*\bhref="([^"]+)"/g,
    )) {
      if (!listed.has(href)) missing.add(href);
    }
  }
  if (missing.size > 0) {
    throw new Error(
      `hreflang alternates missing from the sitemap: ${[...missing].join(', ')}`,
    );
  }
  console.log(
    `Build check passed: ${urls.length} sitemap URLs, homepage listed, every hreflang alternate listed.`,
  );
}

async function main() {
  const key = await readRepoKey();
  if (checkBuild) {
    await runBuildCheck(key);
    return;
  }

  const current = env.CURRENT_SHA || git(['rev-parse', 'HEAD']);
  if (!isFullSha(current))
    throw new Error('CURRENT_SHA must be a full commit SHA.');
  const full = env.INDEXNOW_FULL === 'true';

  /** @type {import('./lib/indexnow.mjs').FileChange[]} */
  let changes = [];
  let forceFull = full;
  let baseNote = full ? 'full resubmission was requested' : '';
  if (!full) {
    let base;
    try {
      base = await findBaseCommit(current);
    } catch (error) {
      base = {
        note: `could not list earlier deploys (${errorMessage(error)})`,
      };
    }
    baseNote = base.note;
    if (base.sha) {
      changes = parseNameStatus(
        git(['diff', '--name-status', '--no-renames', base.sha, current]),
      );
    } else {
      forceFull = true;
      annotate('warning', `Submitting every sitemap URL: ${base.note}.`);
    }
  }
  summary.push(
    `- Commit: \`${current.slice(0, 7)}\``,
    `- Compared with: ${baseNote}`,
  );

  if (!forceFull && !changes.some(({ path }) => isSearchFacing(path))) {
    const message = `No page-affecting files changed (${changes.length} files compared), so nothing was submitted.`;
    annotate('notice', message);
    summary.push(`- Result: ${message}`);
    return;
  }

  const cacheKey = current.slice(0, 12);
  const liveKey = (await fetchLiveText(keyLocation, cacheKey)).trim();
  if (liveKey !== key) {
    throw new Error(
      `The live key at ${keyLocation} does not match public/indexnow-key.txt, so engines would reject the submission.`,
    );
  }

  const sitemapUrls = await collectSitemapUrls({
    rootUrl: sitemapIndexUrl,
    site,
    fetchText: (url) => fetchLiveText(url, cacheKey),
  });
  const plan = planSubmission({ changes, sitemapUrls, site, full: forceFull });
  summary.push(
    `- Mode: ${plan.mode} (${sitemapUrls.length} URLs in the live sitemap)`,
  );
  if (plan.skipped.length > 0) {
    annotate(
      'warning',
      `Skipped ${plan.skipped.length} URL(s) not in the sitemap (drafts?): ${plan.skipped.join(', ')}`,
    );
    summary.push(`- Skipped, not in the sitemap: ${plan.skipped.length}`);
  }
  if (plan.urls.length === 0) {
    const message =
      'Only unpublished blog drafts changed, so nothing was submitted.';
    annotate('notice', message);
    summary.push(`- Result: ${message}`);
    return;
  }

  if (dryRun) {
    console.log(plan.urls.join('\n'));
    summary.push(
      `- Result: dry run, ${plan.urls.length} URLs would be submitted.`,
    );
    console.log(`Dry run: ${plan.urls.length} URLs would be submitted.`);
    return;
  }

  const results = await submitUrls({
    fetchImpl: fetch,
    host: site.hostname,
    key,
    keyLocation,
    urls: plan.urls,
    onRetry: ({ attempt, delayMs, reason }) =>
      console.log(
        `Retrying IndexNow after ${reason} (attempt ${attempt}, waiting ${delayMs} ms).`,
      ),
  });
  for (const { batch, size, status } of results) {
    console.log(`Batch ${batch}: ${size} URLs, HTTP ${status}.`);
    if (status === 202) {
      annotate(
        'notice',
        `Batch ${batch} was accepted while IndexNow is still validating the key (HTTP 202).`,
      );
    }
  }
  const message = `IndexNow accepted ${plan.urls.length} URL(s) in ${results.length} request(s).`;
  annotate('notice', message);
  summary.push(`- Result: ${message}`);
}

try {
  await main();
} catch (error) {
  const message = errorMessage(error);
  annotate('error', message);
  summary.push(`- **Failed:** ${message}`);
  process.exitCode = 1;
} finally {
  await writeSummary().catch((error) => {
    annotate(
      'error',
      `Could not write the job summary: ${errorMessage(error)}`,
    );
    process.exitCode = 1;
  });
}
