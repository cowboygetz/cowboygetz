// 레이아웃 컴포넌트입니다. 모든 페이지에 공통으로 적용되는 구조를 정의합니다.
// 이 파일은 웹사이트의 기본 틀을 만듭니다.

import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "next-themes";
import ThemeToggle from "@/components/ThemeToggle";

// 웹사이트의 메타데이터를 정의합니다 (검색 엔진이나 소셜 미디어에서 사용됨).
export const metadata: Metadata = {
  title: "정적 블로그",
  description: "마크다운으로 작성하는 정적 블로그",
};

// 레이아웃 컴포넌트입니다. 모든 페이지를 감싸는 래퍼 역할을 합니다.
// children: 각 페이지의 내용이 들어갑니다.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        {/* ThemeProvider: 다크모드/라이트모드를 관리하는 프로바이더입니다. */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {/* 네비게이션 바: 웹사이트 상단에 고정되는 메뉴입니다. */}
          <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                {/* 로고/홈 링크 */}
                <Link 
                  href="/" 
                  className="text-xl font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  블로그
                </Link>
                
                {/* 메뉴 항목들과 테마 토글 버튼 */}
                <div className="flex items-center space-x-6">
                  <Link 
                    href="/" 
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    홈
                  </Link>
                  <Link 
                    href="/categories" 
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    카테고리
                  </Link>
                  <Link 
                    href="/tags" 
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    태그
                  </Link>
                  <Link 
                    href="/admin" 
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    관리
                  </Link>
                  {/* 다크모드/라이트모드 토글 버튼 */}
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </nav>

        {/* 메인 콘텐츠 영역 */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

          {/* 푸터: 웹사이트 하단에 표시되는 정보 영역입니다. */}
          <footer className="border-t border-gray-200 dark:border-gray-800 mt-16 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
              <p>© 2024 정적 블로그. 모든 권리 보유.</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

