// state.js — 화면의 모든 상태를 한곳에 모은 객체 (가장 먼저 불러온다)
//
// 규칙 (모든 기능이 똑같이 따른다)
//   1. 이벤트가 일어나면  →  state의 값만 바꾼다
//   2. 그다음 그 기능의 render 함수를 부른다
//   3. render 함수는 state만 보고 화면(DOM)을 그린다  (DOM을 보고 판단하지 않는다)
//
//   이벤트 ──▶ state 변경 ──▶ render(state) ──▶ 화면
//
// 개발자 도구 콘솔에 `state`를 입력하면 지금 상태를 바로 볼 수 있다.

const state = {
  // 날씨 테마: 'light'(맑음) | 'dark'(흐림)       → theme.js
  theme: 'light',

  // 모바일 햄버거 메뉴가 열려 있는가                 → ui.js
  menuOpen: false,

  // 스크롤 위치에 따라 달라지는 것                    → ui.js
  scroll: {
    headerSolid: false, // 60px 넘게 내려왔는가 → 헤더 배경
    showTopButton: false, // 300px 넘게 내려왔는가 → 맨 위로 버튼
  },

  // GitHub 저장소 목록                                → projects.js
  projects: {
    status: 'idle', // 'idle' | 'loading' | 'success' | 'empty' | 'error'
    items: [], // 화면에 보여 줄 저장소 배열
    errorMessage: '', // 에러일 때 보여 줄 이유
  },

  // 문의 폼                                          → form.js
  form: {
    errors: {}, // 예) { email: '이메일 형식이 올바르지 않아요.' }
    resultMessage: '', // 제출 성공 메시지
  },
};
