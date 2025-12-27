// 태그 목록 페이지 컴포넌트입니다. 모든 태그를 보여주고, 각 태그를 클릭하면 해당 태그가 달린 글들을 볼 수 있습니다.

import Link from "next/link";
import { getAllTags, getPostsByTag } from "@/lib/posts";

// 태그 목록 페이지입니다.
export default async function TagsPage() {
  // 모든 태그를 가져옵니다.
  const tags = await getAllTags();

  return (
    <div>
      {/* 페이지 제목 */}
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        태그
      </h1>

      {/* 태그가 없으면 메시지를 표시합니다. */}
      {tags.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            아직 태그가 없습니다.
          </p>
        </div>
      ) : (
        // 태그 목록을 카드 형태로 표시합니다.
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tags.map(async (tag) => {
            // 각 태그가 달린 글들을 가져옵니다.
            const posts = await getPostsByTag(tag);
            
            return (
              <Link
                key={tag}
                href={`/tags/${tag}`}
                className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 p-6"
              >
                <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  #{tag}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {posts.length}개의 글
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

