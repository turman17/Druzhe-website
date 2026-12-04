import type { PrivacyPage } from './types.ts';

// The policy in the app repo's docs/privacy.md; keep the meaning identical and dateModified equal to
// its "Last updated" date.
export const PRIVACY_DE: PrivacyPage = {
  metaTitle: 'Datenschutzerklärung · Druzhe',
  metaDescription:
    'Welche Daten die Druzhe-Chrome-Erweiterung verarbeitet, wohin sie gehen (nur zum Druzhe-Programm auf deinem Computer) und was Druzhe nie damit tut.',
  ogImageAlt: 'Druzhe-Datenschutzerklärung',
  title: 'Datenschutzerklärung',
  lede: 'Druzhe ist ein KI-Browser-Agent, der auf deinem eigenen Computer läuft. Die Chrome-Erweiterung ist seine Seite in Chrome: Sie lässt das Druzhe-Programm auf demselben Rechner in den Tabs lesen und handeln, die du erlaubst.',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: 'Was die Erweiterung verarbeitet',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use** (Seiteninhalte der Tabs, die Druzhe nutzen darf: Tabs, die es geöffnet hat, Tabs, die du angehängt hast, oder alle Tabs, wenn du „Any tab“ einschaltest): der Accessibility-Baum, Text, Screenshots und Netzwerkanfragen, die der Agent für deine Aufgabe braucht, über die Debugger-API von Chrome.',
            '**Requests held for your approval** (Anfragen, die auf deine Freigabe warten): Methode, Adresse und lesbare Formularfelder einer Anfrage, die eine Aktion senden würde, dir angezeigt, bevor sie gesendet wird. Werte aus deinem Profil sind maskiert, passwort- oder tokenartige Felder verborgen.',
            '**Settings** (Einstellungen): der Schalter „Any tab“ (`chrome.storage.local`) und welche Tabs du angehängt hast (`chrome.storage.session`, wird gelöscht, wenn Chrome geschlossen wird).',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: 'Wohin die Daten gehen',
      blocks: [
        {
          kind: 'p',
          text: 'Alles geht an genau einen Ort: das Druzhe-Programm auf deinem Computer, über Chromes Native Messaging (eine lokale Pipe, nicht das Netzwerk). Die Erweiterung stellt selbst keine Netzwerkanfragen, hat keine Analytics und schickt nichts an uns.',
        },
        { kind: 'p', text: 'Was das Druzhe-Programm danach tut, hängt davon ab, wie du es nutzt:' },
        {
          kind: 'list',
          items: [
            '**In Claude, Codex, ChatGPT oder Gemini (MCP)**: Seiteninhalte, die der Agent liest, gehen als Teil deiner Unterhaltung an diesen KI-Anbieter, unter dessen Bedingungen und über dein Konto.',
            '**Eigenständig mit deinen eigenen API-Keys**: Seiteninhalte gehen an die Modellanbieter, die du konfigurierst.',
            '**Wiederholen eines gespeicherten Flows**: Es wird kein KI-Anbieter aufgerufen.',
          ],
        },
        {
          kind: 'p',
          text: 'Flows, Laufverlauf, Audit-Logs und deine Profilwerte bleiben auf deinem Computer, im Datenverzeichnis von Druzhe. Profilwerte werden dem Modell nie gezeigt; Druzhe setzt sie lokal ein.',
        },
      ],
    },
    {
      id: 'never',
      heading: 'Was es nie tut',
      blocks: [
        {
          kind: 'list',
          items: [
            'Deine Daten verkaufen oder weitergeben oder sie für Werbung oder Kreditentscheidungen nutzen.',
            'In Tabs handeln, die du nicht erlaubt hast.',
            'Absenden, veröffentlichen, bezahlen oder löschen, ohne dich vorher zu fragen.',
          ],
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Kontakt',
      blocks: [
        {
          kind: 'p',
          text: 'Fragen und Anliegen: Eröffne ein Issue im [GitHub-Repository](https://github.com/turman17/druzhe/issues) des Projekts.',
        },
      ],
    },
  ],
};
