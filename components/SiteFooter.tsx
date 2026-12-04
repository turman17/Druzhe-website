import Logo from '@/components/Logo';
import { getCompare, getDoc } from '@/app/content';
import { COMPARE_SLUGS, DOC_SLUGS } from '@/app/content/types';
import { getSiteCopy } from '@/app/i18n';
import { LOCALES, LOCALE_NAMES, localeHref, type Locale } from '@/app/i18n/locales';
import { AUTHOR_URL, RELEASES_URL, REPO_URL, SITE_NAME } from '@/app/site';

/** `path` is the current page relative to the locale root, e.g. '/', '/docs/install/'. */
export default function SiteFooter({ locale, path }: { locale: Locale; path: string }) {
  const copy = getSiteCopy(locale);
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <div className="footer-brand">
          <a className="brand" href={localeHref(locale, '/')}>
            <Logo size={24} />
            <span>{SITE_NAME}</span>
          </a>
          <p>{copy.footer.tagline}</p>
        </div>
        <div className="footer-cols">
          <div>
            <p className="footer-heading">{copy.nav.compare}</p>
            <ul>
              {COMPARE_SLUGS.map((s) => (
                <li key={s}>
                  <a href={localeHref(locale, `/compare/${s}/`)}>{getCompare(locale, s).other}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-heading">{copy.nav.docs}</p>
            <ul>
              {DOC_SLUGS.map((s) => (
                <li key={s}>
                  <a href={localeHref(locale, `/docs/${s}/`)}>{getDoc(locale, s).navLabel}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-heading">{SITE_NAME}</p>
            <ul>
              <li>
                <a href={REPO_URL} rel="noopener">{copy.nav.github}</a>
              </li>
              <li>
                <a href={RELEASES_URL} rel="noopener">{copy.footer.releases}</a>
              </li>
              <li>
                <a href={localeHref(locale, '/privacy/')}>{copy.footer.privacy}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>
          © 2026 {SITE_NAME} · Apache-2.0 · {copy.footer.madeBy}{' '}
          <a href={AUTHOR_URL} rel="noopener">turman17</a>
        </span>
        <nav className="footer-langs" aria-label={copy.footer.language}>
          {LOCALES.map((l) =>
            l === locale ? (
              <span key={l} lang={l} aria-current="true">{LOCALE_NAMES[l]}</span>
            ) : (
              <a key={l} href={localeHref(l, path)} hrefLang={l} lang={l}>{LOCALE_NAMES[l]}</a>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
