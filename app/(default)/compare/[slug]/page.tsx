import type { Metadata } from 'next';
import ComparePage from '@/components/pages/ComparePage';
import { COMPARE_SLUGS, type CompareSlug } from '@/app/content/types';
import { compareMetadata } from '@/app/i18n/metadata';

type Params = Promise<{ slug: CompareSlug }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  return compareMetadata('en', slug);
}

export default async function Compare({ params }: { params: Params }) {
  const { slug } = await params;
  return <ComparePage locale="en" slug={slug} />;
}
