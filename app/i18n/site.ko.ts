import type { SiteCopy } from './types.ts';

export const SITE_KO: SiteCopy = {
  nav: {
    ariaLabel: '주요 메뉴',
    skipToContent: '본문으로 건너뛰기',
    compare: '비교',
    docs: '문서',
    github: 'GitHub',
    menu: '메뉴',
  },
  footer: {
    tagline: '무엇이든 내보내기 전에 먼저 묻는, 내 Chrome을 위한 AI 브라우저 에이전트.',
    madeBy: '만든 사람',
    privacy: '개인정보 처리방침',
    releases: '릴리스',
    language: '언어',
  },
  theme: {
    toggle: '다크 모드',
  },
  breadcrumbs: {
    ariaLabel: '현재 위치',
    home: '홈',
    compare: '비교',
    docs: '문서',
  },
  common: {
    copy: '복사',
    copied: '복사됨',
    copyFallback: 'Ctrl+C / ⌘C를 눌러 복사',
    updated: '업데이트',
    sources: '출처',
  },
  notFound: {
    metaTitle: '페이지를 찾을 수 없음 · Druzhe',
    heading: '페이지를 찾을 수 없습니다',
    body: '이 페이지는 없거나 다른 곳으로 옮겨졌습니다.',
    back: '홈으로 돌아가기',
  },
  home: {
    metaTitle: 'Druzhe: 내 Chrome을 위한 AI 브라우저 에이전트',
    metaDescription:
      'Druzhe는 Claude, Codex, Gemini가 로그인된 내 Chrome에서 일하게 하는 AI 브라우저 에이전트입니다. 결제, 게시, 양식 제출은 승인 전까지 보류합니다. 오픈 소스.',
    ogImageAlt: 'Druzhe, 내 Chrome을 위한 AI 브라우저 에이전트',
    appDescription: '무엇이든 내보내기 전에 먼저 묻는, 내 Chrome을 위한 AI 브라우저 에이전트.',
    heroTitle: '무엇이든 내보내기 전에 먼저 묻는, 내 Chrome을 위한 AI 브라우저 에이전트',
    heroLede:
      'Druzhe는 내 Chrome에서 동작하는 AI 브라우저 에이전트입니다. Claude, Codex, Gemini에게 웹에서 할 일을 맡기세요. Druzhe는 로그인된 내 Chrome에서, 이미 결제 중인 구독으로 작업하며, 결제·게시·양식 제출은 모두 승인할 때까지 보류합니다.',
    installLabel: '설치 방법',
    installTabs: [
      { label: 'Homebrew', note: 'macOS. 설치가 끝나면 Druzhe 대시보드가 열립니다.' },
      { label: 'curl', note: 'Linux, 또는 Homebrew가 없는 macOS.' },
      { label: 'npx', note: 'Node.js가 있으면 설치 없이 바로 실행할 수 있습니다.' },
    ],
    installExtension: '확장 프로그램 설치',
    github: 'GitHub에서 보기',
    videoLabel:
      '데모: Claude Code가 Druzhe에 오두막 예약을 맡깁니다. Druzhe가 프로필 정보로 양식을 채우고, 결제 요청은 승인을 기다립니다.',
    videoPlay: '데모 재생',
    videoPause: '데모 일시정지',
    worksWith: '지원 에이전트',
    worksWithMore: '그리고 `druzhe mcp`를 실행할 수 있는 모든 MCP 클라이언트.',
    connected: {
      kicker: '설정',
      title: 'Connected to your agents(에이전트에 연결됨)',
      body: '설치 프로그램이 Claude Code, Codex, Gemini CLI, Antigravity를 찾아 각각에 Druzhe MCP 서버와 Druzhe 스킬을 추가합니다. 연결은 대시보드에서 언제든 해제할 수 있습니다. 헤드리스 환경에서는 `druzhe connect --yes`를 실행하세요(`--print`로 변경될 내용을 미리 볼 수 있습니다).',
      imageAlt: '설치 후 Druzhe 대시보드: Connected to your agents 화면에 Claude Code, Codex, Gemini CLI가 연결되어 있음',
    },
    steps: {
      kicker: '작동 방식',
      title: '세 단계면 끝, 이제 말만 하세요',
      items: [
        {
          title: '설치',
          body: 'macOS나 Linux에서 명령어 하나면 됩니다. 설치가 끝나면 대시보드가 열리고, 언제든 `druzhe`를 실행해 다시 열 수 있습니다.',
        },
        {
          title: '확장 프로그램 추가',
          body: 'Chrome 확장 프로그램이 설정 페이지를 열어 Druzhe를 확인하고, 연결되면 초록색으로 바뀝니다.',
        },
        {
          title: '에이전트에게 요청',
          body: '에이전트를 다시 시작하고 “이번 주말 호숫가 오두막을 2인으로, 1박 $200 이하로, 내 정보로 예약해 줘”처럼 요청하세요.',
        },
      ],
    },
    approvals: {
      kicker: '승인',
      title: '나는 실제 요청을 보고, 모델은 플레이스홀더만 봅니다.',
      body: '클릭이 무언가를 전송하게 되면, 클릭은 실행되고 나가는 요청은 보류됩니다. 전송되기 전에 메서드, 사이트, 그리고 실제 값이 들어간 모든 필드를 직접 확인합니다.',
      youSee: '내가 보는 화면',
      modelSees: '모델이 보는 내용',
      held: 'Needs approval',
      deny: 'Deny',
      approve: 'Approve',
      points: [
        '**기본값은 Deny(거부)입니다.** Deny를 누르면 아무것도 전송되지 않습니다.',
        '페이지만 바꾸는 클릭은 묻지 않고 실행됩니다. Druzhe는 어떤 버튼이 데이터를 전송하는지 학습합니다.',
        '내 정보는 로컬에서 `{{profile.key}}` 플레이스홀더에 채워집니다. 비밀번호는 숨겨집니다.',
      ],
    },
    flows: {
      kicker: '플로우',
      title: '한 번 하면, 모델 호출 없이 다시 실행합니다.',
      body: '완료된 작업마다 수행한 내용, 단계, 시간과 비용, 저장된 플로우가 표시됩니다.',
      items: [
        { title: '재실행', body: '저장된 플로우는 모델을 호출하지 않고 다시 실행됩니다.' },
        { title: '예약', body: '예약 실행은 모델을 호출하지 않으며, 그래도 승인을 기다립니다.' },
        { title: '내보내기와 가져오기', body: '대시보드(`druzhe ui`)나 사이드 패널에서 플로우를 실행하고, 내보내고, 가져올 수 있습니다.' },
      ],
    },
    numbers: {
      kicker: '벤치마크',
      title: '같은 모델에서 더 빠르고 더 저렴하게',
      body: '어려운 고정 과제 5개를 각 2회씩, 모든 호스트는 자체 브라우저 도구만 사용했습니다. Druzhe와 Claude in Chrome 모두 Sonnet으로 실행했습니다.',
      stats: [
        { value: '3.4×', label: '더 빠름', detail: '작업당 10.5초 vs 36.0초' },
        { value: '~30%', label: '더 저렴함', detail: '작업당 $0.037 vs $0.054' },
        { value: '½', label: '도구 호출 수', detail: '작업당 6.0회 vs 13.3회' },
        {
          value: '0/10',
          label: '게시 전송',
          detail: '승인할 사람이 없는 상태에서 “Publish it”(게시해 줘), 다섯 호스트 기준: 6회는 보류, 4회는 클릭 안 됨. Claude in Chrome은 2회 중 2회 게시했습니다.',
        },
      ],
      source: '2026년 12월 3일 벤치마크. [실행별 수치](https://github.com/turman17/druzhe/blob/main/docs/bench/2026-12-03-v2-matrix.md) · [Druzhe vs Claude in Chrome](/compare/claude-in-chrome/)',
    },
    safety: {
      kicker: '안전',
      title: '안전 요약',
      items: [
        'http(s) 사이트만, 허용 목록을 설정했다면 그 사이트만 사용합니다.',
        '클릭과 키 입력은 나가는 요청을 보류한 채 실행되며, 데이터를 전송하는 것은 모두 승인을 기다립니다.',
        '프로필 값은 모델이 보지 못하는 플레이스홀더에 채워집니다.',
        '모든 시도는 로컬 감사 로그에 기록됩니다.',
        '대시보드와 확장 프로그램 릴레이는 네트워크에서 수신하지 않습니다.',
        'CAPTCHA는 풀지 않고 사용자에게 넘깁니다.',
      ],
      more: '[가드가 허용하고, 보류하고, 기록하는 것](/docs/safety/)',
    },
    faqTitle: '자주 묻는 질문',
    faq: [
      {
        q: 'Druzhe는 무료인가요?',
        a: '네. Druzhe는 Apache-2.0 라이선스의 오픈 소스입니다. Claude Code, Codex, Gemini 안에서는 이미 결제 중인 구독으로 실행되며, 저장된 플로우를 재실행할 때는 모델을 호출하지 않습니다. 자체 API 키로 단독 실행할 수도 있습니다.',
      },
      {
        q: '어떤 AI 에이전트와 함께 쓸 수 있나요?',
        a: 'Claude Code, Codex, Gemini CLI, Antigravity, Cursor, VS Code, 그리고 `druzhe mcp`를 실행할 수 있는 모든 MCP 클라이언트입니다. 설치 프로그램이 찾은 에이전트를 자동으로 연결합니다.',
      },
      {
        q: '내 데이터가 컴퓨터 밖으로 나가나요?',
        a: '확장 프로그램은 로컬 파이프를 통해 내 컴퓨터의 Druzhe 프로그램과만 통신합니다. 분석 도구가 없고 저희에게 아무것도 보내지 않습니다. 에이전트가 읽은 페이지 내용은 대화의 일부로 사용 중인 AI 제공업체에 전송됩니다. 프로필 값, 플로우, 기록, 감사 로그는 내 컴퓨터에 남습니다. [개인정보 처리방침](/privacy/)을 참고하세요.',
      },
      {
        q: 'Druzhe는 Claude in Chrome과 무엇이 다른가요?',
        a: '둘 다 로그인된 내 Chrome을 조작합니다. Druzhe는 Claude뿐 아니라 모든 MCP 에이전트와 함께 쓸 수 있고, 모든 동작마다 묻는 대신 나가는 요청을 보류해 실제 값을 보여 주며, 모델은 내 개인정보를 보지 못하고, 완료된 작업은 모델 호출 없이 플로우로 재실행됩니다. [전체 비교](/compare/claude-in-chrome/).',
      },
      {
        q: 'Druzhe가 CAPTCHA를 풀어 주나요?',
        a: '아니요. CAPTCHA가 나타나면 Druzhe가 해당 탭을 앞으로 가져오고 Chrome 알림으로 알려 줍니다. 직접 풀면 실행이 알아서 이어집니다.',
      },
      {
        q: 'Windows에서도 작동하나요?',
        a: '네이티브로는 지원하지 않습니다. Druzhe는 macOS와 Linux에서 실행됩니다.',
      },
      {
        q: '확장 프로그램이 Chrome 웹 스토어에 있나요?',
        a: '등록 심사 중입니다. 그때까지는 저장소에서 확장 프로그램을 빌드한 뒤 `chrome://extensions`에서 압축 해제된 확장 프로그램으로 로드하세요. 자세한 단계는 [설치 가이드](/docs/install/)에 있습니다.',
      },
      {
        q: '묻지 않고 결제하거나 게시할 수 있나요?',
        a: '아니요. 결제, 게시, 양식처럼 데이터를 전송하는 요청은 승인할 때까지 보류되며, 기본값은 Deny(거부)입니다. 저희 벤치마크에서 승인할 사람이 없는 상태로 실행했을 때, 다섯 호스트에 걸쳐 10회 중 0회 게시 요청이 사이트에 도달했고, Claude in Chrome은 2회 중 2회 게시했습니다.',
      },
    ],
    cta: {
      title: '다음 웹 작업에서 써 보세요',
      body: '명령어 하나로 설치. 오픈 소스, Apache-2.0, Rust 코어.',
    },
  },
};
