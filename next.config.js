/** @type {import('next').NextConfig} */
// Next.js 설정 파일입니다. 정적 사이트로 빌드하기 위한 설정을 포함합니다.
const nextConfig = {
  // output: 'export'는 Next.js를 완전한 정적 사이트로 빌드하도록 설정합니다.
  // 이렇게 하면 서버가 필요 없이 HTML, CSS, JavaScript 파일만 생성됩니다.
  output: 'export',
  
  // 이미지 최적화를 비활성화합니다 (정적 빌드에서는 외부 이미지 최적화가 작동하지 않음)
  images: {
    unoptimized: true,
  },
  
  // GitHub Pages 배포를 위한 basePath 설정
  // 저장소 이름이 'cowboygetz'이므로 basePath를 설정합니다.
  // 환경 변수 GITHUB_PAGES가 설정되어 있으면 basePath를 사용합니다.
  basePath: process.env.GITHUB_PAGES === 'true' ? '/cowboygetz' : '',
  
  // assetPrefix 설정 (GitHub Pages용)
  assetPrefix: process.env.GITHUB_PAGES === 'true' ? '/cowboygetz' : '',
}

module.exports = nextConfig

