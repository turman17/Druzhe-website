/**
 * Compare, docs and privacy pages, per locale (app/content/{compare,docs,privacy}.<locale>.ts).
 * Pages are keyed by slug with `Record`, so a page or key missing from any locale fails `tsc`.
 * Text fields are rich (see components/Rich.tsx): **bold**, [link](href), `code`.
 */

export const COMPARE_SLUGS = ['claude-in-chrome', 'playwright-mcp', 'browser-use'] as const;
export type CompareSlug = (typeof COMPARE_SLUGS)[number];

export const DOC_SLUGS = ['install', 'safety', 'flows'] as const;
export type DocSlug = (typeof DOC_SLUGS)[number];

/** A piece of body content inside a section. */
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[]; ordered?: boolean }
  | { kind: 'code'; code: string; lang?: string }
  | { kind: 'table'; caption: string; head: string[]; rows: string[][] }
  | { kind: 'note'; text: string };

export type Section = {
  /** Anchor id, stays English in every locale */
  id: string;
  heading: string;
  blocks: Block[];
};

type PageBase = {
  /** ≤ 60 chars */
  metaTitle: string;
  /** ≤ 155 chars */
  metaDescription: string;
  ogImageAlt: string;
  /** The page's h1 */
  title: string;
  lede: string;
  /** ISO date, e.g. '2026-12-04' */
  dateModified: string;
  sections: Section[];
};

export type Source = { label: string; url: string };

export type ComparePage = PageBase & {
  /** The other tool's name, e.g. 'Claude in Chrome' (stays as written in every locale) */
  other: string;
  /** Feature table: one row per feature */
  table: { caption: string; colFeature: string; rows: { feature: string; druzhe: string; other: string }[] };
  faq: { q: string; a: string }[];
  sources: Source[];
  /** e.g. "Compared on" — followed by dateModified */
  comparedOn: string;
  /** Heading over links to the other compare pages */
  related: string;
};

export type DocPage = PageBase & {
  /** Short label for nav lists, e.g. 'Install' */
  navLabel: string;
  /** Table of contents heading, e.g. "On this page" */
  toc: string;
};

export type PrivacyPage = PageBase;

export type CompareContent = Record<CompareSlug, ComparePage>;
export type DocsContent = Record<DocSlug, DocPage>;
