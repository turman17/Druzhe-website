import type { SiteCopy } from './types.ts';

export const SITE_JA: SiteCopy = {
  nav: {
    ariaLabel: 'メイン',
    skipToContent: '本文へスキップ',
    compare: '比較',
    docs: 'ドキュメント',
    github: 'GitHub',
    menu: 'メニュー',
  },
  footer: {
    tagline: 'いつものChromeで動き、データを送る前に必ず確認するブラウザエージェント。',
    madeBy: '制作',
    privacy: 'プライバシー',
    releases: 'リリース',
    language: '言語',
  },
  theme: {
    toggle: 'ダークモード',
  },
  breadcrumbs: {
    ariaLabel: 'パンくずリスト',
    home: 'ホーム',
    compare: '比較',
    docs: 'ドキュメント',
  },
  common: {
    copy: 'コピー',
    copied: 'コピーしました',
    copyFallback: 'Ctrl+C / ⌘C を押してコピー',
    updated: '更新日',
    sources: '出典',
  },
  notFound: {
    metaTitle: 'ページが見つかりません · Druzhe',
    heading: 'ページが見つかりません',
    body: 'このページは存在しないか、移動しました。',
    back: 'ホームページに戻る',
  },
  home: {
    metaTitle: 'Druzhe：いつものChromeで動くAIブラウザエージェント',
    metaDescription:
      'DruzheはいつものChromeで動くAIブラウザエージェントです。ログイン済みのChromeでClaude、Codex、Geminiが作業し、支払い・投稿・フォーム送信はすべてあなたの承認まで保留します。オープンソース。',
    ogImageAlt: 'Druzhe：いつものChromeで動くブラウザエージェント',
    appDescription: 'いつものChromeで動き、データを送る前に必ず確認するAIブラウザエージェント。',
    heroTitle: 'いつものChromeで動き、送信前に必ず確認するブラウザエージェント',
    heroLede:
      'DruzheはAIブラウザエージェントです。Claude、Codex、GeminiにWeb上の作業を頼むと、Druzheがログイン済みのChromeで、すでに契約しているサブスクリプションのまま実行します。支払い・投稿・フォーム送信はすべて、あなたが承認するまで保留されます。',
    installLabel: 'インストール方法',
    installTabs: [
      { label: 'Homebrew', note: 'macOS向け。インストーラーがDruzheのダッシュボードを開きます。' },
      { label: 'curl', note: 'Linux、またはHomebrewのないmacOS向け。' },
      { label: 'npx', note: 'Node.jsがあればインストールは不要です。' },
    ],
    installExtension: '拡張機能をインストール',
    github: 'GitHubで見る',
    videoLabel:
      'デモ：Claude CodeがDruzheにキャビンの予約を依頼します。Druzheはプロフィールからフォームを入力し、支払いのリクエストはあなたの承認を待ちます。',
    videoPlay: 'デモを再生',
    videoPause: 'デモを一時停止',
    worksWith: '対応エージェント',
    worksWithMore: 'のほか、`druzhe mcp` を実行できるMCPクライアントならどれでも使えます。',
    connected: {
      kicker: 'セットアップ',
      title: 'Connected to your agents（エージェントと接続済み）',
      body: 'インストーラーがClaude Code、Codex、Gemini CLI、Antigravityを見つけ、それぞれにDruzheのMCPサーバーとDruzheスキルを設定します。接続はダッシュボードからいつでも解除できます。ヘッドレス環境では `druzhe connect --yes`（`--print` で変更内容を確認できます）。',
      imageAlt: 'インストール後のDruzheダッシュボード。「Connected to your agents」にClaude Code、Codex、Gemini CLIが表示されている',
    },
    steps: {
      kicker: '使い方',
      title: '3ステップで、あとは頼むだけ',
      items: [
        {
          title: 'インストール',
          body: 'macOSでもLinuxでもコマンド1つ。インストーラーがダッシュボードを開きます。`druzhe` を実行すればいつでも開き直せます。',
        },
        {
          title: '拡張機能を追加',
          body: 'Chrome拡張機能がセットアップページを開いてDruzheを確認し、連携できると緑色になります。',
        },
        {
          title: 'エージェントに頼む',
          body: 'エージェントを再起動して、たとえば「今週末、湖畔のキャビンを2名で予約して。1泊200ドル以内、私の情報で」のように頼みます。',
        },
      ],
    },
    approvals: {
      kicker: '承認',
      title: 'あなたには実際のリクエストを、モデルにはプレースホルダーを。',
      body: 'クリックで何かが送信されそうなとき、クリック自体は実行され、送信されるリクエストが保留されます。送信前に、メソッド、サイト、そして実際の値が入った全フィールドを確認できます。',
      youSee: 'あなたに見える内容',
      modelSees: 'モデルに見える内容',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**デフォルトはDeny（拒否）。** Denyを選べば何も送信されません。',
        'ページを変えるだけのクリックは確認なしで実行されます。Druzheはどのボタンがデータを送るかを学習します。',
        'あなたの情報は `{{profile.key}}` プレースホルダーにローカルで入力されます。パスワードは表示されません。',
      ],
    },
    flows: {
      kicker: 'フロー',
      title: '一度やれば、モデル呼び出しゼロで再実行。',
      body: '完了したタスクごとに、実行内容、ステップ、時間とコスト、保存先のフローが表示されます。',
      items: [
        { title: '再実行', body: '保存したフローはモデルを呼び出さずに再実行できます。' },
        { title: 'スケジュール', body: 'スケジュール実行もモデル呼び出しはゼロで、送信前にはあなたの承認を待ちます。' },
        { title: 'エクスポートとインポート', body: 'フローの実行、エクスポート、インポートはダッシュボード（`druzhe ui`）またはサイドパネルから行えます。' },
      ],
    },
    numbers: {
      kicker: 'ベンチマーク',
      title: '同じモデルで、より速く、より安く',
      body: '難しめのフィクスチャタスク5つを各2回、どのホストもそれぞれのブラウザツールだけで実行しました。DruzheとClaude in ChromeはどちらもSonnetで動かしています。',
      stats: [
        { value: '3.4×', label: '高速', detail: '1タスクあたり10.5秒 vs 36.0秒' },
        { value: '~30%', label: '低コスト', detail: '1タスクあたり$0.037 vs $0.054' },
        { value: '½', label: 'のツール呼び出し', detail: '1タスクあたり6.0回 vs 13.3回' },
        {
          value: '0/10',
          label: '公開を送信',
          detail: '承認する人がいない状態で「Publish it」（公開して）、5つのホストで：保留6回、クリックされず4回。Claude in Chromeは2回中2回公開しました。',
        },
      ],
      source: '2026年12月3日のベンチ実行。[実行ごとの数値](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe vs Claude in Chrome](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: '安全性',
      title: '安全性の要点',
      items: [
        'http(s)のサイトのみ。許可リストを設定した場合はそのサイトのみ。',
        'クリックやキー入力は送信リクエストを保留したまま実行され、データを送るものはすべてあなたの承認を待ちます。',
        'プロフィールの値は、モデルからは見えないプレースホルダーに入力されます。',
        'すべての試行はローカルの監査ログに記録されます。',
        'ダッシュボードと拡張機能のリレーはネットワーク上で待ち受けません。',
        'CAPTCHAは解かずに、あなたに引き渡します。',
      ],
      more: '[ガードが許可・保留・記録するもの](/docs/safety/)',
    },
    faqTitle: 'よくある質問',
    faq: [
      {
        q: 'Druzheは無料ですか？',
        a: 'はい。DruzheはApache-2.0のオープンソースです。Claude Code、Codex、Geminiの中では、すでに契約しているサブスクリプションで動作し、保存したフローの再実行ではモデルを呼び出しません。自分のAPIキーを使ってスタンドアロンで動かすこともできます。',
      },
      {
        q: 'どのAIエージェントで使えますか？',
        a: 'Claude Code、Codex、Gemini CLI、Antigravity、Cursor、VS Code、そして `druzhe mcp` を実行できるMCPクライアントならどれでも使えます。インストーラーが見つけたものを接続します。',
      },
      {
        q: 'データは自分のマシンの外に出ますか？',
        a: '拡張機能が通信するのは、ローカルのパイプ経由でつながるあなたのコンピューター上のDruzheプログラムだけです。アナリティクスはなく、私たちには何も送信しません。エージェントが読んだページの内容は、会話の一部として利用中のAIプロバイダーに送られます。プロフィールの値、フロー、履歴、監査ログはあなたのコンピューターに残ります。詳しくは[プライバシーポリシー](/privacy/)をご覧ください。',
      },
      {
        q: 'DruzheはClaude in Chromeと何が違いますか？',
        a: 'どちらもログイン済みのあなたのChromeを操作します。DruzheはClaudeに限らずどのMCPエージェントでも使えます。すべての操作を確認するのではなく、送信リクエストを保留して実際の値を見せます。モデルはあなたの個人情報を見ません。完了したタスクはモデル呼び出しゼロのフローとして再実行できます。[詳しい比較](/compare/claude-in-chrome/)。',
      },
      {
        q: 'DruzheはCAPTCHAを解きますか？',
        a: 'いいえ。CAPTCHAが表示されると、Druzheはそのタブを前面に出し、Chromeの通知であなたに知らせます。あなたが解けば、実行は自動で再開します。',
      },
      {
        q: 'Windowsで使えますか？',
        a: 'ネイティブには対応していません。DruzheはmacOSとLinuxで動作します。',
      },
      {
        q: '拡張機能はChromeウェブストアにありますか？',
        a: '掲載は審査待ちです。それまではリポジトリから拡張機能をビルドし、`chrome://extensions` からパッケージ化されていない拡張機能として読み込んでください。手順は[インストールガイド](/docs/install/)にあります。',
      },
      {
        q: '確認なしで支払いや投稿をすることはありますか？',
        a: 'いいえ。支払い、投稿、フォームなどデータを送るリクエストはすべて、あなたが承認するまで保留され、デフォルトはDeny（拒否）です。私たちのベンチでは、承認する人がいない状態で、5つのホストを通じて公開リクエストがサイトに届いたのは10回中0回でした。Claude in Chromeは2回中2回公開しました。',
      },
    ],
    cta: {
      title: '次のWeb作業で試してみましょう',
      body: 'インストールはコマンド1つ。オープンソース、Apache-2.0、Rustコア。',
    },
  },
};
