import type { SiteCopy } from './types.ts';

export const SITE_EN: SiteCopy = {
  nav: {
    ariaLabel: 'Main',
    skipToContent: 'Skip to content',
    compare: 'Compare',
    docs: 'Docs',
    github: 'GitHub',
    menu: 'Menu',
  },
  footer: {
    tagline: 'A browser agent for your own Chrome that asks before anything leaves it.',
    madeBy: 'Made by',
    privacy: 'Privacy',
    releases: 'Releases',
    language: 'Language',
  },
  theme: {
    toggle: 'Toggle dark mode',
  },
  breadcrumbs: {
    ariaLabel: 'Breadcrumb',
    home: 'Home',
    compare: 'Compare',
    docs: 'Docs',
  },
  common: {
    copy: 'Copy',
    copied: 'Copied',
    updated: 'Updated',
    sources: 'Sources',
  },
  notFound: {
    metaTitle: 'Page not found · Druzhe',
    heading: 'Page not found',
    body: 'This page does not exist or has moved.',
    back: 'Back to the home page',
  },
  home: {
    metaTitle: 'Druzhe: a browser agent for your own Chrome',
    metaDescription:
      'Placeholder. Druzhe lets Claude, Codex or Gemini act in your logged-in Chrome and holds every outgoing request until you approve it.',
    ogImageAlt: 'Druzhe, a browser agent for your own Chrome',
    appDescription: 'A browser agent for your own Chrome that asks before anything leaves it.',
    heroTitle: 'A browser agent for your own Chrome',
    heroLede: 'Placeholder lede. Install with `npx -y druzhe@latest mcp`.',
    faqTitle: 'Questions',
    faq: [{ q: 'Placeholder question?', a: 'Placeholder answer.' }],
  },
};
