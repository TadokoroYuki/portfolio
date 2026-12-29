import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { getDictionary, locales, type Locale } from '../../app/i18n';
import { contactEmail, projectIds, projects, sources } from '../../app/data/evidence';
import { tracks, type Skill } from '../../app/data/skill-map';
import { pagePath } from '../../app/seo';

const allTopics = tracks.flatMap<Skill>((track) => track.topics);
const frontend = tracks.find((track) => track.id === 'frontend')!;
const countPublic = (topics: readonly Skill[]) =>
  topics.filter((t) => t.status === 'publicWork').length;

const hasNoOverflow = async (page: Page) =>
  expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth))
    .toBeLessThanOrEqual(1);

async function aligned(page: Page, id: string) {
  await expect(page).toHaveURL(new RegExp('#' + id + '$'));
  await expect
    .poll(
      () =>
        page.locator('#' + id).evaluate((el) => {
          const header = document.querySelector('.site-header')!.getBoundingClientRect();
          const target = el.getBoundingClientRect();
          const bottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
          return (
            target.top >= header.bottom - 2 &&
            (target.top <= header.bottom + 2 || (bottom && target.top < innerHeight))
          );
        }),
      { message: 'Visible below sticky header: #' + id }
    )
    .toBe(true);
}

async function switchTo(page: Page, language: Locale, path: string) {
  const link = page.locator(`nav a[hreflang="${language}"]`);
  await expect(link).toHaveAttribute('href', path);
  await link.click();
  await expect(page.locator('html')).toHaveAttribute('lang', language);
  await expect(page).toHaveURL(path);
}

async function accessibility(page: Page) {
  const report = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const findings = report.violations.map((v) => ({
    id: v.id,
    nodes: v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
  }));
  expect(findings).toEqual([]);
}

const browserErrors = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  page.on('request', (request) => {
    if (!['127.0.0.1', ''].includes(new URL(request.url()).hostname)) errors.push(request.url());
  });
  browserErrors.set(page, errors);
});
test.afterEach(async ({ page }) => {
  expect(browserErrors.get(page)).toEqual([]);
});

for (const locale of locales) {
  const other = locale === 'ja' ? 'en' : 'ja';
  const dict = getDictionary(locale);
  const home = pagePath(locale);

  test(`${locale} · direct anchors, reloads and round-trip language changes`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const id of ['projects', 'now', 'skills']) {
      const suffix = '?ref=work#' + id;
      await page.goto(home + suffix);
      await aligned(page, id);
      await page.reload();
      await aligned(page, id);
      await switchTo(page, other, pagePath(other) + suffix);
      await aligned(page, id);
      await switchTo(page, locale, home + suffix);
      await aligned(page, id);
    }
    await page.goto(home);
    await page.locator('.hero-links a[href="#projects"]').click();
    await page.reload();
    await aligned(page, 'projects');
  });

  test(`${locale} · skip link, section navigation and keyboard focus`, async ({
    page,
    isMobile,
    browserName,
  }) => {
    await page.goto(home);
    const skip = page.getByRole('link', { name: dict.skip });
    // WebKit follows the host OS full-keyboard-access setting for Tab.
    if (browserName === 'webkit') await skip.focus();
    else await page.keyboard.press('Tab');
    await expect(skip).toBeFocused();
    expect(
      await skip.evaluate((el) => {
        const { left, top, right, bottom } = el.getBoundingClientRect();
        return [left + 5, (left + right) / 2, right - 5].every(
          (x) => document.elementFromPoint(x, (top + bottom) / 2) === el
        );
      })
    ).toBeTruthy();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    if (browserName === 'chromium') {
      await page.keyboard.press('Tab');
      await expect(page.locator('.hero-links a').first()).toBeFocused();
    }
    if (isMobile) {
      const button = page.locator('.menu-button');
      const menu = page.locator('#mobile-navigation');
      await expect(button).toHaveAttribute('aria-controls', 'mobile-navigation');
      await expect(menu).toBeHidden();
      await button.focus();
      await page.keyboard.press('Enter');
      await expect(menu).toBeVisible();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      if (browserName === 'chromium') {
        await page.keyboard.press('Tab');
        await expect(menu.locator('a').first()).toBeFocused();
      }
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(button).toBeFocused();
      await page.keyboard.press('Space');
      await menu.getByRole('link', { name: dict.nav.items.skills }).tap();
      await expect(menu).toBeHidden();
    } else {
      await page.locator('.desktop-nav a[href="#skills"]').click();
    }
    await aligned(page, 'skills');
    if (browserName === 'chromium') {
      await page.keyboard.press('Tab');
      await expect(page.locator('#skills a').first()).toBeFocused();
    }
    await page.getByRole('link', { name: dict.back }).click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(2);
  });

  test(`${locale} · sources, keyboard disclosures, filter and contact`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(home + '#projects');
    for (const id of projectIds) {
      const source = sources[projects[id].primary];
      await expect(page.locator(`#projects a[href="${source.href}"]`)).toBeVisible();
    }
    await hasNoOverflow(page);
    const map = page.locator('#skills');
    for (const track of tracks) {
      const group = map.locator(`[data-track="${track.id}"]`);
      const summary = group.locator('summary');
      if (track.id !== 'api') {
        if (isMobile) await summary.tap();
        else {
          await summary.focus();
          await page.keyboard.press('Enter');
        }
      }
      await expect(group.locator('li:visible')).toHaveCount(track.topics.length);
      for (const topic of track.topics) {
        const row = map.locator(`[data-topic="${topic.id}"]`);
        await expect(row).toContainText(dict.skills.status[topic.status]);
        if (topic.status === 'publicWork') {
          const source = sources[topic.source];
          await expect(row.locator('.proof')).toHaveAttribute('href', source.href);
          await expect(row.locator('time')).toHaveAttribute('datetime', source.date);
        } else await expect(row.locator('a')).toHaveCount(0);
      }
    }
    const filter = map.getByRole('checkbox');
    await filter.check();
    await expect(map.locator('.topic:visible')).toHaveCount(countPublic(allTopics));
    await expect(map.locator('.topic:not([data-status="publicWork"]):visible')).toHaveCount(0);
    await filter.uncheck();
    await expect(map.locator('.topic:visible')).toHaveCount(allTopics.length);
    await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute(
      'href',
      'mailto:' + contactEmail
    );
    // An isolated clipboard double avoids overwriting the user's clipboard.
    await page.evaluate(() =>
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            document.body.dataset.copied = text;
          },
        },
      })
    );
    await page.getByRole('button', { name: dict.contact.copy }).click();
    await expect(page.locator('body')).toHaveAttribute('data-copied', contactEmail);
    await expect(page.locator('#contact [role="status"]')).toHaveText(dict.contact.copied);
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
    await page.getByRole('button', { name: dict.contact.copy }).click();
    await expect(page.locator('#contact [role="status"]')).toHaveText(dict.contact.copyError);
    await hasNoOverflow(page);
  });

  test(`${locale} · article links, demos, translated paths and return to work`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(home);
    for (const id of projectIds) {
      const path = pagePath(locale, id);
      await page.locator(`#projects a[href="${path}"]`).first().click();
      await expect(page).toHaveURL(path);
      await expect(page.locator('h1')).toHaveText(dict.work.cases[id].heading);
      await expect(page.locator('.case-links a').last()).toHaveAttribute(
        'href',
        projects[id].published
      );
      await hasNoOverflow(page);
      const demo = page.locator('#demo');
      const output = demo.locator('output');
      const expected =
        id === 'mdn'
          ? ['[]', '[""]', '["web","api"]']
          : id === 'obsidian-git'
            ? ['2B 3C 4D 5E', '0F 1A', '0F 1A 2B 3C 4D 5E 6F 70']
            : [
                '400 BAD_REQUEST',
                '400 BAD_REQUEST',
                '400 BAD_REQUEST',
                dict.work.demo.mealance.valid,
              ];
      for (const [idx, result] of expected.entries()) {
        await demo.getByRole('radio').nth(idx).check();
        await expect(output).toContainText(result);
        await hasNoOverflow(page);
      }
      // A fragment jump stays in this document. It must keep the selected sample.
      await page.goto(path + '#demo');
      await aligned(page, 'demo');
      await expect(demo.getByRole('radio').last()).toBeChecked();
      await expect(output).toContainText(expected[expected.length - 1]);
      await switchTo(page, other, pagePath(other, id) + '#demo');
      await aligned(page, 'demo');
      await switchTo(page, locale, path + '#demo');
      if (isMobile) await page.locator('.menu-button').tap();
      const selector = isMobile ? '.mobile-nav' : '.desktop-nav';
      await page.locator(selector + ' a[href="' + home + '#projects"]').click();
      await aligned(page, 'projects');
    }
  });

  test(`${locale} · light and dark themes, expanded skills and WCAG checks`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(home);
    await expect(page.locator('html')).toHaveClass(/light/);
    const landscape = page.getByRole('img', { name: dict.hero.scene });
    await expect(landscape).toHaveAttribute('src', '/art/fuji.svg');
    await expect(landscape).toHaveCSS('filter', 'none');
    await accessibility(page);
    if (isMobile) {
      await page.locator('.menu-button').tap();
      await accessibility(page);
      await page.keyboard.press('Escape');
    }
    await page.getByRole('button', { name: dict.nav.theme.toDark }).click();
    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(landscape).toHaveAttribute('src', '/art/fuji.svg');
    await expect(landscape).not.toHaveCSS('filter', 'none');
    for (const summary of await page.locator('details summary').all()) {
      if (!(await summary.evaluate((el) => el.parentElement!.hasAttribute('open'))))
        await summary.click();
    }
    await accessibility(page);
    await page.getByRole('button', { name: dict.nav.theme.toLight }).click();
    for (const id of projectIds) {
      await page.goto(pagePath(locale, id));
      await accessibility(page);
    }
  });
}

for (const locale of locales) {
  const other = locale === 'ja' ? 'en' : 'ja';
  const home = pagePath(locale);
  test(
    locale + ' · deep links to skill groups and the evidence filter survive language changes',
    async ({ page }) => {
      await page.goto(home + '?ref=work#skills');
      await expect(page.locator('.theme-button')).toBeEnabled();
      const filter = page.getByRole('checkbox');
      await filter.check();
      const target = 'skills-frontend';
      const indexLink = page.locator('.track-index a[href="#' + target + '"]');
      const group = page.locator('#' + target);
      await indexLink.click();
      await aligned(page, target);
      await expect(group).toHaveJSProperty('open', true);
      await expect(group.locator('li:visible')).toHaveCount(countPublic(frontend.topics));
      const suffix = '?ref=work&evidence=public#' + target;
      await switchTo(page, other, pagePath(other) + suffix);
      await aligned(page, target);
      await expect(filter).toBeChecked();
      await expect(group).toHaveJSProperty('open', true);
      await expect(group.locator('li:visible')).toHaveCount(countPublic(frontend.topics));
      await page.reload();
      await aligned(page, target);
      await expect(filter).toBeChecked();
      await group.locator('summary').click();
      await expect(page).toHaveURL(pagePath(other) + '?ref=work&evidence=public#skills');
      await expect(group).toHaveJSProperty('open', false);
      await filter.uncheck();
      await group.locator('summary').click();
      await switchTo(page, locale, home + '?ref=work#' + target);
      await aligned(page, target);
      await expect(group.locator('li:visible')).toHaveCount(frontend.topics.length);
      for (const track of tracks) {
        const id = 'skills-' + track.id;
        await page.locator('.track-index a[href="#' + id + '"]').click();
        await expect(page.locator('#' + id)).toHaveJSProperty('open', true);
        await aligned(page, id);
        await expect(page.locator('.desktop-nav a[href="#skills"]')).toHaveAttribute(
          'aria-current',
          'location'
        );
      }
      await hasNoOverflow(page);
    }
  );

  test(
    locale + ' · the profile, contact and manual scrolling retain the current section',
    async ({ page, isMobile }) => {
      await page.goto(home + '#about');
      await aligned(page, 'about');
      await switchTo(page, other, pagePath(other) + '#about');
      await aligned(page, 'about');
      if (isMobile) {
        await page.evaluate(() => {
          window.dispatchEvent(new Event('touchmove'));
          scrollTo(0, document.documentElement.scrollHeight);
        });
      } else await page.mouse.wheel(0, 10000);
      await aligned(page, 'contact');
      await switchTo(page, locale, home + '#contact');
      await aligned(page, 'contact');
      await page.locator('.brand').click();
      await aligned(page, 'home');
      await expect(page.locator('nav a[hreflang="' + other + '"]')).toHaveAttribute(
        'href',
        pagePath(other) + '#home'
      );
    }
  );

  test(
    locale +
      ' · work illustrations and arrows open their own articles, then continue to the next case',
    async ({ page }) => {
      await page.goto(home);
      for (const [index, id] of projectIds.entries()) {
        const card = page.locator('.project-card').nth(index);
        await expect(card.locator('a')).toHaveCount(2);
        for (const selector of ['.project-art', '.read-case']) {
          // The previous fragment can still be scrolling. Let Playwright wait for
          // the card to settle and click the actual artwork or arrow within it.
          const target = card.locator(selector);
          await expect(target).toBeVisible();
          const position = await target.evaluate((part) => {
            const el = part.closest('article')!;
            const box = el.getBoundingClientRect();
            const hit = part.getBoundingClientRect();
            return {
              x: hit.left - box.left - el.clientLeft + hit.width / 2,
              y: hit.top - box.top - el.clientTop + hit.height / 2,
            };
          });
          await card.click({ position });
          await expect(page).toHaveURL(pagePath(locale, id));
          if (selector === '.read-case') {
            await page.locator('.next-case').click();
            const next = projectIds[(index + 1) % projectIds.length];
            await expect(page).toHaveURL(pagePath(locale, next));
            await expect(page.locator('h1')).toHaveText(
              getDictionary(locale).work.cases[next].heading
            );
            await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(3);
          }
          await page.locator('.case-study > a').click();
          await aligned(page, 'projects');
        }
      }
    }
  );
}

test('skill evidence links to the correct interactive example in both languages', async ({
  page,
}) => {
  for (const locale of locales) {
    for (const track of tracks) {
      for (const topic of track.topics) {
        if (!('demo' in topic)) continue;
        const anchor = 'skills-' + track.id;
        const response = await page.goto(pagePath(locale) + '#' + anchor);
        // Subsequent links revisit the same localized page with a new fragment.
        expect([200, 304]).toContain(response?.status());
        await expect(page.locator('.theme-button')).toBeEnabled();
        await aligned(page, anchor);
        const link = page.locator('[data-topic="' + topic.id + '"] .demo-link');
        const path = pagePath(locale, topic.demo) + '#demo';
        await expect(link).toHaveAttribute('href', path);
        await link.click();
        await expect(page).toHaveURL(path);
        await aligned(page, 'demo');
        await expect(page.locator('.theme-button')).toBeEnabled();
        const output = page.locator('output');
        const first = await output.innerText();
        await page.getByRole('radio').first().focus();
        await page.keyboard.press('ArrowRight');
        await expect(page.getByRole('radio').nth(1)).toBeChecked();
        if (topic.demo !== 'mealance') await expect(output).not.toHaveText(first);
      }
    }
  }
});

test('system theme, reduced motion and short viewports', async ({ page, isMobile }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/en');
  await expect(page.locator('.theme-button')).toBeEnabled();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.locator('.landscape')).not.toHaveCSS('filter', 'none');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  if (isMobile) {
    await page.setViewportSize({ width: 568, height: 280 });
    const toggle = page.locator('.menu-button');
    await toggle.tap();
    const menu = page.locator('#mobile-navigation');
    await expect(menu).toBeVisible();
    await menu.locator('a[href="#contact"]').tap();
    await aligned(page, 'contact');
    await toggle.tap();
    await page.setViewportSize({ width: 900, height: 420 });
    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('.desktop-nav')).toBeVisible();
  } else {
    await page.setViewportSize({ width: 1024, height: 480 });
    await page.locator('.desktop-nav a[href="#contact"]').click();
    await aligned(page, 'contact');
  }
  await hasNoOverflow(page);
});
