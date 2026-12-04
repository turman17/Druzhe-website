import { expect, test, type APIRequestContext } from '@playwright/test';
import { LOCALES, languageAlternates } from '../app/i18n/locales';
import { BASE_PATH } from '../app/site';
import { PROD, SITE_PAGES, expectedSchemaTypes } from './helpers';

// Internal URL → status, shared by the tests in one worker so each link is fetched once.
const statusCache = new Map<string, Promise<number>>();
function statusOf(request: APIRequestContext, url: string) {
  if (!statusCache.has(url)) statusCache.set(url, request.get(url).then((r) => r.status()));
  return statusCache.get(url)!;
}

test('sitemap lists every page in every locale with hreflang alternates', async ({ request }) => {
  const res = await request.get('sitemap.xml');
  expect(res.status()).toBe(200);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs).toEqual(SITE_PAGES.map((p) => p.url));
  const alternates = xml.match(/<xhtml:link rel="alternate"/g) ?? [];
  expect(alternates.length).toBe(locs.length * (LOCALES.length + 1));
});

test('robots.txt points at the sitemap', async ({ request }) => {
  const body = await (await request.get('robots.txt')).text();
  expect(body).toContain(`Sitemap: ${PROD}sitemap.xml`);
});

test('llms.txt links every English page and llms-full.txt', async ({ request }) => {
  const body = await (await request.get('llms.txt')).text();
  expect(body.startsWith('# Druzhe\n')).toBe(true);
  for (const p of SITE_PAGES.filter((p) => p.locale === 'en')) {
    expect(body, p.url).toContain(p.path ? `(${p.url})` : `Website: ${p.url}`);
  }
  expect(body).toContain(`${PROD}llms-full.txt`);
  expect((await request.get('llms-full.txt')).status()).toBe(200);
});

test('unknown URL serves the 404 page', async ({ page }) => {
  const res = await page.goto('no-such-page/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  expect(await page.getAttribute('meta[name="robots"]', 'content')).toContain('noindex');
});

for (const p of SITE_PAGES) {
  test(`/${p.rel}`, async ({ page, request, baseURL }) => {
    const res = await page.goto(p.rel, { waitUntil: 'load' });
    expect(res?.status(), 'status').toBe(200);
    expect(await page.getAttribute('html', 'lang'), 'html lang').toBe(p.locale);
    await expect(page.locator('h1'), 'exactly one h1').toHaveCount(1);

    const title = await page.title();
    expect(title.length, `title length: "${title}"`).toBeGreaterThanOrEqual(10);
    expect(title.length, `title length: "${title}"`).toBeLessThanOrEqual(60);
    const description = (await page.getAttribute('meta[name="description"]', 'content')) ?? '';
    expect(description.length, `description length: "${description}"`).toBeGreaterThanOrEqual(50);
    expect(description.length, `description length: "${description}"`).toBeLessThanOrEqual(155);

    expect(await page.getAttribute('link[rel="canonical"]', 'href'), 'canonical').toBe(p.url);
    const hreflangs = await page.$$eval('link[rel="alternate"][hreflang]', (ls) =>
      ls.map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')]),
    );
    expect(Object.fromEntries(hreflangs), 'hreflang map').toEqual(languageAlternates(p.path));
    expect(hreflangs.length, 'hreflang count').toBe(LOCALES.length + 1);

    const og = (await page.getAttribute('meta[property="og:image"]', 'content')) ?? '';
    expect(og.startsWith(PROD), `og:image under ${PROD}: ${og}`).toBe(true);
    const ogRes = await request.get(og.replace(PROD, baseURL!));
    expect(ogRes.status(), `og:image status: ${og}`).toBe(200);
    expect(ogRes.headers()['content-type']).toMatch(/^image\//);
    expect(await page.getAttribute('meta[name="twitter:card"]', 'content')).toBe('summary_large_image');

    const blocks = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((e) => e.textContent ?? ''));
    const types: string[] = [];
    for (const raw of blocks) {
      const data = JSON.parse(raw);
      for (const node of data['@graph'] ?? [data]) types.push(node['@type']);
    }
    for (const t of expectedSchemaTypes(p.path)) expect(types, 'JSON-LD types').toContain(t);

    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')!));
    const unprefixed = hrefs.filter((h) => h.startsWith('/') && !h.startsWith(`${BASE_PATH}/`));
    expect(unprefixed, `site links missing ${BASE_PATH}/`).toEqual([]);
    const internal = [...new Set(hrefs.filter((h) => h.startsWith(`${BASE_PATH}/`)).map((h) => h.split('#')[0]))];
    for (const href of internal) {
      expect(await statusOf(request, new URL(href, baseURL).href), `link ${href}`).toBe(200);
    }

    const imgs = await page.$$eval('img', (is) =>
      is.map((i) => ({ src: i.currentSrc || i.src, alt: i.getAttribute('alt'), w: i.getAttribute('width'), h: i.getAttribute('height') })),
    );
    for (const img of imgs) {
      expect(await statusOf(request, img.src), `image ${img.src}`).toBe(200);
      expect(img.alt, `alt on ${img.src}`).not.toBeNull();
      expect(img.w && img.h, `width/height on ${img.src}`).toBeTruthy();
    }

    await page.setViewportSize({ width: 360, height: 800 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, 'horizontal overflow at 360 px').toBeLessThanOrEqual(0);
  });
}
