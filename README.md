# Solax - 여행자를 위한 위치 기반 채팅 플랫폼

Solax는 발리 여행자들을 위한 실시간 위치 기반 채팅 플랫폼입니다. 사용자의 현재 위치와 선호 언어에 따라 자동으로 적합한 채팅방에 연결되어, 같은 지역에 있는 여행자들과 정보를 교류할 수 있습니다.

## 🎯 프로젝트 목적

1. **위치 기반 채팅** - 사용자의 GPS 위치를 기반으로 자동 채팅방 매칭
2. **단체 채팅을 통한 정보 교류** - 같은 지역의 여행자들과 실시간 소통
3. **여행/해외여행 정보 공유** - 여행 팁, 맛집, 관광지 정보 등 실시간 공유
4. **발리 중심** - 발리의 주요 관광지역(누사두아, 울루와뚜, 짐바란, 꾸따, 짱구, 스미냑, 페레레난, 사누르, 끄로보칸, 우붓 등)별 채팅방 제공
5. **다국어 지원** - 각 지역 내 언어별(한국어, 영어, 인도네시아어, 중국어, 일본어) 채팅방 분리

## 🌟 주요 기능

### 📍 위치 기반 자동 매칭
- 브라우저 Geolocation API를 사용한 실시간 위치 감지
- 사용자 위치에 따른 가장 가까운 발리 지역 자동 선택
- 발리 11개 지역별 채팅방 (누사두아, 울루와뚜, 짐바란, 꾸따, 짱구, 스미냑, 페레레난, 사누르, 끄로보칸, 우붓, 기타)

### 🌍 다국어 채팅방
- 각 지역 × 언어 조합으로 고유한 채팅방 생성
- 지원 언어: 한국어, 영어, 인도네시아어, 중국어, 일본어
- 언어별 UI 자동 번역 및 현지화

### 💬 실시간 채팅
- Socket.io 기반 실시간 양방향 통신
- 타이핑 인디케이터로 상대방 입력 상태 확인
- 메시지 읽음 상태 표시
- 텍스트, 이미지, 위치 공유 지원

### 👥 커뮤니티 기능
- 채팅방별 참여자 수 실시간 표시
- 사용자 온라인/오프라인 상태 관리
- 마지막 메시지 프리뷰

## 🚀 기술 스택

### 프레임워크 & 언어
- **Next.js 14** - React 기반 풀스택 프레임워크 (App Router)
- **TypeScript** - 타입 안정성을 위한 정적 타입 시스템
- **React 18** - UI 라이브러리

### 아키텍처 & 상태관리
- **MVVM 아키텍처** - Model-View-ViewModel 패턴
- **Zustand** - 경량 전역 상태 관리
  - `useChatStore` - 채팅 관련 상태
  - `useLocationStore` - 위치 및 지역 상태

### 실시간 통신
- **Socket.io Client** - WebSocket 기반 실시간 양방향 통신
- 자동 재연결 및 에러 핸들링

### 위치 서비스
- **Geolocation API** - 브라우저 기본 위치 API
- **Haversine Formula** - 좌표 간 거리 계산

### 네트워크 & 데이터
- **Axios** - HTTP 클라이언트
- **API Interceptors** - 요청/응답 공통 처리 (인증, 에러)

### 다국어 지원
- **next-intl** - Next.js 최적화 국제화 라이브러리
- 지원 언어: 한국어(ko), 영어(en), 인도네시아어(id), 중국어(zh), 일본어(ja)
- 자동 언어 감지 및 URL 기반 전환

### 코드 품질
- **ESLint** - 코드 린팅
- **Prettier** - 코드 포매팅
- **TypeScript Strict Mode** - 엄격한 타입 체크

## 📁 프로젝트 구조

```
solax/
├── src/
│   ├── app/                           # Next.js App Router
│   │   ├── layout.tsx                # 루트 레이아웃
│   │   └── page.tsx                  # 홈 페이지
│   ├── models/                        # 데이터 모델 & 타입
│   │   ├── location.model.ts         # 위치, 지역, 언어 모델
│   │   ├── chat.model.ts             # 채팅방, 메시지, 사용자 모델
│   │   └── example.model.ts          # API 응답 공통 모델
│   ├── viewmodels/                    # 상태 관리 & 비즈니스 로직
│   │   ├── useChatStore.ts           # 채팅 상태 관리
│   │   ├── useLocationStore.ts       # 위치/지역 상태 관리
│   │   └── useExampleStore.ts        # 예제 스토어
│   ├── views/                         # UI 컴포넌트
│   │   └── components/
│   │       ├── chat/                 # 채팅 관련 컴포넌트
│   │       │   ├── RegionSelector.tsx        # 지역 선택
│   │       │   ├── LanguageSelector.tsx      # 언어 선택
│   │       │   ├── ChatRoomList.tsx          # 채팅방 목록
│   │       │   ├── ChatRoom.tsx              # 채팅방 메인
│   │       │   ├── MessageList.tsx           # 메시지 목록
│   │       │   └── MessageInput.tsx          # 메시지 입력
│   │       └── ExampleComponent.tsx
│   ├── lib/                           # 유틸리티 & 설정
│   │   ├── axios.ts                  # Axios 클라이언트 설정
│   │   ├── socket.ts                 # Socket.io 클라이언트 설정
│   │   ├── geolocation.ts            # 위치 서비스 유틸리티
│   │   └── i18n.ts                   # 다국어 설정
│   └── styles/                        # 스타일 파일
│       └── globals.css
├── messages/                          # 다국어 번역 파일
│   ├── ko.json                       # 한국어
│   ├── en.json                       # 영어
│   ├── id.json                       # 인도네시아어
│   ├── zh.json                       # 중국어
│   └── ja.json                       # 일본어
├── public/                            # 정적 파일
├── middleware.ts                      # Next.js 미들웨어 (다국어 라우팅)
├── package.json
├── tsconfig.json
├── next.config.mjs
└── vercel.json                       # Vercel 배포 설정
```

## 🏗️ MVVM 아키텍처

### Model (모델)
- **위치**: `src/models/`
- **역할**: 데이터 구조 및 타입 정의
- **예시**: API 응답 타입, 도메인 모델

### ViewModel (뷰모델)
- **위치**: `src/viewmodels/`
- **역할**: 상태 관리 및 비즈니스 로직
- **도구**: Zustand 스토어
- **예시**: 사용자 인증, 데이터 페칭

### View (뷰)
- **위치**: `src/views/components/`, `src/app/`
- **역할**: UI 렌더링
- **도구**: React 컴포넌트

## 🛠️ 시작하기

### 필수 요구사항
- Node.js 18+ 
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install

# 또는
yarn install
```

### 개발 서버 실행

```bash
npm run dev

# 또는
yarn dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 으로 접속하세요.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드된 앱 실행
npm run start
```

### 린트 & 타입 체크

```bash
# ESLint 실행
npm run lint

# TypeScript 타입 체크
npm run type-check
```

## 🌍 다국어 지원

프로젝트는 `next-intl`을 사용하여 5개 언어를 지원합니다.

### 지원 언어
- 🇰🇷 한국어 (ko) - `messages/ko.json`
- 🇺🇸 영어 (en) - `messages/en.json`
- 🇮🇩 인도네시아어 (id) - `messages/id.json`
- 🇨🇳 중국어 (zh) - `messages/zh.json`
- 🇯🇵 일본어 (ja) - `messages/ja.json`

### 사용 예시

```typescript
import { useTranslations } from 'next-intl';

export default function Component() {
  const t = useTranslations('chat');
  
  return (
    <div>
      <h1>{t('selectRegion')}</h1>
      <button>{t('send')}</button>
    </div>
  );
}
```

### 언어 전환
URL에 로케일 접두사를 추가하여 언어를 전환할 수 있습니다:
- 한국어: `http://localhost:3000/ko`
- 영어: `http://localhost:3000/en`
- 인도네시아어: `http://localhost:3000/id`
- 중국어: `http://localhost:3000/zh`
- 일본어: `http://localhost:3000/ja`

브라우저 언어 설정에 따라 자동으로 감지됩니다.

## 🌐 실시간 통신 (Socket.io)

### Socket 연결 및 사용

```typescript
'use client';

import { socketManager } from '@/lib/socket';
import { useEffect } from 'react';

export default function ChatComponent() {
  useEffect(() => {
    // Socket 초기화
    socketManager.initialize();
    
    // 채팅방 입장
    socketManager.joinRoom('canggu_ko', 'user123');
    
    // 메시지 수신 리스너
    socketManager.onReceiveMessage((message) => {
      console.log('새 메시지:', message);
    });
    
    // 정리
    return () => {
      socketManager.leaveRoom('canggu_ko', 'user123');
    };
  }, []);
  
  // 메시지 전송
  const sendMessage = (content: string) => {
    socketManager.sendMessage({
      chatRoomId: 'canggu_ko',
      content,
      type: 'text'
    });
  };
}
```

### HTTP API (Axios)

```typescript
import { get, post } from '@/lib/axios';

// GET 요청
const response = await get('/api/chat-rooms');

// POST 요청
const response = await post('/api/users', { name: 'John' });
```

### 환경 변수
`.env.local` 파일을 생성하고 API 및 Socket URL을 설정하세요:

```env
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_SOCKET_URL=https://socket.example.com
```

## 📦 상태 관리 (Zustand)

### 채팅 스토어 (useChatStore)

채팅 관련 모든 상태를 관리합니다.

```typescript
'use client';

import { useChatStore } from '@/viewmodels/useChatStore';

export default function Component() {
  const { 
    chatRooms,           // 채팅방 목록
    activeChatRoom,      // 현재 활성 채팅방
    messages,            // 메시지 목록
    currentUser,         // 현재 사용자
    addMessage,          // 메시지 추가
    setActiveChatRoom    // 채팅방 선택
  } = useChatStore();
  
  return <div>{activeChatRoom?.name}</div>;
}
```

### 위치 스토어 (useLocationStore)

위치 및 지역 설정을 관리합니다.

```typescript
'use client';

import { useLocationStore } from '@/viewmodels/useLocationStore';

export default function Component() {
  const { 
    currentRegion,         // 현재 선택된 지역
    selectedLanguage,      // 선택된 언어
    userLocation,          // 사용자 GPS 위치
    requestUserLocation    // 위치 요청
  } = useLocationStore();
  
  return <button onClick={requestUserLocation}>위치 감지</button>;
}
```

## 🚀 Vercel 배포

### 방법 1: Vercel CLI

```bash
# Vercel CLI 설치 (최초 1회)
npm i -g vercel

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

### 방법 2: GitHub 연동

1. GitHub에 프로젝트 푸시
2. [Vercel](https://vercel.com) 접속 후 로그인
3. "New Project" 클릭
4. GitHub 저장소 선택
5. 프레임워크 프리셋: Next.js (자동 감지)
6. "Deploy" 클릭

### 환경 변수 설정
Vercel 대시보드에서 환경 변수를 설정하세요:
- Settings > Environment Variables
- `NEXT_PUBLIC_API_URL` 등 필요한 변수 추가

## 📝 개발 가이드

### 새 페이지 추가

```bash
# src/app/about/page.tsx 생성
```

```typescript
export default function AboutPage() {
  return <div>About Page</div>;
}
```

### 새 컴포넌트 추가

```bash
# src/views/components/MyComponent.tsx 생성
```

```typescript
export const MyComponent = () => {
  return <div>My Component</div>;
};
```

### 새 API 라우트 추가

```bash
# src/app/api/hello/route.ts 생성
```

```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello' });
}
```

## 🎨 스타일링

- **CSS Modules** - 컴포넌트별 스타일링
- **Global CSS** - `src/styles/globals.css`에서 전역 스타일 관리

### CSS 변수 사용

```css
/* 다크모드 지원 */
color: rgb(var(--foreground-rgb));
background: rgb(var(--background-rgb));
```

## 📚 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [Zustand 문서](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [Axios 문서](https://axios-http.com/docs/intro)
- [next-intl 문서](https://next-intl-docs.vercel.app/)
- [Vercel 배포 가이드](https://vercel.com/docs)

## 📄 라이선스

이 프로젝트는 비공개 프로젝트입니다.

---

**Happy Coding! 🎉**

