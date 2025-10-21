# Models

데이터 구조와 타입을 정의하는 디렉토리입니다.

## 역할
- API 응답 데이터 타입 정의
- 도메인 모델 정의
- 데이터 인터페이스 관리

## 예시
```typescript
// user.model.ts
export interface User {
  id: string;
  name: string;
  email: string;
}
```

