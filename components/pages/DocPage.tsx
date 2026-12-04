import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageShell from '@/components/PageShell';
import Rich from '@/components/Rich';
import ContentSections, { localizeLinks } from '@/components/content/ContentSections';
import Toc from '@/components/content/Toc';
import styles from '@/components/content/content.module.css';
import { getDoc } from '@/app/content';
import type { DocSlug } from '@/app/content/types';
import { getSiteCopy } from '@/app/i18n';
import { formatDate, localeHref, localeUrl, type Locale } from '@/app/i18n/locales';
import { ogImageUrl } from '@/app/i18n/metadata';
import { breadcrumbList, techArticle } from '@/app/seo/jsonld';

/** One docs page: article with a table of contents (sidebar on wide screens). */
export default function DocPage({ locale, slug }: { locale: Locale; slug: DocSlug }) {
  const copy = getSiteCopy(locale);
  const c = getDoc(locale, slug);
  const path = `docs/${slug}/`;
  const url = localeUrl(locale, path);
  return (
    <PageShell locale={locale} path={`/${path}`}>
      <JsonLd
        nodes={[
          breadcrumbList([
            { name: copy.breadcrumbs.home, url: localeUrl(locale, '') },
            { name: c.title, url },
          ]),
          techArticle({
            locale,
            url,
            headline: c.title,
            description: c.metaDescription,
            dateModified: c.dateModified,
            image: ogImageUrl(locale, `docs-${slug}`),
          }),
        ]}
      />
      <div className={`wrap ${styles.docLayout}`}>
        <article className="article">
          <Breadcrumbs locale={locale} items={[{ name: copy.breadcrumbs.home, href: localeHref(locale, '/') }, { name: c.title }]} />
          <h1>{c.title}</h1>
          <p className="lede">
            <Rich text={localizeLinks(c.lede, locale)} />
          </p>
          <p className="meta">
            {copy.common.updated} <time dateTime={c.dateModified}>{formatDate(c.dateModified, locale)}</time>
          </p>
          <div className={styles.tocMobile}>
            <Toc label={c.toc} sections={c.sections} />
          </div>
          <ContentSections sections={c.sections} locale={locale} />
        </article>
        <aside className={styles.tocDesktop}>
          <Toc label={c.toc} sections={c.sections} />
        </aside>
      </div>
    </PageShell>
  );
}
