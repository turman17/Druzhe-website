import type { ComparePage, CompareContent } from './types.ts';

function placeholder(other: string, slug: string): ComparePage {
  return {
    other,
    metaTitle: `Druzhe vs ${other}`,
    metaDescription: `Placeholder. How Druzhe and ${other} differ for AI agents that work in a real browser, and when to pick each.`,
    ogImageAlt: `Druzhe compared with ${other}`,
    title: `Druzhe vs ${other}`,
    lede: 'Placeholder lede.',
    dateModified: '2026-12-04',
    sections: [{ id: 'summary', heading: 'Summary', blocks: [{ kind: 'p', text: 'Placeholder text.' }] }],
    table: {
      caption: `Druzhe and ${other} feature by feature`,
      colFeature: 'Feature',
      rows: [{ feature: 'Placeholder', druzhe: 'Yes', other: 'Yes' }],
    },
    faq: [{ q: 'Placeholder question?', a: 'Placeholder answer.' }],
    sources: [{ label: `${other} (placeholder)`, url: `https://github.com/turman17/druzhe#${slug}` }],
  };
}

export const COMPARE_EN: CompareContent = {
  'claude-in-chrome': placeholder('Claude in Chrome', 'claude-in-chrome'),
  'playwright-mcp': placeholder('Playwright MCP', 'playwright-mcp'),
  'browser-use': placeholder('browser-use', 'browser-use'),
};
