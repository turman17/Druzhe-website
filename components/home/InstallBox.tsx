'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import CopyButton from '@/components/CopyButton';

/** In the order of `tabs` in the home copy: brew, curl, npx. Commands are never translated. */
const COMMANDS = [
  'brew install turman17/tap/druzhe',
  'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh',
  'npx -y druzhe',
];

type Props = {
  label: string;
  tabs: { label: string; note: string }[];
  copy: string;
  copied: string;
};

/** Install command with brew / curl / npx tabs (WAI-ARIA tabs, arrow keys move between them). */
export default function InstallBox({ label, tabs, copy, copied }: Props) {
  const id = useId();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + COMMANDS.length) % COMMANDS.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="install">
      <div className="install-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            className="install-tab"
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <div className="cmd">
          <code>{COMMANDS[active]}</code>
          <CopyButton text={COMMANDS[active]} copy={copy} copied={copied} />
        </div>
        <p className="install-note">{tabs[active].note}</p>
      </div>
    </div>
  );
}
