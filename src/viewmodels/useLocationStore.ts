import { create } from 'zustand';
import { BaliRegion, UserLocation, SupportedLanguage } from '@/models/location.model';

/**
 * 위치 및 지역 관련 상태 관리 스토어
 * 
 * 사용자의 현재 위치, 선택된 지역, 언어 설정 등을 관리
 */

interface LocationState {
  // 사용자 현재 위치
  userLocation: UserLocation | null;
  
  // 감지된 또는 선택된 발리 지역
  currentRegion: BaliRegion | null;
  
  // 선택된 언어
  selectedLanguage: SupportedLanguage;
  
  // 위치 권한 상태
  locationPermission: 'granted' | 'denied' | 'prompt' | null;
  
  // 위치 가져오는 중
  isLoadingLocation: boolean;
  
  // 에러 메시지
  error: string | null;
}

interface LocationActions {
  // 사용자 위치 설정
  setUserLocation: (location: UserLocation | null) => void;
  
  // 현재 지역 설정
  setCurrentRegion: (region: BaliRegion | null) => void;
  
  // 언어 설정
  setSelectedLanguage: (language: SupportedLanguage) => void;
  
  // 위치 권한 상태 설정
  setLocationPermission: (permission: 'granted' | 'denied' | 'prompt' | null) => void;
  
  // 로딩 상태 설정
  setLoadingLocation: (isLoading: boolean) => void;
  
  // 에러 설정
  setError: (error: string | null) => void;
  
  // 브라우저에서 위치 가져오기
  requestUserLocation: () => Promise<void>;
  
  // 초기화
  reset: () => void;
}

const initialState: LocationState = {
  userLocation: null,
  currentRegion: null,
  selectedLanguage: SupportedLanguage.KOREAN, // 기본값: 한국어
  locationPermission: null,
  isLoadingLocation: false,
  error: null,
};

/**
 * 위치 스토어
 */
export const useLocationStore = create<LocationState & LocationActions>((set, get) => ({
  ...initialState,

  // 사용자 위치 설정
  setUserLocation: (location) => set({ userLocation: location }),

  // 현재 지역 설정
  setCurrentRegion: (region) => set({ currentRegion: region }),

  // 언어 설정
  setSelectedLanguage: (language) => set({ selectedLanguage: language }),

  // 위치 권한 설정
  setLocationPermission: (permission) => set({ locationPermission: permission }),

  // 로딩 상태 설정
  setLoadingLocation: (isLoading) => set({ isLoadingLocation: isLoading }),

  // 에러 설정
  setError: (error) => set({ error }),

  // 브라우저 Geolocation API로 사용자 위치 가져오기
  requestUserLocation: async () => {
    set({ isLoadingLocation: true, error: null });

    try {
      // 브라우저가 Geolocation API를 지원하는지 확인
      if (!navigator.geolocation) {
        throw new Error('이 브라우저는 위치 서비스를 지원하지 않습니다.');
      }

      // 위치 가져오기
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true, // 높은 정확도 요청
            timeout: 10000,           // 10초 타임아웃
            maximumAge: 0,            // 캐시 사용 안함
          }
        );
      });

      // 위치 정보 저장
      const userLocation: UserLocation = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };

      set({
        userLocation,
        locationPermission: 'granted',
        isLoadingLocation: false,
      });

      // 지역 자동 감지는 별도로 처리 (findNearestRegion 함수 사용)
      
    } catch (error: any) {
      console.error('위치 가져오기 실패:', error);
      
      let errorMessage = '위치를 가져올 수 없습니다.';
      
      if (error.code === 1) {
        // PERMISSION_DENIED
        errorMessage = '위치 권한이 거부되었습니다.';
        set({ locationPermission: 'denied' });
      } else if (error.code === 2) {
        // POSITION_UNAVAILABLE
        errorMessage = '위치 정보를 사용할 수 없습니다.';
      } else if (error.code === 3) {
        // TIMEOUT
        errorMessage = '위치 요청 시간이 초과되었습니다.';
      }

      set({
        error: errorMessage,
        isLoadingLocation: false,
      });
    }
  },

  // 초기화
  reset: () => set(initialState),
}));

