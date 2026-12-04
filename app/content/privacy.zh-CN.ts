import type { PrivacyPage } from './types.ts';

// Translation of privacy.en.ts; keep the meaning identical and dateModified equal to the English page.
export const PRIVACY_ZH_CN: PrivacyPage = {
  metaTitle: '隐私政策 · Druzhe AI 浏览器代理',
  metaDescription:
    'Druzhe AI 浏览器代理的 Chrome 扩展会处理哪些数据、这些数据发往何处（只发给你电脑上的 Druzhe 程序），以及 Druzhe 绝不会拿你的数据做什么。',
  ogImageAlt: 'Druzhe 隐私政策',
  title: '隐私政策',
  lede: 'Druzhe 是一款运行在你自己电脑上的 AI 浏览器代理。Chrome 扩展是它在 Chrome 中的那一部分：它让同一台机器上的 Druzhe 程序读取你允许的标签页，并在其中操作。',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: '扩展会处理什么',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use**（Druzhe 可以使用的标签页的页面内容：它打开的标签页、你附加的标签页，或在你开启“Any tab”后的所有标签页）：代理完成任务所需的无障碍树、文本、截图和网络请求，通过 Chrome 的 debugger API 获取。',
            '**Requests held for your approval**（等待你批准的请求）：某个操作将要发送的请求的方法、地址和可读的表单字段，在发送前展示给你。来自你个人资料的值会被遮盖，类似密码或令牌的字段会被隐藏。',
            '**Settings**（设置）：“Any tab”开关（`chrome.storage.local`），以及你附加了哪些标签页（`chrome.storage.session`，Chrome 关闭时清除）。',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: '数据发往何处',
      blocks: [
        {
          kind: 'p',
          text: '所有数据只发往一个地方：你电脑上的 Druzhe 程序，经由 Chrome 的原生消息传递（native messaging，一条本地管道，而非网络）。扩展自身不发起任何网络请求，没有任何统计分析，也不向我们发送任何内容。',
        },
        { kind: 'p', text: 'Druzhe 程序之后如何处理，取决于你的运行方式：' },
        {
          kind: 'list',
          items: [
            '**在 Claude、Codex、ChatGPT 或 Gemini 中（MCP）**：代理读取的页面内容会作为对话的一部分发送给该 AI 服务商，适用其条款和你的账户。',
            '**使用你自己的 API 密钥独立运行**：页面内容会发送给你配置的模型服务商。',
            '**重放已保存的流程**：不调用任何 AI 服务商。',
          ],
        },
        {
          kind: 'p',
          text: '流程、运行历史、审计日志和你的个人资料值都保存在你的电脑上，位于 Druzhe 的数据目录中。个人资料值永远不会展示给模型；Druzhe 会在本地填入它们。',
        },
      ],
    },
    {
      id: 'never',
      heading: '它绝不会做什么',
      blocks: [
        {
          kind: 'list',
          items: [
            '出售或分享你的数据，或将其用于广告或信贷决策。',
            '在你未允许的标签页中操作。',
            '不先问你就提交、发布、付款或删除。',
          ],
        },
      ],
    },
    {
      id: 'contact',
      heading: '联系方式',
      blocks: [
        {
          kind: 'p',
          text: '如有问题或请求：请在项目的 [GitHub 仓库](https://github.com/turman17/druzhe/issues)中提交 issue。',
        },
      ],
    },
  ],
};
