import { BaliRegion, SupportedLanguage } from './location.model';

/**
 * 채팅방 모델
 * 지역 + 언어 조합으로 고유한 채팅방 생성
 */

/**
 * 채팅방 정보
 */
export interface ChatRoom {
  id: string;                          // 채팅방 고유 ID
  region: BaliRegion;                  // 발리 지역
  language: SupportedLanguage;         // 언어
  name: string;                        // 채팅방 이름
  description?: string;                // 채팅방 설명
  participantCount: number;            // 참여자 수
  lastMessage?: Message;               // 마지막 메시지
  createdAt: string;                   // 생성 시간
  updatedAt: string;                   // 업데이트 시간
}

/**
 * 메시지 타입
 */
export enum MessageType {
  TEXT = 'text',           // 일반 텍스트
  IMAGE = 'image',         // 이미지
  LOCATION = 'location',   // 위치 공유
  SYSTEM = 'system',       // 시스템 메시지
}

/**
 * 메시지 정보
 */
export interface Message {
  id: string;                          // 메시지 고유 ID
  chatRoomId: string;                  // 채팅방 ID
  userId: string;                      // 발신자 ID
  userName: string;                    // 발신자 이름
  userAvatar?: string;                 // 발신자 아바타 URL
  type: MessageType;                   // 메시지 타입
  content: string;                     // 메시지 내용
  imageUrl?: string;                   // 이미지 URL (이미지 메시지인 경우)
  location?: {                         // 위치 정보 (위치 메시지인 경우)
    latitude: number;
    longitude: number;
    placeName?: string;
  };
  isRead: boolean;                     // 읽음 여부
  createdAt: string;                   // 생성 시간
  updatedAt: string;                   // 업데이트 시간
}

/**
 * 사용자 정보
 */
export interface User {
  id: string;                          // 사용자 고유 ID
  name: string;                        // 사용자 이름
  email?: string;                      // 이메일
  avatar?: string;                     // 아바타 URL
  currentRegion?: BaliRegion;          // 현재 위치한 지역
  preferredLanguage: SupportedLanguage; // 선호 언어
  joinedRooms: string[];               // 가입한 채팅방 ID 목록
  isOnline: boolean;                   // 온라인 상태
  lastSeen?: string;                   // 마지막 접속 시간
  createdAt: string;                   // 가입 시간
}

/**
 * 채팅방 참여자 정보
 */
export interface ChatParticipant {
  userId: string;
  userName: string;
  userAvatar?: string;
  joinedAt: string;
  lastReadMessageId?: string;
}

/**
 * 실시간 타이핑 정보
 */
export interface TypingIndicator {
  chatRoomId: string;
  userId: string;
  userName: string;
  isTyping: boolean;
}

/**
 * 채팅방 ID 생성 함수
 * 지역 + 언어 조합으로 고유한 ID 생성
 * 
 * @param region 발리 지역
 * @param language 언어
 * @returns 채팅방 ID (예: "canggu_ko", "ubud_en")
 */
export function generateChatRoomId(
  region: BaliRegion,
  language: SupportedLanguage
): string {
  return `${region}_${language}`;
}

/**
 * 채팅방 이름 생성 함수
 * 
 * @param regionName 지역 이름
 * @param language 언어
 * @returns 채팅방 이름
 */
export function generateChatRoomName(
  regionName: string,
  language: SupportedLanguage
): string {
  const languageNames: Record<SupportedLanguage, string> = {
    [SupportedLanguage.KOREAN]: '한국어',
    [SupportedLanguage.ENGLISH]: 'English',
    [SupportedLanguage.INDONESIAN]: 'Indonesia',
    [SupportedLanguage.CHINESE]: '中文',
    [SupportedLanguage.JAPANESE]: '日本語',
  };

  return `${regionName} - ${languageNames[language]}`;
}

/**
 * 메시지 생성 헬퍼 함수
 */
export function createMessage(
  chatRoomId: string,
  user: User,
  content: string,
  type: MessageType = MessageType.TEXT
): Omit<Message, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    chatRoomId,
    userId: user.id,
    userName: user.name,
    userAvatar: user.avatar,
    type,
    content,
    isRead: false,
  };
}

