// projects.js — GitHub 저장소 목록  ✍️ 직접 짜는 파일
//
// 목표 흐름:  API 요청 → 상태(loading / success / empty / error) 변경 → Projects 영역 다시 그리기
//
// 그릴 곳:  <div id="project-list">  (CSS의 Grid가 이미 적용돼 있다)
// 쓸 수 있는 CSS 클래스
//   카드      : <article class="project-card">
//                 <h3 class="project-card__title"><a href="...">이름</a></h3>
//                 <p class="project-card__desc">설명</p>
//                 <p class="project-card__meta"><span>⭐ 3</span><span>JavaScript</span></p>
//               </article>
//   로딩      : <div class="status"><div class="spinner"></div>불러오는 중...</div>
//   에러      : <div class="status status--error">프로젝트를 불러올 수 없습니다.
//                 <br><button class="btn btn--primary retry" type="button">다시 시도</button></div>
//   빈 상태   : <div class="status">표시할 프로젝트가 없습니다.</div>
//
// 주의: 로그인 없이 부르면 시간당 60회 제한이 있다. 새로고침을 너무 자주 하면 403이 온다.
//       403도 '에러 상태'로 보여 주면 된다.

const GITHUB_USER = 'sidebi752';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=12`;

const listEl = document.querySelector('#project-list');

// TODO 1. 상태별로 화면을 그리는 함수들
//   - 템플릿 리터럴(`...${값}...`)로 HTML 문자열을 만들어 listEl.innerHTML 에 넣는다
//   - 성공 상태는 repos.map(repo => `<article ...>`).join('') 형태
//   - repo 객체에서 쓸 값: name, html_url, description, stargazers_count, language
//     → 구조분해 할당으로 꺼내 보기:  ({ name, html_url, description }) => ...
//   - description이 null 인 저장소도 있다 → '설명이 없습니다.' 같은 기본값
const renderLoading = () => {
  // 여기에 작성
};

const renderError = () => {
  // 여기에 작성
  // 에러 화면을 그린 뒤 .retry 버튼에 click 이벤트로 loadProjects 를 다시 연결한다
};

const renderEmpty = () => {
  // 여기에 작성
};

const renderProjects = (repos) => {
  // 여기에 작성
};

// TODO 2. 데이터를 가져오는 함수 (async/await + try/catch)
//   1) renderLoading()
//   2) const response = await fetch(API_URL)
//   3) response.ok 가 false 면 (403 포함) throw new Error(...)
//   4) const repos = await response.json()
//   5) (선택) fork 한 저장소는 filter 로 빼 보기:  repos.filter(repo => !repo.fork)
//   6) 개수가 0이면 renderEmpty(), 아니면 renderProjects(repos)
//   7) catch 에서는 renderError()
const loadProjects = async () => {
  // 여기에 작성
};

// TODO 3. 페이지가 열리면 loadProjects() 호출


// 다 짰다면 확인해 볼 것
//   [ ] 처음에 스피너가 잠깐 보였다가 카드가 뜬다
//   [ ] 개발자 도구 > Network 에서 'Offline' 으로 바꾸고 새로고침 → 에러 + 다시 시도 버튼
//   [ ] GITHUB_USER 를 존재하지 않는 이름으로 바꾸면? (404 → 에러 상태)
//   [ ] 저장소가 없는 계정이면 빈 상태 메시지
