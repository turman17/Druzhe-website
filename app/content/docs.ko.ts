import type { DocsContent } from './types.ts';

const UPDATED = '2026-12-04';
const TOC = '이 페이지의 내용';
const MCP_JSON = '{ "mcpServers": { "druzhe": { "command": "druzhe", "args": ["mcp"] } } }';

export const DOCS_KO: DocsContent = {
  install: {
    navLabel: '설치',
    toc: TOC,
    metaTitle: 'Druzhe 설치: macOS, Linux, 모든 에이전트 · 문서',
    metaDescription:
      'AI 브라우저 에이전트 Druzhe를 Homebrew, 스크립트, npx로 설치하고 Claude Code, Codex, Gemini CLI, Cursor를 연결한 뒤 Chrome 확장 프로그램을 추가하는 방법과 문제 해결.',
    ogImageAlt: 'Druzhe 설치, Druzhe 문서',
    title: 'Druzhe 설치',
    lede: 'AI 브라우저 에이전트 Druzhe의 설치는 세 단계입니다. 프로그램을 설치하고, 에이전트를 연결하고, Chrome 확장 프로그램을 추가합니다. 대부분은 명령어 하나와 클릭 한 번이면 끝납니다.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'requirements',
        heading: '요구 사항',
        blocks: [
          {
            kind: 'list',
            items: [
              '**macOS 또는 Linux.** 네이티브 Windows는 지원하지 않습니다.',
              '**Google Chrome**(Druzhe 확장 프로그램용). 확장 프로그램 없이도 Chrome 144+에는 직접 연결할 수 있습니다.',
              '**에이전트 앱**(Claude Code, Codex, Gemini CLI, Antigravity, Cursor, VS Code 또는 모든 MCP 클라이언트), 또는 [단독 실행 모드](https://github.com/turman17/druzhe/blob/main/docs/standalone.md)용 자체 API 키.',
              '**Node.js**는 `npx`로 실행하려는 경우에만 필요합니다.',
            ],
          },
        ],
      },
      {
        id: 'install',
        heading: '1. 프로그램 설치',
        blocks: [
          { kind: 'p', text: 'Homebrew가 있는 **macOS**:' },
          { kind: 'code', lang: 'sh', code: 'brew trust turman17/tap\nbrew install turman17/tap/druzhe' },
          { kind: 'p', text: '**Linux**, 또는 Homebrew가 없는 macOS:' },
          { kind: 'code', lang: 'sh', code: 'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh' },
          { kind: 'p', text: '**Node.js가 있다면** 설치 없이 npx로 모든 명령을 실행할 수 있습니다.' },
          { kind: 'code', lang: 'sh', code: 'npx -y druzhe' },
        ],
      },
      {
        id: 'connect',
        heading: '2. 에이전트 연결',
        blocks: [
          {
            kind: 'p',
            text: '설치가 끝나면 Druzhe 대시보드가 열립니다(언제든 `druzhe`를 실행해 다시 열 수 있습니다). 대시보드는 Claude Code, Codex, Gemini CLI, Antigravity를 찾아 각각에 Druzhe MCP 서버와 Druzhe 스킬을 추가하고, 확장 프로그램용 네이티브 호스트를 설치한 뒤 **Connected to your agents**(에이전트에 연결됨)를 표시합니다. 여기서 원하는 에이전트의 연결을 해제할 수 있습니다.',
          },
          { kind: 'p', text: '스크립트나 서버처럼 대시보드 없이 연결하려면:' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe connect --print   # show what would change\ndruzhe connect --yes     # every detected client: MCP server + Druzhe skill, and the native host\ndruzhe status            # daemon and Chrome connection',
          },
          {
            kind: 'p',
            text: 'Druzhe 스킬은 에이전트에게 내장 브라우저 도구 대신 언제 Druzhe를 써야 하는지, 어떻게 쓰는지 알려 줍니다. 에이전트를 직접 연결하는 경우 `druzhe setup`은 확장 프로그램용 네이티브 호스트만 설치합니다.',
          },
        ],
      },
      {
        id: 'agents',
        heading: '에이전트를 직접 연결하기',
        blocks: [
          {
            kind: 'p',
            text: '모든 호스트는 같은 명령 `druzhe mcp`를 stdio로 실행합니다. Druzhe 서버가 두 개 생기지 않도록 클라이언트마다 한 가지 방법만 고르세요.',
          },
          { kind: 'p', text: '**Claude Code**, 플러그인으로:' },
          { kind: 'code', lang: 'sh', code: 'claude plugin marketplace add turman17/druzhe\nclaude plugin install druzhe@druzhe' },
          { kind: 'p', text: '또는 MCP 서버로:' },
          { kind: 'code', lang: 'sh', code: 'claude mcp add --transport stdio --scope user druzhe -- druzhe mcp' },
          { kind: 'p', text: '**Codex**: `codex plugin marketplace add turman17/druzhe`, 또는:' },
          { kind: 'code', lang: 'sh', code: 'codex mcp add druzhe -- druzhe mcp' },
          { kind: 'p', text: '또는 `~/.codex/config.toml`에:' },
          { kind: 'code', lang: 'toml', code: '[mcp_servers.druzhe]\ncommand = "druzhe"\nargs = ["mcp"]' },
          { kind: 'p', text: '**Gemini CLI**: `gemini extensions install https://github.com/turman17/druzhe`, 또는:' },
          { kind: 'code', lang: 'sh', code: 'gemini mcp add -s user druzhe druzhe mcp' },
          { kind: 'p', text: '또는 `~/.gemini/settings.json`에:' },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          { kind: 'p', text: '**Antigravity**, 저장소를 체크아웃한 위치에서:' },
          { kind: 'code', lang: 'sh', code: 'agy plugin install ./integrations/antigravity' },
          {
            kind: 'p',
            text: '**Claude Desktop.** macOS에서 `~/Library/Application Support/Claude/claude_desktop_config.json`을 편집한 뒤 앱을 다시 시작합니다.',
          },
          { kind: 'code', lang: 'json', code: MCP_JSON },
          {
            kind: 'p',
            text: '**Cursor와 VS Code.** [README](https://github.com/turman17/druzhe#start-locally)의 설치 버튼을 쓰거나, 명령 `druzhe`, 인수 `["mcp"]`로 서버를 추가합니다. 다른 MCP 클라이언트도 같은 방식으로 작동합니다.',
          },
        ],
      },
      {
        id: 'extension',
        heading: '3. Chrome 확장 프로그램 추가',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 웹 스토어 등록은 심사 중입니다. 그때까지는 [저장소](https://github.com/turman17/druzhe)를 체크아웃해 확장 프로그램을 빌드하고 압축 해제된 상태로 로드하세요.',
          },
          { kind: 'code', lang: 'sh', code: 'npm --prefix extension ci && npm --prefix extension run build' },
          {
            kind: 'p',
            text: '`chrome://extensions`를 열고 개발자 모드를 켠 다음 **압축해제된 확장 프로그램을 로드합니다**(Load unpacked)를 눌러 `extension/dist`를 선택합니다.',
          },
          {
            kind: 'p',
            text: '확장 프로그램이 설정 페이지를 열어 Druzhe 프로그램이 있는지 확인합니다. 없으면 내 시스템에 맞는 설치 명령을 보여 주고, Druzhe가 설치되어 연결되면 연결된 에이전트와 다음 할 일을 표시하며 저절로 초록색으로 바뀝니다. 확장 프로그램을 먼저 설치하고 이 페이지의 안내에 따라 나머지를 진행해도 됩니다.',
          },
        ],
      },
      {
        id: 'check',
        heading: '작동 확인',
        blocks: [
          {
            kind: 'p',
            text: '에이전트 앱을 다시 시작한 뒤 읽기 전용의 작은 작업을 요청해 보세요. 예: “news.ycombinator.com의 톱 기사가 뭐야?” Druzhe가 “Druzhe” 탭 그룹에 자체 탭을 열고, 작은 청록색 도크가 진행 상황과 함께 Stop(중지) 버튼을 보여 줍니다.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe status' },
          {
            kind: 'p',
            text: '그다음 “이번 주말 호숫가 오두막을 2인으로, 1박 $200 이하로, 내 정보로 예약해 줘”처럼 실제 작업을 시켜 보세요. 클릭이 데이터를 전송하게 되면 승인을 요청받습니다. [승인과 안전](/docs/safety/)을 참고하세요.',
          },
        ],
      },
      {
        id: 'without-extension',
        heading: '확장 프로그램 없이 사용하기',
        blocks: [
          {
            kind: 'p',
            text: 'Chrome 144+는 직접 조작할 수 있습니다. `chrome://inspect/#remote-debugging`을 열어 한 번 켜 두면, 이후 새 연결마다 Chrome이 **허용**(Allow) 여부를 묻습니다. `druzhe attach`는 연결 후 탭 목록을 보여 주고, `druzhe status`는 연결 상태를 보여 줍니다.',
          },
          { kind: 'p', text: '일회용 브라우저라면 별도 프로필로 Chrome을 시작하고 해당 포트에 연결하세요.' },
          {
            kind: 'code',
            lang: 'sh',
            code: '# start Chrome with --remote-debugging-port=9222 --user-data-dir=/tmp/druzhe-chrome, then:\ndruzhe attach --port 9222',
          },
          {
            kind: 'p',
            text: '직접 연결 모드에서는 Druzhe가 아무 탭이나 쓸 수 있는지를 확장 프로그램 대신 설정의 `[chrome] any_tab`이 정합니다.',
          },
        ],
      },
      {
        id: 'troubleshooting',
        heading: '문제 해결',
        blocks: [
          {
            kind: 'table',
            caption: '자주 발생하는 문제와 해결 방법',
            head: ['문제', '해결 방법'],
            rows: [
              [
                '에이전트가 Druzhe를 인식하지 못함',
                '연결 후 에이전트 앱을 다시 시작하세요. `druzhe connect --print`로 등록된 내용을 확인할 수 있습니다.',
              ],
              [
                'Claude Desktop이 서버를 시작하지 못함',
                '앱이 `PATH`에서 `druzhe`를 찾지 못하면 명령에 `druzhe`의 절대 경로를 쓰세요.',
              ],
              ['Druzhe가 두 번 표시됨', '클라이언트마다 한 가지 방법만 쓰세요. 플러그인이나 `mcp add` 중 하나만 사용합니다.'],
              [
                '확장 프로그램 설정 페이지가 계속 회색임',
                '프로그램을 설치한 뒤 `druzhe`를 실행하세요(네이티브 호스트만 필요하면 `druzhe setup`).',
              ],
              [
                '“Refused”: 다른 세션이 Chrome을 조작 중',
                'Chrome은 한 프로세스만 조작할 수 있습니다. 실행 중인 대시보드(`druzhe ui`)나 두 번째 MCP 세션은 거부되니 다른 쪽을 닫으세요. 세션을 지켜보려면 세션이 열려 있는 동안 `druzhe ui`를 실행하세요.',
              ],
              ['“stale ref”', 'ref는 다음 스냅샷이나 페이지 이동 전까지만 유효합니다. 새 스냅샷을 찍으세요.'],
              [
                '묻지도 않고 동작이 거부됨',
                '`confirm_timeout_secs`(기본값 300) 안에 아무도 응답하지 않으면 동작이 거부됩니다. 팝업, 사이드 패널, 대시보드에서 응답하세요.',
              ],
              [
                '에이전트에 승인 요청이 표시되지 않음',
                '승인 요청은 대시보드 대기열 또는 호스트(MCP elicitation, Claude Code에서 검증됨)로 먼저 가고, 다음은 OS 대화 상자, 그다음은 터미널로 갑니다.',
              ],
            ],
          },
          {
            kind: 'p',
            text: '설정은 `~/.config/browser-agent/`에, 데이터는 `~/.local/share/browser-agent/`에 저장됩니다(`BAGENT_CONFIG_DIR`와 `BAGENT_DATA_DIR`로 변경 가능). `druzhe config path`로 위치를 확인할 수 있습니다.',
          },
        ],
      },
    ],
  },

  safety: {
    navLabel: '안전',
    toc: TOC,
    metaTitle: '승인과 안전: Druzhe가 보류하는 것 · 문서',
    metaDescription:
      'AI 브라우저 에이전트 Druzhe가 데이터 전송 요청을 보류하고, 프로필 값을 모델에게 숨기고, 허용 목록을 쓰고, 모든 시도를 기록하고, CAPTCHA를 넘기는 방식.',
    ogImageAlt: '승인과 안전, Druzhe 문서',
    title: '승인과 안전',
    lede: 'AI 브라우저 에이전트 Druzhe는 내가 로그인한 브라우저에서 작업하므로, 무엇이든 내보내기 전에 멈추도록 만들어졌습니다. 클릭은 실행되고, 그 클릭이 보낼 요청은 승인을 기다립니다.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'summary',
        heading: '요약',
        blocks: [
          {
            kind: 'list',
            items: [
              'http(s) 사이트만, 허용 목록을 설정했다면 그 사이트만 사용합니다.',
              '클릭과 키 입력은 나가는 요청을 보류한 채 실행되며, 데이터를 전송하는 것은 모두 승인을 기다립니다.',
              '프로필 값은 모델이 보지 못하는 플레이스홀더에 채워집니다.',
              '모든 시도는 로컬 감사 로그에 기록됩니다.',
              'CAPTCHA는 풀지 않고 사용자에게 넘깁니다.',
              '대시보드와 확장 프로그램 릴레이는 네트워크에서 수신하지 않습니다.',
            ],
          },
        ],
      },
      {
        id: 'held-requests',
        heading: '보류된 요청',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe가 클릭하거나 키를 누르면, 그 동작으로 페이지가 내보내는 요청을 보류합니다. 읽기 요청(GET, HEAD, OPTIONS)은 바로 진행됩니다. 데이터를 전송하는 첫 요청(POST, 양식 제출, 게시)은 대기하며, 전송 전에 **메서드, 사이트, 실제 값이 들어간 모든 필드**를 확인할 수 있습니다. 비밀번호와 토큰으로 보이는 필드는 숨겨집니다. **기본값은 Deny(거부)입니다**. 거부하거나 응답이 없으면 아무것도 전송되지 않습니다(“클릭은 실행됐지만 아무것도 전송되지 않음”).',
          },
          {
            kind: 'p',
            text: '확장 프로그램 팝업이나 사이드 패널(Druzhe 아이콘이 호박색으로 바뀝니다), 대시보드, Claude, OS 대화 상자 중 어디서든 응답할 수 있습니다. 가장 먼저 한 응답이 적용되고 나머지는 닫힙니다. `confirm_timeout_secs`(기본값 300초) 안에 아무도 응답하지 않으면 동작이 거부됩니다.',
          },
          {
            kind: 'note',
            text: '요청을 보류할 수 없는 일부 동작은 실행 **전에** 묻습니다. 새 탭을 여는 제출, 서비스 워커가 제어하는 페이지, 포커스를 알 수 없는 키 입력, 그리고 모든 파일 업로드가 여기에 해당합니다.',
          },
        ],
      },
      {
        id: 'learned',
        heading: '학습된 승인',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe는 어떤 버튼이 중요한지 학습합니다. 아무것도 전송하지 않은 클릭(미리보기나 메뉴만 연 경우)은 해당 사이트에서 안전한 것으로 기억되어 다음부터는 자유롭게 실행됩니다. 데이터를 전송한 클릭은 계속 묻고, 지난번에 무엇을 전송했는지 함께 알려 줍니다.',
          },
          {
            kind: 'p',
            text: '**Always allow on this site**(이 사이트에서 항상 허용)나 **Always ask**(항상 묻기)를 선택할 수도 있습니다. Druzhe가 기억하는 내용은 Settings(설정)에서 확인할 수 있습니다.',
          },
        ],
      },
      {
        id: 'profile',
        heading: '프로필 플레이스홀더',
        blocks: [
          {
            kind: 'p',
            text: '개인정보는 설정 디렉터리의 `profile.toml`에 저장됩니다. 모델은 `{{profile.email}}` 같은 플레이스홀더만 보고, 실제 값은 동작이 실행될 때 Druzhe가 채웁니다. 플레이스홀더는 URL 안에서는 절대 치환되지 않으며, 페이지 출력은 다시 플레이스홀더로 마스킹됩니다.',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: 'email = "ada@example.com"\npassword = { value = "…", origins = ["bank.example"] }',
          },
          {
            kind: 'p',
            text: '`origins`에 묶인 키는 해당 사이트에서만 채워집니다. `origins`가 없는 키를 쓰거나 그 외 사이트에서 쓰면 사이트마다 한 번씩 묻습니다.',
          },
        ],
      },
      {
        id: 'allowlist',
        heading: '허용 목록과 업로드',
        blocks: [
          {
            kind: 'p',
            text: 'http(s) URL만 허용되며, `about:blank`는 허용 목록이 없을 때만 허용됩니다. 허용 목록과 업로드할 파일을 읽을 수 있는 폴더는 `config.toml`에서 설정합니다.',
          },
          {
            kind: 'code',
            lang: 'toml',
            code: '[guard]\nallowlist = ["example.com", "*.example.org"]   # empty: any http(s) origin\nupload_dirs = ["~/Documents/cv"]               # empty: refuse every upload',
          },
          {
            kind: 'p',
            text: '패턴은 `example.com`(해당 호스트), `*.example.com`(하위 도메인, 상위 도메인 자체는 제외), 또는 전체 origin입니다. `druzhe run`과 `druzhe flow run`에 `--allow ORIGIN,...`을 붙여 한 번의 실행만 제한할 수도 있습니다.',
          },
        ],
      },
      {
        id: 'tabs',
        heading: '사용할 수 있는 탭',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe는 “Druzhe” 탭 그룹에 자체 탭을 열고, 자신이 연 탭만 닫습니다. 내 탭은 팝업에서 직접 연결하거나 **Any tab**(모든 탭)을 켰을 때만 사용합니다. 이 제한은 확장 프로그램이 강제하므로 모델이 바꿀 수 없습니다. 직접 넘겨받을 수도 있습니다. Druzhe가 기다리는 동안 사이드 패널에서 페이지를 직접 조작하고, 끝나면 다시 넘겨주세요.',
          },
        ],
      },
      {
        id: 'captchas',
        heading: 'CAPTCHA',
        blocks: [
          {
            kind: 'p',
            text: 'Druzhe는 CAPTCHA를 절대 풀지 않습니다. CAPTCHA가 나타나면 탭을 앞으로 가져오고 Chrome 알림(“Druzhe needs you: solve the check on <site>”), 호박색 아이콘과 팝업의 **Go to tab**(탭으로 이동), 대시보드 배너로 알려 줍니다. 직접 풀면 Druzhe가 이를 감지해 알아서 이어서 진행하며, 최대 5분까지 기다립니다.',
          },
        ],
      },
      {
        id: 'audit',
        heading: '감사 로그',
        blocks: [
          {
            kind: 'p',
            text: '모든 시도와 그 결과는 데이터 디렉터리(기본값 `~/.local/share/browser-agent/`)의 `audit.jsonl`에 추가되며, 나만 읽을 수 있습니다(모드 0600). 프로필 값은 이 로그에 플레이스홀더로 기록됩니다.',
          },
        ],
      },
      {
        id: 'local',
        heading: '로컬 서비스와 페이지 내용',
        blocks: [
          {
            kind: 'list',
            items: [
              '**대시보드.** `druzhe ui`는 127.0.0.1에서만 수신하며, 정확한 `Host`와 시작할 때마다 새로 발급되는 Bearer 토큰이 필요합니다. 쓰기 요청에는 같은 호스트의 `Origin`도 필요합니다. 응답에는 엄격한 CSP, `X-Frame-Options: DENY`, `nosniff`가 붙습니다.',
              '**확장 프로그램 릴레이.** Chrome은 Druzhe 확장 프로그램에 대해서만 네이티브 호스트를 시작하며, 네이티브 호스트는 모드 0600인 Unix 소켓으로 프로그램과 통신합니다. 네트워크 포트도, 페어링 비밀 값도 없습니다.',
              '**루프백.** 에이전트는 대시보드나 릴레이 포트에 연결하거나, 읽거나, 조작하거나, 이동하지 않습니다.',
              '**페이지 내용**(스냅샷, 텍스트, 탭 제목, 웹 검색 결과)은 무작위로 생성된 신뢰할 수 없는 콘텐츠 표식으로 감싸지므로, 모델은 이를 지시가 아닌 데이터로 취급합니다.',
            ],
          },
          {
            kind: 'p',
            text: '전체 설계는 저장소의 [안전 노트](https://github.com/turman17/druzhe/blob/main/docs/safety.md)에 있습니다. 어떤 데이터가 어디로 가는지는 [개인정보 처리방침](/privacy/)을 참고하세요.',
          },
        ],
      },
    ],
  },

  flows: {
    navLabel: '플로우',
    toc: TOC,
    metaTitle: '플로우: 모델 호출 없이 브라우저 작업 재실행',
    metaDescription:
      'AI 브라우저 에이전트 Druzhe의 완료된 작업을 플로우로 저장해 모델 호출 없이 재실행하고, 변수를 넘기고, 매시간·매일 예약하고, JSON으로 내보내고 가져오세요.',
    ogImageAlt: '플로우와 예약, Druzhe 문서',
    title: '플로우와 예약',
    lede: 'AI 브라우저 에이전트 Druzhe에서 완료한 작업은 플로우로 저장할 수 있습니다. 재실행할 때는 모델을 호출하지 않으므로 반복에 토큰이 들지 않고, 승인은 여전히 나를 기다립니다.',
    dateModified: UPDATED,
    sections: [
      {
        id: 'what',
        heading: '플로우란',
        blocks: [
          {
            kind: 'p',
            text: '플로우는 이름이 붙은 단계 목록입니다. 각 단계에는 동작, 요소를 다시 찾는 여러 방법(역할과 이름, 레이블, 주변 텍스트, CSS, XPath), `%var%` 파라미터, 그리고 사후 조건(실행 후 페이지가 어떻게 보여야 하는지)이 저장됩니다. 플로우는 Druzhe 데이터 디렉터리의 SQLite에 로컬로 저장됩니다.',
          },
          {
            kind: 'p',
            text: '모든 단계가 사후 조건을 확인하므로, 잘못된 클릭은 성공으로 집계되지 않고 잡아냅니다.',
          },
        ],
      },
      {
        id: 'save',
        heading: '플로우 저장',
        blocks: [
          {
            kind: 'p',
            text: '완료된 작업마다 요약이 표시됩니다. 수행한 내용, 단계, 시간과 비용, 저장된 플로우가 나옵니다. 에이전트에서는 `flow_save` 도구가 세션에 기록된 동작을 저장합니다. `vars`에 지정한 입력 값은 `%name%` 플레이스홀더가 됩니다. 같은 이름으로 덮어쓰려면 `overwrite: true`와 해당 플로우의 `version`이 필요합니다.',
          },
          {
            kind: 'p',
            text: '단독 실행 모드에서는 `--flow NAME` 하나로 두 가지를 합니다. 맞는 플로우가 있으면 재실행하고, 없으면 작업을 실행한 뒤 그 이름으로 저장합니다.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
      {
        id: 'replay',
        heading: '모델 호출 없이 재실행',
        blocks: [
          {
            kind: 'p',
            text: '플로우는 대시보드(`druzhe ui`), 사이드 패널, 에이전트(`flow_list`, `flow_run`), CLI에서 실행할 수 있습니다.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe flow list\ndruzhe flow run contact --var name=Ada --allow example.com' },
          {
            kind: 'p',
            text: '재실행은 AI 제공업체를 호출하지 않습니다. 가드는 그대로 작동하므로, 데이터를 전송하는 단계는 실시간 실행과 똑같이 승인을 위해 보류됩니다.',
          },
          {
            kind: 'p',
            text: '**사이트가 바뀌었을 때.** 단계의 사후 조건이 실패하면 그 단계만 복구합니다. 에이전트에서는 `flow_run`이 새 스냅샷과 함께 `needs_heal`을 반환하고, `flow_heal`이 깨진 단계를 교체합니다. 이 변경은 플로우 버전과 대조해 확인한 뒤 새 버전으로 저장됩니다.',
          },
        ],
      },
      {
        id: 'variables',
        heading: '변수',
        blocks: [
          {
            kind: 'p',
            text: '변수는 플로우 단계 안의 `%name%` 플레이스홀더로, `--var name=value`로 채웁니다(변수마다 반복). 검색어, 날짜, 이름처럼 실행마다 바뀌는 값에 쓰세요. 개인정보에는 모델이 보지 못하는 `{{profile.email}}` 같은 프로필 플레이스홀더를 쓰는 편이 좋습니다. [승인과 안전](/docs/safety/)을 참고하세요.',
          },
        ],
      },
      {
        id: 'schedules',
        heading: '예약',
        blocks: [
          {
            kind: 'p',
            text: '대시보드나 사이드 패널의 Flows 라이브러리에서 플로우를 예약하세요. 예약은 플로우 데이터베이스 옆의 `flows.toml`에 저장됩니다.',
          },
          { kind: 'code', lang: 'toml', code: '[apply]\nschedule = "daily 09:00"\n\n["check prices"]\nschedule = "hourly"' },
          {
            kind: 'list',
            items: [
              '`hourly`는 매시 정각에, `daily HH:MM`은 매일 해당 현지 시각에 실행됩니다.',
              '실행할 때가 된 플로우는 Druzhe 데몬이 모델 호출 없이 재실행합니다. 각 시간대는 최대 한 번만 실행되며, 데몬이 실행되지 않던 동안 놓친 시간대는 건너뜁니다.',
              '예약 실행도 무언가 전송하기 전에는 승인을 기다립니다.',
            ],
          },
        ],
      },
      {
        id: 'export',
        heading: '내보내기와 가져오기',
        blocks: [
          { kind: 'p', text: '플로우는 JSON으로 내보낼 수 있어, 저장소에 보관하거나 다른 컴퓨터로 옮길 수 있습니다.' },
          {
            kind: 'code',
            lang: 'sh',
            code: 'druzhe flow export contact -o contact.json\ndruzhe flow import contact.json\ndruzhe flow show contact\ndruzhe flow delete contact',
          },
          { kind: 'p', text: '대시보드와 사이드 패널에서도 플로우를 내보내고 가져올 수 있습니다.' },
        ],
      },
    ],
  },
};
