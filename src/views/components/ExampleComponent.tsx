'use client';

import { useExampleStore } from '@/viewmodels/useExampleStore';
import styles from './ExampleComponent.module.css';

/**
 * 예시 컴포넌트
 * 
 * Zustand 스토어 사용 예제를 보여주는 컴포넌트
 * - 전역 상태 읽기
 * - 상태 업데이트 액션 호출
 */
export const ExampleComponent = () => {
  // Zustand 스토어에서 필요한 상태와 액션만 선택
  const { count, message, increment, decrement, setMessage, reset } = useExampleStore();

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Zustand 상태 관리 예제</h2>
      
      <div className={styles.content}>
        <p className={styles.message}>{message}</p>
        <p className={styles.count}>Count: {count}</p>
        
        <div className={styles.buttons}>
          <button onClick={increment} className={styles.button}>
            +1 증가
          </button>
          <button onClick={decrement} className={styles.button}>
            -1 감소
          </button>
          <button 
            onClick={() => setMessage('메시지가 변경되었습니다!')} 
            className={styles.button}
          >
            메시지 변경
          </button>
          <button onClick={reset} className={styles.buttonReset}>
            초기화
          </button>
        </div>
      </div>
    </div>
  );
};

