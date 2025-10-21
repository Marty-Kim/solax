import createMiddleware from 'next-intl/middleware';

/**
 * next-intl 미들웨어 설정
 * 
 * 다국어 라우팅을 자동으로 처리
 * - 브라우저 언어 감지
 * - URL 기반 언어 전환
 * - 언어별 라우팅
 */
export default createMiddleware({
  // 지원하는 모든 로케일
  locales: ['ko', 'en', 'id', 'zh', 'ja'],

  // 기본 로케일
  defaultLocale: 'ko',

  // 로케일 자동 감지 여부
  localeDetection: true,
});

export const config = {
  // 미들웨어가 적용될 경로 매칭
  // /api, /_next, /favicon.ico 등은 제외
  matcher: ['/', '/(ko|en|id|zh|ja)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
};

