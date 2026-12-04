# Druzhe Website

Site for [Druzhe](../browser-agent), a browser agent for your own Chrome that asks before anything leaves it. Next.js 15 static export, React 19, TypeScript, 9 locales. Architecture mirrors Converter-website (FinderConvert) and Domovy-website.

## Develop

```bash
npm install
npm run dev -- -p 3000   # http://localhost:3000/Druzhe-website/
npx tsc --noEmit         # a key missing from any locale fails here
```

## Test

```bash
npm test   # builds out/, then serves and tests it
```

Playwright builds and serves `out/` like GitHub Pages (`scripts/serve-out.mjs`, port 3005 or `PORT`; `npm start` runs it by hand). Locally a server already running on that port is reused without a rebuild, so stop it or run `npm run build` after changes; CI always builds. To test `next dev` instead: `BASE_URL=http://localhost:3000/Druzhe-website/ npm test`.

- `tests/seo.spec.ts`: for every sitemap URL, status, one `h1`, `html lang`, title ≤ 60 and description ≤ 155 chars, canonical, hreflang (9 locales + x-default), OG/Twitter image served, JSON-LD parses with the expected types, internal links and images return 200, no horizontal scroll at 360 px. Also the sitemap, robots.txt and 404.
- `tests/ui.spec.ts`: theme toggle and persistence, mobile menu, language switcher, keyboard use, copy fallback.
- `tests/screenshots.spec.ts`: full-page captures, desktop and mobile × light and dark, to `test-results/screenshots/` (English pages; `SHOTS=all npm test` for every locale).

## Build

```bash
npm run build   # exports to out/
```

Do not run a build while `next dev` is running; stop dev and `rm -rf .next` first.

## Deploy

GitHub Pages project site at https://turman17.github.io/Druzhe-website/ via `.github/workflows/deploy.yml` (push to `main`; it type-checks and runs the tests on the built `out/` before uploading it). `next.config.mjs` sets `basePath: '/Druzhe-website'` and `trailingSlash: true`; `public/.nojekyll` lets `_next/` be served. With a custom domain, drop `basePath`, update `app/site.ts` (`SITE_URL`, `BASE_PATH`), the paths in `public/site.webmanifest` and `scripts/serve-out.mjs`, and add a `CNAME` file.

## Locales and content

Locales live in `app/i18n/locales.ts`: `en` (default, unprefixed, `app/(default)/`), `zh-CN`, `ja`, `es`, `pt-BR`, `de`, `fr`, `ko`, `uk` (`app/[locale]/`). `localeHref`, `localeUrl` and `languageAlternates` build links, canonicals and hreflang.

All visible text is data, typed so a missing key fails `tsc`:

- `app/i18n/site.<locale>.ts` (`SiteCopy` in `types.ts`): nav, footer, shared UI strings and the landing page.
- `app/content/{compare,docs,privacy}.<locale>.ts` (`app/content/types.ts`): compare pages (`claude-in-chrome`, `playwright-mcp`, `browser-use`), docs (`install`, `safety`, `flows`) and privacy. Sections are lists of blocks (`p`, `list`, `code`, `table`, `note`) rendered by `components/Sections.tsx`.

Text fields may use `**bold**`, `[link](href)` and `` `code` `` (`components/Rich.tsx`). Commands stay English in every locale. Every claim must come from the app repo (README, `docs/`, bench files); compare pages cite sources and carry a date.

To add a page: add it to the content type and `PAGES` in `app/content/index.ts` (sitemap, OG cards and tests pick it up), then add routes under both route groups.

## SEO

`app/i18n/metadata.ts` builds title, description, canonical, hreflang, OG and Twitter tags per page; `app/seo/jsonld.ts` has SoftwareApplication, Organization, FAQPage, BreadcrumbList and TechArticle builders, rendered by `components/JsonLd.tsx`. `app/sitemap.ts` and `app/robots.ts` are generated at build time.

## Social cards and icons

`npm run og` renders a 1200x630 card per page and locale to `public/og/<locale>/<page>.jpg` (title from the content files) and the PNG icons in `public/assets/` from the app's brand mark. Re-run it after changing a title. Needs Node 22.18+ and Google Chrome.

## Notes

- Palette from the app's `design/tokens.css`: teal `#0F766E` for the brand, amber for "needs you". Tokens in `app/globals.css` use `light-dark()`: the system scheme by default, the header toggle pins one (stored in `localStorage`, applied before paint).
- System font stacks only; no external requests.
- At launch, submit `sitemap.xml` in Google Search Console (and Bing Webmaster Tools). `robots.txt` and `llms.txt` stay under the subpath until a custom domain exists.
- The install buttons go to the install guide until the Chrome Web Store listing is live; then set `CHROME_STORE_URL` in `app/site.ts`.
- Analytics slot is a comment in `components/RootDocument.tsx`.
