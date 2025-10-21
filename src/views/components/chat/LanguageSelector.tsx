'use client';

import { SupportedLanguage } from '@/models/location.model';
import { useLocationStore } from '@/viewmodels/useLocationStore';
import styles from './LanguageSelector.module.css';

/**
 * 언어 선택 컴포넌트
 * 
 * 채팅방에서 사용할 언어를 선택
 * 선택한 언어로 채팅방이 필터링됨
 */

interface LanguageSelectorProps {
  onLanguageSelect?: (language: SupportedLanguage) => void;
}

const LANGUAGE_OPTIONS = [
  { code: SupportedLanguage.KOREAN, name: '한국어', flag: '🇰🇷' },
  { code: SupportedLanguage.ENGLISH, name: 'English', flag: '🇺🇸' },
  { code: SupportedLanguage.INDONESIAN, name: 'Indonesia', flag: '🇮🇩' },
  { code: SupportedLanguage.CHINESE, name: '中文', flag: '🇨🇳' },
  { code: SupportedLanguage.JAPANESE, name: '日本語', flag: '🇯🇵' },
];

export const LanguageSelector = ({ onLanguageSelect }: LanguageSelectorProps) => {
  const { selectedLanguage, setSelectedLanguage } = useLocationStore();

  // 언어 선택 핸들러
  const handleLanguageClick = (language: SupportedLanguage) => {
    setSelectedLanguage(language);
    onLanguageSelect?.(language);
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>언어 선택</h3>
      
      <div className={styles.languageList}>
        {LANGUAGE_OPTIONS.map((lang) => (
          <button
            key={lang.code}
            className={`${styles.languageButton} ${
              selectedLanguage === lang.code ? styles.active : ''
            }`}
            onClick={() => handleLanguageClick(lang.code)}
          >
            <span className={styles.flag}>{lang.flag}</span>
            <span className={styles.languageName}>{lang.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

