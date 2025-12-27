// 특정 태그가 달린 글 목록을 보여주는 페이지 컴포넌트입니다.
// [tag]는 동적 경로로, 각 태그에 따라 다른 페이지가 생성됩니다.

import Link from "next/link";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { notFound } from "next/navigation";

// 빌드 시점에 모든 태그의 경로를 생성합니다.
export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((tag) => ({
    tag: tag,
  }));
}

// 태그 페이지 컴포넌트입니다.
// params: URL에서 가져온 태그 이름
export default async function TagPage({
  params,
}: {
  params: { tag: string };
}) {
  // 해당 태그가 달린 글들을 가져옵니다.
  const posts = await getPostsByTag(params.tag);

  // 글이 없으면 404 페이지를 표시합니다.
  if (posts.length === 0) {
    notFound();
  }

  return (
    <div>
      {/* 뒤로 가기 버튼 */}
      <Link
        href="/tags"
        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        ← 태그 목록으로
      </Link>

      {/* 페이지 제목 */}
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        #{params.tag} 태그
      </h1>

      {/* 글 개수 표시 */}
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        총 {posts.length}개의 글
      </p>

      {/* 글 목록을 카드 형태로 표시합니다. */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            <div className="p-6">
              <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 mb-3">
                {post.category}
              </span>
              <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white line-clamp-2">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                {new Date(post.date).toLocaleDateString('ko-KR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded bg-gray-100 dark:text-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

