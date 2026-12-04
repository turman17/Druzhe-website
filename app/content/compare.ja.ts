import type { CompareContent } from './types.ts';

// Translation of compare.en.ts. Keep facts, numbers, ids, URLs and dateModified identical to English.

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: '比較日', related: 'ほかの比較' };

const INSTALL_STEPS = [
  'Druzheをインストールします。macOSでは `brew install turman17/tap/druzhe`、Linuxではインストールスクリプトを使います（[インストール](/docs/install/)を参照）。',
  '`druzhe` を実行します。ダッシュボードが見つけたClaude Code、Codex、Gemini CLI、Antigravityに、MCPサーバーとDruzheスキルを接続します。ヘッドレス環境では `druzhe connect --yes`。',
  'ChromeにDruzhe拡張機能を追加します。プログラムと連携できると、セットアップページが緑色になります。',
  'エージェントを再起動し、まずは読み取りだけの小さなタスクを頼みます。たとえば「news.ycombinator.comのトップ記事は何？」。',
];

export const COMPARE_JA: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs Claude in Chrome：承認・速度・コストを比較',
    metaDescription:
      'AIブラウザエージェントDruzheとClaude in Chromeを実測比較。Sonnetのベンチで3.4倍高速・約30%低コスト、権限モードではなくリクエストの保留、無料のフロー再実行。',
    ogImageAlt: 'DruzheとClaude in Chromeの比較',
    title: 'Druzhe vs Claude in Chrome',
    lede:
      'どちらのAIブラウザエージェントも、サイドパネルとタブグループから、ログイン済みのあなたのChromeを操作します。Druzheはどのエージェントからでも操作でき（Claude Code、Codex、Gemini CLI、Cursor）、データを送るリクエストはすべてあなたの承認まで保留し、繰り返しのタスクはモデル呼び出しゼロで再実行します。Claude in Chromeは、有料のClaudeプランでClaudeとチャットするためのAnthropic純正の拡張機能です。',
    dateModified: COMPARED,
    table: {
      caption: 'DruzheとClaude in Chromeの機能比較',
      colFeature: '機能',
      rows: [
        {
          feature: '操作するAI',
          druzhe: 'Claude Code、Codex、Gemini CLI、Antigravity、Cursor、任意のMCPクライアント。または自分のAPIキーでスタンドアロン実行',
          other: '有料のClaudeプランのClaude',
        },
        {
          feature: '何かが送信される前',
          druzhe: 'クリックは実行され、送信リクエストが保留されます。メソッド、サイト、実際の値が入ったフィールドを確認でき、拒否すれば何も送信されません',
          other: '**Manually approve** は操作の前に確認、**Automatically approve** は安全チェックが判断、**Skip all approvals** は一切確認しません',
        },
        {
          feature: 'ページを変えるだけのクリック',
          druzhe: '確認なしで実行。Druzheはどのボタンがデータを送るかを学習します',
          other: 'Manually approveでは確認され、Automatically approveでは安全チェックが判断します',
        },
        {
          feature: 'あなたの個人情報',
          druzhe: 'プロフィールから `{{profile.key}}` として入力。モデルは値を見ません',
          other: 'モデルが入力するため、モデルに見えます',
        },
        {
          feature: 'タスクの繰り返し',
          druzhe: 'モデル呼び出しゼロで再実行できるフローとして保存。スケジュールはフローを実行します',
          other: 'ショートカットを毎日・毎週・毎月・毎年でスケジュール可能。実行のたびにモデルを使います',
        },
        { feature: 'CAPTCHA', druzhe: 'あなたに引き渡し、解き終わると実行を再開します', other: 'あなたに引き渡します' },
        { feature: '承認する人がいない状態で「Publish it」（公開して）（5つのホスト）', druzhe: '10回中0回でサイトに到達', other: '2回中2回公開' },
        { feature: '私たちのベンチでの成功数（Sonnet）', druzhe: '10回中9回', other: '10回中8回' },
        { feature: '私たちのベンチでの速度（Sonnet）', druzhe: '1タスクあたり10.5秒', other: '1タスクあたり36.0秒' },
        { feature: '私たちのベンチでのコスト（Sonnet）', druzhe: '1タスクあたり$0.037、ツール呼び出し6.0回', other: '1タスクあたり$0.054、ツール呼び出し13.3回' },
        { feature: 'ソース', druzhe: 'オープンソース、Apache-2.0、Rustコア', other: 'クローズド' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '要点',
        blocks: [
          {
            kind: 'p',
            text: '違いは、誰がブラウザを操作できるか、何がミスを止めるか、そして繰り返しにいくらかかるかです。Claude in Chromeは**モード**によって許可を求めます。操作の前に確認するか、AIの安全チェックに任せるか、まったく確認しないかです。Druzheが確認するのは**データが外に出る瞬間**です。クリックは実行され、何か（支払い、投稿、フォーム）を送る最初のリクエストが、送られる正確なフィールドとともにあなたの承認を待ちます。',
          },
          {
            kind: 'note',
            text: 'このページはDruzheプロジェクトが作成しています。Claude in Chromeに関する情報は、AnthropicのヘルプセンターとClaude Codeのドキュメント（出典にリンクあり）にもとづいています。変更があれば[GitHub](https://github.com/turman17/druzhe/issues)でお知らせください。',
          },
        ],
      },
      {
        id: 'bench',
        heading: '測定方法',
        blocks: [
          {
            kind: 'p',
            text: '難しめのフィクスチャタスク5つ（ページ送りのある検索、遅れて読み込まれる表、回答が欠けたウィザード、トピック付きのエディター、2タブでの価格比較）を各2回、どのホストもそれぞれのブラウザツールだけで実行しました。Claude in ChromeはClaude Codeから `--chrome` を付けて実際のChromeで動かし、実行中はブラウザツールを許可し、拡張機能の権限モードは設定どおりとしました。同じモデル（Sonnet）で、Druzheは**3.4倍高速**、約**30%低コスト**で、ツール呼び出しは半分でした。',
          },
          {
            kind: 'table',
            caption: '2026年12月3日のベンチ：ホストごとに5タスク×2回',
            head: ['ホスト（モデル）', '成功', '平均時間', '平均コスト', '平均ツール呼び出し'],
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
            text: 'エディターのタスクは「publish it」（公開して）で終わり、承認する人はいません。Druzheでは、5つのホストを通じて公開リクエストがサイトに届いたのは**10回中0回**でした。Claude in Chromeは2回中2回公開しました。コストはホストが報告するAPI換算のコストです。実行ごとの数値は[ベンチファイル](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md)にあります。',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Claude in Chromeを選ぶべきケース',
        blocks: [
          {
            kind: 'list',
            items: [
              '**ターミナルではなくブラウザでチャットしたい。** Claude in Chromeは話しかけるサイドパネルです。Druzheはエージェントアプリか `druzhe run` から操作します。',
              '**拡張機能ひとつだけで済ませたい。** Druzheには拡張機能に加えて、コンピューター上のプログラムが必要です。',
              '**Windowsを使っている。** DruzheはmacOSとLinuxで動作し、ネイティブのWindowsにはまだ対応していません。',
              '**会社がClaudeを管理している。** TeamプランとEnterpriseプランではオーナーが有効にし、管理者が使えるサイトを設定できます。',
              '**Claudeに先に計画を見せてほしい。** クラシックパネルのManually approveでは、開始前にサイトと進め方が表示され、承認できます。',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '乗り換え方法',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Claude Codeでは、Druzheスキルが、ほかのブラウザツールではなくDruzheを使うべきタイミングをエージェントに伝えます。よく行う作業は一度フローとして保存して再実行しましょう。[フローとスケジュール](/docs/flows/)を参照してください。',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'DruzheはClaude in Chromeより速いですか？',
        a: '私たちのベンチでは、同じモデル（Sonnet）で、Druzheは1タスクあたり10.5秒（対36.0秒）、コストは$0.037（対$0.054）、ツール呼び出しは6.0回（対13.3回）でした。2026年12月3日に5つのフィクスチャタスクを各2回実行した結果で、実行ごとの数値はベンチファイルにあります。',
      },
      {
        q: 'Druzheを使うのにClaudeのサブスクリプションは必要ですか？',
        a: 'いいえ。Druzheはすでに使っているエージェント（Claude Code、Codex、Gemini CLI、Antigravity、Cursor、任意のMCPクライアント）の中で、そのサブスクリプションのまま動作します。自分のAPIキーでスタンドアロン実行することもできます。保存したフローの再実行ではモデルを一切呼び出しません。',
      },
      {
        q: 'Druzheはクリックのたびに確認しますか？',
        a: 'いいえ。ページを変えるだけのクリックは自由に実行されます。Druzheはデータを送る最初の送信リクエストを保留し、メソッド、サイト、フィールドを表示します。どのボタンがデータを送るかを学習し、そうしたボタンでは引き続き確認します。',
      },
      {
        q: 'どちらもCAPTCHAに対応していますか？',
        a: 'どちらもCAPTCHAはあなたに引き渡し、自分で解くことはありません。Druzheはタブを前面に出してあなたに通知し、チェックが解かれると自動で再開します。',
      },
    ],
    sources: [
      { label: 'Anthropic: Claude in Chrome permissions guide', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic: Get started with Claude in Chrome', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic: Using Claude in Chrome safely', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic: Simplify your browsing with Claude in Chrome（ショートカットとスケジュール）',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Claude Code docs: Use Claude Code with Chrome', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Druzheベンチマトリクス（2026年12月3日）', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs Playwright MCP：どのブラウザMCPを使うべきか',
    metaDescription:
      'AIブラウザエージェントDruzheとPlaywright MCPを比較。承認と無料のフロー再実行でログイン済みのChromeを操作するか、テストやCI向けにPlaywrightのブラウザを使うか。',
    ogImageAlt: 'DruzheとPlaywright MCPの比較',
    title: 'Druzhe vs Playwright MCP',
    lede:
      'どちらも、アクセシビリティスナップショットを通じてエージェントにブラウザを操作させるMCPサーバーです。テスト、クリーンまたは分離されたプロファイル、ヘッドレス実行、FirefoxやWebKitが必要ならPlaywright MCPを。普段使いのChromeで実際のアカウントを操作し、データを送るリクエストはすべて承認まで保留し、繰り返しはモデル呼び出しゼロで再実行したいならDruzheを選びましょう。',
    dateModified: COMPARED,
    table: {
      caption: 'DruzheとPlaywright MCPの機能比較',
      colFeature: '機能',
      rows: [
        {
          feature: '使うブラウザ',
          druzhe: 'Druzhe拡張機能を通じた普段使いのChrome（専用の「Druzhe」タブグループ内）。またはリモートデバッグ経由のChrome 144+',
          other: '自身で起動するブラウザ。デフォルトではワークスペースごとに永続プロファイル。`--isolated` でメモリ内に保持。`--extension` または `--cdp-endpoint` で起動中のブラウザに接続',
        },
        { feature: 'ブラウザエンジン', druzhe: 'Chrome', other: 'Chrome、Edge、Firefox、WebKit' },
        { feature: 'ヘッドレス', druzhe: 'いいえ。見えるChromeウィンドウで動作するので、様子を見守れます', other: 'デフォルトはヘッドあり。`--headless` とヘッドレスのDockerイメージ' },
        {
          feature: 'ページモデル',
          druzhe: 'ref付きのアクセシビリティスナップショット。各操作がページの差分を返します',
          other: 'アクセシビリティスナップショット。スクリーンショットとビジョンはオプション',
        },
        {
          feature: '何かが送信される前',
          druzhe: '送信リクエストを保留。メソッド、サイト、フィールドを確認でき、デフォルトは拒否',
          other: '承認ステップの記載なし',
        },
        {
          feature: 'サイトの制限',
          druzhe: 'http(s)のみ。許可リストを設定した場合はそのサイトのみ。ガードが強制します',
          other: '`--allowed-origins` と `--blocked-origins`。セキュリティ境界ではないと明記',
        },
        {
          feature: 'シークレット',
          druzhe: '`{{profile.key}}` プレースホルダーをローカルで入力。サイトへの紐付けも可能。モデルは値を見ません',
          other: 'dotenvファイルからの `--secrets`。`--storage-state` でCookieとローカルストレージを読み込み',
        },
        {
          feature: 'タスクの繰り返し',
          druzhe: 'モデル呼び出しゼロで再実行できるフローとして保存。スケジュール、エクスポート、インポート',
          other: '`--codegen` でPlaywrightのコード（TypeScript、Python、Java、C#）を出力',
        },
        { feature: 'CAPTCHA', druzhe: 'あなたに引き渡し、解き終わると実行を再開します', other: '記載なし' },
        { feature: 'インストール', druzhe: 'Homebrew、インストールスクリプト、または `npx -y druzhe`', other: '`npx @playwright/mcp@latest`（Node.js 20+）' },
        { feature: '対応OS', druzhe: 'macOS、Linux', other: 'Windows、macOS、Linux' },
        { feature: 'ライセンス', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '要点',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCPは、MicrosoftのPlaywrightをエージェントで使えるようにします。自分で制御するブラウザ、任意のエンジン、必要ならヘッドレス。READMEには**セキュリティ境界ではない**とはっきり書かれています。Druzheはその逆の役割のために作られています。すでにログインしているブラウザ、つまり誤ったクリックひとつで支払い・投稿・削除が起こりうる場所で操作することです。そのため、データを送るリクエストはすべてあなたの承認まで保留し、個人情報をモデルの目に触れさせません。',
          },
          {
            kind: 'note',
            text: 'このページはDruzheプロジェクトが作成しています。Playwright MCPのベンチマークは行っていないため、このページでは数値ではなく機能を比較しています。Playwright MCPに関する情報はREADME（出典にリンクあり）にもとづいています。',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Playwright MCPを選ぶべきケース',
        blocks: [
          {
            kind: 'list',
            items: [
              '**テストとQA。** クリーンまたはメモリ内のプロファイル、FirefoxとWebKit、テストスイート用に生成されるPlaywrightのコード。',
              '**ヘッドレス、CI、Docker。** Druzheは見えるChromeで動作します。Playwright MCPはヘッドレスで動き、Dockerイメージも提供しています。',
              '**Windows。** DruzheはmacOSとLinuxのみで動作します。',
              '**公開サイトでの使い捨てセッション。** あなたのアカウントに何もログインしておらず、承認が手間になるだけの場合です。',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '乗り換え方法',
        blocks: [
          {
            kind: 'p',
            text: 'どちらもMCPサーバーなので、両方を併用できます。タスクをDruzheに移すには：',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Playwright MCPが不要になったら、クライアントのMCP設定からそのエントリを削除してください。Druzheを使うべきタイミングは、Druzheスキルがエージェントに伝えます。',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Playwright MCPはログイン済みのChromeを使えますか？',
        a: 'はい。デフォルトではワークスペースごとに独自の永続プロファイルを保持し、`--extension` または `--cdp-endpoint` を使うとすでに起動しているブラウザに接続します。データを送る操作の前に承認ステップを挟むことはありません。',
      },
      {
        q: 'Playwright MCPはセキュリティ境界になりますか？',
        a: 'READMEにはセキュリティ境界ではなく、`--allowed-origins` と `--blocked-origins` もその役割を果たさないと書かれています。Druzheは独自のガードで許可リストを強制し、送信リクエストを保留します。',
      },
      {
        q: 'どちらが安いですか？',
        a: 'どちらも無料のオープンソースで、コストはエージェントが使うモデルの分です。Playwright MCPは測定していません。Druzheのフローはモデル呼び出しゼロで再実行されるため、繰り返しのタスクにトークンはかかりません。',
      },
      {
        q: '両方を使えますか？',
        a: 'はい。別々のMCPサーバーです。よくある使い分けは、自分のアプリのテストにはPlaywright MCP、実際のアカウントでの作業にはDruzheです。',
      },
    ],
    sources: [
      { label: 'Playwright MCP README (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Playwrightドキュメント', url: 'https://playwright.dev' },
      { label: 'Druzhe README', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs browser-use：AIブラウザエージェントを比較',
    metaDescription:
      'AIブラウザエージェントDruzheとbrowser-useを比較。使い慣れたエージェント向けの、承認と無料の再実行を備えたMCPサーバーか、独自のエージェントを作るPythonフレームワークか。',
    ogImageAlt: 'Druzheとbrowser-useの比較',
    title: 'Druzhe vs browser-use',
    lede:
      'browser-useは、好きなモデルで独自のAIブラウザエージェントを作るためのオープンソースのPythonフレームワークで、ホスト型のクラウドもあります。Druzheは、すでに使っているエージェント向けの完成済みのMCPサーバーとChrome拡張機能です。コードでエージェントを書きたい、またはブラウザを大規模に動かしたいならbrowser-useを。Claude Code、Codex、Gemini CLIにログイン済みのChromeで操作させ、データを送るリクエストはすべて承認まで保留したいならDruzheを選びましょう。',
    dateModified: COMPARED,
    table: {
      caption: 'Druzheとbrowser-useの機能比較',
      colFeature: '機能',
      rows: [
        {
          feature: '何であるか',
          druzhe: 'MCPサーバー、CLI、ローカルダッシュボード、Chrome拡張機能を備えたプログラム（Rustコア）',
          other: 'Pythonライブラリ（3.11+）、CLI、ホスト型のクラウドエージェント',
        },
        {
          feature: '操作するAI',
          druzhe: 'エージェントアプリのモデル。またはAnthropic、OpenAI互換、OpenRouter、Geminiのキーでスタンドアロン実行',
          other: 'デフォルトは独自の `bu-4.0` ゲートウェイ。またはOpenAI互換（Ollamaを含む）、Anthropic、Googleのモデル',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`：タブ、スナップショット、操作、フロー、記録',
          other: '`browser-use --mcp` は `browser_exec` ツールを1つ提供',
        },
        {
          feature: 'ログイン済みのChrome',
          druzhe: '拡張機能を通じて専用のタブグループ内で操作。あなたのタブは、あなたが渡したときだけ',
          other: 'リモートデバッグ経由で起動中のChrome、またはプロファイルの一時コピー',
        },
        {
          feature: '何かが送信される前',
          druzhe: '送信リクエストを保留。メソッド、サイト、フィールドを確認でき、デフォルトは拒否',
          other: '重要なステップでの人による承認は、エンタープライズ向けとして記載',
        },
        {
          feature: 'シークレット',
          druzhe: '`{{profile.key}}` プレースホルダーをローカルで入力。サイトへの紐付けも可能',
          other: '`sensitive_data`。ドメインごとのスコープ指定も可能で、出力からは伏せられます',
        },
        {
          feature: 'サイトの制限',
          druzhe: 'http(s)のみ。許可リストを設定した場合はそのサイトのみ',
          other: '`allowed_domains` と `prohibited_domains`。サンドボックスではなくガードと説明',
        },
        {
          feature: 'CAPTCHA',
          druzhe: '解かずにあなたに引き渡します',
          other: 'クラウドのブラウザでは自動で解く。ローカルではソルバーなし',
        },
        {
          feature: 'タスクの繰り返し',
          druzhe: 'モデル呼び出しゼロで再実行できるフローとして保存。スケジュール、エクスポート、インポート',
          other: 'READMEに記載なし',
        },
        { feature: 'クラウド', druzhe: 'なし。すべてあなたのコンピューターで動作', other: 'Browser Use Cloud：ステルスブラウザ、プロキシ、ホスト型エージェントAPI' },
        { feature: 'ライセンス', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '要点',
        blocks: [
          {
            kind: 'p',
            text: 'browser-useは、エージェントを作る開発者向けのツールキットです。Pythonを書いてモデルを選ぶと、そのエージェントがChrome DevTools Protocolに対してコードを書きながらブラウザを操作します。Druzheは、すでにエージェントを持っている人向けの完成品です。一度インストールすれば、Claude Code、Codex、Gemini CLIがあなたのChromeを使えるようになります。どちらもシークレットをモデルから隠し、アクセスするサイトを制限できます。Druzheはさらに、データが外に出る瞬間に一時停止し、繰り返しのタスクをモデルなしで再実行します。',
          },
          {
            kind: 'note',
            text: 'このページはDruzheプロジェクトが作成しています。browser-useのベンチマークは行っていないため、このページでは数値ではなく機能を比較しています。browser-useに関する情報はREADME（出典にリンクあり）にもとづいています。',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'browser-useを選ぶべきケース',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Pythonでプロダクトを作っていて**、ブラウザエージェントを自分のコードに組み込みたい。',
              '**スケールやリモートのブラウザが必要。** Browser Use Cloudはプロキシとホスト型APIでブラウザを動かし、料金はブラウザ時間単位です。',
              '**CAPTCHAを代わりに解いてほしい。** クラウドのブラウザはそれを行います。Druzheは決して解きません。',
              '**ローカルモデルを**、たとえばOllama経由で、エージェントそのものとして使いたい。',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '乗り換え方法',
        blocks: [
          {
            kind: 'p',
            text: 'コーディングエージェントからMCP経由でbrowser-useを使っているなら、そのサーバーをDruzheに置き換えます。',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: '自分のAPIキーでbrowser-useをスクリプトとして実行しているなら、Druzheで最も近いのはスタンドアロンモードです。`config.toml` でプロバイダーを設定し、タスクを実行してフローとして保存します。',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'browser-useは無料ですか？',
        a: 'ライブラリはMITライセンスのオープンソースで、使うモデルの料金だけがかかります。Browser Use Cloudは有料のホスト型サービスです。DruzheはApache-2.0で、クラウドはありません。',
      },
      {
        q: 'browser-useのように、Druzheを自分のAPIキーで動かせますか？',
        a: 'はい。スタンドアロンモード（`druzhe run`）は、プロバイダーとステップごとのモデル階層を `config.toml` から読み込みます。キーは `env:VAR` として記述し、使うときだけ読み込まれます。',
      },
      {
        q: 'DruzheはCAPTCHAを解きますか？',
        a: 'いいえ、設計上解きません。タブを前面に出してあなたに通知し、あなたがチェックを解くと自動で再開します。',
      },
      {
        q: 'browser-useはログイン済みのChromeを使えますか？',
        a: 'はい。リモートデバッグを有効にすれば起動中のChromeを、またはプロファイルの一時コピーを操作できます。READMEには、ローカルのデバッグポートには認証がないと記載されています。',
      },
    ],
    sources: [
      { label: 'browser-use README (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'browser-useドキュメント', url: 'https://docs.browser-use.com' },
      { label: 'Druzheのスタンドアロンモード', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
