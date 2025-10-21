/**
 * Socket.io 클라이언트 설정
 * 
 * 실시간 채팅을 위한 WebSocket 연결 관리
 * Socket.io는 서버 구현이 필요하므로, 현재는 클라이언트 설정만 제공
 */

import { io, Socket } from 'socket.io-client';
import { Message, TypingIndicator } from '@/models/chat.model';

/**
 * Socket 이벤트 타입 정의
 */
export enum SocketEvent {
  // 연결 관련
  CONNECT = 'connect',
  DISCONNECT = 'disconnect',
  ERROR = 'error',
  
  // 채팅방 관련
  JOIN_ROOM = 'join_room',
  LEAVE_ROOM = 'leave_room',
  ROOM_USERS = 'room_users',
  
  // 메시지 관련
  SEND_MESSAGE = 'send_message',
  RECEIVE_MESSAGE = 'receive_message',
  MESSAGE_READ = 'message_read',
  
  // 타이핑 관련
  TYPING_START = 'typing_start',
  TYPING_STOP = 'typing_stop',
  USER_TYPING = 'user_typing',
  
  // 사용자 상태
  USER_ONLINE = 'user_online',
  USER_OFFLINE = 'user_offline',
}

/**
 * Socket 연결 옵션
 */
interface SocketOptions {
  url?: string;
  autoConnect?: boolean;
  reconnection?: boolean;
  reconnectionAttempts?: number;
  reconnectionDelay?: number;
}

/**
 * Socket 매니저 클래스
 * 싱글톤 패턴으로 Socket.io 연결 관리
 */
class SocketManager {
  private socket: Socket | null = null;
  private isConnected: boolean = false;

  /**
   * Socket 초기화 및 연결
   * @param options 연결 옵션
   */
  initialize(options: SocketOptions = {}): Socket {
    if (this.socket && this.isConnected) {
      return this.socket;
    }

    const {
      url = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001',
      autoConnect = true,
      reconnection = true,
      reconnectionAttempts = 5,
      reconnectionDelay = 1000,
    } = options;

    this.socket = io(url, {
      autoConnect,
      reconnection,
      reconnectionAttempts,
      reconnectionDelay,
      transports: ['websocket', 'polling'],
    });

    this.setupEventListeners();

    return this.socket;
  }

  /**
   * 기본 이벤트 리스너 설정
   */
  private setupEventListeners(): void {
    if (!this.socket) return;

    this.socket.on(SocketEvent.CONNECT, () => {
      console.log('✅ Socket 연결 성공');
      this.isConnected = true;
    });

    this.socket.on(SocketEvent.DISCONNECT, (reason) => {
      console.log('❌ Socket 연결 끊김:', reason);
      this.isConnected = false;
    });

    this.socket.on(SocketEvent.ERROR, (error) => {
      console.error('🔴 Socket 에러:', error);
    });
  }

  /**
   * Socket 인스턴스 가져오기
   */
  getSocket(): Socket | null {
    return this.socket;
  }

  /**
   * 연결 여부 확인
   */
  isSocketConnected(): boolean {
    return this.isConnected;
  }

  /**
   * 채팅방 입장
   * @param roomId 채팅방 ID
   * @param userId 사용자 ID
   */
  joinRoom(roomId: string, userId: string): void {
    if (!this.socket) return;
    
    this.socket.emit(SocketEvent.JOIN_ROOM, { roomId, userId });
    console.log(`📥 채팅방 입장: ${roomId}`);
  }

  /**
   * 채팅방 퇴장
   * @param roomId 채팅방 ID
   * @param userId 사용자 ID
   */
  leaveRoom(roomId: string, userId: string): void {
    if (!this.socket) return;
    
    this.socket.emit(SocketEvent.LEAVE_ROOM, { roomId, userId });
    console.log(`📤 채팅방 퇴장: ${roomId}`);
  }

  /**
   * 메시지 전송
   * @param message 메시지 객체
   */
  sendMessage(message: Partial<Message>): void {
    if (!this.socket) return;
    
    this.socket.emit(SocketEvent.SEND_MESSAGE, message);
    console.log('💬 메시지 전송:', message.content);
  }

  /**
   * 메시지 수신 리스너 등록
   * @param callback 메시지 수신 콜백
   */
  onReceiveMessage(callback: (message: Message) => void): void {
    if (!this.socket) return;
    
    this.socket.on(SocketEvent.RECEIVE_MESSAGE, callback);
  }

  /**
   * 타이핑 시작 알림
   * @param indicator 타이핑 정보
   */
  startTyping(indicator: Omit<TypingIndicator, 'isTyping'>): void {
    if (!this.socket) return;
    
    this.socket.emit(SocketEvent.TYPING_START, indicator);
  }

  /**
   * 타이핑 종료 알림
   * @param indicator 타이핑 정보
   */
  stopTyping(indicator: Omit<TypingIndicator, 'isTyping'>): void {
    if (!this.socket) return;
    
    this.socket.emit(SocketEvent.TYPING_STOP, indicator);
  }

  /**
   * 타이핑 상태 변경 리스너
   * @param callback 타이핑 상태 콜백
   */
  onUserTyping(callback: (indicator: TypingIndicator) => void): void {
    if (!this.socket) return;
    
    this.socket.on(SocketEvent.USER_TYPING, callback);
  }

  /**
   * 이벤트 리스너 제거
   * @param event 이벤트 이름
   * @param listener 리스너 함수 (선택)
   */
  off(event: string, listener?: (...args: any[]) => void): void {
    if (!this.socket) return;
    
    if (listener) {
      this.socket.off(event, listener);
    } else {
      this.socket.off(event);
    }
  }

  /**
   * Socket 연결 종료
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
      console.log('🔌 Socket 연결 종료');
    }
  }
}

// 싱글톤 인스턴스 생성 및 export
export const socketManager = new SocketManager();

// 편의 함수들 export
export const initSocket = (options?: SocketOptions) => socketManager.initialize(options);
export const getSocket = () => socketManager.getSocket();
export const disconnectSocket = () => socketManager.disconnect();

