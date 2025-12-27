// 마크다운 파일을 읽고 처리하는 유틸리티 함수들을 모아둔 파일입니다.
// 이 파일의 함수들은 블로그 글을 읽어서 웹사이트에 표시할 수 있는 형태로 변환해줍니다.

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

// posts 폴더의 경로를 정의합니다. 여기에 마크다운 파일들이 저장됩니다.
const postsDirectory = path.join(process.cwd(), 'posts');

// 각 블로그 글의 메타데이터(제목, 날짜, 태그 등)를 저장하는 타입입니다.
export interface PostData {
  id: string; // 파일 이름에서 확장자를 제거한 것
  title: string; // 글 제목
  date: string; // 작성 날짜
  tags: string[]; // 태그 목록
  category: string; // 카테고리
  contentHtml: string; // 마크다운을 HTML로 변환한 내용
  excerpt?: string; // 글의 요약 (선택사항)
}

// 재귀적으로 폴더를 탐색하여 모든 마크다운 파일의 경로를 찾는 함수입니다.
// dir: 탐색할 폴더 경로
// basePath: 기준 경로 (상대 경로를 만들기 위해 사용)
// 반환값: 마크다운 파일의 상대 경로 배열 (예: ["2024/01/2024-01-15-example-post"])
function getAllMarkdownFiles(dir: string, basePath: string = ''): string[] {
  // 폴더가 없으면 빈 배열을 반환합니다.
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files: string[] = [];
  const items = fs.readdirSync(dir);

  // 각 항목을 확인합니다.
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const relativePath = basePath ? `${basePath}/${item}` : item;
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // 폴더이면 재귀적으로 탐색합니다.
      files.push(...getAllMarkdownFiles(fullPath, relativePath));
    } else if (item.endsWith('.md')) {
      // .md 파일이면 확장자를 제거한 경로를 추가합니다.
      files.push(relativePath.replace(/\.md$/, ''));
    }
  }

  return files;
}

// 모든 마크다운 파일의 ID(상대 경로) 목록을 가져오는 함수입니다.
// 이 함수는 빌드 시점에 모든 글의 경로를 생성하는데 사용됩니다.
// 반환값: 마크다운 파일의 상대 경로 배열 (예: ["2024/01/2024-01-15-example-post"])
export function getAllPostIds(): string[] {
  return getAllMarkdownFiles(postsDirectory);
}

// 특정 ID의 글 데이터를 가져오는 함수입니다.
// id: 글의 상대 경로 (확장자 제외, 예: "2024/01/2024-01-15-example-post")
// 반환값: 글의 모든 정보가 담긴 객체
export async function getPostData(id: string): Promise<PostData> {
  // 파일의 전체 경로를 만듭니다.
  // id는 "2024/01/2024-01-15-example-post" 형식이므로, .md 확장자를 추가합니다.
  const fullPath = path.join(postsDirectory, `${id}.md`);
  
  // 파일이 존재하는지 확인합니다.
  if (!fs.existsSync(fullPath)) {
    throw new Error(`파일을 찾을 수 없습니다: ${fullPath}`);
  }
  
  // 파일을 읽어서 내용을 가져옵니다.
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // gray-matter를 사용해서 파일 내용을 frontmatter(메타데이터)와 본문으로 분리합니다.
  // frontmatter는 파일 맨 위에 있는 ---로 감싸진 부분입니다.
  const matterResult = matter(fileContents);

  // remark를 사용해서 마크다운을 HTML로 변환합니다.
  // remark-html은 마크다운 문법을 HTML 태그로 바꿔줍니다.
  // 코드 하이라이팅은 CSS로 스타일링됩니다.
  const processedContent = await remark()
    .use(html, { sanitize: false })
    .process(matterResult.content);
  
  const contentHtml = processedContent.toString();

  // 모든 정보를 하나의 객체로 묶어서 반환합니다.
  return {
    id,
    contentHtml,
    title: matterResult.data.title || '제목 없음',
    date: matterResult.data.date || '',
    tags: matterResult.data.tags || [],
    category: matterResult.data.category || '기타',
    excerpt: matterResult.data.excerpt || '',
  };
}

// 모든 글의 메타데이터를 날짜순으로 정렬해서 가져오는 함수입니다.
// 반환값: 모든 글의 정보가 담긴 배열 (날짜 내림차순 정렬)
export async function getAllPosts(): Promise<PostData[]> {
  // 모든 글의 ID를 가져옵니다.
  const ids = getAllPostIds();
  
  // 각 ID에 대해 글 데이터를 가져옵니다.
  const allPostsData = await Promise.all(
    ids.map(async (id) => {
      const postData = await getPostData(id);
      return postData;
    })
  );

  // 날짜순으로 정렬합니다 (최신 글이 먼저 오도록).
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

// 모든 태그 목록을 가져오는 함수입니다.
// 반환값: 중복이 제거된 태그 배열
export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPosts();
  const tags = new Set<string>();
  
  // 모든 글의 태그를 Set에 추가합니다 (Set은 자동으로 중복을 제거합니다).
  posts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  
  // 배열로 변환해서 반환합니다.
  return Array.from(tags).sort();
}

// 모든 카테고리 목록을 가져오는 함수입니다.
// 반환값: 중복이 제거된 카테고리 배열
export async function getAllCategories(): Promise<string[]> {
  const posts = await getAllPosts();
  const categories = new Set<string>();
  
  // 모든 글의 카테고리를 Set에 추가합니다.
  posts.forEach((post) => {
    categories.add(post.category);
  });
  
  // 배열로 변환해서 반환합니다.
  return Array.from(categories).sort();
}

// 특정 태그를 가진 모든 글을 가져오는 함수입니다.
// tag: 찾고자 하는 태그
// 반환값: 해당 태그를 가진 글들의 배열
export async function getPostsByTag(tag: string): Promise<PostData[]> {
  const allPosts = await getAllPosts();
  return allPosts.filter((post) => post.tags.includes(tag));
}

// 특정 카테고리를 가진 모든 글을 가져오는 함수입니다.
// category: 찾고자 하는 카테고리
// 반환값: 해당 카테고리를 가진 글들의 배열
export async function getPostsByCategory(category: string): Promise<PostData[]> {
  const allPosts = await getAllPosts();
  return allPosts.filter((post) => post.category === category);
}

