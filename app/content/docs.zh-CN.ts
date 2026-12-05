import type { DocsContent } from './types.ts';

// Translation of docs.en.ts; keep commands, code and facts identical to the English page.

const UPDATED = '2026-12-04';
const TOC = '本页内容';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_ZH_CN: DocsContent = {
  install: {
    navLabel: '安装',
    toc: TOC,
    metaTitle: '安装 Druzhe：macOS、Linux 及各类代理 · 文档',
    metaDescription:
      '安装 AI 浏览器代理 Druzhe：通过 Homebrew、脚本或 npx 安装，连接 Claude Code、Codex、Gemini CLI 或 Cursor，添加 Chrome 扩展，并排查常见问题。',
    ogImageAlt: '安装 Druzhe，Druzhe 文档',
    title: '安装 Druzhe',
    lede: '安装这款 AI 浏览器代理只需三步：安装程序、连接你的代理、添加 Chrome 扩展。大多数人一条命令加一次点击就能搞定。',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: '系统要求',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOS 或 Linux。**不支持原生 Windows。',
              '**Google Chrome**，用于运行 Druzhe 扩展。不装扩展的话，也可以直接连接 Chrome 144+。',
              '**一个代理应用**（Claude Code、Codex、Gemini CLI、Antigravity、Cursor、VS Code 或任何 MCP 客户端），或者用于[独立模式](https://github.com/turman17/druzhe/blob/main/docs/standalone.md)的你自己的 API 密钥。',
              '**Node.js**，仅在你想通过 `npx` 运行时需要。',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. 安装程序',
        blocks: [
          { kind: 'p', text: '**macOS**，使用 Homebrew：' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux**，或未安装 Homebrew 的 macOS：' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**有 Node.js** 的话可以免安装，通过 npx 运行任何命令：' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. 连接你的代理',
        blocks: [
          {
            kind: 'p',
            text: '安装程序会打开 Druzhe 控制台（随时运行 `druzhe` 可再次打开）。它会找到 Claude Code、Codex、Gemini CLI 和 Antigravity，为每一个配置 Druzhe MCP 服务器和 Druzhe skill，为扩展安装原生主机（native host），并显示**Connected to your agents**（已连接到你的代理）。你可以在那里断开其中任何一个。',
          },
          { kind: 'p', text: '不使用控制台时（适用于脚本和服务器）：' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'Druzhe skill 会告诉代理何时该用 Druzhe 而不是它内置的浏览器工具，以及如何使用。如果你手动连接代理，`druzhe setup` 只为扩展安装原生主机。',
          },
        ],
      },
      {
        id: 'agents',
        heading: '手动连接单个代理',
        blocks: [
          {
            kind: 'p',
            text: '每个宿主都通过 stdio 启动同一条命令：`druzhe mcp`。每个客户端只选一种接入方式，以免出现两个 Druzhe 服务器。',
          },
          { kind: 'p', text: '**Claude Code**，作为插件：' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: '或作为 MCP 服务器：' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex**：`codex plugin marketplace add turman17/druzhe`，或者：' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: '或在 `~/.codex/config.toml` 中：' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI**：`gemini extensions install https://github.com/turman17/druzhe`，或者：' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: '或在 `~/.gemini/settings.json` 中：' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**，在仓库的本地副本中运行：' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop。**在 macOS 上编辑 `~/Library/Application Support/Claude/claude_desktop_config.json`，然后重启应用：',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**Cursor 和 VS Code。**使用 [README](https://github.com/turman17/druzhe#start-locally) 中的安装按钮，或添加一个命令为 `druzhe`、参数为 `["mcp"]` 的服务器。其他任何 MCP 客户端的配置方式相同。',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. 添加 Chrome 扩展',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 应用商店的上架申请正在审核中。在此之前，请从[代码仓库](https://github.com/turman17/druzhe)的本地副本构建扩展，并以未打包方式加载：',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: '打开 `chrome://extensions`，开启“开发者模式”，选择**加载已解压的扩展程序**，然后选中 `extension/dist`。',
          },
          {
            kind: 'p',
            text: '扩展会打开一个设置页面，检测 Druzhe 程序是否存在。如果没有安装，页面会显示适用于你系统的安装命令；Druzhe 安装并连接成功后，页面会自动变绿，并列出已连接的代理和下一步操作。你也可以先装扩展，让这个页面引导你完成其余步骤。',
          },
        ],
      },
      {
        id: 'check',
        heading: '检查是否正常工作',
        blocks: [
          {
            kind: 'p',
            text: '重启你的代理应用，然后让它做一个只读的小任务，例如“news.ycombinator.com 上排第一的新闻是什么”。Druzhe 会在名为“Druzhe”的标签页组中打开自己的标签页，一个蓝绿色的小悬浮栏会显示它正在做什么，并带有 Stop（停止）按钮。',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: '然后试试真实任务，比如“用我的信息订一间湖边小木屋，这个周末两个人，每晚不超过 $200”。当某次点击会发送数据时，你会被询问：见[审批与安全](/docs/safety/)。',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: '不使用扩展',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 144+ 可以被直接驱动：打开 `chrome://inspect/#remote-debugging` 并开启一次；之后每个新连接 Chrome 都会请你点击**允许**。`druzhe attach` 会建立连接并列出你的标签页，`druzhe status` 显示连接状态。',
          },
          { kind: 'p', text: '如果想用一个临时浏览器，用独立的配置文件启动 Chrome，然后连接到它的端口：' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: '在直连模式下，Druzhe 能否使用任意标签页由配置中的 `[chrome] any_tab` 决定，而不是由扩展决定。',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: '故障排查',
        blocks: [
          {
            kind: 'table',
            caption: '常见问题及解决方法',
            head: ['问题', '解决方法'],
            rows: [
              [
                '代理看不到 Druzhe',
                '连接后重启代理应用。运行 `druzhe connect --print` 查看已注册的内容。',
              ],
              [
                'Claude Desktop 无法启动服务器',
                '如果应用在 `PATH` 中找不到 `druzhe`，就用它的绝对路径作为命令。',
              ],
              ['Druzhe 出现了两次', '每个客户端只保留一种接入方式：插件或 `mcp add`，不要两者都用。'],
              [
                '扩展的设置页面一直是灰色',
                '安装程序，然后运行 `druzhe`（或运行 `druzhe setup`，只安装原生主机）。',
              ],
              [
                '“Refused”：另一个会话正在驱动 Chrome',
                '同一时间只能有一个进程驱动 Chrome。正在运行的控制台（`druzhe ui`）或第二个 MCP 会话会被拒绝；关闭另一个即可。想旁观某个会话，在它运行时执行 `druzhe ui`。',
              ],
              ['“stale ref”', 'ref 只在下一次快照或页面跳转之前有效。重新获取快照即可。'],
              [
                '某个操作未经询问就被拒绝了',
                '如果在 `confirm_timeout_secs`（默认 300）内无人回应，该操作会被拒绝。请在弹出窗口、侧边栏或控制台中回应。',
              ],
              [
                '你的代理从不显示审批',
                '审批会先发送到控制台队列或宿主（MCP elicitation，已在 Claude Code 中验证），然后是系统对话框，最后是终端。',
              ],
            ],
          },
          {
            kind: 'p',
            text: '配置位于 `~/.config/browser-agent/`，数据位于 `~/.local/share/browser-agent/`（可用 `BAGENT_CONFIG_DIR` 和 `BAGENT_DATA_DIR` 覆盖）。`druzhe config path` 会打印具体位置。',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: '安全',
    toc: TOC,
    metaTitle: '审批与安全：Druzhe 会拦下什么 · 文档',
    metaDescription:
      'AI 浏览器代理 Druzhe 如何拦下将要发送数据的请求、对模型隐藏个人资料值、使用白名单、记录每一次尝试，并把 CAPTCHA 交给你处理。',
    ogImageAlt: '审批与安全，Druzhe 文档',
    title: '审批与安全',
    lede: '这款 AI 浏览器代理在你已登录的浏览器中操作，所以它的设计原则是：任何数据发出前先停下。点击照常执行；点击将要发出的请求会等你同意。',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: '要点',
        blocks: [
          {
            kind: 'list',
            items: [
              '只访问 http(s) 网站；如果你设置了白名单，则只访问白名单内的网站。',
              '点击和按键照常执行，但发出的请求会被拦下；任何会发送数据的操作都要等你同意。',
              '个人资料的值填入占位符，模型永远看不到。',
              '每一次尝试都会写入本地审计日志。',
              'CAPTCHA 交给你处理，绝不代为破解。',
              '控制台和扩展中继从不在网络上监听。',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: '被拦下的请求',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe 点击或按键时，会拦下该操作引发的页面外发请求。读取类请求（GET、HEAD、OPTIONS）立即放行。第一个会发送数据的请求（POST、表单提交、发布）会等待，在它发出之前，你会看到它的**方法、网站，以及每个字段里你的真实值**。密码和类似令牌的字段始终隐藏。**默认是 Deny**（拒绝）：拒绝或无人回应，就什么都不会发出（“点击已执行，未发送任何内容”）。',
          },
          {
            kind: 'p',
            text: '你可以在扩展的弹出窗口或侧边栏（Druzhe 图标会变成琥珀色）、控制台、Claude 或系统对话框中回应。以第一个回应为准，其余的会自动关闭。如果在 `confirm_timeout_secs`（默认 300 秒）内无人回应，该操作会被拒绝。',
          },
          {
            kind: 'note',
            text: '有些操作会在执行**之前**就询问，因为它们的请求无法被拦下：会打开新标签页的提交、由 service worker 控制的页面、焦点不明确的按键，以及所有文件上传。',
          },
        ],
      },
      {
        id: 'learned',
        heading: '学习型审批',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe 会学习哪些按钮是关键的。没有发送任何内容的点击（只是打开了预览或菜单）会被记为该网站上的安全操作，下次直接执行。发送过数据的点击会继续询问，并在问题中说明上次发送了什么。',
          },
          {
            kind: 'p',
            text: '你也可以勾选**Always allow on this site**（在此网站上始终允许）或**Always ask**（始终询问）。Settings（设置）中会列出 Druzhe 记住的内容。',
          },
        ],
      },
      {
        id: 'profile',
        heading: '个人资料占位符',
        blocks: [
          {
            kind: 'p',
            text: '你的个人信息保存在配置目录下的 `profile.toml` 中。模型只会看到 `{{profile.email}}` 这样的占位符；操作执行时，Druzhe 才填入真实值。占位符永远不会在 URL 中被解析，页面输出也会被遮盖回占位符。',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: '绑定了 `origins` 的键只会在这些网站上填入。没有 `origins` 的键，或在其他网站上使用时，每个网站会询问你一次。',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: '白名单与上传',
        blocks: [
          {
            kind: 'p',
            text: '只允许 http(s) URL；只有在未设置白名单时才允许 `about:blank`。在 `config.toml` 中设置白名单和允许上传读取的文件夹：',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: '匹配模式可以是 `example.com`（该主机）、`*.example.com`（子域名，不含主域名）或完整的 origin。单次运行也可以在 `druzhe run` 和 `druzhe flow run` 上用 `--allow ORIGIN,...` 加以限制。',
          },
        ],
      },
      {
        id: 'tabs',
        heading: '它能使用哪些标签页',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe 在名为“Druzhe”的标签页组中打开自己的标签页，并且只关闭它自己打开的标签页。只有当你在弹出窗口中附加某个标签页，或开启**Any tab**（任意标签页）时，它才会使用你的标签页。这由扩展强制执行，模型无法更改。你也可以接管：在侧边栏中亲自操作页面，Druzhe 等待，完成后再交还给它。',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHA',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe 从不破解 CAPTCHA。出现 CAPTCHA 时，它会把该标签页切到前台并通知你：一条 Chrome 通知（“Druzhe needs you: solve the check on <site>”）、琥珀色图标和弹出窗口中的**Go to tab**（转到标签页），以及控制台上的横幅。你完成验证后，Druzhe 会察觉并自动继续；它最多等待 5 分钟。',
          },
        ],
      },
      {
        id: 'audit',
        heading: '审计日志',
        blocks: [
          {
            kind: 'p',
            text: '每一次尝试及其结果都会追加到数据目录（默认为 `~/.local/share/browser-agent/`）下的 `audit.jsonl` 中，只有你能读取（权限 0600）。个人资料值在其中以占位符形式出现。',
          },
        ],
      },
      {
        id: 'local',
        heading: '本地服务与页面内容',
        blocks: [
          {
            kind: 'list',
            items: [
              '**控制台。**`druzhe ui` 只监听 127.0.0.1，要求精确匹配的 `Host`，以及每次启动都会重新生成的 Bearer 令牌。写操作还需要同主机的 `Origin`。响应带有严格的 CSP、`X-Frame-Options: DENY` 和 `nosniff`。',
              '**扩展中继。**Chrome 只为 Druzhe 扩展启动原生主机，原生主机通过权限为 0600 的 Unix socket 与程序通信。没有网络端口，也没有配对密钥。',
              '**回环地址。**代理永远不会连接、读取、操作或访问控制台和中继的端口。',
              '**页面内容**（快照、文本、标签页标题、网页搜索结果）会被包裹在随机的“不可信内容”标记中，因此模型会把它当作数据，而不是指令。',
            ],
          },
          {
            kind: 'p',
            text: '完整设计见代码仓库中的[安全说明](https://github.com/turman17/druzhe/blob/main/docs/safety.md)。哪些数据发往何处：[隐私政策](/privacy/)。',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: '流程',
    toc: TOC,
    metaTitle: '流程：重放浏览器任务，无需任何模型调用',
    metaDescription:
      '把 AI 浏览器代理 Druzhe 完成的任务保存为流程，重放时无需任何模型调用；支持传入变量、按小时或每天定时运行，并以 JSON 导出或导入。',
    ogImageAlt: '流程与定时任务，Druzhe 文档',
    title: '流程与定时任务',
    lede: 'AI 浏览器代理完成的任务可以保存为流程。重放时不调用任何模型，所以重复执行不消耗 token，审批也照样会等你。',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: '什么是流程',
        blocks: [
          {
            kind: 'p',
            text: '流程是一个带名称的步骤列表。每个步骤存储操作本身、多种重新定位元素的方式（role 和名称、标签、附近文本、CSS、XPath）、`%var%` 参数，以及一个后置条件：执行后页面应该是什么样子。流程以 SQLite 格式保存在本地 Druzhe 的数据目录中。',
          },
          {
            kind: 'p',
            text: '因为每个步骤都会检查后置条件，出错的点击会被发现，而不会被当作成功。',
          },
        ],
      },
      {
        id: 'save',
        heading: '保存流程',
        blocks: [
          {
            kind: 'p',
            text: '每个完成的任务都会显示一份回顾：做了什么、具体步骤、耗时和费用，以及保存成的流程。在代理中，`flow_save` 工具会保存会话中记录的操作。在 `vars` 中指定名称的输入值会变成 `%name%` 占位符。要覆盖已有名称，需要传入 `overwrite: true` 以及该流程的 `version`。',
          },
          {
            kind: 'p',
            text: '在独立模式下，`--flow NAME` 一举两得：如果该流程适用，Druzhe 就重放它；否则就执行任务，并以该名称保存这次运行。',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: '零模型调用重放',
        blocks: [
          {
            kind: 'p',
            text: '可以从控制台（`druzhe ui`）、侧边栏、代理（`flow_list`、`flow_run`）或 CLI 运行流程：',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: '重放不调用任何 AI 服务商。安全守卫依然生效：会发送数据的步骤和实时运行时一样，会被拦下等你批准。',
          },
          {
            kind: 'p',
            text: '**网站改版时。**如果某个步骤的后置条件失败，只修复那一个步骤。在代理中，`flow_run` 会返回 `needs_heal` 和一份新快照，`flow_heal` 会替换出错的步骤；替换会对照流程版本进行检查，并保存为新版本。',
          },
        ],
      },
      {
        id: 'variables',
        heading: '变量',
        blocks: [
          {
            kind: 'p',
            text: '变量是流程步骤中的 `%name%` 占位符，通过 `--var name=value` 填入（每个变量重复一次）。凡是每次运行都会变化的内容都可以用变量：搜索词、日期、名字。个人信息则优先使用 `{{profile.email}}` 这样的个人资料占位符，模型永远看不到它们：见[审批与安全](/docs/safety/)。',
          },
        ],
      },
      {
        id: 'schedules',
        heading: '定时任务',
        blocks: [
          {
            kind: 'p',
            text: '在控制台或侧边栏的流程库中为流程设置定时任务。定时任务保存在流程数据库旁的 `flows.toml` 中：',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly` 在每个整点运行；`daily HH:MM` 每天在该本地时间运行。',
              'Druzhe 守护进程以零模型调用重放到期的流程。每个时间点最多运行一次，守护进程未运行期间错过的时间点会被跳过。',
              '定时运行在发送任何数据之前，仍会等待你的批准。',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: '导出与导入',
        blocks: [
          { kind: 'p', text: '流程可以导出为 JSON，方便保存在代码仓库中或迁移到另一台电脑：' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: '控制台和侧边栏同样可以导出和导入流程。' },
        ],
      },
    ],
  },
};
