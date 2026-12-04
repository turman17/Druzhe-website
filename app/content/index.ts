import type { Locale } from '../i18n/locales.ts';
import { SITE_UPDATED } from '../site.ts';
import { COMPARE_EN } from './compare.en.ts';
import { COMPARE_ZH_CN } from './compare.zh-CN.ts';
import { COMPARE_JA } from './compare.ja.ts';
import { COMPARE_ES } from './compare.es.ts';
import { COMPARE_PT_BR } from './compare.pt-BR.ts';
import { COMPARE_DE } from './compare.de.ts';
import { COMPARE_FR } from './compare.fr.ts';
import { COMPARE_KO } from './compare.ko.ts';
import { COMPARE_UK } from './compare.uk.ts';
import { DOCS_EN } from './docs.en.ts';
import { DOCS_ZH_CN } from './docs.zh-CN.ts';
import { DOCS_JA } from './docs.ja.ts';
import { DOCS_ES } from './docs.es.ts';
import { DOCS_PT_BR } from './docs.pt-BR.ts';
import { DOCS_DE } from './docs.de.ts';
import { DOCS_FR } from './docs.fr.ts';
import { DOCS_KO } from './docs.ko.ts';
import { DOCS_UK } from './docs.uk.ts';
import { PRIVACY_EN } from './privacy.en.ts';
import { PRIVACY_ZH_CN } from './privacy.zh-CN.ts';
import { PRIVACY_JA } from './privacy.ja.ts';
import { PRIVACY_ES } from './privacy.es.ts';
import { PRIVACY_PT_BR } from './privacy.pt-BR.ts';
import { PRIVACY_DE } from './privacy.de.ts';
import { PRIVACY_FR } from './privacy.fr.ts';
import { PRIVACY_KO } from './privacy.ko.ts';
import { PRIVACY_UK } from './privacy.uk.ts';
import {
  COMPARE_SLUGS,
  DOC_SLUGS,
  type CompareContent,
  type CompareSlug,
  type DocSlug,
  type DocsContent,
  type PrivacyPage,
} from './types.ts';

const COMPARE: Record<Locale, CompareContent> = {
  en: COMPARE_EN,
  'zh-CN': COMPARE_ZH_CN,
  ja: COMPARE_JA,
  es: COMPARE_ES,
  'pt-BR': COMPARE_PT_BR,
  de: COMPARE_DE,
  fr: COMPARE_FR,
  ko: COMPARE_KO,
  uk: COMPARE_UK,
};
const DOCS: Record<Locale, DocsContent> = {
  en: DOCS_EN,
  'zh-CN': DOCS_ZH_CN,
  ja: DOCS_JA,
  es: DOCS_ES,
  'pt-BR': DOCS_PT_BR,
  de: DOCS_DE,
  fr: DOCS_FR,
  ko: DOCS_KO,
  uk: DOCS_UK,
};
const PRIVACY: Record<Locale, PrivacyPage> = {
  en: PRIVACY_EN,
  'zh-CN': PRIVACY_ZH_CN,
  ja: PRIVACY_JA,
  es: PRIVACY_ES,
  'pt-BR': PRIVACY_PT_BR,
  de: PRIVACY_DE,
  fr: PRIVACY_FR,
  ko: PRIVACY_KO,
  uk: PRIVACY_UK,
};
export function getCompare(locale: Locale, slug: CompareSlug) {
  return COMPARE[locale][slug];
}

export function getDoc(locale: Locale, slug: DocSlug) {
  return DOCS[locale][slug];
}

export function getPrivacy(locale: Locale) {
  return PRIVACY[locale];
}

export function isCompareSlug(value: string): value is CompareSlug {
  return (COMPARE_SLUGS as readonly string[]).includes(value);
}

export function isDocSlug(value: string): value is DocSlug {
  return (DOC_SLUGS as readonly string[]).includes(value);
}

/**
 * Every page once, independent of locale. `path` is relative to the locale root without a leading
 * slash ('' is the landing page); `og` names the social card in public/og/<locale>/<og>.jpg.
 * Used by the sitemap, the OG generator and the tests.
 */
export const PAGES: { path: string; og: string; lastModified: string }[] = [
  { path: '', og: 'home', lastModified: SITE_UPDATED },
  ...COMPARE_SLUGS.map((s) => ({ path: `compare/${s}/`, og: `compare-${s}`, lastModified: COMPARE_EN[s].dateModified })),
  ...DOC_SLUGS.map((s) => ({ path: `docs/${s}/`, og: `docs-${s}`, lastModified: DOCS_EN[s].dateModified })),
  { path: 'privacy/', og: 'privacy', lastModified: PRIVACY_EN.dateModified },
];
