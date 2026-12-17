// theme.js — 다크 모드
//
// 흐름:  버튼 클릭 → 테마 상태 변경 → 화면(data-theme) 갱신 → localStorage 저장
//        새로고침 → localStorage에서 읽기 → 같은 테마로 시작
// CSS는 <html data-theme="dark">일 때 [data-theme="dark"] 변수를 적용한다.

const THEME_KEY = 'theme'; // localStorage에 저장할 이름
const themeToggle = document.querySelector('.theme-toggle');

// 상태: 지금 테마 ('light' | 'dark')
let currentTheme = 'light';

// 상태를 화면에 반영한다
const applyTheme = (theme) => {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;

  const isDark = theme === 'dark';
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 개인정보 보호 모드 등에서는 localStorage 접근이 실패할 수 있어 try/catch로 감싼다
const loadSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // 저장이 안 돼도 이번 화면에서는 테마가 바뀌므로 그냥 넘어간다
  }
};

// 시작 테마: 저장된 값 → 없으면 시스템 설정(보너스) → 그것도 아니면 라이트
const getInitialTheme = () => {
  const saved = loadSavedTheme();
  if (saved === 'light' || saved === 'dark') return saved;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

applyTheme(getInitialTheme());

themeToggle.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});
