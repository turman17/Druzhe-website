import type { PrivacyPage } from './types.ts';

export const PRIVACY_KO: PrivacyPage = {
  metaTitle: '개인정보 처리방침 · Druzhe',
  metaDescription:
    'Druzhe Chrome 확장 프로그램이 다루는 정보, 그 정보가 가는 곳(내 컴퓨터의 Druzhe 프로그램뿐), 그리고 Druzhe가 내 데이터로 절대 하지 않는 일을 설명합니다.',
  ogImageAlt: 'Druzhe 개인정보 처리방침',
  title: '개인정보 처리방침',
  lede: 'Druzhe는 내 컴퓨터에서 실행되는 AI 브라우저 에이전트입니다. Chrome 확장 프로그램은 그중 Chrome 쪽 구성 요소로, 같은 컴퓨터의 Druzhe 프로그램이 내가 허용한 탭을 읽고 조작할 수 있게 합니다.',
  dateModified: '2026-12-03',
  sections: [
    {
      id: 'handles',
      heading: '확장 프로그램이 다루는 정보',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Page content of tabs Druzhe may use**(Druzhe가 사용할 수 있는 탭의 페이지 내용: Druzhe가 연 탭, 내가 연결한 탭, 또는 “Any tab”을 켠 경우 모든 탭): 에이전트가 작업을 수행하는 데 필요한 접근성 트리, 텍스트, 스크린샷, 네트워크 요청을 Chrome의 debugger API를 통해 다룹니다.',
            '**Requests held for your approval**(승인을 위해 보류된 요청): 동작이 전송하려는 요청의 메서드, 주소, 읽을 수 있는 양식 필드를 전송 전에 보여 줍니다. 프로필 값은 마스킹되고, 비밀번호나 토큰으로 보이는 필드는 숨겨집니다.',
            '**Settings**(설정): “Any tab” 스위치(`chrome.storage.local`)와 내가 연결한 탭 목록(`chrome.storage.session`, Chrome을 닫으면 삭제됨).',
          ],
        },
      ],
    },
    {
      id: 'where',
      heading: '정보가 가는 곳',
      blocks: [
        {
          kind: 'p',
          text: '모든 정보는 한 곳으로만 갑니다. Chrome의 네이티브 메시징(네트워크가 아닌 로컬 파이프)을 통해 내 컴퓨터의 Druzhe 프로그램으로 전달됩니다. 확장 프로그램은 자체적으로 네트워크 요청을 보내지 않고, 분석 도구가 없으며, 저희에게 아무것도 보내지 않습니다.',
        },
        { kind: 'p', text: '이후 Druzhe 프로그램이 하는 일은 실행 방식에 따라 다릅니다.' },
        {
          kind: 'list',
          items: [
            '**Claude, Codex, ChatGPT, Gemini 안에서 실행(MCP)**: 에이전트가 읽은 페이지 내용은 대화의 일부로 해당 AI 제공업체에 전송되며, 그 업체의 약관과 내 계정의 적용을 받습니다.',
            '**자체 API 키로 단독 실행**: 페이지 내용은 내가 설정한 모델 제공업체로 전송됩니다.',
            '**저장된 플로우 재실행**: AI 제공업체를 호출하지 않습니다.',
          ],
        },
        {
          kind: 'p',
          text: '플로우, 실행 기록, 감사 로그, 프로필 값은 내 컴퓨터의 Druzhe 데이터 디렉터리에 남습니다. 프로필 값은 모델에게 절대 보이지 않으며, Druzhe가 로컬에서 채워 넣습니다.',
        },
      ],
    },
    {
      id: 'never',
      heading: '절대 하지 않는 일',
      blocks: [
        {
          kind: 'list',
          items: [
            '데이터를 판매하거나 공유하거나, 광고나 신용 평가에 사용하는 일.',
            '내가 허용하지 않은 탭에서 동작하는 일.',
            '먼저 묻지 않고 제출, 게시, 결제, 삭제하는 일.',
          ],
        },
      ],
    },
    {
      id: 'contact',
      heading: '문의',
      blocks: [
        {
          kind: 'p',
          text: '질문과 요청은 프로젝트의 [GitHub 저장소](https://github.com/turman17/druzhe/issues)에 이슈로 남겨 주세요.',
        },
      ],
    },
  ],
};
