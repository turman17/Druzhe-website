// Renders the 1200x630 social card for every page and locale into public/og/<locale>/<og>.jpg,
// plus the PNG app icons in public/assets/. Titles come from the content files, so re-run
// `npm run og` after changing a page title. Needs Node 22.18+ (imports .ts directly) and Google Chrome.
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC = join(ROOT, 'public');

const { LOCALES } = await import('../app/i18n/locales.ts');
const { getSiteCopy } = await import('../app/i18n/index.ts');
const { PAGES, getCompare, getDoc, getPrivacy } = await import('../app/content/index.ts');

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const MARK = `<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#0F766E"/><path d="M9 7.5 23.5 15.6l-6.4 1.45L13.7 24 9 7.5Z" fill="#fff" stroke="#fff" stroke-linejoin="round"/><circle cx="24" cy="24" r="3" fill="#fff"/></svg>`;

/** Card title and kicker for one page, from that locale's content. */
function cardText(locale, og) {
  const site = getSiteCopy(locale);
  const [kind, ...rest] = og.split('-');
  const slug = rest.join('-');
  if (kind === 'home') return { title: site.home.heroTitle, kicker: 'npx -y druzhe@latest mcp' };
  if (kind === 'compare') return { title: getCompare(locale, slug).title, kicker: site.nav.compare };
  if (kind === 'docs') return { title: getDoc(locale, slug).title, kicker: site.nav.docs };
  return { title: getPrivacy(locale).title, kicker: site.footer.privacy };
}

const card = (locale, { title, kicker }) => `<!doctype html><html lang="${locale}"><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#e6f0ee;
  background:radial-gradient(900px 500px at 85% 110%,rgba(45,212,191,.22),transparent 60%),#0b1514;
  font-family:system-ui,-apple-system,'PingFang SC','Hiragino Sans','Apple SD Gothic Neo',sans-serif}
:lang(ja) body{font-family:system-ui,-apple-system,'Hiragino Sans','Noto Sans JP',sans-serif}
:lang(ko) body{font-family:system-ui,-apple-system,'Apple SD Gothic Neo','Noto Sans KR',sans-serif}
.wrap{position:absolute;inset:72px 80px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:16px;font-weight:750;font-size:34px;letter-spacing:-.5px}
.brand svg{width:56px;height:56px}
.kicker{margin-top:auto;font-family:ui-monospace,'SF Mono',Menlo,monospace;font-size:24px;color:#5eead4}
h1{margin-top:18px;font-weight:800;font-size:${title.length > 34 ? 60 : 72}px;line-height:1.08;letter-spacing:-.025em;max-width:1000px}
.bar{position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,#0F766E 0 80%,#D97706 80%)}
</style><body><div class="wrap"><div class="brand">${MARK}<span>Druzhe</span></div>
<p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1></div><div class="bar"></div></body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const locale of LOCALES) {
  for (const page of PAGES) {
    await tab.setContent(card(locale, cardText(locale, page.og)), { waitUntil: 'load' });
    const out = join(PUBLIC, 'og', locale, `${page.og}.jpg`);
    mkdirSync(dirname(out), { recursive: true });
    await tab.screenshot({ path: out, type: 'jpeg', quality: 86 });
  }
}
console.log(`og: ${LOCALES.length * PAGES.length} cards in public/og/`);

mkdirSync(join(PUBLIC, 'assets'), { recursive: true });
for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await tab.setViewportSize({ width: size, height: size });
  // iOS rounds the apple-touch-icon itself, so that one is a full square
  const mark = name.startsWith('apple') ? MARK.replace('rx="9"', 'rx="0"') : MARK;
  await tab.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${mark}`);
  await tab.screenshot({ path: join(PUBLIC, 'assets', name), omitBackground: true });
}
console.log('icons: public/assets/{apple-touch-icon,icon-192,icon-512}.png');
await browser.close();
