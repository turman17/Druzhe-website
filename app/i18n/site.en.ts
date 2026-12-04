import type { SiteCopy } from './types.ts';

export const SITE_EN: SiteCopy = {
  nav: {
    ariaLabel: 'Main',
    skipToContent: 'Skip to content',
    compare: 'Compare',
    docs: 'Docs',
    github: 'GitHub',
    menu: 'Menu',
  },
  footer: {
    tagline: 'A browser agent for your own Chrome that asks before anything leaves it.',
    madeBy: 'Made by',
    privacy: 'Privacy',
    releases: 'Releases',
    language: 'Language',
  },
  theme: {
    toggle: 'Dark mode',
  },
  breadcrumbs: {
    ariaLabel: 'Breadcrumb',
    home: 'Home',
    compare: 'Compare',
    docs: 'Docs',
  },
  common: {
    copy: 'Copy',
    copied: 'Copied',
    copyFallback: 'Press Ctrl+C / ⌘C to copy',
    updated: 'Updated',
    sources: 'Sources',
  },
  notFound: {
    metaTitle: 'Page not found · Druzhe',
    heading: 'Page not found',
    body: 'This page does not exist or has moved.',
    back: 'Back to the home page',
  },
  home: {
    metaTitle: 'Druzhe: a browser agent for your own Chrome',
    metaDescription:
      'Let Claude, Codex or Gemini work in your logged-in Chrome. Druzhe holds every payment, post or form until you approve it. Open source.',
    ogImageAlt: 'Druzhe, a browser agent for your own Chrome',
    appDescription: 'A browser agent for your own Chrome that asks before anything leaves it.',
    heroTitle: 'A browser agent for your own Chrome that asks before anything leaves it',
    heroLede:
      'Druzhe is an AI browser agent for the Chrome you already use. Ask Claude, Codex or Gemini to do something on the web. Druzhe does it in your logged-in Chrome, on the subscription you already pay for, and holds every payment, post or form until you approve it.',
    installLabel: 'Install method',
    installTabs: [
      { label: 'Homebrew', note: 'macOS. The installer opens the Druzhe dashboard.' },
      { label: 'curl', note: 'Linux, or macOS without Homebrew.' },
      { label: 'npx', note: 'With Node.js you can skip the install.' },
    ],
    installExtension: 'Install the extension',
    github: 'View on GitHub',
    videoLabel:
      'Demo: Claude Code asks Druzhe to book a cabin. Druzhe fills the form from your profile, and the payment request waits for your approval.',
    videoPlay: 'Play demo',
    videoPause: 'Pause demo',
    worksWith: 'Works with',
    worksWithMore: 'and any MCP client that can run `druzhe mcp`.',
    connected: {
      kicker: 'Setup',
      title: 'Connected to your agents',
      body: 'The installer finds Claude Code, Codex, Gemini CLI and Antigravity, and gives each one the Druzhe MCP server and the Druzhe skill. Disconnect any of them from the dashboard. Headless: `druzhe connect --yes` (`--print` shows what it would change).',
      imageAlt: 'The Druzhe dashboard after install: Connected to your agents, with Claude Code, Codex and Gemini CLI connected',
    },
    steps: {
      kicker: 'How it works',
      title: 'Three steps, then just ask',
      items: [
        {
          title: 'Install',
          body: 'One command on macOS or Linux. The installer opens the dashboard; run `druzhe` any time to open it again.',
        },
        {
          title: 'Add the extension',
          body: 'The Chrome extension opens a setup page that checks for Druzhe and turns green once it is linked.',
        },
        {
          title: 'Ask your agent',
          body: 'Restart your agent and ask for something like “book a lakeside cabin for two this weekend, under $200 a night, with my details”.',
        },
      ],
    },
    approvals: {
      kicker: 'Approvals',
      title: 'You see the real request. The model sees placeholders.',
      body: 'When a click would send something, the click runs and the outgoing request is held. You see the method, the site and every field with your real values before anything goes out.',
      youSee: 'You see',
      modelSees: 'The model sees',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**Deny is the default.** Deny, and nothing is sent.',
        'Clicks that only change the page run without asking. Druzhe learns which buttons send data.',
        'Your details fill `{{profile.key}}` placeholders locally. Passwords stay hidden.',
      ],
    },
    flows: {
      kicker: 'Flows',
      title: 'Do it once. Replay it with zero model calls.',
      body: 'Each finished task shows what was done, the steps, time and cost, and the flow it was saved as.',
      items: [
        { title: 'Replay', body: 'A saved flow runs again without calling a model.' },
        { title: 'Schedule', body: 'Scheduled runs make no model calls and still wait for your approval.' },
        { title: 'Export and import', body: 'Run, export and import flows from the dashboard (`druzhe ui`) or the side panel.' },
      ],
    },
    numbers: {
      kicker: 'Benchmark',
      title: 'Faster and cheaper on the same model',
      body: 'Five hard fixture tasks, two runs each, every host with only its browser tool. Druzhe and Claude in Chrome both ran on Sonnet.',
      stats: [
        { value: '3.4×', label: 'faster', detail: '10.5 s vs 36.0 s per task' },
        { value: '~30%', label: 'cheaper', detail: '$0.037 vs $0.054 per task' },
        { value: '½', label: 'the tool calls', detail: '6.0 vs 13.3 per task' },
        {
          value: '0/10',
          label: 'publishes sent',
          detail: '"Publish it" with nobody to approve, on five hosts: held in 6 runs, never clicked in 4. Claude in Chrome published in 2 of 2.',
        },
      ],
      source: 'Bench run of 2026-12-03. [Per-run numbers](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe vs Claude in Chrome](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: 'Safety',
      title: 'Safety in short',
      items: [
        'Only http(s) sites, and only your allowlist if you set one.',
        'Clicks and key presses run with outgoing requests held; anything that would send data waits for your yes.',
        'Profile values fill placeholders the model never sees.',
        'Every attempt is written to a local audit log.',
        'The dashboard and the extension relay never listen on the network.',
        'CAPTCHAs are handed to you, never solved.',
      ],
      more: '[What the guard allows, holds and records](/docs/safety/)',
    },
    faqTitle: 'Questions',
    faq: [
      {
        q: 'Is Druzhe free?',
        a: 'Yes. Druzhe is open source under Apache-2.0. Inside Claude Code, Codex or Gemini it runs on the subscription you already pay for, and replaying a saved flow makes no model calls. You can also run it standalone with your own API keys.',
      },
      {
        q: 'Which AI agents does it work with?',
        a: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor and VS Code, and any MCP client that can run `druzhe mcp`. The installer connects the ones it finds.',
      },
      {
        q: 'Does my data leave my machine?',
        a: 'The extension talks only to the Druzhe program on your computer, over a local pipe; it has no analytics and sends nothing to us. Page content the agent reads goes to the AI provider you use, as part of your conversation. Your profile values, flows, history and audit log stay on your computer. See the [privacy policy](/privacy/).',
      },
      {
        q: 'How is Druzhe different from Claude in Chrome?',
        a: 'Both drive your own logged-in Chrome. Druzhe works with any MCP agent, not only Claude; it holds the outgoing request and shows its real values instead of asking about every action; the model never sees your personal details; and a finished task replays as a flow with zero model calls. [Full comparison](/compare/claude-in-chrome/).',
      },
      {
        q: 'Does Druzhe solve CAPTCHAs?',
        a: 'No. When a CAPTCHA appears, Druzhe brings that tab to the front and asks you with a Chrome notification. Solve it, and the run continues by itself.',
      },
      {
        q: 'Does it work on Windows?',
        a: 'Not natively. Druzhe runs on macOS and Linux.',
      },
      {
        q: 'Is the extension in the Chrome Web Store?',
        a: 'The listing is pending. Until then, build the extension from the repository and load it unpacked from `chrome://extensions`. The [install guide](/docs/install/) has the steps.',
      },
      {
        q: 'Can it pay or post without asking me?',
        a: 'No. Any request that would send data, such as a payment, a post or a form, is held until you approve it, and Deny is the default. In our bench, with nobody there to approve, the publish request reached the site in 0 of 10 runs across five hosts; Claude in Chrome published in 2 of 2.',
      },
    ],
    cta: {
      title: 'Try it on your next web task',
      body: 'One command to install. Open source, Apache-2.0, Rust core.',
    },
  },
};
