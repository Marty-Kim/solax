import type { Metadata } from 'next';
import '@/styles/globals.css';

/**
 * 메타데이터 설정
 * SEO 최적화를 위한 기본 정보 정의
 */
export const metadata: Metadata = {
  title: 'Solax',
  description: 'Solax 웹사이트',
  viewport: 'width=device-width, initial-scale=1',
};

/**
 * 루트 레이아웃 컴포넌트
 * 모든 페이지에 공통으로 적용되는 레이아웃
 * 
 * @param children - 자식 컴포넌트 (각 페이지)
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

