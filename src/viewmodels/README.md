# ViewModels

상태 관리와 비즈니스 로직을 담당하는 디렉토리입니다.

## 역할
- Zustand 스토어 정의
- 비즈니스 로직 구현
- API 호출 및 데이터 변환
- View와 Model 사이의 중개자 역할

## 예시
```typescript
// useUserStore.ts
import { create } from 'zustand';

export const useUserStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
```

