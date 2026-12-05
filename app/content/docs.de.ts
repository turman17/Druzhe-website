import type { DocsContent } from './types.ts';

// Source of truth: the app repo (README, llms-install.md, docs/setup.md, docs/tools.md,
// docs/safety.md, docs/cli.md, docs/standalone.md, docs/adr/0004 and 0014, crates/flow/src/schedule.rs).

const UPDATED = '2026-12-04';
const TOC = 'Auf dieser Seite';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_DE: DocsContent = {
  install: {
    navLabel: 'Installation',
    toc: TOC,
    metaTitle: 'Druzhe installieren: macOS, Linux, alle Agents · Doku',
    metaDescription:
      'Druzhe per Homebrew, Skript oder npx installieren, Claude Code, Codex, Gemini CLI oder Cursor verbinden, Chrome-Erweiterung hinzufügen, Probleme lösen.',
    ogImageAlt: 'Druzhe installieren, Druzhe-Doku',
    title: 'Druzhe installieren',
    lede: 'So richtest du den KI-Browser-Agent in drei Schritten ein: Programm installieren, Agents verbinden, Chrome-Erweiterung hinzufügen. Den meisten reichen ein Befehl und ein Klick.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: 'Voraussetzungen',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOS oder Linux.** Natives Windows wird nicht unterstützt.',
              '**Google Chrome** für die Druzhe-Erweiterung. Ohne Erweiterung lässt sich Chrome 144+ direkt anbinden.',
              '**Eine Agent-App** (Claude Code, Codex, Gemini CLI, Antigravity, Cursor, VS Code oder ein beliebiger MCP-Client) oder deine eigenen API-Keys für den [eigenständigen Modus](https://github.com/turman17/druzhe/blob/main/docs/standalone.md).',
              '**Node.js** nur, wenn du es über `npx` starten willst.',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. Programm installieren',
        blocks: [
          { kind: 'p', text: '**macOS** mit Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux** oder macOS ohne Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**Mit Node.js** kannst du die Installation überspringen und jeden Befehl über npx starten:' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. Agents verbinden',
        blocks: [
          {
            kind: 'p',
            text: 'Der Installer öffnet das Druzhe-Dashboard (mit `druzhe` öffnest du es jederzeit wieder). Es findet Claude Code, Codex, Gemini CLI und Antigravity, gibt jedem den Druzhe-MCP-Server und den Druzhe-Skill, installiert den Native Host für die Erweiterung und zeigt **Connected to your agents**. Dort kannst du jeden davon wieder trennen.',
          },
          { kind: 'p', text: 'Ohne Dashboard, für Skripte und Server:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'Der Druzhe-Skill sagt dem Agent, wann er Druzhe statt seiner eingebauten Browser-Tools nehmen soll und wie er es benutzt. `druzhe setup` installiert nur den Native Host für die Erweiterung, falls du deine Agents von Hand verbindest.',
          },
        ],
      },
      {
        id: 'agents',
        heading: 'Einen Agent von Hand verbinden',
        blocks: [
          {
            kind: 'p',
            text: 'Jeder Host startet denselben Befehl, `druzhe mcp`, über stdio. Wähle pro Client nur einen Weg, damit du nicht zwei Druzhe-Server bekommst.',
          },
          { kind: 'p', text: '**Claude Code** als Plugin:' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: 'oder als MCP-Server:' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex**: `codex plugin marketplace add turman17/druzhe` oder:' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: 'oder in `~/.codex/config.toml`:' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI**: `gemini extensions install https://github.com/turman17/druzhe` oder:' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: 'oder in `~/.gemini/settings.json`:' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**, aus einem Checkout des Repositorys:' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop.** Bearbeite unter macOS `~/Library/Application Support/Claude/claude_desktop_config.json` und starte die App danach neu:',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**Cursor und VS Code.** Nutze die Installations-Buttons in der [README](https://github.com/turman17/druzhe#start-locally) oder füge einen Server mit dem Befehl `druzhe` und den Args `["mcp"]` hinzu. Jeder andere MCP-Client funktioniert genauso.',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. Chrome-Erweiterung hinzufügen',
        blocks: [
          {
            kind: 'p',
            text: 'Der Eintrag im Chrome Web Store steht noch aus. Bis dahin baust du die Erweiterung aus einem Checkout des [Repositorys](https://github.com/turman17/druzhe) und lädst sie entpackt:',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: 'Öffne `chrome://extensions`, schalte den Entwicklermodus ein, wähle **Entpackte Erweiterung laden** und dann `extension/dist`.',
          },
          {
            kind: 'p',
            text: 'Die Erweiterung öffnet eine Einrichtungsseite, die nach dem Druzhe-Programm sucht. Fehlt es, zeigt die Seite den Installationsbefehl für dein System; sobald Druzhe installiert und verbunden ist, wird sie von selbst grün und zeigt die verbundenen Agents und die nächsten Schritte. Du kannst auch zuerst die Erweiterung installieren und dich von dieser Seite durch den Rest führen lassen.',
          },
        ],
      },
      {
        id: 'check',
        heading: 'Prüfen, ob es funktioniert',
        blocks: [
          {
            kind: 'p',
            text: 'Starte deine Agent-App neu und gib ihr eine kleine Aufgabe, die nur liest, zum Beispiel „Was ist die Top-Story auf news.ycombinator.com?“. Druzhe öffnet eigene Tabs in einer Tab-Gruppe „Druzhe“, und ein kleines türkises Dock zeigt, was es gerade tut, mit einem Stop-Button (anhalten).',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: 'Dann probier etwas Echtes, etwa „Buch eine Hütte am See für zwei an diesem Wochenende, unter 200 $ pro Nacht, mit meinen Daten“. Wenn ein Klick Daten senden würde, wirst du gefragt: siehe [Freigaben und Sicherheit](/docs/safety/).',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: 'Ohne die Erweiterung',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 144+ lässt sich direkt steuern: Öffne `chrome://inspect/#remote-debugging` und schalte es einmal ein; danach fragt Chrome bei jeder neuen Verbindung, ob du sie **zulassen** willst. `druzhe attach` verbindet sich und listet deine Tabs auf, `druzhe status` zeigt die Verbindung.',
          },
          { kind: 'p', text: 'Für einen Wegwerf-Browser startest du Chrome mit eigenem Profil und verbindest dich mit dessen Port:' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: 'Im direkten Modus legt `[chrome] any_tab` in der Config fest, ob Druzhe jeden Tab nutzen darf, nicht die Erweiterung.',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: 'Fehlerbehebung',
        blocks: [
          {
            kind: 'table',
            caption: 'Häufige Probleme und Lösungen',
            head: ['Problem', 'Lösung'],
            rows: [
              [
                'Der Agent sieht Druzhe nicht',
                'Starte die Agent-App nach dem Verbinden neu. `druzhe connect --print` zeigt, was registriert ist.',
              ],
              [
                'Claude Desktop kann den Server nicht starten',
                'Nutze den absoluten Pfad zu `druzhe` als Befehl, falls die App es im `PATH` nicht findet.',
              ],
              ['Druzhe taucht doppelt auf', 'Nur ein Weg pro Client: das Plugin oder `mcp add`, nicht beides.'],
              [
                'Die Einrichtungsseite der Erweiterung bleibt grau',
                'Installiere das Programm und führe dann `druzhe` aus (oder `druzhe setup` nur für den Native Host).',
              ],
              [
                '„Refused“: Eine andere Sitzung steuert Chrome',
                'Nur ein Prozess darf Chrome steuern. Ein laufendes Dashboard (`druzhe ui`) oder eine zweite MCP-Sitzung wird abgewiesen; schließ die andere. Um einer Sitzung zuzusehen, führe `druzhe ui` aus, während sie läuft.',
              ],
              ['„stale ref“', 'Eine Ref gilt nur bis zum nächsten Snapshot oder zur nächsten Navigation. Mach einen neuen Snapshot.'],
              [
                'Eine Aktion wurde ohne Rückfrage abgelehnt',
                'Antwortet niemand innerhalb von `confirm_timeout_secs` (Standard 300), wird die Aktion abgelehnt. Antworte im Popup, im Seitenbereich oder im Dashboard.',
              ],
              [
                'Dein Agent zeigt die Freigabe nie an',
                'Freigaben gehen an die Warteschlange im Dashboard oder an den Host (MCP-Elicitation, in Claude Code geprüft), dann an den Systemdialog, dann ans Terminal.',
              ],
            ],
          },
          {
            kind: 'p',
            text: 'Die Config liegt in `~/.config/browser-agent/`, die Daten in `~/.local/share/browser-agent/` (überschreibbar mit `BAGENT_CONFIG_DIR` und `BAGENT_DATA_DIR`). `druzhe config path` gibt den Ort aus.',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: 'Sicherheit',
    toc: TOC,
    metaTitle: 'Freigaben und Sicherheit: was Druzhe zurückhält · Doku',
    metaDescription:
      'Wie Druzhe sendende Anfragen zurückhält, Profilwerte vor dem Modell verbirgt, eine Allowlist nutzt, jeden Versuch loggt und dir CAPTCHAs übergibt.',
    ogImageAlt: 'Freigaben und Sicherheit, Druzhe-Doku',
    title: 'Freigaben und Sicherheit',
    lede: 'Druzhe ist ein KI-Browser-Agent, der in dem Browser handelt, in dem du eingeloggt bist. Darum hält er an, bevor etwas den Browser verlässt. Klicks laufen; die Anfrage, die sie senden würden, wartet auf dein Ja.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: 'Kurz gesagt',
        blocks: [
          {
            kind: 'list',
            items: [
              'Nur http(s)-Websites, und nur deine Allowlist, falls du eine festlegst.',
              'Klicks und Tastendrücke laufen, während ausgehende Anfragen zurückgehalten werden; alles, was Daten senden würde, wartet auf dein Ja.',
              'Profilwerte füllen Platzhalter, die das Modell nie zu sehen bekommt.',
              'Jeder Versuch landet in einem lokalen Audit-Log.',
              'CAPTCHAs werden an dich übergeben, nie gelöst.',
              'Das Dashboard und das Relay der Erweiterung lauschen nie im Netzwerk.',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: 'Zurückgehaltene Anfragen',
        blocks: [
          {
            kind: 'p',
            text: 'Wenn Druzhe klickt oder eine Taste drückt, hält es die ausgehenden Anfragen der Seite für diese Aktion zurück. Lesende Anfragen (GET, HEAD, OPTIONS) gehen sofort durch. Die erste Anfrage, die Daten senden würde (ein POST, ein Formular-Submit, eine Veröffentlichung), wartet, und du siehst **Methode, Website und jedes Feld mit deinen echten Werten**, bevor sie rausgeht. Passwörter und tokenartige Felder bleiben verborgen. **Deny (Ablehnen) ist der Standard**: Lehnst du ab oder antwortest nicht, wird nichts gesendet („Der Klick lief, nichts wurde gesendet“).',
          },
          {
            kind: 'p',
            text: 'Antworten kannst du im Popup oder Seitenbereich der Erweiterung (das Druzhe-Symbol wird bernsteinfarben), im Dashboard, in Claude oder im Systemdialog. Die erste Antwort zählt, die anderen schließen sich. Antwortet niemand innerhalb von `confirm_timeout_secs` (Standard 300 Sekunden), wird die Aktion abgelehnt.',
          },
          {
            kind: 'note',
            text: 'Manche Aktionen werden **vorher** abgefragt, weil sich ihre Anfrage nicht zurückhalten lässt: Submits, die einen neuen Tab öffnen, Seiten unter Kontrolle eines Service Workers, Tastendrücke mit unbekanntem Fokus und jeder Datei-Upload.',
          },
        ],
      },
      {
        id: 'learned',
        heading: 'Gelernte Freigaben',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe lernt, auf welche Buttons es ankommt. Ein Klick, der nichts gesendet hat (er öffnete nur eine Vorschau oder ein Menü), wird für diese Website als sicher gemerkt und läuft beim nächsten Mal frei. Einer, der Daten gesendet hat, wird weiter abgefragt, und die Frage nennt, was er beim letzten Mal gesendet hat.',
          },
          {
            kind: 'p',
            text: 'Du kannst auch **Always allow on this site** oder **Always ask** ankreuzen. Unter Settings (Einstellungen) siehst du, was Druzhe sich merkt.',
          },
        ],
      },
      {
        id: 'profile',
        heading: 'Profil-Platzhalter',
        blocks: [
          {
            kind: 'p',
            text: 'Deine persönlichen Daten liegen in `profile.toml` im Config-Verzeichnis. Das Modell sieht immer nur Platzhalter wie `{{profile.email}}`; Druzhe setzt den echten Wert ein, wenn die Aktion läuft. Platzhalter werden in einer URL nie aufgelöst, und Seitenausgaben werden wieder zu Platzhaltern maskiert.',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: 'Ein Key, der an `origins` gebunden ist, wird nur auf diesen Websites eingesetzt. Bei einem Key ohne `origins` oder bei Nutzung anderswo fragt Druzhe dich einmal pro Website.',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: 'Allowlist und Uploads',
        blocks: [
          {
            kind: 'p',
            text: 'Erlaubt sind nur http(s)-URLs; `about:blank` nur, wenn keine Allowlist gesetzt ist. Die Allowlist und die Ordner, aus denen Uploads lesen dürfen, legst du in `config.toml` fest:',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: 'Muster sind `example.com` (genau dieser Host), `*.example.com` (Subdomains, nicht die Hauptdomain) oder ein vollständiger Origin. Einen einzelnen Lauf kannst du zusätzlich mit `--allow ORIGIN,...` bei `druzhe run` und `druzhe flow run` einschränken.',
          },
        ],
      },
      {
        id: 'tabs',
        heading: 'Welche Tabs es nutzen darf',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe öffnet eigene Tabs in einer Tab-Gruppe „Druzhe“ und schließt nur Tabs, die es selbst geöffnet hat. Einen deiner Tabs nutzt es nur, wenn du ihn im Popup anhängst oder **Any tab** einschaltest. Das setzt die Erweiterung durch, das Modell kann es also nicht ändern. Du kannst auch übernehmen: Steuere die Seite selbst über den Seitenbereich, während Druzhe wartet, und gib sie dann zurück.',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHAs',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe löst nie CAPTCHAs. Taucht eines auf, holt es den Tab nach vorn und fragt dich: mit einer Chrome-Benachrichtigung („Druzhe needs you: solve the check on <site>“), dem bernsteinfarbenen Symbol und **Go to tab** im Popup sowie einem Banner im Dashboard. Löst du es, merkt Druzhe das und macht von selbst weiter; es wartet bis zu 5 Minuten.',
          },
        ],
      },
      {
        id: 'audit',
        heading: 'Audit-Log',
        blocks: [
          {
            kind: 'p',
            text: 'Jeder Versuch und sein Ergebnis wird an `audit.jsonl` im Datenverzeichnis angehängt (standardmäßig `~/.local/share/browser-agent/`), lesbar nur für dich (Modus 0600). Profilwerte erscheinen dort als Platzhalter.',
          },
        ],
      },
      {
        id: 'local',
        heading: 'Lokale Dienste und Seiteninhalte',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Dashboard.** `druzhe ui` lauscht nur auf 127.0.0.1, verlangt den exakten `Host` und ein Bearer-Token, das bei jedem Start neu ist. Schreibzugriffe brauchen außerdem einen `Origin` vom selben Host. Antworten tragen eine strikte CSP, `X-Frame-Options: DENY` und `nosniff`.',
              '**Relay der Erweiterung.** Chrome startet den Native Host nur für die Druzhe-Erweiterung, und dieser spricht mit dem Programm über einen Unix-Socket mit Modus 0600. Es gibt keinen Netzwerk-Port und kein Pairing-Geheimnis.',
              '**Loopback.** Der Agent verbindet sich nie mit den Ports von Dashboard oder Relay, liest sie nicht, handelt nicht darauf und navigiert nicht dorthin.',
              '**Seiteninhalte** (Snapshots, Text, Tab-Titel, Web-Ergebnisse) werden in zufällige Marker für nicht vertrauenswürdige Inhalte eingeschlossen, damit das Modell sie als Daten behandelt, nicht als Anweisungen.',
            ],
          },
          {
            kind: 'p',
            text: 'Das vollständige Design steht in den [Sicherheitsnotizen](https://github.com/turman17/druzhe/blob/main/docs/safety.md) im Repository. Welche Daten wohin gehen: [Datenschutzerklärung](/privacy/).',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: 'Flows',
    toc: TOC,
    metaTitle: 'Flows: Browser-Aufgaben ohne Modellaufrufe wiederholen',
    metaDescription:
      'Speichere eine Druzhe-Aufgabe als Flow, wiederhole sie ohne Modellaufrufe, mit Variablen, stündlich oder täglich geplant, Export und Import als JSON.',
    ogImageAlt: 'Flows und Zeitpläne, Druzhe-Doku',
    title: 'Flows und Zeitpläne',
    lede: 'Eine erledigte Aufgabe deines KI-Browser-Agents lässt sich als Flow speichern. Das Wiederholen ruft kein Modell auf, kostet also keine Tokens, und Freigaben warten trotzdem auf dich.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: 'Was ein Flow ist',
        blocks: [
          {
            kind: 'p',
            text: 'Ein Flow ist eine benannte Liste von Schritten. Jeder Schritt speichert die Aktion, mehrere Wege, sein Element wiederzufinden (Rolle und Name, Label, Text in der Nähe, CSS, XPath), `%var%`-Parameter und eine Nachbedingung: wie die Seite danach aussehen soll. Flows werden lokal in SQLite im Datenverzeichnis von Druzhe gespeichert.',
          },
          {
            kind: 'p',
            text: 'Weil jeder Schritt seine Nachbedingung prüft, wird ein fehlgeschlagener Klick erkannt, statt als Erfolg zu zählen.',
          },
        ],
      },
      {
        id: 'save',
        heading: 'Flow speichern',
        blocks: [
          {
            kind: 'p',
            text: 'Jede erledigte Aufgabe zeigt eine Zusammenfassung: was erledigt wurde, die Schritte, Zeit und Kosten sowie den Flow, unter dem sie gespeichert wurde. Aus einem Agent heraus speichert das Tool `flow_save` die in der Sitzung aufgezeichneten Aktionen. Eingegebene Werte, die in `vars` genannt sind, werden zu `%name%`-Platzhaltern. Um einen bestehenden Namen zu überschreiben, brauchst du `overwrite: true` und die `version` dieses Flows.',
          },
          {
            kind: 'p',
            text: 'Im eigenständigen Modus erledigt `--flow NAME` beides: Druzhe spielt diesen Flow ab, wenn er passt, und führt sonst die Aufgabe aus und speichert den Lauf unter diesem Namen.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: 'Ohne Modellaufrufe wiederholen',
        blocks: [
          {
            kind: 'p',
            text: 'Starte einen Flow im Dashboard (`druzhe ui`), im Seitenbereich, aus einem Agent (`flow_list`, `flow_run`) oder über die CLI:',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: 'Beim Wiederholen wird kein KI-Anbieter aufgerufen. Der Guard läuft trotzdem: Ein Schritt, der Daten senden würde, wartet genau wie bei einem Live-Lauf auf deine Freigabe.',
          },
          {
            kind: 'p',
            text: '**Wenn sich eine Website ändert.** Schlägt die Nachbedingung eines Schritts fehl, wird nur dieser Schritt repariert. Aus einem Agent liefert `flow_run` dann `needs_heal` mit einem frischen Snapshot, und `flow_heal` ersetzt den kaputten Schritt; das wird gegen die Flow-Version geprüft und als neue Version gespeichert.',
          },
        ],
      },
      {
        id: 'variables',
        heading: 'Variablen',
        blocks: [
          {
            kind: 'p',
            text: 'Variablen sind `%name%`-Platzhalter in den Schritten eines Flows, gefüllt mit `--var name=value` (einmal pro Variable). Nutze sie für alles, was sich zwischen Läufen ändert: einen Suchbegriff, ein Datum, einen Namen. Für persönliche Daten nimm lieber Profil-Platzhalter wie `{{profile.email}}`, die das Modell nie sieht: siehe [Freigaben und Sicherheit](/docs/safety/).',
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Zeitpläne',
        blocks: [
          {
            kind: 'p',
            text: 'Plane einen Flow im Dashboard oder in der Flows-Bibliothek des Seitenbereichs. Zeitpläne liegen in `flows.toml` neben der Flow-Datenbank:',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly` läuft zu jeder vollen Stunde; `daily HH:MM` läuft jeden Tag zu dieser Ortszeit.',
              'Der Druzhe-Daemon spielt einen fälligen Flow ohne Modellaufrufe ab. Jeder Termin läuft höchstens einmal, und Termine, die verpasst wurden, während kein Daemon lief, werden übersprungen.',
              'Geplante Läufe warten trotzdem auf deine Freigabe, bevor etwas gesendet wird.',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: 'Export und Import',
        blocks: [
          { kind: 'p', text: 'Flows lassen sich als JSON exportieren, sodass du sie in einem Repository ablegen oder auf einen anderen Computer bringen kannst:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: 'Auch Dashboard und Seitenbereich können Flows exportieren und importieren.' },
        ],
      },
    ],
  },
};
