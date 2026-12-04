'use client';

import { useRef, useState } from 'react';

/**
 * Copies `text` to the clipboard; the label switches to `copied` for two seconds. Without
 * clipboard access it selects the code just before the button and shows `fallback` instead.
 */
export default function CopyButton({ text, copy, copied, fallback }: { text: string; copy: string; copied: string; fallback: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [label, setLabel] = useState(copy);

  async function onClick() {
    try {
      await navigator.clipboard.writeText(text);
      setLabel(copied);
      setTimeout(() => setLabel(copy), 2000);
    } catch {
      const code = ref.current?.previousElementSibling;
      if (code) getSelection()?.selectAllChildren(code);
      setLabel(fallback);
    }
  }

  return (
    <button ref={ref} type="button" className="copy-btn" onClick={onClick}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
