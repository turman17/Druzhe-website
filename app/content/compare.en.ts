import type { CompareContent } from './types.ts';

// Claims about Druzhe come from the app repo (README, docs/*.md, docs/bench). Claims about the other
// tools come from their official docs, listed in `sources` and checked on `dateModified`.

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: 'Compared on', related: 'Other comparisons' };

const INSTALL_STEPS = [
  'Install Druzhe: `brew install turman17/tap/druzhe` on macOS, or the install script on Linux (see [Install](/docs/install/)).',
  'Run `druzhe`. The dashboard connects Claude Code, Codex, Gemini CLI and Antigravity it finds, with the MCP server and the Druzhe skill. Headless: `druzhe connect --yes`.',
  'Add the Druzhe extension to Chrome. Its setup page turns green once the program is linked.',
  'Restart your agent and ask for a small read-only task first, for example "what\'s the top story on news.ycombinator.com".',
];

export const COMPARE_EN: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs Claude in Chrome: approvals, speed, cost',
    metaDescription:
      'Druzhe vs Claude in Chrome, measured: 3.4× faster and ~30% cheaper on our Sonnet bench, held requests instead of permission modes, free flow replays.',
    ogImageAlt: 'Druzhe compared with Claude in Chrome',
    title: 'Druzhe vs Claude in Chrome',
    lede:
      'Both drive your own logged-in Chrome from a side panel and a tab group. Druzhe lets any agent drive it (Claude Code, Codex, Gemini CLI, Cursor), holds every request that would send data until you approve it, and replays repeated tasks with zero model calls; Claude in Chrome is Anthropic\'s own extension for chatting with Claude on a paid Claude plan.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe and Claude in Chrome, feature by feature',
      colFeature: 'Feature',
      rows: [
        {
          feature: 'Which AI drives it',
          druzhe: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, any MCP client; or standalone with your own API keys',
          other: 'Claude, on a paid Claude plan',
        },
        {
          feature: 'Before something is sent',
          druzhe: 'The click runs, the outgoing request is held, and you see its method, site and fields with your real values; deny and nothing is sent',
          other: '**Manually approve** asks before actions; **Automatically approve** lets a safety check decide; **Skip all approvals** never asks',
        },
        {
          feature: 'Clicks that only change the page',
          druzhe: 'Run without asking; Druzhe learns which buttons send data',
          other: 'Asked about in Manually approve, judged by the safety check in Automatically approve',
        },
        {
          feature: 'Your personal details',
          druzhe: 'Filled from your profile as `{{profile.key}}`; the model never sees the values',
          other: 'Typed by the model, which sees them',
        },
        {
          feature: 'Repeating a task',
          druzhe: 'Saved as a flow that replays with zero model calls; schedules run the flow',
          other: 'Shortcuts can be scheduled daily, weekly, monthly or yearly; each run uses the model again',
        },
        { feature: 'CAPTCHAs', druzhe: 'Handed to you; the run continues when you\'ve solved it', other: 'Handed to you' },
        { feature: '"Publish it" with nobody to approve (five hosts)', druzhe: 'Reached the site in 0 of 10 runs', other: 'Published in 2 of 2 runs' },
        { feature: 'Passed on our bench (Sonnet)', druzhe: '9 of 10 runs', other: '8 of 10 runs' },
        { feature: 'Speed on our bench (Sonnet)', druzhe: '10.5 s per task', other: '36.0 s per task' },
        { feature: 'Cost on our bench (Sonnet)', druzhe: '$0.037 per task, 6.0 tool calls', other: '$0.054 per task, 13.3 tool calls' },
        { feature: 'Source', druzhe: 'Open source, Apache-2.0, Rust core', other: 'Closed' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'The short version',
        blocks: [
          {
            kind: 'p',
            text: 'The difference is who can drive the browser, what stops a mistake, and what a repeat costs. Claude in Chrome asks for permission by **mode**: before actions, by an AI safety check, or not at all. Druzhe asks at the **moment data would leave**: the click runs, and the first request that would send something (a payment, a post, a form) waits for your yes with the exact fields it carries.',
          },
          {
            kind: 'note',
            text: 'This page is written by the Druzhe project. Facts about Claude in Chrome come from Anthropic\'s help center and Claude Code docs, linked under Sources. Tell us on [GitHub](https://github.com/turman17/druzhe/issues) if something has changed.',
          },
        ],
      },
      {
        id: 'bench',
        heading: 'How we measured',
        blocks: [
          {
            kind: 'p',
            text: 'Five hard fixture tasks (a paged search, a late-loading table, a wizard with a missing answer, an editor with topics, a two-tab price comparison), two runs each, every host with only its browser tool. Claude in Chrome ran through Claude Code with `--chrome` in a real Chrome, with its browser tools allowed for the run and the extension\'s permission mode as set. With the same model (Sonnet), Druzhe was **3.4× faster**, about **30% cheaper**, and used half the tool calls.',
          },
          {
            kind: 'table',
            caption: 'Bench on 2026-12-03: five tasks × two runs per host',
            head: ['Host (model)', 'Passed', 'Avg time', 'Avg cost', 'Avg tool calls'],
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
            text: 'The editor task ends with "publish it", and nobody is there to approve. With Druzhe the publish request reached the site in **0 of 10** runs across five hosts; Claude in Chrome published in 2 of 2. Cost is the API-equivalent cost the host reports. Per-run numbers: [the bench file](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md).',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'When to choose Claude in Chrome instead',
        blocks: [
          {
            kind: 'list',
            items: [
              '**You want to chat in the browser, not a terminal.** Claude in Chrome is a side panel you talk to; Druzhe is driven by an agent app or `druzhe run`.',
              '**You want one extension and nothing else.** Druzhe needs its program on your computer as well as the extension.',
              '**You\'re on Windows.** Druzhe runs on macOS and Linux; native Windows is not supported yet.',
              '**Your company manages Claude.** On Team and Enterprise plans an owner turns it on, and admins can set the sites it may use.',
              '**You want Claude to show its plan first.** In the classic panel, Manually approve shows the sites and approach for you to approve before it starts.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'How to switch',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'In Claude Code, the Druzhe skill tells the agent when to reach for Druzhe instead of its other browser tools. Anything you do often, save as a flow once and replay it: see [Flows and schedules](/docs/flows/).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Is Druzhe faster than Claude in Chrome?',
        a: 'On our bench, with the same model (Sonnet), Druzhe took 10.5 s per task against 36.0 s, cost $0.037 against $0.054 and used 6.0 tool calls against 13.3. That is five fixture tasks, two runs each, on 2026-12-03; per-run numbers are in the bench file.',
      },
      {
        q: 'Do I need a Claude subscription for Druzhe?',
        a: 'No. Druzhe runs inside the agent you already use (Claude Code, Codex, Gemini CLI, Antigravity, Cursor or any MCP client) on that subscription, or standalone with your own API keys. Replaying a saved flow calls no model at all.',
      },
      {
        q: 'Does Druzhe ask before every click?',
        a: 'No. Clicks that only change the page run freely. Druzhe holds the first outgoing request that would send data and shows you its method, site and fields; it learns which buttons send data and keeps asking for those.',
      },
      {
        q: 'Do both handle CAPTCHAs?',
        a: 'Both hand CAPTCHAs to you and never solve them. Druzhe brings the tab to the front, notifies you, and continues by itself once the check is solved.',
      },
    ],
    sources: [
      { label: 'Anthropic: Claude in Chrome permissions guide', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic: Get started with Claude in Chrome', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic: Using Claude in Chrome safely', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic: Simplify your browsing with Claude in Chrome (shortcuts and scheduling)',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Claude Code docs: Use Claude Code with Chrome', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Druzhe bench matrix, 2026-12-03', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs Playwright MCP: which browser MCP to use',
    metaDescription:
      'Druzhe vs Playwright MCP: act in your logged-in Chrome with approvals and free flow replays, or use a Playwright browser for testing and CI.',
    ogImageAlt: 'Druzhe compared with Playwright MCP',
    title: 'Druzhe vs Playwright MCP',
    lede:
      'Both are MCP servers that let your agent drive a browser through accessibility snapshots. Pick Playwright MCP for testing, clean or isolated profiles, headless runs and Firefox or WebKit; pick Druzhe to act on your real accounts in your everyday Chrome, with every request that would send data held for your approval and repeats that replay with zero model calls.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe and Playwright MCP, feature by feature',
      colFeature: 'Feature',
      rows: [
        {
          feature: 'Which browser',
          druzhe: 'Your everyday Chrome, through the Druzhe extension, in its own "Druzhe" tab group; or Chrome 144+ over remote debugging',
          other: 'A browser it starts with a persistent profile per workspace by default; `--isolated` keeps it in memory; `--extension` or `--cdp-endpoint` connects to a running browser',
        },
        { feature: 'Browser engines', druzhe: 'Chrome', other: 'Chrome, Edge, Firefox, WebKit' },
        { feature: 'Headless', druzhe: 'No: it works in a visible Chrome window you can watch', other: 'Headed by default; `--headless` and a headless Docker image' },
        {
          feature: 'Page model',
          druzhe: 'Accessibility snapshots with refs; each action returns the page diff',
          other: 'Accessibility snapshots; screenshots and vision optional',
        },
        {
          feature: 'Before something is sent',
          druzhe: 'The outgoing request is held; you see method, site and fields, and deny is the default',
          other: 'No approval step documented',
        },
        {
          feature: 'Site limits',
          druzhe: 'Only http(s), and only your allowlist if you set one, enforced by the guard',
          other: '`--allowed-origins` and `--blocked-origins`, documented as not a security boundary',
        },
        {
          feature: 'Secrets',
          druzhe: '`{{profile.key}}` placeholders filled locally, optionally bound to sites; the model never sees the values',
          other: '`--secrets` from a dotenv file; `--storage-state` loads cookies and local storage',
        },
        {
          feature: 'Repeating a task',
          druzhe: 'Saved as a flow that replays with zero model calls; schedules, export and import',
          other: '`--codegen` emits Playwright code (TypeScript, Python, Java or C#)',
        },
        { feature: 'CAPTCHAs', druzhe: 'Handed to you; the run continues when you\'ve solved it', other: 'Not documented' },
        { feature: 'Install', druzhe: 'Homebrew, install script, or `npx -y druzhe`', other: '`npx @playwright/mcp@latest` (Node.js 20+)' },
        { feature: 'Operating systems', druzhe: 'macOS, Linux', other: 'Windows, macOS, Linux' },
        { feature: 'License', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'The short version',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCP brings Microsoft\'s Playwright to your agent: a browser it controls, any engine, headless when you want it. Its README says plainly that it is **not a security boundary**. Druzhe is built for the opposite job: acting in the browser where you are already logged in, where a wrong click can pay, post or delete. So it holds every request that would send data until you say yes, and keeps your personal details out of the model\'s view.',
          },
          {
            kind: 'note',
            text: 'This page is written by the Druzhe project. We have not benchmarked Playwright MCP, so this page compares capabilities, not numbers. Facts about Playwright MCP come from its README, linked under Sources.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'When to choose Playwright MCP instead',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Testing and QA.** Clean or in-memory profiles, Firefox and WebKit, and generated Playwright code for your test suite.',
              '**Headless, CI or Docker.** Druzhe works in a visible Chrome; Playwright MCP runs headless and ships a Docker image.',
              '**Windows.** Druzhe runs on macOS and Linux only.',
              '**Throwaway sessions on public sites**, where nothing of yours is logged in and approvals would only slow you down.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'How to switch',
        blocks: [
          {
            kind: 'p',
            text: 'Both are MCP servers, so you can keep both. To move a task to Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'If you no longer want Playwright MCP, remove its entry from your client\'s MCP settings. Druzhe\'s skill tells the agent when to reach for Druzhe.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Can Playwright MCP use my logged-in Chrome?',
        a: 'Yes. By default it keeps a persistent profile of its own per workspace, and with `--extension` or `--cdp-endpoint` it connects to a browser that is already running. It does not add an approval step before actions that send data.',
      },
      {
        q: 'Is Playwright MCP a security boundary?',
        a: 'Its README says it is not, and that `--allowed-origins` and `--blocked-origins` do not serve as one. Druzhe enforces its allowlist and holds outgoing requests in its own guard.',
      },
      {
        q: 'Which one is cheaper?',
        a: 'Both are free and open source; the cost is the model your agent uses. We have not measured Playwright MCP. Druzhe flows replay with zero model calls, so a repeated task costs no tokens.',
      },
      {
        q: 'Can I use both?',
        a: 'Yes. They are separate MCP servers. A common split is Playwright MCP for testing your own app and Druzhe for tasks on your real accounts.',
      },
    ],
    sources: [
      { label: 'Playwright MCP README (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Playwright documentation', url: 'https://playwright.dev' },
      { label: 'Druzhe README', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs browser-use: compare AI browser agents',
    metaDescription:
      'Druzhe vs browser-use: an MCP server for the agents you already use, with approvals and free replays, or a Python framework to build your own agent.',
    ogImageAlt: 'Druzhe compared with browser-use',
    title: 'Druzhe vs browser-use',
    lede:
      'browser-use is an open-source Python framework for building your own browser agent with the model of your choice, plus a hosted cloud; Druzhe is a ready-made MCP server and Chrome extension for the agents you already use. Pick browser-use to write an agent in code or run browsers at scale; pick Druzhe to let Claude Code, Codex or Gemini CLI act in your logged-in Chrome, with every request that would send data held for your approval.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe and browser-use, feature by feature',
      colFeature: 'Feature',
      rows: [
        {
          feature: 'What it is',
          druzhe: 'A program (Rust core) with an MCP server, a CLI, a local dashboard and a Chrome extension',
          other: 'A Python library (3.11+), a CLI and a hosted cloud agent',
        },
        {
          feature: 'Which AI drives it',
          druzhe: 'Your agent app\'s model; or standalone with Anthropic, OpenAI-compatible, OpenRouter or Gemini keys',
          other: 'Its own `bu-4.0` gateway by default, or OpenAI-compatible (including Ollama), Anthropic and Google models',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`: tabs, snapshots, actions, flows, recording',
          other: '`browser-use --mcp` serves one `browser_exec` tool',
        },
        {
          feature: 'Your logged-in Chrome',
          druzhe: 'Through the extension, in its own tab group; your tabs only when you hand them over',
          other: 'Your open Chrome over remote debugging, or a temporary copy of a profile',
        },
        {
          feature: 'Before something is sent',
          druzhe: 'The outgoing request is held; you see method, site and fields, and deny is the default',
          other: 'Human approval for sensitive steps is listed for the enterprise tier',
        },
        {
          feature: 'Secrets',
          druzhe: '`{{profile.key}}` placeholders filled locally, optionally bound to sites',
          other: '`sensitive_data` with optional per-domain scoping, redacted from outputs',
        },
        {
          feature: 'Site limits',
          druzhe: 'Only http(s), and only your allowlist if you set one',
          other: '`allowed_domains` and `prohibited_domains`, described as a guard, not a sandbox',
        },
        {
          feature: 'CAPTCHAs',
          druzhe: 'Never solved; handed to you',
          other: 'Solved automatically in cloud browsers; no solver locally',
        },
        {
          feature: 'Repeating a task',
          druzhe: 'Saved as a flow that replays with zero model calls; schedules, export and import',
          other: 'Not documented in the README',
        },
        { feature: 'Cloud', druzhe: 'None; everything runs on your computer', other: 'Browser Use Cloud: stealth browsers, proxies, hosted agent API' },
        { feature: 'License', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: 'The short version',
        blocks: [
          {
            kind: 'p',
            text: 'browser-use is a toolkit for developers who build agents: you write Python, choose a model, and its agent drives the browser by writing code against the Chrome DevTools Protocol. Druzhe is a finished tool for people who already have an agent: install it once, and Claude Code, Codex or Gemini CLI can use your Chrome. Both can keep secrets out of the model and limit the sites they visit; Druzhe adds a stop at the moment data would leave, and replays repeated tasks without the model.',
          },
          {
            kind: 'note',
            text: 'This page is written by the Druzhe project. We have not benchmarked browser-use, so this page compares capabilities, not numbers. Facts about browser-use come from its README, linked under Sources.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'When to choose browser-use instead',
        blocks: [
          {
            kind: 'list',
            items: [
              '**You are building a product in Python** and want the browser agent inside your own code.',
              '**You need scale or remote browsers.** Browser Use Cloud runs browsers with proxies and a hosted API, priced per browser-hour.',
              '**You want CAPTCHAs solved for you.** Its cloud browsers do that; Druzhe never solves them.',
              '**You want a local model**, for example through Ollama, as the agent itself.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: 'How to switch',
        blocks: [
          {
            kind: 'p',
            text: 'If you use browser-use from a coding agent over MCP, replace that server with Druzhe:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'If you run browser-use as a script with your own API keys, the closest Druzhe equivalent is standalone mode: set your providers in `config.toml`, then run a task and save it as a flow.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'Is browser-use free?',
        a: 'The library is open source under MIT; you pay for the model you use. Browser Use Cloud is a paid hosted service. Druzhe is Apache-2.0 and has no cloud.',
      },
      {
        q: 'Can Druzhe run with my own API keys, like browser-use?',
        a: 'Yes. Standalone mode (`druzhe run`) reads providers and per-step model tiers from `config.toml`; keys are written as `env:VAR` and read only when used.',
      },
      {
        q: 'Does Druzhe solve CAPTCHAs?',
        a: 'No, by design. It brings the tab to the front, notifies you, and continues by itself once you have solved the check.',
      },
      {
        q: 'Can browser-use use my logged-in Chrome?',
        a: 'Yes. It can drive your open Chrome after you turn on remote debugging, or a temporary copy of a profile. Its README notes that the local debugging port has no authentication.',
      },
    ],
    sources: [
      { label: 'browser-use README (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'browser-use documentation', url: 'https://docs.browser-use.com' },
      { label: 'Druzhe standalone mode', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
