import type { Metadata, Viewport } from 'next';
import PageShell from '@/components/PageShell';
import RootDocument from '@/components/RootDocument';
import { getSiteCopy } from '@/app/i18n';
import { localeHref } from '@/app/i18n/locales';
import { baseMetadata, baseViewport } from '@/app/i18n/metadata';

const copy = getSiteCopy('en').notFound;

export const metadata: Metadata = {
  ...baseMetadata,
  title: copy.metaTitle,
  robots: { index: false, follow: false },
};
export const viewport: Viewport = baseViewport;

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <PageShell locale="en" path="/">
        <section className="notfound wrap">
          <h1>{copy.heading}</h1>
          <p>{copy.body}</p>
          <a className="btn btn-primary" href={localeHref('en', '/')}>
            {copy.back}
          </a>
        </section>
      </PageShell>
    </RootDocument>
  );
}
