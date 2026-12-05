import type { DocsContent } from './types.ts';

// Translation of docs.en.ts. Keep commands, code, ids, links and dateModified identical to English.

const UPDATED = '2026-12-04';
const TOC = 'このページの内容';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_JA: DocsContent = {
  install: {
    navLabel: 'インストール',
    toc: TOC,
    metaTitle: 'Druzheのインストール：macOS・Linuxと各エージェント · ドキュメント',
    metaDescription:
      'AIブラウザエージェントDruzheをHomebrew、スクリプト、npxでインストールし、Claude Code、Codex、Gemini CLI、Cursorを接続、Chrome拡張機能を追加する方法と、よくある問題の解決策。',
    ogImageAlt: 'Druzheのインストール、Druzheドキュメント',
    title: 'Druzheのインストール',
    lede: 'AIブラウザエージェントDruzheの導入は3ステップです。プログラムをインストールし、エージェントを接続し、Chrome拡張機能を追加します。ほとんどの人はコマンド1つとクリック1回で完了します。',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: '動作要件',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOSまたはLinux。** ネイティブのWindowsには対応していません。',
              '**Google Chrome**（Druzhe拡張機能用）。拡張機能がなくても、Chrome 144+なら直接接続できます。',
              '**エージェントアプリ**（Claude Code、Codex、Gemini CLI、Antigravity、Cursor、VS Code、または任意のMCPクライアント）、または[スタンドアロンモード](https://github.com/turman17/druzhe/blob/main/docs/standalone.md)用の自分のAPIキー。',
              '**Node.js**は、`npx` 経由で実行する場合のみ必要です。',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. プログラムをインストール',
        blocks: [
          { kind: 'p', text: '**macOS**（Homebrew）：' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux**、またはHomebrewのないmacOS：' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**Node.jsがあれば**インストールは不要で、どのコマンドもnpx経由で実行できます。' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. エージェントを接続',
        blocks: [
          {
            kind: 'p',
            text: 'インストーラーがDruzheのダッシュボードを開きます（`druzhe` を実行すればいつでも開き直せます）。Claude Code、Codex、Gemini CLI、Antigravityを見つけ、それぞれにDruzheのMCPサーバーとDruzheスキルを設定し、拡張機能用のネイティブホストをインストールして、**Connected to your agents**（エージェントと接続済み）と表示します。接続はそこからいつでも解除できます。',
          },
          { kind: 'p', text: 'ダッシュボードを使わない場合（スクリプトやサーバー向け）：' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'Druzheスキルは、組み込みのブラウザツールではなくDruzheを使うべきタイミングと、その使い方をエージェントに伝えます。エージェントを手動で接続する場合、`druzhe setup` は拡張機能用のネイティブホストだけをインストールします。',
          },
        ],
      },
      {
        id: 'agents',
        heading: 'エージェントを個別に手動で接続',
        blocks: [
          {
            kind: 'p',
            text: 'どのホストも同じコマンド `druzhe mcp` をstdio経由で起動します。Druzheサーバーが2つできてしまわないよう、クライアントごとに方法を1つだけ選んでください。',
          },
          { kind: 'p', text: '**Claude Code**（プラグインとして）：' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: 'またはMCPサーバーとして：' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex**：`codex plugin marketplace add turman17/druzhe`、または：' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: 'または `~/.codex/config.toml` に記述：' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI**：`gemini extensions install https://github.com/turman17/druzhe`、または：' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: 'または `~/.gemini/settings.json` に記述：' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**（リポジトリのチェックアウトから）：' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop。** macOSでは `~/Library/Application Support/Claude/claude_desktop_config.json` を編集し、アプリを再起動します。',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**CursorとVS Code。** [README](https://github.com/turman17/druzhe#start-locally)のインストールボタンを使うか、コマンド `druzhe`、引数 `["mcp"]` のサーバーを追加します。ほかのMCPクライアントも同じ方法で使えます。',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. Chrome拡張機能を追加',
        blocks: [
          {
            kind: 'p',
            text: 'Chromeウェブストアへの掲載は審査待ちです。それまでは[リポジトリ](https://github.com/turman17/druzhe)のチェックアウトから拡張機能をビルドし、パッケージ化せずに読み込んでください。',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: '`chrome://extensions` を開いてデベロッパーモードをオンにし、**パッケージ化されていない拡張機能を読み込む**を選んで `extension/dist` を指定します。',
          },
          {
            kind: 'p',
            text: '拡張機能はDruzheプログラムの有無を確認するセットアップページを開きます。見つからない場合は、お使いのシステム向けのインストールコマンドが表示されます。Druzheをインストールして連携すると、ページは自動で緑色になり、接続済みのエージェントと次にやることが表示されます。先に拡張機能をインストールし、残りの手順をそのページに案内してもらうこともできます。',
          },
        ],
      },
      {
        id: 'check',
        heading: '動作を確認する',
        blocks: [
          {
            kind: 'p',
            text: 'エージェントアプリを再起動し、読み取りだけの小さなタスクを頼みます。たとえば「news.ycombinator.comのトップ記事は何？」。Druzheは「Druzhe」タブグループに専用のタブを開き、小さなティール色のドックが実行中の内容をStop（停止）ボタンとともに表示します。',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: '次は実際の作業を試しましょう。たとえば「今週末、湖畔のキャビンを2名で予約して。1泊200ドル以内、私の情報で」。クリックでデータが送信されそうなときは確認を求められます。[承認と安全性](/docs/safety/)を参照してください。',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: '拡張機能を使わない場合',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 144+は直接操作できます。`chrome://inspect/#remote-debugging` を開いて一度だけ有効にすると、以降は新しい接続のたびにChromeが**許可**を求めます。`druzhe attach` で接続してタブを一覧表示し、`druzhe status` で接続状態を確認できます。',
          },
          { kind: 'p', text: '使い捨てのブラウザを使うなら、専用のプロファイルでChromeを起動し、そのポートに接続します。' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: '直接モードでは、Druzheが任意のタブを使えるかどうかは、拡張機能ではなく設定の `[chrome] any_tab` で決まります。',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: 'トラブルシューティング',
        blocks: [
          {
            kind: 'table',
            caption: 'よくある問題と解決策',
            head: ['問題', '解決策'],
            rows: [
              [
                'エージェントがDruzheを認識しない',
                '接続後にエージェントアプリを再起動してください。`druzhe connect --print` で登録内容を確認できます。',
              ],
              [
                'Claude Desktopがサーバーを起動できない',
                'アプリが `PATH` 上で `druzhe` を見つけられない場合は、コマンドに `druzhe` の絶対パスを指定してください。',
              ],
              ['Druzheが2つ表示される', 'クライアントごとに方法は1つだけにします。プラグインか `mcp add` のどちらかで、両方は使いません。'],
              [
                '拡張機能のセットアップページがグレーのまま',
                'プログラムをインストールしてから `druzhe` を実行してください（ネイティブホストだけなら `druzhe setup`）。',
              ],
              [
                '「Refused」：別のセッションがChromeを操作している',
                'Chromeを操作できるプロセスは1つだけです。実行中のダッシュボード（`druzhe ui`）や2つ目のMCPセッションは拒否されるので、もう一方を閉じてください。セッションを見守るには、開いている間に `druzhe ui` を実行します。',
              ],
              ['「stale ref」', 'refは次のスナップショットまたはページ遷移までしか有効ではありません。新しいスナップショットを取得してください。'],
              [
                '確認なしで操作が拒否された',
                '`confirm_timeout_secs`（デフォルト300）以内に誰も応答しないと、操作は拒否されます。ポップアップ、サイドパネル、またはダッシュボードで応答してください。',
              ],
              [
                'エージェントに承認が表示されない',
                '承認はダッシュボードのキューまたはホスト（MCP elicitation、Claude Codeで動作確認済み）に送られ、次にOSのダイアログ、最後にターミナルに送られます。',
              ],
            ],
          },
          {
            kind: 'p',
            text: '設定は `~/.config/browser-agent/`、データは `~/.local/share/browser-agent/` にあります（`BAGENT_CONFIG_DIR` と `BAGENT_DATA_DIR` で変更可能）。`druzhe config path` で場所を表示できます。',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: '安全性',
    toc: TOC,
    metaTitle: '承認と安全性：Druzheが保留するもの · ドキュメント',
    metaDescription:
      'AIブラウザエージェントDruzheが、データを送るリクエストを保留し、プロフィールの値をモデルから隠し、許可リストを使い、すべての試行を記録し、CAPTCHAをあなたに引き渡す仕組み。',
    ogImageAlt: '承認と安全性、Druzheドキュメント',
    title: '承認と安全性',
    lede: 'AIブラウザエージェントのDruzheは、あなたがログインしているブラウザで操作するため、何かが外に出る前に止まるよう設計されています。クリックは実行され、それによって送られるリクエストはあなたの承認を待ちます。',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: '要点',
        blocks: [
          {
            kind: 'list',
            items: [
              'http(s)のサイトのみ。許可リストを設定した場合はそのサイトのみ。',
              'クリックやキー入力は送信リクエストを保留したまま実行され、データを送るものはすべてあなたの承認を待ちます。',
              'プロフィールの値は、モデルからは見えないプレースホルダーに入力されます。',
              'すべての試行はローカルの監査ログに記録されます。',
              'CAPTCHAは解かずに、あなたに引き渡します。',
              'ダッシュボードと拡張機能のリレーはネットワーク上で待ち受けません。',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: '保留されるリクエスト',
        blocks: [
          {
            kind: 'p',
            text: 'Druzheがクリックやキー入力を行うと、その操作によるページの送信リクエストを保留します。読み取り（GET、HEAD、OPTIONS）はすぐに続行されます。データを送る最初のリクエスト（POST、フォーム送信、公開）は待機し、送信前に**メソッド、サイト、実際の値が入ったすべてのフィールド**を確認できます。パスワードやトークンに類するフィールドは非表示のままです。**デフォルトはDeny**（拒否）です。拒否するか応答がなければ、何も送信されません（「クリックは実行されたが、何も送信されなかった」）。',
          },
          {
            kind: 'p',
            text: '応答は、拡張機能のポップアップやサイドパネル（Druzheのアイコンが琥珀色になります）、ダッシュボード、Claude、またはOSのダイアログで行えます。最初の応答が採用され、ほかは閉じます。`confirm_timeout_secs`（デフォルト300秒）以内に誰も応答しないと、操作は拒否されます。',
          },
          {
            kind: 'note',
            text: 'リクエストを保留できないため、実行**前**に確認する操作もあります。新しいタブを開く送信、Service Workerが制御するページ、フォーカス先が不明なキー入力、そしてすべてのファイルアップロードです。',
          },
        ],
      },
      {
        id: 'learned',
        heading: '学習する承認',
        blocks: [
          {
            kind: 'p',
            text: 'Druzheはどのボタンが重要かを学習します。何も送信しなかったクリック（プレビューやメニューを開いただけ）は、そのサイトで安全なものとして記憶され、次回からは自由に実行されます。データを送ったクリックは引き続き確認され、その際に前回何を送ったかが表示されます。',
          },
          {
            kind: 'p',
            text: '**Always allow on this site**（このサイトでは常に許可）や**Always ask**（常に確認）にチェックを入れることもできます。Druzheが記憶している内容はSettings（設定）に一覧表示されます。',
          },
        ],
      },
      {
        id: 'profile',
        heading: 'プロフィールのプレースホルダー',
        blocks: [
          {
            kind: 'p',
            text: 'あなたの個人情報は、設定ディレクトリの `profile.toml` に保存されます。モデルに見えるのは `{{profile.email}}` のようなプレースホルダーだけで、実際の値は操作の実行時にDruzheが入力します。プレースホルダーがURL内で展開されることはなく、ページの出力はプレースホルダーにマスクし直されます。',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: '`origins` に紐付けたキーは、そのサイトでのみ入力されます。`origins` のないキー、またはそれ以外のサイトでの使用は、サイトごとに一度だけ確認されます。',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: '許可リストとアップロード',
        blocks: [
          {
            kind: 'p',
            text: '許可されるのはhttp(s)のURLだけです。`about:blank` は許可リストが未設定の場合のみ許可されます。許可リストと、アップロードで読み取れるフォルダーは `config.toml` で設定します。',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: 'パターンは `example.com`（そのホスト）、`*.example.com`（サブドメイン。ルートドメインは含まない）、または完全なオリジンです。`druzhe run` と `druzhe flow run` では、`--allow ORIGIN,...` で1回の実行だけを制限することもできます。',
          },
        ],
      },
      {
        id: 'tabs',
        heading: '使用できるタブ',
        blocks: [
          {
            kind: 'p',
            text: 'Druzheは「Druzhe」タブグループに専用のタブを開き、閉じるのは自分で開いたタブだけです。あなたのタブを使うのは、ポップアップからそのタブを割り当てたとき、または**Any tab**をオンにしたときだけです。これは拡張機能が強制するため、モデルが変更することはできません。操作を引き継ぐこともできます。Druzheが待機している間にサイドパネルから自分でページを操作し、終わったら戻します。',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHA',
        blocks: [
          {
            kind: 'p',
            text: 'DruzheはCAPTCHAを解きません。CAPTCHAが表示されるとタブを前面に出し、あなたに知らせます。Chromeの通知（「Druzhe needs you: solve the check on <site>」）、琥珀色のアイコンとポップアップの**Go to tab**（タブに移動）、そしてダッシュボードのバナーです。あなたが解くとDruzheがそれを検知し、自動で再開します。待機時間は最大5分です。',
          },
        ],
      },
      {
        id: 'audit',
        heading: '監査ログ',
        blocks: [
          {
            kind: 'p',
            text: 'すべての試行とその結果は、データディレクトリ（デフォルトは `~/.local/share/browser-agent/`）の `audit.jsonl` に追記され、あなただけが読み取れます（モード0600）。プロフィールの値はプレースホルダーとして記録されます。',
          },
        ],
      },
      {
        id: 'local',
        heading: 'ローカルサービスとページ内容',
        blocks: [
          {
            kind: 'list',
            items: [
              '**ダッシュボード。** `druzhe ui` は127.0.0.1でのみ待ち受け、正確な `Host` と、起動のたびに新しくなるBearerトークンを必要とします。書き込みにはさらに同一ホストの `Origin` が必要です。レスポンスには厳格なCSP、`X-Frame-Options: DENY`、`nosniff` が付きます。',
              '**拡張機能のリレー。** ChromeはDruzhe拡張機能に対してのみネイティブホストを起動し、ネイティブホストはモード0600のUnixソケットでプログラムと通信します。ネットワークポートもペアリング用のシークレットもありません。',
              '**ループバック。** エージェントがダッシュボードやリレーのポートに接続したり、読み取ったり、操作したり、遷移したりすることはありません。',
              '**ページ内容**（スナップショット、テキスト、タブのタイトル、Webの検索結果）は、ランダムな「信頼できないコンテンツ」マーカーで囲まれるため、モデルはそれを指示ではなくデータとして扱います。',
            ],
          },
          {
            kind: 'p',
            text: '設計の全体はリポジトリの[安全性に関するノート](https://github.com/turman17/druzhe/blob/main/docs/safety.md)にあります。どのデータがどこに送られるかは[プライバシーポリシー](/privacy/)をご覧ください。',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: 'フロー',
    toc: TOC,
    metaTitle: 'フロー：ブラウザ作業をモデル呼び出しゼロで再実行',
    metaDescription:
      'AIブラウザエージェントDruzheで完了したタスクをフローとして保存し、モデル呼び出しゼロで再実行。変数を渡し、毎時・毎日のスケジュールを設定し、JSONでエクスポート・インポートできます。',
    ogImageAlt: 'フローとスケジュール、Druzheドキュメント',
    title: 'フローとスケジュール',
    lede: 'AIブラウザエージェントDruzheでは、完了したタスクをフローとして保存できます。再実行ではモデルを呼び出さないため、繰り返しにトークンはかからず、承認はこれまでどおりあなたを待ちます。',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: 'フローとは',
        blocks: [
          {
            kind: 'p',
            text: 'フローは、名前の付いたステップのリストです。各ステップには、操作内容、要素を再び見つけるための複数の手がかり（ロールと名前、ラベル、近くのテキスト、CSS、XPath）、`%var%` パラメーター、そして事後条件（操作後にページがどうなっているべきか）が保存されます。フローはDruzheのデータディレクトリ内のSQLiteにローカル保存されます。',
          },
          {
            kind: 'p',
            text: 'すべてのステップが事後条件をチェックするため、失敗したクリックが成功として数えられることはなく、きちんと検出されます。',
          },
        ],
      },
      {
        id: 'save',
        heading: 'フローを保存する',
        blocks: [
          {
            kind: 'p',
            text: '完了したタスクごとに、実行内容、ステップ、時間とコスト、保存先のフローをまとめた概要が表示されます。エージェントからは、`flow_save` ツールがセッションで記録された操作を保存します。`vars` で指定した入力値は `%name%` プレースホルダーになります。既存の名前に上書き保存するには、`overwrite: true` とそのフローの `version` が必要です。',
          },
          {
            kind: 'p',
            text: 'スタンドアロンモードでは、`--flow NAME` が両方の役割を果たします。そのフローが合えばDruzheが再実行し、合わなければタスクを実行してその名前で保存します。',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: 'モデル呼び出しゼロで再実行',
        blocks: [
          {
            kind: 'p',
            text: 'フローは、ダッシュボード（`druzhe ui`）、サイドパネル、エージェント（`flow_list`、`flow_run`）、またはCLIから実行できます。',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: '再実行ではAIプロバイダーを呼び出しません。ガードは引き続き動作し、データを送るステップは通常の実行とまったく同じようにあなたの承認まで保留されます。',
          },
          {
            kind: 'p',
            text: '**サイトが変わったとき。** あるステップの事後条件が失敗した場合、修復されるのはそのステップだけです。エージェントからは、`flow_run` が新しいスナップショットとともに `needs_heal` を返し、`flow_heal` が壊れたステップを置き換えます。この修復はフローのバージョンと照合され、新しいバージョンとして保存されます。',
          },
        ],
      },
      {
        id: 'variables',
        heading: '変数',
        blocks: [
          {
            kind: 'p',
            text: '変数はフローのステップ内の `%name%` プレースホルダーで、`--var name=value` で値を渡します（変数ごとに繰り返し指定します）。検索語、日付、名前など、実行ごとに変わるものに使います。個人情報には、モデルから見えない `{{profile.email}}` のようなプロフィールのプレースホルダーを使いましょう。[承認と安全性](/docs/safety/)を参照してください。',
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'スケジュール',
        blocks: [
          {
            kind: 'p',
            text: 'フローのスケジュールは、ダッシュボードまたはサイドパネルのフローライブラリから設定します。スケジュールはフローのデータベースと同じ場所の `flows.toml` に保存されます。',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly` は毎時0分に、`daily HH:MM` は毎日その現地時刻に実行されます。',
              'Druzheのデーモンが、時刻になったフローをモデル呼び出しゼロで再実行します。各枠の実行は最大1回で、デーモンが動いていない間に過ぎた枠はスキップされます。',
              'スケジュール実行でも、何かを送信する前にはあなたの承認を待ちます。',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: 'エクスポートとインポート',
        blocks: [
          { kind: 'p', text: 'フローはJSONにエクスポートできるため、リポジトリで管理したり、別のコンピューターに移したりできます。' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: 'ダッシュボードとサイドパネルからもフローをエクスポート・インポートできます。' },
        ],
      },
    ],
  },
};
