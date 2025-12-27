// 404 페이지 컴포넌트입니다. 사용자가 존재하지 않는 페이지에 접근했을 때 표시됩니다.

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-6xl font-bold mb-4 text-gray-900 dark:text-white">
        404
      </h1>
      <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-300">
        페이지를 찾을 수 없습니다
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        요청하신 페이지가 존재하지 않습니다.
      </p>
      <Link
        href="/"
        className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}

