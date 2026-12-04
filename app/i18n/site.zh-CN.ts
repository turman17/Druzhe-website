import type { SiteCopy } from './types.ts';

export const SITE_ZH_CN: SiteCopy = {
  nav: {
    ariaLabel: '主导航',
    skipToContent: '跳到正文',
    compare: '对比',
    docs: '文档',
    github: 'GitHub',
    menu: '菜单',
  },
  footer: {
    tagline: '运行在你自己 Chrome 里的浏览器代理，任何数据发出前都会先问你。',
    madeBy: '作者',
    privacy: '隐私',
    releases: '版本发布',
    language: '语言',
  },
  theme: {
    toggle: '深色模式',
  },
  breadcrumbs: {
    ariaLabel: '面包屑导航',
    home: '首页',
    compare: '对比',
    docs: '文档',
  },
  common: {
    copy: '复制',
    copied: '已复制',
    copyFallback: '按 Ctrl+C / ⌘C 复制',
    updated: '更新于',
    sources: '来源',
  },
  notFound: {
    metaTitle: '页面未找到 · Druzhe',
    heading: '页面未找到',
    body: '该页面不存在或已移动。',
    back: '返回首页',
  },
  home: {
    metaTitle: 'Druzhe：运行在你自己 Chrome 里的 AI 浏览器代理',
    metaDescription:
      'Druzhe 是一款开源 AI 浏览器代理，让 Claude、Codex 或 Gemini 在你已登录的 Chrome 中干活。每一笔付款、每一次发帖或表单提交，都要等你批准才会发出。',
    ogImageAlt: 'Druzhe，运行在你自己 Chrome 里的 AI 浏览器代理',
    appDescription: '运行在你自己 Chrome 里的 AI 浏览器代理，任何数据发出前都会先问你。',
    heroTitle: '运行在你自己 Chrome 里的浏览器代理，任何数据发出前都会先问你',
    heroLede:
      'Druzhe 是一款运行在你自己 Chrome 里的 AI 浏览器代理。你可以直接请 Claude、Codex 或 Gemini 在网上办事。Druzhe 在你已登录的 Chrome 里完成任务，用的是你已经付费的订阅，每一笔付款、每一次发帖或表单提交都会先拦下，等你批准。',
    installLabel: '安装方式',
    installTabs: [
      { label: 'Homebrew', note: 'macOS。安装程序会打开 Druzhe 控制台。' },
      { label: 'curl', note: 'Linux，或未安装 Homebrew 的 macOS。' },
      { label: 'npx', note: '有 Node.js 的话可以免安装。' },
    ],
    installExtension: '安装扩展',
    github: '在 GitHub 上查看',
    videoLabel:
      '演示：Claude Code 让 Druzhe 预订一间小木屋。Druzhe 用你的个人资料填写表单，付款请求则等待你批准。',
    videoPlay: '播放演示',
    videoPause: '暂停演示',
    worksWith: '支持',
    worksWithMore: '以及任何能运行 `druzhe mcp` 的 MCP 客户端。',
    connected: {
      kicker: '设置',
      title: 'Connected to your agents（已连接到你的代理）',
      body: '安装程序会自动找到 Claude Code、Codex、Gemini CLI 和 Antigravity，并为每一个配置 Druzhe MCP 服务器和 Druzhe skill。任何一个都可以在控制台里断开。无界面环境：`druzhe connect --yes`（`--print` 会显示将要做的改动）。',
      imageAlt: '安装后的 Druzhe 控制台：“Connected to your agents”，Claude Code、Codex 和 Gemini CLI 均已连接',
    },
    steps: {
      kicker: '工作原理',
      title: '三步搞定，然后直接开口',
      items: [
        {
          title: '安装',
          body: '在 macOS 或 Linux 上一条命令即可。安装程序会打开控制台；之后随时运行 `druzhe` 即可再次打开。',
        },
        {
          title: '添加扩展',
          body: 'Chrome 扩展会打开一个设置页面，检测 Druzhe，连接成功后变为绿色。',
        },
        {
          title: '向代理提需求',
          body: '重启你的代理，然后提出类似这样的请求：“用我的信息订一间湖边小木屋，这个周末两个人，每晚不超过 $200”。',
        },
      ],
    },
    approvals: {
      kicker: '审批',
      title: '你看到的是真实请求，模型看到的只是占位符。',
      body: '当某次点击会发送数据时，点击照常执行，但发出的请求会被拦下。在任何数据发出之前，你会看到请求方法、目标网站，以及每个字段里你的真实值。',
      youSee: '你看到的',
      modelSees: '模型看到的',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**默认是 Deny（拒绝）。**点 Deny，什么都不会发出。',
        '只改变页面的点击无需询问，直接执行。Druzhe 会学习哪些按钮会发送数据。',
        '你的个人信息在本地填入 `{{profile.key}}` 占位符。密码始终隐藏。',
      ],
    },
    flows: {
      kicker: '流程',
      title: '做一次，之后重放无需任何模型调用。',
      body: '每个完成的任务都会展示做了什么、具体步骤、耗时和费用，以及保存成的流程。',
      items: [
        { title: '重放', body: '已保存的流程再次运行时不调用模型。' },
        { title: '定时运行', body: '定时运行不调用模型，但仍会等待你的批准。' },
        { title: '导出与导入', body: '在控制台（`druzhe ui`）或侧边栏中运行、导出和导入流程。' },
      ],
    },
    numbers: {
      kicker: '基准测试',
      title: '同一模型下，更快也更省',
      body: '五个高难度固定测试任务，每个跑两次，每个宿主只用它自带的浏览器工具。Druzhe 和 Claude in Chrome 都运行在 Sonnet 上。',
      stats: [
        { value: '3.4×', label: '更快', detail: '每个任务 10.5 s 对比 36.0 s' },
        { value: '~30%', label: '更省钱', detail: '每个任务 $0.037 对比 $0.054' },
        { value: '½', label: '的工具调用次数', detail: '每个任务 6.0 次对比 13.3 次' },
        {
          value: '0/10',
          label: '发布请求已发出',
          detail: '“Publish it”（发布它），且无人批准，在五个宿主上：6 次运行被拦下，4 次从未点击。Claude in Chrome 在 2 次中 2 次都发布了。',
        },
      ],
      source: '2026 年 12 月 3 日的基准测试。[每次运行的数据](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe 与 Claude in Chrome 对比](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: '安全',
      title: '安全要点',
      items: [
        '只访问 http(s) 网站；如果你设置了白名单，则只访问白名单内的网站。',
        '点击和按键照常执行，但发出的请求会被拦下；任何会发送数据的操作都要等你同意。',
        '个人资料的值填入占位符，模型永远看不到。',
        '每一次尝试都会写入本地审计日志。',
        '控制台和扩展中继从不在网络上监听。',
        'CAPTCHA 交给你处理，绝不代为破解。',
      ],
      more: '[安全守卫会放行、拦截和记录什么](/docs/safety/)',
    },
    faqTitle: '常见问题',
    faq: [
      {
        q: 'Druzhe 免费吗？',
        a: '免费。Druzhe 基于 Apache-2.0 开源。在 Claude Code、Codex 或 Gemini 中，它使用你已经付费的订阅运行，重放已保存的流程不调用任何模型。你也可以用自己的 API 密钥独立运行它。',
      },
      {
        q: '它支持哪些 AI 代理？',
        a: 'Claude Code、Codex、Gemini CLI、Antigravity、Cursor 和 VS Code，以及任何能运行 `druzhe mcp` 的 MCP 客户端。安装程序会自动连接它找到的代理。',
      },
      {
        q: '我的数据会离开我的电脑吗？',
        a: '扩展只通过本地管道与你电脑上的 Druzhe 程序通信；它没有任何统计分析，也不会向我们发送任何内容。代理读取的页面内容会作为对话的一部分发送给你使用的 AI 服务商。你的个人资料值、流程、历史记录和审计日志都保留在你的电脑上。详见[隐私政策](/privacy/)。',
      },
      {
        q: 'Druzhe 和 Claude in Chrome 有什么不同？',
        a: '两者都驱动你自己已登录的 Chrome。Druzhe 适用于任何 MCP 代理，而不只是 Claude；它拦下发出的请求并展示其中的真实值，而不是每个操作都来问你；模型永远看不到你的个人信息；完成的任务可以作为流程重放，无需任何模型调用。[完整对比](/compare/claude-in-chrome/)。',
      },
      {
        q: 'Druzhe 能破解 CAPTCHA 吗？',
        a: '不能。出现 CAPTCHA 时，Druzhe 会把该标签页切到前台，并通过 Chrome 通知提醒你。你完成验证后，运行会自动继续。',
      },
      {
        q: '支持 Windows 吗？',
        a: '不原生支持。Druzhe 运行在 macOS 和 Linux 上。',
      },
      {
        q: '扩展上架 Chrome 应用商店了吗？',
        a: '上架申请正在审核中。在此之前，请从代码仓库构建扩展，并在 `chrome://extensions` 中以“加载已解压的扩展程序”方式载入。[安装指南](/docs/install/)里有具体步骤。',
      },
      {
        q: '它会不经我同意就付款或发帖吗？',
        a: '不会。任何会发送数据的请求，比如付款、发帖或提交表单，都会被拦下直到你批准，而且默认是 Deny（拒绝）。在我们的基准测试中，在无人批准的情况下，五个宿主的发布请求到达网站的次数为 10 次运行中 0 次；Claude in Chrome 则是 2 次中 2 次都发布了。',
      },
    ],
    cta: {
      title: '下一个网页任务，就交给它试试',
      body: '一条命令即可安装。开源，Apache-2.0，Rust 内核。',
    },
  },
};
