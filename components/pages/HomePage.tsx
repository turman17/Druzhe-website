import CopyButton from '@/components/CopyButton';
import JsonLd from '@/components/JsonLd';
import PageShell from '@/components/PageShell';
import Rich from '@/components/Rich';
import { getSiteCopy } from '@/app/i18n';
import type { Locale } from '@/app/i18n/locales';
import { faqPage, organization, softwareApplication } from '@/app/seo/jsonld';

const INSTALL = 'npx -y druzhe@latest mcp';

/** Landing page. Placeholder sections; B1 fills them. */
export default function HomePage({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale);
  const c = copy.home;
  return (
    <PageShell locale={locale} path="/">
      <JsonLd nodes={[softwareApplication(locale, c.appDescription), organization(), faqPage(c.faq)]} />
      <section className="hero wrap">
        <h1>{c.heroTitle}</h1>
        <p className="lede">
          <Rich text={c.heroLede} />
        </p>
        <div className="cmd">
          <code>{INSTALL}</code>
          <CopyButton text={INSTALL} copy={copy.common.copy} copied={copy.common.copied} />
        </div>
      </section>
      <section id="faq" className="wrap section" aria-labelledby="faq-h">
        <h2 id="faq-h">{c.faqTitle}</h2>
        {c.faq.map((f) => (
          <details key={f.q} className="faq">
            <summary>{f.q}</summary>
            <p>
              <Rich text={f.a} />
            </p>
          </details>
        ))}
      </section>
    </PageShell>
  );
}
