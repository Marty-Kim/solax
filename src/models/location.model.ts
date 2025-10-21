/**
 * 발리 지역 정보 모델
 * 사용자가 채팅할 수 있는 발리의 각 지역을 정의
 */

/**
 * 발리 지역 타입
 */
export enum BaliRegion {
  NUSA_DUA = 'nusa_dua',
  ULUWATU = 'uluwatu',
  JIMBARAN = 'jimbaran',
  KUTA = 'kuta',
  CANGGU = 'canggu',
  SEMINYAK = 'seminyak',
  PERERENAN = 'pererenan',
  SANUR = 'sanur',
  KEROBOKAN = 'kerobokan',
  UBUD = 'ubud',
  OTHER = 'other',
}

/**
 * 지원하는 언어 타입
 */
export enum SupportedLanguage {
  KOREAN = 'ko',          // 한국어
  ENGLISH = 'en',         // 영어
  INDONESIAN = 'id',      // 인도네시아어
  CHINESE = 'zh',         // 중국어
  JAPANESE = 'ja',        // 일본어
}

/**
 * 발리 지역 상세 정보 인터페이스
 */
export interface BaliRegionInfo {
  id: BaliRegion;
  nameKo: string;         // 한국어 이름
  nameEn: string;         // 영어 이름
  nameId: string;         // 인도네시아어 이름
  coordinates: {
    latitude: number;
    longitude: number;
  };
  description?: string;
}

/**
 * 사용자 위치 정보
 */
export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  region?: BaliRegion;    // 감지된 발리 지역
}

/**
 * 발리 지역별 상세 정보
 * 각 지역의 좌표와 명칭을 포함
 */
export const BALI_REGIONS: Record<BaliRegion, BaliRegionInfo> = {
  [BaliRegion.NUSA_DUA]: {
    id: BaliRegion.NUSA_DUA,
    nameKo: '누사두아',
    nameEn: 'Nusa Dua',
    nameId: 'Nusa Dua',
    coordinates: { latitude: -8.8074, longitude: 115.2308 },
    description: '고급 리조트가 밀집한 해변 지역',
  },
  [BaliRegion.ULUWATU]: {
    id: BaliRegion.ULUWATU,
    nameKo: '울루와뚜',
    nameEn: 'Uluwatu',
    nameId: 'Uluwatu',
    coordinates: { latitude: -8.8290, longitude: 115.0857 },
    description: '절벽 위 사원과 서핑으로 유명',
  },
  [BaliRegion.JIMBARAN]: {
    id: BaliRegion.JIMBARAN,
    nameKo: '짐바란',
    nameEn: 'Jimbaran',
    nameId: 'Jimbaran',
    coordinates: { latitude: -8.7686, longitude: 115.1631 },
    description: '해변 씨푸드 레스토랑으로 유명',
  },
  [BaliRegion.KUTA]: {
    id: BaliRegion.KUTA,
    nameKo: '꾸따',
    nameEn: 'Kuta',
    nameId: 'Kuta',
    coordinates: { latitude: -8.7184, longitude: 115.1686 },
    description: '활기찬 해변과 나이트라이프',
  },
  [BaliRegion.CANGGU]: {
    id: BaliRegion.CANGGU,
    nameKo: '짱구',
    nameEn: 'Canggu',
    nameId: 'Canggu',
    coordinates: { latitude: -8.6481, longitude: 115.1384 },
    description: '서핑과 디지털 노마드의 핫플레이스',
  },
  [BaliRegion.SEMINYAK]: {
    id: BaliRegion.SEMINYAK,
    nameKo: '스미냑',
    nameEn: 'Seminyak',
    nameId: 'Seminyak',
    coordinates: { latitude: -8.6919, longitude: 115.1675 },
    description: '세련된 비치클럽과 레스토랑',
  },
  [BaliRegion.PERERENAN]: {
    id: BaliRegion.PERERENAN,
    nameKo: '페레레난',
    nameEn: 'Pererenan',
    nameId: 'Pererenan',
    coordinates: { latitude: -8.6380, longitude: 115.1290 },
    description: '한적한 해변과 라이스필드',
  },
  [BaliRegion.SANUR]: {
    id: BaliRegion.SANUR,
    nameKo: '사누르',
    nameEn: 'Sanur',
    nameId: 'Sanur',
    coordinates: { latitude: -8.7079, longitude: 115.2625 },
    description: '조용한 해변과 일출 명소',
  },
  [BaliRegion.KEROBOKAN]: {
    id: BaliRegion.KEROBOKAN,
    nameKo: '끄로보칸',
    nameEn: 'Kerobokan',
    nameId: 'Kerobokan',
    coordinates: { latitude: -8.6585, longitude: 115.1686 },
    description: '빌라와 부티크 숍이 많은 지역',
  },
  [BaliRegion.UBUD]: {
    id: BaliRegion.UBUD,
    nameKo: '우붓',
    nameEn: 'Ubud',
    nameId: 'Ubud',
    coordinates: { latitude: -8.5069, longitude: 115.2625 },
    description: '예술과 문화의 중심지',
  },
  [BaliRegion.OTHER]: {
    id: BaliRegion.OTHER,
    nameKo: '기타',
    nameEn: 'Other',
    nameId: 'Lainnya',
    coordinates: { latitude: -8.4095, longitude: 115.1889 },
    description: '기타 발리 지역',
  },
};

/**
 * 두 좌표 사이의 거리를 계산 (Haversine formula)
 * @param lat1 첫 번째 위도
 * @param lon1 첫 번째 경도
 * @param lat2 두 번째 위도
 * @param lon2 두 번째 경도
 * @returns 거리 (km)
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // 지구 반지름 (km)
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * 사용자 위치를 기반으로 가장 가까운 발리 지역을 찾음
 * @param userLocation 사용자 위치
 * @returns 가장 가까운 발리 지역
 */
export function findNearestRegion(userLocation: UserLocation): BaliRegion {
  let nearestRegion = BaliRegion.OTHER;
  let minDistance = Infinity;

  Object.values(BALI_REGIONS).forEach((region) => {
    const distance = calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      region.coordinates.latitude,
      region.coordinates.longitude
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearestRegion = region.id;
    }
  });

  // 50km 이상 떨어져 있으면 OTHER로 분류
  if (minDistance > 50) {
    return BaliRegion.OTHER;
  }

  return nearestRegion;
}

