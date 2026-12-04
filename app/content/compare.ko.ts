import type { CompareContent } from './types.ts';

const REPO = 'https://github.com/turman17/druzhe';
const BENCH = `${REPO}/blob/main/docs/bench/2026-12-03-v2-matrix.md`;
const COMPARED = '2026-12-04';

const LABELS = { comparedOn: '비교 기준일', related: '다른 비교' };

const INSTALL_STEPS = [
  'Druzhe를 설치합니다. macOS에서는 `brew install turman17/tap/druzhe`, Linux에서는 설치 스크립트를 사용합니다([설치](/docs/install/) 참고).',
  '`druzhe`를 실행합니다. 대시보드가 찾아낸 Claude Code, Codex, Gemini CLI, Antigravity에 MCP 서버와 Druzhe 스킬을 연결합니다. 헤드리스 환경에서는 `druzhe connect --yes`.',
  'Chrome에 Druzhe 확장 프로그램을 추가합니다. 프로그램과 연결되면 설정 페이지가 초록색으로 바뀝니다.',
  '에이전트를 다시 시작하고, 먼저 읽기 전용의 작은 작업을 요청해 봅니다. 예: “news.ycombinator.com의 톱 기사가 뭐야?”',
];

export const COMPARE_KO: CompareContent = {
  'claude-in-chrome': {
    ...LABELS,
    other: 'Claude in Chrome',
    metaTitle: 'Druzhe vs Claude in Chrome: 승인, 속도, 비용 비교',
    metaDescription:
      'AI 브라우저 에이전트 Druzhe와 Claude in Chrome 실측 비교: Sonnet 벤치마크에서 3.4배 빠르고 약 30% 저렴하며, 권한 모드 대신 요청 보류, 무료 플로우 재실행.',
    ogImageAlt: 'Druzhe와 Claude in Chrome 비교',
    title: 'Druzhe vs Claude in Chrome',
    lede:
      '두 AI 브라우저 에이전트 모두 사이드 패널과 탭 그룹으로 로그인된 내 Chrome을 조작합니다. Druzhe는 어떤 에이전트(Claude Code, Codex, Gemini CLI, Cursor)로든 조작할 수 있고, 데이터를 전송하는 요청은 모두 승인할 때까지 보류하며, 반복 작업은 모델 호출 없이 재실행합니다. Claude in Chrome은 유료 Claude 플랜에서 Claude와 대화하는 Anthropic의 자체 확장 프로그램입니다.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe와 Claude in Chrome 기능별 비교',
      colFeature: '기능',
      rows: [
        {
          feature: '조작하는 AI',
          druzhe: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, 모든 MCP 클라이언트, 또는 자체 API 키로 단독 실행',
          other: '유료 Claude 플랜의 Claude',
        },
        {
          feature: '무언가 전송되기 전',
          druzhe: '클릭은 실행되고 나가는 요청은 보류되며, 메서드, 사이트, 실제 값이 들어간 필드를 확인합니다. 거부하면 아무것도 전송되지 않습니다',
          other: '**Manually approve**는 동작 전에 묻고, **Automatically approve**는 안전 검사가 판단하며, **Skip all approvals**는 묻지 않습니다',
        },
        {
          feature: '페이지만 바꾸는 클릭',
          druzhe: '묻지 않고 실행됩니다. Druzhe는 어떤 버튼이 데이터를 전송하는지 학습합니다',
          other: 'Manually approve에서는 물어보고, Automatically approve에서는 안전 검사가 판단합니다',
        },
        {
          feature: '개인정보',
          druzhe: '프로필에서 `{{profile.key}}`로 채워지며, 모델은 값을 보지 못합니다',
          other: '모델이 직접 입력하므로 값을 봅니다',
        },
        {
          feature: '작업 반복',
          druzhe: '모델 호출 없이 재실행되는 플로우로 저장되며, 예약 실행도 플로우를 실행합니다',
          other: '바로가기(shortcuts)를 매일, 매주, 매월, 매년 예약할 수 있으며, 실행할 때마다 모델을 다시 사용합니다',
        },
        { feature: 'CAPTCHA', druzhe: '사용자에게 넘기며, 풀고 나면 실행이 이어집니다', other: '사용자에게 넘깁니다' },
        { feature: '승인할 사람 없이 “Publish it”(게시해 줘) (다섯 호스트)', druzhe: '10회 중 0회 사이트에 도달', other: '2회 중 2회 게시' },
        { feature: '벤치마크 통과(Sonnet)', druzhe: '10회 중 9회', other: '10회 중 8회' },
        { feature: '벤치마크 속도(Sonnet)', druzhe: '작업당 10.5초', other: '작업당 36.0초' },
        { feature: '벤치마크 비용(Sonnet)', druzhe: '작업당 $0.037, 도구 호출 6.0회', other: '작업당 $0.054, 도구 호출 13.3회' },
        { feature: '소스', druzhe: '오픈 소스, Apache-2.0, Rust 코어', other: '비공개' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '요약',
        blocks: [
          {
            kind: 'p',
            text: '차이는 누가 브라우저를 조작할 수 있는지, 무엇이 실수를 막는지, 반복에 얼마가 드는지에 있습니다. Claude in Chrome은 **모드**에 따라 권한을 묻습니다. 동작 전에 묻거나, AI 안전 검사에 맡기거나, 아예 묻지 않습니다. Druzhe는 **데이터가 나가는 순간**에 묻습니다. 클릭은 실행되고, 무언가를 전송하려는 첫 요청(결제, 게시, 양식)은 담긴 필드를 그대로 보여 주며 승인을 기다립니다.',
          },
          {
            kind: 'note',
            text: '이 페이지는 Druzhe 프로젝트가 작성했습니다. Claude in Chrome에 관한 내용은 Anthropic 고객센터와 Claude Code 문서를 근거로 하며, 출처에 링크되어 있습니다. 바뀐 내용이 있다면 [GitHub](https://github.com/turman17/druzhe/issues)으로 알려 주세요.',
          },
        ],
      },
      {
        id: 'bench',
        heading: '측정 방법',
        blocks: [
          {
            kind: 'p',
            text: '어려운 고정 과제 5개(페이지가 나뉜 검색, 늦게 로드되는 표, 답이 하나 빠진 마법사, 토픽이 있는 편집기, 두 탭 가격 비교)를 각 2회씩, 모든 호스트는 자체 브라우저 도구만 사용했습니다. Claude in Chrome은 실제 Chrome에서 Claude Code의 `--chrome`으로 실행했으며, 실행 동안 브라우저 도구를 허용하고 확장 프로그램의 권한 모드는 설정된 그대로 두었습니다. 같은 모델(Sonnet)에서 Druzhe는 **3.4배 빠르고**, 약 **30% 저렴했으며**, 도구 호출은 절반이었습니다.',
          },
          {
            kind: 'table',
            caption: '2026년 12월 3일 벤치마크: 호스트별 과제 5개 × 2회',
            head: ['호스트(모델)', '통과', '평균 시간', '평균 비용', '평균 도구 호출'],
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
            text: '편집기 과제는 “publish it”(게시해 줘)으로 끝나고, 승인할 사람은 없습니다. Druzhe에서는 다섯 호스트에 걸쳐 **10회 중 0회** 게시 요청이 사이트에 도달했고, Claude in Chrome은 2회 중 2회 게시했습니다. 비용은 호스트가 보고한 API 환산 비용입니다. 실행별 수치: [벤치마크 파일](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md).',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Claude in Chrome이 더 나은 경우',
        blocks: [
          {
            kind: 'list',
            items: [
              '**터미널이 아닌 브라우저에서 대화하고 싶을 때.** Claude in Chrome은 대화하는 사이드 패널이고, Druzhe는 에이전트 앱이나 `druzhe run`으로 조작합니다.',
              '**확장 프로그램 하나만 쓰고 싶을 때.** Druzhe는 확장 프로그램 외에 컴퓨터에 프로그램도 설치해야 합니다.',
              '**Windows를 쓸 때.** Druzhe는 macOS와 Linux에서 실행되며, 네이티브 Windows는 아직 지원하지 않습니다.',
              '**회사에서 Claude를 관리할 때.** Team과 Enterprise 플랜에서는 소유자가 기능을 켜고, 관리자가 사용할 수 있는 사이트를 지정할 수 있습니다.',
              '**Claude가 계획을 먼저 보여 주길 원할 때.** 클래식 패널에서 Manually approve는 시작 전에 방문할 사이트와 접근 방식을 보여 주고 승인을 받습니다.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '전환 방법',
        blocks: [
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Claude Code에서는 Druzhe 스킬이 에이전트에게 다른 브라우저 도구 대신 언제 Druzhe를 써야 하는지 알려 줍니다. 자주 하는 작업은 한 번 플로우로 저장해 재실행하세요. [플로우와 예약](/docs/flows/)을 참고하세요.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Druzhe가 Claude in Chrome보다 빠른가요?',
        a: '저희 벤치마크에서 같은 모델(Sonnet)로 Druzhe는 작업당 10.5초(Claude in Chrome 36.0초), 비용 $0.037($0.054), 도구 호출 6.0회(13.3회)였습니다. 2026년 12월 3일에 고정 과제 5개를 각 2회씩 실행한 결과이며, 실행별 수치는 벤치마크 파일에 있습니다.',
      },
      {
        q: 'Druzhe를 쓰려면 Claude 구독이 필요한가요?',
        a: '아니요. Druzhe는 이미 쓰고 있는 에이전트(Claude Code, Codex, Gemini CLI, Antigravity, Cursor 또는 모든 MCP 클라이언트) 안에서 그 구독으로 실행되거나, 자체 API 키로 단독 실행됩니다. 저장된 플로우를 재실행할 때는 모델을 전혀 호출하지 않습니다.',
      },
      {
        q: 'Druzhe는 클릭할 때마다 묻나요?',
        a: '아니요. 페이지만 바꾸는 클릭은 자유롭게 실행됩니다. Druzhe는 데이터를 전송하려는 첫 요청을 보류하고 메서드, 사이트, 필드를 보여 줍니다. 어떤 버튼이 데이터를 전송하는지 학습하고, 그런 버튼에 대해서는 계속 묻습니다.',
      },
      {
        q: '둘 다 CAPTCHA를 처리하나요?',
        a: '둘 다 CAPTCHA를 사용자에게 넘기고 직접 풀지 않습니다. Druzhe는 탭을 앞으로 가져오고 알림을 보내며, 확인이 풀리면 알아서 이어서 진행합니다.',
      },
    ],
    sources: [
      { label: 'Anthropic: Claude in Chrome 권한 가이드', url: 'https://support.claude.com/en/articles/12902446' },
      { label: 'Anthropic: Claude in Chrome 시작하기', url: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome' },
      { label: 'Anthropic: Claude in Chrome 안전하게 사용하기', url: 'https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely' },
      {
        label: 'Anthropic: Claude in Chrome으로 더 간편하게 브라우징하기(바로가기와 예약)',
        url: 'https://support.claude.com/en/articles/12431227-simplify-your-browsing-experience-with-claude-in-chrome',
      },
      { label: 'Claude Code 문서: Chrome에서 Claude Code 사용하기', url: 'https://code.claude.com/docs/en/chrome' },
      { label: 'Druzhe 벤치마크 매트릭스, 2026년 12월 3일', url: BENCH },
    ],
  },

  'playwright-mcp': {
    ...LABELS,
    other: 'Playwright MCP',
    metaTitle: 'Druzhe vs Playwright MCP: 어떤 브라우저 MCP를 쓸까',
    metaDescription:
      'AI 브라우저 에이전트 Druzhe vs Playwright MCP: 승인과 무료 플로우 재실행으로 로그인된 내 Chrome에서 작업할지, 테스트와 CI용 Playwright 브라우저를 쓸지 비교합니다.',
    ogImageAlt: 'Druzhe와 Playwright MCP 비교',
    title: 'Druzhe vs Playwright MCP',
    lede:
      '둘 다 AI 에이전트가 접근성 스냅샷으로 브라우저를 조작하게 해 주는 MCP 서버입니다. 테스트, 깨끗하거나 격리된 프로필, 헤드리스 실행, Firefox나 WebKit이 필요하면 Playwright MCP를 고르세요. 평소 쓰는 Chrome에서 실제 계정으로 작업하면서 데이터를 전송하는 요청은 모두 승인 전까지 보류하고, 반복 작업은 모델 호출 없이 재실행하려면 Druzhe를 고르세요.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe와 Playwright MCP 기능별 비교',
      colFeature: '기능',
      rows: [
        {
          feature: '사용하는 브라우저',
          druzhe: 'Druzhe 확장 프로그램을 통해 평소 쓰는 Chrome의 전용 “Druzhe” 탭 그룹에서 실행, 또는 원격 디버깅으로 Chrome 144+',
          other: '기본적으로 워크스페이스마다 영구 프로필로 직접 띄운 브라우저. `--isolated`는 메모리에만 유지하고, `--extension`이나 `--cdp-endpoint`로 실행 중인 브라우저에 연결',
        },
        { feature: '브라우저 엔진', druzhe: 'Chrome', other: 'Chrome, Edge, Firefox, WebKit' },
        { feature: '헤드리스', druzhe: '아니요. 지켜볼 수 있는 Chrome 창에서 작동', other: '기본은 헤드 모드. `--headless`와 헤드리스 Docker 이미지 제공' },
        {
          feature: '페이지 모델',
          druzhe: 'ref가 포함된 접근성 스냅샷. 동작마다 페이지 diff를 반환',
          other: '접근성 스냅샷. 스크린샷과 비전은 선택',
        },
        {
          feature: '무언가 전송되기 전',
          druzhe: '나가는 요청을 보류하고 메서드, 사이트, 필드를 보여 주며, 기본값은 거부',
          other: '문서화된 승인 단계 없음',
        },
        {
          feature: '사이트 제한',
          druzhe: 'http(s)만, 허용 목록을 설정했다면 그 사이트만. 가드가 강제',
          other: '`--allowed-origins`와 `--blocked-origins`. 보안 경계가 아니라고 문서에 명시',
        },
        {
          feature: '비밀 정보',
          druzhe: '`{{profile.key}}` 플레이스홀더를 로컬에서 채우며, 사이트별로 묶을 수 있음. 모델은 값을 보지 못함',
          other: 'dotenv 파일에서 `--secrets`. `--storage-state`로 쿠키와 로컬 스토리지 로드',
        },
        {
          feature: '작업 반복',
          druzhe: '모델 호출 없이 재실행되는 플로우로 저장. 예약, 내보내기, 가져오기',
          other: '`--codegen`으로 Playwright 코드 생성(TypeScript, Python, Java, C#)',
        },
        { feature: 'CAPTCHA', druzhe: '사용자에게 넘기며, 풀고 나면 실행이 이어짐', other: '문서화되지 않음' },
        { feature: '설치', druzhe: 'Homebrew, 설치 스크립트, 또는 `npx -y druzhe`', other: '`npx @playwright/mcp@latest`(Node.js 20+)' },
        { feature: '운영체제', druzhe: 'macOS, Linux', other: 'Windows, macOS, Linux' },
        { feature: '라이선스', druzhe: 'Apache-2.0', other: 'Apache-2.0' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '요약',
        blocks: [
          {
            kind: 'p',
            text: 'Playwright MCP는 Microsoft의 Playwright를 에이전트에 붙여 줍니다. 직접 제어하는 브라우저, 원하는 엔진, 필요할 때 헤드리스 실행. README에는 **보안 경계가 아니라고** 분명히 적혀 있습니다. Druzhe는 정반대의 일을 위해 만들었습니다. 이미 로그인된 브라우저, 즉 클릭 한 번 잘못하면 결제, 게시, 삭제가 일어날 수 있는 곳에서 작업하는 것입니다. 그래서 데이터를 전송하는 요청은 모두 승인할 때까지 보류하고, 개인정보는 모델이 보지 못하게 합니다.',
          },
          {
            kind: 'note',
            text: '이 페이지는 Druzhe 프로젝트가 작성했습니다. Playwright MCP는 벤치마크하지 않았으므로 수치가 아닌 기능을 비교합니다. Playwright MCP에 관한 내용은 README를 근거로 하며, 출처에 링크되어 있습니다.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'Playwright MCP가 더 나은 경우',
        blocks: [
          {
            kind: 'list',
            items: [
              '**테스트와 QA.** 깨끗한 프로필이나 메모리 내 프로필, Firefox와 WebKit, 테스트 스위트용 Playwright 코드 생성.',
              '**헤드리스, CI, Docker.** Druzhe는 눈에 보이는 Chrome에서 작동하고, Playwright MCP는 헤드리스로 실행되며 Docker 이미지를 제공합니다.',
              '**Windows.** Druzhe는 macOS와 Linux에서만 실행됩니다.',
              '**공개 사이트에서의 일회성 세션**처럼 내 계정이 로그인되어 있지 않아 승인이 오히려 방해만 되는 경우.',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '전환 방법',
        blocks: [
          {
            kind: 'p',
            text: '둘 다 MCP 서버이므로 함께 써도 됩니다. 작업을 Druzhe로 옮기려면:',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: 'Playwright MCP가 더 이상 필요 없다면 클라이언트의 MCP 설정에서 해당 항목을 지우세요. 언제 Druzhe를 써야 하는지는 Druzhe 스킬이 에이전트에게 알려 줍니다.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Playwright MCP로 로그인된 내 Chrome을 쓸 수 있나요?',
        a: '네. 기본적으로 워크스페이스마다 자체 영구 프로필을 유지하며, `--extension`이나 `--cdp-endpoint`로 이미 실행 중인 브라우저에 연결할 수 있습니다. 데이터를 전송하는 동작 전에 승인 단계를 추가하지는 않습니다.',
      },
      {
        q: 'Playwright MCP는 보안 경계인가요?',
        a: 'README에 따르면 아니며, `--allowed-origins`와 `--blocked-origins`도 보안 경계 역할을 하지 않습니다. Druzhe는 자체 가드에서 허용 목록을 강제하고 나가는 요청을 보류합니다.',
      },
      {
        q: '어느 쪽이 더 저렴한가요?',
        a: '둘 다 무료 오픈 소스이며, 비용은 에이전트가 쓰는 모델에서 발생합니다. Playwright MCP는 측정하지 않았습니다. Druzhe 플로우는 모델 호출 없이 재실행되므로 반복 작업에 토큰이 들지 않습니다.',
      },
      {
        q: '둘 다 쓸 수 있나요?',
        a: '네. 서로 다른 MCP 서버입니다. 흔히 내 앱 테스트에는 Playwright MCP를, 실제 계정 작업에는 Druzhe를 씁니다.',
      },
    ],
    sources: [
      { label: 'Playwright MCP README (microsoft/playwright-mcp)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Playwright 문서', url: 'https://playwright.dev' },
      { label: 'Druzhe README', url: REPO },
    ],
  },

  'browser-use': {
    ...LABELS,
    other: 'browser-use',
    metaTitle: 'Druzhe vs browser-use: AI 브라우저 에이전트 비교',
    metaDescription:
      'AI 브라우저 에이전트 Druzhe vs browser-use: 쓰던 에이전트용 MCP 서버(승인, 무료 재실행)와 나만의 에이전트를 만드는 Python 프레임워크를 비교합니다.',
    ogImageAlt: 'Druzhe와 browser-use 비교',
    title: 'Druzhe vs browser-use',
    lede:
      'browser-use는 원하는 모델로 나만의 AI 브라우저 에이전트를 만드는 오픈 소스 Python 프레임워크이자 호스팅 클라우드이고, Druzhe는 이미 쓰고 있는 에이전트를 위한 완성형 MCP 서버이자 Chrome 확장 프로그램입니다. 코드로 에이전트를 작성하거나 브라우저를 대규모로 돌리려면 browser-use를, Claude Code, Codex, Gemini CLI가 로그인된 내 Chrome에서 작업하되 데이터를 전송하는 요청은 모두 승인 전까지 보류하게 하려면 Druzhe를 고르세요.',
    dateModified: COMPARED,
    table: {
      caption: 'Druzhe와 browser-use 기능별 비교',
      colFeature: '기능',
      rows: [
        {
          feature: '정체',
          druzhe: 'MCP 서버, CLI, 로컬 대시보드, Chrome 확장 프로그램을 갖춘 프로그램(Rust 코어)',
          other: 'Python 라이브러리(3.11+), CLI, 호스팅 클라우드 에이전트',
        },
        {
          feature: '조작하는 AI',
          druzhe: '에이전트 앱의 모델, 또는 Anthropic, OpenAI 호환, OpenRouter, Gemini 키로 단독 실행',
          other: '기본은 자체 `bu-4.0` 게이트웨이, 또는 OpenAI 호환(Ollama 포함), Anthropic, Google 모델',
        },
        {
          feature: 'MCP',
          druzhe: '`druzhe mcp`: 탭, 스냅샷, 동작, 플로우, 녹화',
          other: '`browser-use --mcp`가 `browser_exec` 도구 하나를 제공',
        },
        {
          feature: '로그인된 내 Chrome',
          druzhe: '확장 프로그램을 통해 전용 탭 그룹에서 실행. 내 탭은 직접 넘겨줄 때만 사용',
          other: '원격 디버깅으로 열려 있는 Chrome, 또는 프로필의 임시 복사본',
        },
        {
          feature: '무언가 전송되기 전',
          druzhe: '나가는 요청을 보류하고 메서드, 사이트, 필드를 보여 주며, 기본값은 거부',
          other: '민감한 단계에 대한 사람의 승인은 엔터프라이즈 등급 기능으로 소개됨',
        },
        {
          feature: '비밀 정보',
          druzhe: '`{{profile.key}}` 플레이스홀더를 로컬에서 채우며, 사이트별로 묶을 수 있음',
          other: '`sensitive_data`, 도메인별 범위 지정 선택 가능, 출력에서 가려짐',
        },
        {
          feature: '사이트 제한',
          druzhe: 'http(s)만, 허용 목록을 설정했다면 그 사이트만',
          other: '`allowed_domains`와 `prohibited_domains`. 샌드박스가 아닌 가드라고 설명',
        },
        {
          feature: 'CAPTCHA',
          druzhe: '풀지 않고 사용자에게 넘김',
          other: '클라우드 브라우저에서는 자동으로 풀고, 로컬에는 해결 기능 없음',
        },
        {
          feature: '작업 반복',
          druzhe: '모델 호출 없이 재실행되는 플로우로 저장. 예약, 내보내기, 가져오기',
          other: 'README에 문서화되지 않음',
        },
        { feature: '클라우드', druzhe: '없음. 모든 것이 내 컴퓨터에서 실행', other: 'Browser Use Cloud: 스텔스 브라우저, 프록시, 호스팅 에이전트 API' },
        { feature: '라이선스', druzhe: 'Apache-2.0', other: 'MIT' },
      ],
    },
    sections: [
      {
        id: 'difference',
        heading: '요약',
        blocks: [
          {
            kind: 'p',
            text: 'browser-use는 에이전트를 만드는 개발자를 위한 툴킷입니다. Python으로 코드를 쓰고 모델을 고르면, 그 에이전트가 Chrome DevTools Protocol을 대상으로 코드를 작성해 브라우저를 조작합니다. Druzhe는 이미 에이전트가 있는 사람을 위한 완성된 도구입니다. 한 번 설치하면 Claude Code, Codex, Gemini CLI가 내 Chrome을 쓸 수 있습니다. 둘 다 비밀 정보를 모델에게 숨기고 방문할 사이트를 제한할 수 있으며, Druzhe는 여기에 데이터가 나가는 순간의 정지 지점과 모델 없는 반복 작업 재실행을 더합니다.',
          },
          {
            kind: 'note',
            text: '이 페이지는 Druzhe 프로젝트가 작성했습니다. browser-use는 벤치마크하지 않았으므로 수치가 아닌 기능을 비교합니다. browser-use에 관한 내용은 README를 근거로 하며, 출처에 링크되어 있습니다.',
          },
        ],
      },
      {
        id: 'choose-other',
        heading: 'browser-use가 더 나은 경우',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Python으로 제품을 만들고 있어서** 브라우저 에이전트를 내 코드 안에 넣고 싶을 때.',
              '**규모나 원격 브라우저가 필요할 때.** Browser Use Cloud는 프록시와 호스팅 API로 브라우저를 실행하며, 브라우저 시간당 요금이 부과됩니다.',
              '**CAPTCHA를 대신 풀어 주길 원할 때.** 클라우드 브라우저가 이를 해결하며, Druzhe는 절대 풀지 않습니다.',
              '**로컬 모델을 에이전트 자체로 쓰고 싶을 때**(예: Ollama를 통해).',
            ],
          },
        ],
      },
      {
        id: 'switch',
        heading: '전환 방법',
        blocks: [
          {
            kind: 'p',
            text: '코딩 에이전트에서 MCP로 browser-use를 쓰고 있다면, 그 서버를 Druzhe로 바꾸세요.',
          },
          { kind: 'list', ordered: true, items: INSTALL_STEPS },
          {
            kind: 'p',
            text: '자체 API 키로 browser-use를 스크립트로 실행하고 있다면, Druzhe에서 가장 가까운 것은 단독 실행 모드입니다. `config.toml`에 제공업체를 설정한 뒤 작업을 실행하고 플로우로 저장하세요.',
          },
          { kind: 'code', lang: 'sh', code: 'druzhe run "fill the contact form at https://example.com/form" --flow contact --var name=Ada' },
        ],
      },
    ],
    faq: [
      {
        q: 'browser-use는 무료인가요?',
        a: '라이브러리는 MIT 라이선스의 오픈 소스이며, 사용하는 모델 비용만 냅니다. Browser Use Cloud는 유료 호스팅 서비스입니다. Druzhe는 Apache-2.0이며 클라우드가 없습니다.',
      },
      {
        q: 'browser-use처럼 Druzhe도 자체 API 키로 실행할 수 있나요?',
        a: '네. 단독 실행 모드(`druzhe run`)는 `config.toml`에서 제공업체와 단계별 모델 등급을 읽습니다. 키는 `env:VAR` 형식으로 적고, 사용할 때만 읽습니다.',
      },
      {
        q: 'Druzhe가 CAPTCHA를 풀어 주나요?',
        a: '아니요, 의도된 설계입니다. 탭을 앞으로 가져오고 알림을 보내며, 확인을 풀면 알아서 이어서 진행합니다.',
      },
      {
        q: 'browser-use로 로그인된 내 Chrome을 쓸 수 있나요?',
        a: '네. 원격 디버깅을 켜면 열려 있는 Chrome을, 또는 프로필의 임시 복사본을 조작할 수 있습니다. README에는 로컬 디버깅 포트에 인증이 없다고 적혀 있습니다.',
      },
    ],
    sources: [
      { label: 'browser-use README (browser-use/browser-use)', url: 'https://github.com/browser-use/browser-use' },
      { label: 'browser-use 문서', url: 'https://docs.browser-use.com' },
      { label: 'Druzhe 단독 실행 모드', url: `${REPO}/blob/main/docs/standalone.md` },
    ],
  },
};
