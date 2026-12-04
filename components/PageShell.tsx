import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import type { Locale } from '@/app/i18n/locales';

/** Nav, <main id="main"> and footer around a page. `path` is relative to the locale root, e.g. '/privacy/'. */
export default function PageShell({ locale, path, children }: { locale: Locale; path: string; children: React.ReactNode }) {
  return (
    <>
      <SiteNav locale={locale} path={path} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter locale={locale} path={path} />
    </>
  );
}
