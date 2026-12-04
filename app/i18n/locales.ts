import { BASE_PATH, SITE_URL } from '../site.ts';

export const LOCALES = ['en', 'zh-CN', 'ja', 'es', 'pt-BR', 'de', 'fr', 'ko', 'uk'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Each language's own name, for the switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  'zh-CN': '简体中文',
  ja: '日本語',
  es: 'Español',
  'pt-BR': 'Português (Brasil)',
  de: 'Deutsch',
  fr: 'Français',
  ko: '한국어',
  uk: 'Українська',
};

/** BCP 47 tags for dates and Intl. */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: 'en-US',
  'zh-CN': 'zh-CN',
  ja: 'ja-JP',
  es: 'es-ES',
  'pt-BR': 'pt-BR',
  de: 'de-DE',
  fr: 'fr-FR',
  ko: 'ko-KR',
  uk: 'uk-UA',
};

export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  'zh-CN': 'zh_CN',
  ja: 'ja_JP',
  es: 'es_ES',
  'pt-BR': 'pt_BR',
  de: 'de_DE',
  fr: 'fr_FR',
  ko: 'ko_KR',
  uk: 'uk_UA',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Site-relative href for a page, e.g. localeHref('de', '/docs/install/') → '/Druzhe-website/de/docs/install/'. */
export function localeHref(locale: Locale, path: string): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return `${BASE_PATH}${prefix}${path}`;
}

/** Absolute URL for a page. `path` is relative to the site root without a leading slash, e.g. 'docs/install/'. */
export function localeUrl(locale: Locale, path: string): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
  return `${SITE_URL}${prefix}${path}`;
}

/** hreflang map for one page across every locale, with x-default pointing at English. */
export function languageAlternates(path: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const locale of LOCALES) map[locale] = localeUrl(locale, path);
  map['x-default'] = localeUrl(DEFAULT_LOCALE, path);
  return map;
}

export function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(LOCALE_TAGS[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
