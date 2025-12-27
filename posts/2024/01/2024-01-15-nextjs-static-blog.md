---
title: Next.js로 정적 블로그 만들기
date: 2024-01-15
category: 개발
tags: [Next.js, React, 블로그]
excerpt: Next.js를 사용하여 마크다운 기반의 정적 블로그를 만드는 방법을 알아봅니다.
---

# Next.js로 정적 블로그 만들기

이 글에서는 Next.js를 사용하여 마크다운 기반의 정적 블로그를 만드는 방법을 소개합니다.

## 왜 Next.js인가?

Next.js는 다음과 같은 장점이 있습니다:

- **정적 사이트 생성(SSG)**: 빌드 시점에 모든 페이지를 HTML로 생성합니다.
- **마크다운 지원**: 쉽게 마크다운을 HTML로 변환할 수 있습니다.
- **자동 코드 분할**: 필요한 코드만 로드하여 성능을 최적화합니다.

## 주요 기능

1. 마크다운으로 글 작성
2. 태그 및 카테고리 분류
3. 아름다운 디자인
4. GitHub Pages 호스팅

## 코드 예시

다음은 마크다운 파일을 읽는 예시 코드입니다:

\`\`\`typescript
import fs from 'fs';
import matter from 'gray-matter';

const fileContents = fs.readFileSync('post.md', 'utf8');
const { data, content } = matter(fileContents);
\`\`\`

## 결론

Next.js를 사용하면 쉽고 빠르게 정적 블로그를 만들 수 있습니다. 

더 많은 정보는 [Next.js 공식 문서](https://nextjs.org/docs)를 참고하세요.

