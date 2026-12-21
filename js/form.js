// form.js — Contact 폼 검증
// 사용하는 상태: state.form (state.js)
//
// 흐름:  제출/입력 → state.form.errors 변경 → renderForm() → 에러 메시지 표시·숨김
// <form novalidate>로 브라우저 기본 검증을 끄고 직접 검증한다.

const form = document.querySelector('#contact-form');
const resultEl = document.querySelector('#form-result');

const FIELDS = ['name', 'email', 'message'];

// 이메일 형식 검사용 정규식 (완벽하진 않지만 과제에는 충분하다)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 값을 받아 에러 목록을 돌려준다 (state도 화면도 건드리지 않는 순수 함수)
const validate = ({ name, email, message }) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = '이름을 입력해 주세요.';
  }

  if (!email.trim()) {
    errors.email = '이메일을 입력해 주세요.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = '이메일 형식이 올바르지 않아요. 예) rider@example.com';
  }

  if (!message.trim()) {
    errors.message = '메시지를 입력해 주세요.';
  }

  return errors;
};

// 폼에서 현재 값을 모은다
const getValues = () => {
  const { name, email, message } = form.elements;
  return { name: name.value, email: email.value, message: message.value };
};

// render: state.form → 칸별 에러 문구·빨간 테두리, 성공 메시지
const renderForm = () => {
  const { errors, resultMessage } = state.form;

  FIELDS.forEach((field) => {
    const input = form.elements[field];
    const errorEl = document.querySelector(`#${field}-error`);
    const errorMessage = errors[field] ?? '';
    const hasError = errorMessage !== '';

    errorEl.textContent = errorMessage;
    input.classList.toggle('invalid', hasError);
    input.setAttribute('aria-invalid', String(hasError));
  });

  resultEl.textContent = resultMessage;
};

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침(기본 제출)을 막는다

  const values = getValues();
  const errors = validate(values);
  const errorFields = Object.keys(errors);

  // 1. 상태 변경
  state.form = {
    errors,
    resultMessage: errorFields.length === 0
      ? `${values.name.trim()}님, 메시지가 접수되었어요. 고맙습니다!`
      : '',
  };

  // 2. 화면 갱신
  renderForm();

  if (errorFields.length > 0) {
    form.elements[errorFields[0]].focus(); // 첫 번째 잘못된 칸으로 이동
    return;
  }

  // 실제 전송은 하지 않는다 (보너스 과제: Formspree 등 연동)
  form.reset();
});

// 이벤트 위임: 세 칸에 따로 붙이지 않고 form 하나에서 input 이벤트를 받는다.
// 이미 에러가 표시된 칸은 고쳐 쓰는 동안 바로 다시 검사한다.
form.addEventListener('input', ({ target }) => {
  const field = target.name;
  if (!FIELDS.includes(field)) return;

  const { errors } = state.form;
  const nextErrors = { ...errors };

  if (field in errors) {
    const fieldError = validate(getValues())[field];
    if (fieldError) {
      nextErrors[field] = fieldError;
    } else {
      delete nextErrors[field];
    }
  }

  state.form = { errors: nextErrors, resultMessage: '' };
  renderForm();
});
