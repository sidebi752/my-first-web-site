// projects.js — GitHub 저장소 목록
//
// 흐름:  API 요청 → 상태(loading / success / empty / error) 변경 → Projects 영역 다시 그리기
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

// ---------- 상태별 화면 ----------
const renderLoading = () => {
  listEl.setAttribute('aria-busy', 'true');
  listEl.innerHTML = `
    <div class="status">
      <div class="spinner" aria-hidden="true"></div>
      프로젝트를 불러오는 중...
    </div>`;
};

const renderError = (message) => {
  listEl.setAttribute('aria-busy', 'false');
  listEl.innerHTML = `
    <div class="status status--error">
      프로젝트를 불러올 수 없습니다.<br>${escapeHTML(message)}
      <br><button class="btn btn--primary retry" type="button">다시 시도</button>
    </div>`;
  // 버튼은 innerHTML로 새로 만들어졌으므로 그릴 때마다 이벤트를 다시 연결한다
  listEl.querySelector('.retry').addEventListener('click', loadProjects);
};

const renderEmpty = () => {
  listEl.setAttribute('aria-busy', 'false');
  listEl.innerHTML = '<div class="status">표시할 프로젝트가 없습니다.</div>';
};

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

const renderProjects = (repos) => {
  listEl.setAttribute('aria-busy', 'false');
  listEl.innerHTML = repos.map(createCard).join('');
};

// 응답 코드에 따라 사용자에게 보여 줄 이유
const describeError = (status) => {
  if (status === 403) return '요청 한도를 넘었어요. 잠시 후 다시 시도해 주세요.';
  if (status === 404) return 'GitHub 사용자를 찾을 수 없어요.';
  return `서버 응답 오류 (${status})`;
};

// ---------- 데이터 가져오기 ----------
async function loadProjects() {
  renderLoading();

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(describeError(response.status));
    }

    const repos = await response.json();
    const ownRepos = repos.filter((repo) => !repo.fork); // 포크한 저장소는 뺀다

    if (ownRepos.length === 0) {
      renderEmpty();
    } else {
      renderProjects(ownRepos);
    }
  } catch (error) {
    // fetch 자체가 실패하면(오프라인 등) TypeError가 온다
    const message = error instanceof TypeError ? '네트워크 연결을 확인해 주세요.' : error.message;
    renderError(message);
  }
}

loadProjects();
