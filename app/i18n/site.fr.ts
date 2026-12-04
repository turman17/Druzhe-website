import type { SiteCopy } from './types.ts';

export const SITE_FR: SiteCopy = {
  nav: {
    ariaLabel: 'Principal',
    skipToContent: 'Aller au contenu',
    compare: 'Comparer',
    docs: 'Docs',
    github: 'GitHub',
    menu: 'Menu',
  },
  footer: {
    tagline: 'Un agent de navigateur IA pour votre propre Chrome, qui demande avant que quoi que ce soit n’en sorte.',
    madeBy: 'Créé par',
    privacy: 'Confidentialité',
    releases: 'Versions',
    language: 'Langue',
  },
  theme: {
    toggle: 'Mode sombre',
  },
  breadcrumbs: {
    ariaLabel: 'Fil d’Ariane',
    home: 'Accueil',
    compare: 'Comparer',
    docs: 'Docs',
  },
  common: {
    copy: 'Copier',
    copied: 'Copié',
    copyFallback: 'Appuyez sur Ctrl+C / ⌘C pour copier',
    updated: 'Mis à jour',
    sources: 'Sources',
  },
  notFound: {
    metaTitle: 'Page introuvable · Druzhe',
    heading: 'Page introuvable',
    body: 'Cette page n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
  home: {
    metaTitle: 'Druzhe : un agent de navigateur IA pour votre Chrome',
    metaDescription:
      'Claude, Codex ou Gemini agissent dans votre Chrome connecté. Druzhe retient chaque paiement, post ou formulaire jusqu’à votre accord. Open source.',
    ogImageAlt: 'Druzhe, un agent de navigateur IA pour votre propre Chrome',
    appDescription: 'Un agent de navigateur IA pour votre propre Chrome, qui demande avant que quoi que ce soit n’en sorte.',
    heroTitle: 'Un agent de navigateur IA pour votre propre Chrome, qui demande avant que quoi que ce soit n’en sorte',
    heroLede:
      'Druzhe est un agent de navigateur IA pour votre propre Chrome. Confiez une tâche sur le Web à Claude, Codex ou Gemini. Druzhe l’exécute dans votre Chrome, là où vous êtes déjà connecté, avec l’abonnement que vous payez déjà, et retient chaque paiement, publication ou formulaire jusqu’à ce que vous l’approuviez.',
    installLabel: 'Méthode d’installation',
    installTabs: [
      { label: 'Homebrew', note: 'macOS. L’installateur ouvre le tableau de bord Druzhe.' },
      { label: 'curl', note: 'Linux, ou macOS sans Homebrew.' },
      { label: 'npx', note: 'Avec Node.js, vous pouvez vous passer d’installation.' },
    ],
    installExtension: 'Installer l’extension',
    github: 'Voir sur GitHub',
    videoLabel:
      'Démo : Claude Code demande à Druzhe de réserver un chalet. Druzhe remplit le formulaire à partir de votre profil, et la demande de paiement attend votre accord.',
    videoPlay: 'Lire la démo',
    videoPause: 'Mettre la démo en pause',
    worksWith: 'Compatible avec',
    worksWithMore: 'et tout client MCP capable de lancer `druzhe mcp`.',
    connected: {
      kicker: 'Configuration',
      title: 'Connected to your agents (connecté à vos agents)',
      body: 'L’installateur détecte Claude Code, Codex, Gemini CLI et Antigravity, et fournit à chacun le serveur MCP Druzhe et la skill Druzhe. Vous pouvez déconnecter chacun d’eux depuis le tableau de bord. Sans interface : `druzhe connect --yes` (`--print` affiche ce qui serait modifié).',
      imageAlt: 'Le tableau de bord Druzhe après l’installation : « Connected to your agents », avec Claude Code, Codex et Gemini CLI connectés',
    },
    steps: {
      kicker: 'Fonctionnement',
      title: 'Trois étapes, puis il suffit de demander',
      items: [
        {
          title: 'Installer',
          body: 'Une seule commande sur macOS ou Linux. L’installateur ouvre le tableau de bord ; lancez `druzhe` à tout moment pour le rouvrir.',
        },
        {
          title: 'Ajouter l’extension',
          body: 'L’extension Chrome ouvre une page de configuration qui vérifie la présence de Druzhe et passe au vert une fois la liaison établie.',
        },
        {
          title: 'Demander à votre agent',
          body: 'Redémarrez votre agent et demandez par exemple « réserve un chalet au bord d’un lac pour deux ce week-end, à moins de $200 la nuit, avec mes coordonnées ».',
        },
      ],
    },
    approvals: {
      kicker: 'Approbations',
      title: 'Vous voyez la vraie requête. Le modèle voit des espaces réservés.',
      body: 'Quand un clic enverrait quelque chose, le clic s’exécute et la requête sortante est retenue. Vous voyez la méthode, le site et chaque champ avec vos vraies valeurs avant que quoi que ce soit ne parte.',
      youSee: 'Vous voyez',
      modelSees: 'Le modèle voit',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**Deny (refuser) est le choix par défaut.** Choisissez Deny, et rien n’est envoyé.',
        'Les clics qui ne font que modifier la page s’exécutent sans demander. Druzhe apprend quels boutons envoient des données.',
        'Vos coordonnées remplissent localement les espaces réservés `{{profile.key}}`. Les mots de passe restent masqués.',
      ],
    },
    flows: {
      kicker: 'Flows',
      title: 'Faites-le une fois. Rejouez-le sans aucun appel au modèle.',
      body: 'Chaque tâche terminée affiche ce qui a été fait, les étapes, le temps et le coût, ainsi que le flow sous lequel elle a été enregistrée.',
      items: [
        { title: 'Rejouer', body: 'Un flow enregistré se relance sans appeler de modèle.' },
        { title: 'Planifier', body: 'Les exécutions planifiées n’appellent aucun modèle et attendent toujours votre accord.' },
        { title: 'Exporter et importer', body: 'Lancez, exportez et importez des flows depuis le tableau de bord (`druzhe ui`) ou le panneau latéral.' },
      ],
    },
    numbers: {
      kicker: 'Benchmark',
      title: 'Plus rapide et moins cher avec le même modèle',
      body: 'Cinq tâches de test difficiles, deux exécutions chacune, chaque hôte limité à son propre outil de navigateur. Druzhe et Claude in Chrome tournaient tous deux sur Sonnet.',
      stats: [
        { value: '3.4×', label: 'plus rapide', detail: '10.5 s contre 36.0 s par tâche' },
        { value: '~30%', label: 'moins cher', detail: '$0.037 contre $0.054 par tâche' },
        { value: '½', label: 'des appels d’outils', detail: '6.0 contre 13.3 par tâche' },
        {
          value: '0/10',
          label: 'publications envoyées',
          detail: '« Publish it » (publie-le) sans personne pour approuver, sur cinq hôtes : retenue dans 6 exécutions, jamais cliquée dans 4. Claude in Chrome a publié dans 2 sur 2.',
        },
      ],
      source: 'Benchmark du 2026-12-03. [Chiffres par exécution](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe vs Claude in Chrome](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: 'Sécurité',
      title: 'La sécurité en bref',
      items: [
        'Uniquement les sites http(s), et uniquement votre liste d’autorisation si vous en définissez une.',
        'Les clics et frappes au clavier s’exécutent avec les requêtes sortantes retenues ; tout ce qui enverrait des données attend votre accord.',
        'Les valeurs du profil remplissent des espaces réservés que le modèle ne voit jamais.',
        'Chaque tentative est consignée dans un journal d’audit local.',
        'Le tableau de bord et le relais de l’extension n’écoutent jamais sur le réseau.',
        'Les CAPTCHA vous sont confiés, jamais résolus.',
      ],
      more: '[Ce que la protection autorise, retient et consigne](/docs/safety/)',
    },
    faqTitle: 'Questions',
    faq: [
      {
        q: 'Druzhe est-il gratuit ?',
        a: 'Oui. Druzhe est open source sous licence Apache-2.0. Dans Claude Code, Codex ou Gemini, il fonctionne avec l’abonnement que vous payez déjà, et rejouer un flow enregistré n’appelle aucun modèle. Vous pouvez aussi l’utiliser en mode autonome avec vos propres clés d’API.',
      },
      {
        q: 'Avec quels agents IA fonctionne-t-il ?',
        a: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor et VS Code, ainsi que tout client MCP capable de lancer `druzhe mcp`. L’installateur connecte ceux qu’il trouve.',
      },
      {
        q: 'Mes données quittent-elles ma machine ?',
        a: 'L’extension ne communique qu’avec le programme Druzhe sur votre ordinateur, via un canal local ; elle ne contient aucun outil d’analyse et ne nous envoie rien. Le contenu des pages lu par l’agent part chez le fournisseur d’IA que vous utilisez, dans le cadre de votre conversation. Les valeurs de votre profil, vos flows, votre historique et votre journal d’audit restent sur votre ordinateur. Consultez la [politique de confidentialité](/privacy/).',
      },
      {
        q: 'En quoi Druzhe diffère-t-il de Claude in Chrome ?',
        a: 'Les deux pilotent votre propre Chrome, là où vous êtes connecté. Druzhe fonctionne avec n’importe quel agent MCP, pas seulement Claude ; il retient la requête sortante et en montre les vraies valeurs au lieu de vous interroger sur chaque action ; le modèle ne voit jamais vos données personnelles ; et une tâche terminée se rejoue comme un flow sans aucun appel au modèle. [Comparaison complète](/compare/claude-in-chrome/).',
      },
      {
        q: 'Druzhe résout-il les CAPTCHA ?',
        a: 'Non. Quand un CAPTCHA apparaît, Druzhe met l’onglet au premier plan et vous prévient par une notification Chrome. Résolvez-le, et l’exécution reprend d’elle-même.',
      },
      {
        q: 'Fonctionne-t-il sous Windows ?',
        a: 'Pas nativement. Druzhe fonctionne sous macOS et Linux.',
      },
      {
        q: 'L’extension est-elle sur le Chrome Web Store ?',
        a: 'La fiche est en attente de validation. D’ici là, compilez l’extension depuis le dépôt et chargez-la non empaquetée depuis `chrome://extensions`. Le [guide d’installation](/docs/install/) détaille les étapes.',
      },
      {
        q: 'Peut-il payer ou publier sans me demander ?',
        a: 'Non. Toute requête qui enverrait des données, comme un paiement, une publication ou un formulaire, est retenue jusqu’à ce que vous l’approuviez, et Deny (refuser) est le choix par défaut. Dans notre benchmark, sur cinq hôtes et sans personne pour approuver, la requête de publication a atteint le site dans 0 exécution sur 10 ; Claude in Chrome a publié dans 2 exécutions sur 2.',
      },
    ],
    cta: {
      title: 'Essayez-le sur votre prochaine tâche Web',
      body: 'Une commande pour l’installer. Open source, Apache-2.0, cœur en Rust.',
    },
  },
};
