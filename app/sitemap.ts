import type { MetadataRoute } from 'next';
import { PAGES } from './content/index.ts';
import { LOCALES, languageAlternates, localeUrl } from './i18n/locales.ts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) =>
    LOCALES.map((locale) => ({
      url: localeUrl(locale, p.path),
      lastModified: p.lastModified,
      alternates: { languages: languageAlternates(p.path) },
    })),
  );
}
