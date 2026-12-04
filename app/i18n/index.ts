import type { Locale } from './locales.ts';
import { SITE_EN } from './site.en.ts';
import { SITE_ZH_CN } from './site.zh-CN.ts';
import { SITE_JA } from './site.ja.ts';
import { SITE_ES } from './site.es.ts';
import { SITE_PT_BR } from './site.pt-BR.ts';
import { SITE_DE } from './site.de.ts';
import { SITE_FR } from './site.fr.ts';
import { SITE_KO } from './site.ko.ts';
import { SITE_UK } from './site.uk.ts';
import type { SiteCopy } from './types.ts';

const SITE: Record<Locale, SiteCopy> = {
  en: SITE_EN,
  'zh-CN': SITE_ZH_CN,
  ja: SITE_JA,
  es: SITE_ES,
  'pt-BR': SITE_PT_BR,
  de: SITE_DE,
  fr: SITE_FR,
  ko: SITE_KO,
  uk: SITE_UK,
};

export function getSiteCopy(locale: Locale): SiteCopy {
  return SITE[locale];
}
