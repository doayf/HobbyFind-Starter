# HobbyFind IA (Information Architecture)

## 1. 전체 사이트맵 구조 (Site Map)

```text
HobbyFind
│
├── /
│   ├── Top Bar
│   │   ├── 로고
│   │   ├── 운동형
│   │   ├── 지능형
│   │   └── 예술형
│   │
│   ├── Hero Section
│   │
│   └── 취미 카드 그리드
│       ├── 운동형 취미
│       ├── 지능형 취미
│       └── 예술형 취미
│
├── /sports
│   ├── 카테고리 제목
│   ├── 소개 문구
│   └── 운동형 취미 카드 그리드
│
├── /intellectual
│   ├── 카테고리 제목
│   ├── 소개 문구
│   └── 지능형 취미 카드 그리드
│
└── /art
    ├── 카테고리 제목
    ├── 소개 문구
    └── 예술형 취미 카드 그리드
```

---

# 2. 사용자 흐름 (User Flow)

## 전체 취미 탐색

```text
서비스 접속
↓
루트페이지 진입
↓
전체 취미 확인
↓
관심 취미 탐색
↓
종료
```

---

## 카테고리 기반 탐색

```text
서비스 접속
↓
루트페이지 진입
↓
카테고리 선택
↓
카테고리 전용 페이지 이동
↓
해당 취미 목록 탐색
↓
종료
```

---

## 예술형 취미 탐색 예시

```text
루트페이지
↓
예술형 클릭
↓
예술형 페이지
↓
그림 그리기
악기 연주
요리
서예
도자기 만들기
정원 가꾸기 확인
```

---

# 3. 페이지 간 이동 흐름 (Navigation Structure)

## Top Bar 기반 이동

```text
로고 클릭
→ 루트페이지(/)

운동형 클릭
→ /sports

지능형 클릭
→ /intellectual

예술형 클릭
→ /art
```

---

## 내비게이션 구조도

```text
                Home
                  │
     ┌────────────┼────────────┐
     │            │            │
  운동형       지능형       예술형
     │            │            │
 /sports   /intellectual    /art
```

---

# 4. 페이지 계층 구조 (Page Hierarchy)

| 레벨      | 페이지     | 설명        |
| ------- | ------- | --------- |
| Level 1 | Home    | 서비스 진입점   |
| Level 2 | 운동형 페이지 | 운동형 취미 목록 |
| Level 2 | 지능형 페이지 | 지능형 취미 목록 |
| Level 2 | 예술형 페이지 | 예술형 취미 목록 |

### 특징

* 최대 깊이 2단계
* 매우 단순한 구조
* 모든 페이지는 Top Bar를 통해 접근 가능

---

# 5. 페이지별 주요 콘텐츠 구성 (Content Organization)

## Home (/)

### 콘텐츠 구조

```text
Top Bar
↓
Hero Section
↓
카테고리 필터
↓
취미 카드 그리드
```

### UI 요소

| 영역         | 구성                |
| ---------- | ----------------- |
| Top Bar    | 로고, 운동형, 지능형, 예술형 |
| Hero       | 서비스 소개 문구         |
| Hobby Grid | 전체 취미 카드          |
| Footer     | 기본 정보 영역          |

---

## 운동형 페이지 (/sports)

### UI 요소

| 영역         | 구성        |
| ---------- | --------- |
| Top Bar    | 공통        |
| 카테고리 제목    | 운동형       |
| 소개 문구      | 운동 취미 소개  |
| Hobby Grid | 운동형 취미 카드 |

### 표시 취미

* 조깅/러닝
* 요가
* 수영
* 자전거
* 클라이밍
* 댄스

---

## 지능형 페이지 (/intellectual)

### UI 요소

| 영역         | 구성        |
| ---------- | --------- |
| Top Bar    | 공통        |
| 카테고리 제목    | 지능형       |
| 소개 문구      | 지능형 취미 소개 |
| Hobby Grid | 지능형 취미 카드 |

### 표시 취미

* 독서
* 퍼즐
* 체스
* 프로그래밍
* 외국어 학습
* 사진 촬영

---

## 예술형 페이지 (/art)

### UI 요소

| 영역         | 구성        |
| ---------- | --------- |
| Top Bar    | 공통        |
| 카테고리 제목    | 예술형       |
| 소개 문구      | 예술형 취미 소개 |
| Hobby Grid | 예술형 취미 카드 |

### 표시 취미

* 그림 그리기
* 악기 연주
* 요리
* 서예
* 도자기 만들기
* 정원 가꾸기

---

# 6. 상호작용 패턴 (Interaction Patterns)

## 카테고리 선택

| 사용자 행동 | 시스템 반응     |
| ------ | ---------- |
| 운동형 클릭 | 운동형 페이지 이동 |
| 지능형 클릭 | 지능형 페이지 이동 |
| 예술형 클릭 | 예술형 페이지 이동 |

---

## 로고 클릭

| 사용자 행동 | 시스템 반응   |
| ------ | -------- |
| 로고 클릭  | 루트페이지 이동 |

---

## 취미 카드 확인

| 사용자 행동 | 시스템 반응           |
| ------ | ---------------- |
| 카드 확인  | 취미명 및 카테고리 정보 노출 |

---

# 7. URL 구조 (URL Structure)

| 페이지 | URL           |
| --- | ------------- |
| 홈   | /             |
| 운동형 | /sports       |
| 지능형 | /intellectual |
| 예술형 | /art          |

---

## Next.js App Router 기준

```text
app
│
├── page.tsx
│
├── sports
│   └── page.tsx
│
├── intellectual
│   └── page.tsx
│
└── art
    └── page.tsx
```

---

# 8. 컴포넌트 계층 구조 (Component Hierarchy)

```text
App
│
├── Layout
│   ├── Header
│   │   ├── Logo
│   │   └── CategoryNavigation
│   │
│   ├── Main
│   │
│   └── Footer
│
├── HomePage
│   ├── HeroSection
│   ├── CategoryFilter
│   └── HobbyGrid
│       └── HobbyCard
│
├── SportsPage
│   ├── CategoryHeader
│   └── HobbyGrid
│       └── HobbyCard
│
├── IntellectualPage
│   ├── CategoryHeader
│   └── HobbyGrid
│       └── HobbyCard
│
└── ArtPage
    ├── CategoryHeader
    └── HobbyGrid
        └── HobbyCard
```

---

# 9. 상단바 / 하단바 구조

## Header (필수)

### 공통 노출

| 요소  | 설명               |
| --- | ---------------- |
| 로고  | Home 이동          |
| 운동형 | /sports 이동       |
| 지능형 | /intellectual 이동 |
| 예술형 | /art 이동          |

---

### 구조

```text
┌─────────────────────────────┐
│ HobbyFind   운동형 지능형 예술형 │
└─────────────────────────────┘
```

---

## Footer (선택적 기본 정보)

### 포함 가능 요소

| 요소     | 설명          |
| ------ | ----------- |
| 서비스명   | HobbyFind   |
| 저작권 문구 | © HobbyFind |

### 구조

```text
┌─────────────────────────────┐
│ © HobbyFind                 │
└─────────────────────────────┘
```

---

# 10. 기술 스택 고려사항 (Next.js 기반)

| 구분        | 기술                |
| --------- | ----------------- |
| Framework | Next.js           |
| Language  | TypeScript        |
| UI        | React             |
| Styling   | Tailwind CSS      |
| Routing   | App Router        |
| 상태관리      | React State       |
| 데이터       | Local Static Data |
| DB        | 사용 안 함            |
| API       | 사용 안 함            |

---

# 최종 IA 요약

```text
Home (/)
│
├── Sports (/sports)
│
├── Intellectual (/intellectual)
│
└── Art (/art)

공통 컴포넌트
├── Header
│   ├── Logo
│   ├── 운동형
│   ├── 지능형
│   └── 예술형
│
├── Main Content
│
└── Footer
```

### IA 특징

* 페이지 수: 4개
* 최대 깊이: 2단계
* 모든 페이지 접근 가능
* 비로그인 사용 가능
* 정적 데이터 기반
* Next.js App Router 구조와 1:1 매핑 가능
* 취미 탐색 중심의 단순하고 직관적인 정보 구조 구성
