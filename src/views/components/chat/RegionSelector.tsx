'use client';

import { BaliRegion, BALI_REGIONS } from '@/models/location.model';
import { useLocationStore } from '@/viewmodels/useLocationStore';
import styles from './RegionSelector.module.css';

/**
 * 지역 선택 컴포넌트
 * 
 * 발리의 각 지역을 선택할 수 있는 UI 제공
 * - 사용자 위치 기반 자동 감지
 * - 수동 지역 선택
 */

interface RegionSelectorProps {
  onRegionSelect?: (region: BaliRegion) => void;
}

export const RegionSelector = ({ onRegionSelect }: RegionSelectorProps) => {
  const { currentRegion, setCurrentRegion, selectedLanguage } = useLocationStore();

  // 지역 선택 핸들러
  const handleRegionClick = (region: BaliRegion) => {
    setCurrentRegion(region);
    onRegionSelect?.(region);
  };

  // 현재 언어에 맞는 지역명 가져오기
  const getRegionName = (regionInfo: typeof BALI_REGIONS[BaliRegion]) => {
    switch (selectedLanguage) {
      case 'ko':
        return regionInfo.nameKo;
      case 'id':
        return regionInfo.nameId;
      default:
        return regionInfo.nameEn;
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>지역 선택</h3>
      
      <div className={styles.grid}>
        {Object.values(BALI_REGIONS).map((region) => (
          <button
            key={region.id}
            className={`${styles.regionCard} ${
              currentRegion === region.id ? styles.active : ''
            }`}
            onClick={() => handleRegionClick(region.id)}
          >
            <div className={styles.regionName}>{getRegionName(region)}</div>
            {region.description && (
              <div className={styles.regionDescription}>{region.description}</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

