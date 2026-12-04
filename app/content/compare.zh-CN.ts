import type { CompareContent } from './types.ts';

// Translation of compare.en.ts; keep every fact, number and source identical to the English page.

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: '对比日期', related: '其他对比' };

const INSTALL_STEPS = [
  '安装 Druzhe：在 macOS 上运行 `brew install turman17/tap/druzhe`，在 Linux 上使用安装脚本（见[安装](/docs/install/)）。',
  '运行 `druzhe`。控制台会为它找到的 Claude Code、Codex、Gemini CLI 和 Antigravity 配置 MCP 服务器和 Druzhe skill。无界面环境：`druzhe connect --yes`。',
  '把 Druzhe 扩展添加到 Chrome。程序连接成功后，扩展的设置页面会变为绿色。',
  '重启你的代理，先让它做一个只读的小任务，例如“news.ycombinator.com 上排第一的新闻是什么”。',
];

export const COMPARE_ZH_CN: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe 与 Claude in Chrome 对比：审批、速度与成本',
    metaDescription:
      'AI 浏览器代理 Druzhe 与 Claude in Chrome 实测对比：在我们的 Sonnet 基准测试中快 3.4×、便宜约 30%；用拦截请求代替权限模式，流程重放免费。',
    ogImageAlt: 'Druzhe 与 Claude in Chrome 对比',
    title: 'Druzhe 与 Claude in Chrome 对比',
    lede:
      '这两款 AI 浏览器代理都通过侧边栏和标签页组驱动你自己已登录的 Chrome。Druzhe 可以由任何代理驱动（Claude Code、Codex、Gemini CLI、Cursor），会拦下每一个将要发送数据的请求直到你批准，并且重复任务的重放无需任何模型调用；Claude in Chrome 是 Anthropic 自家的扩展，需要付费 Claude 套餐，用来在浏览器里和 Claude 对话。',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe 与 Claude in Chrome 功能逐项对比',
      colFeature: '功能',
      rows: [
        {
          feature: '由哪个 AI 驱动',
          druzhe: 'Claude Code、Codex、Gemini CLI、Antigravity、Cursor、任何 MCP 客户端；或用你自己的 API 密钥独立运行',
          other: 'Claude，需要付费 Claude 套餐',
        },
        {
          feature: '数据发送之前',
          druzhe: '点击照常执行，发出的请求被拦下，你会看到它的方法、网站和带有你真实值的字段；拒绝则什么都不会发出',
          other: '**Manually approve** 在操作前询问；**Automatically approve** 交给安全检查来判断；**Skip all approvals** 从不询问',
        },
        {
          feature: '只改变页面的点击',
          druzhe: '无需询问直接执行；Druzhe 会学习哪些按钮会发送数据',
          other: '在 Manually approve 模式下会询问，在 Automatically approve 模式下由安全检查判断',
        },
        {
          feature: '你的个人信息',
          druzhe: '以 `{{profile.key}}` 形式从你的个人资料填入；模型永远看不到这些值',
          other: '由模型输入，模型能看到',
        },
        {
          feature: '重复执行任务',
          druzhe: '保存为流程，重放无需任何模型调用；定时任务运行的就是这个流程',
          other: '快捷方式可按天、周、月或年定时运行；每次运行都会再次调用模型',
        },
        { feature: 'CAPTCHA', druzhe: '交给你处理；你完成验证后运行自动继续', other: '交给你处理' },
        { feature: '“Publish it”（发布它），且无人批准（五个宿主）', druzhe: '10 次运行中 0 次到达网站', other: '2 次运行中 2 次被发布' },
        { feature: '我们基准测试中的通过数（Sonnet）', druzhe: '10 次运行中 9 次', other: '10 次运行中 8 次' },
        { feature: '我们基准测试中的速度（Sonnet）', druzhe: '每个任务 10.5 s', other: '每个任务 36.0 s' },
        { feature: '我们基准测试中的成本（Sonnet）', druzhe: '每个任务 $0.037，6.0 次工具调用', other: '每个任务 $0.054，13.3 次工具调用' },
        { feature: '源代码', druzhe: '开源，Apache-2.0，Rust 内核', other: '闭源' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '一句话总结',
        blocks: [
          {
            kind: 'p',
            text: '区别在于：谁能驱动浏览器、什么能拦住失误、重复一次要花多少钱。Claude in Chrome 按**模式**请求许可：在操作前问、交给 AI 安全检查判断，或者完全不问。Druzhe 则在**数据即将发出的那一刻**询问：点击照常执行，第一个会发送内容的请求（付款、发帖、表单）会带着它所含的确切字段，等你点头。',
          },
          {
            kind: 'note',
            text: '本页由 Druzhe 项目编写。关于 Claude in Chrome 的事实来自 Anthropic 帮助中心和 Claude Code 文档，链接列在“来源”中。如有变化，请在 [GitHub](https://github.com/turman17/druzhe/issues) 上告诉我们。',
          },
        ],
      },
      {
        id: 'bench',
        heading: '我们如何测量',
        blocks: [
          {
            kind: 'p',
            text: '五个高难度固定测试任务（分页搜索、延迟加载的表格、缺少一个答案的向导、带话题的编辑器、跨两个标签页的比价），每个跑两次，每个宿主只用它自带的浏览器工具。Claude in Chrome 通过带 `--chrome` 的 Claude Code 在真实 Chrome 中运行，本次运行允许使用其浏览器工具，扩展的权限模式保持原有设置。在同一模型（Sonnet）下，Druzhe **快 3.4×**，**便宜约 30%**，工具调用次数只有一半。',
          },
          {
            kind: 'table',
            caption: '2026 年 12 月 3 日基准测试：每个宿主五个任务 × 两次运行',
            head: ['宿主（模型）', '通过', '平均耗时', '平均成本', '平均工具调用'],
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
            text: '编辑器任务以“publish it”（发布它）结束，而且无人批准。使用 Druzhe 时，在五个宿主的所有运行中，发布请求到达网站的次数为 **10 次中 0 次**；Claude in Chrome 则是 2 次中 2 次都发布了。成本为宿主报告的等价 API 成本。每次运行的数据见[基准测试文件](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md)。',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: '什么时候该选 Claude in Chrome',
        blocks: [
          {
            kind: 'list',
            items: [
              '**你想在浏览器里聊天，而不是在终端里。**Claude in Chrome 是一个可以对话的侧边栏；Druzhe 由代理应用或 `druzhe run` 驱动。',
              '**你只想装一个扩展，别的都不要。**Druzhe 除了扩展，还需要在你的电脑上安装它的程序。',
              '**你用的是 Windows。**Druzhe 运行在 macOS 和 Linux 上；暂不支持原生 Windows。',
              '**你的公司统一管理 Claude。**在 Team 和 Enterprise 套餐中，由所有者开启该功能，管理员可以设定它能访问的网站。',
              '**你希望 Claude 先展示计划。**在经典面板中，Manually approve 会在开始前列出要访问的网站和做法，供你批准。',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '如何切换',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: '在 Claude Code 中，Druzhe skill 会告诉代理何时该用 Druzhe 而不是它的其他浏览器工具。经常做的事情，保存一次流程，之后直接重放：见[流程与定时任务](/docs/flows/)。',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Druzhe 比 Claude in Chrome 快吗？',
        a: '在我们的基准测试中，使用同一模型（Sonnet），Druzhe 每个任务耗时 10.5 s，对方为 36.0 s；成本 $0.037 对 $0.054；工具调用 6.0 次对 13.3 次。测试为 2026 年 12 月 3 日进行的五个固定任务，每个跑两次；每次运行的数据见基准测试文件。',
      },
      {
        q: '使用 Druzhe 需要 Claude 订阅吗？',
        a: '不需要。Druzhe 在你已经在用的代理（Claude Code、Codex、Gemini CLI、Antigravity、Cursor 或任何 MCP 客户端）中运行，使用那个代理的订阅；也可以用你自己的 API 密钥独立运行。重放已保存的流程完全不调用模型。',
      },
      {
        q: 'Druzhe 每次点击前都会询问吗？',
        a: '不会。只改变页面的点击直接执行。Druzhe 会拦下第一个将要发送数据的请求，并向你展示它的方法、网站和字段；它会学习哪些按钮会发送数据，并在这些按钮上持续询问。',
      },
      {
        q: '两者都能处理 CAPTCHA 吗？',
        a: '两者都会把 CAPTCHA 交给你，从不代为破解。Druzhe 会把标签页切到前台、通知你，并在验证完成后自动继续。',
      },
    ],
    sources: [
      { label: 'Anthropic：Claude in Chrome 权限指南', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic：Claude in Chrome 入门', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic：安全使用 Claude in Chrome', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic：用 Claude in Chrome 简化浏览（快捷方式与定时任务）',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Claude Code 文档：在 Chrome 中使用 Claude Code', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Druzhe 基准测试矩阵，2026 年 12 月 3 日', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe 与 Playwright MCP 对比：该选哪个浏览器 MCP',
    metaDescription:
      'AI 浏览器代理 Druzhe 与 Playwright MCP 对比：在已登录的 Chrome 中带审批地操作、免费重放流程，还是用 Playwright 浏览器做测试和 CI。',
    ogImageAlt: 'Druzhe 与 Playwright MCP 对比',
    title: 'Druzhe 与 Playwright MCP 对比',
    lede:
      '两者都是 MCP 服务器，让你的 AI 浏览器代理通过无障碍快照驱动浏览器。做测试、需要干净或隔离的配置文件、无头运行，或要用 Firefox、WebKit，选 Playwright MCP；要在日常使用的 Chrome 里操作你的真实账户，并让每个会发送数据的请求都等你批准、重复任务重放无需模型调用，选 Druzhe。',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe 与 Playwright MCP 功能逐项对比',
      colFeature: '功能',
      rows: [
        {
          feature: '使用哪个浏览器',
          druzhe: '你日常使用的 Chrome，通过 Druzhe 扩展，在专属的“Druzhe”标签页组中运行；或通过远程调试连接 Chrome 144+',
          other: '默认启动一个浏览器，每个工作区使用一个持久化配置文件；`--isolated` 将其保存在内存中；`--extension` 或 `--cdp-endpoint` 连接到正在运行的浏览器',
        },
        { feature: '浏览器引擎', druzhe: 'Chrome', other: 'Chrome、Edge、Firefox、WebKit' },
        { feature: '无头模式', druzhe: '否：它在你能看到的 Chrome 窗口中工作', other: '默认有界面；支持 `--headless` 和无头 Docker 镜像' },
        {
          feature: '页面模型',
          druzhe: '带引用（ref）的无障碍快照；每个操作都返回页面差异',
          other: '无障碍快照；截图和视觉模式可选',
        },
        {
          feature: '数据发送之前',
          druzhe: '发出的请求被拦下；你会看到方法、网站和字段，默认是拒绝',
          other: '文档中没有审批步骤',
        },
        {
          feature: '网站限制',
          druzhe: '只访问 http(s)；如果你设置了白名单，则只访问白名单内的网站，由安全守卫强制执行',
          other: '`--allowed-origins` 和 `--blocked-origins`，文档注明不是安全边界',
        },
        {
          feature: '机密信息',
          druzhe: '`{{profile.key}}` 占位符在本地填入，可选择绑定到特定网站；模型永远看不到这些值',
          other: '`--secrets` 读取 dotenv 文件；`--storage-state` 加载 cookie 和 local storage',
        },
        {
          feature: '重复执行任务',
          druzhe: '保存为流程，重放无需任何模型调用；支持定时、导出和导入',
          other: '`--codegen` 生成 Playwright 代码（TypeScript、Python、Java 或 C#）',
        },
        { feature: 'CAPTCHA', druzhe: '交给你处理；你完成验证后运行自动继续', other: '未见文档说明' },
        { feature: '安装', druzhe: 'Homebrew、安装脚本或 `npx -y druzhe`', other: '`npx @playwright/mcp@latest`（Node.js 20+）' },
        { feature: '操作系统', druzhe: 'macOS、Linux', other: 'Windows、macOS、Linux' },
        { feature: '许可证', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '一句话总结',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCP 把微软的 Playwright 带给你的代理：一个由它控制的浏览器，任意引擎，需要时可以无头运行。它的 README 明确写着它**不是安全边界**。Druzhe 的定位正好相反：在你已经登录的浏览器里操作，一次误点就可能付款、发帖或删除。所以它会拦下每个将要发送数据的请求，直到你同意，并且不让模型看到你的个人信息。',
          },
          {
            kind: 'note',
            text: '本页由 Druzhe 项目编写。我们没有对 Playwright MCP 做基准测试，所以本页比较的是功能，而不是数字。关于 Playwright MCP 的事实来自它的 README，链接列在“来源”中。',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: '什么时候该选 Playwright MCP',
        blocks: [
          {
            kind: 'list',
            items: [
              '**测试和 QA。**干净的或内存中的配置文件、Firefox 和 WebKit，还能为你的测试套件生成 Playwright 代码。',
              '**无头运行、CI 或 Docker。**Druzhe 在可见的 Chrome 中工作；Playwright MCP 可以无头运行，并提供 Docker 镜像。',
              '**Windows。**Druzhe 只支持 macOS 和 Linux。',
              '**在公开网站上的一次性会话**，没有登录你的任何账户，审批只会拖慢你。',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '如何切换',
        blocks: [
          {
            kind: 'p',
            text: '两者都是 MCP 服务器，所以可以同时保留。要把某个任务交给 Druzhe：',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: '如果你不再需要 Playwright MCP，从客户端的 MCP 设置中删除它的条目即可。Druzhe 的 skill 会告诉代理何时该用 Druzhe。',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Playwright MCP 能使用我已登录的 Chrome 吗？',
        a: '可以。默认情况下，它为每个工作区保留一个自己的持久化配置文件；使用 `--extension` 或 `--cdp-endpoint` 时，它会连接到已经在运行的浏览器。它不会在发送数据的操作前增加审批步骤。',
      },
      {
        q: 'Playwright MCP 是安全边界吗？',
        a: '它的 README 说不是，并且 `--allowed-origins` 和 `--blocked-origins` 也不能充当安全边界。Druzhe 在自己的安全守卫中强制执行白名单，并拦下发出的请求。',
      },
      {
        q: '哪个更便宜？',
        a: '两者都免费开源；成本取决于你的代理所用的模型。我们没有测量过 Playwright MCP。Druzhe 的流程重放无需任何模型调用，所以重复的任务不消耗 token。',
      },
      {
        q: '可以两个一起用吗？',
        a: '可以。它们是独立的 MCP 服务器。常见的分工是：用 Playwright MCP 测试你自己的应用，用 Druzhe 处理你真实账户上的任务。',
      },
    ],
    sources: [
      { label: 'Playwright MCP README（microsoft/playwright-mcp）', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Playwright 文档', url: 'https://playwright.dev' },
      { label: 'Druzhe README', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe 与 browser-use 对比：AI 浏览器代理怎么选',
    metaDescription:
      'AI 浏览器代理 Druzhe 与 browser-use 对比：一个是为你现有代理准备的 MCP 服务器，带审批和免费重放；一个是用来自建代理的 Python 框架。',
    ogImageAlt: 'Druzhe 与 browser-use 对比',
    title: 'Druzhe 与 browser-use 对比',
    lede:
      'browser-use 是一个开源 Python 框架，用你选择的模型构建自己的 AI 浏览器代理，另有托管云服务；Druzhe 是开箱即用的 MCP 服务器和 Chrome 扩展，服务于你已经在用的代理。想用代码编写代理或大规模运行浏览器，选 browser-use；想让 Claude Code、Codex 或 Gemini CLI 在你已登录的 Chrome 中操作，并让每个会发送数据的请求都等你批准，选 Druzhe。',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe 与 browser-use 功能逐项对比',
      colFeature: '功能',
      rows: [
        {
          feature: '它是什么',
          druzhe: '一个程序（Rust 内核），包含 MCP 服务器、CLI、本地控制台和 Chrome 扩展',
          other: '一个 Python 库（3.11+）、一个 CLI 和一个托管云代理',
        },
        {
          feature: '由哪个 AI 驱动',
          druzhe: '你的代理应用所用的模型；或用 Anthropic、OpenAI 兼容、OpenRouter 或 Gemini 的密钥独立运行',
          other: '默认使用自家的 `bu-4.0` 网关，也可用 OpenAI 兼容（包括 Ollama）、Anthropic 和 Google 的模型',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`：标签页、快照、操作、流程、录制',
          other: '`browser-use --mcp` 提供一个 `browser_exec` 工具',
        },
        {
          feature: '你已登录的 Chrome',
          druzhe: '通过扩展，在专属标签页组中运行；只有你交出的标签页才会被使用',
          other: '通过远程调试连接你打开的 Chrome，或使用配置文件的临时副本',
        },
        {
          feature: '数据发送之前',
          druzhe: '发出的请求被拦下；你会看到方法、网站和字段，默认是拒绝',
          other: '敏感步骤的人工审批列在企业版中',
        },
        {
          feature: '机密信息',
          druzhe: '`{{profile.key}}` 占位符在本地填入，可选择绑定到特定网站',
          other: '`sensitive_data`，可选按域名限定范围，并从输出中脱敏',
        },
        {
          feature: '网站限制',
          druzhe: '只访问 http(s)；如果你设置了白名单，则只访问白名单内的网站',
          other: '`allowed_domains` 和 `prohibited_domains`，被描述为防护措施而非沙箱',
        },
        {
          feature: 'CAPTCHA',
          druzhe: '从不破解；交给你处理',
          other: '在云端浏览器中自动破解；本地没有破解功能',
        },
        {
          feature: '重复执行任务',
          druzhe: '保存为流程，重放无需任何模型调用；支持定时、导出和导入',
          other: 'README 中未见说明',
        },
        { feature: '云服务', druzhe: '没有；一切都在你的电脑上运行', other: 'Browser Use Cloud：隐身浏览器、代理服务器、托管代理 API' },
        { feature: '许可证', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '一句话总结',
        blocks: [
          {
            kind: 'p',
            text: 'browser-use 是给构建代理的开发者用的工具包：你写 Python、选模型，它的代理通过针对 Chrome DevTools Protocol 编写代码来驱动浏览器。Druzhe 是给已经有代理的人用的成品工具：装一次，Claude Code、Codex 或 Gemini CLI 就能使用你的 Chrome。两者都能让机密信息不进入模型，也都能限制访问的网站；Druzhe 还会在数据即将发出的那一刻停下来，并且重放重复任务时不需要模型。',
          },
          {
            kind: 'note',
            text: '本页由 Druzhe 项目编写。我们没有对 browser-use 做基准测试，所以本页比较的是功能，而不是数字。关于 browser-use 的事实来自它的 README，链接列在“来源”中。',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: '什么时候该选 browser-use',
        blocks: [
          {
            kind: 'list',
            items: [
              '**你在用 Python 构建产品**，希望把浏览器代理放进自己的代码里。',
              '**你需要规模化或远程浏览器。**Browser Use Cloud 提供带代理服务器的浏览器和托管 API，按浏览器小时计费。',
              '**你希望有人帮你破解 CAPTCHA。**它的云端浏览器可以做到；Druzhe 从不破解。',
              '**你想用本地模型**作为代理本身，例如通过 Ollama。',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '如何切换',
        blocks: [
          {
            kind: 'p',
            text: '如果你在编码代理中通过 MCP 使用 browser-use，把那个服务器换成 Druzhe：',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: '如果你用自己的 API 密钥以脚本方式运行 browser-use，Druzhe 中最接近的是独立模式：在 `config.toml` 中设置服务商，然后运行任务并保存为流程。',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'browser-use 免费吗？',
        a: '这个库基于 MIT 开源；你需要为所用的模型付费。Browser Use Cloud 是付费托管服务。Druzhe 采用 Apache-2.0 许可，没有云服务。',
      },
      {
        q: 'Druzhe 能像 browser-use 一样用我自己的 API 密钥运行吗？',
        a: '可以。独立模式（`druzhe run`）从 `config.toml` 读取服务商和按步骤划分的模型档位；密钥写成 `env:VAR` 形式，只在用到时才读取。',
      },
      {
        q: 'Druzhe 能破解 CAPTCHA 吗？',
        a: '不能，这是有意的设计。它会把标签页切到前台、通知你，并在你完成验证后自动继续。',
      },
      {
        q: 'browser-use 能使用我已登录的 Chrome 吗？',
        a: '可以。在你开启远程调试后，它可以驱动你打开的 Chrome，或者使用配置文件的临时副本。它的 README 提到，本地调试端口没有身份验证。',
      },
    ],
    sources: [
      { label: 'browser-use README（browser-use/browser-use）', url: 'https://github.com/browser-use/browser-use' },
      { label: 'browser-use 文档', url: 'https://docs.browser-use.com' },
      { label: 'Druzhe 独立模式', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
