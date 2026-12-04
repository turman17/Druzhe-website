import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageShell from '@/components/PageShell';
import Rich from '@/components/Rich';
import Sections from '@/components/Sections';
import { getCompare } from '@/app/content';
import type { CompareSlug } from '@/app/content/types';
import { getSiteCopy } from '@/app/i18n';
import { formatDate, localeHref, localeUrl, type Locale } from '@/app/i18n/locales';
import { breadcrumbList, faqPage } from '@/app/seo/jsonld';

/** One compare page. Placeholder layout; C1 fills it. */
export default function ComparePage({ locale, slug }: { locale: Locale; slug: CompareSlug }) {
  const copy = getSiteCopy(locale);
  const c = getCompare(locale, slug);
  const path = `compare/${slug}/`;
  return (
    <PageShell locale={locale} path={`/${path}`}>
      <JsonLd
        nodes={[
          breadcrumbList([
            { name: copy.breadcrumbs.home, url: localeUrl(locale, '') },
            { name: c.title, url: localeUrl(locale, path) },
          ]),
          faqPage(c.faq),
        ]}
      />
      <article className="article wrap">
        <Breadcrumbs locale={locale} items={[{ name: copy.breadcrumbs.home, href: localeHref(locale, '/') }, { name: c.title }]} />
        <h1>{c.title}</h1>
        <p className="lede">
          <Rich text={c.lede} />
        </p>
        <p className="meta">
          {copy.common.updated} <time dateTime={c.dateModified}>{formatDate(c.dateModified, locale)}</time>
        </p>
        <div className="table-wrap">
          <table>
            <caption>{c.table.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{c.table.colFeature}</th>
                <th scope="col">Druzhe</th>
                <th scope="col">{c.other}</th>
              </tr>
            </thead>
            <tbody>
              {c.table.rows.map((r) => (
                <tr key={r.feature}>
                  <th scope="row"><Rich text={r.feature} /></th>
                  <td><Rich text={r.druzhe} /></td>
                  <td><Rich text={r.other} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Sections sections={c.sections} />
        <section id="faq" aria-labelledby="faq-h">
          <h2 id="faq-h">{copy.home.faqTitle}</h2>
          {c.faq.map((f) => (
            <details key={f.q} className="faq">
              <summary>{f.q}</summary>
              <p>
                <Rich text={f.a} />
              </p>
            </details>
          ))}
        </section>
        <section id="sources" aria-labelledby="sources-h">
          <h2 id="sources-h">{copy.common.sources}</h2>
          <ul>
            {c.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} rel="noopener">{s.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </PageShell>
  );
}
