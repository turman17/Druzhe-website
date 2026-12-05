import type { DocsContent } from './types.ts';

// Translation of docs.en.ts: same facts, same commands, same dates.

const UPDATED = '2026-12-04';
const TOC = 'Sur cette page';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_FR: DocsContent = {
  install: {
    navLabel: 'Installation',
    toc: TOC,
    metaTitle: 'Installer Druzhe : macOS, Linux et tous vos agents · Docs',
    metaDescription:
      'Installez Druzhe avec Homebrew, un script ou npx, connectez Claude Code, Codex, Gemini CLI ou Cursor, ajoutez l’extension Chrome et réglez les soucis.',
    ogImageAlt: 'Installer Druzhe, documentation Druzhe',
    title: 'Installer Druzhe',
    lede: 'Installer cet agent de navigateur IA tient en trois étapes : installer le programme, connecter vos agents, ajouter l’extension Chrome. La plupart des gens n’ont besoin que d’une commande et d’un clic.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: 'Prérequis',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOS ou Linux.** Windows n’est pas pris en charge nativement.',
              '**Google Chrome**, pour l’extension Druzhe. Sans l’extension, Chrome 144+ peut être rattaché directement.',
              '**Une application d’agent** (Claude Code, Codex, Gemini CLI, Antigravity, Cursor, VS Code ou tout client MCP), ou vos propres clés d’API pour le [mode autonome](https://github.com/turman17/druzhe/blob/main/docs/standalone.md).',
              '**Node.js**, uniquement si vous voulez le lancer via `npx`.',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. Installer le programme',
        blocks: [
          { kind: 'p', text: '**macOS** avec Homebrew :' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux**, ou macOS sans Homebrew :' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**Avec Node.js**, vous pouvez vous passer d’installation et lancer n’importe quelle commande via npx :' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. Connecter vos agents',
        blocks: [
          {
            kind: 'p',
            text: 'L’installateur ouvre le tableau de bord Druzhe (lancez `druzhe` à tout moment pour le rouvrir). Il détecte Claude Code, Codex, Gemini CLI et Antigravity, fournit à chacun le serveur MCP Druzhe et la skill Druzhe, installe l’hôte natif de l’extension et affiche **Connected to your agents**. Vous pouvez y déconnecter chacun d’eux.',
          },
          { kind: 'p', text: 'Sans le tableau de bord, pour les scripts et les serveurs :' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'La skill Druzhe indique à l’agent quand utiliser Druzhe plutôt que ses outils de navigateur intégrés, et comment s’en servir. `druzhe setup` installe uniquement l’hôte natif de l’extension, si vous connectez vos agents à la main.',
          },
        ],
      },
      {
        id: 'agents',
        heading: 'Connecter un agent à la main',
        blocks: [
          {
            kind: 'p',
            text: 'Chaque hôte lance la même commande, `druzhe mcp`, via stdio. Choisissez une seule méthode par client, pour ne pas vous retrouver avec deux serveurs Druzhe.',
          },
          { kind: 'p', text: '**Claude Code**, sous forme de plugin :' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: 'ou sous forme de serveur MCP :' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex** : `codex plugin marketplace add turman17/druzhe`, ou :' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: 'ou dans `~/.codex/config.toml` :' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI** : `gemini extensions install https://github.com/turman17/druzhe`, ou :' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: 'ou dans `~/.gemini/settings.json` :' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**, depuis une copie locale du dépôt :' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop.** Modifiez `~/Library/Application Support/Claude/claude_desktop_config.json` sur macOS, puis redémarrez l’application :',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**Cursor et VS Code.** Utilisez les boutons d’installation du [README](https://github.com/turman17/druzhe#start-locally), ou ajoutez un serveur avec la commande `druzhe` et les arguments `["mcp"]`. Tout autre client MCP fonctionne de la même façon.',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. Ajouter l’extension Chrome',
        blocks: [
          {
            kind: 'p',
            text: 'La fiche sur le Chrome Web Store est en attente de validation. D’ici là, compilez l’extension depuis une copie locale du [dépôt](https://github.com/turman17/druzhe) et chargez-la non empaquetée :',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: 'Ouvrez `chrome://extensions`, activez le mode développeur, choisissez **Charger l’extension non empaquetée** et sélectionnez `extension/dist`.',
          },
          {
            kind: 'p',
            text: 'L’extension ouvre une page de configuration qui vérifie la présence du programme Druzhe. S’il manque, la page affiche la commande d’installation pour votre système ; une fois Druzhe installé et relié, elle passe d’elle-même au vert et indique les agents connectés et la marche à suivre. Vous pouvez aussi installer l’extension en premier et laisser cette page vous guider pour le reste.',
          },
        ],
      },
      {
        id: 'check',
        heading: 'Vérifier que tout fonctionne',
        blocks: [
          {
            kind: 'p',
            text: 'Redémarrez votre application d’agent, puis demandez une petite tâche en lecture seule, par exemple « quel est l’article en tête de news.ycombinator.com ». Druzhe ouvre ses propres onglets dans un groupe d’onglets « Druzhe », et un petit dock bleu-vert montre ce qu’il fait, avec un bouton Stop (arrêter).',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: 'Essayez ensuite quelque chose de réel, comme « réserve un chalet au bord d’un lac pour deux ce week-end, à moins de $200 la nuit, avec mes coordonnées ». Quand un clic enverrait des données, Druzhe vous demandera votre accord : voir [Approbations et sécurité](/docs/safety/).',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: 'Sans l’extension',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 144+ peut être piloté directement : ouvrez `chrome://inspect/#remote-debugging` et activez-le une fois ; Chrome vous demande ensuite d’**autoriser** chaque nouvelle connexion. `druzhe attach` se connecte et liste vos onglets, et `druzhe status` affiche la connexion.',
          },
          { kind: 'p', text: 'Pour un navigateur jetable, lancez Chrome avec son propre profil et rattachez-vous à son port :' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: 'En mode direct, c’est `[chrome] any_tab` dans la configuration, et non l’extension, qui détermine si Druzhe peut utiliser n’importe quel onglet.',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: 'Dépannage',
        blocks: [
          {
            kind: 'table',
            caption: 'Problèmes courants et solutions',
            head: ['Problème', 'Solution'],
            rows: [
              [
                'L’agent ne voit pas Druzhe',
                'Redémarrez l’application d’agent après la connexion. Lancez `druzhe connect --print` pour voir ce qui est enregistré.',
              ],
              [
                'Claude Desktop n’arrive pas à lancer le serveur',
                'Utilisez le chemin absolu de `druzhe` comme commande si l’application ne le trouve pas dans le `PATH`.',
              ],
              ['Druzhe apparaît deux fois', 'Gardez une seule méthode par client : le plugin ou `mcp add`, pas les deux.'],
              [
                'La page de configuration de l’extension reste grise',
                'Installez le programme, puis lancez `druzhe` (ou `druzhe setup` pour l’hôte natif seul).',
              ],
              [
                '« Refused » : une autre session pilote Chrome',
                'Un seul processus peut piloter Chrome. Un tableau de bord ouvert (`druzhe ui`) ou une deuxième session MCP est refusé ; fermez l’autre. Pour observer une session, lancez `druzhe ui` pendant qu’elle est ouverte.',
              ],
              ['« stale ref »', 'Une ref n’est valable que jusqu’au prochain instantané ou à la prochaine navigation. Prenez un nouvel instantané.'],
              [
                'Une action a été refusée sans qu’on vous demande',
                'Si personne ne répond dans le délai `confirm_timeout_secs` (300 par défaut), l’action est refusée. Répondez dans la fenêtre de l’extension, le panneau latéral ou le tableau de bord.',
              ],
              [
                'Votre agent n’affiche jamais la demande d’approbation',
                'Les approbations vont dans la file du tableau de bord ou chez l’hôte (élicitation MCP, vérifiée dans Claude Code), puis dans la boîte de dialogue du système, puis dans le terminal.',
              ],
            ],
          },
          {
            kind: 'p',
            text: 'La configuration se trouve dans `~/.config/browser-agent/` et les données dans `~/.local/share/browser-agent/` (modifiables avec `BAGENT_CONFIG_DIR` et `BAGENT_DATA_DIR`). `druzhe config path` affiche leur emplacement.',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: 'Sécurité',
    toc: TOC,
    metaTitle: 'Approbations et sécurité : ce que Druzhe retient · Docs',
    metaDescription:
      'Comment Druzhe retient les requêtes sortantes, cache le profil au modèle, applique une liste d’autorisation, journalise tout et vous confie les CAPTCHA.',
    ogImageAlt: 'Approbations et sécurité, documentation Druzhe',
    title: 'Approbations et sécurité',
    lede: 'Druzhe est un agent de navigateur IA qui agit là où vous êtes connecté : il est donc conçu pour s’arrêter avant que quoi que ce soit ne sorte. Les clics s’exécutent ; la requête qu’ils enverraient attend votre accord.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: 'En bref',
        blocks: [
          {
            kind: 'list',
            items: [
              'Uniquement les sites http(s), et uniquement votre liste d’autorisation si vous en définissez une.',
              'Les clics et frappes au clavier s’exécutent avec les requêtes sortantes retenues ; tout ce qui enverrait des données attend votre accord.',
              'Les valeurs du profil remplissent des espaces réservés que le modèle ne voit jamais.',
              'Chaque tentative est consignée dans un journal d’audit local.',
              'Les CAPTCHA vous sont confiés, jamais résolus.',
              'Le tableau de bord et le relais de l’extension n’écoutent jamais sur le réseau.',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: 'Requêtes retenues',
        blocks: [
          {
            kind: 'p',
            text: 'Quand Druzhe clique ou appuie sur une touche, il retient les requêtes sortantes de la page pour cette action. Les lectures (GET, HEAD, OPTIONS) passent immédiatement. La première requête qui enverrait des données (un POST, l’envoi d’un formulaire, une publication) attend, et vous voyez sa **méthode, son site et chaque champ avec vos vraies valeurs** avant qu’elle ne parte. Les mots de passe et les champs qui ressemblent à des jetons restent masqués. **Deny (refuser) est le choix par défaut** : refusez, ou ne répondez pas, et rien n’est envoyé (« le clic s’est exécuté, rien n’a été envoyé »).',
          },
          {
            kind: 'p',
            text: 'Vous pouvez répondre dans la fenêtre ou le panneau latéral de l’extension (l’icône Druzhe passe à l’orange), dans le tableau de bord, dans Claude ou dans la boîte de dialogue du système. La première réponse compte et les autres se ferment. Si personne ne répond dans le délai `confirm_timeout_secs` (300 secondes par défaut), l’action est refusée.',
          },
          {
            kind: 'note',
            text: 'Certaines actions sont soumises à votre accord **avant** de s’exécuter, car leur requête ne peut pas être retenue : les envois qui ouvrent un nouvel onglet, les pages contrôlées par un service worker, les frappes au clavier dont le focus est inconnu, et tous les envois de fichiers.',
          },
        ],
      },
      {
        id: 'learned',
        heading: 'Approbations apprises',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe apprend quels boutons comptent. Un clic qui n’a rien envoyé (il a seulement ouvert un aperçu ou un menu) est mémorisé comme sûr sur ce site et s’exécute librement la fois suivante. Un clic qui a envoyé des données continue de demander, et la question rappelle ce qu’il a envoyé la dernière fois.',
          },
          {
            kind: 'p',
            text: 'Vous pouvez aussi cocher **Always allow on this site** ou **Always ask**. Settings (réglages) liste ce que Druzhe a mémorisé.',
          },
        ],
      },
      {
        id: 'profile',
        heading: 'Espaces réservés du profil',
        blocks: [
          {
            kind: 'p',
            text: 'Vos données personnelles se trouvent dans `profile.toml`, dans le répertoire de configuration. Le modèle ne voit jamais que des espaces réservés comme `{{profile.email}}` ; Druzhe insère la vraie valeur au moment de l’action. Les espaces réservés ne sont jamais résolus dans une URL, et ce que renvoie la page est remasqué en espaces réservés.',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: 'Une clé liée à des `origins` n’est remplie que sur ces sites. Une clé sans `origins`, ou une utilisation sur un autre site, vous est soumise une fois par site.',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: 'Liste d’autorisation et envois de fichiers',
        blocks: [
          {
            kind: 'p',
            text: 'Seules les URL http(s) sont autorisées ; `about:blank` uniquement si aucune liste d’autorisation n’est définie. Définissez la liste d’autorisation et les dossiers dans lesquels les envois de fichiers peuvent lire dans `config.toml` :',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: 'Les motifs sont `example.com` (cet hôte), `*.example.com` (les sous-domaines, pas le domaine racine) ou une origine complète. Une exécution peut aussi être limitée avec `--allow ORIGIN,...` sur `druzhe run` et `druzhe flow run`.',
          },
        ],
      },
      {
        id: 'tabs',
        heading: 'Les onglets qu’il peut utiliser',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe ouvre ses propres onglets dans un groupe d’onglets « Druzhe » et ne ferme que ceux qu’il a ouverts. Il n’utilise l’un de vos onglets que si vous le rattachez depuis la fenêtre de l’extension, ou si vous activez **Any tab**. C’est l’extension qui l’impose, le modèle ne peut donc pas le changer. Vous pouvez aussi reprendre la main : pilotez la page vous-même depuis le panneau latéral pendant que Druzhe attend, puis rendez-lui la main.',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHA',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe ne résout jamais les CAPTCHA. Quand un CAPTCHA apparaît, il met l’onglet au premier plan et vous sollicite : une notification Chrome (« Druzhe needs you: solve the check on <site> »), l’icône orange et le bouton **Go to tab** de la fenêtre de l’extension, ainsi qu’une bannière dans le tableau de bord. Résolvez-le : Druzhe s’en aperçoit et reprend de lui-même ; il attend jusqu’à 5 minutes.',
          },
        ],
      },
      {
        id: 'audit',
        heading: 'Journal d’audit',
        blocks: [
          {
            kind: 'p',
            text: 'Chaque tentative et son résultat sont ajoutés à `audit.jsonl` dans le répertoire de données (`~/.local/share/browser-agent/` par défaut), lisible par vous seul (mode 0600). Les valeurs du profil y apparaissent sous forme d’espaces réservés.',
          },
        ],
      },
      {
        id: 'local',
        heading: 'Services locaux et contenu des pages',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Tableau de bord.** `druzhe ui` écoute uniquement sur 127.0.0.1, exige le `Host` exact et un jeton Bearer renouvelé à chaque démarrage. Les écritures exigent en plus une `Origin` du même hôte. Les réponses portent une CSP stricte, `X-Frame-Options: DENY` et `nosniff`.',
              '**Relais de l’extension.** Chrome ne lance l’hôte natif que pour l’extension Druzhe, et celui-ci communique avec le programme via un socket Unix en mode 0600. Aucun port réseau, aucun secret d’appairage.',
              '**Boucle locale.** L’agent ne se rattache jamais aux ports du tableau de bord ou du relais, ne les lit pas, n’y agit pas et n’y navigue pas.',
              '**Le contenu des pages** (instantanés, texte, titres d’onglets, résultats Web) est encadré par des marqueurs aléatoires de contenu non fiable, pour que le modèle le traite comme des données, pas comme des instructions.',
            ],
          },
          {
            kind: 'p',
            text: 'La conception complète est décrite dans les [notes de sécurité](https://github.com/turman17/druzhe/blob/main/docs/safety.md) du dépôt. Quelles données vont où : [Politique de confidentialité](/privacy/).',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: 'Flows',
    toc: TOC,
    metaTitle: 'Flows : rejouer des tâches web sans appel au modèle',
    metaDescription:
      'Enregistrez une tâche Druzhe comme flow, rejouez-la sans appel au modèle, passez des variables, planifiez-la chaque heure ou jour, exportez-la en JSON.',
    ogImageAlt: 'Flows et planifications, documentation Druzhe',
    title: 'Flows et planifications',
    lede: 'Une tâche terminée peut être enregistrée comme flow. La rejouer n’appelle aucun modèle : une répétition ne coûte aucun token, et les approbations vous attendent toujours.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: 'Qu’est-ce qu’un flow',
        blocks: [
          {
            kind: 'p',
            text: 'Un flow est une liste d’étapes nommée. Chaque étape stocke l’action, plusieurs façons de retrouver son élément (rôle et nom, libellé, texte voisin, CSS, XPath), des paramètres `%var%` et une postcondition : l’état attendu de la page ensuite. Les flows sont stockés localement dans SQLite, dans le répertoire de données de Druzhe.',
          },
          {
            kind: 'p',
            text: 'Comme chaque étape vérifie sa postcondition, un clic qui a mal tourné est détecté au lieu d’être compté comme une réussite.',
          },
        ],
      },
      {
        id: 'save',
        heading: 'Enregistrer un flow',
        blocks: [
          {
            kind: 'p',
            text: 'Chaque tâche terminée affiche un récapitulatif : ce qui a été fait, les étapes, le temps et le coût, et le flow sous lequel elle a été enregistrée. Depuis un agent, l’outil `flow_save` enregistre les actions consignées pendant la session. Les valeurs saisies nommées dans `vars` deviennent des espaces réservés `%name%`. Écraser un nom existant exige `overwrite: true` et la `version` de ce flow.',
          },
          {
            kind: 'p',
            text: 'En mode autonome, `--flow NAME` fait les deux : Druzhe rejoue ce flow s’il convient, sinon il exécute la tâche et enregistre l’exécution sous ce nom.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: 'Rejouer sans aucun appel au modèle',
        blocks: [
          {
            kind: 'p',
            text: 'Lancez un flow depuis le tableau de bord (`druzhe ui`), le panneau latéral, un agent (`flow_list`, `flow_run`) ou la CLI :',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: 'Le replay n’appelle aucun fournisseur d’IA. La protection reste active : une étape qui enverrait des données est retenue pour votre approbation exactement comme lors d’une exécution en direct.',
          },
          {
            kind: 'p',
            text: '**Quand un site change.** Si la postcondition d’une étape échoue, seule cette étape est réparée. Depuis un agent, `flow_run` renvoie `needs_heal` avec un nouvel instantané, et `flow_heal` remplace l’étape cassée ; le remplacement est vérifié par rapport à la version du flow et enregistré comme nouvelle version.',
          },
        ],
      },
      {
        id: 'variables',
        heading: 'Variables',
        blocks: [
          {
            kind: 'p',
            text: 'Les variables sont des espaces réservés `%name%` dans les étapes d’un flow, remplis avec `--var name=value` (à répéter pour chaque variable). Utilisez-les pour tout ce qui change d’une exécution à l’autre : un terme de recherche, une date, un nom. Pour les données personnelles, préférez les espaces réservés du profil comme `{{profile.email}}`, que le modèle ne voit jamais : voir [Approbations et sécurité](/docs/safety/).',
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Planifications',
        blocks: [
          {
            kind: 'p',
            text: 'Planifiez un flow depuis le tableau de bord ou la bibliothèque de flows du panneau latéral. Les planifications sont conservées dans `flows.toml`, à côté de la base de données des flows :',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly` s’exécute au début de chaque heure ; `daily HH:MM` s’exécute chaque jour à cette heure locale.',
              'Le daemon Druzhe rejoue un flow arrivé à échéance sans aucun appel au modèle. Chaque créneau s’exécute au plus une fois, et les créneaux manqués pendant que le daemon ne tournait pas sont ignorés.',
              'Les exécutions planifiées attendent toujours votre accord avant tout envoi.',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: 'Export et import',
        blocks: [
          { kind: 'p', text: 'Les flows s’exportent en JSON : vous pouvez les conserver dans un dépôt ou les déplacer vers un autre ordinateur :' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: 'Le tableau de bord et le panneau latéral exportent et importent aussi les flows.' },
        ],
      },
    ],
  },
};
