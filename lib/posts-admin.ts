// 관리자 페이지에서 사용하는 유틸리티 함수들입니다.
// 마크다운 파일의 원본 내용을 읽고 쓸 수 있는 함수들을 제공합니다.

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getAllPostIds } from './posts';

// posts 폴더의 경로를 정의합니다.
const postsDirectory = path.join(process.cwd(), 'posts');

// 마크다운 파일의 원본 내용을 가져오는 함수입니다.
// id: 글의 상대 경로 (확장자 제외)
// 반환값: 마크다운 파일의 원본 내용 (frontmatter 포함)
export function getPostRawContent(id: string): string {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  
  if (!fs.existsSync(fullPath)) {
    throw new Error(`파일을 찾을 수 없습니다: ${fullPath}`);
  }
  
  return fs.readFileSync(fullPath, 'utf8');
}

// 마크다운 파일의 frontmatter만 가져오는 함수입니다.
export function getPostFrontmatter(id: string) {
  const content = getPostRawContent(id);
  const matterResult = matter(content);
  return {
    title: matterResult.data.title || '',
    date: matterResult.data.date || '',
    category: matterResult.data.category || '',
    tags: matterResult.data.tags || [],
    excerpt: matterResult.data.excerpt || '',
    content: matterResult.content, // 본문 내용
  };
}

// 마크다운 파일을 저장하는 함수입니다.
// id: 글의 상대 경로 (확장자 제외)
// content: 저장할 마크다운 내용 (frontmatter 포함)
export function savePost(id: string, content: string): void {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const dir = path.dirname(fullPath);
  
  // 폴더가 없으면 생성합니다.
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  // 파일을 저장합니다.
  fs.writeFileSync(fullPath, content, 'utf8');
}

// 마크다운 파일을 삭제하는 함수입니다.
export function deletePost(id: string): void {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

// 날짜에서 연도와 월을 추출하여 폴더 경로를 만드는 함수입니다.
// date: YYYY-MM-DD 형식의 날짜 문자열
// slug: 파일명에 사용할 슬러그
// 반환값: 파일 경로 (예: "2024/01/2024-01-15-my-post")
export function generatePostPath(date: string, slug: string): string {
  const [year, month] = date.split('-');
  const datePart = date; // YYYY-MM-DD
  const fileName = `${datePart}-${slug}`;
  return `${year}/${month}/${fileName}`;
}

// 제목에서 슬러그를 생성하는 함수입니다.
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // 특수문자 제거
    .replace(/\s+/g, '-') // 공백을 하이픈으로
    .replace(/-+/g, '-') // 연속된 하이픈을 하나로
    .trim();
}

