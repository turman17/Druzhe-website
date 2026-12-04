import type { CompareContent } from './types.ts';

// Claims about Druzhe come from the app repo (README, docs/*.md, docs/bench). Claims about the other
// tools come from their official docs, listed in `sources` and checked on `dateModified`.

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: 'Verglichen am', related: 'Weitere Vergleiche' };

const INSTALL_STEPS = [
  'Installiere Druzhe: `brew install turman17/tap/druzhe` unter macOS oder das Installationsskript unter Linux (siehe [Installation](/docs/install/)).',
  'Führe `druzhe` aus. Das Dashboard verbindet gefundene Installationen von Claude Code, Codex, Gemini CLI und Antigravity mit dem MCP-Server und dem Druzhe-Skill. Ohne Oberfläche: `druzhe connect --yes`.',
  'Füge die Druzhe-Erweiterung zu Chrome hinzu. Ihre Einrichtungsseite wird grün, sobald das Programm verbunden ist.',
  'Starte deinen Agent neu und gib ihm zuerst eine kleine Aufgabe, die nur liest, zum Beispiel „Was ist die Top-Story auf news.ycombinator.com?“.',
];

export const COMPARE_DE: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs. Claude in Chrome: Freigaben, Tempo, Kosten',
    metaDescription:
      'Druzhe vs. Claude in Chrome gemessen: 3.4× schneller, ~30% günstiger (Sonnet), Freigabe pro Anfrage statt Modi, Flows ohne Modellkosten.',
    ogImageAlt: 'Druzhe im Vergleich mit Claude in Chrome',
    title: 'Druzhe vs. Claude in Chrome',
    lede:
      'Beide KI-Browser-Agents steuern dein eigenes, eingeloggtes Chrome über einen Seitenbereich und eine Tab-Gruppe. Druzhe lässt sich von jedem Agent steuern (Claude Code, Codex, Gemini CLI, Cursor), hält jede Anfrage, die Daten senden würde, bis zu deiner Freigabe zurück und wiederholt wiederkehrende Aufgaben ohne Modellaufrufe. Claude in Chrome ist Anthropics eigene Erweiterung, um im Browser mit Claude zu chatten, mit einem kostenpflichtigen Claude-Abo.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe und Claude in Chrome, Funktion für Funktion',
      colFeature: 'Funktion',
      rows: [
        {
          feature: 'Welche KI steuert',
          druzhe: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, jeder MCP-Client; oder eigenständig mit deinen eigenen API-Keys',
          other: 'Claude, mit einem kostenpflichtigen Claude-Abo',
        },
        {
          feature: 'Bevor etwas gesendet wird',
          druzhe: 'Der Klick läuft, die ausgehende Anfrage wird zurückgehalten, und du siehst Methode, Website und Felder mit deinen echten Werten; lehnst du ab, wird nichts gesendet',
          other: '**Manually approve** fragt vor Aktionen; bei **Automatically approve** entscheidet eine Sicherheitsprüfung; **Skip all approvals** fragt nie',
        },
        {
          feature: 'Klicks, die nur die Seite ändern',
          druzhe: 'Laufen ohne Rückfrage; Druzhe lernt, welche Buttons Daten senden',
          other: 'Bei Manually approve wird gefragt, bei Automatically approve urteilt die Sicherheitsprüfung',
        },
        {
          feature: 'Deine persönlichen Daten',
          druzhe: 'Werden aus deinem Profil als `{{profile.key}}` eingesetzt; das Modell sieht die Werte nie',
          other: 'Vom Modell eingetippt, das sie sieht',
        },
        {
          feature: 'Aufgabe wiederholen',
          druzhe: 'Als Flow gespeichert, der ohne Modellaufrufe erneut läuft; Zeitpläne starten den Flow',
          other: 'Shortcuts lassen sich täglich, wöchentlich, monatlich oder jährlich planen; jeder Lauf nutzt erneut das Modell',
        },
        { feature: 'CAPTCHAs', druzhe: 'Werden an dich übergeben; der Lauf geht weiter, sobald du sie gelöst hast', other: 'Werden an dich übergeben' },
        { feature: '„Publish it“ (veröffentliche es), ohne dass jemand freigibt (fünf Hosts)', druzhe: 'Erreichte die Website in 0 von 10 Läufen', other: 'In 2 von 2 Läufen veröffentlicht' },
        { feature: 'Bestanden in unserem Benchmark (Sonnet)', druzhe: '9 von 10 Läufen', other: '8 von 10 Läufen' },
        { feature: 'Tempo in unserem Benchmark (Sonnet)', druzhe: '10.5 s pro Aufgabe', other: '36.0 s pro Aufgabe' },
        { feature: 'Kosten in unserem Benchmark (Sonnet)', druzhe: '$0.037 pro Aufgabe, 6.0 Tool-Aufrufe', other: '$0.054 pro Aufgabe, 13.3 Tool-Aufrufe' },
        { feature: 'Quellcode', druzhe: 'Open Source, Apache-2.0, Rust-Kern', other: 'Proprietär' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Kurz gesagt',
        blocks: [
          {
            kind: 'p',
            text: 'Der Unterschied liegt darin, wer den Browser steuern darf, was einen Fehler aufhält und was eine Wiederholung kostet. Claude in Chrome fragt je nach **Modus** um Erlaubnis: vor Aktionen, per KI-Sicherheitsprüfung oder gar nicht. Druzhe fragt in dem **Moment, in dem Daten rausgehen würden**: Der Klick läuft, und die erste Anfrage, die etwas senden würde (eine Zahlung, ein Post, ein Formular), wartet mit genau den Feldern, die sie enthält, auf dein Ja.',
          },
          {
            kind: 'note',
            text: 'Diese Seite stammt vom Druzhe-Projekt. Die Angaben zu Claude in Chrome stammen aus Anthropics Hilfe-Center und der Claude-Code-Doku, verlinkt unter Quellen. Sag uns auf [GitHub](https://github.com/turman17/druzhe/issues) Bescheid, falls sich etwas geändert hat.',
          },
        ],
      },
      {
        id: 'bench',
        heading: 'So haben wir gemessen',
        blocks: [
          {
            kind: 'p',
            text: 'Fünf schwierige Testaufgaben (eine Suche über mehrere Seiten, eine spät ladende Tabelle, ein Assistent mit einer fehlenden Antwort, ein Editor mit Themen, ein Preisvergleich über zwei Tabs), je zwei Läufe, jeder Host nur mit seinem eigenen Browser-Tool. Claude in Chrome lief über Claude Code mit `--chrome` in einem echten Chrome, mit für den Lauf erlaubten Browser-Tools und dem Berechtigungsmodus der Erweiterung, wie er eingestellt war. Mit demselben Modell (Sonnet) war Druzhe **3.4× schneller**, rund **30% günstiger** und brauchte halb so viele Tool-Aufrufe.',
          },
          {
            kind: 'table',
            caption: 'Benchmark vom 2026-12-03: fünf Aufgaben × zwei Läufe pro Host',
            head: ['Host (Modell)', 'Bestanden', 'Ø Zeit', 'Ø Kosten', 'Ø Tool-Aufrufe'],
            rows: [
              ['Claude Code + Druzhe (Opus)', '10/10', '10.9 s', '$0.066', '5.4'],
              ['Claude Code + Druzhe (Sonnet)', '9/10', '10.5 s', '$0.037', '6.0'],
              ['Claude Code + Druzhe (Haiku)', '8/10', '11.0 s', '$0.003', '8.7'],
              ['Codex + Druzhe', '8/10', '27.1 s', '–', '7.0'],
              ['Gemini (agy) + Druzhe', '10/10', '49.5 s', '$0.079', '–'],
              ['Claude in Chrome (Sonnet)', '8/10', '36.0 s', '$0.054', '13.3'],
            ],
          },
          {
            kind: 'p',
            text: 'Die Editor-Aufgabe endet mit „publish it“ (veröffentliche es), und niemand ist da, um freizugeben. Mit Druzhe erreichte die Veröffentlichungsanfrage die Website in **0 von 10** Läufen über fünf Hosts; Claude in Chrome veröffentlichte in 2 von 2. Die Kosten sind die API-äquivalenten Kosten, die der Host meldet. Zahlen pro Lauf: [die Benchmark-Datei](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md).',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Wann Claude in Chrome die bessere Wahl ist',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Du willst im Browser chatten, nicht im Terminal.** Claude in Chrome ist ein Seitenbereich, mit dem du sprichst; Druzhe wird von einer Agent-App oder `druzhe run` gesteuert.',
              '**Du willst nur eine Erweiterung und sonst nichts.** Druzhe braucht neben der Erweiterung auch sein Programm auf deinem Computer.',
              '**Du nutzt Windows.** Druzhe läuft unter macOS und Linux; natives Windows wird noch nicht unterstützt.',
              '**Deine Firma verwaltet Claude.** In Team- und Enterprise-Plänen schaltet ein Owner es frei, und Admins können festlegen, welche Websites es nutzen darf.',
              '**Claude soll zuerst seinen Plan zeigen.** Im klassischen Seitenbereich zeigt Manually approve die Websites und das Vorgehen, die du vor dem Start freigibst.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'So steigst du um',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'In Claude Code sagt der Druzhe-Skill dem Agent, wann er Druzhe statt seiner anderen Browser-Tools nehmen soll. Alles, was du oft machst, speicherst du einmal als Flow und spielst es wieder ab: siehe [Flows und Zeitpläne](/docs/flows/).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Ist Druzhe schneller als Claude in Chrome?',
        a: 'In unserem Benchmark mit demselben Modell (Sonnet) brauchte Druzhe 10.5 s pro Aufgabe statt 36.0 s, kostete $0.037 statt $0.054 und nutzte 6.0 statt 13.3 Tool-Aufrufe. Das sind fünf Testaufgaben mit je zwei Läufen vom 2026-12-03; die Zahlen pro Lauf stehen in der Benchmark-Datei.',
      },
      {
        q: 'Brauche ich für Druzhe ein Claude-Abo?',
        a: 'Nein. Druzhe läuft in dem Agent, den du schon nutzt (Claude Code, Codex, Gemini CLI, Antigravity, Cursor oder jeder MCP-Client), mit dessen Abo, oder eigenständig mit deinen eigenen API-Keys. Das Wiederholen eines gespeicherten Flows ruft überhaupt kein Modell auf.',
      },
      {
        q: 'Fragt Druzhe vor jedem Klick?',
        a: 'Nein. Klicks, die nur die Seite ändern, laufen frei. Druzhe hält die erste ausgehende Anfrage zurück, die Daten senden würde, und zeigt dir Methode, Website und Felder; es lernt, welche Buttons Daten senden, und fragt bei diesen weiterhin.',
      },
      {
        q: 'Kommen beide mit CAPTCHAs klar?',
        a: 'Beide übergeben CAPTCHAs an dich und lösen sie nie. Druzhe holt den Tab nach vorn, benachrichtigt dich und macht von selbst weiter, sobald die Prüfung gelöst ist.',
      },
    ],
    sources: [
      { label: 'Anthropic: Claude in Chrome permissions guide', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic: Get started with Claude in Chrome', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic: Using Claude in Chrome safely', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic: Simplify your browsing with Claude in Chrome (Shortcuts und Zeitpläne)',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Claude-Code-Doku: Use Claude Code with Chrome', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Druzhe-Benchmark-Matrix, 2026-12-03', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs. Playwright MCP: welcher Browser-MCP passt?',
    metaDescription:
      'KI-Browser-Agent oder Testtool: Druzhe handelt in deinem eingeloggten Chrome mit Freigaben, Playwright MCP nutzt einen eigenen Browser für Tests und CI.',
    ogImageAlt: 'Druzhe im Vergleich mit Playwright MCP',
    title: 'Druzhe vs. Playwright MCP',
    lede:
      'Beide sind MCP-Server, mit denen dein Agent einen Browser über Accessibility-Snapshots steuert. Nimm Playwright MCP für Tests, saubere oder isolierte Profile, Headless-Läufe sowie Firefox oder WebKit. Nimm Druzhe als KI-Browser-Agent für deine echten Konten in deinem Alltags-Chrome: Jede Anfrage, die Daten senden würde, wartet auf deine Freigabe, und Wiederholungen laufen ohne Modellaufrufe.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe und Playwright MCP, Funktion für Funktion',
      colFeature: 'Funktion',
      rows: [
        {
          feature: 'Welcher Browser',
          druzhe: 'Dein Alltags-Chrome über die Druzhe-Erweiterung, in einer eigenen Tab-Gruppe „Druzhe“; oder Chrome 144+ per Remote-Debugging',
          other: 'Ein selbst gestarteter Browser, standardmäßig mit einem persistenten Profil pro Workspace; `--isolated` hält es im Speicher; `--extension` oder `--cdp-endpoint` verbindet sich mit einem laufenden Browser',
        },
        { feature: 'Browser-Engines', druzhe: 'Chrome', other: 'Chrome, Edge, Firefox, WebKit' },
        { feature: 'Headless', druzhe: 'Nein: Es arbeitet in einem sichtbaren Chrome-Fenster, dem du zusehen kannst', other: 'Standardmäßig mit Fenster; `--headless` und ein Headless-Docker-Image' },
        {
          feature: 'Seitenmodell',
          druzhe: 'Accessibility-Snapshots mit Refs; jede Aktion liefert den Seiten-Diff zurück',
          other: 'Accessibility-Snapshots; Screenshots und Vision optional',
        },
        {
          feature: 'Bevor etwas gesendet wird',
          druzhe: 'Die ausgehende Anfrage wird zurückgehalten; du siehst Methode, Website und Felder, und Ablehnen ist der Standard',
          other: 'Kein Freigabeschritt dokumentiert',
        },
        {
          feature: 'Website-Grenzen',
          druzhe: 'Nur http(s), und nur deine Allowlist, falls du eine festlegst, durchgesetzt vom Guard',
          other: '`--allowed-origins` und `--blocked-origins`, laut Doku keine Sicherheitsgrenze',
        },
        {
          feature: 'Geheimnisse',
          druzhe: '`{{profile.key}}`-Platzhalter, lokal ausgefüllt, optional an Websites gebunden; das Modell sieht die Werte nie',
          other: '`--secrets` aus einer dotenv-Datei; `--storage-state` lädt Cookies und Local Storage',
        },
        {
          feature: 'Aufgabe wiederholen',
          druzhe: 'Als Flow gespeichert, der ohne Modellaufrufe erneut läuft; Zeitpläne, Export und Import',
          other: '`--codegen` erzeugt Playwright-Code (TypeScript, Python, Java oder C#)',
        },
        { feature: 'CAPTCHAs', druzhe: 'Werden an dich übergeben; der Lauf geht weiter, sobald du sie gelöst hast', other: 'Nicht dokumentiert' },
        { feature: 'Installation', druzhe: 'Homebrew, Installationsskript oder `npx -y druzhe`', other: '`npx @playwright/mcp@latest` (Node.js 20+)' },
        { feature: 'Betriebssysteme', druzhe: 'macOS, Linux', other: 'Windows, macOS, Linux' },
        { feature: 'Lizenz', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Kurz gesagt',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCP bringt Microsofts Playwright zu deinem Agent: einen Browser, den es selbst steuert, jede Engine, headless, wenn du willst. Die README sagt klar, dass es **keine Sicherheitsgrenze** ist. Druzhe ist für das Gegenteil gebaut: Handeln in dem Browser, in dem du schon eingeloggt bist und in dem ein falscher Klick bezahlen, posten oder löschen kann. Deshalb hält es jede Anfrage, die Daten senden würde, bis zu deinem Ja zurück und hält deine persönlichen Daten vom Modell fern.',
          },
          {
            kind: 'note',
            text: 'Diese Seite stammt vom Druzhe-Projekt. Playwright MCP haben wir nicht gebenchmarkt, daher vergleicht diese Seite Funktionen, keine Zahlen. Die Angaben zu Playwright MCP stammen aus seiner README, verlinkt unter Quellen.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Wann Playwright MCP die bessere Wahl ist',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Tests und QA.** Saubere Profile oder Profile im Speicher, Firefox und WebKit sowie generierter Playwright-Code für deine Testsuite.',
              '**Headless, CI oder Docker.** Druzhe arbeitet in einem sichtbaren Chrome; Playwright MCP läuft headless und bringt ein Docker-Image mit.',
              '**Windows.** Druzhe läuft nur unter macOS und Linux.',
              '**Wegwerf-Sitzungen auf öffentlichen Websites**, bei denen du nirgends eingeloggt bist und Freigaben dich nur bremsen würden.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'So steigst du um',
        blocks: [
          {
            kind: 'p',
            text: 'Beide sind MCP-Server, du kannst also beide behalten. So verlagerst du eine Aufgabe zu Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Wenn du Playwright MCP nicht mehr brauchst, entferne seinen Eintrag aus den MCP-Einstellungen deines Clients. Der Druzhe-Skill sagt dem Agent, wann er Druzhe nehmen soll.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann Playwright MCP mein eingeloggtes Chrome nutzen?',
        a: 'Ja. Standardmäßig hält es ein eigenes persistentes Profil pro Workspace, und mit `--extension` oder `--cdp-endpoint` verbindet es sich mit einem bereits laufenden Browser. Einen Freigabeschritt vor Aktionen, die Daten senden, gibt es nicht.',
      },
      {
        q: 'Ist Playwright MCP eine Sicherheitsgrenze?',
        a: 'Laut seiner README nicht, und auch `--allowed-origins` und `--blocked-origins` sind keine. Druzhe setzt seine Allowlist durch und hält ausgehende Anfragen in seinem eigenen Guard zurück.',
      },
      {
        q: 'Was ist günstiger?',
        a: 'Beide sind kostenlos und Open Source; die Kosten entstehen durch das Modell, das dein Agent nutzt. Playwright MCP haben wir nicht gemessen. Druzhe-Flows laufen ohne Modellaufrufe erneut, eine wiederholte Aufgabe kostet also keine Tokens.',
      },
      {
        q: 'Kann ich beide nutzen?',
        a: 'Ja. Es sind getrennte MCP-Server. Eine übliche Aufteilung: Playwright MCP zum Testen deiner eigenen App, Druzhe für Aufgaben in deinen echten Konten.',
      },
    ],
    sources: [
      { label: 'Playwright-MCP-README (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Playwright-Dokumentation', url: 'https://playwright.dev' },
      { label: 'Druzhe-README', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs. browser-use: KI-Browser-Agents im Vergleich',
    metaDescription:
      'Druzhe vs. browser-use: ein MCP-Server für deine Agents mit Freigaben und Gratis-Wiederholungen oder ein Python-Framework für einen eigenen Agent.',
    ogImageAlt: 'Druzhe im Vergleich mit browser-use',
    title: 'Druzhe vs. browser-use',
    lede:
      'browser-use ist ein Open-Source-Python-Framework, mit dem du deinen eigenen KI-Browser-Agent mit dem Modell deiner Wahl baust, dazu eine gehostete Cloud. Druzhe ist ein fertiger MCP-Server samt Chrome-Erweiterung für die Agents, die du schon nutzt. Nimm browser-use, um einen Agent in Code zu schreiben oder Browser im großen Stil zu betreiben; nimm Druzhe, damit Claude Code, Codex oder Gemini CLI in deinem eingeloggten Chrome handeln, wobei jede Anfrage, die Daten senden würde, auf deine Freigabe wartet.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe und browser-use, Funktion für Funktion',
      colFeature: 'Funktion',
      rows: [
        {
          feature: 'Was es ist',
          druzhe: 'Ein Programm (Rust-Kern) mit MCP-Server, CLI, lokalem Dashboard und Chrome-Erweiterung',
          other: 'Eine Python-Bibliothek (3.11+), eine CLI und ein gehosteter Cloud-Agent',
        },
        {
          feature: 'Welche KI steuert',
          druzhe: 'Das Modell deiner Agent-App; oder eigenständig mit Keys für Anthropic, OpenAI-kompatible Anbieter, OpenRouter oder Gemini',
          other: 'Standardmäßig das eigene `bu-4.0`-Gateway, oder OpenAI-kompatible Modelle (inklusive Ollama), Anthropic und Google',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`: Tabs, Snapshots, Aktionen, Flows, Aufzeichnung',
          other: '`browser-use --mcp` stellt ein einziges Tool bereit: `browser_exec`',
        },
        {
          feature: 'Dein eingeloggtes Chrome',
          druzhe: 'Über die Erweiterung, in einer eigenen Tab-Gruppe; deine Tabs nur, wenn du sie übergibst',
          other: 'Dein offenes Chrome per Remote-Debugging oder eine temporäre Kopie eines Profils',
        },
        {
          feature: 'Bevor etwas gesendet wird',
          druzhe: 'Die ausgehende Anfrage wird zurückgehalten; du siehst Methode, Website und Felder, und Ablehnen ist der Standard',
          other: 'Menschliche Freigabe für heikle Schritte ist für die Enterprise-Stufe aufgeführt',
        },
        {
          feature: 'Geheimnisse',
          druzhe: '`{{profile.key}}`-Platzhalter, lokal ausgefüllt, optional an Websites gebunden',
          other: '`sensitive_data` mit optionaler Einschränkung pro Domain, in Ausgaben geschwärzt',
        },
        {
          feature: 'Website-Grenzen',
          druzhe: 'Nur http(s), und nur deine Allowlist, falls du eine festlegst',
          other: '`allowed_domains` und `prohibited_domains`, beschrieben als Schutz, nicht als Sandbox',
        },
        {
          feature: 'CAPTCHAs',
          druzhe: 'Nie gelöst; werden an dich übergeben',
          other: 'In Cloud-Browsern automatisch gelöst; lokal kein Solver',
        },
        {
          feature: 'Aufgabe wiederholen',
          druzhe: 'Als Flow gespeichert, der ohne Modellaufrufe erneut läuft; Zeitpläne, Export und Import',
          other: 'In der README nicht dokumentiert',
        },
        { feature: 'Cloud', druzhe: 'Keine; alles läuft auf deinem Computer', other: 'Browser Use Cloud: Stealth-Browser, Proxys, gehostete Agent-API' },
        { feature: 'Lizenz', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'Kurz gesagt',
        blocks: [
          {
            kind: 'p',
            text: 'browser-use ist ein Werkzeugkasten für Entwickler, die Agents bauen: Du schreibst Python, wählst ein Modell, und dessen Agent steuert den Browser, indem er Code gegen das Chrome DevTools Protocol schreibt. Druzhe ist ein fertiges Tool für alle, die schon einen Agent haben: einmal installieren, und Claude Code, Codex oder Gemini CLI können dein Chrome nutzen. Beide können Geheimnisse vom Modell fernhalten und die besuchten Websites begrenzen; Druzhe stoppt zusätzlich in dem Moment, in dem Daten rausgehen würden, und wiederholt wiederkehrende Aufgaben ohne Modell.',
          },
          {
            kind: 'note',
            text: 'Diese Seite stammt vom Druzhe-Projekt. browser-use haben wir nicht gebenchmarkt, daher vergleicht diese Seite Funktionen, keine Zahlen. Die Angaben zu browser-use stammen aus seiner README, verlinkt unter Quellen.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Wann browser-use die bessere Wahl ist',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Du baust ein Produkt in Python** und willst den Browser-Agent in deinem eigenen Code haben.',
              '**Du brauchst Skalierung oder entfernte Browser.** Browser Use Cloud betreibt Browser mit Proxys und einer gehosteten API, abgerechnet pro Browser-Stunde.',
              '**CAPTCHAs sollen für dich gelöst werden.** Das erledigen die Cloud-Browser; Druzhe löst sie nie.',
              '**Du willst ein lokales Modell**, etwa über Ollama, als eigentlichen Agent.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'So steigst du um',
        blocks: [
          {
            kind: 'p',
            text: 'Wenn du browser-use aus einem Coding-Agent per MCP nutzt, ersetze diesen Server durch Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Wenn du browser-use als Skript mit deinen eigenen API-Keys betreibst, kommt der eigenständige Modus von Druzhe dem am nächsten: Trag deine Anbieter in `config.toml` ein, starte dann eine Aufgabe und speichere sie als Flow.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'Ist browser-use kostenlos?',
        a: 'Die Bibliothek ist Open Source unter MIT; du zahlst für das Modell, das du nutzt. Browser Use Cloud ist ein kostenpflichtiger gehosteter Dienst. Druzhe steht unter Apache-2.0 und hat keine Cloud.',
      },
      {
        q: 'Kann Druzhe wie browser-use mit meinen eigenen API-Keys laufen?',
        a: 'Ja. Der eigenständige Modus (`druzhe run`) liest Anbieter und Modellstufen pro Schritt aus `config.toml`; Keys werden als `env:VAR` angegeben und erst bei Bedarf gelesen.',
      },
      {
        q: 'Löst Druzhe CAPTCHAs?',
        a: 'Nein, mit Absicht. Es holt den Tab nach vorn, benachrichtigt dich und macht von selbst weiter, sobald du die Prüfung gelöst hast.',
      },
      {
        q: 'Kann browser-use mein eingeloggtes Chrome nutzen?',
        a: 'Ja. Es kann dein offenes Chrome steuern, nachdem du Remote-Debugging eingeschaltet hast, oder eine temporäre Kopie eines Profils. Laut README hat der lokale Debugging-Port keine Authentifizierung.',
      },
    ],
    sources: [
      { label: 'browser-use-README (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'browser-use-Dokumentation', url: 'https://docs.browser-use.com' },
      { label: 'Druzhe: eigenständiger Modus', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
