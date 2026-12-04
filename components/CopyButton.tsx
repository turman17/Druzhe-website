'use client';

import { useState } from 'react';

/** Copies `text` to the clipboard; the label switches to `copied` for two seconds. */
export default function CopyButton({ text, copy, copied }: { text: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  async function onClick() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {}
  }
  return (
    <button type="button" className="copy-btn" onClick={onClick}>
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
