// projects.js — GitHub 저장소 목록
// 사용하는 상태: state.projects (state.js)
//
// 흐름:  API 요청 → state.projects.status 변경 → renderProjects() → Projects 영역 다시 그리기
//        status:  'loading' → 'success' | 'empty' | 'error'
// 주의: 로그인 없이 부르면 시간당 60회 제한이 있다. 넘으면 403이 오고, 에러 상태로 보여 준다.

const GITHUB_USER = 'sidebi752';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=12`;

const listEl = document.querySelector('#project-list');

// 외부에서 받은 글자를 innerHTML에 넣기 전에 HTML로 해석되지 않게 바꾼다
const escapeHTML = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

// 저장소 하나 → 카드 HTML
const createCard = ({ name, html_url, description, stargazers_count, language }) => `
  <article class="project-card">
    <h3 class="project-card__title">
      <a href="${escapeHTML(html_url)}" target="_blank" rel="noopener">${escapeHTML(name)}</a>
    </h3>
    <p class="project-card__desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <p class="project-card__meta">
      <span>⭐ ${stargazers_count}</span>
      <span>${escapeHTML(language ?? '기타')}</span>
    </p>
  </article>`;

// 상태별로 그릴 HTML (status → HTML 문자열)
const VIEWS = {
  idle: () => '',
  loading: () => `
    <div class="status">
      <div class="spinner" aria-hidden="true"></div>
      프로젝트를 불러오는 중...
    </div>`,
  success: ({ items }) => items.map(createCard).join(''),
  empty: () => '<div class="status">표시할 프로젝트가 없습니다.</div>',
  error: ({ errorMessage }) => `
    <div class="status status--error">
      프로젝트를 불러올 수 없습니다.<br>${escapeHTML(errorMessage)}
      <br><button class="btn btn--primary retry" type="button">다시 시도</button>
    </div>`,
};

// render: state.projects → Projects 영역
const renderProjects = () => {
  const { status } = state.projects;
  listEl.innerHTML = VIEWS[status](state.projects);
  listEl.setAttribute('aria-busy', String(status === 'loading'));
};

// 상태를 바꾸고 바로 다시 그린다
const setProjectsState = (nextProjects) => {
  state.projects = { ...state.projects, ...nextProjects };
  renderProjects();
};

// 다시 시도 버튼은 innerHTML로 계속 새로 만들어지므로,
// 매번 붙이는 대신 바깥 목록(listEl)에 한 번만 붙여서 받는다 (이벤트 위임)
listEl.addEventListener('click', ({ target }) => {
  if (target.closest('.retry')) loadProjects();
});

// 응답 코드에 따라 사용자에게 보여 줄 이유
const describeError = (status) => {
  if (status === 403) return '요청 한도를 넘었어요. 잠시 후 다시 시도해 주세요.';
  if (status === 404) return 'GitHub 사용자를 찾을 수 없어요.';
  return `서버 응답 오류 (${status})`;
};

// ---------- 데이터 가져오기 ----------
async function loadProjects() {
  setProjectsState({ status: 'loading', errorMessage: '' });

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(describeError(response.status));
    }

    const repos = await response.json();
    const ownRepos = repos.filter((repo) => !repo.fork); // 포크한 저장소는 뺀다

    setProjectsState({
      status: ownRepos.length === 0 ? 'empty' : 'success',
      items: ownRepos,
    });
  } catch (error) {
    // fetch 자체가 실패하면(오프라인 등) TypeError가 온다
    const errorMessage = error instanceof TypeError ? '네트워크 연결을 확인해 주세요.' : error.message;
    setProjectsState({ status: 'error', items: [], errorMessage });
  }
}

loadProjects();
