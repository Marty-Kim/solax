import { create } from 'zustand';

/**
 * 예시 상태 인터페이스
 * 스토어에서 관리할 상태의 타입 정의
 */
interface ExampleState {
  count: number;
  message: string;
  isLoading: boolean;
}

/**
 * 예시 액션 인터페이스
 * 상태를 변경하는 함수들의 타입 정의
 */
interface ExampleActions {
  increment: () => void;
  decrement: () => void;
  setMessage: (message: string) => void;
  setLoading: (isLoading: boolean) => void;
  reset: () => void;
}

/**
 * 초기 상태 정의
 */
const initialState: ExampleState = {
  count: 0,
  message: 'Hello Solax!',
  isLoading: false,
};

/**
 * 예시 Zustand 스토어
 * 
 * Zustand를 사용한 전역 상태 관리
 * - 간단한 API로 상태와 액션을 정의
 * - TypeScript 완벽 지원
 * - 불필요한 리렌더링 최소화
 * 
 * 사용 예시:
 * ```typescript
 * const { count, increment } = useExampleStore();
 * ```
 */
export const useExampleStore = create<ExampleState & ExampleActions>((set) => ({
  ...initialState,

  // 카운트 증가
  increment: () => set((state) => ({ count: state.count + 1 })),

  // 카운트 감소
  decrement: () => set((state) => ({ count: state.count - 1 })),

  // 메시지 설정
  setMessage: (message: string) => set({ message }),

  // 로딩 상태 설정
  setLoading: (isLoading: boolean) => set({ isLoading }),

  // 초기 상태로 리셋
  reset: () => set(initialState),
}));

