// @ts-check
/**
 * IndexNow core: sitemap parsing, change planning and submission.
 *
 * Everything here is pure or takes its I/O (fetch, sleep) as an argument, so
 * every edge case is covered by `scripts/lib/indexnow.test.mjs` without the
 * network. `scripts/submit-indexnow.mjs` wires these functions to git, the
 * live site and the GitHub Actions environment.
 */

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

/** IndexNow accepts at most 10,000 URLs in one request. */
export const MAX_URLS_PER_REQUEST = 10_000;

/** Key format required by the IndexNow protocol. */
export const KEY_PATTERN = /^[A-Za-z0-9-]{8,128}$/;

/**
 * Source paths whose change can alter an indexed page, the sitemap, the key,
 * or the submission logic itself. A change to the submitter resubmits the
 * sitemap, so a fix to this code also repairs earlier missed submissions.
 */
export const SEARCH_FACING_PATTERNS = Object.freeze([
  /^src\/content\//,
  /^src\/data\//,
  /^src\/pages\//,
  /^src\/components\//,
  /^src\/layouts\//,
  /^src\/i18n\//,
  /^src\/config\/site\.ts$/,
  /^astro\.config\.mjs$/,
  /^public\/robots\.txt$/,
  /^public\/indexnow-key\.txt$/,
  /^scripts\/submit-indexnow\.mjs$/,
  /^scripts\/lib\/indexnow\.mjs$/,
]);

/** Blog content collection folder -> URL locale prefix. */
const BLOG_COLLECTIONS = Object.freeze({
  blog: '',
  'blog-es': '/es',
  'blog-ar': '/ar',
});

/**
 * @typedef {{ status: string, path: string }} FileChange
 * @typedef {{ kind: 'index' | 'urlset', locs: string[] }} ParsedSitemap
 * @typedef {'full' | 'sitemap' | 'blog' | 'none'} SubmissionMode
 * @typedef {{ mode: SubmissionMode, urls: string[], skipped: string[] }} SubmissionPlan
 * @typedef {(ms: number) => Promise<void>} Sleep
 */

/** @type {Sleep} */
export const defaultSleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/** @param {string} path */
export const isSearchFacing = (path) =>
  SEARCH_FACING_PATTERNS.some((pattern) => pattern.test(path));

/**
 * Parses `git diff --name-status --no-renames` output. Rename and copy lines
 * (only possible if renames are re-enabled) count as a delete plus an add.
 *
 * @param {string} output
 * @returns {FileChange[]}
 */
export function parseNameStatus(output) {
  /** @type {FileChange[]} */
  const changes = [];
  for (const line of output.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [status = '', first, second] = line.split('\t');
    if (!first) throw new Error(`Unexpected git diff line: ${line}`);
    if (/^[RC]/.test(status) && second) {
      if (status.startsWith('R')) changes.push({ status: 'D', path: first });
      changes.push({ status: 'A', path: second });
    } else {
      changes.push({ status: status.charAt(0), path: first });
    }
  }
  return changes;
}

/**
 * Public URLs for a blog source file, or undefined when the path is not a
 * blog post. The slug is the file path without `.md`, matching the content
 * collections' glob loaders in `src/content.config.ts`.
 *
 * @param {string} sourcePath
 * @param {URL} site
 */
export function blogRouteFor(sourcePath, site) {
  const match = sourcePath.match(/^src\/content\/([^/]+)\/(.+)\.md$/);
  if (!match) return undefined;
  const [, collection = '', sourceSlug = ''] = match;
  if (!Object.hasOwn(BLOG_COLLECTIONS, collection)) return undefined;
  const prefix =
    BLOG_COLLECTIONS[/** @type {keyof typeof BLOG_COLLECTIONS} */ (collection)];
  const slug = sourceSlug.split('/').map(encodeURIComponent).join('/');
  return {
    articleUrl: new URL(`${prefix}/blog/${slug}/`, site).href,
    indexUrl: new URL(`${prefix}/blog/`, site).href,
  };
}

const XML_ENTITIES = Object.freeze({
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
});

/**
 * Decodes the text content of a simple XML element: CDATA, the five named
 * entities and numeric character references.
 *
 * @param {string} raw
 */
export function decodeXmlText(raw) {
  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  if (cdata) return (cdata[1] ?? '').trim();
  return raw
    .replace(/&(#x[0-9a-f]+|#[0-9]+|amp|lt|gt|quot|apos);/gi, (_, entity) => {
      const name = String(entity).toLowerCase();
      if (name.startsWith('#x'))
        return String.fromCodePoint(Number.parseInt(name.slice(2), 16));
      if (name.startsWith('#'))
        return String.fromCodePoint(Number.parseInt(name.slice(1), 10));
      return XML_ENTITIES[/** @type {keyof typeof XML_ENTITIES} */ (name)];
    })
    .trim();
}

/**
 * Reads a sitemap or sitemap index. Each entry must hold exactly one
 * unprefixed `<loc>`; extension tags such as `<lastmod>`, `<image:loc>` and
 * `<xhtml:link>` are allowed around it and ignored.
 *
 * @param {string} xml
 * @returns {ParsedSitemap}
 */
export function parseSitemap(xml) {
  const body = xml.replace(/<!--[\s\S]*?-->/g, '');
  const root = body.match(/<(sitemapindex|urlset)\b/);
  if (!root) {
    throw new Error('Not a sitemap: no <urlset> or <sitemapindex> element.');
  }
  const kind = root[1] === 'sitemapindex' ? 'index' : 'urlset';
  const tag = kind === 'index' ? 'sitemap' : 'url';
  const entryPattern = new RegExp(
    `<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`,
    'g',
  );
  /** @type {string[]} */
  const locs = [];
  for (const [, entry = ''] of body.matchAll(entryPattern)) {
    const found = [...entry.matchAll(/<loc\b[^>]*>([\s\S]*?)<\/loc>/g)];
    if (found.length !== 1) {
      throw new Error(
        `A <${tag}> entry has ${found.length} <loc> elements; expected exactly 1.`,
      );
    }
    const loc = decodeXmlText(found[0]?.[1] ?? '');
    if (!loc) throw new Error(`A <${tag}> entry has an empty <loc>.`);
    locs.push(loc);
  }
  return { kind, locs };
}

/**
 * Normalizes a URL and checks it belongs to the site over HTTPS. Throws for
 * anything IndexNow would reject or that points away from the site.
 *
 * @param {string} raw
 * @param {URL} site
 */
export function normalizeSiteUrl(raw, site) {
  /** @type {URL} */
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`Invalid URL in sitemap: ${raw}`);
  }
  if (url.protocol !== 'https:') {
    throw new Error(`Sitemap URL is not HTTPS: ${raw}`);
  }
  if (url.hostname !== site.hostname || url.port !== site.port) {
    throw new Error(`Sitemap URL is not on ${site.host}: ${raw}`);
  }
  if (url.username || url.password || url.hash) {
    throw new Error(`Sitemap URL has credentials or a fragment: ${raw}`);
  }
  return url.href;
}

/**
 * Walks a sitemap index (or a single sitemap) and returns every page URL,
 * deduplicated, in first-seen order. Fails loudly on loops of unusual depth,
 * foreign hosts, empty sitemaps and malformed XML instead of returning less.
 *
 * @param {{
 *   rootUrl: string,
 *   site: URL,
 *   fetchText: (url: string) => Promise<string>,
 *   maxDepth?: number,
 *   maxSitemaps?: number,
 * }} options
 */
export async function collectSitemapUrls({
  rootUrl,
  site,
  fetchText,
  maxDepth = 4,
  maxSitemaps = 500,
}) {
  /** @type {Set<string>} */
  const pages = new Set();
  /** @type {Set<string>} */
  const visited = new Set();
  /** @type {Array<{ url: string, depth: number }>} */
  const queue = [{ url: normalizeSiteUrl(rootUrl, site), depth: 0 }];

  while (queue.length > 0) {
    const next = queue.shift();
    if (!next || visited.has(next.url)) continue;
    visited.add(next.url);
    if (visited.size > maxSitemaps) {
      throw new Error(
        `More than ${maxSitemaps} sitemaps; refusing to continue.`,
      );
    }

    /** @type {ParsedSitemap} */
    let parsed;
    try {
      parsed = parseSitemap(await fetchText(next.url));
    } catch (error) {
      throw new Error(`${next.url}: ${errorMessage(error)}`, { cause: error });
    }

    if (parsed.locs.length === 0) {
      throw new Error(
        `${next.url} lists no ${parsed.kind === 'index' ? 'sitemaps' : 'URLs'}.`,
      );
    }
    if (parsed.kind === 'index') {
      if (next.depth >= maxDepth) {
        throw new Error(
          `${next.url} nests sitemap indexes deeper than ${maxDepth} levels.`,
        );
      }
      for (const loc of parsed.locs) {
        queue.push({ url: normalizeSiteUrl(loc, site), depth: next.depth + 1 });
      }
    } else {
      for (const loc of parsed.locs) pages.add(normalizeSiteUrl(loc, site));
    }
  }

  if (pages.size === 0) throw new Error('The sitemap lists no page URLs.');
  return [...pages];
}

/**
 * Decides what to submit.
 * - `full`: forced resubmission of every sitemap URL.
 * - `none`: nothing search-facing changed.
 * - `blog`: only blog posts changed; submit those posts and their locale blog
 *   indexes. Deleted posts are included so engines see the 404. Added or
 *   edited posts that are not in the sitemap (drafts) are skipped.
 * - `sitemap`: anything else; shared files can change many pages.
 *
 * @param {{ changes: FileChange[], sitemapUrls: string[], site: URL, full: boolean }} input
 * @returns {SubmissionPlan}
 */
export function planSubmission({ changes, sitemapUrls, site, full }) {
  if (full)
    return { mode: 'full', urls: [...new Set(sitemapUrls)], skipped: [] };
  const relevant = changes.filter(({ path }) => isSearchFacing(path));
  if (relevant.length === 0) return { mode: 'none', urls: [], skipped: [] };

  const routed = relevant.map((change) => ({
    ...change,
    route: blogRouteFor(change.path, site),
  }));
  if (routed.some(({ route }) => !route)) {
    return { mode: 'sitemap', urls: [...new Set(sitemapUrls)], skipped: [] };
  }

  const listed = new Set(sitemapUrls);
  /** @type {Set<string>} */
  const urls = new Set();
  /** @type {Set<string>} */
  const skipped = new Set();
  for (const { status, route } of routed) {
    if (!route) continue;
    if (status === 'D' || listed.has(route.articleUrl))
      urls.add(route.articleUrl);
    else skipped.add(route.articleUrl);
    if (listed.has(route.indexUrl)) urls.add(route.indexUrl);
    else skipped.add(route.indexUrl);
  }
  return { mode: 'blog', urls: [...urls], skipped: [...skipped] };
}

/**
 * @template T
 * @param {readonly T[]} items
 * @param {number} size
 * @returns {T[][]}
 */
export function chunk(items, size) {
  if (!Number.isInteger(size) || size < 1) {
    throw new Error(`Chunk size must be a positive integer, got ${size}.`);
  }
  /** @type {T[][]} */
  const batches = [];
  for (let start = 0; start < items.length; start += size) {
    batches.push(items.slice(start, start + size));
  }
  return batches;
}

/**
 * Retry-After header (seconds or HTTP date) in milliseconds, if valid.
 *
 * @param {string | null} value
 * @param {number} [now]
 */
export function parseRetryAfter(value, now = Date.now()) {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^\d+$/.test(trimmed)) return Number(trimmed) * 1000;
  const date = Date.parse(trimmed);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, date - now);
}

/** @param {number} status */
export const isRetryableStatus = (status) => status === 429 || status >= 500;

/**
 * fetch with a per-attempt timeout and retries for network errors, timeouts,
 * HTTP 429 and 5xx, honouring a longer Retry-After. Returns the last response (the
 * caller decides what a non-2xx status means) or throws after the last
 * network failure.
 *
 * @param {{
 *   fetchImpl: typeof fetch,
 *   url: string,
 *   init?: RequestInit,
 *   attempts?: number,
 *   timeoutMs?: number,
 *   baseDelayMs?: number,
 *   maxDelayMs?: number,
 *   sleep?: Sleep,
 *   onRetry?: (info: { attempt: number, delayMs: number, reason: string }) => void,
 * }} options
 * @returns {Promise<Response>}
 */
export async function fetchWithRetry({
  fetchImpl,
  url,
  init = {},
  attempts = 4,
  timeoutMs = 20_000,
  baseDelayMs = 2_000,
  maxDelayMs = 60_000,
  sleep = defaultSleep,
  onRetry = () => {},
}) {
  /** @type {unknown} */
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    /** @type {string} */
    let reason;
    /** @type {number | undefined} */
    let retryAfter;
    try {
      const response = await fetchImpl(url, {
        ...init,
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!isRetryableStatus(response.status) || attempt === attempts) {
        return response;
      }
      reason = `HTTP ${response.status}`;
      retryAfter = parseRetryAfter(response.headers.get('retry-after'));
      await response.body?.cancel().catch(() => {});
    } catch (error) {
      lastError = error;
      reason = errorMessage(error);
      if (attempt === attempts) break;
    }
    const backoff = baseDelayMs * 2 ** (attempt - 1);
    // Never wait less than the backoff, even if Retry-After asks for less.
    const delayMs = Math.min(maxDelayMs, Math.max(backoff, retryAfter ?? 0));
    onRetry({ attempt, delayMs, reason });
    await sleep(delayMs);
  }
  throw new Error(
    `Request to ${url} failed after ${attempts} attempts: ${errorMessage(lastError)}`,
    { cause: lastError },
  );
}

/** What IndexNow's documented status codes mean, for error messages. */
export const INDEXNOW_STATUS_MEANING = Object.freeze({
  400: 'bad request: the submission format is invalid',
  403: 'forbidden: the key is not valid or the key file was not found',
  422: 'unprocessable: URLs are not on the host or the key does not match',
  429: 'too many requests: the engine is rate limiting this host',
});

/**
 * Submits URLs in batches of at most 10,000. 200 means accepted; 202 means
 * accepted while the key is still being validated. Anything else throws with
 * the batch number, status, meaning and response body.
 *
 * @param {{
 *   fetchImpl: typeof fetch,
 *   endpoint?: string,
 *   host: string,
 *   key: string,
 *   keyLocation: string,
 *   urls: string[],
 *   batchSize?: number,
 *   sleep?: Sleep,
 *   onRetry?: (info: { attempt: number, delayMs: number, reason: string }) => void,
 * }} options
 */
export async function submitUrls({
  fetchImpl,
  endpoint = INDEXNOW_ENDPOINT,
  host,
  key,
  keyLocation,
  urls,
  batchSize = MAX_URLS_PER_REQUEST,
  sleep = defaultSleep,
  onRetry,
}) {
  if (urls.length === 0) throw new Error('No URLs to submit.');
  if (!KEY_PATTERN.test(key)) throw new Error('The IndexNow key is malformed.');
  const batches = chunk(urls, Math.min(batchSize, MAX_URLS_PER_REQUEST));
  /** @type {Array<{ batch: number, size: number, status: number }>} */
  const results = [];
  for (const [index, urlList] of batches.entries()) {
    const response = await fetchWithRetry({
      fetchImpl,
      url: endpoint,
      init: {
        method: 'POST',
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host, key, keyLocation, urlList }),
      },
      sleep,
      ...(onRetry ? { onRetry } : {}),
    });
    if (response.status !== 200 && response.status !== 202) {
      const body = (await response.text().catch(() => '')).trim().slice(0, 500);
      const meaning =
        INDEXNOW_STATUS_MEANING[
          /** @type {keyof typeof INDEXNOW_STATUS_MEANING} */ (response.status)
        ] ?? 'unexpected response';
      throw new Error(
        `IndexNow rejected batch ${index + 1} of ${batches.length} (HTTP ${response.status}, ${meaning})${body ? `: ${body}` : '.'}`,
      );
    }
    await response.body?.cancel().catch(() => {});
    results.push({
      batch: index + 1,
      size: urlList.length,
      status: response.status,
    });
  }
  return results;
}

/** @param {unknown} error */
export function errorMessage(error) {
  if (error instanceof Error) {
    return error.cause instanceof Error &&
      !error.message.includes(error.cause.message)
      ? `${error.message} (${error.cause.message})`
      : error.message;
  }
  return String(error);
}
