# PRD: inkPEEK — 타투 미리보기 수익형 웹사이트

## Overview

**타투2** SaaS의 Three.js 타투 미리보기 기능을 추출해, DB/로그인 없는 AdSense 수익형 영어 웹사이트로 새로 만든다.

- **사이트명**: inkPEEK
- **슬로건**: Try Before You Ink
- **타겟**: 타투를 고려하는 글로벌 영어권 사용자
- **수익 모델**: Google AdSense

---

## 현재 코드베이스 활용 현황

| 항목 | 경로 (타투2) | 활용 방침 |
|------|------------|---------|
| Three.js 캔버스 | `apps/web/src/modules/composer/presentation/canvas/ThreeCanvas.tsx` | 그대로 이식, `clientKey` → `id` 변경 |
| Three.js 씬 | `…/canvas/TattooScene.tsx` | 이식, Realism Mode 관련 코드 제거 |
| GLSL 셰이더 | `…/canvas/TattooShaderMaterial.ts` | BlendIf uniform 제거 외 변경 없음 |
| 캔버스 제스처 | `…/canvas/useCanvasGestures.ts` | 이식, store API 교체 |
| Zustand store | `…/store/editorStore.ts` | 단순화 — DB 필드 제거, Realism Mode 제거 |
| Python 워커 | `apps/worker/app/services/depth_estimation.py` | 변경 없이 재사용 |
| Python 워커 | `apps/worker/app/services/skin_mask.py` | 변경 없이 재사용 |
| Python 워커 라우터 | `apps/worker/app/routers/body.py` | Supabase 저장 코드 제거, bytes 직접 반환 |

---

## 기술 스택

| 항목 | 기술 |
|------|------|
| 프론트엔드 | Next.js 15 App Router + TypeScript |
| 스타일링 | Tailwind CSS v4 |
| 3D 렌더링 | Three.js + React Three Fiber |
| 상태 관리 | Zustand (simple create, Context 없음) |
| 세션 지속성 | sessionStorage (탭 닫기 전까지 타투 목록 유지) |
| 백엔드 | Python FastAPI (타투2 워커 재활용) |
| Depth 추정 | Depth Anything V2 (로컬 모델, local_files_only=True) |
| Skin Mask | MediaPipe Multi-class Selfie Segmenter (로컬 .tflite) |
| 배포 | Next.js → Vercel / Python 워커 → Google Cloud Run |
| 수익화 | Google AdSense |

---

## 유저 플로우 (3단계 위자드)

```
[/] Step 1 — 타투 업로드
  - 타투 이미지 1장 이상 업로드 (드래그&드롭 or 클릭)
  - 업로드된 이미지 그리드로 미리보기
  - "Continue" 버튼 → /body 이동
  - 업로드된 URL을 sessionStorage에 저장

[/body] Step 2 — 바디 업로드
  - 신체 사진 업로드
  - "Generate Preview" 버튼 클릭
  - → API 호출 중 ProcessingPopupAd 노출 (~2-3초)
  - → depth map + skin mask 수신 후 Zustand store에 저장
  - → /editor 이동

[/editor] Step 3 — 에디터
  - Three.js 캔버스 (바디 + 타투 레이어)
  - 타투 이동/크기조절/회전 (마우스/터치)
  - "Add Tattoo" 버튼 → 추가 타투 파일 업로드
  - 레이어 목록 (순서 변경, 삭제)
  - "Download" 버튼 → PNG 저장
  - 광고: 상단 배너 + 사이드바
```

---

## 에디터 기능 스펙

| 기능 | 스펙 |
|------|------|
| 타투 이동 | 드래그 (마우스 + 터치 1-finger) |
| 크기 조절 | 8-handle resize + 2-finger pinch |
| 회전 | 상단 rotate handle + 2-finger rotate |
| 레이어 수 | 제한 없음 (Add Tattoo 버튼으로 추가) |
| Depth strength | 1.0 고정 (슬라이더 없음) |
| Perspective K | 0.5 고정 |
| Contrast boost | 1.3 고정 |
| Realism Mode | 미구현 (추후 추가 가능) |
| AI 실사화 | 미구현 (추후 추가 가능) |
| 다운로드 | canvas.toDataURL() → PNG |

---

## AdSense 광고 배치

| 위치 | 타입 | 크기 |
|------|------|------|
| 에디터 상단 배너 | Leaderboard | 728×90 |
| 에디터 사이드바 하단 | Medium Rectangle | 300×250 |
| 처리 중 팝업 | Medium Rectangle (오버레이 모달) | 300×250 |

---

## API 설계

### Next.js API Route
```
POST /api/process
Content-Type: multipart/form-data
body: image (File)

Response 200:
{
  "depth_map": "data:image/png;base64,...",
  "skin_mask": "data:image/png;base64,...",
  "width": number,
  "height": number
}
```

Next.js route가 Python 워커에 프록시하고, 결과를 base64 data URL로 변환해 반환한다.

### Python 워커 (신규 엔드포인트)
```
POST /process/body-direct
Content-Type: multipart/form-data
image: file

Response 200 (JSON):
{
  "depth_map_b64": "...",
  "skin_mask_b64": "...",
  "width": number,
  "height": number
}
```

DB 저장 없음. 이미지를 받아 처리 후 base64로 즉시 반환한다.

---

## Zustand Store 구조

```typescript
interface LayerState {
  id: string;            // crypto.randomUUID()
  imageUrl: string;      // data URL (base64)
  orderIndex: number;
  x: number;            // canvas pixels
  y: number;
  scaleX: number;       // 1.0 = BASE_DECAL_SCALE (0.3 * canvasWidth)
  scaleY: number;
  rotation: number;     // degrees
  opacity: number;      // 0–1
}

interface EditorStore {
  canvasWidth: number;
  canvasHeight: number;
  bodyImageUrl: string | null;   // data URL
  depthMapUrl: string | null;    // data URL
  skinMaskUrl: string | null;    // data URL
  depthStrength: number;         // 1.0 고정
  perspectiveK: number;          // 0.5 고정
  contrastBoost: number;         // 1.3 고정
  layers: LayerState[];
  selectedId: string | null;
  // Actions: selectLayer, addLayer, removeLayer, updateLayer, reorderLayer, setBodyData, reset
}
```

**타투2 대비 제거된 필드**: `dbId`, `tattooDesignId`, `compositionDbId`, `bodyImageId`, `normalMapUrl`, `isDirty`, `isRealismMode`, `shadowFade*`, `highlightFade*`

---

## 프로젝트 구조

```
inkpeek/
├── app/
│   ├── layout.tsx              # 루트 레이아웃 + AdSense script
│   ├── page.tsx                # Step 1: 타투 업로드
│   ├── body/
│   │   └── page.tsx            # Step 2: 바디 업로드
│   ├── editor/
│   │   └── page.tsx            # Step 3: 에디터
│   └── api/
│       └── process/
│           └── route.ts        # Python 워커 프록시
├── components/
│   ├── three/
│   │   ├── ThreeCanvas.tsx
│   │   ├── TattooScene.tsx
│   │   ├── TattooShaderMaterial.ts
│   │   └── useCanvasGestures.ts
│   └── ads/
│       ├── TopBannerAd.tsx
│       ├── SidebarAd.tsx
│       └── ProcessingPopupAd.tsx
├── store/
│   └── editorStore.ts
├── lib/
│   └── session.ts              # sessionStorage 헬퍼
├── docs/
│   └── prd-inkpeek.md
└── inkpeek-worker/             # Python 워커 (별도 서비스)
    ├── app/
    │   ├── main.py
    │   ├── routers/process.py
    │   └── services/
    │       ├── depth_estimation.py   # 타투2에서 복사
    │       └── skin_mask.py          # 타투2에서 복사
    ├── selfie_multiclass_256x256.tflite  # MediaPipe 모델
    ├── requirements.txt
    └── Dockerfile
```

---

## 환경 변수

```bash
# Vercel (Next.js)
NEXT_PUBLIC_WORKER_URL=https://your-worker.run.app   # Python 워커 (Cloud Run) 주소

# Python 워커
# 없음 — DB 없이 순수 처리만
```

---

## 비기능 요구사항

| 항목 | 목표 |
|------|------|
| 로그인 | 없음 |
| DB | 없음 |
| 세션 지속성 | 탭 닫기 전까지 타투 목록 유지 (sessionStorage) |
| 바디/타투 이미지 | 서버 저장 없음 — 처리 후 바로 반환, 클라이언트 메모리에만 존재 |
| 모바일 지원 | 터치 제스처 (1-finger drag, 2-finger pinch/rotate) |
| SEO | metadata, OpenGraph, keywords 설정 |

---

## 개발 순서

### Phase 1 — 기반 (Day 1)
1. `npx create-next-app` inkpeek 생성
2. 의존성 설치: `three`, `@react-three/fiber`, `zustand`, `lucide-react`
3. `store/editorStore.ts` 작성 (단순화된 Zustand)
4. `lib/session.ts` 작성 (sessionStorage 헬퍼)
5. `app/globals.css` 다크 테마 설정

### Phase 2 — Three.js 이식 (Day 1-2)
6. `components/three/TattooShaderMaterial.ts` 이식 (BlendIf uniform 제거)
7. `components/three/useCanvasGestures.ts` 이식 (store API 교체)
8. `components/three/TattooScene.tsx` 이식 (Realism Mode 코드 제거, `id` 사용)
9. `components/three/ThreeCanvas.tsx` 이식 (`clientKey` → `id`)

### Phase 3 — 광고 컴포넌트 (Day 2)
10. `components/ads/TopBannerAd.tsx`
11. `components/ads/SidebarAd.tsx`
12. `components/ads/ProcessingPopupAd.tsx`

### Phase 4 — 페이지 구현 (Day 2-3)
13. `app/layout.tsx` (AdSense script 포함)
14. `app/page.tsx` — Step 1: 타투 업로드
15. `app/body/page.tsx` — Step 2: 바디 업로드 + 팝업 광고
16. `app/editor/page.tsx` — Step 3: 에디터 + 배너/사이드바 광고

### Phase 5 — 백엔드 (Day 3)
17. `inkpeek-worker/app/services/depth_estimation.py` 복사
18. `inkpeek-worker/app/services/skin_mask.py` 복사
19. `inkpeek-worker/app/routers/process.py` 작성 (신규 `/body-direct` 엔드포인트)
20. `inkpeek-worker/app/main.py` 작성
21. `inkpeek-worker/requirements.txt` 작성
22. `app/api/process/route.ts` — Next.js → Python 워커 프록시

### Phase 6 — 검증 및 배포 (Day 4)
23. 로컬 end-to-end 테스트 (타투 업로드 → 바디 업로드 → 에디터 동작 → 다운로드)
24. Python 워커 Google Cloud Run 배포
25. Next.js Vercel 배포 + 환경 변수 설정
26. 실 기기 모바일 터치 테스트
27. AdSense publisher ID 교체 (`ca-pub-XXXXXXXXXXXXXXXX` → 실제 ID)

---

## 검증 체크리스트

- [ ] 타투 이미지 업로드 → sessionStorage 저장 확인
- [ ] 바디 업로드 → 처리 중 팝업 광고 노출 확인
- [ ] depth map + skin mask API 응답 확인
- [ ] 에디터 진입 시 타투가 바디 위에 올라가는지 확인
- [ ] 타투 드래그/크기조절/회전 동작 확인
- [ ] "Add Tattoo" 버튼으로 추가 타투 업로드 확인
- [ ] 레이어 삭제/순서 변경 확인
- [ ] 다운로드 버튼 → PNG 파일 저장 확인
- [ ] 상단 배너 광고 슬롯 노출 확인
- [ ] 사이드바 광고 슬롯 노출 확인
- [ ] 모바일 터치 2-finger pinch/rotate 확인
- [ ] 페이지 새로고침 → 바디/타투 초기화 확인 (세션 외 상태)
- [ ] Vercel 배포 후 동일 플로우 확인

npm run dev -- -H 0.0.0.0
