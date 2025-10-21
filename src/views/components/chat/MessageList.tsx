'use client';

import { useEffect, useRef } from 'react';
import { Message, MessageType } from '@/models/chat.model';
import { useChatStore } from '@/viewmodels/useChatStore';
import styles from './MessageList.module.css';

/**
 * 메시지 목록 컴포넌트
 * 
 * 채팅방의 메시지들을 시간순으로 표시
 * - 자동 스크롤
 * - 타임스탬프 표시
 * - 본인/상대방 메시지 구분
 */

interface MessageListProps {
  chatRoomId: string;
}

export const MessageList = ({ chatRoomId }: MessageListProps) => {
  const { messages, currentUser } = useChatStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const roomMessages = messages[chatRoomId] || [];

  // 새 메시지가 올 때마다 자동 스크롤
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [roomMessages]);

  // 시간 포맷팅
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // 날짜 포맷팅
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    
    if (isToday) {
      return '오늘';
    }
    
    return date.toLocaleDateString('ko-KR', {
      month: 'long',
      day: 'numeric',
    });
  };

  // 날짜 구분선 표시 여부 확인
  const shouldShowDateSeparator = (currentMsg: Message, prevMsg?: Message) => {
    if (!prevMsg) return true;
    
    const currentDate = new Date(currentMsg.createdAt).toDateString();
    const prevDate = new Date(prevMsg.createdAt).toDateString();
    
    return currentDate !== prevDate;
  };

  // 본인 메시지인지 확인
  const isOwnMessage = (message: Message) => {
    return currentUser?.id === message.userId;
  };

  return (
    <div className={styles.container}>
      {roomMessages.length === 0 ? (
        <div className={styles.empty}>
          <p>아직 메시지가 없습니다.</p>
          <p className={styles.emptyHint}>첫 메시지를 보내보세요!</p>
        </div>
      ) : (
        <div className={styles.messageList}>
          {roomMessages.map((message, index) => {
            const prevMessage = index > 0 ? roomMessages[index - 1] : undefined;
            const showDateSeparator = shouldShowDateSeparator(message, prevMessage);
            const isOwn = isOwnMessage(message);

            return (
              <div key={message.id}>
                {/* 날짜 구분선 */}
                {showDateSeparator && (
                  <div className={styles.dateSeparator}>
                    <span>{formatDate(message.createdAt)}</span>
                  </div>
                )}

                {/* 메시지 */}
                {message.type === MessageType.SYSTEM ? (
                  <div className={styles.systemMessage}>
                    {message.content}
                  </div>
                ) : (
                  <div
                    className={`${styles.messageWrapper} ${
                      isOwn ? styles.own : styles.other
                    }`}
                  >
                    {!isOwn && (
                      <div className={styles.avatar}>
                        {message.userAvatar ? (
                          <img src={message.userAvatar} alt={message.userName} />
                        ) : (
                          <div className={styles.avatarPlaceholder}>
                            {message.userName.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className={styles.messageContent}>
                      {!isOwn && (
                        <div className={styles.userName}>{message.userName}</div>
                      )}
                      
                      <div className={`${styles.messageBubble} ${isOwn ? styles.ownBubble : styles.otherBubble}`}>
                        {message.type === MessageType.TEXT && (
                          <p className={styles.text}>{message.content}</p>
                        )}
                        
                        {message.type === MessageType.IMAGE && message.imageUrl && (
                          <div className={styles.imageMessage}>
                            <img src={message.imageUrl} alt="이미지" />
                          </div>
                        )}
                        
                        {message.type === MessageType.LOCATION && message.location && (
                          <div className={styles.locationMessage}>
                            📍 {message.location.placeName || '위치 공유'}
                          </div>
                        )}
                      </div>
                      
                      <div className={styles.messageTime}>
                        {formatTime(message.createdAt)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          
          {/* 자동 스크롤을 위한 참조 */}
          <div ref={messagesEndRef} />
        </div>
      )}
    </div>
  );
};

