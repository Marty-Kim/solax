import { getRequestConfig } from 'next-intl/server';

/**
 * next-intl 다국어 설정
 * 
 * 지원 언어: 한국어(ko), 영어(en)
 * 기본 언어: 한국어(ko)
 */

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`../../messages/${locale}.json`)).default,
}));

