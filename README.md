# Awesome Cafe Menu

카페 Awesome 메뉴 웹사이트. 밝고 따뜻한 톤으로 구현. 인터랙티브 커피 플레이버 휠과 커버플로우 메뉴 뷰 포함.

## 기술 스택

- **React 18** + Vite + TypeScript
- **Tailwind CSS v3** — 커스텀 컬러: `cream #FAF8F5` / `espresso #2C1A0E` / `terracotta #C4612A`
- **폰트**: Space Grotesk (Google Fonts)
- **React Router v6**
- **Supabase** — PostgreSQL + Auth + Storage
- **Vitest** + React Testing Library
- **Vercel** 배포

## 주요 기능

- 카테고리 필터 + Grid / Coverflow(JS) / Coverflow(CSS) 3가지 메뉴 뷰
- SCA 기준 커피 플레이버 휠 (SVG 3단계 방사형, 자동 회전, 호버 툴팁)
- 메뉴 아이템 플레이버 태그 → 휠 하이라이트 연동
- `/admin` 어드민 — 메뉴·카테고리·갤러리·카페 정보 관리
- Supabase Auth 이메일/비밀번호 인증

## 페이지 구조

```text
/                히어로 + 소개 + 플레이버 휠
/menu            카테고리 탭 필터 + 메뉴 카드 + 모달 (플레이버 휠 연동)
/about           카페 소개
/gallery         이미지 그리드 + 라이트박스
/visit           주소, 운영시간, 지도

/admin           로그인
/admin/dashboard     대시보드 (메뉴/카테고리 수 요약)
/admin/categories    카테고리 CRUD + 순서 관리
/admin/menu          메뉴 아이템 CRUD + 이미지 업로드 + 플레이버 태그 + 게시 토글
/admin/gallery       갤러리 이미지 업로드/삭제
/admin/settings      카페 기본 정보 편집 (주소, 운영시간, 소개 텍스트)
```

## 프로젝트 구조

```text
src/
├── components/
│   ├── flavor/      FlavorWheel, FlavorSegment
│   ├── layout/      Navbar, Footer, AuthProvider
│   ├── menu/        MenuCard, MenuModal, CategoryTabs, CoverflowCustom, CoverflowVanilla
│   ├── admin/       AdminLayout, ImageUpload, FlavorTagSelector
│   └── ui/          Button, Modal, Badge
├── hooks/           useMenu, useCategories, useAuth, useCafeInfo, useGallery
├── lib/             supabase.ts, types.ts, flavorData.ts (SCA 플레이버 데이터)
├── pages/           Home, Menu, About, Gallery, Visit, admin/*
└── router/          index.tsx, ProtectedRoute.tsx
```

## DB 스키마

```sql
categories (id, name, display_order, created_at)

menu_items (
  id, category_id, name, description,
  price, image_url, is_available, flavor_tags text[], created_at, updated_at
)

gallery_images (id, image_url, display_order, created_at)

cafe_info (key text primary key, value text)
```

RLS: `categories`, `menu_items`, `gallery_images`, `cafe_info` 모두 읽기 공개, 쓰기는 인증된 사용자만.

## 시작하기

```bash
npm install
```

`.env.local` 생성 (`.env.local.example` 참고):

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Supabase 대시보드 SQL Editor에서 마이그레이션 실행:

```bash
supabase/migrations/20261130000000_initial_schema.sql
```

Storage 버킷 2개 생성 (public):

- `menu-images`
- `gallery`

```bash
npm run dev
```

## 배포

Vercel에 연결 후 환경변수 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 설정.
`vercel.json`의 rewrite 설정으로 SPA 라우팅 처리.
