import type { Config } from "tailwindcss";

// Tailwind CSS 설정 파일입니다. 웹사이트의 디자인 스타일을 정의합니다.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // 다크모드를 클래스 기반으로 사용하도록 설정합니다.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
export default config;

