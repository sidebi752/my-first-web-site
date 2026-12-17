# ☔ RainRide — 비 오는 날의 자전거

자기소개 포트폴리오에 **"대전 하천 자전거 지도"** 기획안을 대표 프로젝트로 담은 웹사이트입니다.
라이브러리 없이 HTML, CSS, JavaScript만으로 만들었습니다.

- 배포 URL: `TODO: GitHub Pages 주소`
- 저장소: https://github.com/sidebi752/my-first-web-site

## 주제와 고른 이유

하천 자전거길은 비가 오면 징검다리가 잠기고, 겨울에는 그늘진 구간만 얼어붙습니다. 그런데 지도에는 "지금 지나갈 수 있는가"라는 정보가 없습니다.
이 문제를 예측으로 풀어 보려는 기획을 소개하는 것이 이 사이트의 중심입니다.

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
- 다크 모드 + 새로고침 후 유지 (localStorage)
- 문의 폼 검증 (빈 칸, 공백만 입력, 이메일 형식)
- GitHub 저장소 목록 (로딩, 성공, 에러, 빈 상태)
- "움직임 줄이기" 설정 사용자에게는 애니메이션 끄기

## 기준값

| 항목 | 값 | 위치 |
|---|---|---|
| 헤더 배경이 바뀌는 스크롤 위치 | 60px | `js/ui.js` `HEADER_SCROLL_Y` |
| 맨 위로 버튼이 나타나는 스크롤 위치 | 300px | `js/ui.js` `SCROLL_TOP_Y` |
| 스크롤 애니메이션 시작 비율 | 0.2 (20% 보일 때) | `js/ui.js` `REVEAL_THRESHOLD` |

## 상태 → 화면 흐름

| 이벤트 | 바뀌는 상태 | 화면 변화 |
|---|---|---|
| 테마 버튼 클릭 | 테마 (`light` / `dark`) | `data-theme` 변경 → 전체 색상 변경 |
| 페이지 열림, 다시 시도 클릭 | 요청 상태 (로딩 / 성공 / 에러 / 빈) | Projects 영역 내용 변경 |
| 폼 제출, 입력 | 칸별 에러 | 에러 메시지 표시·숨김, 성공 메시지 |
| 햄버거 클릭 | 메뉴 열림 여부 | 메뉴 표시·숨김, 버튼 모양 변경 |

## 파일 구조

```
.
├── index.html          메인 페이지
├── css/
│   └── style.css       변수(라이트/다크), 레이아웃, 반응형
├── js/
│   ├── ui.js           햄버거 메뉴, 스크롤 효과, 애니메이션
│   ├── theme.js        다크 모드
│   ├── form.js         문의 폼 검증
│   └── projects.js     GitHub API 연동
├── images/
│   └── profile.svg     프로필 일러스트
└── practice/
    └── web1.html       처음 HTML을 배우며 만든 연습 파일
```

## 사용 기술

HTML5, CSS3 (Flexbox, Grid, CSS 변수, 미디어 쿼리), JavaScript (ES6+, fetch, async/await, Intersection Observer)

## 직접 채울 부분 (진행 상황)

- [ ] `index.html`의 `[이름]` 두 곳과 About 문단을 내 말로 고치기
- [ ] `js/theme.js`: 다크 모드
- [ ] `js/form.js`: 폼 검증
- [ ] `js/projects.js`: GitHub API와 네 가지 상태
- [ ] GitHub Pages 배포 후 위에 URL 적기
- [ ] 스크린샷 (데스크톱, 모바일, 다크 모드)을 `docs/screenshots/`에 넣고 아래에 연결

## 스크린샷

`TODO`

## 다음 단계

다음 과제(React SPA)에서는 이 기획을 이어서 **구간 상태 제보** 기능으로 발전시킬 계획입니다.
제보를 등록, 조회, 수정, 삭제하는 데이터 하나를 중심으로 만들어 볼 예정입니다.
