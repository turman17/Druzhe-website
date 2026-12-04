import type { Section } from '@/app/content/types';
import styles from './content.module.css';

/** "On this page" links to each section; a sticky sidebar on wide screens, a list above the text otherwise. */
export default function Toc({ label, sections }: { label: string; sections: Section[] }) {
  return (
    <nav className={styles.toc} aria-label={label}>
      <p className={styles.tocHeading}>{label}</p>
      <ol>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.heading}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
