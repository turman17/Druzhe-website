import { expect, test } from '@playwright/test';

test('theme toggle flips the scheme and survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const light = await bg();
  await page.getByRole('button', { name: 'Toggle dark mode' }).click();
  expect(await page.getAttribute('html', 'data-theme')).toBe('dark');
  expect(await bg()).not.toBe(light);
  await page.reload();
  expect(await page.getAttribute('html', 'data-theme')).toBe('dark');
  expect(await bg()).not.toBe(light);
});

test('mobile menu opens and lists compare and docs pages', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('');
  await page.getByRole('button', { name: 'Menu' }).or(page.locator('.nav-mobile > summary')).first().click();
  const panel = page.locator('.mobile-panel');
  await expect(panel).toBeVisible();
  await expect(panel.locator('a[href$="/compare/browser-use/"]')).toBeVisible();
  await expect(panel.locator('a[href$="/docs/install/"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
});

test('language switcher links to the same page in another locale', async ({ page }) => {
  await page.goto('docs/safety/');
  await page.locator('details.lang > summary').click();
  await page.locator('details.lang a[hreflang="ja"]').click();
  await expect(page).toHaveURL(/\/Druzhe-website\/ja\/docs\/safety\/$/);
  expect(await page.getAttribute('html', 'lang')).toBe('ja');
});
