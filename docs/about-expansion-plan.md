# About 페이지 확장 계획 (허브 + 스포크)

> 목적: AdSense "가치 없는 콘텐츠(low value content)" 지적 해소를 위해, 단순 스토리형 About 페이지를
> **콘텐츠 허브 + 스타일별 상세 페이지(스포크)** 구조로 확장한다.
>
> 레퍼런스: [animalface.site](https://animalface.site) 의 "동물상이란?"(`/about-animalface`) 구조
>
> 최종 업데이트: 2026-06-20

---

## 1. 배경 / 문제

- AdSense 심사에서 **① 가치 없는 콘텐츠**, **② 게시자 콘텐츠 없는 화면에 광고 노출** 2건 지적.
- 이번 작업은 **①을 먼저 해소**하는 것이 목표.
- 현재 [app/about/page.tsx](../app/about/page.tsx) 는 스토리 위주 단일 페이지(약 160줄)라 콘텐츠 볼륨이 얇음.

---

## 2. 레퍼런스 구조 분석 (animalface.site)

**2단 구조 = 허브(hub) + 스포크(spoke)**

```
/about-animalface              ← 허브: 긴 가이드 1페이지 + 앵커 목차
   ├─ 동물상이란? (#intro)
   ├─ 동물상 종류 (#types)      ← 카드 그리드, 각 카드가 스포크로 연결
   │     └─ /animalface/puppy   ← 스포크: 동물별 상세 1페이지
   │        /animalface/cat
   │        /animalface/rabbit ...
   ├─ AI 원리 (#how-it-works)
   ├─ 테스트 팁 (#tips)
   └─ AI 테스트 (#test)
```

- **콘텐츠 볼륨이 폭발하는 핵심은 "종류(types)" 섹션**: 동물 9종 × 상세 페이지 1개씩.
- 나머지(원리/팁 등)는 허브 1페이지 안의 섹션으로만 존재.
- 스포크(동물 상세) 1페이지에 들어간 내용: 형태학적 특징 / 문화적 의미 / 대표 연예인 / 하위 분류 / 산업적 활용 / 다른 상과의 관계성.

---

## 3. inkPEEK 매핑 원칙

| animalface | → inkPEEK |
|---|---|
| 동물상 = 콘텐츠 주제 | 타투 = 콘텐츠 주제 |
| 동물상 **종류**(스포크 축) | 타투 **스타일**(스포크 축) ✅ 확정 |
| 동물 상세 페이지 | 스타일 상세 페이지 |
| AI 원리(얼굴 분석) | inkPEEK 동작 원리(depth estimation + 배경 제거) |
| 사진 찍는 팁 | 미리보기용 사진 팁 |

**확정 사항**
- 스포크 축 = **타투 스타일** (부위(placement)는 허브 섹션으로만, 별도 페이지화는 보류)
- 최종 게시 언어 = **English**
- 작업 방식 = **한국어 초안 작성 → 사용자 검토 → 승인분만 영어로 1회 구현** (코드/레이아웃은 1회만 제작, 텍스트만 교체 → 이중작업 아님)

---

## 4. 허브 페이지 계획 (`/about` 확장)

### 기본 정보
| 항목 | 값 |
|---|---|
| 파일 | [app/about/page.tsx](../app/about/page.tsx) (기존 확장) |
| URL | `https://inkpeek.vercel.app/about` |
| 언어 | English (초안은 한국어로 먼저) |
| 디자인 | 기존 다크 테마 유지(`#0a0a0a`/`#f5f5f5`), 단 허브용 앵커 목차 추가 |

### 네비게이션(앵커 목차) — *제안, 확정 대기*
페이지 상단 고정/스크롤 목차. 클릭 시 같은 페이지 내 섹션으로 스크롤.

| 순서 | 앵커 | 라벨(영문) | 섹션 성격 |
|---|---|---|---|
| 1 | `#why` | Why preview first | 개념/동기 |
| 2 | `#styles` | Tattoo styles | **스포크 허브** (카드 → 상세) |
| 3 | `#placement` | Placement guide | 허브 내 섹션 |
| 4 | `#how` | How inkPEEK works | 동작 원리 |
| 5 | `#tips` | Photo tips | 사진 팁 |
| 6 | `#try` | Try it free | `/upload` CTA |

### 섹션 구성 (카피는 추후)
1. **Hero / 목차** — 페이지 제목 + 앵커 네비게이션
2. **Why preview first** (`#why`) — 타투의 영구성, 후회/커버업/제거 비용, 미리보기의 가치
3. **Tattoo styles** (`#styles`) — 스타일 카드 그리드, 각 카드가 스포크 페이지로 링크
4. **Placement guide** (`#placement`) — 부위별 고려사항(통증/번짐/노출 등), 페이지 분리 없이 섹션으로만
5. **How inkPEEK works** (`#how`) — depth estimation + 배경 제거, 단계별 프로세스
6. **Photo tips** (`#tips`) — 좋은 미리보기를 위한 촬영 가이드
7. **Try it free** (`#try`) — `/upload`로 가는 CTA

> 기존 About의 "스토리/운영자/연락처"는 유지하되 페이지 하단 또는 별도 섹션으로 재배치 검토.

---

## 5. 스포크 페이지 계획 (타투 스타일 상세)

### 라우팅 — *제안, 확정 대기*
| 항목 | 값 |
|---|---|
| 경로 | `/tattoo-styles/[slug]` (대안: `/styles/[slug]`) |
| 구현 | Next.js App Router 동적 라우트 `app/tattoo-styles/[slug]/page.tsx` |
| 데이터 | 스타일별 콘텐츠를 데이터(객체/MDX 등)로 분리해 1개 템플릿으로 렌더 검토 |

### 초기 제작 스타일 — *제안 8종, 확정 대기*
| slug | 스타일 |
|---|---|
| `fine-line` | Fine-line / Minimal |
| `lettering` | Lettering / Script |
| `blackwork` | Blackwork |
| `traditional` | Traditional (Old-school) |
| `japanese` | Japanese / Irezumi |
| `realism` | Realism |
| `watercolor` | Watercolor |
| `geometric` | Geometric / Linework |

> 후보 추가군: tribal, dotwork, neo-traditional, micro, fineline-script 등.

### 스포크 1페이지 구성 (animalface 동물 페이지 미러링, 카피는 추후)
- 스타일 개요 / 정의
- 비주얼 특성 (라인 / 색 / 음영)
- 잘 어울리는 부위
- 관리 및 시간 경과에 따른 변화(번짐 등)
- 어울리는 사람 / 분위기
- 관련 스타일 + inkPEEK로 미리보기 CTA

---

## 6. 작업 순서

1. ✅ 레퍼런스 구조 분석
2. ✅ 스포크 축 / 언어 / 작업방식 확정
3. **계획서 작성 (본 문서)**
4. 네비게이션 라벨·순서 / 스타일 8종 / URL 경로 **최종 확정**
5. 허브(`/about`) **한국어 콘텐츠 초안** 작성 → 검토
6. 스포크 스타일 상세 **한국어 콘텐츠 초안** 작성 → 검토
7. 승인분만 **영어 JSX로 구현** (허브 → 스포크 순)
8. 내부 링크 / 푸터 / sitemap 연결
9. 배포 후 AdSense 재심사

---

## 7. 미확정 항목 체크리스트

- [ ] 네비게이션 라벨/순서 (4번 표) 확정
- [ ] 스포크 URL 경로: `/tattoo-styles/[slug]` vs `/styles/[slug]`
- [ ] 초기 스타일 8종 목록 확정 (가감)
- [ ] 기존 About 스토리/운영자/연락처 섹션의 재배치 위치
- [ ] 스포크 콘텐츠 데이터 관리 방식 (객체 / MDX / CMS)
