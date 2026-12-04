import type { DocPage, DocsContent } from './types.ts';

function placeholder(navLabel: string, title: string): DocPage {
  return {
    navLabel,
    metaTitle: `${title} · Druzhe docs`,
    metaDescription: `Placeholder. ${title} for Druzhe, the browser agent that works in your own Chrome and asks before anything leaves it.`,
    ogImageAlt: `${title}, Druzhe docs`,
    title,
    lede: 'Placeholder lede.',
    dateModified: '2026-12-04',
    sections: [
      {
        id: 'overview',
        heading: 'Overview',
        blocks: [
          { kind: 'p', text: 'Placeholder text.' },
          { kind: 'code', code: 'npx -y druzhe@latest mcp', lang: 'sh' },
        ],
      },
    ],
  };
}

export const DOCS_EN: DocsContent = {
  install: placeholder('Install', 'Install Druzhe'),
  safety: placeholder('Safety', 'Approvals and safety'),
  flows: placeholder('Flows', 'Flows and schedules'),
};
