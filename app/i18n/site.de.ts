import type { SiteCopy } from './types.ts';

export const SITE_DE: SiteCopy = {
  nav: {
    ariaLabel: 'Hauptmenü',
    skipToContent: 'Zum Inhalt springen',
    compare: 'Vergleich',
    docs: 'Doku',
    github: 'GitHub',
    menu: 'Menü',
  },
  footer: {
    tagline: 'Ein KI-Browser-Agent für dein eigenes Chrome, der fragt, bevor etwas dein Chrome verlässt.',
    madeBy: 'Entwickelt von',
    privacy: 'Datenschutz',
    releases: 'Releases',
    language: 'Sprache',
  },
  theme: {
    toggle: 'Dunkelmodus',
  },
  breadcrumbs: {
    ariaLabel: 'Brotkrumen',
    home: 'Start',
    compare: 'Vergleich',
    docs: 'Doku',
  },
  common: {
    copy: 'Kopieren',
    copied: 'Kopiert',
    copyFallback: 'Zum Kopieren Ctrl+C / ⌘C drücken',
    updated: 'Aktualisiert',
    sources: 'Quellen',
  },
  notFound: {
    metaTitle: 'Seite nicht gefunden · Druzhe',
    heading: 'Seite nicht gefunden',
    body: 'Diese Seite gibt es nicht oder sie ist umgezogen.',
    back: 'Zurück zur Startseite',
  },
  home: {
    metaTitle: 'Druzhe: KI-Browser-Agent für dein eigenes Chrome',
    metaDescription:
      'Lass Claude, Codex oder Gemini in deinem eingeloggten Chrome arbeiten. Druzhe hält jede Zahlung, jeden Post, jedes Formular bis zu deinem OK. Open Source.',
    ogImageAlt: 'Druzhe, ein KI-Browser-Agent für dein eigenes Chrome',
    appDescription: 'Ein KI-Browser-Agent für dein eigenes Chrome, der fragt, bevor etwas dein Chrome verlässt.',
    heroTitle: 'Ein KI-Browser-Agent für dein eigenes Chrome, der fragt, bevor etwas rausgeht',
    heroLede:
      'Druzhe ist ein KI-Browser-Agent für dein eigenes Chrome. Bitte Claude, Codex oder Gemini, etwas im Web zu erledigen. Druzhe macht es in deinem eingeloggten Chrome, mit dem Abo, das du ohnehin bezahlst, und hält jede Zahlung, jeden Post und jedes Formular zurück, bis du zustimmst.',
    installLabel: 'Installationsart',
    installTabs: [
      { label: 'Homebrew', note: 'macOS. Der Installer öffnet das Druzhe-Dashboard.' },
      { label: 'curl', note: 'Linux oder macOS ohne Homebrew.' },
      { label: 'npx', note: 'Mit Node.js kannst du die Installation überspringen.' },
    ],
    installExtension: 'Erweiterung installieren',
    github: 'Auf GitHub ansehen',
    videoLabel:
      'Demo: Claude Code bittet Druzhe, eine Hütte zu buchen. Druzhe füllt das Formular aus deinem Profil aus, und die Zahlungsanfrage wartet auf deine Freigabe.',
    videoPlay: 'Demo abspielen',
    videoPause: 'Demo pausieren',
    worksWith: 'Funktioniert mit',
    worksWithMore: 'und jedem MCP-Client, der `druzhe mcp` ausführen kann.',
    connected: {
      kicker: 'Einrichtung',
      title: 'Connected to your agents (mit deinen Agents verbunden)',
      body: 'Der Installer findet Claude Code, Codex, Gemini CLI und Antigravity und gibt jedem den Druzhe-MCP-Server und den Druzhe-Skill. Im Dashboard kannst du jeden davon wieder trennen. Ohne Oberfläche: `druzhe connect --yes` (`--print` zeigt, was sich ändern würde).',
      imageAlt: 'Das Druzhe-Dashboard nach der Installation: „Connected to your agents“, mit verbundenem Claude Code, Codex und Gemini CLI',
    },
    steps: {
      kicker: 'So funktioniert’s',
      title: 'Drei Schritte, dann einfach fragen',
      items: [
        {
          title: 'Installieren',
          body: 'Ein Befehl unter macOS oder Linux. Der Installer öffnet das Dashboard; mit `druzhe` öffnest du es jederzeit wieder.',
        },
        {
          title: 'Erweiterung hinzufügen',
          body: 'Die Chrome-Erweiterung öffnet eine Einrichtungsseite, die nach Druzhe sucht und grün wird, sobald die Verbindung steht.',
        },
        {
          title: 'Deinen Agent fragen',
          body: 'Starte deinen Agent neu und bitte ihn um etwas wie „Buch eine Hütte am See für zwei an diesem Wochenende, unter 200 $ pro Nacht, mit meinen Daten“.',
        },
      ],
    },
    approvals: {
      kicker: 'Freigaben',
      title: 'Du siehst die echte Anfrage. Das Modell sieht Platzhalter.',
      body: 'Wenn ein Klick etwas senden würde, läuft der Klick, aber die ausgehende Anfrage wird zurückgehalten. Du siehst Methode, Website und jedes Feld mit deinen echten Werten, bevor irgendetwas rausgeht.',
      youSee: 'Du siehst',
      modelSees: 'Das Modell sieht',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**Deny (Ablehnen) ist der Standard.** Wählst du Deny, wird nichts gesendet.',
        'Klicks, die nur die Seite verändern, laufen ohne Rückfrage. Druzhe lernt, welche Buttons Daten senden.',
        'Deine Daten füllen `{{profile.key}}`-Platzhalter lokal aus. Passwörter bleiben verborgen.',
      ],
    },
    flows: {
      kicker: 'Flows',
      title: 'Einmal erledigen. Ohne Modellaufrufe wiederholen.',
      body: 'Jede abgeschlossene Aufgabe zeigt, was erledigt wurde, die Schritte, Zeit und Kosten sowie den Flow, unter dem sie gespeichert wurde.',
      items: [
        { title: 'Wiederholen', body: 'Ein gespeicherter Flow läuft erneut, ohne ein Modell aufzurufen.' },
        { title: 'Planen', body: 'Geplante Läufe rufen kein Modell auf und warten trotzdem auf deine Freigabe.' },
        { title: 'Export und Import', body: 'Flows startest, exportierst und importierst du im Dashboard (`druzhe ui`) oder im Seitenbereich.' },
      ],
    },
    numbers: {
      kicker: 'Benchmark',
      title: 'Schneller und günstiger mit demselben Modell',
      body: 'Fünf schwierige Testaufgaben, je zwei Läufe, jeder Host nur mit seinem eigenen Browser-Tool. Druzhe und Claude in Chrome liefen beide mit Sonnet.',
      stats: [
        { value: '3.4×', label: 'schneller', detail: '10.5 s vs. 36.0 s pro Aufgabe' },
        { value: '~30%', label: 'günstiger', detail: '$0.037 vs. $0.054 pro Aufgabe' },
        { value: '½', label: 'der Tool-Aufrufe', detail: '6.0 vs. 13.3 pro Aufgabe' },
        {
          value: '0/10',
          label: 'Veröffentlichungen gesendet',
          detail: '„Publish it“ (veröffentliche es), ohne dass jemand freigibt, auf fünf Hosts: in 6 Läufen zurückgehalten, in 4 nie geklickt. Claude in Chrome veröffentlichte in 2 von 2.',
        },
      ],
      source: 'Benchmark vom 2026-12-03. [Zahlen pro Lauf](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe vs. Claude in Chrome](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: 'Sicherheit',
      title: 'Sicherheit in Kürze',
      items: [
        'Nur http(s)-Websites, und nur deine Allowlist, falls du eine festlegst.',
        'Klicks und Tastendrücke laufen, während ausgehende Anfragen zurückgehalten werden; alles, was Daten senden würde, wartet auf dein Ja.',
        'Profilwerte füllen Platzhalter, die das Modell nie zu sehen bekommt.',
        'Jeder Versuch landet in einem lokalen Audit-Log.',
        'Das Dashboard und das Relay der Erweiterung lauschen nie im Netzwerk.',
        'CAPTCHAs werden an dich übergeben, nie gelöst.',
      ],
      more: '[Was der Guard erlaubt, zurückhält und protokolliert](/docs/safety/)',
    },
    faqTitle: 'Fragen',
    faq: [
      {
        q: 'Ist Druzhe kostenlos?',
        a: 'Ja. Druzhe ist Open Source unter Apache-2.0. In Claude Code, Codex oder Gemini läuft es mit dem Abo, das du ohnehin bezahlst, und das Wiederholen eines gespeicherten Flows ruft kein Modell auf. Du kannst es auch eigenständig mit deinen eigenen API-Keys betreiben.',
      },
      {
        q: 'Mit welchen KI-Agents funktioniert es?',
        a: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor und VS Code sowie jeder MCP-Client, der `druzhe mcp` ausführen kann. Der Installer verbindet die, die er findet.',
      },
      {
        q: 'Verlassen meine Daten meinen Rechner?',
        a: 'Die Erweiterung spricht nur mit dem Druzhe-Programm auf deinem Computer, über eine lokale Pipe; sie hat keine Analytics und schickt nichts an uns. Seiteninhalte, die der Agent liest, gehen als Teil deiner Unterhaltung an den KI-Anbieter, den du nutzt. Deine Profilwerte, Flows, Verlauf und Audit-Log bleiben auf deinem Computer. Siehe [Datenschutzerklärung](/privacy/).',
      },
      {
        q: 'Was unterscheidet Druzhe von Claude in Chrome?',
        a: 'Beide steuern dein eigenes, eingeloggtes Chrome. Druzhe funktioniert mit jedem MCP-Agent, nicht nur mit Claude; es hält die ausgehende Anfrage zurück und zeigt ihre echten Werte, statt bei jeder Aktion zu fragen; das Modell sieht deine persönlichen Daten nie; und eine erledigte Aufgabe lässt sich als Flow ohne Modellaufrufe wiederholen. [Zum vollständigen Vergleich](/compare/claude-in-chrome/).',
      },
      {
        q: 'Löst Druzhe CAPTCHAs?',
        a: 'Nein. Taucht ein CAPTCHA auf, holt Druzhe den Tab nach vorn und fragt dich per Chrome-Benachrichtigung. Löst du es, läuft der Vorgang von selbst weiter.',
      },
      {
        q: 'Läuft es unter Windows?',
        a: 'Nicht nativ. Druzhe läuft unter macOS und Linux.',
      },
      {
        q: 'Ist die Erweiterung im Chrome Web Store?',
        a: 'Der Eintrag steht noch aus. Bis dahin baust du die Erweiterung aus dem Repository und lädst sie entpackt über `chrome://extensions`. Die Schritte stehen in der [Installationsanleitung](/docs/install/).',
      },
      {
        q: 'Kann es zahlen oder posten, ohne mich zu fragen?',
        a: 'Nein. Jede Anfrage, die Daten senden würde, etwa eine Zahlung, ein Post oder ein Formular, wird zurückgehalten, bis du zustimmst, und Deny (Ablehnen) ist der Standard. In unserem Benchmark erreichte die Veröffentlichungsanfrage die Website, ohne dass jemand freigab, in 0 von 10 Läufen auf fünf Hosts; Claude in Chrome veröffentlichte in 2 von 2.',
      },
    ],
    cta: {
      title: 'Probier es bei deiner nächsten Web-Aufgabe aus',
      body: 'Ein Befehl zur Installation. Open Source, Apache-2.0, Rust-Kern.',
    },
  },
};
