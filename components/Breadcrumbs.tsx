import { getSiteCopy } from '@/app/i18n';
import type { Locale } from '@/app/i18n/locales';

/** Visible breadcrumb trail; the last item is the current page. Pair with breadcrumbList() JSON-LD. */
export default function Breadcrumbs({ locale, items }: { locale: Locale; items: { name: string; href?: string }[] }) {
  return (
    <nav className="crumbs" aria-label={getSiteCopy(locale).breadcrumbs.ariaLabel}>
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {item.href && i < items.length - 1 ? <a href={item.href}>{item.name}</a> : <span aria-current="page">{item.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
