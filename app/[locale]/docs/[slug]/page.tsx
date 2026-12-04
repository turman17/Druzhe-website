import type { Metadata } from 'next';
import DocPage from '@/components/pages/DocPage';
import { DOC_SLUGS, type DocSlug } from '@/app/content/types';
import { docMetadata } from '@/app/i18n/metadata';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/app/i18n/locales';

type Params = Promise<{ locale: Locale; slug: DocSlug }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).flatMap((locale) => DOC_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  return docMetadata(locale, slug);
}

export default async function Doc({ params }: { params: Params }) {
  const { locale, slug } = await params;
  return <DocPage locale={locale} slug={slug} />;
}
