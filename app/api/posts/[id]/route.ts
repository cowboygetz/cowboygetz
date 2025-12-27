// 특정 글을 가져오고, 수정하고, 삭제하는 API 엔드포인트입니다.

import { NextRequest, NextResponse } from 'next/server';
import { getPostRawContent, getPostFrontmatter, savePost, deletePost } from '@/lib/posts-admin';
import matter from 'gray-matter';

// GET: 특정 글의 원본 마크다운 내용을 가져옵니다
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string[] } }
) {
  try {
    const postId = Array.isArray(params.id) ? params.id.join('/') : params.id;
    const frontmatter = getPostFrontmatter(postId);
    
    return NextResponse.json({
      id: postId,
      ...frontmatter,
    });
  } catch (error) {
    console.error('글 가져오기 실패:', error);
    return NextResponse.json(
      { error: '글을 가져오는데 실패했습니다.' },
      { status: 404 }
    );
  }
}

// PUT: 글을 수정합니다
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string[] } }
) {
  try {
    const postId = Array.isArray(params.id) ? params.id.join('/') : params.id;
    const body = await request.json();
    const { title, date, category, tags, excerpt, content } = body;

    // 필수 필드 검증
    if (!title || !date || !category || !content) {
      return NextResponse.json(
        { error: '제목, 날짜, 카테고리, 본문은 필수입니다.' },
        { status: 400 }
      );
    }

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
      message: '글이 성공적으로 수정되었습니다.' 
    });
  } catch (error) {
    console.error('글 수정 실패:', error);
    return NextResponse.json(
      { error: '글을 수정하는데 실패했습니다.' },
      { status: 500 }
    );
  }
}

// DELETE: 글을 삭제합니다
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string[] } }
) {
  try {
    const postId = Array.isArray(params.id) ? params.id.join('/') : params.id;
    deletePost(postId);
    
    return NextResponse.json({ 
      success: true, 
      message: '글이 성공적으로 삭제되었습니다.' 
    });
  } catch (error) {
    console.error('글 삭제 실패:', error);
    return NextResponse.json(
      { error: '글을 삭제하는데 실패했습니다.' },
      { status: 500 }
    );
  }
}

