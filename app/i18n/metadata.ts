import type { Metadata, Viewport } from 'next';
import { getCompare, getDoc, getPrivacy } from '@/app/content';
import type { CompareSlug, DocSlug } from '@/app/content/types';
import { BASE_PATH, SITE_NAME, SITE_URL, THEME_COLOR_DARK, THEME_COLOR_LIGHT } from '@/app/site';
import { getSiteCopy } from './index';
import { LOCALES, OG_LOCALES, languageAlternates, localeUrl, type Locale } from './locales';

/** Icons, manifest and referrer policy shared by every page. Same-origin paths, so the manifest loads without CORS. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  referrer: 'strict-origin-when-cross-origin',
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${BASE_PATH}/assets/icon-192.png`, sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: `${BASE_PATH}/assets/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' }],
  },
  manifest: `${BASE_PATH}/site.webmanifest`,
};

export const baseViewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR_LIGHT },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR_DARK },
  ],
};

/** Absolute URL of a page's social card, rendered by `npm run og`. */
export function ogImageUrl(locale: Locale, og: string): string {
  return `${SITE_URL}og/${locale}/${og}.jpg`;
}

type PageMeta = {
  locale: Locale;
  /** Relative to the locale root, no leading slash: '', 'docs/install/' */
  path: string;
  /** Social card name, see PAGES in app/content */
  og: string;
  title: string;
  description: string;
  imageAlt: string;
  article?: { modifiedTime: string };
};

export function pageMetadata(m: PageMeta): Metadata {
  const url = localeUrl(m.locale, m.path);
  const image = { url: ogImageUrl(m.locale, m.og), width: 1200, height: 630, alt: m.imageAlt };
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: url, languages: languageAlternates(m.path) },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALES[m.locale],
      alternateLocale: LOCALES.filter((l) => l !== m.locale).map((l) => OG_LOCALES[l]),
      images: [image],
      ...(m.article ? { type: 'article', modifiedTime: m.article.modifiedTime } : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
      images: [image.url],
    },
  };
}

export function homeMetadata(locale: Locale): Metadata {
  const c = getSiteCopy(locale).home;
  return pageMetadata({ locale, path: '', og: 'home', title: c.metaTitle, description: c.metaDescription, imageAlt: c.ogImageAlt });
}

export function compareMetadata(locale: Locale, slug: CompareSlug): Metadata {
  const c = getCompare(locale, slug);
  return pageMetadata({
    locale,
    path: `compare/${slug}/`,
    og: `compare-${slug}`,
    title: c.metaTitle,
    description: c.metaDescription,
    imageAlt: c.ogImageAlt,
    article: { modifiedTime: c.dateModified },
  });
}

export function docMetadata(locale: Locale, slug: DocSlug): Metadata {
  const c = getDoc(locale, slug);
  return pageMetadata({
    locale,
    path: `docs/${slug}/`,
    og: `docs-${slug}`,
    title: c.metaTitle,
    description: c.metaDescription,
    imageAlt: c.ogImageAlt,
    article: { modifiedTime: c.dateModified },
  });
}

export function privacyMetadata(locale: Locale): Metadata {
  const c = getPrivacy(locale);
  return pageMetadata({
    locale,
    path: 'privacy/',
    og: 'privacy',
    title: c.metaTitle,
    description: c.metaDescription,
    imageAlt: c.ogImageAlt,
  });
}
