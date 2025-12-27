// 홈페이지 컴포넌트입니다. 모든 블로그 글의 목록을 보여줍니다.

import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

// 홈페이지는 서버 컴포넌트로 작동합니다.
// 빌드 시점에 모든 글 데이터를 가져와서 정적 HTML로 생성됩니다.
export default async function Home() {
  // 모든 글을 가져옵니다 (날짜순으로 정렬됨).
  const posts = await getAllPosts();

  return (
    <div>
      {/* 페이지 제목 */}
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        최신 글
      </h1>

      {/* 글 목록이 없으면 메시지를 표시합니다. */}
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            아직 작성된 글이 없습니다.
          </p>
          <p className="text-gray-500 dark:text-gray-500 mt-2">
            posts 폴더에 마크다운 파일을 추가해보세요!
          </p>
        </div>
      ) : (
        // 글 목록을 카드 형태로 표시합니다.
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/posts/${post.id}`}
              className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              {/* 카드 내용 */}
              <div className="p-6">
                {/* 카테고리 배지 */}
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 mb-3">
                  {post.category}
                </span>

                {/* 글 제목 */}
                <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white line-clamp-2">
                  {post.title}
                </h2>

                {/* 작성 날짜 */}
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  {new Date(post.date).toLocaleDateString('ko-KR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>

                {/* 태그 목록 */}
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* 요약 (있는 경우) */}
                {post.excerpt && (
                  <p className="text-gray-600 dark:text-gray-400 line-clamp-3">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

