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
    /** Name of the dark mode toggle button; aria-pressed carries its on/off state */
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
    /** Shown when the clipboard is unavailable and the code text is selected instead */
    copyFallback: string;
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
  /**
   * Landing page. Product names, commands, bench figures and the sample request stay in
   * components/home/*; only prose lives here. Rich links may use site paths like `(/privacy/)`;
   * HomePage prefixes them with the base path and locale.
   */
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
    /** Accessible name of the install-method tabs */
    installLabel: string;
    /** One label and one note per install method, in the order brew, curl, npx */
    installTabs: { label: string; note: string }[];
    /** Primary button to the install guide (until the Web Store listing is live) */
    installExtension: string;
    github: string;
    /** Accessible description of the demo video */
    videoLabel: string;
    videoPlay: string;
    videoPause: string;
    worksWith: string;
    /** rich, follows the list of agents */
    worksWithMore: string;
    connected: { kicker: string; title: string; /** rich */ body: string; imageAlt: string };
    steps: { kicker: string; title: string; items: { title: string; /** rich */ body: string }[] };
    approvals: {
      kicker: string;
      title: string;
      /** rich */
      body: string;
      youSee: string;
      modelSees: string;
      /** Badge on the held request, e.g. "Needs approval" */
      held: string;
      deny: string;
      approve: string;
      /** rich */
      points: string[];
    };
    flows: { kicker: string; title: string; /** rich */ body: string; items: { title: string; /** rich */ body: string }[] };
    numbers: {
      kicker: string;
      title: string;
      /** rich */
      body: string;
      /** In order: speed, cost, tool calls, publishes sent. `detail` is rich. */
      stats: { value: string; label: string; detail: string }[];
      /** rich, links to the bench file */
      source: string;
    };
    safety: { kicker: string; title: string; /** rich */ items: string[]; /** rich */ more: string };
    faqTitle: string;
    /** `a` is rich */
    faq: { q: string; a: string }[];
    cta: { title: string; /** rich */ body: string };
  };
};
