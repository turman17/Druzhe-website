import type { PrivacyPage } from './types.ts';

// Translation of privacy.en.ts; keep the meaning identical and dateModified equal to the English one.
export const PRIVACY_JA: PrivacyPage = {
  metaTitle: 'プライバシーポリシー · Druzhe',
  metaDescription:
    'AIブラウザエージェントDruzheのChrome拡張機能が扱うデータ、その送信先（あなたのコンピューター上のDruzheプログラムのみ）、そしてDruzheがあなたのデータで決して行わないことを説明します。',
  ogImageAlt: 'Druzheのプライバシーポリシー',
  title: 'プライバシーポリシー',
  lede: 'Druzheはあなた自身のコンピューターで動くAIブラウザエージェントです。Chrome拡張機能はそのChrome側の部分で、同じマシン上のDruzheプログラムが、あなたが許可したタブを読み取り、操作できるようにします。',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: '拡張機能が扱うもの',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use**（Druzheが使えるタブのページ内容。Druzheが開いたタブ、あなたが割り当てたタブ、または「Any tab」をオンにした場合はすべてのタブ）：エージェントがタスクに必要とするアクセシビリティツリー、テキスト、スクリーンショット、ネットワークリクエスト。Chromeのdebugger APIを通じて取得します。',
            '**Requests held for your approval**（承認のために保留されたリクエスト）：操作によって送信されるリクエストのメソッド、アドレス、読み取れるフォームフィールド。送信前にあなたに表示されます。プロフィールの値はマスクされ、パスワードやトークンに類するフィールドは非表示になります。',
            '**Settings**（設定）：「Any tab」スイッチ（`chrome.storage.local`）と、あなたが割り当てたタブ（`chrome.storage.session`、Chromeを閉じると消去）。',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: 'データの送信先',
      blocks: [
        {
          kind: 'p',
          text: 'すべての送信先は1か所だけです。Chromeのネイティブメッセージング（ネットワークではなくローカルのパイプ）を通じた、あなたのコンピューター上のDruzheプログラムです。拡張機能が独自にネットワークリクエストを行うことはなく、アナリティクスもなく、私たちには何も送信しません。',
        },
        { kind: 'p', text: 'その後Druzheプログラムが何をするかは、実行方法によって異なります。' },
        {
          kind: 'list',
          items: [
            '**Claude、Codex、ChatGPT、Gemini（MCP）の中で使う場合**：エージェントが読んだページ内容は、会話の一部としてそのAIプロバイダーに送られ、各社の規約とあなたのアカウントのもとで扱われます。',
            '**自分のAPIキーでスタンドアロン実行する場合**：ページ内容は、あなたが設定したモデルプロバイダーに送られます。',
            '**保存したフローを再実行する場合**：AIプロバイダーは呼び出されません。',
          ],
        },
        {
          kind: 'p',
          text: 'フロー、実行履歴、監査ログ、プロフィールの値は、あなたのコンピューター上のDruzheのデータディレクトリに保存されます。プロフィールの値がモデルに見せられることはなく、Druzheがローカルで入力します。',
        },
      ],
    },
    {
      id: 'never',
      heading: '決して行わないこと',
      blocks: [
        {
          kind: 'list',
          items: [
            'あなたのデータを販売・共有すること、広告や与信判断に使うこと。',
            'あなたが許可していないタブで操作すること。',
            '事前の確認なしに送信、公開、支払い、削除を行うこと。',
          ],
        },
      ],
    },
    {
      id: 'contact',
      heading: 'お問い合わせ',
      blocks: [
        {
          kind: 'p',
          text: 'ご質問やご依頼は、プロジェクトの[GitHubリポジトリ](https://github.com/turman17/druzhe/issues)でissueを作成してください。',
        },
      ],
    },
  ],
};
