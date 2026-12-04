import CopyButton from '@/components/CopyButton';
import Rich from '@/components/Rich';
import type { Block, Section } from '@/app/content/types';
import { getSiteCopy } from '@/app/i18n';
import { localeHref, type Locale } from '@/app/i18n/locales';
import styles from './content.module.css';

/** Content links like [Install](/docs/install/) are site paths; give them the basePath and locale. */
export function localizeLinks(text: string, locale: Locale): string {
  return text.replace(/\]\((\/[^)]*)\)/g, (_, path: string) => `](${localeHref(locale, path)})`);
}

function BlockView({ block, locale }: { block: Block; locale: Locale }) {
  const rich = (text: string) => <Rich text={localizeLinks(text, locale)} />;
  switch (block.kind) {
    case 'p':
      return <p>{rich(block.text)}</p>;
    case 'note':
      return <p className="note">{rich(block.text)}</p>;
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>{rich(item)}</li>
          ))}
        </List>
      );
    }
    case 'code': {
      const { copy, copied, copyFallback } = getSiteCopy(locale).common;
      return (
        <div className={styles.codeBlock}>
          {/* tabIndex: wide code scrolls sideways on phones, so keyboard users must be able to reach it */}
          <pre className="code" data-lang={block.lang} tabIndex={0}>
            <code>{block.code}</code>
          </pre>
          <CopyButton text={block.code} copy={copy} copied={copied} fallback={copyFallback} />
        </div>
      );
    }
    case 'table':
      return (
        <div className="table-wrap" tabIndex={0}>
          <table>
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{rich(cell)}</th> : <td key={i}>{rich(cell)}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/** Content sections as h2 + blocks: code blocks get a copy button, site links get the locale. */
export default function ContentSections({ sections, locale }: { sections: Section[]; locale: Locale }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`}>{s.heading}</h2>
          {s.blocks.map((b, i) => (
            <BlockView key={i} block={b} locale={locale} />
          ))}
        </section>
      ))}
    </>
  );
}
