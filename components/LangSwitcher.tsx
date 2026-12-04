import { getSiteCopy } from '@/app/i18n';
import { LOCALES, LOCALE_NAMES, localeHref, type Locale } from '@/app/i18n/locales';

/** Header language menu. `path` is the current page relative to the locale root, e.g. '/docs/install/'. */
export default function LangSwitcher({ locale, path }: { locale: Locale; path: string }) {
  const title = getSiteCopy(locale).footer.language;
  return (
    <details className="menu lang" data-menu>
      <summary className="icon-btn" aria-label={`${title}: ${LOCALE_NAMES[locale]}`} title={title}>
        <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="8" cy="8" r="6.5" />
          <path d="M1.5 8h13M8 1.5c2.2 2 2.2 11 0 13M8 1.5c-2.2 2-2.2 11 0 13" />
        </svg>
      </summary>
      <ul className="menu-list menu-list-end">
        {LOCALES.map((l) => (
          <li key={l}>
            <a href={localeHref(l, path)} hrefLang={l} lang={l} {...(l === locale ? { 'aria-current': 'page' } : {})}>
              {LOCALE_NAMES[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
