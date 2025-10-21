/** @type {import('next').NextConfig} */
const nextConfig = {
  // React Strict Mode 활성화 - 개발 중 잠재적 문제 감지
  reactStrictMode: true,
  
  // 이미지 최적화 설정
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },
  
  // 다국어 지원 설정 (next-intl 사용)
  i18n: {
    locales: ['ko', 'en', 'id', 'zh', 'ja'],
    defaultLocale: 'ko',
  },
  
  // 환경변수 설정
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  },
};

export default nextConfig;

