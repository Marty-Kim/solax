'use client';

import { useState, KeyboardEvent } from 'react';
import styles from './MessageInput.module.css';

/**
 * 메시지 입력 컴포넌트
 * 
 * 텍스트 메시지를 입력하고 전송
 * - Enter로 전송 (Shift+Enter는 줄바꿈)
 * - 전송 버튼 클릭
 */

interface MessageInputProps {
  onSend: (content: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const MessageInput = ({
  onSend,
  placeholder = '메시지를 입력하세요...',
  disabled = false,
}: MessageInputProps) => {
  const [message, setMessage] = useState('');

  // 메시지 전송 핸들러
  const handleSend = () => {
    const trimmedMessage = message.trim();
    
    if (!trimmedMessage || disabled) return;
    
    onSend(trimmedMessage);
    setMessage('');
  };

  // Enter 키 핸들러
  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputWrapper}>
        <textarea
          className={styles.input}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
        />
        
        <button
          className={styles.sendButton}
          onClick={handleSend}
          disabled={disabled || !message.trim()}
          aria-label="전송"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22 2L11 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 2L15 22L11 13L2 9L22 2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      
      <div className={styles.hint}>
        Enter로 전송 · Shift+Enter로 줄바꿈
      </div>
    </div>
  );
};

