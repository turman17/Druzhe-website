import type { PrivacyPage } from './types.ts';

// The policy in the app repo's docs/privacy.md; keep the meaning identical and dateModified equal to
// its "Last updated" date.
export const PRIVACY_EN: PrivacyPage = {
  metaTitle: 'Privacy policy · Druzhe',
  metaDescription:
    'What the Druzhe Chrome extension handles, where it goes (only the Druzhe program on your computer), and what Druzhe never does with your data.',
  ogImageAlt: 'Druzhe privacy policy',
  title: 'Privacy policy',
  lede: 'Druzhe is a browser agent that runs on your own computer. The Chrome extension is the Chrome side of it: it lets the Druzhe program on the same machine read and act in the tabs you allow.',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: 'What the extension handles',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use** (tabs it opened, tabs you attached, or every tab if you turn on "Any tab"): the accessibility tree, text, screenshots and network requests the agent needs to do your task, through Chrome\'s debugger API.',
            '**Requests held for your approval**: the method, address and readable form fields of a request an action would send, shown to you before it is sent. Values from your profile are masked and password- or token-like fields are hidden.',
            '**Settings**: the "Any tab" switch (`chrome.storage.local`) and which tabs you attached (`chrome.storage.session`, cleared when Chrome closes).',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: 'Where it goes',
      blocks: [
        {
          kind: 'p',
          text: 'All of it goes to one place: the Druzhe program on your computer, over Chrome\'s native messaging (a local pipe, not the network). The extension makes no network requests of its own, has no analytics, and sends nothing to us.',
        },
        { kind: 'p', text: 'What the Druzhe program then does depends on how you run it:' },
        {
          kind: 'list',
          items: [
            '**Inside Claude, Codex, ChatGPT or Gemini (MCP)**: page content the agent reads is sent to that AI provider as part of your conversation, under their terms and your account.',
            '**Standalone with your own API keys**: page content is sent to the model providers you configure.',
            '**Replaying a saved flow**: no AI provider is called.',
          ],
        },
        {
          kind: 'p',
          text: 'Flows, run history, audit logs and your profile values stay on your computer, in Druzhe\'s data directory. Profile values are never shown to the model; Druzhe fills them in locally.',
        },
      ],
    },
    {
      id: 'never',
      heading: 'What it never does',
      blocks: [
        {
          kind: 'list',
          items: [
            'Sell or share your data, or use it for advertising or credit decisions.',
            'Act in tabs you have not allowed.',
            'Submit, publish, pay or delete without asking you first.',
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
          text: 'Questions and requests: open an issue at the project\'s [GitHub repository](https://github.com/turman17/druzhe/issues).',
        },
      ],
    },
  ],
};
