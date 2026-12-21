# ☔ RainRide — 비 오는 날의 자전거

자기소개 포트폴리오에 **"대전 하천 자전거 지도"** 기획안을 대표 프로젝트로 담은 웹사이트입니다.
라이브러리 없이 HTML, CSS, JavaScript만으로 만들었습니다.

- 배포 URL: https://sidebi752.github.io/my-first-web-site/
- 저장소: https://github.com/sidebi752/my-first-web-site

## 주제와 고른 이유

하천 자전거길은 비가 오면 징검다리가 잠기고, 겨울에는 그늘진 구간만 얼어붙습니다. 그런데 지도에는 "지금 지나갈 수 있는가"라는 정보가 없습니다.
이 문제를 예측으로 풀어 보려는 기획을 소개하는 것이 이 사이트의 중심입니다.<br>
*모바일 관련하여*: 자전거 타기 시작할때는 화창했는데, 달리다 보니 비가 와서 흠뻑 젖었던 개인적인 경험에서 착안했습니다. 비가 올 가능성이 높거나 하천 수위가 급격히 늘어날 때 알려주는 어플이 있으면 좋겠다는 생각에서 출발한 기획입니다.

## 실행 방법

1. 이 저장소를 내려받습니다.
2. VS Code에서 폴더를 열고 **Live Server** 확장으로 `index.html`을 엽니다.
   - 파일을 더블클릭해서 열어도 대부분 동작하지만, 개발 중에는 Live Server를 권장합니다.

## 페이지 구성

| 섹션 | 내용 |
|---|---|
| Hero | 한 줄 소개와 버튼 2개 (기획안 보기, 연락하기) |
| About | 프로필 일러스트와 자기소개 |
| Skills | 배우고 있는 기술 |
| 기획안 | 문제 정의, 예측할 세 가지, 안전 원칙, 가상 예시 화면, 남은 과제 |
| Projects | GitHub API로 불러온 저장소 카드 |
| Contact | 이름, 이메일, 메시지 폼 |
| Footer | 저작권, GitHub 링크 |

## 기능

- 반응형 레이아웃 (모바일 우선, 768px과 1024px에서 레이아웃 변경)
- 햄버거 메뉴 (모바일)
- 부드러운 스크롤 (`scroll-behavior: smooth`)
- 스크롤하면 헤더 배경 변경, 맨 위로 버튼 표시
- 스크롤하면 섹션이 나타나는 애니메이션 (Intersection Observer)
- 날씨 테마: **맑은 날**(라이트, 해와 흰 구름) ↔ **흐린 날**(다크, 먹구름과 빗줄기). 새로고침해도 유지 (localStorage)
- 문의 폼 검증 (빈 칸, 공백만 입력, 이메일 형식)
- GitHub 저장소 목록 (로딩, 성공, 에러, 빈 상태)
- "움직임 줄이기" 설정 사용자에게는 애니메이션 끄기

## 기준값

| 항목 | 값 | 위치 |
|---|---|---|
| 헤더 배경이 바뀌는 스크롤 위치 | 60px | `js/ui.js` `HEADER_SCROLL_Y` |
| 맨 위로 버튼이 나타나는 스크롤 위치 | 300px | `js/ui.js` `SCROLL_TOP_Y` |
| 스크롤 애니메이션 시작 비율 | 0.2 (20% 보일 때) | `js/ui.js` `REVEAL_THRESHOLD` |

## 상태 관리: `state` 객체 하나로 모으기

화면에서 바뀌는 값은 모두 [`js/state.js`](js/state.js)의 `state` 객체 한곳에 둡니다.
개발자 도구 콘솔에 `state`를 입력하면 지금 상태를 바로 볼 수 있습니다.

```js
const state = {
  theme: 'light',                       // 'light'(맑음) | 'dark'(흐림)
  menuOpen: false,                      // 모바일 메뉴 열림 여부
  scroll: { headerSolid: false, showTopButton: false },
  projects: { status: 'idle', items: [], errorMessage: '' },
  form: { errors: {}, resultMessage: '' },
};
```

모든 기능이 같은 규칙을 따릅니다.

1. 이벤트가 일어나면 `state`의 값만 바꾼다.
2. 그 기능의 `render` 함수를 부른다.
3. `render` 함수는 `state`만 보고 화면을 그린다. 화면(DOM)을 읽어서 판단하지 않는다.

```
이벤트 ──▶ state 변경 ──▶ render() ──▶ 화면
```

이렇게 나눈 이유:
- **추적이 쉽다**: 화면이 이상하면 `state`부터 보면 됩니다. 상태가 맞는데 화면이 틀리면 `render` 문제이고, 상태가 틀리면 이벤트 처리 문제입니다.
- **화면이 어긋나지 않는다**: 화면을 그리는 곳이 기능마다 한 군데뿐이라, 같은 상태인데 화면이 다르게 보이는 일이 없습니다.
- **React로 이어진다**: 다음 과제의 React `useState`도 "상태를 바꾸면 화면이 다시 그려진다"는 같은 생각입니다.

### 상태 → 화면 흐름

| 이벤트 | 바뀌는 상태 | render 함수 | 화면 변화 |
|---|---|---|---|
| 날씨 버튼 클릭 | `state.theme` | `renderTheme()` | `data-theme`, Hero 하늘(해/비), 버튼 글자, 날씨 문구 |
| 햄버거 클릭, 메뉴 링크 클릭 | `state.menuOpen` | `renderMenu()` | 메뉴 표시·숨김, 버튼 X 모양, `aria-expanded` |
| 스크롤 | `state.scroll` | `renderScroll()` | 헤더 배경(60px), 맨 위로 버튼(300px) |
| 페이지 열림, 다시 시도 클릭 | `state.projects` | `renderProjects()` | 아래 표 참고 |
| 폼 제출, 입력 | `state.form` | `renderForm()` | 칸별 에러 문구·빨간 테두리, 성공 메시지 |

### Projects 상태별 화면

| `status` | 언제 | 화면 |
|---|---|---|
| `loading` | 요청 시작 | 스피너 + "불러오는 중..." |
| `success` | 저장소가 1개 이상 | 저장소 카드 목록 |
| `empty` | 저장소가 0개 (포크 제외) | "표시할 프로젝트가 없습니다." |
| `error` | 403(요청 한도), 404(사용자 없음), 오프라인 등 | 실패 이유 + 다시 시도 버튼 |

### 시작 테마 고르는 순서

① localStorage에 저장된 값 → ② 운영체제의 다크 모드 설정(`prefers-color-scheme`) → ③ 맑은 날

## 시맨틱 태그를 고른 기준

`div`만 쓰면 화면은 같아도 "이 부분이 무엇인지"를 브라우저, 화면 낭독기, 검색 엔진이 알 수 없습니다.
그래서 각 부분의 **역할**에 맞는 태그를 골랐습니다.

| 태그 | 쓴 곳 | 고른 이유 |
|---|---|---|
| `<header>` | 페이지 맨 위 로고·메뉴 영역, 기획안 섹션의 제목 묶음 | 페이지나 구역의 **머리말**이라서 |
| `<nav>` | 섹션 이동 메뉴 | 사이트 안을 **이동하는 링크 모음**이라서. 화면 낭독기가 "탐색 영역"으로 바로 건너갈 수 있음 |
| `<main>` | Hero부터 Contact까지 | 페이지의 **본문**은 하나뿐이라서. 머리말·꼬리말과 구분됨 |
| `<section>` | Hero, About, Skills, 기획안, Projects, Contact | 각각 **제목(h1·h2)을 가진 주제 구역**이라서. 메뉴의 앵커(`#about` 등)가 가리키는 단위이기도 함 |
| `<article>` | 기획안 카드 3개, 기획안의 각 설명 블록, GitHub 저장소 카드 | 떼어 내서 **다른 곳에 따로 보여 줘도 뜻이 통하는 독립된 내용**이라서 |
| `<footer>` | 저작권과 GitHub 링크 | 페이지의 **꼬리말**이라서 |
| `<label for>` | 폼의 세 입력칸 | 라벨을 눌러도 입력칸에 커서가 가고, 화면 낭독기가 칸 이름을 읽어 줌 |
| `<table>` + `<caption>` | 예측이 틀리는 방향 비교 | 행과 열이 있는 **표 데이터**라서. 레이아웃용으로는 쓰지 않음 |

## 이벤트를 연결한 방식: `addEventListener`

HTML에 `onclick="..."`을 쓰지 않고, 모든 이벤트를 JS 파일에서 `addEventListener`로 연결했습니다.

- **구조와 동작의 분리**: HTML은 "무엇이 있는지"만, JS는 "어떻게 움직이는지"만 담습니다. 동작을 고칠 때 HTML을 열 필요가 없습니다.
- **한 요소에 여러 동작**: `onclick` 속성에는 핸들러가 하나만 들어가서, 새로 넣으면 기존 것을 덮어씁니다. `addEventListener`는 여러 개를 붙일 수 있어서, 기존 코드를 건드리지 않고 기능을 더할 수 있습니다.
- **이름이 HTML에 묶이지 않음**: `onclick="openMenu()"`는 HTML이 함수 이름을 글자로 부르는 방식이라, 함수 이름을 바꾸면 HTML까지 찾아 고쳐야 하고 오타가 나도 실행 전에는 알기 어렵습니다. `addEventListener`는 함수 자체를 넘기므로 JS 안에서 끝납니다.
- **옵션 사용**: 스크롤 이벤트에 `{ passive: true }`를 줘서 스크롤을 막지 않겠다고 브라우저에 알려 부드럽게 동작하게 했습니다.

### 이벤트 위임 (부모 하나가 대신 받기)

자식마다 이벤트를 붙이지 않고 **부모 하나에 붙여서** 이벤트가 위로 전달되는 성질(버블링)을 이용한 곳입니다.

| 위치 | 부모 | 대신 받는 것 | 이유 |
|---|---|---|---|
| `js/form.js` | `<form>` | 이름·이메일·메시지 세 칸의 `input` | 칸마다 따로 붙이지 않아도 `event.target.name`으로 어느 칸인지 알 수 있음 |
| `js/projects.js` | `#project-list` | 다시 시도 버튼의 `click` | 버튼은 에러가 날 때마다 `innerHTML`로 새로 만들어짐. 부모에 한 번만 붙여 두면 다시 붙일 필요가 없음 |

## 파일 구조

```
.
├── index.html          메인 페이지
├── css/
│   └── style.css       변수(라이트/다크), 레이아웃, 반응형
├── js/                 (defer로 아래 순서대로 실행)
│   ├── state.js        모든 상태를 모은 state 객체
│   ├── ui.js           햄버거 메뉴, 스크롤 효과, 애니메이션
│   ├── theme.js        날씨 테마 (맑음/흐림 = 라이트/다크)
│   ├── form.js         문의 폼 검증
│   └── projects.js     GitHub API 연동
├── images/
│   └── profile.svg     프로필 일러스트
├── docs/
│   └── screenshots/    README용 실행 화면 캡처
└── practice/
    ├── web1.html       처음 HTML을 배우며 만든 연습 파일
    └── 작업기록.md     Claude code와 대화하며 기획하고 작업한 내용 요약
```

## 사용 기술

HTML5, CSS3 (Flexbox, Grid, CSS 변수, 미디어 쿼리), JavaScript (ES6+, fetch, async/await, Intersection Observer)

## 진행 상황

- [x] `index.html`의 이름과 About 문단을 내 말로 고치기
- [x] `js/theme.js`: 다크 모드 (저장된 값이 없으면 시스템 설정을 따름)
- [x] `js/form.js`: 폼 검증 (제출 시 검사, 에러가 난 칸은 입력하는 동안 다시 검사)
- [x] `js/projects.js`: GitHub API와 네 가지 상태 (403·404·오프라인 메시지 구분, 포크 저장소 제외)
- [x] GitHub Pages 배포 후 위에 URL 적기
- [x] 스크린샷 (데스크톱, 모바일, 다크 모드)을 `docs/screenshots/`에 넣고 아래에 연결

## 스크린샷

### 데스크톱 · 맑은 날 (라이트)

![맑은 날 테마의 첫 화면. 하늘색 배경에 해와 구름이 있다](docs/screenshots/rainride_main.png)

### 데스크톱 · 흐린 날 (다크)

![흐린 날 테마의 첫 화면. 어두운 회청색 배경에 먹구름과 빗줄기가 있다](docs/screenshots/rainride_dark.png)

### 흐린 날 · About과 Skills

![흐린 날 테마의 About 섹션과 Skills 카드](docs/screenshots/rainride_about-skills.png)

### 모바일 · 햄버거 메뉴 열림

![모바일 화면에서 햄버거 메뉴를 연 모습](docs/screenshots/rainride_hamburger.png)

### 모바일 · Contact 폼과 Footer

![모바일 화면의 문의 폼과 푸터](docs/screenshots/rainride_contact-footer.png)

## 다음 단계

다음 과제(React SPA)에서는 이 기획을 이어서 **구간 상태 제보** 기능으로 발전시킬 계획입니다.
제보를 등록, 조회, 수정, 삭제하는 데이터 하나를 중심으로 만들어 볼 예정입니다.
추가로, 사용자에게 알람을 주는 기능도 더해볼 계획입니다.
