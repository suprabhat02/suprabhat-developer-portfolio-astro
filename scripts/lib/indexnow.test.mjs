// @ts-check
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  blogRouteFor,
  chunk,
  collectSitemapUrls,
  decodeXmlText,
  fetchWithRetry,
  isSearchFacing,
  MAX_URLS_PER_REQUEST,
  normalizeSiteUrl,
  parseNameStatus,
  parseRetryAfter,
  parseSitemap,
  planSubmission,
  submitUrls,
} from './indexnow.mjs';

const site = new URL('https://suprabhat-dev.com/');
const noSleep = async () => {};
const KEY = 'abcdef0123456789abcdef0123456789';

// The exact shape @astrojs/sitemap writes: <lastmod> after <loc> in the index.
const astroIndex =
  '<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>https://suprabhat-dev.com/sitemap-0.xml</loc><lastmod>2026-12-02</lastmod></sitemap></sitemapindex>';
const astroUrlset =
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
  '<url><loc>https://suprabhat-dev.com/</loc><xhtml:link rel="alternate" hreflang="es" href="https://suprabhat-dev.com/es/"/><image:image><image:loc>https://suprabhat-dev.com/portrait.jpg</image:loc></image:image><lastmod>2026-12-15</lastmod></url>' +
  '<url><loc>https://suprabhat-dev.com/es/</loc></url>' +
  '<url><loc>https://suprabhat-dev.com/ar/</loc></url>' +
  '<url><loc>https://suprabhat-dev.com/blog/</loc></url>' +
  '<url><loc>https://suprabhat-dev.com/blog/post-a/</loc></url>' +
  '</urlset>';

/** @param {Record<string, string>} files */
const fakeFetchText = (files) => async (/** @type {string} */ url) => {
  const body = files[url];
  if (body === undefined) throw new Error(`404 ${url}`);
  return body;
};

/**
 * @param {Array<Response | Error>} script
 */
function scriptedFetch(script) {
  /** @type {Array<{ url: string, init: RequestInit | undefined }>} */
  const calls = [];
  const fetchImpl = /** @type {typeof fetch} */ (
    async (input, init) => {
      calls.push({ url: String(input), init });
      const next = script.shift();
      if (!next) throw new Error('no scripted response left');
      if (next instanceof Error) throw next;
      return next;
    }
  );
  return { fetchImpl, calls };
}

describe('parseSitemap', () => {
  it('reads an Astro sitemap index whose entries carry <lastmod>', () => {
    assert.deepEqual(parseSitemap(astroIndex), {
      kind: 'index',
      locs: ['https://suprabhat-dev.com/sitemap-0.xml'],
    });
  });

  it('ignores <image:loc> and hreflang links inside <url>', () => {
    const { kind, locs } = parseSitemap(astroUrlset);
    assert.equal(kind, 'urlset');
    assert.equal(locs.length, 5);
    assert.ok(!locs.some((loc) => loc.endsWith('.jpg')));
  });

  it('decodes CDATA, entities and skips comments', () => {
    const xml =
      '<urlset><!-- <url><loc>https://x.invalid/</loc></url> --><url><loc><![CDATA[https://suprabhat-dev.com/a?b=1&c=2]]></loc></url><url><loc>https://suprabhat-dev.com/d?e=1&amp;f=&#50;</loc></url></urlset>';
    assert.deepEqual(parseSitemap(xml).locs, [
      'https://suprabhat-dev.com/a?b=1&c=2',
      'https://suprabhat-dev.com/d?e=1&f=2',
    ]);
  });

  it('rejects documents that are not sitemaps', () => {
    assert.throws(
      () => parseSitemap('<html><body>Not found</body></html>'),
      /Not a sitemap/,
    );
  });

  it('rejects entries without exactly one <loc>', () => {
    assert.throws(
      () => parseSitemap('<urlset><url><lastmod>x</lastmod></url></urlset>'),
      /0 <loc>/,
    );
    assert.throws(
      () =>
        parseSitemap('<urlset><url><loc>a</loc><loc>b</loc></url></urlset>'),
      /2 <loc>/,
    );
    assert.throws(
      () => parseSitemap('<urlset><url><loc>  </loc></url></urlset>'),
      /empty <loc>/,
    );
  });
});

describe('decodeXmlText', () => {
  it('handles hex and decimal references', () => {
    assert.equal(decodeXmlText(' &#x41;&#66;&lt;&gt;&quot;&apos; '), 'AB<>"\'');
  });
});

describe('normalizeSiteUrl', () => {
  it('accepts same-host HTTPS URLs', () => {
    assert.equal(
      normalizeSiteUrl('https://suprabhat-dev.com/es/', site),
      'https://suprabhat-dev.com/es/',
    );
  });
  it('rejects other hosts, HTTP, fragments, credentials and junk', () => {
    for (const bad of [
      'https://example.com/',
      'https://www.suprabhat-dev.com/',
      'http://suprabhat-dev.com/',
      'https://suprabhat-dev.com/#top',
      'https://user:pass@suprabhat-dev.com/',
      'https://suprabhat-dev.com:8443/',
      'not a url',
    ]) {
      assert.throws(() => normalizeSiteUrl(bad, site), Error, bad);
    }
  });
});

describe('collectSitemapUrls', () => {
  it('follows the index into child sitemaps', async () => {
    const urls = await collectSitemapUrls({
      rootUrl: 'https://suprabhat-dev.com/sitemap-index.xml',
      site,
      fetchText: fakeFetchText({
        'https://suprabhat-dev.com/sitemap-index.xml': astroIndex,
        'https://suprabhat-dev.com/sitemap-0.xml': astroUrlset,
      }),
    });
    assert.equal(urls.length, 5);
    assert.ok(urls.includes('https://suprabhat-dev.com/ar/'));
  });

  it('deduplicates across sitemaps and survives index loops', async () => {
    const index =
      '<sitemapindex><sitemap><loc>https://suprabhat-dev.com/i.xml</loc></sitemap><sitemap><loc>https://suprabhat-dev.com/a.xml</loc></sitemap><sitemap><loc>https://suprabhat-dev.com/b.xml</loc></sitemap></sitemapindex>';
    const urls = await collectSitemapUrls({
      rootUrl: 'https://suprabhat-dev.com/i.xml',
      site,
      fetchText: fakeFetchText({
        'https://suprabhat-dev.com/i.xml': index,
        'https://suprabhat-dev.com/a.xml':
          '<urlset><url><loc>https://suprabhat-dev.com/x/</loc></url></urlset>',
        'https://suprabhat-dev.com/b.xml':
          '<urlset><url><loc>https://suprabhat-dev.com/x/</loc></url><url><loc>https://suprabhat-dev.com/y/</loc></url></urlset>',
      }),
    });
    assert.deepEqual(urls, [
      'https://suprabhat-dev.com/x/',
      'https://suprabhat-dev.com/y/',
    ]);
  });

  it('fails on a missing child sitemap instead of returning fewer URLs', async () => {
    await assert.rejects(
      collectSitemapUrls({
        rootUrl: 'https://suprabhat-dev.com/sitemap-index.xml',
        site,
        fetchText: fakeFetchText({
          'https://suprabhat-dev.com/sitemap-index.xml': astroIndex,
        }),
      }),
      /sitemap-0\.xml: 404/,
    );
  });

  it('fails on empty sitemaps, foreign children and runaway nesting', async () => {
    await assert.rejects(
      collectSitemapUrls({
        rootUrl: 'https://suprabhat-dev.com/s.xml',
        site,
        fetchText: fakeFetchText({
          'https://suprabhat-dev.com/s.xml': '<urlset></urlset>',
        }),
      }),
      /lists no URLs/,
    );
    await assert.rejects(
      collectSitemapUrls({
        rootUrl: 'https://suprabhat-dev.com/s.xml',
        site,
        fetchText: fakeFetchText({
          'https://suprabhat-dev.com/s.xml':
            '<sitemapindex><sitemap><loc>https://evil.example/s.xml</loc></sitemap></sitemapindex>',
        }),
      }),
      /not on suprabhat-dev\.com/,
    );
    /** @type {Record<string, string>} */
    const deep = {};
    for (let level = 0; level < 10; level += 1) {
      deep[`https://suprabhat-dev.com/${level}.xml`] =
        `<sitemapindex><sitemap><loc>https://suprabhat-dev.com/${level + 1}.xml</loc></sitemap></sitemapindex>`;
    }
    await assert.rejects(
      collectSitemapUrls({
        rootUrl: 'https://suprabhat-dev.com/0.xml',
        site,
        fetchText: fakeFetchText(deep),
      }),
      /deeper than 4 levels/,
    );
  });
});

describe('parseNameStatus', () => {
  it('reads added, modified and deleted files', () => {
    assert.deepEqual(
      parseNameStatus('M\tsrc/a.ts\nA\tsrc/b.ts\nD\tsrc/c.ts\n\n'),
      [
        { status: 'M', path: 'src/a.ts' },
        { status: 'A', path: 'src/b.ts' },
        { status: 'D', path: 'src/c.ts' },
      ],
    );
  });
  it('splits renames into a delete and an add', () => {
    assert.deepEqual(parseNameStatus('R100\told.md\tnew.md'), [
      { status: 'D', path: 'old.md' },
      { status: 'A', path: 'new.md' },
    ]);
  });
  it('returns nothing for an empty diff and throws on garbage', () => {
    assert.deepEqual(parseNameStatus(''), []);
    assert.throws(() => parseNameStatus('M'), /Unexpected git diff line/);
  });
});

describe('isSearchFacing', () => {
  it('matches page sources and the submitter itself', () => {
    for (const path of [
      'src/pages/index.astro',
      'src/data/profile.ts',
      'astro.config.mjs',
      'scripts/submit-indexnow.mjs',
      'scripts/lib/indexnow.mjs',
    ]) {
      assert.ok(isSearchFacing(path), path);
    }
  });
  it('ignores tooling-only files', () => {
    for (const path of [
      'README.md',
      'tests/seo.spec.ts',
      '.github/workflows/deploy-pages.yml',
      'src/styles/tokens.css',
      'scripts/lib/indexnow.test.mjs',
    ]) {
      assert.ok(!isSearchFacing(path), path);
    }
  });
});

describe('blogRouteFor', () => {
  it('maps each locale collection to its URLs', () => {
    assert.deepEqual(blogRouteFor('src/content/blog/post-a.md', site), {
      articleUrl: 'https://suprabhat-dev.com/blog/post-a/',
      indexUrl: 'https://suprabhat-dev.com/blog/',
    });
    assert.equal(
      blogRouteFor('src/content/blog-es/post-a.md', site)?.articleUrl,
      'https://suprabhat-dev.com/es/blog/post-a/',
    );
    assert.equal(
      blogRouteFor('src/content/blog-ar/post-a.md', site)?.indexUrl,
      'https://suprabhat-dev.com/ar/blog/',
    );
  });
  it('ignores other collections and file types', () => {
    assert.equal(blogRouteFor('src/content/blog-fr/post.md', site), undefined);
    assert.equal(blogRouteFor('src/content/blog/image.png', site), undefined);
    assert.equal(blogRouteFor('src/data/profile.ts', site), undefined);
  });
});

describe('planSubmission', () => {
  const sitemapUrls = parseSitemap(astroUrlset).locs;

  it('submits nothing when no page source changed', () => {
    assert.equal(
      planSubmission({
        changes: [{ status: 'M', path: 'README.md' }],
        sitemapUrls,
        site,
        full: false,
      }).mode,
      'none',
    );
  });

  it('submits the whole sitemap for shared changes', () => {
    const plan = planSubmission({
      changes: [
        { status: 'M', path: 'src/data/navigation.ts' },
        { status: 'M', path: 'src/content/blog/post-a.md' },
      ],
      sitemapUrls,
      site,
      full: false,
    });
    assert.equal(plan.mode, 'sitemap');
    assert.equal(plan.urls.length, sitemapUrls.length);
  });

  it('submits only changed posts for blog-only commits, keeps deletions, skips drafts', () => {
    const plan = planSubmission({
      changes: [
        { status: 'M', path: 'src/content/blog/post-a.md' },
        { status: 'D', path: 'src/content/blog/removed.md' },
        { status: 'A', path: 'src/content/blog/draft.md' },
        { status: 'M', path: 'README.md' },
      ],
      sitemapUrls,
      site,
      full: false,
    });
    assert.equal(plan.mode, 'blog');
    assert.deepEqual(plan.urls, [
      'https://suprabhat-dev.com/blog/post-a/',
      'https://suprabhat-dev.com/blog/',
      'https://suprabhat-dev.com/blog/removed/',
    ]);
    assert.deepEqual(plan.skipped, ['https://suprabhat-dev.com/blog/draft/']);
  });

  it('submits everything when a full resubmission is forced', () => {
    const plan = planSubmission({ changes: [], sitemapUrls, site, full: true });
    assert.equal(plan.mode, 'full');
    assert.equal(plan.urls.length, sitemapUrls.length);
  });
});

describe('chunk', () => {
  it('splits at the IndexNow request limit', () => {
    const urls = Array.from(
      { length: MAX_URLS_PER_REQUEST + 1 },
      (_, i) => `u${i}`,
    );
    assert.deepEqual(
      chunk(urls, MAX_URLS_PER_REQUEST).map((batch) => batch.length),
      [MAX_URLS_PER_REQUEST, 1],
    );
    assert.deepEqual(chunk([], 3), []);
    assert.throws(() => chunk([1], 0));
  });
});

describe('parseRetryAfter', () => {
  it('reads seconds and HTTP dates', () => {
    assert.equal(parseRetryAfter('7'), 7000);
    const now = Date.parse('2026-12-15T10:00:00Z');
    assert.equal(parseRetryAfter('Tue, 15 Dec 2026 10:00:05 GMT', now), 5000);
    assert.equal(parseRetryAfter('Tue, 15 Dec 2026 09:00:00 GMT', now), 0);
    assert.equal(parseRetryAfter('soon'), undefined);
    assert.equal(parseRetryAfter(null), undefined);
  });
});

describe('fetchWithRetry', () => {
  it('retries 429 using Retry-After, then returns success', async () => {
    const { fetchImpl, calls } = scriptedFetch([
      new Response('', { status: 429, headers: { 'retry-after': '3' } }),
      new Response('ok', { status: 200 }),
    ]);
    /** @type {number[]} */
    const delays = [];
    const response = await fetchWithRetry({
      fetchImpl,
      url: 'https://x.test/',
      sleep: async (ms) => void delays.push(ms),
    });
    assert.equal(response.status, 200);
    assert.equal(calls.length, 2);
    assert.deepEqual(delays, [3000]);
  });

  it('backs off exponentially on 5xx and network errors', async () => {
    const { fetchImpl } = scriptedFetch([
      new Error('ECONNRESET'),
      new Response('', { status: 503 }),
      new Response('', { status: 200 }),
    ]);
    /** @type {number[]} */
    const delays = [];
    const response = await fetchWithRetry({
      fetchImpl,
      url: 'https://x.test/',
      baseDelayMs: 100,
      sleep: async (ms) => void delays.push(ms),
    });
    assert.equal(response.status, 200);
    assert.deepEqual(delays, [100, 200]);
  });

  it('caps the delay and returns the last retryable response', async () => {
    const { fetchImpl, calls } = scriptedFetch([
      new Response('', { status: 503, headers: { 'retry-after': '999' } }),
      new Response('', { status: 503 }),
    ]);
    const response = await fetchWithRetry({
      fetchImpl,
      url: 'https://x.test/',
      attempts: 2,
      maxDelayMs: 50,
      sleep: noSleep,
    });
    assert.equal(response.status, 503);
    assert.equal(calls.length, 2);
  });

  it('does not retry other client errors', async () => {
    const { fetchImpl, calls } = scriptedFetch([
      new Response('', { status: 403 }),
    ]);
    const response = await fetchWithRetry({
      fetchImpl,
      url: 'https://x.test/',
      sleep: noSleep,
    });
    assert.equal(response.status, 403);
    assert.equal(calls.length, 1);
  });

  it('throws after the last network failure and sets a timeout signal', async () => {
    const { fetchImpl, calls } = scriptedFetch([
      new Error('timeout'),
      new Error('timeout'),
    ]);
    await assert.rejects(
      fetchWithRetry({
        fetchImpl,
        url: 'https://x.test/',
        attempts: 2,
        sleep: noSleep,
      }),
      /failed after 2 attempts: timeout/,
    );
    assert.ok(calls[0]?.init?.signal instanceof AbortSignal);
  });

  it('really aborts a request that hangs past the timeout', async () => {
    // AbortSignal.timeout does not keep Node alive on its own; a real socket
    // would, so this fake holds a timer open until the abort arrives.
    const hanging = /** @type {typeof fetch} */ (
      (_input, init) =>
        new Promise((_resolve, reject) => {
          const keepAlive = setTimeout(() => {}, 5_000);
          init?.signal?.addEventListener('abort', () => {
            clearTimeout(keepAlive);
            reject(init.signal?.reason);
          });
        })
    );
    await assert.rejects(
      fetchWithRetry({
        fetchImpl: hanging,
        url: 'https://x.test/',
        attempts: 1,
        timeoutMs: 20,
        sleep: noSleep,
      }),
      /failed after 1 attempts/,
    );
  });
});

describe('submitUrls', () => {
  const base = {
    host: 'suprabhat-dev.com',
    key: KEY,
    keyLocation: 'https://suprabhat-dev.com/indexnow-key.txt',
    sleep: noSleep,
  };

  it('posts the protocol body and accepts 200 and 202', async () => {
    const { fetchImpl, calls } = scriptedFetch([
      new Response('', { status: 200 }),
      new Response('', { status: 202 }),
    ]);
    const results = await submitUrls({
      ...base,
      fetchImpl,
      urls: [
        'https://suprabhat-dev.com/',
        'https://suprabhat-dev.com/es/',
        'https://suprabhat-dev.com/ar/',
      ],
      batchSize: 2,
    });
    assert.deepEqual(
      results.map(({ status, size }) => [status, size]),
      [
        [200, 2],
        [202, 1],
      ],
    );
    const body = JSON.parse(String(calls[0]?.init?.body));
    assert.deepEqual(body, {
      ...{ host: base.host, key: KEY, keyLocation: base.keyLocation },
      urlList: ['https://suprabhat-dev.com/', 'https://suprabhat-dev.com/es/'],
    });
    assert.equal(calls[0]?.init?.method, 'POST');
  });

  it('fails with the meaning and body of a rejection', async () => {
    const { fetchImpl } = scriptedFetch([
      new Response('Key not valid', { status: 403 }),
    ]);
    await assert.rejects(
      submitUrls({ ...base, fetchImpl, urls: ['https://suprabhat-dev.com/'] }),
      /batch 1 of 1 \(HTTP 403, forbidden.*\): Key not valid/,
    );
  });

  it('fails after 429s run out instead of passing', async () => {
    const { fetchImpl } = scriptedFetch(
      Array.from({ length: 4 }, () => new Response('', { status: 429 })),
    );
    await assert.rejects(
      submitUrls({ ...base, fetchImpl, urls: ['https://suprabhat-dev.com/'] }),
      /HTTP 429, too many requests/,
    );
  });

  it('refuses empty lists and malformed keys', async () => {
    const { fetchImpl } = scriptedFetch([]);
    await assert.rejects(
      submitUrls({ ...base, fetchImpl, urls: [] }),
      /No URLs/,
    );
    await assert.rejects(
      submitUrls({
        ...base,
        fetchImpl,
        key: 'bad key!',
        urls: ['https://suprabhat-dev.com/'],
      }),
      /malformed/,
    );
  });
});
