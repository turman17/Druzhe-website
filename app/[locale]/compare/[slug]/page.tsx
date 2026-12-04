import type { Metadata } from 'next';
import ComparePage from '@/components/pages/ComparePage';
import { COMPARE_SLUGS, type CompareSlug } from '@/app/content/types';
import { compareMetadata } from '@/app/i18n/metadata';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/app/i18n/locales';

type Params = Promise<{ locale: Locale; slug: CompareSlug }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).flatMap((locale) => COMPARE_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  return compareMetadata(locale, slug);
}

export default async function Compare({ params }: { params: Params }) {
  const { locale, slug } = await params;
  return <ComparePage locale={locale} slug={slug} />;
}
