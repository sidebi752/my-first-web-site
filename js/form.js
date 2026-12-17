// form.js — Contact 폼 검증  ✍️ 직접 짜는 파일
//
// 목표 흐름:  입력/제출 → 검증 결과(에러 상태) 변경 → 에러 메시지 표시·숨김
//
// HTML에 이미 있는 것
//   <form id="contact-form" novalidate>   ← 브라우저 기본 검증을 끄고 직접 검증한다
//   input#name, input#email, textarea#message
//   p#name-error, p#email-error, p#message-error   ← 에러 메시지를 넣을 자리
//   p#form-result                                  ← 성공 메시지를 넣을 자리
// CSS에 이미 있는 것
//   .field__input.invalid  ← 빨간 테두리

const form = document.querySelector('#contact-form');
const resultEl = document.querySelector('#form-result');

// 이메일 형식 검사용 정규식 (완벽하진 않지만 과제에는 충분하다)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// TODO 1. 값을 받아 에러 목록을 돌려주는 함수 (화면은 건드리지 않는다)
//   - 입력: { name, email, message }  ← 구조분해 할당으로 꺼내 보기
//   - 출력: 에러가 있는 칸만 담은 객체. 예) { name: '이름을 입력해 주세요.', email: '이메일 형식이 아니에요.' }
//   - 공백만 입력한 경우도 빈 값으로 봐야 한다 → trim()
const validate = ({ name, email, message }) => {
  const errors = {};
  // 여기에 작성
  return errors;
};

// TODO 2. 에러 목록을 화면에 그리는 함수
//   - 세 칸(name, email, message)을 forEach로 돌면서
//     에러가 있으면: #칸-error 에 textContent로 메시지, 입력칸에 classList.add('invalid')
//     없으면:        메시지 비우기, classList.remove('invalid')
const renderErrors = (errors) => {
  // 여기에 작성
};

// TODO 3. 제출 이벤트
//   - form.addEventListener('submit', (event) => { ... })
//   - event.preventDefault() 로 새로고침을 막는다
//   - form.elements.name.value 처럼 값을 모아 validate → renderErrors
//   - 에러가 없으면 resultEl에 성공 메시지를 띄우고 form.reset()


// TODO 4. (선택) 입력 이벤트
//   - 사용자가 고쳐 쓰는 동안 해당 칸의 에러를 바로 지우거나 다시 검사해 보기
//   - form.addEventListener('input', ...) 하나로 세 칸을 모두 처리할 수 있다 (event.target)


// 다 짰다면 확인해 볼 것
//   [ ] 빈 칸으로 제출하면 세 칸 모두 아래에 에러가 뜬다
//   [ ] 공백만 넣어도 빈 칸으로 처리된다
//   [ ] 'abc' 같은 이메일은 형식 에러가 뜬다
//   [ ] 올바르게 채우면 성공 메시지가 뜨고 칸이 비워진다
