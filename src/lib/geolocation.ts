import { UserLocation, BaliRegion, findNearestRegion } from '@/models/location.model';

/**
 * 위치 기반 서비스 유틸리티
 * 
 * 브라우저 Geolocation API를 활용한 위치 서비스 제공
 */

/**
 * 위치 권한 상태 확인
 * @returns 위치 권한 상태
 */
export async function checkLocationPermission(): Promise<PermissionState> {
  try {
    const result = await navigator.permissions.query({ name: 'geolocation' });
    return result.state;
  } catch (error) {
    console.error('위치 권한 확인 실패:', error);
    return 'prompt';
  }
}

/**
 * 사용자의 현재 위치 가져오기
 * @returns 사용자 위치 정보
 */
export async function getUserLocation(): Promise<UserLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('이 브라우저는 위치 서비스를 지원하지 않습니다.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLocation: UserLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };
        resolve(userLocation);
      },
      (error) => {
        let errorMessage = '위치를 가져올 수 없습니다.';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = '위치 권한이 거부되었습니다.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = '위치 정보를 사용할 수 없습니다.';
            break;
          case error.TIMEOUT:
            errorMessage = '위치 요청 시간이 초과되었습니다.';
            break;
        }
        
        reject(new Error(errorMessage));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
}

/**
 * 위치를 지속적으로 추적
 * @param callback 위치 업데이트 콜백
 * @returns watch ID (추적 중지 시 사용)
 */
export function watchUserLocation(
  callback: (location: UserLocation) => void,
  errorCallback?: (error: Error) => void
): number {
  if (!navigator.geolocation) {
    if (errorCallback) {
      errorCallback(new Error('이 브라우저는 위치 서비스를 지원하지 않습니다.'));
    }
    return -1;
  }

  return navigator.geolocation.watchPosition(
    (position) => {
      const userLocation: UserLocation = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };
      callback(userLocation);
    },
    (error) => {
      if (errorCallback) {
        errorCallback(new Error(error.message));
      }
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 5000, // 5초 캐시
    }
  );
}

/**
 * 위치 추적 중지
 * @param watchId watch ID
 */
export function stopWatchingLocation(watchId: number): void {
  if (navigator.geolocation && watchId >= 0) {
    navigator.geolocation.clearWatch(watchId);
  }
}

/**
 * 사용자 위치를 기반으로 발리 지역 자동 감지
 * @returns 감지된 지역과 위치 정보
 */
export async function detectBaliRegion(): Promise<{
  location: UserLocation;
  region: BaliRegion;
}> {
  const location = await getUserLocation();
  const region = findNearestRegion(location);
  
  return { location, region };
}

/**
 * 특정 위치가 발리 섬 내부인지 확인
 * 대략적인 발리 섬 경계 사각형으로 체크
 * 
 * @param location 확인할 위치
 * @returns 발리 내부 여부
 */
export function isInBali(location: UserLocation): boolean {
  // 발리 섬의 대략적인 경계
  const baliBounds = {
    north: -8.0,
    south: -8.9,
    west: 114.4,
    east: 115.7,
  };

  return (
    location.latitude <= baliBounds.north &&
    location.latitude >= baliBounds.south &&
    location.longitude >= baliBounds.west &&
    location.longitude <= baliBounds.east
  );
}

/**
 * 위치 정보를 주소로 변환 (Reverse Geocoding)
 * 실제 구현 시 Google Maps API 등 사용 필요
 * 
 * @param location 위치 정보
 * @returns 주소 문자열
 */
export async function reverseGeocode(location: UserLocation): Promise<string> {
  // TODO: 실제 Geocoding API 연동 필요
  // 예: Google Maps Geocoding API, Mapbox, etc.
  
  // 임시 구현
  console.log('Reverse geocoding:', location);
  return `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
}

