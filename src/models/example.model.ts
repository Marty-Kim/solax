/**
 * 사용자 모델
 * API 응답 데이터 구조를 정의
 */
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

/**
 * API 응답 공통 구조
 * 모든 API 응답이 따르는 기본 구조
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

/**
 * 페이지네이션 응답 구조
 * 목록 조회 API에서 사용
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

