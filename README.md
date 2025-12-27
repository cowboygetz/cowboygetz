# 정적 블로그

마크다운으로 작성하는 Next.js 기반 정적 블로그입니다.

## 기능

- ✅ 마크다운으로 글 작성
- ✅ 태그 및 카테고리 분류
- ✅ 아름다운 디자인 (Tailwind CSS)
- ✅ GitHub Pages 호스팅 지원
- ✅ 다크 모드 지원

## 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 3. 빌드

```bash
npm run build
```

빌드된 파일은 `out` 폴더에 생성됩니다.

## 글 작성하기

`posts` 폴더에 연/월 기준으로 폴더를 만들고, 그 안에 마크다운 파일을 추가하면 자동으로 블로그에 표시됩니다.

### 폴더 구조

마크다운 파일은 다음과 같은 폴더 구조로 정리됩니다:

```
posts/
├── 2024/
│   ├── 01/
│   │   ├── 2024-01-15-nextjs-static-blog.md
│   │   ├── 2024-01-20-tailwind-css-website.md
│   │   └── 2024-01-25-github-pages-hosting.md
│   └── 02/
│       └── 2024-02-10-example-post.md
└── 2025/
    └── 01/
        └── 2025-01-01-new-year-post.md
```

**폴더 구조 규칙:**
- `posts/연도/월/` 형식으로 폴더를 만듭니다 (예: `posts/2024/01/`)
- 파일명은 `YYYY-MM-DD-슬러그.md` 형식을 권장합니다 (예: `2024-01-15-nextjs-static-blog.md`)
- 시스템이 자동으로 모든 하위 폴더를 탐색하여 마크다운 파일을 찾습니다

### 마크다운 파일 형식

각 마크다운 파일은 다음과 같은 형식으로 작성해야 합니다:

```markdown
---
title: 글 제목
date: 2024-01-15
category: 카테고리명
tags: [태그1, 태그2, 태그3]
excerpt: 글의 요약 (선택사항)
---

# 글 제목

글 내용을 여기에 작성합니다...
```

### 필수 필드

- `title`: 글 제목
- `date`: 작성 날짜 (YYYY-MM-DD 형식)
- `category`: 카테고리명
- `tags`: 태그 배열

### 선택 필드

- `excerpt`: 글의 요약 (홈페이지에 표시됨)

## GitHub Pages 배포

### 자동 배포 (권장)

1. GitHub 저장소를 만듭니다.
2. 코드를 푸시합니다.
3. 저장소 Settings > Pages에서 Source를 "GitHub Actions"로 설정합니다.
4. `main` 브랜치에 푸시하면 자동으로 빌드되고 배포됩니다.

### 수동 배포

1. 프로젝트를 빌드합니다:
   ```bash
   npm run build
   ```

2. `out` 폴더의 내용을 GitHub Pages에 배포합니다.

## 프로젝트 구조

```
.
├── app/              # Next.js 앱 라우터 페이지
│   ├── page.tsx      # 홈페이지
│   ├── posts/        # 개별 글 페이지
│   ├── categories/   # 카테고리 페이지
│   └── tags/         # 태그 페이지
├── lib/              # 유틸리티 함수
│   └── posts.ts      # 마크다운 처리 함수
├── posts/            # 마크다운 파일 저장 폴더 (연/월 기준으로 정리)
│   ├── 2024/
│   │   └── 01/       # 연도/월 폴더 구조
│   └── ...
└── public/           # 정적 파일 (이미지 등)
```

## 기술 스택

- **Next.js 14**: React 프레임워크
- **TypeScript**: 타입 안정성
- **Tailwind CSS**: 스타일링
- **gray-matter**: 마크다운 frontmatter 파싱
- **remark**: 마크다운을 HTML로 변환
- **remark-prism**: 코드 하이라이팅

## 라이선스

MIT

