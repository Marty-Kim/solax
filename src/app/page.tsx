import styles from './page.module.css';

/**
 * 홈 페이지 컴포넌트
 * 메인 랜딩 페이지
 */
export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Welcome to <span className={styles.highlight}>Solax</span>
        </h1>
        <p className={styles.description}>
          프로젝트가 성공적으로 초기화되었습니다! 🚀
        </p>
        
        <div className={styles.grid}>
          <div className={styles.card}>
            <h2>MVVM 아키텍처 ✨</h2>
            <p>체계적인 코드 구조로 유지보수가 용이합니다</p>
          </div>
          
          <div className={styles.card}>
            <h2>Zustand 상태관리 📦</h2>
            <p>간편하고 효율적인 전역 상태 관리</p>
          </div>
          
          <div className={styles.card}>
            <h2>Axios 네트워크 🌐</h2>
            <p>강력한 HTTP 클라이언트로 API 통신</p>
          </div>
          
          <div className={styles.card}>
            <h2>next-intl 다국어 🌍</h2>
            <p>손쉬운 국제화 지원</p>
          </div>
        </div>
      </div>
    </main>
  );
}

