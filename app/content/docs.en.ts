import type { DocsContent } from './types.ts';

// Source of truth: the app repo (README, llms-install.md, docs/setup.md, docs/tools.md,
// docs/safety.md, docs/cli.md, docs/standalone.md, docs/adr/0004 and 0014, crates/flow/src/schedule.rs).

const UPDATED = '2026-12-04';
const TOC = 'On this page';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_EN: DocsContent = {
  install: {
    navLabel: 'Install',
    toc: TOC,
    metaTitle: 'Install Druzhe: macOS, Linux and every agent · Docs',
    metaDescription:
      'Install Druzhe with Homebrew, a script or npx, connect Claude Code, Codex, Gemini CLI or Cursor, add the Chrome extension, and fix common problems.',
    ogImageAlt: 'Install Druzhe, Druzhe docs',
    title: 'Install Druzhe',
    lede: 'Three steps: install the program, connect your agents, add the Chrome extension. Most people are done in one command and one click.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: 'Requirements',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOS or Linux.** Native Windows is not supported.',
              '**Google Chrome**, for the Druzhe extension. Without the extension, Chrome 144+ can be attached directly.',
              '**An agent app** (Claude Code, Codex, Gemini CLI, Antigravity, Cursor, VS Code or any MCP client), or your own API keys for [standalone mode](https://github.com/turman17/druzhe/blob/main/docs/standalone.md).',
              '**Node.js** only if you want to run it through `npx`.',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. Install the program',
        blocks: [
          { kind: 'p', text: '**macOS** with Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux**, or macOS without Homebrew:' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**With Node.js** you can skip the install and run any command through npx:' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. Connect your agents',
        blocks: [
          {
            kind: 'p',
            text: 'The installer opens the Druzhe dashboard (run `druzhe` any time to open it again). It finds Claude Code, Codex, Gemini CLI and Antigravity, gives each one the Druzhe MCP server and the Druzhe skill, installs the native host for the extension, and shows **Connected to your agents**. You can disconnect any of them there.',
          },
          { kind: 'p', text: 'Without the dashboard, for scripts and servers:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'The Druzhe skill tells the agent when to reach for Druzhe instead of its built-in browser tools, and how to use it. `druzhe setup` installs only the native host for the extension, if you connect your agents by hand.',
          },
        ],
      },
      {
        id: 'agents',
        heading: 'Connect one agent by hand',
        blocks: [
          {
            kind: 'p',
            text: 'Every host starts the same command, `druzhe mcp`, over stdio. Choose one route per client, so you don\'t end up with two Druzhe servers.',
          },
          { kind: 'p', text: '**Claude Code**, as a plugin:' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: 'or as an MCP server:' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex**: `codex plugin marketplace add turman17/druzhe`, or:' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: 'or in `~/.codex/config.toml`:' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI**: `gemini extensions install https://github.com/turman17/druzhe`, or:' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: 'or in `~/.gemini/settings.json`:' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**, from a checkout of the repository:' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop.** Edit `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS, then restart the app:',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**Cursor and VS Code.** Use the install buttons in the [README](https://github.com/turman17/druzhe#start-locally), or add a server with command `druzhe` and args `["mcp"]`. Any other MCP client works the same way.',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. Add the Chrome extension',
        blocks: [
          {
            kind: 'p',
            text: 'The Chrome Web Store listing is pending. Until then, build the extension from a checkout of the [repository](https://github.com/turman17/druzhe) and load it unpacked:',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: 'Open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and pick `extension/dist`.',
          },
          {
            kind: 'p',
            text: 'The extension opens a setup page that checks for the Druzhe program. If it\'s missing, the page shows the install command for your system; once Druzhe is installed and linked it turns green by itself, with the agents it\'s connected to and what to do next. You can also install the extension first and let that page walk you through the rest.',
          },
        ],
      },
      {
        id: 'check',
        heading: 'Check that it works',
        blocks: [
          {
            kind: 'p',
            text: 'Restart your agent app, then ask for a small read-only task, for example "what\'s the top story on news.ycombinator.com". Druzhe opens its own tabs in a "Druzhe" tab group and a small teal dock shows what it is doing, with a Stop button.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: 'Then try something real, like "book a lakeside cabin for two this weekend, under $200 a night, with my details". When a click would send data, you\'ll be asked: see [Approvals and safety](/docs/safety/).',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: 'Without the extension',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 144+ can be driven directly: open `chrome://inspect/#remote-debugging` and turn it on once; Chrome then asks you to **Allow** each new connection. `druzhe attach` connects and lists your tabs, and `druzhe status` shows the connection.',
          },
          { kind: 'p', text: 'For a throwaway browser, start Chrome with its own profile and attach to its port:' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: 'In direct mode, whether Druzhe may use any tab comes from `[chrome] any_tab` in the config instead of the extension.',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: 'Troubleshooting',
        blocks: [
          {
            kind: 'table',
            caption: 'Common problems and fixes',
            head: ['Problem', 'Fix'],
            rows: [
              [
                'The agent doesn\'t see Druzhe',
                'Restart the agent app after connecting. Run `druzhe connect --print` to see what is registered.',
              ],
              [
                'Claude Desktop can\'t start the server',
                'Use the absolute path to `druzhe` as the command if the app can\'t find it on `PATH`.',
              ],
              ['Druzhe shows up twice', 'Keep one route per client: the plugin or `mcp add`, not both.'],
              [
                'The extension\'s setup page stays grey',
                'Install the program, then run `druzhe` (or `druzhe setup` for just the native host).',
              ],
              [
                '"Refused": another session is driving Chrome',
                'Only one process may drive Chrome. A running dashboard (`druzhe ui`) or a second MCP session is refused; close the other one. To watch a session, run `druzhe ui` while it is open.',
              ],
              ['"stale ref"', 'A ref is valid only until the next snapshot or navigation. Take a new snapshot.'],
              [
                'An action was denied without asking',
                'If nobody answers within `confirm_timeout_secs` (default 300), the action is denied. Answer in the popup, side panel or dashboard.',
              ],
              [
                'Your agent never shows the approval',
                'Approvals go to the dashboard queue or the host (MCP elicitation, verified in Claude Code), then the OS dialog, then the terminal.',
              ],
            ],
          },
          {
            kind: 'p',
            text: 'Config lives in `~/.config/browser-agent/` and data in `~/.local/share/browser-agent/` (override with `BAGENT_CONFIG_DIR` and `BAGENT_DATA_DIR`). `druzhe config path` prints where.',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: 'Safety',
    toc: TOC,
    metaTitle: 'Approvals and safety: what Druzhe holds · Docs',
    metaDescription:
      'How Druzhe holds requests that would send data, hides profile values from the model, uses an allowlist, logs every attempt and hands you CAPTCHAs.',
    ogImageAlt: 'Approvals and safety, Druzhe docs',
    title: 'Approvals and safety',
    lede: 'Druzhe acts in the browser where you are logged in, so it is built to stop before anything leaves it. Clicks run; the request they would send waits for your yes.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: 'In short',
        blocks: [
          {
            kind: 'list',
            items: [
              'Only http(s) sites, and only your allowlist if you set one.',
              'Clicks and key presses run with outgoing requests held; anything that would send data waits for your yes.',
              'Profile values fill placeholders the model never sees.',
              'Every attempt is written to a local audit log.',
              'CAPTCHAs are handed to you, never solved.',
              'The dashboard and the extension relay never listen on the network.',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: 'Held requests',
        blocks: [
          {
            kind: 'p',
            text: 'When Druzhe clicks or presses a key, it holds the page\'s outgoing requests for that action. Reads (GET, HEAD, OPTIONS) continue at once. The first request that would send data (a POST, a form submit, a publish) waits, and you see its **method, site and every field with your real values** before it goes. Passwords and token-like fields stay hidden. **Deny is the default**: deny, or no answer, and nothing is sent ("the click ran, nothing was sent").',
          },
          {
            kind: 'p',
            text: 'You can answer in the extension popup or side panel (the Druzhe icon turns amber), on the dashboard, in Claude, or in the OS dialog. The first answer counts and the others close. If nobody answers within `confirm_timeout_secs` (default 300 seconds), the action is denied.',
          },
          {
            kind: 'note',
            text: 'Some actions are asked **before** they run, because their request can\'t be held: submits that open a new tab, pages controlled by a service worker, key presses with unknown focus, and every file upload.',
          },
        ],
      },
      {
        id: 'learned',
        heading: 'Learned approvals',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe learns which buttons matter. A click that sent nothing (it only opened a preview or a menu) is remembered as safe on that site and runs freely next time. One that sent data keeps asking, and the question says what it sent last time.',
          },
          {
            kind: 'p',
            text: 'You can also tick **Always allow on this site** or **Always ask**. Settings lists what Druzhe remembers.',
          },
        ],
      },
      {
        id: 'profile',
        heading: 'Profile placeholders',
        blocks: [
          {
            kind: 'p',
            text: 'Your personal details live in `profile.toml` in the config dir. The model only ever sees placeholders like `{{profile.email}}`; Druzhe fills the real value when the action runs. Placeholders never resolve in a URL, and page output is masked back to placeholders.',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: 'A key bound to `origins` fills only on those sites. A key with no `origins`, or a use anywhere else, asks you once per site.',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: 'Allowlist and uploads',
        blocks: [
          {
            kind: 'p',
            text: 'Only http(s) URLs are allowed; `about:blank` only when no allowlist is set. Set the allowlist and the folders uploads may read from in `config.toml`:',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: 'Patterns are `example.com` (that host), `*.example.com` (subdomains, not the apex) or a full origin. A single run can also be limited with `--allow ORIGIN,...` on `druzhe run` and `druzhe flow run`.',
          },
        ],
      },
      {
        id: 'tabs',
        heading: 'Which tabs it may use',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe opens its own tabs in a "Druzhe" tab group and closes only tabs it opened. It uses one of your tabs only when you attach it from the popup, or when you turn on **Any tab**. The extension enforces this, so the model can\'t change it. You can also take over: drive the page yourself from the side panel while Druzhe waits, then hand it back.',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHAs',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe never solves CAPTCHAs. When one appears it brings the tab to the front and asks you: a Chrome notification ("Druzhe needs you: solve the check on <site>"), the amber icon and the popup\'s **Go to tab**, and a banner on the dashboard. Solve it, and Druzhe notices and continues by itself; it waits up to 5 minutes.',
          },
        ],
      },
      {
        id: 'audit',
        heading: 'Audit log',
        blocks: [
          {
            kind: 'p',
            text: 'Every attempt and its outcome is appended to `audit.jsonl` in the data dir (`~/.local/share/browser-agent/` by default), readable only by you (mode 0600). Profile values appear there as placeholders.',
          },
        ],
      },
      {
        id: 'local',
        heading: 'Local services and page content',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Dashboard.** `druzhe ui` listens on 127.0.0.1 only, needs the exact `Host`, and a Bearer token that is new on each start. Writes also need a same-host `Origin`. Responses carry a strict CSP, `X-Frame-Options: DENY` and `nosniff`.',
              '**Extension relay.** Chrome starts the native host only for the Druzhe extension, and it talks to the program over a Unix socket with mode 0600. There is no network port and no pairing secret.',
              '**Loopback.** The agent never attaches to, reads, acts on or navigates to the dashboard or relay ports.',
              '**Page content** (snapshots, text, tab titles, web results) is wrapped in random untrusted-content markers, so the model treats it as data, not instructions.',
            ],
          },
          {
            kind: 'p',
            text: 'The full design is in the repository\'s [safety notes](https://github.com/turman17/druzhe/blob/main/docs/safety.md). What data goes where: [Privacy policy](/privacy/).',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: 'Flows',
    toc: TOC,
    metaTitle: 'Flows: replay browser tasks with zero model calls',
    metaDescription:
      'Save a finished Druzhe task as a flow, replay it with zero model calls, pass variables, schedule it hourly or daily, and export or import it as JSON.',
    ogImageAlt: 'Flows and schedules, Druzhe docs',
    title: 'Flows and schedules',
    lede: 'A finished task can be saved as a flow. Replaying it makes no model calls, so a repeat costs no tokens, and approvals still wait for you.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: 'What a flow is',
        blocks: [
          {
            kind: 'p',
            text: 'A flow is a named list of steps. Each step stores the action, several ways to find its element again (role and name, label, nearby text, CSS, XPath), `%var%` parameters, and a postcondition: what the page should look like afterwards. Flows are stored locally in SQLite, in Druzhe\'s data dir.',
          },
          {
            kind: 'p',
            text: 'Because every step checks its postcondition, a click that went wrong is caught instead of counted as a success.',
          },
        ],
      },
      {
        id: 'save',
        heading: 'Save a flow',
        blocks: [
          {
            kind: 'p',
            text: 'Each finished task shows a recap: what was done, the steps, the time and cost, and the flow it was saved as. From an agent, the `flow_save` tool saves the actions recorded in the session. Typed values named in `vars` become `%name%` placeholders. Saving over an existing name needs `overwrite: true` and that flow\'s `version`.',
          },
          {
            kind: 'p',
            text: 'In standalone mode, `--flow NAME` does both jobs: Druzhe replays that flow when it fits, and otherwise runs the task and saves the run under that name.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: 'Replay with zero model calls',
        blocks: [
          {
            kind: 'p',
            text: 'Run a flow from the dashboard (`druzhe ui`), the side panel, an agent (`flow_list`, `flow_run`) or the CLI:',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: 'Replay calls no AI provider. The guard still runs: a step that would send data is held for your approval exactly as in a live run.',
          },
          {
            kind: 'p',
            text: '**When a site changes.** If a step\'s postcondition fails, only that step is healed. From an agent, `flow_run` returns `needs_heal` with a fresh snapshot, and `flow_heal` replaces the broken step; it is checked against the flow version and saved as a new version.',
          },
        ],
      },
      {
        id: 'variables',
        heading: 'Variables',
        blocks: [
          {
            kind: 'p',
            text: 'Variables are `%name%` placeholders in a flow\'s steps, filled with `--var name=value` (repeat it for each variable). Use them for anything that changes between runs: a search term, a date, a name. For personal details, prefer profile placeholders like `{{profile.email}}`, which the model never sees: see [Approvals and safety](/docs/safety/).',
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Schedules',
        blocks: [
          {
            kind: 'p',
            text: 'Schedule a flow from the dashboard or the side panel\'s Flows library. Schedules are kept in `flows.toml` next to the flow database:',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly` runs at the top of every hour; `daily HH:MM` runs every day at that local time.',
              'The Druzhe daemon replays a due flow with zero model calls. Each slot runs at most once, and slots missed while no daemon ran are skipped.',
              'Scheduled runs still wait for your approval before anything is sent.',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: 'Export and import',
        blocks: [
          { kind: 'p', text: 'Flows export to JSON, so you can keep them in a repository or move them to another computer:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: 'The dashboard and side panel export and import flows too.' },
        ],
      },
    ],
  },
};
