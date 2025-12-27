// 개별 글 상세 페이지 컴포넌트입니다.
// [...id]는 catch-all 동적 경로로, 슬래시를 포함한 경로도 처리할 수 있습니다.
// 예: /posts/2024/01/2024-01-15-nextjs-static-blog

import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPostIds, getPostData } from "@/lib/posts";

// 빌드 시점에 모든 글의 경로를 생성합니다.
// 이 함수는 Next.js가 정적 페이지를 만들 때 사용합니다.
export async function generateStaticParams() {
  // 모든 글의 ID를 가져옵니다.
  const postIds = getAllPostIds();
  
  // 각 ID에 대해 경로 객체를 반환합니다.
  // catch-all 라우트는 id를 배열로 받으므로, 슬래시로 분리된 배열로 변환합니다.
  return postIds.map((id) => ({
    id: id.split('/'), // "2024/01/2024-01-15-nextjs-static-blog" -> ["2024", "01", "2024-01-15-nextjs-static-blog"]
  }));
}

// 개별 글 페이지 컴포넌트입니다.
// params: URL에서 가져온 글 ID (배열 형태)
export default async function PostPage({
  params,
}: {
  params: { id: string[] };
}) {
  // catch-all 라우트는 id를 배열로 받으므로, 다시 문자열로 합칩니다.
  // ["2024", "01", "2024-01-15-nextjs-static-blog"] -> "2024/01/2024-01-15-nextjs-static-blog"
  const postId = Array.isArray(params.id) ? params.id.join('/') : params.id;
  
  // 글 데이터를 가져옵니다.
  let postData;
  try {
    postData = await getPostData(postId);
  } catch (error) {
    // 파일을 찾을 수 없으면 404 페이지를 표시합니다.
    notFound();
  }

  // 글이 없으면 404 페이지를 표시합니다.
  if (!postData) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto">
      {/* 뒤로 가기 버튼 */}
      <Link
        href="/"
        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        ← 목록으로 돌아가기
      </Link>

      {/* 글 헤더 영역 */}
      <header className="mb-8">
        {/* 카테고리 배지 */}
        <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 mb-4">
          {postData.category}
        </span>

        {/* 글 제목 */}
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          {postData.title}
        </h1>

        {/* 작성 날짜 */}
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {new Date(postData.date).toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>

        {/* 태그 목록 */}
        {postData.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {postData.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${tag}`}
                className="px-3 py-1 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* 구분선 */}
      <div className="border-t border-gray-200 dark:border-gray-700 mb-8"></div>

      {/* 글 본문 */}
      <div
        className="markdown-content"
        dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
      />
    </article>
  );
}

