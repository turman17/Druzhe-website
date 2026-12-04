import { test } from '@playwright/test';
import { DEFAULT_LOCALE } from '../app/i18n/locales';
import { SITE_PAGES } from './helpers';

// Full-page captures to test-results/screenshots/<name>-<desktop|mobile>-<light|dark>.png.
// English pages plus the ja and uk home pages by default; SHOTS=all captures every locale.
const pages =
  process.env.SHOTS === 'all'
    ? SITE_PAGES
    : SITE_PAGES.filter((p) => p.locale === DEFAULT_LOCALE || p.rel === 'ja/' || p.rel === 'uk/');
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };

for (const p of pages) {
  const name = (p.rel || 'home').replace(/\/$/, '').replace(/\//g, '_');
  test(`screenshots /${p.rel}`, async ({ page }) => {
    for (const [device, viewport] of Object.entries(VIEWPORTS)) {
      for (const scheme of ['light', 'dark'] as const) {
        await page.setViewportSize(viewport);
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
        await page.goto(p.rel, { waitUntil: 'networkidle' });
        await page.screenshot({ path: `test-results/screenshots/${name}-${device}-${scheme}.png`, fullPage: true });
      }
    }
  });
}
