import type { PrivacyPage } from './types.ts';

// Translation of privacy.en.ts; keep the meaning identical and dateModified equal to the English page.
export const PRIVACY_FR: PrivacyPage = {
  metaTitle: 'Politique de confidentialité · Druzhe',
  metaDescription:
    'Ce que l’extension Chrome Druzhe traite, où cela va (uniquement au programme Druzhe sur votre ordinateur) et ce que Druzhe ne fait jamais de vos données.',
  ogImageAlt: 'Politique de confidentialité de Druzhe',
  title: 'Politique de confidentialité',
  lede: 'Druzhe est un agent de navigateur IA qui s’exécute sur votre propre ordinateur. L’extension Chrome en est la partie côté Chrome : elle permet au programme Druzhe, sur la même machine, de lire les onglets que vous autorisez et d’y agir.',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: 'Ce que l’extension traite',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use** (le contenu des onglets que Druzhe peut utiliser : les onglets qu’il a ouverts, ceux que vous avez rattachés, ou tous les onglets si vous activez « Any tab ») : l’arbre d’accessibilité, le texte, les captures d’écran et les requêtes réseau dont l’agent a besoin pour votre tâche, via l’API debugger de Chrome.',
            '**Requests held for your approval** (les requêtes retenues pour votre approbation) : la méthode, l’adresse et les champs de formulaire lisibles d’une requête qu’une action enverrait, affichés avant son envoi. Les valeurs de votre profil sont masquées, et les champs qui ressemblent à des mots de passe ou à des jetons sont cachés.',
            '**Settings** (les réglages) : l’interrupteur « Any tab » (`chrome.storage.local`) et les onglets que vous avez rattachés (`chrome.storage.session`, effacé à la fermeture de Chrome).',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: 'Où cela va',
      blocks: [
        {
          kind: 'p',
          text: 'Tout va au même endroit : le programme Druzhe sur votre ordinateur, via le native messaging de Chrome (un canal local, pas le réseau). L’extension n’effectue aucune requête réseau de son propre chef, ne contient aucun outil d’analyse et ne nous envoie rien.',
        },
        { kind: 'p', text: 'Ce que le programme Druzhe en fait ensuite dépend de la façon dont vous l’utilisez :' },
        {
          kind: 'list',
          items: [
            '**Dans Claude, Codex, ChatGPT ou Gemini (MCP)** : le contenu des pages lu par l’agent est envoyé à ce fournisseur d’IA dans le cadre de votre conversation, selon ses conditions et avec votre compte.',
            '**En mode autonome avec vos propres clés d’API** : le contenu des pages est envoyé aux fournisseurs de modèles que vous configurez.',
            '**En rejouant un flow enregistré** : aucun fournisseur d’IA n’est appelé.',
          ],
        },
        {
          kind: 'p',
          text: 'Les flows, l’historique des exécutions, les journaux d’audit et les valeurs de votre profil restent sur votre ordinateur, dans le répertoire de données de Druzhe. Les valeurs du profil ne sont jamais montrées au modèle ; Druzhe les remplit localement.',
        },
      ],
    },
    {
      id: 'never',
      heading: 'Ce qu’il ne fait jamais',
      blocks: [
        {
          kind: 'list',
          items: [
            'Vendre ou partager vos données, ni les utiliser à des fins publicitaires ou pour des décisions de crédit.',
            'Agir dans des onglets que vous n’avez pas autorisés.',
            'Soumettre, publier, payer ou supprimer sans vous demander d’abord.',
          ],
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact',
      blocks: [
        {
          kind: 'p',
          text: 'Questions et demandes : ouvrez une issue sur le [dépôt GitHub](https://github.com/turman17/druzhe/issues) du projet.',
        },
      ],
    },
  ],
};
