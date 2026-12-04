'use client';

import { useEffect } from 'react';

/** Closes open nav <details> menus on an outside click or Escape. Renders nothing. */
export default function MenuCloser() {
  useEffect(() => {
    const menus = () => document.querySelectorAll<HTMLDetailsElement>('details[data-menu][open]');
    function onClick(e: MouseEvent) {
      for (const d of menus()) if (!d.contains(e.target as Node)) d.open = false;
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      for (const d of menus()) {
        d.open = false;
        d.querySelector('summary')?.focus();
      }
    }
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  return null;
}
