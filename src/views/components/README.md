# Components

재사용 가능한 UI 컴포넌트를 관리하는 디렉토리입니다.

## 역할
- 공통 컴포넌트 (Button, Input, Card 등)
- 레이아웃 컴포넌트
- UI 표현만 담당 (비즈니스 로직 X)

## 예시
```typescript
// Button.tsx
export const Button = ({ children, onClick }) => {
  return <button onClick={onClick}>{children}</button>;
};
```

