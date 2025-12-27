// 다크모드/라이트모드 토글 버튼 컴포넌트입니다.
// 사용자가 클릭하면 다크모드와 라이트모드를 전환할 수 있습니다.

'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  // next-themes의 useTheme 훅을 사용하여 현재 테마와 테마 변경 함수를 가져옵니다.
  const { theme, setTheme } = useTheme();
  
  // 컴포넌트가 마운트되었는지 확인하는 상태입니다.
  // 이는 서버 사이드 렌더링과 클라이언트 사이드 렌더링의 불일치를 방지하기 위해 필요합니다.
  const [mounted, setMounted] = useState(false);

  // 컴포넌트가 마운트되면 mounted 상태를 true로 설정합니다.
  useEffect(() => {
    setMounted(true);
  }, []);

  // 아직 마운트되지 않았으면 빈 div를 반환합니다 (깜빡임 방지).
  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  // 다크모드와 라이트모드를 전환하는 함수입니다.
  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light'); // 다크모드면 라이트모드로 변경
    } else {
      setTheme('dark'); // 라이트모드면 다크모드로 변경
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label="테마 전환"
      title={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
    >
      {/* 다크모드일 때는 태양 아이콘, 라이트모드일 때는 달 아이콘을 표시합니다. */}
      {theme === 'dark' ? (
        // 태양 아이콘 (라이트모드로 전환)
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      ) : (
        // 달 아이콘 (다크모드로 전환)
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      )}
    </button>
  );
}

