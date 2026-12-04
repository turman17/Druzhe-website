import { getCompare, getDoc, getPrivacy } from '@/app/content';
import { COMPARE_SLUGS, DOC_SLUGS, type Block, type Section } from '@/app/content/types';
import { getSiteCopy } from '@/app/i18n';
import { LOCALES, LOCALE_NAMES, localeUrl } from '@/app/i18n/locales';
import { INSTALL_COMMANDS, RELEASES_URL, REPO_URL, SITE_NAME } from '@/app/site';
import { plain } from './jsonld';

/** Site links in the copy are root-relative, e.g. [Safety](/docs/safety/); make them absolute. */
const absolute = (text: string) => text.replace(/\]\(\//g, `](${localeUrl('en', '')}`);

function head(): string[] {
  const home = getSiteCopy('en').home;
  const tabs = home.installTabs;
  return [
    `# ${SITE_NAME}`,
    '',
    `> ${plain(home.heroLede)}`,
    '',
    `Open source (Apache-2.0), free, runs on macOS and Linux. Website: ${localeUrl('en', '')}. Source: ${REPO_URL}. Releases: ${RELEASES_URL}.`,
    '',
    '## Install',
    '',
    ...INSTALL_COMMANDS.map((cmd, i) => `- ${tabs[i].label} (${tabs[i].note}): \`${cmd}\``),
  ];
}

/** The llms.txt index: what Druzhe is, how to install it, and a link to every page. */
export function llmsIndex(): string {
  const doc = (s: (typeof DOC_SLUGS)[number]) => getDoc('en', s);
  const cmp = (s: (typeof COMPARE_SLUGS)[number]) => getCompare('en', s);
  const privacy = getPrivacy('en');
  return [
    ...head(),
    '',
    '## Docs',
    '',
    ...DOC_SLUGS.map((s) => `- [${doc(s).title}](${localeUrl('en', `docs/${s}/`)}): ${doc(s).metaDescription}`),
    '',
    '## Comparisons',
    '',
    ...COMPARE_SLUGS.map((s) => `- [${cmp(s).title}](${localeUrl('en', `compare/${s}/`)}): ${cmp(s).metaDescription}`),
    '',
    '## Translations',
    '',
    ...LOCALES.filter((l) => l !== 'en').map((l) => `- [${LOCALE_NAMES[l]}](${localeUrl(l, '')})`),
    '',
    '## Optional',
    '',
    `- [${privacy.title}](${localeUrl('en', 'privacy/')}): ${privacy.metaDescription}`,
    `- [Full text of every English page](${localeUrl('en', 'llms-full.txt')})`,
    '',
  ].join('\n');
}

function blockText(b: Block): string {
  switch (b.kind) {
    case 'p':
      return b.text;
    case 'note':
      return `> ${b.text}`;
    case 'list':
      return b.items.map((item, i) => `${b.ordered ? `${i + 1}.` : '-'} ${item}`).join('\n');
    case 'code':
      return `\`\`\`${b.lang ?? ''}\n${b.code}\n\`\`\``;
    case 'table':
      return [b.head, b.head.map(() => '---'), ...b.rows].map((r) => `| ${r.join(' | ')} |`).join('\n');
  }
}

function page(title: string, url: string, lede: string, sections: Section[], extra: string[] = []): string {
  const body = sections.flatMap((s) => [`### ${s.heading}`, ...s.blocks.map(blockText)]);
  return [`## ${title}`, `Source: ${url}`, lede, ...extra, ...body].join('\n\n');
}

/** llms-full.txt: the English text of every page as Markdown. */
export function llmsFull(): string {
  const home = getSiteCopy('en').home;
  const parts = [
    head().join('\n'),
    `## ${home.faqTitle}\n\n${home.faq.map((f) => `**${f.q}**\n\n${f.a}`).join('\n\n')}`,
    ...DOC_SLUGS.map((s) => {
      const d = getDoc('en', s);
      return page(d.title, localeUrl('en', `docs/${s}/`), d.lede, d.sections);
    }),
    ...COMPARE_SLUGS.map((s) => {
      const c = getCompare('en', s);
      const t = c.table;
      const table = [[t.colFeature, SITE_NAME, c.other], ['---', '---', '---'], ...t.rows.map((r) => [r.feature, r.druzhe, r.other])]
        .map((r) => `| ${r.join(' | ')} |`)
        .join('\n');
      const faq = c.faq.map((f) => `**${f.q}**\n\n${f.a}`).join('\n\n');
      const sources = c.sources.map((src) => `- [${src.label}](${src.url})`).join('\n');
      return page(c.title, localeUrl('en', `compare/${s}/`), c.lede, c.sections, [
        `${c.comparedOn} ${c.dateModified}.`,
        table,
        faq,
        sources,
      ]);
    }),
    (() => {
      const p = getPrivacy('en');
      return page(p.title, localeUrl('en', 'privacy/'), p.lede, p.sections);
    })(),
  ];
  return `${absolute(parts.join('\n\n'))}\n`;
}
