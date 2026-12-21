// theme.js — 날씨 테마 (맑은 날 = 라이트, 흐린 날 = 다크)
//
// 흐름:  버튼 클릭 → 테마 상태 변경 → 화면(data-theme, 버튼, 날씨 문구) 갱신 → localStorage 저장
//        새로고침 → localStorage에서 읽기 → 같은 테마로 시작
// CSS는 <html data-theme="dark">일 때 [data-theme="dark"] 변수(흐린 날 색)와 빗줄기 효과를 적용한다.

const THEME_KEY = 'theme'; // localStorage에 저장할 이름
const themeToggle = document.querySelector('.theme-toggle');
const weatherNote = document.querySelector('#weather-note');

// 테마별로 화면에 보여 줄 글자를 한곳에 모아 둔다
const WEATHER = {
  light: {
    button: '☀️ 맑음',
    note: '☀️ 맑음 · 자전거 타기 좋은 날이에요',
    nextLabel: '흐린 날 테마로 전환',
  },
  dark: {
    button: '🌧️ 흐림',
    note: '🌧️ 흐림 · 징검다리 상태를 확인하고 출발하세요',
    nextLabel: '맑은 날 테마로 전환',
  },
};

// 상태: 지금 테마 ('light' | 'dark')
let currentTheme = 'light';

// 상태를 화면에 반영한다
const applyTheme = (theme) => {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;

  const { button, note, nextLabel } = WEATHER[theme];
  themeToggle.textContent = button;
  themeToggle.setAttribute('aria-label', nextLabel);
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  if (weatherNote) weatherNote.textContent = note;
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

// 시작 테마: 저장된 값 → 없으면 시스템 설정(보너스) → 그것도 아니면 맑은 날
const getInitialTheme = () => {
  const saved = loadSavedTheme();
  if (saved in WEATHER) return saved;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

applyTheme(getInitialTheme());

themeToggle.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});
