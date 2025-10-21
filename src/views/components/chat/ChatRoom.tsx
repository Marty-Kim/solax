'use client';

import { useEffect } from 'react';
import { useChatStore } from '@/viewmodels/useChatStore';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { createMessage, MessageType } from '@/models/chat.model';
import { socketManager } from '@/lib/socket';
import styles from './ChatRoom.module.css';

/**
 * 채팅방 메인 컴포넌트
 * 
 * 메시지 목록과 입력창을 포함하는 전체 채팅 화면
 * - Socket.io 연결 관리
 * - 실시간 메시지 송수신
 * - 타이핑 인디케이터
 */

export const ChatRoom = () => {
  const { activeChatRoom, currentUser, addMessage, typingUsers } = useChatStore();

  useEffect(() => {
    if (!activeChatRoom || !currentUser) return;

    // Socket 초기화 및 채팅방 입장
    const socket = socketManager.initialize();
    socketManager.joinRoom(activeChatRoom.id, currentUser.id);

    // 메시지 수신 리스너
    socketManager.onReceiveMessage((message) => {
      addMessage(activeChatRoom.id, message);
    });

    // 컴포넌트 언마운트 시 정리
    return () => {
      socketManager.leaveRoom(activeChatRoom.id, currentUser.id);
    };
  }, [activeChatRoom, currentUser, addMessage]);

  // 메시지 전송 핸들러
  const handleSendMessage = (content: string) => {
    if (!activeChatRoom || !currentUser) return;

    const newMessage = {
      ...createMessage(activeChatRoom.id, currentUser, content, MessageType.TEXT),
      id: `temp-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // 로컬에 즉시 표시
    addMessage(activeChatRoom.id, newMessage);

    // 서버로 전송
    socketManager.sendMessage(newMessage);
  };

  // 채팅방이 선택되지 않은 경우
  if (!activeChatRoom) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <div className={styles.emptyIcon}>💬</div>
          <h2>채팅방을 선택해주세요</h2>
          <p>왼쪽 목록에서 채팅방을 선택하거나</p>
          <p>새로운 지역과 언어를 선택하여 시작하세요</p>
        </div>
      </div>
    );
  }

  // 타이핑 중인 사용자 표시
  const currentRoomTypingUsers = typingUsers.filter(
    (user) => user.chatRoomId === activeChatRoom.id && user.userId !== currentUser?.id
  );

  return (
    <div className={styles.container}>
      {/* 채팅방 헤더 */}
      <div className={styles.header}>
        <div className={styles.roomInfo}>
          <h2 className={styles.roomName}>{activeChatRoom.name}</h2>
          <div className={styles.roomMeta}>
            <span className={styles.participants}>
              👥 {activeChatRoom.participantCount}명
            </span>
            {activeChatRoom.description && (
              <span className={styles.description}>{activeChatRoom.description}</span>
            )}
          </div>
        </div>
      </div>

      {/* 메시지 목록 */}
      <MessageList chatRoomId={activeChatRoom.id} />

      {/* 타이핑 인디케이터 */}
      {currentRoomTypingUsers.length > 0 && (
        <div className={styles.typingIndicator}>
          {currentRoomTypingUsers.map((user) => user.userName).join(', ')}님이 입력 중...
        </div>
      )}

      {/* 메시지 입력 */}
      <MessageInput
        onSend={handleSendMessage}
        placeholder={`${activeChatRoom.name}에 메시지 보내기...`}
        disabled={!currentUser}
      />
    </div>
  );
};

