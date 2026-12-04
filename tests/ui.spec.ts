import { expect, test } from '@playwright/test';

test('theme toggle flips the scheme and survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const light = await bg();
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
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

test('keyboard alone works the language menu, install tabs, copy, FAQ and theme toggle', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');

  const lang = page.locator('details.lang');
  await lang.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(lang).toHaveAttribute('open', '');
  await page.keyboard.press('Escape');
  await expect(lang).not.toHaveAttribute('open', '');
  await expect(lang.locator('summary')).toBeFocused();

  await page.getByRole('button', { name: 'Dark mode' }).focus();
  await page.keyboard.press('Enter');
  expect(await page.getAttribute('html', 'data-theme')).toBe('dark');

  const tabs = page.getByRole('tablist').first().getByRole('tab');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('.cmd code').first()).toContainText('curl');

  const copyBtn = page.locator('.install .copy-btn').first();
  await copyBtn.focus();
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('curl -fsSL');

  const faq = page.locator('.faq details, details:has(> summary)').filter({ hasText: 'Is Druzhe free?' }).first();
  await faq.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(faq).toHaveAttribute('open', '');
});

test('copy falls back to selecting the command when the clipboard is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error('blocked'));
  });
  await page.goto('');
  const btn = page.locator('.install .copy-btn').first();
  await btn.click();
  await expect(btn).toHaveText('Press Ctrl+C / ⌘C to copy');
  const code = await page.locator('.install .cmd code').first().textContent();
  expect(await page.evaluate(() => getSelection()?.toString())).toBe(code);
});
