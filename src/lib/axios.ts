import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

/**
 * Axios 인스턴스 생성
 * API 요청을 위한 기본 설정 포함
 */
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  timeout: 10000, // 10초 타임아웃
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 요청 인터셉터
 * 모든 요청에 공통으로 적용되는 로직 처리
 * 예: 인증 토큰 추가
 */
apiClient.interceptors.request.use(
  (config) => {
    // 토큰이 있다면 헤더에 추가
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * 응답 인터셉터
 * 모든 응답에 공통으로 적용되는 로직 처리
 * 예: 에러 핸들링, 토큰 갱신 등
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // 성공 응답은 그대로 반환
    return response;
  },
  (error: AxiosError) => {
    // 에러 처리
    if (error.response) {
      // 서버가 응답을 반환한 경우
      switch (error.response.status) {
        case 401:
          // 인증 실패 - 로그아웃 처리 등
          console.error('인증 오류: 로그인이 필요합니다.');
          break;
        case 403:
          console.error('권한 오류: 접근 권한이 없습니다.');
          break;
        case 404:
          console.error('요청 오류: 리소스를 찾을 수 없습니다.');
          break;
        case 500:
          console.error('서버 오류: 서버에 문제가 발생했습니다.');
          break;
        default:
          console.error('알 수 없는 오류가 발생했습니다.');
      }
    } else if (error.request) {
      // 요청은 보냈지만 응답이 없는 경우
      console.error('네트워크 오류: 서버 응답이 없습니다.');
    } else {
      // 요청 설정 중 오류 발생
      console.error('요청 오류:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * API 요청 헬퍼 함수들
 * GET, POST, PUT, DELETE 등의 HTTP 메서드 래퍼
 */

export const get = <T = any>(url: string, config?: AxiosRequestConfig) => {
  return apiClient.get<T>(url, config);
};

export const post = <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => {
  return apiClient.post<T>(url, data, config);
};

export const put = <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => {
  return apiClient.put<T>(url, data, config);
};

export const del = <T = any>(url: string, config?: AxiosRequestConfig) => {
  return apiClient.delete<T>(url, config);
};

export default apiClient;

