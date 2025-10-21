import { create } from 'zustand';
import { ChatRoom, Message, User, TypingIndicator } from '@/models/chat.model';

/**
 * 채팅 관련 상태 관리 스토어
 * 
 * 채팅방, 메시지, 사용자 상태를 중앙에서 관리
 * 실시간 채팅 기능을 위한 상태 업데이트 제공
 */

interface ChatState {
  // 현재 사용자
  currentUser: User | null;
  
  // 채팅방 목록
  chatRooms: ChatRoom[];
  
  // 현재 활성화된 채팅방
  activeChatRoom: ChatRoom | null;
  
  // 메시지 목록 (채팅방 ID별로 관리)
  messages: Record<string, Message[]>;
  
  // 타이핑 중인 사용자들
  typingUsers: TypingIndicator[];
  
  // 로딩 상태
  isLoading: boolean;
  
  // 에러 메시지
  error: string | null;
}

interface ChatActions {
  // 사용자 설정
  setCurrentUser: (user: User | null) => void;
  
  // 채팅방 관련
  setChatRooms: (rooms: ChatRoom[]) => void;
  addChatRoom: (room: ChatRoom) => void;
  setActiveChatRoom: (room: ChatRoom | null) => void;
  updateChatRoomParticipantCount: (roomId: string, count: number) => void;
  
  // 메시지 관련
  setMessages: (chatRoomId: string, messages: Message[]) => void;
  addMessage: (chatRoomId: string, message: Message) => void;
  markMessageAsRead: (messageId: string) => void;
  
  // 타이핑 인디케이터
  setTypingUser: (indicator: TypingIndicator) => void;
  removeTypingUser: (chatRoomId: string, userId: string) => void;
  
  // 로딩 & 에러
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  
  // 초기화
  reset: () => void;
}

const initialState: ChatState = {
  currentUser: null,
  chatRooms: [],
  activeChatRoom: null,
  messages: {},
  typingUsers: [],
  isLoading: false,
  error: null,
};

/**
 * 채팅 스토어
 */
export const useChatStore = create<ChatState & ChatActions>((set, get) => ({
  ...initialState,

  // 현재 사용자 설정
  setCurrentUser: (user) => set({ currentUser: user }),

  // 채팅방 목록 설정
  setChatRooms: (rooms) => set({ chatRooms: rooms }),

  // 채팅방 추가
  addChatRoom: (room) =>
    set((state) => ({
      chatRooms: [...state.chatRooms, room],
    })),

  // 활성 채팅방 설정
  setActiveChatRoom: (room) => set({ activeChatRoom: room }),

  // 채팅방 참여자 수 업데이트
  updateChatRoomParticipantCount: (roomId, count) =>
    set((state) => ({
      chatRooms: state.chatRooms.map((room) =>
        room.id === roomId ? { ...room, participantCount: count } : room
      ),
    })),

  // 특정 채팅방의 메시지 목록 설정
  setMessages: (chatRoomId, messages) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatRoomId]: messages,
      },
    })),

  // 메시지 추가
  addMessage: (chatRoomId, message) =>
    set((state) => {
      const existingMessages = state.messages[chatRoomId] || [];
      return {
        messages: {
          ...state.messages,
          [chatRoomId]: [...existingMessages, message],
        },
      };
    }),

  // 메시지 읽음 처리
  markMessageAsRead: (messageId) =>
    set((state) => {
      const updatedMessages: Record<string, Message[]> = {};
      
      Object.keys(state.messages).forEach((roomId) => {
        updatedMessages[roomId] = state.messages[roomId].map((msg) =>
          msg.id === messageId ? { ...msg, isRead: true } : msg
        );
      });
      
      return { messages: updatedMessages };
    }),

  // 타이핑 중인 사용자 추가/업데이트
  setTypingUser: (indicator) =>
    set((state) => {
      const filtered = state.typingUsers.filter(
        (user) =>
          !(user.chatRoomId === indicator.chatRoomId && user.userId === indicator.userId)
      );
      
      if (indicator.isTyping) {
        return { typingUsers: [...filtered, indicator] };
      }
      
      return { typingUsers: filtered };
    }),

  // 타이핑 중인 사용자 제거
  removeTypingUser: (chatRoomId, userId) =>
    set((state) => ({
      typingUsers: state.typingUsers.filter(
        (user) => !(user.chatRoomId === chatRoomId && user.userId === userId)
      ),
    })),

  // 로딩 상태 설정
  setLoading: (isLoading) => set({ isLoading }),

  // 에러 설정
  setError: (error) => set({ error }),

  // 모든 상태 초기화
  reset: () => set(initialState),
}));

