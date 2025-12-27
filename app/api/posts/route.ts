// 블로그 글 목록을 가져오고 새 글을 생성하는 API 엔드포인트입니다.

import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts } from '@/lib/posts';
import { savePost, generatePostPath, slugify } from '@/lib/posts-admin';
import matter from 'gray-matter';

// GET: 모든 글 목록을 가져옵니다 (메타데이터만)
export async function GET() {
  try {
    const posts = await getAllPosts();
    
    // 메타데이터만 반환합니다 (contentHtml 제외)
    const postsMetadata = posts.map(({ contentHtml, ...rest }) => rest);
    
    return NextResponse.json(postsMetadata);
  } catch (error) {
    console.error('글 목록 가져오기 실패:', error);
    return NextResponse.json(
      { error: '글 목록을 가져오는데 실패했습니다.' },
      { status: 500 }
    );
  }
}

// POST: 새 글을 생성합니다
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, date, category, tags, excerpt, content } = body;

    // 필수 필드 검증
    if (!title || !date || !category || !content) {
      return NextResponse.json(
        { error: '제목, 날짜, 카테고리, 본문은 필수입니다.' },
        { status: 400 }
      );
    }

    // 슬러그 생성
    const slug = slugify(title);
    
    // 파일 경로 생성
    const postId = generatePostPath(date, slug);
    
    // frontmatter 생성
    const frontmatter = {
      title,
      date,
      category,
      tags: tags || [],
      ...(excerpt && { excerpt }),
    };
    
    // 마크다운 파일 내용 생성
    const fileContent = matter.stringify(content, frontmatter);
    
    // 파일 저장
    savePost(postId, fileContent);
    
    return NextResponse.json({ 
      success: true, 
      id: postId,
      message: '글이 성공적으로 생성되었습니다.' 
    });
  } catch (error) {
    console.error('글 생성 실패:', error);
    return NextResponse.json(
      { error: '글을 생성하는데 실패했습니다.' },
      { status: 500 }
    );
  }
}

