import type { Metadata } from 'next';
import DocPage from '@/components/pages/DocPage';
import { DOC_SLUGS, type DocSlug } from '@/app/content/types';
import { docMetadata } from '@/app/i18n/metadata';

type Params = Promise<{ slug: DocSlug }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return DOC_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  return docMetadata('en', slug);
}

export default async function Doc({ params }: { params: Params }) {
  const { slug } = await params;
  return <DocPage locale="en" slug={slug} />;
}
