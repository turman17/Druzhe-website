import type { JsonLdNode } from '@/app/seo/jsonld';

/** One <script type="application/ld+json"> with the given nodes in a @graph. */
export default function JsonLd({ nodes }: { nodes: JsonLdNode[] }) {
  const data = { '@context': 'https://schema.org', '@graph': nodes };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  );
}
