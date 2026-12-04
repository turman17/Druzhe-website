import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageShell from '@/components/PageShell';
import Rich from '@/components/Rich';
import ContentSections, { localizeLinks } from '@/components/content/ContentSections';
import { getPrivacy } from '@/app/content';
import { getSiteCopy } from '@/app/i18n';
import { formatDate, localeHref, localeUrl, type Locale } from '@/app/i18n/locales';
import { breadcrumbList } from '@/app/seo/jsonld';

/** Privacy policy, from the app repo's docs/privacy.md. */
export default function PrivacyPage({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale);
  const c = getPrivacy(locale);
  return (
    <PageShell locale={locale} path="/privacy/">
      <JsonLd
        nodes={[
          breadcrumbList([
            { name: copy.breadcrumbs.home, url: localeUrl(locale, '') },
            { name: c.title, url: localeUrl(locale, 'privacy/') },
          ]),
        ]}
      />
      <article className="article wrap">
        <Breadcrumbs locale={locale} items={[{ name: copy.breadcrumbs.home, href: localeHref(locale, '/') }, { name: c.title }]} />
        <h1>{c.title}</h1>
        <p className="lede">
          <Rich text={localizeLinks(c.lede, locale)} />
        </p>
        <p className="meta">
          {copy.common.updated} <time dateTime={c.dateModified}>{formatDate(c.dateModified, locale)}</time>
        </p>
        <ContentSections sections={c.sections} locale={locale} />
      </article>
    </PageShell>
  );
}
