# Druzhe website
Goal: a fast, beautiful, multilingual site that ranks for "AI browser agent" searches, shows Druzhe
working in 10 seconds, and gets a visitor from search result to `druzhe` connected in one copy-paste.
Users / context: developers using Claude Code, Codex, Gemini CLI, Cursor who want their agent to
act in their own logged-in Chrome; people comparing Claude in Chrome, Playwright MCP, browser-use.
Same stack and conventions as Converter-website (Next.js 15 static export, GitHub Pages, Playwright).

## Pages (each in every locale)
- `/` landing: hero with the demo video (`druzhe.webp`/MP4 from the app repo), one-line install
  with copy button, "Connected to your agents" screenshot, how it works (3 steps), approvals with
  real values, flows replay with zero model calls, bench numbers, works-with strip, FAQ, final CTA.
- `/compare/claude-in-chrome/`, `/compare/playwright-mcp/`, `/compare/browser-use/`: honest
  feature tables and when to pick the other tool; numbers only where we measured (bench), sourced.
- `/docs/install/`, `/docs/safety/`, `/docs/flows/`: install per OS and per agent, approvals and
  what the guard holds, flows and schedules. Source of truth stays the app repo docs.
- `/privacy/`: the Chrome Web Store privacy policy (from `docs/privacy.md`).
- `/llms.txt`, `sitemap.xml` with hreflang alternates, `robots.txt`, 404.

## Languages (max search reach for a developer tool)
en (default, no prefix), zh-CN, ja, es, pt-BR, de, fr, ko, uk. Human-quality translations written
per locale (not machine-literal), localized titles and descriptions; code and commands stay English.

## Acceptance criteria
- [ ] All pages above exist in 9 locales, statically exported, and deploy to
      turman17.github.io/Druzhe-website/ with basePath, trailing slashes and `.nojekyll`.
- [ ] Each page: unique title (≤60 chars) and description (≤155), canonical, hreflang for all
      locales + x-default, OG/Twitter card image per page (generated), JSON-LD:
      SoftwareApplication + Organization on `/`, FAQPage where there is a FAQ, BreadcrumbList on
      inner pages, TechArticle on docs.
- [ ] Lighthouse mobile ≥ 95 performance, 100 accessibility, 100 SEO, 100 best practices on `/`;
      LCP < 2.0 s; no layout shift from the video (poster + fixed aspect ratio).
- [ ] Light and dark themes (system default + toggle), teal brand from the app (#0F766E, amber
      accent), works at 360 px wide with no horizontal scroll, keyboard and screen-reader usable,
      respects reduced motion.
- [ ] Install command copy button; GitHub, Chrome Web Store (when live) and release links point at
      `turman17/druzhe` and `releases/latest`.
- [ ] No claims that aren't in the app repo (README, bench files, docs). Compare pages cite sources.
- [ ] Playwright tests: every sitemap URL renders, has the SEO tags above, no broken internal links
      or images, no overflow at 360 px; screenshots light/dark, desktop/mobile.

## How to verify
- `npm run build` → `out/`; `npx serve out` and walk every page; `npm test` (Playwright).
- Lighthouse CI on `/` and one compare page (mobile).
- Rich Results check of the JSON-LD; `curl` sitemap and confirm hreflang pairs.
- Screenshots shown to the user before the first deploy.

## Out of scope
- Custom domain (later: drop basePath, add CNAME), analytics, blog, docs search, a hosted demo.
- Publishing: repo creation stays private until the user makes the app public.

## Open questions
- (none)
