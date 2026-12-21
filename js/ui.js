// ui.js — 햄버거 메뉴, 스크롤에 따른 헤더·맨 위로 버튼, 스크롤 애니메이션
// 사용하는 상태: state.menuOpen, state.scroll (state.js)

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
// render: state.menuOpen → 메뉴·버튼 클래스와 aria 속성
const renderMenu = () => {
  const { menuOpen } = state;
  navMenu.classList.toggle('active', menuOpen);
  navToggle.classList.toggle('active', menuOpen);
  navToggle.setAttribute('aria-expanded', String(menuOpen));
  navToggle.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const setMenuOpen = (isOpen) => {
  state.menuOpen = isOpen; // 1. 상태 변경
  renderMenu(); // 2. 화면 갱신
};

navToggle.addEventListener('click', () => setMenuOpen(!state.menuOpen));

// 메뉴 링크를 누르면 해당 섹션으로 부드럽게 이동(CSS scroll-behavior)하고 모바일 메뉴는 닫는다.
navLinks.forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

// ---------- 스크롤에 따라 바뀌는 것들 ----------
// render: state.scroll → 헤더 배경, 맨 위로 버튼
const renderScroll = () => {
  const { headerSolid, showTopButton } = state.scroll;
  header.classList.toggle('scrolled', headerSolid);
  scrollTopButton.classList.toggle('show', showTopButton);
};

const handleScroll = () => {
  const { scrollY } = window;
  state.scroll = {
    headerSolid: scrollY > HEADER_SCROLL_Y,
    showTopButton: scrollY > SCROLL_TOP_Y,
  };
  renderScroll();
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // 새로고침했을 때 이미 스크롤된 위치일 수 있으므로 한 번 실행

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- 스크롤 애니메이션 (Intersection Observer) ----------
// 한 번 나타나면 끝나는 장식 효과라 state에 두지 않고 클래스만 붙인다.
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
