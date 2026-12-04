import { LOCALE_TAGS, localeUrl, type Locale } from '@/app/i18n/locales';
import { AUTHOR_URL, RELEASES_URL, REPO_URL, SITE_NAME, SITE_URL } from '@/app/site';

/** Schema.org node builders. Render them with <JsonLd nodes={[...]} />. Text fields take plain strings. */
export type JsonLdNode = Record<string, unknown>;

const ORG_ID = `${SITE_URL}#organization`;
const APP_ID = `${SITE_URL}#app`;

/** Strips the Rich markers (**bold**, [link](href), `code`) for plain-text structured data. */
export function plain(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1');
}

export function organization(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}assets/icon-512.png`,
    sameAs: [REPO_URL, AUTHOR_URL],
  };
}

export function softwareApplication(locale: Locale, description: string): JsonLdNode {
  return {
    '@type': 'SoftwareApplication',
    '@id': APP_ID,
    name: SITE_NAME,
    description: plain(description),
    url: localeUrl(locale, ''),
    image: `${SITE_URL}assets/icon-512.png`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'macOS, Linux',
    license: 'https://www.apache.org/licenses/LICENSE-2.0',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    downloadUrl: RELEASES_URL,
    codeRepository: REPO_URL,
    inLanguage: LOCALE_TAGS[locale],
    publisher: { '@id': ORG_ID },
  };
}

export function faqPage(faq: { q: string; a: string }[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: plain(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
    })),
  };
}

/** `items` are name + absolute URL, from the home page down to the current page. */
export function breadcrumbList(items: { name: string; url: string }[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })),
  };
}

export function techArticle(a: {
  locale: Locale;
  url: string;
  headline: string;
  description: string;
  dateModified: string;
  image: string;
}): JsonLdNode {
  return {
    '@type': 'TechArticle',
    headline: plain(a.headline),
    description: plain(a.description),
    url: a.url,
    mainEntityOfPage: a.url,
    dateModified: a.dateModified,
    inLanguage: LOCALE_TAGS[a.locale],
    image: a.image,
    // The full Organization and SoftwareApplication nodes live on the home page; keep these resolvable here
    author: { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}assets/icon-512.png` },
    about: { '@type': 'SoftwareApplication', '@id': APP_ID, name: SITE_NAME, url: SITE_URL },
  };
}
