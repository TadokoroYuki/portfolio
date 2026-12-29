import { test, expect } from '@playwright/test';
import { getDictionary, locales } from '../../app/i18n';
import { projectIds, projects, profile } from '../../app/data/evidence';
import { origin, pagePath } from '../../app/seo';

test.describe('Indexable pages and their public assets', () => {
  test('redirect, error status, icon, robots and sitemap', async ({ request }) => {
    const root = await request.get('/', { maxRedirects: 0 });
    expect([307, 308]).toContain(root.status());
    expect(root.headers().location).toBe('/ja');
    for (const path of [
      '/xx',
      '/en/work/unknown',
      '/ja/unknown',
      '/xx/opengraph-image',
      '/en/work/unknown/opengraph-image',
    ]) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(404);
    }
    const assets = [
      '/icon.svg',
      '/art/fuji.svg',
      ...projectIds.map((id) => '/art/' + projects[id].art + '.svg'),
      '/fonts/cormorant-garamond.woff',
      '/fonts/shippori-mincho.woff',
    ];
    for (const asset of assets) {
      const response = await request.get(asset);
      expect(response.status(), asset).toBe(200);
      expect(response.headers()['content-type']).toContain(
        asset.endsWith('.svg') ? 'image/svg+xml' : 'font/woff'
      );
      expect(response.headers()['cache-control'], asset).toBe('public, max-age=3600');
    }
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap: ' + origin + '/sitemap.xml');
    const oldSitemap = await request.get('/sitemap-0.xml', { maxRedirects: 0 });
    expect(oldSitemap.status()).toBe(308);
    expect(oldSitemap.headers().location).toBe('/sitemap.xml');
    const sitemap = await (await request.get('/sitemap.xml')).text();
    const expected = locales.flatMap((locale) =>
      [undefined, ...projectIds].map((id) => origin + pagePath(locale, id))
    );
    const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
    expect(urls.sort()).toEqual(expected.sort());
    expect(sitemap.match(/hreflang="x-default"/g)).toHaveLength(urls.length);
  });

  for (const locale of locales) {
    test(locale + ' · rendered head, internal URLs and social PNGs', async ({ page, request }) => {
      for (const id of [undefined, ...projectIds]) {
        const path = pagePath(locale, id);
        const url = origin + path;
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('h1')).toHaveCount(1);
        if (!id) {
          const data = JSON.parse(
            await page.locator('script[type="application/ld+json"]').innerText()
          );
          expect(data).toMatchObject({
            '@type': 'ProfilePage',
            url,
            inLanguage: locale,
            mainEntity: {
              '@type': 'Person',
              name: await page.locator('h1').innerText(),
              sameAs: [profile],
            },
          });
          expect(data.mainEntity).not.toHaveProperty('email');
        }
        const title = await page.title();
        expect(title).toContain(locale === 'ja' ? '田所 佑基' : 'Yuki Tadokoro');
        await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', url);
        for (const lang of [...locales, 'x-default'] as const) {
          await expect(page.locator(`head link[hreflang="${lang}"]`)).toHaveAttribute(
            'href',
            origin + pagePath(lang === 'x-default' ? 'ja' : lang, id)
          );
        }
        for (const tag of ['og', 'twitter']) {
          const attr = tag === 'og' ? 'property' : 'name';
          await expect(page.locator(`head meta[${attr}="${tag}:title"]`)).toHaveAttribute(
            'content',
            title
          );
          await expect(page.locator(`head meta[${attr}="${tag}:image"]`)).toHaveAttribute(
            'content',
            url + '/opengraph-image'
          );
        }
        await expect(page.locator('head meta[property="og:url"]')).toHaveAttribute('content', url);
        const card = await request.get(path + '/opengraph-image');
        expect(card.status(), path).toBe(200);
        expect(card.headers()['content-type']).toContain('image/png');
        const data = await card.body();
        expect([data.readUInt32BE(16), data.readUInt32BE(20)]).toEqual([1200, 630]);

        const broken = await page.evaluate(() => {
          const ids = Array.from(document.querySelectorAll('[id]'), (el) => el.id);
          const duplicates = ids.filter((val, i) => ids.indexOf(val) !== i);
          const anchors = Array.from(document.links).filter(
            (a) =>
              a.pathname === location.pathname &&
              a.hash &&
              !document.getElementById(a.hash.slice(1))
          );
          const references = Array.from(
            document.querySelectorAll('[aria-controls],[aria-labelledby]')
          ).filter((el) => {
            const ref = el.getAttribute('aria-controls') || el.getAttribute('aria-labelledby');
            return !ref || !document.getElementById(ref);
          });
          return [
            ...duplicates,
            ...anchors.map((a) => a.href),
            ...references.map((el) => el.outerHTML),
          ];
        });
        expect(broken).toEqual([]);
      }
    });
  }
});

test('links remain reachable at narrow widths and with 200% text', async ({ page }) => {
  for (const [width, zoom] of [
    [320, 100],
    [768, 100],
    [832, 100],
    [1024, 100],
    [320, 200],
    [390, 200],
    [832, 200],
  ]) {
    await page.setViewportSize({ width, height: 800 });
    for (const locale of locales) {
      await page.goto(pagePath(locale));
      await page.evaluate((percent) => {
        document.documentElement.style.fontSize = percent + '%';
        document.querySelectorAll('details').forEach((el) => {
          el.open = true;
        });
      }, zoom);
      await page.evaluate(() => document.fonts.ready);
      const problems = await page.evaluate(() => {
        const targets = Array.from(document.querySelectorAll('a,button,summary,h1,h2,h3,pre'));
        return targets
          .filter((el) => {
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && (rect.left < -1 || rect.right > innerWidth + 1);
          })
          .map((el) => el.textContent);
      });
      expect(problems, locale + ' at ' + width + 'px and ' + zoom + '%').toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width + 1
      );
      if (zoom === 200 && width === 832) {
        const toggle = page.locator('.menu-button');
        await toggle.click();
        await expect(page.locator('#mobile-navigation')).toBeVisible();
        await page.evaluate(() => document.documentElement.style.removeProperty('font-size'));
        await expect(toggle).toBeHidden();
        await expect(toggle).toHaveAttribute('aria-expanded', 'false');
        await expect(page.locator('.desktop-nav')).toBeVisible();
      }
    }
  }
});

test('missing pages return a bilingual 404 with working recovery paths', async ({ page }) => {
  for (const path of ['/unknown', '/ja/missing', '/en/work/unknown']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('404');
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toHaveCount(1);
    for (const lang of locales) {
      await expect(page.locator('section[lang="' + lang + '"] a')).toHaveAttribute(
        'href',
        pagePath(lang) + '#projects'
      );
    }
  }
  await page.locator('section[lang="en"] a').click();
  await expect(page).toHaveURL('/en#projects');
});

test.describe('Without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('navigation, proof links, disclosure and contact stay available', async ({ page }) => {
    for (const locale of locales) {
      await page.goto(pagePath(locale));
      await expect(page.locator('.menu-button')).toBeHidden();
      await expect(page.locator('.theme-button')).toBeHidden();
      await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
      await expect(page.locator('.copy-email button')).toBeHidden();
      const scene = page.getByRole('img', { name: getDictionary(locale).hero.scene });
      await expect(scene).toBeVisible();
      await scene.evaluate((el: HTMLImageElement) => el.decode());
      await page.locator('.desktop-nav a[href="#skills"]').click();
      await expect(page).toHaveURL(pagePath(locale) + '#skills');
      await page.locator('#skills-testing summary').click();
      await expect(page.locator('#skills-testing .proof').first()).toBeVisible();
      await page.locator('#projects h3 a').nth(1).click();
      await expect(page).toHaveURL(pagePath(locale, 'mdn'));
      await expect(page.locator('.demo output')).toContainText('[]');
      await expect(page.locator('.choices label:visible')).toHaveCount(1);
      await expect(page.locator('.references a').first()).toBeVisible();
    }
  });
});

test.describe('Illustrations on high-density displays', () => {
  test.use({ deviceScaleFactor: 2 });

  test('one vector landscape serves both themes without moving the work list', async ({
    page,
    isMobile,
  }) => {
    const requests: string[] = [];
    page.on('request', (request) => {
      const file = new URL(request.url()).pathname;
      if (file.startsWith('/art/')) requests.push(file);
    });
    const locale = isMobile ? 'ja' : 'en';
    const { hero, nav } = getDictionary(locale);
    await page.goto(pagePath(locale));
    const landscape = page.getByRole('img', { name: hero.scene });
    const decode = () =>
      landscape.evaluate(async (img: HTMLImageElement) => {
        await img.decode();
        return [img.naturalWidth, img.naturalHeight];
      });
    await expect(landscape).toBeVisible();
    await expect(page.locator('.theme-button')).toBeEnabled();
    await page.evaluate(() => document.fonts.ready);
    await expect(decode()).resolves.toEqual([560, 336]);
    await expect(landscape).toHaveAttribute('src', '/art/fuji.svg');
    const firstWork = await page.locator('#projects').boundingBox();
    await page.getByRole('button', { name: nav.theme.toDark }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(decode()).resolves.toEqual([560, 336]);
    expect(requests.filter((file) => file === '/art/fuji.svg')).toHaveLength(1);
    expect(await page.locator('#projects').boundingBox()).toEqual(firstWork);
    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(decode()).resolves.toEqual([560, 336]);
    const images = page.locator('.project-card .project-art img');
    await expect(images).toHaveCount(projectIds.length);
    for (const img of await images.all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el: HTMLImageElement) => el.decode());
      await expect(img).toHaveAttribute('alt', '');
    }
    expect([...new Set(requests)].sort()).toEqual([
      '/art/crystal.svg',
      '/art/fuji.svg',
      '/art/handbook.svg',
      '/art/onigiri.svg',
    ]);
  });
});
