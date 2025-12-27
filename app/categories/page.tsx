// 카테고리 목록 페이지 컴포넌트입니다. 모든 카테고리를 보여주고, 각 카테고리를 클릭하면 해당 카테고리의 글들을 볼 수 있습니다.

import Link from "next/link";
import { getAllCategories, getPostsByCategory } from "@/lib/posts";

// 카테고리 목록 페이지입니다.
export default async function CategoriesPage() {
  // 모든 카테고리를 가져옵니다.
  const categories = await getAllCategories();

  return (
    <div>
      {/* 페이지 제목 */}
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        카테고리
      </h1>

      {/* 카테고리가 없으면 메시지를 표시합니다. */}
      {categories.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            아직 카테고리가 없습니다.
          </p>
        </div>
      ) : (
        // 카테고리 목록을 카드 형태로 표시합니다.
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map(async (category) => {
            // 각 카테고리에 속한 글들을 가져옵니다.
            const posts = await getPostsByCategory(category);
            
            return (
              <Link
                key={category}
                href={`/categories/${category}`}
                className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 p-6"
              >
                <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {category}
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

