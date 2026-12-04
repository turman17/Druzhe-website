# Plan: Druzhe website   spec: docs/specs/website.md   branch: feat/site (repo Druzhe-website)

## Approach
Copy Converter-website's proven skeleton (Next 15 static export, `(default)` + `[locale]` route
groups, `i18n/locales.ts` with hreflang helpers, Playwright, OG script) and replace its content.
All copy lives in typed per-locale content files, so translators touch only data and pages stay
shared. English is written first and frozen, then translated in two parallel groups. A final SEO
and performance pass uses the claude-seo skills (technical, schema, geo, content, competitor-pages)
and Lighthouse. Rejected: Astro (would break the shared pattern of the other three sites); MDX
docs (more tooling for 3 pages).

## Tasks
- [ ] A1 (M) Scaffold from Converter-website: config (basePath `/Druzhe-website`), 9 locales in
      `app/i18n/locales.ts`, typed content types for every page, `RootDocument` with metadata,
      canonical, hreflang, JSON-LD helper, theme (system + toggle, teal/amber tokens), SiteNav with
      LangSwitcher, SiteFooter, sitemap/robots/404, `.nojekyll`, deploy workflow, OG generator,
      Playwright base tests (every sitemap URL: SEO tags, links, images, 360 px overflow).
      Route stubs for every page. README.
      owns: everything except the files B/C/D/E own   verify: `npm run build` + `npm test` green
- [ ] B1 (M) Landing page, English: HomePage sections (hero with video + poster, install copy
      box, connected screenshot, 3 steps, approvals, flows, bench, works-with, FAQ, CTA), assets
      copied from the app repo and optimised (webp/avif, mp4 + poster, fixed aspect).
      owns: components/pages/HomePage.tsx, components/home/*, app/i18n/site.en.ts, public/assets/*
      verify: build + Playwright landing checks + screenshots light/dark   group: B   needs: A1
- [ ] C1 (M) Compare (3) + docs (3) + privacy pages, English, from the app repo README, bench
      files, docs/*.md and docs/privacy.md; every claim sourced.
      owns: components/pages/{Compare,Doc,Privacy}Page.tsx, app/content/*.en.ts
      verify: build + Playwright page checks   group: C   needs: A1
- [ ] D1 (M) Translate everything to zh-CN, ja, ko, uk (native-quality, localized titles and
      descriptions; commands stay English).
      owns: app/i18n/site.{zh-CN,ja,ko,uk}.ts, app/content/*.{zh-CN,ja,ko,uk}.ts
      verify: build + type check (missing keys fail) + Playwright   group: D   needs: B1, C1
- [ ] D2 (M) Translate everything to es, pt-BR, de, fr.
      owns: app/i18n/site.{es,pt-BR,de,fr}.ts, app/content/*.{es,pt-BR,de,fr}.ts
      verify: as D1   group: D   needs: B1, C1
- [ ] E1 (M) SEO and performance pass: claude-seo technical/schema/geo/content audits on the
      built site, fix findings, `public/llms.txt`, OG cards per page, Lighthouse mobile targets
      from the spec on `/` and one compare page, final screenshots.
      owns: fixes anywhere, coordinated by lead after D   verify: spec "How to verify"   needs: D1, D2
- [ ] F1 (S) Lead: code review, cross-review (codex), show screenshots to the user, then create
      the private GitHub repo and push; Pages deploy only after the user's OK.

## Workers
A1 one worker (opus), then B and C in parallel (opus), then D1 and D2 in parallel (opus), then E1.
Each in its own `wt` worktree on `feat/site-<g>`, merged into `feat/site` by the lead.

## Risks
- Translation quality in 8 languages: workers write natively, lead spot-checks with a second model.
- Video weight vs LCP: poster image is the LCP element; video loads lazily, muted, no autoplay on
  reduced motion.
- Compare pages must stay accurate about other tools: cite their docs, date the comparison.
- GitHub Pages on a private repo needs a paid plan; until the repo is public, preview locally.
