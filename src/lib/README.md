# Lib

유틸리티 함수와 공통 라이브러리 설정을 관리하는 디렉토리입니다.

## 역할
- Axios 인스턴스 설정
- API 클라이언트 구성
- 유틸리티 함수
- 공통 헬퍼 함수

## 예시
```typescript
// api.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
```

