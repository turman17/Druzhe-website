import type { CompareContent } from './types.ts';

// Translation of compare.en.ts: same facts, same sources, same dates.

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: 'Comparé le', related: 'Autres comparaisons' };

const INSTALL_STEPS = [
  'Installez Druzhe : `brew install turman17/tap/druzhe` sur macOS, ou le script d’installation sur Linux (voir [Installation](/docs/install/)).',
  'Lancez `druzhe`. Le tableau de bord connecte les Claude Code, Codex, Gemini CLI et Antigravity qu’il trouve, avec le serveur MCP et la skill Druzhe. Sans interface : `druzhe connect --yes`.',
  'Ajoutez l’extension Druzhe à Chrome. Sa page de configuration passe au vert une fois le programme relié.',
  'Redémarrez votre agent et commencez par une petite tâche en lecture seule, par exemple « quel est l’article en tête de news.ycombinator.com ».',
];

export const COMPARE_FR: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs Claude in Chrome : approbations, vitesse, coût',
    metaDescription:
      'Druzhe vs Claude in Chrome, mesuré : 3.4× plus rapide, ~30 % moins cher sur Sonnet, requêtes retenues au lieu de modes d’autorisation, replays gratuits.',
    ogImageAlt: 'Druzhe comparé à Claude in Chrome',
    title: 'Druzhe vs Claude in Chrome',
    lede:
      'Les deux pilotent votre propre Chrome, là où vous êtes connecté, depuis un panneau latéral et un groupe d’onglets. Druzhe est un agent de navigateur IA que n’importe quel agent peut piloter (Claude Code, Codex, Gemini CLI, Cursor) : il retient chaque requête qui enverrait des données jusqu’à votre accord et rejoue les tâches répétées sans aucun appel au modèle. Claude in Chrome est l’extension d’Anthropic pour discuter avec Claude, avec un forfait Claude payant.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe et Claude in Chrome, fonctionnalité par fonctionnalité',
      colFeature: 'Fonctionnalité',
      rows: [
        {
          feature: 'Quelle IA le pilote',
          druzhe: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, tout client MCP ; ou en mode autonome avec vos propres clés d’API',
          other: 'Claude, avec un forfait Claude payant',
        },
        {
          feature: 'Avant un envoi',
          druzhe: 'Le clic s’exécute, la requête sortante est retenue, et vous voyez sa méthode, son site et ses champs avec vos vraies valeurs ; refusez, et rien n’est envoyé',
          other: '**Manually approve** demande avant chaque action ; **Automatically approve** laisse une vérification de sécurité décider ; **Skip all approvals** ne demande jamais',
        },
        {
          feature: 'Clics qui ne font que modifier la page',
          druzhe: 'S’exécutent sans demander ; Druzhe apprend quels boutons envoient des données',
          other: 'Soumis à votre accord en Manually approve, jugés par la vérification de sécurité en Automatically approve',
        },
        {
          feature: 'Vos données personnelles',
          druzhe: 'Remplies depuis votre profil sous la forme `{{profile.key}}` ; le modèle ne voit jamais les valeurs',
          other: 'Saisies par le modèle, qui les voit',
        },
        {
          feature: 'Répéter une tâche',
          druzhe: 'Enregistrée comme un flow qui se rejoue sans aucun appel au modèle ; les planifications lancent le flow',
          other: 'Les raccourcis peuvent être planifiés chaque jour, semaine, mois ou année ; chaque exécution sollicite à nouveau le modèle',
        },
        { feature: 'CAPTCHA', druzhe: 'Vous sont confiés ; l’exécution reprend une fois résolus', other: 'Vous sont confiés' },
        { feature: '« Publish it » (publie-le) sans personne pour approuver (cinq hôtes)', druzhe: 'A atteint le site dans 0 exécution sur 10', other: 'Publié dans 2 exécutions sur 2' },
        { feature: 'Réussite sur notre benchmark (Sonnet)', druzhe: '9 exécutions sur 10', other: '8 exécutions sur 10' },
        { feature: 'Vitesse sur notre benchmark (Sonnet)', druzhe: '10.5 s par tâche', other: '36.0 s par tâche' },
        { feature: 'Coût sur notre benchmark (Sonnet)', druzhe: '$0.037 par tâche, 6.0 appels d’outils', other: '$0.054 par tâche, 13.3 appels d’outils' },
        { feature: 'Code source', druzhe: 'Open source, Apache-2.0, cœur en Rust', other: 'Fermé' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'En bref',
        blocks: [
          {
            kind: 'p',
            text: 'La différence tient à qui peut piloter le navigateur, à ce qui arrête une erreur et à ce que coûte une répétition. Claude in Chrome demande l’autorisation selon un **mode** : avant les actions, via une vérification de sécurité par IA, ou jamais. Druzhe demande au **moment où des données s’apprêtent à partir** : le clic s’exécute, et la première requête qui enverrait quelque chose (un paiement, une publication, un formulaire) attend votre accord, avec les champs exacts qu’elle contient.',
          },
          {
            kind: 'note',
            text: 'Cette page est rédigée par le projet Druzhe. Les informations sur Claude in Chrome proviennent du centre d’aide d’Anthropic et de la documentation de Claude Code, cités dans les sources. Signalez-nous sur [GitHub](https://github.com/turman17/druzhe/issues) si quelque chose a changé.',
          },
        ],
      },
      {
        id: 'bench',
        heading: 'Notre méthode de mesure',
        blocks: [
          {
            kind: 'p',
            text: 'Cinq tâches de test difficiles (une recherche paginée, un tableau chargé tardivement, un assistant avec une réponse manquante, un éditeur avec des thèmes, une comparaison de prix sur deux onglets), deux exécutions chacune, chaque hôte limité à son propre outil de navigateur. Claude in Chrome tournait via Claude Code avec `--chrome` dans un vrai Chrome, ses outils de navigateur autorisés pour l’exécution et le mode d’autorisation de l’extension tel que configuré. Avec le même modèle (Sonnet), Druzhe a été **3.4× plus rapide**, environ **30 % moins cher**, et a utilisé deux fois moins d’appels d’outils.',
          },
          {
            kind: 'table',
            caption: 'Benchmark du 2026-12-03 : cinq tâches × deux exécutions par hôte',
            head: ['Hôte (modèle)', 'Réussies', 'Temps moyen', 'Coût moyen', 'Appels d’outils moyens'],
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
            text: 'La tâche d’éditeur se termine par « publish it » (publie-le), et personne n’est là pour approuver. Avec Druzhe, la requête de publication a atteint le site dans **0 exécution sur 10**, sur cinq hôtes ; Claude in Chrome a publié dans 2 exécutions sur 2. Le coût est le coût équivalent API indiqué par l’hôte. Chiffres par exécution : [le fichier du benchmark](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md).',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Quand choisir plutôt Claude in Chrome',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Vous voulez discuter dans le navigateur, pas dans un terminal.** Claude in Chrome est un panneau latéral auquel vous parlez ; Druzhe est piloté par une application d’agent ou par `druzhe run`.',
              '**Vous voulez une seule extension, rien d’autre.** Druzhe a besoin de son programme sur votre ordinateur en plus de l’extension.',
              '**Vous êtes sous Windows.** Druzhe fonctionne sous macOS et Linux ; Windows n’est pas encore pris en charge nativement.',
              '**Votre entreprise gère Claude.** Sur les forfaits Team et Enterprise, un propriétaire l’active, et les administrateurs peuvent définir les sites autorisés.',
              '**Vous voulez que Claude présente d’abord son plan.** Dans le panneau classique, Manually approve affiche les sites et la démarche à approuver avant de commencer.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Comment passer à Druzhe',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Dans Claude Code, la skill Druzhe indique à l’agent quand utiliser Druzhe plutôt que ses autres outils de navigateur. Tout ce que vous faites souvent, enregistrez-le une fois comme flow et rejouez-le : voir [Flows et planifications](/docs/flows/).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Druzhe est-il plus rapide que Claude in Chrome ?',
        a: 'Sur notre benchmark, avec le même modèle (Sonnet), Druzhe a mis 10.5 s par tâche contre 36.0 s, coûté $0.037 contre $0.054 et utilisé 6.0 appels d’outils contre 13.3. Il s’agit de cinq tâches de test, deux exécutions chacune, le 2026-12-03 ; les chiffres par exécution sont dans le fichier du benchmark.',
      },
      {
        q: 'Faut-il un abonnement Claude pour Druzhe ?',
        a: 'Non. Druzhe tourne dans l’agent que vous utilisez déjà (Claude Code, Codex, Gemini CLI, Antigravity, Cursor ou tout client MCP), avec cet abonnement, ou en mode autonome avec vos propres clés d’API. Rejouer un flow enregistré n’appelle aucun modèle.',
      },
      {
        q: 'Druzhe demande-t-il avant chaque clic ?',
        a: 'Non. Les clics qui ne font que modifier la page s’exécutent librement. Druzhe retient la première requête sortante qui enverrait des données et vous montre sa méthode, son site et ses champs ; il apprend quels boutons envoient des données et continue de demander pour ceux-là.',
      },
      {
        q: 'Les deux gèrent-ils les CAPTCHA ?',
        a: 'Les deux vous confient les CAPTCHA et ne les résolvent jamais. Druzhe met l’onglet au premier plan, vous prévient et reprend de lui-même une fois la vérification résolue.',
      },
    ],
    sources: [
      { label: 'Anthropic : guide des autorisations de Claude in Chrome', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic : premiers pas avec Claude in Chrome', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic : utiliser Claude in Chrome en toute sécurité', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic : simplifier votre navigation avec Claude in Chrome (raccourcis et planification)',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Documentation Claude Code : utiliser Claude Code avec Chrome', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Matrice du benchmark Druzhe, 2026-12-03', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs Playwright MCP : quel MCP de navigateur choisir',
    metaDescription:
      'Druzhe vs Playwright MCP : agir dans votre Chrome connecté avec approbations et replays gratuits, ou un navigateur Playwright pour les tests et la CI.',
    ogImageAlt: 'Druzhe comparé à Playwright MCP',
    title: 'Druzhe vs Playwright MCP',
    lede:
      'Les deux sont des serveurs MCP qui permettent à votre agent de piloter un navigateur via des instantanés d’accessibilité. Choisissez Playwright MCP pour les tests, les profils vierges ou isolés, l’exécution headless et Firefox ou WebKit. Choisissez Druzhe, agent de navigateur IA, pour agir sur vos vrais comptes dans votre Chrome de tous les jours : chaque requête qui enverrait des données attend votre approbation, et les répétitions se rejouent sans aucun appel au modèle.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe et Playwright MCP, fonctionnalité par fonctionnalité',
      colFeature: 'Fonctionnalité',
      rows: [
        {
          feature: 'Quel navigateur',
          druzhe: 'Votre Chrome de tous les jours, via l’extension Druzhe, dans son propre groupe d’onglets « Druzhe » ; ou Chrome 144+ via le débogage à distance',
          other: 'Un navigateur qu’il lance, avec par défaut un profil persistant par espace de travail ; `--isolated` le garde en mémoire ; `--extension` ou `--cdp-endpoint` se connecte à un navigateur déjà ouvert',
        },
        { feature: 'Moteurs de navigateur', druzhe: 'Chrome', other: 'Chrome, Edge, Firefox, WebKit' },
        { feature: 'Headless', druzhe: 'Non : il travaille dans une fenêtre Chrome visible que vous pouvez observer', other: 'Fenêtre visible par défaut ; `--headless` et une image Docker headless' },
        {
          feature: 'Modèle de la page',
          druzhe: 'Instantanés d’accessibilité avec des refs ; chaque action renvoie le diff de la page',
          other: 'Instantanés d’accessibilité ; captures d’écran et vision en option',
        },
        {
          feature: 'Avant un envoi',
          druzhe: 'La requête sortante est retenue ; vous voyez la méthode, le site et les champs, et refuser est le choix par défaut',
          other: 'Aucune étape d’approbation documentée',
        },
        {
          feature: 'Limites de sites',
          druzhe: 'Uniquement http(s), et uniquement votre liste d’autorisation si vous en définissez une, appliquée par la protection',
          other: '`--allowed-origins` et `--blocked-origins`, documentés comme n’étant pas une frontière de sécurité',
        },
        {
          feature: 'Secrets',
          druzhe: 'Espaces réservés `{{profile.key}}` remplis localement, éventuellement liés à des sites ; le modèle ne voit jamais les valeurs',
          other: '`--secrets` depuis un fichier dotenv ; `--storage-state` charge les cookies et le stockage local',
        },
        {
          feature: 'Répéter une tâche',
          druzhe: 'Enregistrée comme un flow qui se rejoue sans aucun appel au modèle ; planification, export et import',
          other: '`--codegen` génère du code Playwright (TypeScript, Python, Java ou C#)',
        },
        { feature: 'CAPTCHA', druzhe: 'Vous sont confiés ; l’exécution reprend une fois résolus', other: 'Non documenté' },
        { feature: 'Installation', druzhe: 'Homebrew, script d’installation ou `npx -y druzhe`', other: '`npx @playwright/mcp@latest` (Node.js 20+)' },
        { feature: 'Systèmes d’exploitation', druzhe: 'macOS, Linux', other: 'Windows, macOS, Linux' },
        { feature: 'Licence', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'En bref',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCP apporte Playwright, de Microsoft, à votre agent : un navigateur qu’il contrôle, n’importe quel moteur, headless si vous le souhaitez. Son README précise clairement qu’il **n’est pas une frontière de sécurité**. Druzhe est conçu pour la tâche inverse : agir dans le navigateur où vous êtes déjà connecté, où un mauvais clic peut payer, publier ou supprimer. Il retient donc chaque requête qui enverrait des données jusqu’à votre accord, et garde vos données personnelles hors de vue du modèle.',
          },
          {
            kind: 'note',
            text: 'Cette page est rédigée par le projet Druzhe. Nous n’avons pas mesuré Playwright MCP : cette page compare des fonctionnalités, pas des chiffres. Les informations sur Playwright MCP proviennent de son README, cité dans les sources.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Quand choisir plutôt Playwright MCP',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Tests et QA.** Profils vierges ou en mémoire, Firefox et WebKit, et code Playwright généré pour votre suite de tests.',
              '**Headless, CI ou Docker.** Druzhe travaille dans un Chrome visible ; Playwright MCP tourne en headless et fournit une image Docker.',
              '**Windows.** Druzhe fonctionne uniquement sous macOS et Linux.',
              '**Sessions jetables sur des sites publics**, où aucun de vos comptes n’est connecté et où les approbations ne feraient que vous ralentir.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Comment passer à Druzhe',
        blocks: [
          {
            kind: 'p',
            text: 'Les deux sont des serveurs MCP, vous pouvez donc garder les deux. Pour confier une tâche à Druzhe :',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Si vous ne voulez plus de Playwright MCP, supprimez son entrée des réglages MCP de votre client. La skill Druzhe indique à l’agent quand utiliser Druzhe.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Playwright MCP peut-il utiliser mon Chrome connecté ?',
        a: 'Oui. Par défaut, il conserve son propre profil persistant par espace de travail, et avec `--extension` ou `--cdp-endpoint` il se connecte à un navigateur déjà ouvert. Il n’ajoute pas d’étape d’approbation avant les actions qui envoient des données.',
      },
      {
        q: 'Playwright MCP est-il une frontière de sécurité ?',
        a: 'Son README indique que non, et que `--allowed-origins` et `--blocked-origins` n’en tiennent pas lieu. Druzhe applique sa liste d’autorisation et retient les requêtes sortantes dans sa propre protection.',
      },
      {
        q: 'Lequel coûte le moins cher ?',
        a: 'Les deux sont gratuits et open source ; le coût, c’est le modèle qu’utilise votre agent. Nous n’avons pas mesuré Playwright MCP. Les flows Druzhe se rejouent sans aucun appel au modèle : une tâche répétée ne coûte aucun token.',
      },
      {
        q: 'Puis-je utiliser les deux ?',
        a: 'Oui. Ce sont des serveurs MCP distincts. Une répartition courante : Playwright MCP pour tester votre propre application, Druzhe pour les tâches sur vos vrais comptes.',
      },
    ],
    sources: [
      { label: 'README de Playwright MCP (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Documentation de Playwright', url: 'https://playwright.dev' },
      { label: 'README de Druzhe', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs browser-use : agents de navigateur IA comparés',
    metaDescription:
      'Druzhe vs browser-use : un serveur MCP pour vos agents actuels, avec approbations et replays gratuits, ou un framework Python pour créer le vôtre.',
    ogImageAlt: 'Druzhe comparé à browser-use',
    title: 'Druzhe vs browser-use',
    lede:
      'browser-use est un framework Python open source pour créer votre propre agent de navigateur IA avec le modèle de votre choix, accompagné d’un cloud hébergé ; Druzhe est un serveur MCP et une extension Chrome prêts à l’emploi pour les agents que vous utilisez déjà. Choisissez browser-use pour écrire un agent en code ou faire tourner des navigateurs à grande échelle ; choisissez Druzhe pour laisser Claude Code, Codex ou Gemini CLI agir dans votre Chrome connecté, chaque requête qui enverrait des données attendant votre approbation.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe et browser-use, fonctionnalité par fonctionnalité',
      colFeature: 'Fonctionnalité',
      rows: [
        {
          feature: 'De quoi il s’agit',
          druzhe: 'Un programme (cœur en Rust) avec un serveur MCP, une CLI, un tableau de bord local et une extension Chrome',
          other: 'Une bibliothèque Python (3.11+), une CLI et un agent cloud hébergé',
        },
        {
          feature: 'Quelle IA le pilote',
          druzhe: 'Le modèle de votre application d’agent ; ou en mode autonome avec des clés Anthropic, compatibles OpenAI, OpenRouter ou Gemini',
          other: 'Sa propre passerelle `bu-4.0` par défaut, ou des modèles compatibles OpenAI (dont Ollama), Anthropic et Google',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp` : onglets, instantanés, actions, flows, enregistrement',
          other: '`browser-use --mcp` expose un seul outil, `browser_exec`',
        },
        {
          feature: 'Votre Chrome connecté',
          druzhe: 'Via l’extension, dans son propre groupe d’onglets ; vos onglets uniquement si vous les lui confiez',
          other: 'Votre Chrome ouvert via le débogage à distance, ou une copie temporaire d’un profil',
        },
        {
          feature: 'Avant un envoi',
          druzhe: 'La requête sortante est retenue ; vous voyez la méthode, le site et les champs, et refuser est le choix par défaut',
          other: 'L’approbation humaine des étapes sensibles figure dans l’offre Enterprise',
        },
        {
          feature: 'Secrets',
          druzhe: 'Espaces réservés `{{profile.key}}` remplis localement, éventuellement liés à des sites',
          other: '`sensitive_data`, avec restriction par domaine en option, masqué dans les sorties',
        },
        {
          feature: 'Limites de sites',
          druzhe: 'Uniquement http(s), et uniquement votre liste d’autorisation si vous en définissez une',
          other: '`allowed_domains` et `prohibited_domains`, décrits comme une protection, pas un bac à sable',
        },
        {
          feature: 'CAPTCHA',
          druzhe: 'Jamais résolus ; ils vous sont confiés',
          other: 'Résolus automatiquement dans les navigateurs cloud ; pas de solveur en local',
        },
        {
          feature: 'Répéter une tâche',
          druzhe: 'Enregistrée comme un flow qui se rejoue sans aucun appel au modèle ; planification, export et import',
          other: 'Non documenté dans le README',
        },
        { feature: 'Cloud', druzhe: 'Aucun ; tout s’exécute sur votre ordinateur', other: 'Browser Use Cloud : navigateurs furtifs, proxys, API d’agent hébergé' },
        { feature: 'Licence', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'En bref',
        blocks: [
          {
            kind: 'p',
            text: 'browser-use est une boîte à outils pour les développeurs qui créent des agents : vous écrivez du Python, choisissez un modèle, et son agent pilote le navigateur en écrivant du code qui s’appuie sur le Chrome DevTools Protocol. Druzhe est un outil fini pour ceux qui ont déjà un agent : installez-le une fois, et Claude Code, Codex ou Gemini CLI peuvent utiliser votre Chrome. Les deux peuvent garder les secrets hors de portée du modèle et limiter les sites visités ; Druzhe ajoute un arrêt au moment où des données s’apprêtent à partir, et rejoue les tâches répétées sans le modèle.',
          },
          {
            kind: 'note',
            text: 'Cette page est rédigée par le projet Druzhe. Nous n’avons pas mesuré browser-use : cette page compare des fonctionnalités, pas des chiffres. Les informations sur browser-use proviennent de son README, cité dans les sources.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Quand choisir plutôt browser-use',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Vous développez un produit en Python** et voulez l’agent de navigateur dans votre propre code.',
              '**Vous avez besoin d’échelle ou de navigateurs distants.** Browser Use Cloud fait tourner des navigateurs avec des proxys et une API hébergée, facturés à l’heure de navigateur.',
              '**Vous voulez que les CAPTCHA soient résolus pour vous.** Ses navigateurs cloud le font ; Druzhe ne les résout jamais.',
              '**Vous voulez un modèle local**, par exemple via Ollama, comme agent lui-même.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'Comment passer à Druzhe',
        blocks: [
          {
            kind: 'p',
            text: 'Si vous utilisez browser-use depuis un agent de code via MCP, remplacez ce serveur par Druzhe :',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Si vous lancez browser-use comme script avec vos propres clés d’API, l’équivalent le plus proche dans Druzhe est le mode autonome : définissez vos fournisseurs dans `config.toml`, puis lancez une tâche et enregistrez-la comme flow.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'browser-use est-il gratuit ?',
        a: 'La bibliothèque est open source sous licence MIT ; vous payez le modèle que vous utilisez. Browser Use Cloud est un service hébergé payant. Druzhe est sous Apache-2.0 et n’a pas de cloud.',
      },
      {
        q: 'Druzhe peut-il fonctionner avec mes propres clés d’API, comme browser-use ?',
        a: 'Oui. Le mode autonome (`druzhe run`) lit les fournisseurs et les niveaux de modèle par étape dans `config.toml` ; les clés s’écrivent sous la forme `env:VAR` et ne sont lues qu’au moment de leur utilisation.',
      },
      {
        q: 'Druzhe résout-il les CAPTCHA ?',
        a: 'Non, par conception. Il met l’onglet au premier plan, vous prévient et reprend de lui-même une fois la vérification résolue.',
      },
      {
        q: 'browser-use peut-il utiliser mon Chrome connecté ?',
        a: 'Oui. Il peut piloter votre Chrome ouvert une fois le débogage à distance activé, ou une copie temporaire d’un profil. Son README précise que le port de débogage local n’a aucune authentification.',
      },
    ],
    sources: [
      { label: 'README de browser-use (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'Documentation de browser-use', url: 'https://docs.browser-use.com' },
      { label: 'Mode autonome de Druzhe', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
