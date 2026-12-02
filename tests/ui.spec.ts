import { expect, test } from '@playwright/test';
import { axe, scrollToVisible, setPreference } from './helpers';
import { getArticleScene } from '../src/components/fx/scenes';
import { labTools } from '../src/data/openSource';

test('article artwork follows its slug even when posts are reordered or unknown', async ({
  page,
}) => {
  const slugs = [
    'future-article',
    'accessibility-in-react-what-developers-skip',
    'react-inp-benchmark',
  ];
  expect(slugs.map(getArticleScene)).toEqual(['article', 'voice', 'race']);
  expect(slugs.toReversed().map(getArticleScene)).toEqual([
    'race',
    'voice',
    'article',
  ]);
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/`);
    const cards = page.locator('#blog .article-card');
    await expect(cards).toHaveCount(3);
    for (const card of await cards.all()) {
      const href = await card.locator('.read-link').getAttribute('href');
      const slug = href?.split('/').filter(Boolean).at(-1);
      expect(slug).toBeTruthy();
      const expected =
        slug === 'react-inp-benchmark'
          ? 'race'
          : slug === 'accessibility-in-react-what-developers-skip'
            ? 'voice'
            : 'article';
      await expect(card.locator('.lv-scene')).toHaveClass(
        new RegExp(`\\blv-scene--${expected}\\b`),
      );
    }
  }
});

test('internal work cards show the scene for their work id in every locale', async ({
  page,
}) => {
  const expected: Record<string, string> = {
    'analytics-command-center': 'signals',
    'design-system-uplift': 'alignment',
    'performance-modernization': 'waterfall',
  };
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/`);
    const cards = page.locator('#work .work-card');
    await expect(cards).toHaveCount(3);
    for (const card of await cards.all()) {
      const href = await card.locator('.work-card-link').getAttribute('href');
      const id = href?.split('/').filter(Boolean).at(-1) ?? '';
      expect(Object.keys(expected)).toContain(id);
      const scene = card.locator('.lv-scene');
      await expect(scene).toHaveCount(1);
      await expect(scene).toHaveAttribute('aria-hidden', 'true');
      await expect(scene).toHaveClass(
        new RegExp(`\\blv-scene--${expected[id]}\\b`),
      );
      await expect(scene.locator('text')).toHaveCount(0);
    }
  }
});

test('visual stories stay word-light and show complete reduced-motion results in every locale', async ({
  page,
}) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const sections =
    '#expertise, #approach, #engagements, #collaboration, #blog, #work .work-card';
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/`);
    const scenes = page.locator(sections).locator('.lv-scene');
    await expect(scenes).toHaveCount(prefix ? 19 : 23);
    await expect(scenes.locator('.ty-kw, .ty-type')).toHaveCount(0);
    const results = await scenes.evaluateAll((elements) =>
      elements.map((scene) => ({
        hidden: scene.getAttribute('aria-hidden'),
        words: Array.from(scene.querySelectorAll('text')).map(
          (text) => text.textContent?.trim() ?? '',
        ),
        animations: scene.getAnimations({ subtree: true }).length,
        missingPaint: Array.from(
          scene.querySelectorAll(
            '.ok, .ui-warning, .ui-danger, .ui-warn-stroke',
          ),
        ).filter((node) => getComputedStyle(node).stroke === 'none').length,
        incomplete: Array.from(
          scene.querySelectorAll(
            '.ui-story .k-rise, .ui-story .k-after, .ui-story .k-tick, .ui-story .k-progress, .ui-story .k-swap-in',
          ),
        ).filter(
          (node) =>
            getComputedStyle(node).opacity !== '1' ||
            parseFloat(getComputedStyle(node).strokeDashoffset) !== 0,
        ).length,
        // Grown bars and shifted markers rest at full size, in place.
        moved: Array.from(
          scene.querySelectorAll(
            '.ui-story .k-grow-y, .ui-story .k-grow-x, .ui-story .k-shift',
          ),
        ).filter((node) => getComputedStyle(node).transform !== 'none').length,
        // Start-state layers (skeleton, old screens, ring, guide) rest hidden.
        leftovers: Array.from(
          scene.querySelectorAll(
            '.ui-story .k-fade-out, .ui-story .k-swap-out, .ui-story .k-ring, .ui-story .k-guide',
          ),
        ).filter((node) => getComputedStyle(node).opacity !== '0').length,
        packets: Array.from(scene.querySelectorAll('.k-hop')).map((node) =>
          parseFloat(getComputedStyle(node).strokeDashoffset),
        ),
      })),
    );
    for (const scene of results) {
      expect(scene.hidden).toBe('true');
      expect(scene.words.length).toBeLessThanOrEqual(3);
      expect(scene.words.join('')).toMatch(/^[0-9?Aa]*$/);
      expect(scene.animations).toBe(0);
      expect(scene.missingPaint).toBe(0);
      expect(scene.incomplete).toBe(0);
      expect(scene.leftovers).toBe(0);
      expect(scene.moved).toBe(0);
      for (const offset of scene.packets) expect(offset).toBeLessThan(-1);
    }
    for (const scene of ['clarify', 'blueprint', 'quality']) {
      await expect(page.locator(`#approach .lv-scene--${scene}`)).toHaveCount(
        1,
      );
    }
    await expect(
      page.locator('.hero-proof-card--work .lv-scene--perf'),
    ).toHaveCount(1);
    expect(await page.locator('html').getAttribute('dir')).toBe(
      prefix === '/ar' ? 'rtl' : 'ltr',
    );
  }
});

test('visual story replays share a clock and animate only transforms, opacity and dashes', async ({
  page,
  isMobile,
}) => {
  test.slow();
  await page.goto('/');
  const cards = page.locator(
    '#expertise .fx-live, #approach .fx-live, #engagements .fx-live, #collaboration .fx-live, #blog .fx-live, #work .work-card.fx-live',
  );
  for (const card of await cards.all()) {
    await page.mouse.move(-10, -10);
    await scrollToVisible(card);
    const scene = card.locator('.lv-scene');
    const synchronized = await scene.locator('.ui-story').count();
    if (isMobile) await card.locator('h3').tap();
    else await card.hover();
    await expect
      .poll(() =>
        scene.evaluate(
          (el) =>
            el
              .getAnimations({ subtree: true })
              .filter(
                (a) =>
                  a.effect instanceof KeyframeEffect &&
                  a.effect.target instanceof Element &&
                  a.effect.target.classList.contains('k'),
              ).length,
        ),
      )
      .toBeGreaterThan(0);
    const tracks = await scene.evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .filter(
          (a) =>
            a.effect instanceof KeyframeEffect &&
            a.effect.target instanceof Element &&
            a.effect.target.classList.contains('k'),
        )
        .map((a) => {
          const effect = a.effect as KeyframeEffect;
          const timing = effect.getTiming();
          return {
            delay: timing.delay,
            duration: timing.duration,
            keys: effect.getKeyframes().flatMap((frame) => Object.keys(frame)),
          };
        }),
    );
    expect(new Set(tracks.map((track) => track.duration)).size).toBe(1);
    for (const track of tracks) {
      if (synchronized) expect(track.delay).toBe(0);
      expect(
        track.keys.filter(
          (key) =>
            ![
              'offset',
              'computedOffset',
              'easing',
              'composite',
              'opacity',
              'transform',
              'strokeDashoffset',
              'strokeDasharray',
            ].includes(key),
        ),
      ).toEqual([]);
    }
    if (isMobile) await card.locator('h3').tap();
  }
  // Keyboard activation follows the same gate without adding decorative tab stops.
  await page.locator('#blog .read-link').first().focus();
  await expect
    .poll(() =>
      page
        .locator('#blog .lv-scene')
        .first()
        .evaluate((el) => el.getAnimations({ subtree: true }).length),
    )
    .toBeGreaterThan(0);
});

test('the stack keeps local logos and readable reduced-motion content in every locale', async ({
  page,
}) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const technologies = [
    ['CSS3', 'css3.svg'],
    ['Ant Design', 'antdesign.svg'],
    ['Material UI', 'materialui.svg'],
    ['Zustand', 'zustand.webp'],
    ['shadcn/ui', 'shadcnui.svg'],
    ['GitHub Actions', 'githubactions.svg'],
    ['Zod', 'zod.svg'],
    ['Astro', 'astro.svg'],
  ] as const;
  for (const prefix of ['', '/es', '/ar']) {
    for (const route of ['/', '/skills/', '/tools/']) {
      await page.goto(`${prefix}${route}`);
      const region = page.locator(route === '/' ? '#skills' : 'main');
      for (const [name, file] of technologies) {
        const icon = region
          .locator(`img[src="/assets/techicons/${file}"]`)
          .first();
        await expect(icon).toHaveAttribute('alt', '');
        await expect(region).toContainText(name);
        expect((await page.request.get(`/assets/techicons/${file}`)).ok()).toBe(
          true,
        );
      }
      if (route === '/') {
        // Skills and tools are one section: six cards, every technology once.
        // Technologies with different logos get their own tiles (never
        // "A + B"); those sharing a logo share one tile, so no card repeats
        // an icon.
        await expect(page.locator('#tools')).toHaveCount(1);
        await expect(page.locator('#skills #tools')).toHaveCount(1);
        const cards = page.locator('#skills .stack-card');
        await expect(cards).toHaveCount(6);
        await expect(cards.locator('.lv-scene')).toHaveCount(6);
        const labels = (
          await page.locator('#skills .stack-name').allTextContents()
        ).map((label) => label.trim());
        expect(labels).toHaveLength(33);
        expect(new Set(labels).size).toBe(33);
        expect(labels.filter((label) => label.includes(' + '))).toEqual([]);
        // The 28 tool logos plus JavaScript, Chakra UI and Headless UI; only
        // REST APIs has no logo of its own. React appears on two cards.
        const logos = await page
          .locator('#skills .stack-tile img')
          .evaluateAll((images) =>
            images.map((image) => image.getAttribute('src') ?? ''),
          );
        expect(logos).toHaveLength(32);
        expect(new Set(logos).size).toBe(31);
        const repeatsPerCard = await cards.evaluateAll((all) =>
          all.flatMap((card) => {
            const srcs = [...card.querySelectorAll('.stack-tile img')].map(
              (image) => image.getAttribute('src') ?? '',
            );
            return srcs.filter((src, index) => srcs.indexOf(src) !== index);
          }),
        );
        expect(repeatsPerCard).toEqual([]);
        await expect(
          page.locator('#skills .stack-tile:not(:has(img))'),
        ).toHaveText(['REST APIs']);
        for (const [group, members] of Object.entries({
          languages: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Astro'],
          data: ['Redux Toolkit & RTK Query', 'React Hooks & Context API'],
          styling: ['CSS3', 'Sass', 'Bootstrap 5 & React Bootstrap'],
          backend: ['FastAPI', 'PostgreSQL', 'MongoDB', 'REST APIs'],
          design: ['Figma', 'Storybook'],
          workflow: ['GitHub Actions', 'Azure', 'Git'],
        })) {
          const card = page.locator(`[data-stack-group="${group}"]`);
          await expect(card.locator('h3')).not.toBeEmpty();
          await expect(card.locator('.stack-text p')).not.toBeEmpty();
          for (const member of members) {
            await expect(
              card.locator('.stack-name', { hasText: member }).first(),
            ).toBeAttached();
          }
        }
        // A name may wrap between its words, never inside one.
        expect(
          await page.locator('#skills .stack-name').evaluateAll((names) =>
            names
              .filter((name) => {
                const lines = Math.round(
                  name.getBoundingClientRect().height /
                    parseFloat(getComputedStyle(name).lineHeight),
                );
                return (
                  lines > (name.textContent ?? '').trim().split(/\s+/).length
                );
              })
              .map((name) => name.textContent),
          ),
        ).toEqual([]);
        await page.locator('#skills').scrollIntoViewIfNeeded();
        expect(
          await cards.evaluateAll((items) =>
            items.every((item) => {
              const style = getComputedStyle(item);
              return style.animationName === 'none' && style.opacity === '1';
            }),
          ),
        ).toBe(true);
        for (const theme of ['dark', 'light']) {
          await page.evaluate((value) => {
            document.documentElement.dataset.theme = value;
          }, theme);
          const backgrounds = await page
            .locator('#collaboration .lv-scene')
            .evaluateAll((scenes) =>
              scenes.map((scene) => getComputedStyle(scene).backgroundImage),
            );
          expect(backgrounds).toHaveLength(3);
          for (const background of backgrounds)
            expect(background).toContain('radial-gradient');
        }
      }
      const layout = await region.evaluate((element) => ({
        direction: getComputedStyle(element).direction,
        overflow: document.documentElement.scrollWidth > innerWidth,
        clipped: [
          ...element.querySelectorAll(
            'h3, .tm-name, .skill-ul li, .stack-name',
          ),
        ].some((item) => item.scrollWidth > item.clientWidth + 1),
      }));
      expect(layout).toEqual({
        direction: prefix === '/ar' ? 'rtl' : 'ltr',
        overflow: false,
        clipped: false,
      });
      const viewportWidth = page.viewportSize()?.width ?? 0;
      // The homepage bento needs the carousel's grid breakpoint.
      if (viewportWidth > (route === '/' ? 1040 : 1000)) {
        const selectors =
          route === '/'
            ? ['#skills .stack-card']
            : route === '/skills/'
              ? ['[data-skill-group]']
              : ['.tool-group'];
        for (const selector of selectors) {
          await scrollToVisible(page.locator(selector).first());
          const rowSizes = await page
            .locator(selector)
            .evaluateAll((groups) => {
              const rows = new Map<number, number>();
              for (const group of groups) {
                const top = Math.round(group.getBoundingClientRect().top);
                rows.set(top, (rows.get(top) ?? 0) + 1);
              }
              return [...rows.values()];
            });
          expect(rowSizes, `${prefix}${route} ${selector}`).toEqual(
            route === '/' ? [2, 2, 2] : [3, 3],
          );
        }
      }
    }
  }
});

test('hero rotating phrases stay vertically centered and unclipped', async ({
  page,
}, testInfo) => {
  test.slow();
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/`);
    await page.evaluate(() => document.fonts.ready);
    const hero = page.locator('.hero-flip');
    if (await page.evaluate(() => matchMedia('(max-width: 560px)').matches)) {
      await expect(hero).toBeHidden();
      continue;
    }
    await hero.scrollIntoViewIfNeeded();
    await expect(hero.locator('.fx-flip-track')).toHaveCSS(
      'animation-name',
      'fx-flip',
    );
    await expect
      .poll(() =>
        hero
          .locator('.fx-flip-track')
          .evaluate((track) => track.getAnimations().length),
      )
      .toBe(1);
    const positions = await hero.evaluate((element) => {
      const label = element
        .querySelector('.hero-flip-label')!
        .getBoundingClientRect();
      const slot = element.querySelector('.fx-flip')!.getBoundingClientRect();
      const track = element.querySelector('.fx-flip-track')!;
      const animation = track.getAnimations()[0]!;
      animation.pause();
      const centers = [0, 5250, 9000, 12750].map((time, index) => {
        animation.currentTime = time;
        const word = track.children[index]!;
        const bounds = word.getBoundingClientRect();
        return {
          offset: Math.abs(
            bounds.top + bounds.height / 2 - slot.top - slot.height / 2,
          ),
          clipped: word.scrollWidth > slot.width + 1,
        };
      });
      animation.currentTime = 0;
      return {
        labelAligned:
          Math.abs(label.top + label.height / 2 - slot.top - slot.height / 2) <
            1 || label.bottom <= slot.top,
        centers,
      };
    });
    expect(positions.labelAligned, prefix).toBe(true);
    for (const position of positions.centers) {
      expect(position.offset, prefix).toBeLessThan(1);
      expect(position.clipped, prefix).toBe(false);
    }
    await expect(hero.locator('.sr-only')).toHaveCount(1);
    await expect(hero.locator('.fx-flip')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    for (const theme of ['dark', 'light']) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      await page.screenshot({
        path: testInfo.outputPath(
          `hero-alignment-${prefix.slice(1) || 'en'}-${theme}.png`,
        ),
      });
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(hero.locator('.fx-flip-track')).toHaveCSS(
      'animation-name',
      'none',
    );
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
});

test('major-device journeys preserve navigation, themes, content and form validation', async ({
  page,
}, testInfo) => {
  test.slow();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  let submissions = 0;
  await page.route('https://api.web3forms.com/**', async (route) => {
    submissions += 1;
    await route.abort();
  });
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/`);
    await page.evaluate(() => document.fonts.ready);
    const menu = page.locator('button[aria-controls="mob-menu"]');
    if (await menu.isVisible()) {
      await menu.click();
      await expect(menu).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('#mob-menu')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
    }
    for (const theme of ['light', 'dark'] as const) {
      if ((await page.locator('html').getAttribute('data-theme')) !== theme) {
        await setPreference(page, 'theme', theme);
      }
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect
        .poll(() => page.evaluate(() => localStorage.getItem('sk-theme')))
        .toBe(theme);
      await page.screenshot({
        path: testInfo.outputPath(
          `homepage-${prefix.slice(1) || 'en'}-${theme}.png`,
        ),
      });
    }
    for (const route of [
      '',
      'about/',
      'skills/',
      'experience/',
      'work/performance-modernization/',
      'blog/accessibility-in-react-what-developers-skip/',
      'contact/',
    ]) {
      if (route) await page.goto(`${prefix}/${route}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute(
        'dir',
        prefix === '/ar' ? 'rtl' : 'ltr',
      );
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      const layout = await page.evaluate(() => ({
        overflow:
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth + 1,
        clipped: [...document.querySelectorAll('main h1,main h2,main h3')]
          .filter(
            (element) =>
              element.clientWidth > 0 &&
              element.scrollWidth > element.clientWidth + 1,
          )
          .map((element) => element.textContent?.trim()),
      }));
      expect(layout, `${prefix}/${route}`).toEqual({
        overflow: false,
        clipped: [],
      });
    }
    await page.goto(`${prefix}/`);
    const form = page.locator('#homepage-contact-form');
    const submit = form.locator('button[type="submit"]');
    await scrollToVisible(submit);
    await submit.click();
    await expect(form.locator('[data-error-summary]')).toBeVisible();
    await expect(form.locator('[data-error-summary]')).toBeFocused();
    await expect(form.locator('[data-error-summary] a')).toHaveCount(3);
  }
  expect(submissions).toBe(0);
  expect(errors).toEqual([]);
});

test('resume download and contact draft persistence work', async ({ page }) => {
  await page.goto('/');

  const resumeLink = page.getByRole('link', { name: 'Download résumé' });
  await expect(resumeLink).toHaveAttribute('download', '');
  const resumeResponse = await page.request.get(
    '/assets/suprabhat-kumar-senior-frontend-engineer-resume.pdf',
  );
  expect(resumeResponse.status()).toBe(200);
  expect(resumeResponse.headers()['content-type']).toContain('application/pdf');

  const projectForm = page.locator('#homepage-contact-form');
  await projectForm.locator('[name="name"]').fill('Saved draft name');
  await expect(projectForm.locator('[data-draft-status]')).toContainText(
    'Draft saved on this device',
  );

  await page.reload();
  await expect(projectForm.locator('[name="name"]')).toHaveValue(
    'Saved draft name',
  );
  await expect(projectForm.locator('[data-draft-status]')).toContainText(
    'Draft restored from this device',
  );
});

test('motion layer is progressive, accessible, and honors reduced motion', async ({
  page,
}) => {
  // Three full-page axe scans plus a reduced-motion reload: long journey.
  test.slow();
  await page.goto('/');

  // Native effects only: no UI-framework runtime, islands, or hydration.
  await expect(page.locator('astro-island')).toHaveCount(0);
  const scriptSources = await page
    .locator('script[src]')
    .evaluateAll((scripts) =>
      scripts.map((script) => (script as HTMLScriptElement).src),
    );
  for (const source of scriptSources) {
    expect(source).not.toMatch(/react|preact|framer|motion\.dev|vue|svelte/i);
  }

  // Decorative duplicates never reach assistive technology.
  const flipLabel = page.locator('.hero-flip .sr-only');
  await expect(flipLabel).toHaveCount(1);
  await expect(page.locator('.hero-flip .fx-flip')).toHaveAttribute(
    'aria-hidden',
    'true',
  );
  await expect(page.locator('.kw-marquee')).toHaveAttribute(
    'aria-hidden',
    'true',
  );
  for (const clone of await page
    .locator('#recommendations [data-clone]')
    .all()) {
    await expect(clone).toHaveAttribute('aria-hidden', 'true');
  }

  // Reduced motion: animations stop and marquee clones are removed.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const reduced = await page.evaluate(() => {
    const track = document.querySelector('.recs-track');
    const clone = document.querySelector('.recs-track > [data-clone]');
    const aurora = document.querySelector('.fx-aurora-flow');
    return {
      trackAnimation: track ? getComputedStyle(track).animationName : '',
      cloneDisplay: clone ? getComputedStyle(clone).display : '',
      auroraAnimation: aurora ? getComputedStyle(aurora).animationName : '',
    };
  });
  expect(reduced).toEqual({
    trackAnimation: 'none',
    cloneDisplay: 'none',
    auroraAnimation: 'none',
  });
  const reducedOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(reducedOverflow).toBe(false);

  // Light theme and RTL inner pages remain axe-clean with effects applied.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.evaluate(() => localStorage.setItem('sk-theme', 'light'));
  for (const path of ['/', '/ar/', '/work/performance-modernization/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const results = await axe(page).analyze();
    expect(results.violations, path).toEqual([]);
  }
});

test('open-source spotlights link both libraries and copy their install commands', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const libraries = ['react-smart-copy', 'react-inp-chunker'] as const;
  for (const prefix of ['', '/es', '/ar']) {
    for (const path of [`${prefix}/`, `${prefix}/work/`]) {
      await page.goto(path);
      const cards = page.locator(
        path === `${prefix}/` ? '#work .oss-card' : '.oss-card',
      );
      await expect(cards).toHaveCount(libraries.length + 1);
      for (const library of libraries) {
        const card = page.locator(`.oss-card[data-project="${library}"]`);
        await expect(card).toBeVisible();
        for (const href of [
          `https://suprabhat02.github.io/${library}/`,
          `https://github.com/suprabhat02/${library}`,
          `https://www.npmjs.com/package/${library}`,
        ]) {
          const link = card.locator(`a[href="${href}"]`);
          await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        }
        await expect(
          card.locator(`a[href="${prefix}/work/${library}/"]`),
        ).toBeVisible();
      }
    }
  }

  await page.goto('/work/');
  for (const library of libraries) {
    const button = page.locator(
      `.oss-card[data-project="${library}"] .copy-btn`,
    );
    await expect(button).toBeVisible();
    await button.click();
    await expect(button).toHaveAttribute('data-state', 'copied');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      `npm install ${library}`,
    );
    await expect(button).toHaveAttribute('data-state', 'idle', {
      timeout: 4000,
    });
  }

  for (const library of libraries) {
    await page.goto(`/work/${library}/`);
    const structuredData = (
      await page.locator('script[type="application/ld+json"]').allTextContents()
    ).join('');
    expect(structuredData).toContain('SoftwareSourceCode');
    expect(structuredData).toContain(
      `"codeRepository":"https://github.com/suprabhat02/${library}"`,
    );
  }
});

test('Lab web tool has localized cards and accessible case studies without package controls', async ({
  page,
}, testInfo) => {
  test.setTimeout(90_000);
  for (const locale of ['en', 'es', 'ar']) {
    const prefix = locale === 'en' ? '' : `/${locale}`;
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ['/', '/work/']) {
        await page.goto(`${prefix}${route}`);
        const card = page.locator('[data-project="css-specificity-wars"]');
        await expect(card).toBeVisible();
        await expect(
          card.locator('.oss-terminal, .copy-btn, a[href*="npmjs.com"]'),
        ).toHaveCount(0);
        await expect(
          card.locator(`a[href="${prefix}/work/css-specificity-wars/"]`),
        ).toHaveCount(1);
        const live = card.locator(
          'a[href="https://lab.suprabhat-dev.com/specificity/"]',
        );
        await expect(live).toBeVisible();
        if (locale !== 'en')
          await expect(live).toHaveAttribute('hreflang', 'en');
        await scrollToVisible(card);
        const mirrored = await card.evaluate((element) => {
          const copy = element
            .querySelector('.oss-copy')!
            .getBoundingClientRect();
          const side = element
            .querySelector('.oss-side')!
            .getBoundingClientRect();
          return (
            Math.abs(copy.top - side.top) > 2 ||
            (document.documentElement.dir === 'rtl'
              ? copy.left > side.left
              : copy.left < side.left)
          );
        });
        expect(mirrored).toBe(true);
        if (route === '/work/')
          await card.screenshot({
            path: testInfo.outputPath(`lab-card-${locale}-${width}.png`),
            animations: 'disabled',
          });
      }
      await page.goto(`${prefix}/work/css-specificity-wars/`);
      await expect(page.locator('h1')).toHaveText('CSS Specificity Wars');
      const toolLinks = page.locator('.case-study-lab-tools a');
      await expect(toolLinks).toHaveCount(labTools.length);
      expect(
        await toolLinks.evaluateAll((links) =>
          links.map((link) => [
            link.textContent?.trim(),
            link.getAttribute('href'),
            link.getAttribute('hreflang'),
          ]),
        ),
      ).toEqual(
        labTools.map((tool) => [
          tool.name,
          tool.href,
          locale === 'en' ? null : 'en',
        ]),
      );
      await expect(
        page.locator(
          '.case-study-install, .case-study-project .copy-btn, .case-study-project a[href*="npmjs.com"]',
        ),
      ).toHaveCount(0);
      await expect(page.locator('html')).toHaveAttribute(
        'dir',
        locale === 'ar' ? 'rtl' : 'ltr',
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({
        path: testInfo.outputPath(`lab-study-${locale}-${width}.png`),
        fullPage: true,
        animations: 'disabled',
      });
    }
    expect((await axe(page).analyze()).violations).toEqual([]);
  }
});

test('living cards render decorative scenes with depth and stay static at rest', async ({
  page,
}) => {
  await page.goto('/');
  const cards = page.locator('.fx-live');
  expect(await cards.count()).toBeGreaterThanOrEqual(17);
  const summary = await cards.evaluateAll((elements) =>
    elements.map((card) => ({
      // Approach steps are open rows on a timeline, not framed cards.
      framed: !card.classList.contains('step-main'),
      glow: card.hasAttribute('data-glow'),
      tilt: card.hasAttribute('data-tilt'),
      border: card.classList.contains('fx-card-gradient'),
      frameRadiusMatches:
        getComputedStyle(card, '::before').borderTopLeftRadius ===
        getComputedStyle(card).borderTopLeftRadius,
      sceneHidden:
        card.querySelector('.lv-scene')?.getAttribute('aria-hidden') ?? null,
    })),
  );
  expect(summary.filter((card) => !card.framed)).toHaveLength(3);
  for (const card of summary) {
    expect(card).toEqual({
      framed: card.framed,
      glow: card.framed,
      tilt: false,
      border: card.framed,
      frameRadiusMatches: true,
      sceneHidden: 'true',
    });
  }
  // Nothing animates until a card is hovered, focused or tapped.
  const running = await page.evaluate(
    () =>
      document
        .getAnimations()
        .filter(
          (animation) =>
            animation.playState === 'running' &&
            animation.timeline instanceof DocumentTimeline &&
            animation.effect instanceof KeyframeEffect &&
            animation.effect.target instanceof Element &&
            animation.effect.target.closest('.lv-scene'),
        ).length,
  );
  expect(running).toBe(0);
});

test('card depth keeps fixed accent corners and respects reduced motion', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Pointer perspective requires a fine pointer');
  await page.goto('/');
  const card = page.locator('.fx-live').first();
  await card.scrollIntoViewIfNeeded();
  for (const theme of ['dark', 'light']) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    await page.mouse.move(0, 0);
    const restingMask = await card.evaluate(
      (element) => getComputedStyle(element, '::before').maskSize,
    );
    await card.hover({ position: { x: 30, y: 30 } });
    await expect(card).toHaveAttribute('data-parallax', '');
    await expect
      .poll(() =>
        card.evaluate((element) => {
          const style = getComputedStyle(element);
          const matrix = new DOMMatrixReadOnly(style.transform);
          const frame = getComputedStyle(element, '::before');
          const probe = document.createElement('span');
          probe.style.color = 'var(--accent-fill)';
          element.append(probe);
          const accent = getComputedStyle(probe).color;
          probe.remove();
          return {
            tilted: Math.abs(matrix.m13) > 0.01,
            lifted: matrix.m42 < -5,
            orange: frame.borderTopColor === accent,
          };
        }),
      )
      .toEqual({ tilted: true, lifted: true, orange: true });
    expect(
      await card.evaluate(
        (element) => getComputedStyle(element, '::before').maskSize,
      ),
    ).toBe(restingMask);
    await page.mouse.move(0, 0);
    await expect(card).not.toHaveAttribute('data-parallax', '');
  }
  await card.hover({ position: { x: 30, y: 30 } });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(card).not.toHaveAttribute('data-parallax', '');
  await expect(card).toHaveCSS('transform', 'none');
});

test('MobileCoderz progression fits each locale and theme', async ({
  page,
}) => {
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/experience/`);
    const card = page.locator('.xp-card--progression');
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('.xp-title')).toHaveText('MobileCoderz');
    await expect(card.locator('.xp-role')).toHaveCount(2);
    await expect(card.locator('.xp-role').first()).toHaveClass(
      /xp-role--promoted/,
    );
    for (const theme of ['dark', 'light']) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      const layout = await card.evaluate((element) => ({
        direction: getComputedStyle(element).direction,
        overflow: [...element.querySelectorAll('h2,h3,h4,p,li')].some(
          (child) => child.scrollWidth > child.clientWidth + 1,
        ),
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
      }));
      expect(layout).toEqual({
        direction: prefix === '/ar' ? 'rtl' : 'ltr',
        overflow: false,
        pageOverflow: false,
      });
    }
  }
});

test('collaboration meteors share the subdued CTA treatment', async ({
  page,
}) => {
  for (const prefix of ['', '/ar']) {
    await page.goto(`${prefix}/`);
    const treatments = await page
      .locator(':is(.collaboration-section, .cta-band) .fx-meteors')
      .evaluateAll((elements) =>
        elements.map((element) => ({
          opacity: getComputedStyle(element).opacity,
          mask: getComputedStyle(element).maskImage,
        })),
      );
    expect(treatments).toHaveLength(2);
    expect(treatments[0]).toEqual(treatments[1]);
    expect(Number(treatments[0]?.opacity)).toBeLessThanOrEqual(0.55);
  }
});

test('hero proof cards have clearance and no continuous frame border', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  const row = page.locator('.hero-proof-grid');
  await row.scrollIntoViewIfNeeded();
  const cards = row.locator('.hero-proof-card');
  for (const theme of ['dark', 'light']) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    for (const card of await cards.all()) {
      await card.scrollIntoViewIfNeeded();
      if (!isMobile) await card.hover({ position: { x: 20, y: 20 } });
      await expect
        .poll(() =>
          card.evaluate((element) => {
            const rect = element.getBoundingClientRect();
            const parent = element.parentElement!.getBoundingClientRect();
            const style = getComputedStyle(element);
            return {
              verticalClearance:
                rect.top > parent.top && rect.bottom < parent.bottom,
              border: style.borderTopColor,
              background: style.backgroundClip.includes('border-box'),
            };
          }),
        )
        .toEqual({
          verticalClearance: true,
          border: 'rgba(0, 0, 0, 0)',
          background: false,
        });
    }
  }
  const borders = await page
    .locator('.fx-card-gradient')
    .evaluateAll((elements) =>
      elements.map((element) => getComputedStyle(element).borderTopColor),
    );
  expect(borders.every((color) => color === 'rgba(0, 0, 0, 0)')).toBe(true);
});

test('alternate homepage sections share the Tools dot pattern', async ({
  page,
}) => {
  await page.goto('/');
  const sections = await page
    .locator('section.section-alt')
    .evaluateAll((elements) =>
      elements.map((element) => ({
        id: element.id,
        patterns: element.querySelectorAll('.fx-dots').length,
        image: getComputedStyle(element.querySelector('.fx-dots')!)
          .backgroundImage,
      })),
    );
  expect(sections.some((section) => section.id === 'skills')).toBe(true);
  expect(sections.every((section) => section.patterns === 1)).toBe(true);
  expect(new Set(sections.map((section) => section.image)).size).toBe(1);
});

test('world map renders verified routes, portrait and localized responsive layout', async ({
  page,
}, testInfo) => {
  test.slow();
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/`);
    const map = page.locator('.world-map');
    await map.scrollIntoViewIfNeeded();
    await expect(map.locator('svg')).toHaveAttribute(
      'aria-label',
      /India|الهند/,
    );
    await expect(map.locator('.world-map-route')).toHaveCount(5);
    // Packets travel with composited transforms, and the 52px avatar is a
    // responsive asset rather than the full-size portrait file.
    await expect(map.locator('.world-map-packet').first()).toHaveCSS(
      'offset-path',
      'none',
    );
    await expect(map.locator('img')).toHaveAttribute(
      'srcset',
      /\/_astro\/suprabhat\.[\w-]+\.webp 52w, .+ 104w/,
    );
    expect(
      Number(await map.locator('svg').getAttribute('data-land-points')),
    ).toBeGreaterThan(1000);
    await map.locator('img').scrollIntoViewIfNeeded();
    await expect
      .poll(async () => {
        await map
          .locator('img')
          .evaluate((image) =>
            image.scrollIntoView({ block: 'center', behavior: 'instant' }),
          );
        return map.locator('img').evaluate((image) => {
          const bounds = image.getBoundingClientRect();
          return bounds.top >= 0 && bounds.bottom <= innerHeight;
        });
      })
      .toBe(true);
    await expect
      .poll(() =>
        map
          .locator('img')
          .evaluate(
            (image) =>
              image instanceof HTMLImageElement &&
              image.complete &&
              image.naturalWidth > 0,
          ),
      )
      .toBe(true);
    const countries =
      prefix === '/ar'
        ? ['الهند', 'الدنمارك', 'الصين', 'ألمانيا', 'أستراليا', 'نيوزيلندا']
        : prefix === '/es'
          ? [
              'India',
              'Dinamarca',
              'China',
              'Alemania',
              'Australia',
              'Nueva Zelanda',
            ]
          : [
              'India',
              'Denmark',
              'China',
              'Germany',
              'Australia',
              'New Zealand',
            ];
    await expect(map.locator('.world-map-locations li')).toHaveText(countries);
    for (const country of countries) {
      await expect(map.locator('svg')).toHaveAttribute(
        'aria-label',
        new RegExp(country),
      );
    }
    const cards = page.locator('.collaboration-layout > .fx-live');
    await expect(cards).toHaveCount(3);
    for (const scene of ['chat', 'milestones', 'merge']) {
      await expect(cards.locator(`.lv-scene--${scene} svg`)).toHaveCount(1);
    }
    for (const theme of ['dark', 'light']) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      const result = await page
        .locator('.collaboration-layout')
        .evaluate((element) => ({
          overflow: [...element.querySelectorAll('h3,p,strong,span,li')].some(
            (child) => child.scrollWidth > child.clientWidth + 1,
          ),
          pageOverflow: document.documentElement.scrollWidth > innerWidth,
          direction: getComputedStyle(element).direction,
          mapDirection: getComputedStyle(element.querySelector('svg')!)
            .direction,
          overlap: [...element.children].some((child, index, children) => {
            const bounds = child.getBoundingClientRect();
            return children.slice(index + 1).some((other) => {
              const next = other.getBoundingClientRect();
              return (
                bounds.left < next.right - 1 &&
                bounds.right > next.left + 1 &&
                bounds.top < next.bottom - 1 &&
                bounds.bottom > next.top + 1
              );
            });
          }),
        }));
      expect(result).toEqual({
        overflow: false,
        pageOverflow: false,
        direction: prefix === '/ar' ? 'rtl' : 'ltr',
        mapDirection: 'ltr',
        overlap: false,
      });
      await page.locator('.collaboration-layout').screenshot({
        path: testInfo.outputPath(
          `world-map-${prefix.slice(1) || 'en'}-${theme}.png`,
        ),
      });
    }
  }
  const map = page.locator('.world-map');
  await map.scrollIntoViewIfNeeded();
  await expect(map).not.toHaveAttribute('data-offscreen', '');
  await expect(map.locator('.world-map-packet').first()).toHaveCSS(
    'animation-play-state',
    'running',
  );
  await page.locator('#home').scrollIntoViewIfNeeded();
  await expect(map).toHaveAttribute('data-offscreen', '');
  await expect(map.locator('.world-map-packet').first()).toHaveCSS(
    'animation-play-state',
    'paused',
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.world-map-packet').first()).toHaveCSS(
    'display',
    'none',
  );
  await expect(page.locator('.world-map-halo').first()).toHaveCSS(
    'animation-name',
    'none',
  );
});

test('collaboration bento preserves hover and tap scene animations', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  const cards = page.locator('.collaboration-layout > .fx-live');
  for (const card of await cards.all()) {
    await page.mouse.move(0, 0);
    await scrollToVisible(card);
    const running = () =>
      card
        .locator('.lv-scene')
        .evaluate(
          (scene) =>
            scene
              .getAnimations({ subtree: true })
              .filter((animation) => animation.playState === 'running').length,
        );
    await expect.poll(running).toBe(0);
    if (isMobile) {
      await card.dispatchEvent('pointerdown', {
        pointerId: 17,
        pointerType: 'touch',
        isPrimary: true,
        clientX: 40,
        clientY: 40,
      });
      await card.dispatchEvent('pointerup', {
        pointerId: 17,
        pointerType: 'touch',
        isPrimary: true,
        clientX: 40,
        clientY: 100,
      });
      await expect(card).not.toHaveAttribute('data-active', '');
      await card.tap();
      await expect(card).toHaveAttribute('data-active', '');
    } else {
      await card.hover();
    }
    await expect.poll(running).toBeGreaterThan(0);
    if (isMobile) {
      const heading = page.locator('#collaboration .section-head');
      await scrollToVisible(heading);
      await heading.tap();
    } else {
      await page.mouse.move(0, 0);
    }
    await expect.poll(running).toBe(0);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(
    await cards
      .locator('.lv-scene')
      .evaluateAll(
        (scenes) =>
          scenes.flatMap((scene) => scene.getAnimations({ subtree: true }))
            .length,
      ),
  ).toBe(0);
});

test('hero uses the aurora backdrop and a plain-text name', async ({
  page,
  isMobile,
}) => {
  // The hero engages on the first pointer or focus event that reaches it.
  // Browsers can emit such events on their own after a navigation (a
  // synthetic pointer move at the last known position, for example), and
  // that varies by browser build and runner speed. Hold those events back
  // until the idle assertions are done, then interact for real.
  await page.addInitScript(() => {
    const gate = window as Window & { __holdEngagement?: boolean };
    gate.__holdEngagement = true;
    for (const type of ['pointerover', 'pointerdown', 'focusin']) {
      window.addEventListener(
        type,
        (event) => {
          if (gate.__holdEngagement) event.stopImmediatePropagation();
        },
        true,
      );
    }
  });
  for (const prefix of ['', '/es', '/ar']) {
    // Playwright keeps the virtual pointer position across navigations, and
    // (0, 0) sits on the hero itself. Park the pointer outside the viewport
    // first, otherwise the previous locale's hover/tap fires pointerover on
    // the freshly loaded hero and engages the aurora before the idle
    // assertion below runs.
    await page.mouse.move(-10, -10);
    await page.goto(`${prefix}/`);
    const hero = page.locator('#home');
    await expect(page.locator('.site-header')).toHaveCSS(
      'animation-name',
      'none',
    );
    await expect(page.locator('.site-header')).toHaveCSS('opacity', '1');
    await expect(hero.locator('.fx-aurora-bg')).toHaveCount(1);
    await expect(hero.locator('.fx-aurora-bg')).toHaveCSS(
      'max-block-size',
      '1024px',
    );
    await expect(hero.locator('.fx-grid')).toHaveCount(0);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveAttribute('id', 'hero-heading');
    await expect(page.locator('h1')).toContainText('React');
    await expect(page.locator('#hero-name')).toHaveText(
      prefix === '/ar' ? 'سوبرابهات' : 'Suprabhat Kumar',
    );
    await expect(page.locator('#hero-heading .fx-gradient-text')).toHaveCount(
      0,
    );
    await expect(page.locator('#hero-name .fx-gradient-text')).toHaveCount(0);
    const fill = await page
      .locator('#hero-name')
      .evaluate((element) => getComputedStyle(element).webkitTextFillColor);
    expect(fill).not.toBe('rgba(0, 0, 0, 0)');
    const flow = hero.locator('.fx-aurora-flow');
    // Idle: a static first frame, so no large blended animation layer is
    // promoted before first paint.
    await expect(flow).toHaveCSS('animation-name', 'none');
    await expect(hero).not.toHaveAttribute('data-engaged', '');
    await page.evaluate(() => {
      (window as Window & { __holdEngagement?: boolean }).__holdEngagement =
        false;
    });
    if (isMobile) {
      await hero.locator('.hero-name').tap();
      await expect(hero).toHaveAttribute('data-active', '');
    } else {
      await hero.locator('.hero-content').hover();
    }
    await expect(hero).toHaveAttribute('data-engaged', '');
    await expect(flow).toHaveCSS('animation-name', 'fx-aurora-flow');
    await expect(flow).toHaveCSS('animation-play-state', 'running');
    await page.mouse.move(-10, -10);
    await hero.locator('a.btn').first().focus();
    await expect(flow).toHaveCSS('animation-play-state', 'running');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(flow).toHaveCSS('animation-name', 'none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
});

test('CTA globe loads lazily, is described, and marks India', async ({
  page,
}) => {
  const globeRequests: string[] = [];
  page.on('request', (request) => {
    if (/\/globe\.[\w-]+\.js$/.test(new URL(request.url()).pathname)) {
      globeRequests.push(request.url());
    }
  });
  await page.goto('/ar/');
  await page.waitForLoadState('load');
  expect(globeRequests).toHaveLength(0);

  const globe = page.locator('[data-globe]');
  await expect(globe).toHaveAttribute('role', 'img');
  await expect(globe).toHaveAttribute('data-home-label', 'الهند');
  await expect(globe).toHaveAttribute('aria-label', /الهند/);
  await globe.scrollIntoViewIfNeeded();
  await expect(globe).toHaveAttribute('data-ready', '', { timeout: 15_000 });
  // The first frame paints on the next animation frame after mounting.
  await expect
    .poll(() =>
      globe.locator('canvas').evaluate((canvas) => {
        const context = (canvas as HTMLCanvasElement).getContext('2d');
        if (!context) return 0;
        const { width, height } = canvas as HTMLCanvasElement;
        const pixels = context.getImageData(0, 0, width, height).data;
        let opaque = 0;
        for (let index = 3; index < pixels.length; index += 4 * 97) {
          if ((pixels[index] ?? 0) > 0) opaque++;
        }
        return opaque;
      }),
    )
    .toBeGreaterThan(100);
  await expect(page.locator('.cta-band .fx-meteors')).toHaveCSS(
    'container-type',
    'size',
  );
});

test('contact form shows placeholders and toasts, resetting only on success', async ({
  page,
}) => {
  let succeed = false;
  await page.route('https://api.web3forms.com/submit', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: succeed }),
    }),
  );
  await page.goto('/');
  const form = page.locator('#homepage-contact-form');
  for (const name of ['name', 'email', 'company', 'message']) {
    await expect(form.locator(`[name="${name}"]`)).toHaveAttribute(
      'placeholder',
      /\S/,
    );
  }
  for (const name of ['project_type', 'timeline']) {
    await expect(
      form.locator(`[name="${name}"] option[value=""]`),
    ).toHaveAttribute('disabled', '');
  }

  await form.evaluate((element) => {
    const key = element.querySelector<HTMLInputElement>('[name="access_key"]');
    if (key) key.value = 'test-key';
  });
  await form.locator('[name="name"]').fill('Test Person');
  await form.locator('[name="email"]').fill('test@example.com');
  for (const name of ['project_type', 'timeline']) {
    await expect(form.locator(`[name="${name}"]`)).not.toHaveAttribute(
      'required',
      '',
    );
  }
  await form.locator('[name="message"]').fill('Need a design system.');

  await form.getByRole('button', { name: 'Send enquiry' }).click();
  const failure = page.locator('.toast--error');
  await expect(failure).toBeVisible();
  await expect(failure).toHaveAttribute('role', 'alert');
  await expect(failure).toContainText('Message not sent');
  await expect(form.locator('[name="name"]')).toHaveValue('Test Person');

  succeed = true;
  await form.getByRole('button', { name: 'Send enquiry' }).click();
  const success = page.locator('.toast--success');
  await expect(success).toBeVisible();
  await expect(success).toContainText('Message sent');
  await expect(form.locator('[name="name"]')).toHaveValue('');
  await expect(page.locator('[data-toast-region]')).toHaveAttribute(
    'aria-live',
    'polite',
  );

  await success.getByRole('button', { name: 'Dismiss notification' }).click();
  await expect(success).toHaveCount(0);
  await expect(page).toHaveURL('/contact/thanks/');
});

test('compact header and About photo', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const header = await page.locator('.site-header').evaluate((element) => {
    const box = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return {
      width: box.width,
      center: box.left + box.width / 2,
      viewportCenter: document.documentElement.clientWidth / 2,
      blur: style.backdropFilter,
    };
  });
  expect(header.width).toBeLessThan(900);
  // Fixed elements center on the full window, which includes the reserved
  // scrollbar gutter (scrollbar-gutter: stable), so allow half a gutter.
  expect(Math.abs(header.center - header.viewportCenter)).toBeLessThan(9);
  expect(header.blur).toContain('blur');

  const photo = page.locator('.about-photo img');
  await expect(photo).toHaveAttribute('loading', 'lazy');
  await expect(photo).toHaveAttribute('alt', /Suprabhat Kumar/);
});

test('scenes play on tap on touch screens and never on scroll', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto('/');
  const card = page.locator('.engagement-card').first();
  await card.scrollIntoViewIfNeeded();
  const running = () =>
    page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            (animation) =>
              animation.playState === 'running' &&
              animation.effect instanceof KeyframeEffect &&
              animation.effect.target instanceof Element &&
              animation.effect.target.closest('.lv-scene'),
          ).length,
    );
  expect(await running()).toBe(0);
  await card.locator('h3').tap();
  await expect(card).toHaveAttribute('data-active', '');
  expect(await running()).toBeGreaterThan(0);
  await page.locator('#engagements .section-head').tap();
  await expect(card).not.toHaveAttribute('data-active', '');
  await context.close();
});

test('long page and article headings wrap instead of clipping', async ({
  page,
}) => {
  const paths = [
    '/blog/accessibility-in-react-what-developers-skip/',
    '/es/blog/accessibility-in-react-what-developers-skip/',
    '/ar/blog/accessibility-in-react-what-developers-skip/',
    '/accessibility/',
    '/es/work/analytics-command-center/',
  ];
  for (const width of [360, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const overflowing = await page
        .locator('h1, h2, h3')
        .evaluateAll((headings) =>
          headings
            .filter((heading) => heading.scrollWidth > heading.clientWidth)
            .map((heading) => heading.textContent?.trim()),
        );
      expect(overflowing, `${path} at ${width}px`).toEqual([]);
    }
  }
});

test('scene artwork is lit by one shared set of gradients', async ({
  page,
}) => {
  for (const path of ['/', '/ar/']) {
    await page.goto(path);
    // One definition per page: scenes share it instead of repeating ids.
    await expect(page.locator('#lv-g-a')).toHaveCount(1);
    const ids = await page
      .locator('.lv-defs [id]')
      .evaluateAll((nodes) => nodes.map((node) => node.id));
    expect(new Set(ids).size, path).toBe(ids.length);
    for (const id of ids) {
      await expect(page.locator(`[id="${id}"]`), `${path} #${id}`).toHaveCount(
        1,
      );
    }
    // The paint really resolves to the gradient, with a flat colour behind it.
    const fill = await page
      .locator('.lv-scene .fa')
      .first()
      .evaluate((node) => getComputedStyle(node).fill);
    expect(fill, path).toContain('lv-g-a');
    await expect(page.locator('.lv-defs')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  }
});

test('inner-page titles never split a word that fits their box', async ({
  page,
}) => {
  // The widest unbreakable run (the browser breaks at spaces and hyphens) must
  // fit the title's own width at every size, in every locale.
  const paths = [
    '/blog/react-inp-benchmark/',
    '/es/blog/react-inp-benchmark/',
    '/ar/blog/react-inp-benchmark/',
    '/blog/frontend-best-practices-clean-ui/',
    '/es/blog/accessibility-in-react-what-developers-skip/',
    '/work/react-inp-chunker/',
    '/es/work/performance-modernization/',
    '/ar/work/react-smart-copy/',
  ];
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const tooWide = await page.locator('main h1').evaluate((heading) => {
        const style = getComputedStyle(heading);
        const probe = document.createElement('span');
        probe.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font:${style.font};letter-spacing:${style.letterSpacing}`;
        document.body.append(probe);
        const wide = (heading.textContent ?? '')
          .trim()
          .split(/[\s-]+/)
          .filter((run) => {
            probe.textContent = run;
            return probe.getBoundingClientRect().width > heading.clientWidth;
          });
        probe.remove();
        return wide;
      });
      expect(tooWide, `${path} at ${width}px`).toEqual([]);
    }
  }
});

test('scroll-linked back-to-top ring runs in the production build', async ({
  page,
}) => {
  await page.goto('/about/');
  await expect(page.locator('.btt-ring')).toHaveCSS(
    'animation-name',
    'fx-ring',
  );
  await expect(page.locator('.btt-ring')).toHaveCSS(
    'animation-timeline',
    /^scroll\(root/,
  );
  await page.evaluate(() =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'instant',
    }),
  );
  await expect(page.locator('[data-btt]')).toBeVisible();

  await page.goto('/experience/');
  await expect(page.locator('.xp-rail-fill')).toHaveCSS(
    'animation-timeline',
    '--xp-timeline',
  );
});

test('the current page is marked in the header, mobile menu and footer', async ({
  page,
}) => {
  const cases = [
    { path: '/about/', href: '/about/' },
    // A case study belongs to the Work section.
    { path: '/work/react-inp-chunker/', href: '/work/' },
    { path: '/blog/', href: '/blog/' },
    { path: '/ar/services/', href: '/ar/services/' },
  ];
  for (const { path, href } of cases) {
    await page.goto(path);
    for (const scope of ['.site-nav', '#mob-menu', '.footer-grid']) {
      const current = page.locator(`${scope} a[aria-current="page"]`);
      await expect(current, `${scope} on ${path}`).toHaveCount(1);
      await expect(current).toHaveAttribute('href', href);
    }
    // Each footer destination is listed once, so the marker never doubles.
    const footerHrefs = await page
      .locator('.footer-grid nav a')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute('href') ?? ''),
      );
    expect(new Set(footerHrefs).size, `footer links on ${path}`).toBe(
      footerHrefs.length,
    );
  }

  // Not colour alone: the footer and mobile menu add weight or an underline,
  // and the desktop nav adds a bar.
  await page.goto('/about/');
  const footerStyle = await page
    .locator('.footer-grid a[aria-current="page"]')
    .evaluate((link) => {
      const style = getComputedStyle(link);
      return { weight: style.fontWeight, line: style.textDecorationLine };
    });
  expect(footerStyle).toEqual({ weight: '700', line: 'underline' });
  const mobileLine = await page
    .locator('#mob-menu a[aria-current="page"]')
    .evaluate((link) => getComputedStyle(link).textDecorationLine);
  expect(mobileLine).toBe('underline');
  const bar = await page
    .locator('.desktop-nav a[aria-current="page"]')
    .evaluate((link) => getComputedStyle(link, '::after').content);
  expect(bar).not.toBe('none');

  // The homepage tracks sections by scroll, so the footer marks nothing.
  await page.goto('/');
  await expect(page.locator('.footer-grid a[aria-current]')).toHaveCount(0);
});

test('open-source cards keep their text stack spaced', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('.oss-card');
  await expect(cards).toHaveCount(3);
  for (let index = 0; index < 3; index += 1) {
    const card = cards.nth(index);
    const gaps = await card.evaluate((element) => {
      const bottom = (selector: string) =>
        element.querySelector(selector)?.getBoundingClientRect().bottom ?? 0;
      const top = (selector: string) =>
        element.querySelector(selector)?.getBoundingClientRect().top ?? 0;
      return {
        tagline: top('.oss-tagline') - bottom('.oss-title'),
        description: top('.oss-description') - bottom('.oss-tagline'),
        facts: top('.oss-facts') - bottom('.oss-description'),
      };
    });
    expect(gaps.tagline).toBeGreaterThanOrEqual(8);
    expect(gaps.description).toBeGreaterThanOrEqual(12);
    expect(gaps.facts).toBeGreaterThanOrEqual(16);
  }
});

test('contact form project selects share one aligned row', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'The row stacks to one column on narrow screens.');
  for (const prefix of ['', '/es', '/ar']) {
    await page.goto(`${prefix}/contact/`);
    const form = page.locator('#contact-form');
    test.skip((await form.count()) === 0, 'Form renders only with a key.');
    const boxes = await Promise.all(
      ['project_type', 'timeline'].map((name) =>
        form.locator(`[name="${name}"]`).boundingBox(),
      ),
    );
    const [type, timeline] = boxes;
    expect(type && timeline, prefix).toBeTruthy();
    if (!type || !timeline) continue;
    expect(Math.abs(type.y - timeline.y), prefix).toBeLessThan(1);
    expect(Math.abs(type.width - timeline.width), prefix).toBeLessThan(1);
  }
});

/** From this width a `desktop="grid"` carousel shows every slide at once. */
const CAROUSEL_GRID_FROM = 1041;

/**
 * Homepage sections that show their cards in a carousel. `grid` sections
 * turn into a plain grid on wide screens (see the grid test below).
 */
const carouselSections = [
  { id: 'work', minimumSlides: 2, grid: false },
  { id: 'problems', minimumSlides: 6, grid: true },
  { id: 'engagements', minimumSlides: 4, grid: false },
  { id: 'skills', minimumSlides: 6, grid: true },
] as const;

/** Sections whose carousel scrolls sideways at this viewport width. */
const scrollingCarousels = (width: number) =>
  carouselSections.filter(
    (section) => !section.grid || width < CAROUSEL_GRID_FROM,
  );

test('carousels keep every card reachable and never widen the page', async ({
  page,
}) => {
  test.slow();
  for (const prefix of ['', '/ar']) {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${prefix}/`);
      for (const { id, minimumSlides } of scrollingCarousels(width)) {
        const carousel = page.locator(`#${id} [data-carousel]`);
        const track = carousel.locator('[data-carousel-track]');
        const label = `#${id} on ${prefix || '/en'} at ${width}px`;
        await scrollToVisible(track);
        await expect(carousel, label).toHaveAttribute('data-ready', '');

        // Every service stays in the document for crawlers and screen readers.
        const cards = track.locator('> article');
        const total = await cards.count();
        expect(total, label).toBeGreaterThanOrEqual(minimumSlides);
        await expect(cards.locator('h3'), label).toHaveCount(total);
        await expect(carousel.locator('.cx-count'), label).toContainText(
          String(total).padStart(2, '0'),
        );

        const state = () =>
          page.evaluate((section) => {
            const scroller = document.querySelector<HTMLElement>(
              `#${section} [data-carousel-track]`,
            );
            const root = document.documentElement;
            if (!scroller) throw new Error('Carousel track is missing.');
            return {
              pageOverflow: root.scrollWidth - root.clientWidth,
              offset: Math.abs(scroller.scrollLeft),
              max: scroller.scrollWidth - scroller.clientWidth,
              scrollbar: scroller.offsetHeight - scroller.clientHeight,
            };
          }, id);

        const start = await state();
        expect(start.pageOverflow, label).toBeLessThanOrEqual(0);
        expect(start.scrollbar, label).toBe(0);
        expect(start.max, label).toBeGreaterThan(0);

        const previous = carousel.locator('[data-carousel-step="-1"]');
        const next = carousel.locator('[data-carousel-step="1"]');
        await expect(previous, label).toHaveAttribute('aria-disabled', 'true');
        await expect(next, label).toHaveAttribute('aria-disabled', 'false');

        // "Next" walks to the last card without skipping one or overshooting.
        for (let step = 0; step < total; step += 1) {
          if ((await next.getAttribute('aria-disabled')) === 'true') break;
          const before = (await state()).offset;
          await next.click();
          await expect
            .poll(async () => (await state()).offset, { message: label })
            .toBeGreaterThan(before);
        }
        await expect(next, label).toHaveAttribute('aria-disabled', 'true');
        await expect(previous, label).toHaveAttribute('aria-disabled', 'false');
        await expect(
          carousel.locator('[data-carousel-current]'),
          label,
        ).toHaveText(String(total).padStart(2, '0'));
        const lastCard = await cards.last().boundingBox();
        expect(lastCard, label).not.toBeNull();
        if (lastCard) {
          expect(lastCard.x, label).toBeGreaterThanOrEqual(0);
          expect(lastCard.x + lastCard.width, label).toBeLessThanOrEqual(width);
        }
        const end = await state();
        expect(end.max - end.offset, label).toBeLessThan(2);
        expect(end.pageOverflow, label).toBeLessThanOrEqual(0);

        await previous.click();
        await expect
          .poll(async () => (await state()).offset, { message: label })
          .toBeLessThan(end.offset - 1);
      }
    }
  }
});

test('carousels show their controls before the cards', async ({ page }) => {
  test.slow();
  for (const prefix of ['', '/es', '/ar']) {
    for (const width of [360, 768, 1040, 1041, 1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${prefix}/`);
      for (const { id } of scrollingCarousels(width)) {
        const label = `#${id} on ${prefix || '/en'} at ${width}px`;
        const carousel = page.locator(`#${id} [data-carousel]`);
        await scrollToVisible(carousel.locator('.cx-controls'));
        await expect(carousel, label).toHaveAttribute('data-ready', '');
        const boxes = await page.evaluate((section) => {
          const box = (selector: string) => {
            const node = document.querySelector(`#${section} ${selector}`);
            if (!node) throw new Error(`${selector} is missing.`);
            const { top, bottom, left, right } = node.getBoundingClientRect();
            return { top, bottom, left, right };
          };
          return {
            // The heading's last paragraph: the lead, or a note under it.
            lead: box('.section-head > p:last-of-type'),
            controls: box('.cx-controls'),
            track: box('[data-carousel-track] > article'),
            wrap: box('.cx-head'),
            overflow:
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
          };
        }, id);
        const { lead, controls, track, wrap } = boxes;
        expect(boxes.overflow, label).toBeLessThanOrEqual(0);
        // Always above the cards and inside the page grid.
        expect(controls.bottom, label).toBeLessThanOrEqual(track.top);
        expect(controls.left, label).toBeGreaterThanOrEqual(wrap.left - 0.5);
        expect(controls.right, label).toBeLessThanOrEqual(wrap.right + 0.5);
        if (width >= 1041) {
          // Beside the lead, level with its last line, never touching it.
          expect(Math.abs(controls.bottom - lead.bottom), label).toBeLessThan(
            1,
          );
          const gap =
            prefix === '/ar'
              ? lead.left - controls.right
              : controls.left - lead.right;
          expect(gap, label).toBeGreaterThanOrEqual(24);
        } else {
          expect(controls.top, label).toBeGreaterThanOrEqual(lead.bottom);
        }
        for (const button of await carousel.locator('.cx-btn').all()) {
          await expect(button, label).toBeVisible();
        }
        await expect(carousel.locator('.cx-count'), label).toBeVisible();
      }
    }
  }
});

test('problem cards become a bento without controls on wide screens', async ({
  browser,
}) => {
  // With and without script: the grid and the missing controls are CSS only.
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ javaScriptEnabled });
    const page = await context.newPage();
    for (const prefix of ['', '/ar']) {
      for (const width of [CAROUSEL_GRID_FROM, 1280, 1920]) {
        const label = `${prefix || '/en'} at ${width}px, script ${String(javaScriptEnabled)}`;
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`${prefix}/`);
        const carousel = page.locator('#problems [data-carousel]');
        const track = carousel.locator('[data-carousel-track]');
        await scrollToVisible(track);
        await expect(carousel.locator('.cx-controls'), label).toBeHidden();
        // Nothing scrolls here, so the script drops the track's tab stop.
        if (javaScriptEnabled) {
          await expect(track, label).not.toHaveAttribute('tabindex');
        }
        const layout = await track.evaluate((scroller) => {
          const cards = Array.from(scroller.children, (card) =>
            card.getBoundingClientRect(),
          );
          return {
            overflowX: getComputedStyle(scroller).overflowX,
            hidden: scroller.scrollWidth - scroller.clientWidth,
            columns: new Set(cards.map((card) => Math.round(card.left))).size,
            rows: new Set(cards.map((card) => Math.round(card.top))).size,
            // Two wide cards beside a tall one, then mirrored: the tall cards
            // are the narrow ones and each spans two rows.
            tall: cards.filter((card, _index, all) => {
              const narrowest = Math.min(...all.map((each) => each.width));
              const shortest = Math.min(...all.map((each) => each.height));
              return (
                card.width < narrowest * 1.2 && card.height > shortest * 1.6
              );
            }).length,
            overlapping: cards.filter((card, index) =>
              cards.some(
                (other, otherIndex) =>
                  otherIndex > index &&
                  card.left < other.right - 1 &&
                  other.left < card.right - 1 &&
                  card.top < other.bottom - 1 &&
                  other.top < card.bottom - 1,
              ),
            ).length,
            // The tiles close into one rectangle: only the gaps are empty.
            filled:
              cards.reduce((sum, card) => sum + card.width * card.height, 0) /
                ((Math.max(...cards.map((card) => card.right)) -
                  Math.min(...cards.map((card) => card.left))) *
                  (Math.max(...cards.map((card) => card.bottom)) -
                    Math.min(...cards.map((card) => card.top)))) >
              0.9,
            outside: cards.filter(
              (card) => card.left < 0 || card.right > window.innerWidth,
            ).length,
            pageOverflow:
              document.documentElement.scrollWidth >
              document.documentElement.clientWidth,
          };
        });
        expect(layout, label).toEqual({
          overflowX: 'visible',
          hidden: 0,
          columns: 3,
          rows: 4,
          tall: 2,
          overlapping: 0,
          filled: true,
          outside: 0,
          pageOverflow: false,
        });
      }
    }
    await context.close();
  }
});

test('the stack becomes a 7+5, 7+5, 6+6 bento without controls on wide screens', async ({
  browser,
}) => {
  // With and without script: the bento is CSS only.
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ javaScriptEnabled });
    const page = await context.newPage();
    for (const prefix of ['', '/es', '/ar']) {
      for (const width of [1041, 1280, 1920]) {
        const label = `${prefix || '/en'} at ${width}px, script ${String(javaScriptEnabled)}`;
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`${prefix}/`);
        const track = page.locator('#skills [data-carousel-track]');
        await scrollToVisible(track);
        await expect(
          page.locator('#skills .cx-controls'),
          label,
        ).not.toBeVisible();
        const layout = await track.evaluate((element) => {
          const rtl = getComputedStyle(element).direction === 'rtl';
          const cards = Array.from(element.children, (card) => {
            const box = card.getBoundingClientRect();
            const scene =
              card.querySelector('.lv-scene')?.getBoundingClientRect() ??
              new DOMRect();
            const art =
              card.querySelector('.lv-scene svg')?.getBoundingClientRect() ??
              new DOMRect();
            return {
              group: card.getAttribute('data-stack-group'),
              box,
              // Where the card starts, measured from the leading edge.
              start: rtl ? -box.right : box.left,
              band: scene.height,
              // How large the 320 x 144 artwork is drawn.
              scale: Math.min(art.width / 320, art.height / 144),
              logos: Array.from(
                card.querySelectorAll('.stack-tile img'),
                (logo) => logo.getBoundingClientRect().width,
              ),
              // Rows of technology tiles, so cards in a row can end level.
              tileRows: new Set(
                Array.from(card.querySelectorAll('.stack-tile'), (tile) =>
                  Math.round(tile.getBoundingClientRect().top),
                ),
              ).size,
              copyBelowScene:
                (card.querySelector('.stack-copy')?.getBoundingClientRect()
                  .top ?? 0) >= scene.bottom,
            };
          });
          const rows = new Map<number, typeof cards>();
          for (const card of cards) {
            const top = Math.round(card.box.top);
            rows.set(top, [...(rows.get(top) ?? []), card]);
          }
          const ordered = [...rows.entries()]
            .sort(([first], [second]) => first - second)
            .map(([, row]) => row.sort((a, b) => a.start - b.start));
          const overlaps = cards.some((a, index) =>
            cards
              .slice(index + 1)
              .some(
                (b) =>
                  a.box.left < b.box.right - 1 &&
                  b.box.left < a.box.right - 1 &&
                  a.box.top < b.box.bottom - 1 &&
                  b.box.top < a.box.bottom - 1,
              ),
          );
          return {
            // Leading card first, so the same order holds in RTL.
            rows: ordered.map((row) => row.map((card) => card.group)),
            // Share of the row taken by its leading card.
            shares: ordered.map((row) => {
              const total = row.reduce((sum, card) => sum + card.box.width, 0);
              return Math.round(((row[0]?.box.width ?? 0) / total) * 100);
            }),
            evenRows: ordered.every((row) =>
              row.every(
                (card) =>
                  Math.abs(card.box.height - (row[0]?.box.height ?? 0)) <= 1,
              ),
            ),
            evenTileRows: ordered.every((row) =>
              row.every((card) => card.tileRows === row[0]?.tileRows),
            ),
            overlaps,
            sceneFirst: cards.every((card) => card.copyBelowScene),
            // Every scene is drawn at one size, close to the size it was drawn
            // at, so hairlines and code stay fine instead of growing with
            // wider cards.
            scenesEven: cards.every(
              (card) =>
                Math.abs(card.band - (cards[0]?.band ?? 0)) <= 1 &&
                Math.abs(card.scale - (cards[0]?.scale ?? 0)) < 0.01,
            ),
            scale: cards[0]?.scale ?? 0,
            logosLarge: cards.every((card) =>
              card.logos.every((width) => width >= 32),
            ),
            scrolls: element.scrollWidth > element.clientWidth + 1,
            pageOverflow:
              document.documentElement.scrollWidth >
              document.documentElement.clientWidth,
          };
        });
        expect(layout, label).toMatchObject({
          rows: [
            ['languages', 'data'],
            ['styling', 'backend'],
            ['workflow', 'design'],
          ],
          evenRows: true,
          evenTileRows: true,
          overlaps: false,
          sceneFirst: true,
          scenesEven: true,
          logosLarge: true,
          scrolls: false,
          pageOverflow: false,
        });
        expect(layout.scale, label).toBeGreaterThanOrEqual(0.9);
        expect(layout.scale, label).toBeLessThanOrEqual(1.4);
        const [first, second, third] = layout.shares;
        // 7 of 12, 7 of 12 and 6 of 12 columns, less the gap: the wide
        // card leads each of the first two rows.
        expect(first, label).toBeGreaterThan(55);
        expect(second, label).toBeGreaterThan(55);
        expect(third, label).toBe(50);
      }
    }
    await context.close();
  }
});

test('approach steps form a timeline with the rail on the trailing edge', async ({
  browser,
}) => {
  // With and without script: the timeline is markup and CSS only.
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ javaScriptEnabled });
    const page = await context.newPage();
    for (const prefix of ['', '/es', '/ar']) {
      for (const width of [320, 390, 768, 861, 1280, 1920]) {
        const label = `${prefix || '/en'} at ${width}px, script ${String(javaScriptEnabled)}`;
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`${prefix}/`);
        const steps = page.locator('#approach .step');
        await expect(steps, label).toHaveCount(3);
        await scrollToVisible(steps.first());
        const layout = await page
          .locator('#approach .steps')
          .evaluate((root) => {
            const rtl = getComputedStyle(root).direction === 'rtl';
            const box = (element: Element | null) =>
              element?.getBoundingClientRect() ?? new DOMRect();
            const rail = box(root.querySelector('.steps-rail'));
            const rows = Array.from(root.querySelectorAll('.step'), (step) => ({
              main: box(step.querySelector('.step-main')),
              copy: box(step.querySelector('.step-copy')),
              scene: box(step.querySelector('.lv-scene')),
              marker: box(step.querySelector('.step-num')),
              heading: step.querySelector('h3')?.textContent?.trim() ?? '',
              body: step.querySelector('p')?.textContent?.trim() ?? '',
              number:
                step.querySelector('.step-num')?.textContent?.trim() ?? '',
            }));
            return {
              numbers: rows.map((row) => row.number),
              // Trailing edge: right of the content in LTR, left of it in RTL.
              trailing: rows.every((row) =>
                rtl
                  ? row.marker.right <= row.main.left
                  : row.marker.left >= row.main.right,
              ),
              // The rail runs through the centre of every number.
              centred: rows.every(
                (row) =>
                  Math.abs(
                    rail.left +
                      rail.width / 2 -
                      (row.marker.left + row.marker.width / 2),
                  ) <= 1,
              ),
              sideBySide: rows.every((row) =>
                rtl
                  ? row.scene.right <= row.copy.left
                  : row.copy.right <= row.scene.left,
              ),
              sceneFirst: rows.every((row) => row.scene.bottom <= row.copy.top),
              // The scene keeps the artwork's 320:144 proportions at any size.
              proportional: rows.every(
                (row) =>
                  Math.abs(row.scene.width / row.scene.height - 320 / 144) <
                  0.05,
              ),
              sceneWidth: Math.min(...rows.map((row) => row.scene.width)),
              written: rows.every(
                (row) => row.heading && row.body.length > 120,
              ),
              outside: rows.filter(
                (row) =>
                  Math.min(row.main.left, row.marker.left) < 0 ||
                  Math.max(row.main.right, row.marker.right) >
                    window.innerWidth,
              ).length,
              pageOverflow:
                document.documentElement.scrollWidth >
                document.documentElement.clientWidth,
            };
          });
        const wide = width > 860;
        expect(layout, label).toMatchObject({
          numbers: ['01', '02', '03'],
          trailing: true,
          centred: true,
          sideBySide: wide,
          sceneFirst: !wide,
          proportional: true,
          written: true,
          outside: 0,
          pageOverflow: false,
        });
        // Larger than the 168px-high card scene the section used before.
        if (width >= 1280) {
          expect(layout.sceneWidth, label).toBeGreaterThan(440);
        }
      }
    }
    await context.close();
  }
});

test('problem cards can be scrolled from the keyboard on small screens', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const prefix of ['', '/ar']) {
    await page.goto(`${prefix}/`);
    const track = page.locator('#problems [data-carousel-track]');
    await scrollToVisible(track);
    await expect(page.locator('#problems [data-carousel]')).toHaveAttribute(
      'data-ready',
      '',
    );
    // The cards hold no links, so the track itself is the tab stop.
    await expect(track, prefix).toHaveAttribute('tabindex', '0');
    await track.focus();
    await page.keyboard.press(prefix === '/ar' ? 'ArrowLeft' : 'ArrowRight');
    await expect
      .poll(() => track.evaluate((node) => Math.abs(node.scrollLeft)), {
        message: prefix,
      })
      .toBeGreaterThan(0);
  }
});

test('scrolling a carousel within one slide writes nothing to its controls', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const carousel = page.locator('#engagements [data-carousel]');
  await scrollToVisible(carousel.locator('[data-carousel-track]'));
  await expect(carousel).toHaveAttribute('data-ready', '');
  // A scroll frame must not touch the DOM unless the counter or a button
  // state changes: needless writes re-lay out the rail and make it flicker.
  const writes = await page.evaluate(async () => {
    const root = document.querySelector<HTMLElement>(
      '#engagements [data-carousel]',
    );
    const scroller = root?.querySelector<HTMLElement>('[data-carousel-track]');
    const controls = root?.querySelector('.cx-controls');
    if (!root || !scroller || !controls) throw new Error('Carousel missing.');
    const frame = () =>
      new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    scroller.style.scrollSnapType = 'none';
    scroller.scrollLeft = 4;
    await frame();
    await frame();
    let count = 0;
    const observer = new MutationObserver((records) => {
      count += records.length;
    });
    const options = {
      attributes: true,
      childList: true,
      characterData: true,
      subtree: true,
    };
    observer.observe(controls, options);
    observer.observe(root, { attributes: true });
    for (const left of [8, 12, 16, 20]) {
      scroller.scrollLeft = left;
      await frame();
      await frame();
    }
    count += observer.takeRecords().length;
    observer.disconnect();
    return count;
  });
  expect(writes).toBe(0);
});

test('services carousel scrolls a focused card into view without script', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  await page.goto('/');
  const track = page.locator('#engagements [data-carousel-track]');
  const lastLink = track.locator('> article > a').last();
  await scrollToVisible(track);
  await lastLink.focus();
  await expect(lastLink).toBeInViewport();
  // Controls that need script stay hidden but keep their space.
  await expect(page.locator('#engagements .cx-nav')).toBeHidden();
  await context.close();
});
