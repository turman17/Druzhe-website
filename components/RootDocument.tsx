import '@/app/globals.css';
import type { Locale } from '@/app/i18n/locales';

// Runs before first paint: applies the stored theme so there is no flash. Without a stored
// choice, CSS follows prefers-color-scheme.
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* Analytics slot: paste a Plausible / GoatCounter snippet here (use next/script). */}
      <body>{children}</body>
    </html>
  );
}
