// theme.js — 다크 모드  ✍️ 직접 짜는 파일
//
// 목표 흐름:  버튼 클릭 → 테마 상태 변경 → 화면(data-theme) 갱신 → localStorage 저장
//             새로고침 → localStorage에서 읽기 → 같은 테마로 시작
//
// CSS는 이미 준비돼 있다.
//   <html data-theme="dark"> 가 되면 css/style.css의 [data-theme="dark"] 변수가 적용된다.

const THEME_KEY = 'theme'; // localStorage에 저장할 이름
const themeToggle = document.querySelector('.theme-toggle');

// TODO 1. 테마를 화면에 적용하는 함수
//   - theme 값은 'light' 또는 'dark'
//   - document.documentElement.dataset.theme 에 값을 넣는다
//   - 버튼 글자를 바꾼다 (예: 다크일 때 '☀️', 라이트일 때 '🌙') → textContent
//   - 버튼의 aria-pressed 를 'true' / 'false' 로 바꾼다 → setAttribute
const applyTheme = (theme) => {
  // 여기에 작성
};

// TODO 2. 시작할 때 저장된 테마 불러오기
//   - localStorage.getItem(THEME_KEY) 로 읽는다
//   - 값이 없으면 'light' 로 시작한다
//   - (보너스) 값이 없을 때 window.matchMedia('(prefers-color-scheme: dark)').matches 로
//     시스템 설정을 따라가 보기
//   - 힌트: 개인정보 보호 모드 등에서는 localStorage 접근이 실패할 수 있다 → try/catch


// TODO 3. 버튼 클릭 이벤트 연결
//   - themeToggle.addEventListener('click', () => { ... })
//   - 지금 테마의 반대를 구해서 applyTheme 하고, localStorage.setItem 으로 저장한다


// 다 짰다면 확인해 볼 것
//   [ ] 버튼을 누르면 색이 바뀐다
//   [ ] 새로고침해도 마지막 테마가 유지된다
//   [ ] 개발자 도구 > Application > Local Storage 에 'theme' 값이 보인다
