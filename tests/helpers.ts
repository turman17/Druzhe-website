import sitemap from '../app/sitemap';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '../app/i18n/locales';
import { SITE_URL } from '../app/site';

export const PROD = SITE_URL;

export type SitePage = {
  /** Absolute production URL, as in the sitemap */
  url: string;
  /** Path relative to baseURL, e.g. 'ja/docs/install/' */
  rel: string;
  locale: Locale;
  /** Path inside the locale, e.g. 'docs/install/' */
  path: string;
};

export const SITE_PAGES: SitePage[] = sitemap().map(({ url }) => {
  const rel = url.slice(PROD.length);
  const first = rel.split('/')[0];
  const locale = (LOCALES as readonly string[]).includes(first) ? (first as Locale) : DEFAULT_LOCALE;
  const path = locale === DEFAULT_LOCALE ? rel : rel.slice(locale.length + 1);
  return { url, rel, locale, path };
});

/** JSON-LD @types each kind of page must carry. */
export function expectedSchemaTypes(path: string): string[] {
  if (path === '') return ['SoftwareApplication', 'Organization', 'FAQPage'];
  if (path.startsWith('compare/')) return ['BreadcrumbList', 'FAQPage'];
  if (path.startsWith('docs/')) return ['BreadcrumbList', 'TechArticle'];
  return ['BreadcrumbList'];
}
