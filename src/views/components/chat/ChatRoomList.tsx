'use client';

import { ChatRoom } from '@/models/chat.model';
import { useChatStore } from '@/viewmodels/useChatStore';
import styles from './ChatRoomList.module.css';

/**
 * 채팅방 목록 컴포넌트
 * 
 * 사용 가능한 채팅방 목록을 표시하고 선택할 수 있음
 */

interface ChatRoomListProps {
  onRoomSelect?: (room: ChatRoom) => void;
}

export const ChatRoomList = ({ onRoomSelect }: ChatRoomListProps) => {
  const { chatRooms, activeChatRoom, setActiveChatRoom } = useChatStore();

  // 채팅방 선택 핸들러
  const handleRoomClick = (room: ChatRoom) => {
    setActiveChatRoom(room);
    onRoomSelect?.(room);
  };

  // 마지막 메시지 시간 포맷팅
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}일 전`;
    if (hours > 0) return `${hours}시간 전`;
    if (minutes > 0) return `${minutes}분 전`;
    return '방금 전';
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>채팅방</h3>
      
      {chatRooms.length === 0 ? (
        <div className={styles.empty}>
          <p>사용 가능한 채팅방이 없습니다.</p>
          <p className={styles.emptyHint}>지역과 언어를 선택해주세요.</p>
        </div>
      ) : (
        <div className={styles.roomList}>
          {chatRooms.map((room) => (
            <button
              key={room.id}
              className={`${styles.roomItem} ${
                activeChatRoom?.id === room.id ? styles.active : ''
              }`}
              onClick={() => handleRoomClick(room)}
            >
              <div className={styles.roomInfo}>
                <div className={styles.roomName}>{room.name}</div>
                {room.lastMessage && (
                  <div className={styles.lastMessage}>
                    {room.lastMessage.content}
                  </div>
                )}
              </div>
              
              <div className={styles.roomMeta}>
                <div className={styles.participants}>
                  👥 {room.participantCount}
                </div>
                {room.lastMessage && (
                  <div className={styles.timestamp}>
                    {formatTime(room.lastMessage.createdAt)}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

