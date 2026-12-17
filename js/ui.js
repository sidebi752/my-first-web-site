// ui.js — 화면 동작 중 '패턴이 정해진' 것들 (완성본)
// 햄버거 메뉴, 부드러운 스크롤 후 메뉴 닫기, 헤더 배경 변경, 맨 위로 버튼, 스크롤 애니메이션
// 직접 짤 부분(다크 모드, 폼 검증, GitHub API)은 theme.js / form.js / projects.js에 있다.

// JS가 켜졌다는 표시. CSS는 이 클래스가 있을 때만 .reveal 요소를 숨겼다가 보여 준다.
document.documentElement.classList.add('js');

// 기준값 (README에도 같은 값을 적어 둔다)
const HEADER_SCROLL_Y = 60; // 이만큼 내려가면 헤더 배경이 바뀐다
const SCROLL_TOP_Y = 300; // 이만큼 내려가면 '맨 위로' 버튼이 나타난다
const REVEAL_THRESHOLD = 0.2; // 요소가 20% 보이면 나타나는 애니메이션 시작

const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.querySelector('.nav__menu');
const navLinks = document.querySelectorAll('.nav__link');
const scrollTopButton = document.querySelector('.scroll-top');

// ---------- 햄버거 메뉴 ----------
// 상태: 메뉴가 열려 있는가 → 클래스와 aria 속성으로 화면에 반영
const setMenuOpen = (isOpen) => {
  navMenu.classList.toggle('active', isOpen);
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

navToggle.addEventListener('click', () => {
  const isOpen = !navMenu.classList.contains('active');
  setMenuOpen(isOpen);
});

// 메뉴 링크를 누르면 해당 섹션으로 부드럽게 이동(CSS scroll-behavior)하고 모바일 메뉴는 닫는다.
navLinks.forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

// ---------- 스크롤에 따라 바뀌는 것들 ----------
const handleScroll = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY > HEADER_SCROLL_Y);
  scrollTopButton.classList.toggle('show', scrollY > SCROLL_TOP_Y);
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // 새로고침했을 때 이미 스크롤된 위치일 수 있으므로 한 번 실행

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- 스크롤 애니메이션 (Intersection Observer) ----------
const revealTargets = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    observer.unobserve(target); // 한 번 나타나면 더 볼 필요 없다
  });
}, { threshold: REVEAL_THRESHOLD });

revealTargets.forEach((el) => revealObserver.observe(el));

// ---------- 푸터 연도 ----------
const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
