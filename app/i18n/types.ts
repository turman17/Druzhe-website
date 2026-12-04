/**
 * Shared UI strings and landing-page copy, per locale (app/i18n/site.<locale>.ts).
 * A key missing from any locale fails `tsc`.
 *
 * Strings marked "rich" may use inline markers rendered by components/Rich.tsx:
 *   **bold**   [link text](href)   `code`
 */
export type SiteCopy = {
  nav: {
    ariaLabel: string;
    /** Visually hidden link to the main content */
    skipToContent: string;
    compare: string;
    docs: string;
    github: string;
    /** Mobile menu button */
    menu: string;
  };
  footer: {
    tagline: string;
    /** e.g. "Made by" — followed by a link to the author */
    madeBy: string;
    privacy: string;
    releases: string;
    /** Label for the language switcher, e.g. "Language" */
    language: string;
  };
  theme: {
    /** Toggle button label */
    toggle: string;
  };
  /** Accessible name of the breadcrumb nav and its crumbs */
  breadcrumbs: {
    ariaLabel: string;
    home: string;
    compare: string;
    docs: string;
  };
  common: {
    copy: string;
    copied: string;
    /** e.g. "Updated" — followed by a date */
    updated: string;
    /** e.g. "Sources" — heading over cited links */
    sources: string;
  };
  notFound: {
    metaTitle: string;
    heading: string;
    body: string;
    back: string;
  };
  /** Landing page (B1 extends this with its sections). */
  home: {
    /** ≤ 60 chars */
    metaTitle: string;
    /** ≤ 155 chars */
    metaDescription: string;
    ogImageAlt: string;
    /** SoftwareApplication description in JSON-LD */
    appDescription: string;
    heroTitle: string;
    /** rich */
    heroLede: string;
    faqTitle: string;
    /** `a` is rich */
    faq: { q: string; a: string }[];
  };
};
