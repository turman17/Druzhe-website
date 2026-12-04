import LangSwitcher from '@/components/LangSwitcher';
import Logo from '@/components/Logo';
import MenuCloser from '@/components/MenuCloser';
import ThemeToggle from '@/components/ThemeToggle';
import { getCompare, getDoc } from '@/app/content';
import { COMPARE_SLUGS, DOC_SLUGS } from '@/app/content/types';
import { getSiteCopy } from '@/app/i18n';
import { localeHref, type Locale } from '@/app/i18n/locales';
import { REPO_URL, SITE_NAME } from '@/app/site';

type Link = { href: string; label: string; current: boolean };

/** `path` is the current page relative to the locale root, e.g. '/', '/compare/browser-use/'. */
export default function SiteNav({ locale, path }: { locale: Locale; path: string }) {
  const copy = getSiteCopy(locale);
  const c = copy.nav;
  const link = (p: string, label: string): Link => ({ href: localeHref(locale, p), label, current: p === path });
  const compare = COMPARE_SLUGS.map((s) => link(`/compare/${s}/`, getCompare(locale, s).other));
  const docs = DOC_SLUGS.map((s) => link(`/docs/${s}/`, getDoc(locale, s).navLabel));
  const items = (links: Link[]) =>
    links.map((l) => (
      <li key={l.href}>
        <a href={l.href} {...(l.current ? { 'aria-current': 'page' } : {})}>
          {l.label}
        </a>
      </li>
    ));

  return (
    <header className="nav">
      <a className="skip-link" href="#main">
        {c.skipToContent}
      </a>
      <div className="nav-inner wrap">
        <a className="brand" href={localeHref(locale, '/')}>
          <Logo />
          <span>{SITE_NAME}</span>
        </a>
        <nav className="nav-links" aria-label={c.ariaLabel}>
          <details className="menu" data-menu>
            <summary className="nav-link">{c.compare}</summary>
            <ul className="menu-list">{items(compare)}</ul>
          </details>
          <details className="menu" data-menu>
            <summary className="nav-link">{c.docs}</summary>
            <ul className="menu-list">{items(docs)}</ul>
          </details>
          <a className="nav-link" href={REPO_URL} rel="noopener">
            {c.github}
          </a>
        </nav>
        <div className="nav-tools">
          <LangSwitcher locale={locale} path={path} />
          <ThemeToggle label={copy.theme.toggle} />
          <details className="menu nav-mobile" data-menu>
            <summary className="icon-btn" aria-label={c.menu} title={c.menu}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav className="menu-list menu-list-end mobile-panel" aria-label={c.ariaLabel}>
              <p className="menu-heading">{c.compare}</p>
              <ul>{items(compare)}</ul>
              <p className="menu-heading">{c.docs}</p>
              <ul>{items(docs)}</ul>
              <ul>
                <li>
                  <a href={REPO_URL} rel="noopener">
                    {c.github}
                  </a>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
      <MenuCloser />
    </header>
  );
}
