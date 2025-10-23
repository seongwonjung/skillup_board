# 🎮 Retro BBS Style Community Board

90년대 레트로 감성의 게시판 커뮤니티 웹 애플리케이션

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115.6-009688?logo=fastapi)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-47A248?logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-06B6D4?logo=tailwindcss)

## 📋 목차

- [프로젝트 소개](#-프로젝트-소개)
- [주요 기능](#-주요-기능)
- [기술 스택](#-기술-스택)
- [시스템 아키텍처](#-시스템-아키텍처)
- [설치 및 실행](#-설치-및-실행)
- [API 명세](#-api-명세)
- [프로젝트 구조](#-프로젝트-구조)

## 🎯 프로젝트 소개

90년대 BBS(Bulletin Board System) 스타일의 레트로 감성을 현대적인 기술로 재해석한 커뮤니티 게시판입니다.
인디게임 개발자 및 플레이어를 위한 도트 픽셀 감성의 커뮤니티 플랫폼입니다.

### 🎨 디자인 컨셉
- 90년대 CRT 모니터 효과
- 네온 그린 컬러 스킴 (#2ce6a4)
- 픽셀 폰트 및 레트로 UI 요소
- 글리치 효과 및 스캔라인

## ✨ 주요 기능

### 👤 사용자 인증 & 프로필
- 회원가입 / 로그인
- JWT 기반 인증 (토큰 검증 시 사용자 존재 확인)
- 비밀번호 해싱 (bcrypt)
- LocalStorage 기반 세션 관리
- 프로필 페이지 (통계, 레벨, 아바타)
- 레벨 시스템 (게시글 5개당 1레벨, 최대 99레벨)
- 아바타 선택 (레벨별 해금)

### 📝 게시글 관리
- 게시글 작성 / 수정 / 삭제
- 태그 기능 (다중 태그 지원)
- 페이지네이션 (4개씩)
- 작성자 본인만 수정/삭제 가능
- 검색 기능 (제목/내용)
- 태그 필터링 (#태그명 검색 지원)
- 정렬 기능 (최신순/인기순)

### 💬 댓글 시스템
- 댓글 작성 / 삭제
- 실시간 댓글 수 업데이트
- 작성자 본인만 삭제 가능

### ❤️ 좋아요 기능
- 좋아요 토글 (추가/취소)
- 중복 좋아요 방지
- 좋아요 상태 시각적 표시

### 🏷️ 태그 시스템
- HOT TAGS (빈도순 상위 태그)
- 태그 탐색 모달 (상위 20개)
- 태그 클릭 필터링
- 검색창에서 #태그명 검색

## 🛠 기술 스택

### Frontend
- **React 18.3.1** - UI 라이브러리
- **React Router 7.1.1** - 클라이언트 사이드 라우팅
- **TailwindCSS 3.4.17** - 유틸리티 CSS 프레임워크
- **Framer Motion 11.15.0** - 애니메이션
- **Vite 6.0.5** - 빌드 도구

### Backend
- **FastAPI 0.115.6** - Python 웹 프레임워크
- **Motor 3.7.0** - MongoDB 비동기 드라이버
- **Pydantic 2.10.5** - 데이터 검증
- **PyJWT 2.10.1** - JWT 토큰 생성/검증
- **Bcrypt 4.2.1** - 비밀번호 해싱

### Database
- **MongoDB 8.0** - NoSQL 데이터베이스
- **Docker** - 컨테이너화

## 🏗 시스템 아키텍처

```
┌─────────────────┐
│   Frontend      │
│   React + Vite  │
│   Port: 5173    │
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────┐
│   Backend       │
│   FastAPI       │
│   Port: 8000    │
└────────┬────────┘
         │ Motor (Async)
         │
┌────────▼────────┐
│   Database      │
│   MongoDB       │
│   Port: 27017   │
└─────────────────┘
```

### 데이터베이스 스키마

#### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  hashed_password: String,
  avatar_id: Number,
  level: Number
}
```

#### Posts Collection
```javascript
{
  _id: ObjectId,
  title: String,
  content: String,
  tags: [String],
  author_id: String,
  author_name: String,
  replies: Number,
  likes: Number,
  updated_at: String
}
```

#### Comments Collection
```javascript
{
  _id: ObjectId,
  post_id: String,
  content: String,
  author_id: String,
  author_name: String,
  updated_at: String
}
```

#### Likes Collection
```javascript
{
  _id: ObjectId,
  post_id: String,
  user_id: String
}
```

## 🚀 설치 및 실행

### 사전 요구사항
- Node.js 18+
- Python 3.11+
- Docker Desktop

### 1. MongoDB 실행
```bash
docker run -d -p 27017:27017 --name mongodb \
  -e MONGO_INITDB_ROOT_USERNAME=root \
  -e MONGO_INITDB_ROOT_PASSWORD=example \
  mongo
```

### 2. 백엔드 실행
```bash
cd backend

# 가상환경 생성 및 활성화
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# 패키지 설치
pip install -r requirements.txt

# 서버 실행
uvicorn main:app --reload
```

### 3. 프론트엔드 실행
```bash
cd my-project

# 패키지 설치
npm install

# 개발 서버 실행
npm run dev
```

### 4. 접속
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## 📡 API 명세

### 인증 & 사용자 (Auth & Users)
| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | `/api/users/signup` | 회원가입 |
| POST | `/api/users/login` | 로그인 |
| GET | `/api/users/me/{user_id}` | 사용자 프로필 조회 |
| PUT | `/api/users/me/{user_id}/avatar` | 아바타 변경 |

### 게시글 (Posts)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/posts/?page=1&limit=4&search=검색어&tag=태그&sort=latest` | 게시글 목록 조회 (검색/필터/정렬) |
| GET | `/api/posts/{post_id}` | 게시글 상세 조회 |
| POST | `/api/posts/` | 게시글 작성 |
| PUT | `/api/posts/{post_id}` | 게시글 수정 |
| DELETE | `/api/posts/{post_id}` | 게시글 삭제 |

### 댓글 (Comments)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/comment/{post_id}/comments` | 댓글 목록 조회 |
| POST | `/comment/{post_id}` | 댓글 작성 |
| DELETE | `/comment/comments/{comment_id}` | 댓글 삭제 |

### 좋아요 (Likes)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/likes/{post_id}/check` | 좋아요 상태 확인 |
| POST | `/api/likes/{post_id}` | 좋아요 토글 |

### 태그 (Tags)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/tags/hot?limit=10` | HOT TAGS 조회 (빈도순) |

## 📁 프로젝트 구조

```
skillup/
├── backend/
│   ├── routes/
│   │   ├── user_routes.py      # 사용자 인증 & 프로필 API
│   │   ├── post_routes.py      # 게시글 CRUD & 검색 API
│   │   ├── comment_routes.py   # 댓글 API
│   │   ├── like_routes.py      # 좋아요 API
│   │   └── tag_routes.py       # 태그 API
│   ├── models.py               # Pydantic 모델
│   ├── database.py             # MongoDB 연결
│   ├── auth.py                 # JWT 인증 로직
│   ├── main.py                 # FastAPI 앱
│   └── requirements.txt
│
└── my-project/
    ├── src/
    │   ├── components/         # 재사용 컴포넌트
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Hero.jsx
    │   │   ├── PostItem.jsx
    │   │   ├── PostList.jsx
    │   │   ├── SearchFilter.jsx
    │   │   ├── HotTagsPanel.jsx
    │   │   ├── UserInfoPanel.jsx
    │   │   ├── avatars.js      # 아바타 데이터
    │   │   └── ...
    │   ├── pages/              # 페이지 컴포넌트
    │   │   ├── Homepage.jsx
    │   │   ├── PostDetailPage.jsx
    │   │   ├── WritePage.jsx
    │   │   ├── EditPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── SignupPage.jsx
    │   │   └── ProfilePage.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx # 인증 상태 관리
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

## 🔧 주요 기술 구현

### 1. JWT 인증
```python
# 토큰 생성
access_token = create_access_token(data={"sub": str(user["_id"])})

# 토큰 검증 (사용자 존재 확인 포함)
user = await user_collection.find_one({"_id": ObjectId(user_id)})
```

### 2. 비밀번호 해싱
```python
# 해싱
hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

# 검증
bcrypt.checkpw(password.encode('utf-8'), hashed_password)
```

### 3. React Context API
```javascript
// 전역 상태 관리
<AuthProvider>
  <App />
</AuthProvider>

// 컴포넌트에서 사용
const { user, login, logout } = useAuth();
```

### 4. 검색 & 필터링
```python
# MongoDB 쿼리
query = {}
if search:
    query["$or"] = [
        {"title": {"$regex": search, "$options": "i"}},
        {"content": {"$regex": search, "$options": "i"}}
    ]
if tag:
    query["tags"] = tag
```

## 🎮 주요 기능 상세

### 검색 & 필터
- **검색**: 제목/내용에서 키워드 검색
- **태그 검색**: `#태그명` 형식으로 검색창에 입력
- **태그 필터**: 게시글 태그 클릭 또는 HOT TAGS 클릭
- **정렬**: 최신순/인기순 전환
- **현재 필터 표시**: 적용된 검색어/태그 표시 및 제거 가능

### 레벨 & 아바타 시스템
- **레벨 계산**: 게시글 5개당 1레벨 (최대 99레벨)
- **아바타 해금**: 레벨별로 새로운 아바타 해금
  - Lv.1: T-Rex (기본)
  - Lv.5: Rocket
  - Lv.10: Video Game
  - Lv.15: Brain
  - Lv.20: Robot
  - Lv.25: Eyes
- **프로필 통계**: 작성 게시글/댓글 수, 받은 좋아요 수

### 태그 시스템
- **HOT TAGS**: 사이드바에 상위 7개 태그 표시
- **태그 탐색**: Hero 버튼으로 상위 20개 태그 모달 표시
- **태그 필터링**: 모든 태그 클릭 가능 (게시글, 사이드바, 모달)

## 🎨 UI/UX 특징

- **반응형 디자인**: 모바일/태블릿/데스크톱 대응
- **레트로 애니메이션**: Framer Motion 활용
- **호버 효과**: 카드 확대 및 이동 효과
- **로딩 상태**: 스켈레톤 UI 및 로딩 페이지
- **에러 처리**: 사용자 친화적 에러 메시지

## 📈 성능 최적화

- **API 호출 최적화**: 불필요한 재조회 제거
- **낙관적 업데이트**: 즉각적인 UI 반응
- **페이지네이션**: 대량 데이터 처리
- **MongoDB 인덱싱**: 빠른 쿼리 성능

## 🔐 보안

- JWT 토큰 기반 인증 (사용자 존재 검증)
- 비밀번호 bcrypt 해싱
- CORS 설정
- XSS 방지
- SQL Injection 방지 (NoSQL 사용)

## 🐛 알려진 이슈

- [ ] 이미지 업로드 기능 미구현
- [ ] 실시간 알림 기능 미구현

## 🚀 향후 계획

- [ ] 이미지 업로드 (AWS S3)
- [ ] 실시간 알림 (WebSocket)
- [ ] 고급 검색 (Elasticsearch)
- [ ] 무한 스크롤
- [ ] 다크 모드
- [ ] 소셜 로그인 (OAuth)
- [ ] 북마크 기능
- [ ] 사용자 팔로우

## 🎯 타겟 사용자

인디게임 개발자 및 플레이어를 위한 레트로 감성 커뮤니티
- 도트 픽셀 아트 애호가
- 90년대 BBS 향수를 가진 사용자
- 인디게임 정보 공유 및 토론

## 📄 라이선스

MIT License

---

⭐ 이 프로젝트가 마음에 드셨다면 Star를 눌러주세요!
