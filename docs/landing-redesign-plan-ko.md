# 메인페이지 리디자인 계획서 (한국어 검토용)

> 검토용 한국어 초안. 승인된 섹션만 [app/page.tsx](../app/page.tsx)에 영어로 구현.
>
> 레퍼런스: catgatekeeper.org (히어로 구성·퍼널 흐름 분석 기반).
> 톤: 정보 전달형이되 친근하게. 과장·허위 수치·가짜 후기 금지. `[확인 필요]`는 게시 전 확정.
>
> 작성일: 2026-06-21

---

## 0. 핵심 판단 — 베끼지 말고 "3가지만 이식"

inkPEEK은 이미 catgatekeeper와 **같은 골격**(히어로+데모영상 → How it works → CTA)을 갖고 있다.
따라서 구조를 처음부터 다시 짜는 게 아니라, 레퍼런스가 잘하는 **빈 곳 3가지**를 채운다.

1. **히어로 카피를 "기능 이름" → "결과 약속"으로** (비용 작고 효과 큼)
2. **퍼널 중간(히어로~CTA 사이)을 채우기** — 신뢰 스트립 · 후기 · FAQ (현재 가장 빈 구간)
3. **`/about`에 갇힌 풍부한 콘텐츠를 메인에 요약 노출** (SEO + 전환)

### 베끼지 않을 것
- 레퍼런스 히어로의 **광고 iframe**(adsterra 배너) — 히어로에 광고는 신뢰를 깎음.
- "네이밍 진행 중 / 제작자 크레딧" 류 — 바이럴 재게시 사이트 특유 요소, inkPEEK과 무관.

---

## 1. 섹션 구성안 (현재 → 제안)

| # | 섹션 | 현재 | 제안 | 우선순위 |
|---|---|---|---|---|
| 1 | Header | 분리된 바(border-b) | (선택) 투명 오버레이 또는 현행 유지 | 낮음 |
| 2 | Hero | "tattoo preview" + 데모영상 + 플로팅 카드 | 헤드라인 약속형으로 교체, 배경/프레임 정돈 | **높음** |
| 3 | 신뢰 스트립 | 없음 | 4개 배지(무가입·무료·미저장·AI 깊이) | **높음** |
| 4 | How it works | 3단계 | 유지 (문구 소폭 다듬기) | 낮음 |
| 5 | Why preview first | /about에만 | 메인에 요약 + "더 보기 →" | 중간 |
| 6 | Tattoo styles 티저 | /about에만 | 스타일 8종 칩/카드 미리보기 + 링크 | 중간 |
| 7 | Reviews | 없음 | 후기 2~3개 `[확인 필요: 실제 코멘트 확보]` | 중간 |
| 8 | FAQ | 없음 | 5~6문항 (답은 about 초안에 존재) | **높음** |
| 9 | Final CTA | "Ready to see it on your skin?" | 유지/강화 | 낮음 |
| 10 | Footer | 기존 Footer 컴포넌트 | 유지 | — |

---

## 2. 섹션별 상세

### 2-1. Hero — 헤드라인 교체 (가장 중요)

**문제:** 현재 H1 `tattoo preview`는 기능 이름이라 밋밋하다. 레퍼런스는 결과를 약속한다.

**H1 후보 (영어, 택1):**
- A. `See it on your skin — before it's permanent.`
- B. `Your tattoo, on your body. Before the needle.`
- C. `Try the tattoo on. Then decide.`

→ 권장: **A** (영구성=후회 비용을 직접 건드림, about #why와 메시지 일치)

**서브카피 (현행 유지·소폭 수정):**
> See exactly how your tattoo looks on your skin before committing.
> Upload, place, and preview — in seconds. No sign-up required.

**비주얼 처리 (레퍼런스에서 가져올 점):**
- 현재: 데모영상을 `hero-bg.jpeg` 배경 박스 안에 배치 + 양옆 플로팅 카드. → 이미 좋음, 유지.
- (선택) 레퍼런스식 "풀블리드 흐린 배경 + 투명 헤더" 몰입감을 원하면 배경을 섹션 전체로 확장. 단, inkPEEK은 밝은 톤이라 과하면 산만 → **보류 권장**, 현행 박스형이 더 깔끔.

**CTA:** `+ Start` 유지.

---

### 2-2. 신뢰 스트립 (신규) — 퍼널의 첫 빈칸

히어로 바로 아래, How it works 위. 한 줄짜리 배지 4개.
근거는 이미 사이트에 존재(`/about` #how, `/privacy`).

| 배지 | 문구(영어) |
|---|---|
| 무가입 | `No sign-up` |
| 무료 | `Free to use` |
| 프라이버시 | `Photos never stored` |
| 기술 | `AI depth-aware preview` |

> 가짜 수치("10만 사용자" 등) 금지. 위 4개는 모두 사실.

---

### 2-3. Why preview first (신규, /about에서 요약)

about #why 의 핵심 3포인트를 **메인용으로 압축**해 카드 3개 + "Read more → /about#why".

| 카드 | 한 줄(영어 초안) |
|---|---|
| 상상 ≠ 실제 | `Size, angle, placement look different on a curved body than in your head.` |
| 되돌리는 비용 | `Cover-ups and laser removal cost time, money, and pain. Deciding right is cheapest.` |
| 결정·소통 | `Preview first to choose with confidence and show your artist exactly what you mean.` |

---

### 2-4. Tattoo styles 티저 (신규, /about에서)

about의 스타일 8종을 **이름 칩 또는 작은 카드**로 미리보기 → 클릭 시 `/about#styles` 또는 개별 스타일 페이지(`/tattoo-styles/*`, 신규 디렉토리 존재).

> Fine-line · Lettering · Blackwork · Traditional · Neo-traditional · Japanese · Geometric · Chicano · New School

도입 한 줄:
> `Browse styles, then preview your favorite on your own skin.`

---

### 2-5. Reviews (신규) — `[확인 필요]`

레퍼런스의 가장 강한 전환 장치. **단, 실제 코멘트가 있어야 함.**
- 확보 전: 섹션 **미게시** 또는 "Loved by people deciding on ink" 류 정성 문구만.
- 확보 후: 사용자/타투이스트 코멘트 2~3개 + 출처 표기.
- ⚠️ 가짜 후기 생성 금지.

---

### 2-6. FAQ (신규) — 답은 이미 존재

5~6문항. 답변은 about 초안·privacy에서 그대로 가져옴.

| 질문(영어 초안) | 답 출처 |
|---|---|
| `Is it free?` | 무료 (about/privacy) |
| `Do I need an account?` | 불필요 (hero 카피) |
| `Are my photos stored?` | 서버 메모리만, 미저장 (privacy, about #how) |
| `Which body parts work?` | 평평·정면·밝은 조명 권장 (about #tips/#placement) |
| `What image formats?` | PNG·JPG·WEBP, 배경 자동 제거 (page.tsx 현재 문구) |
| `How does it look realistic?` | depth estimation + 배경 제거 (about #how) |

---

### 2-7. Final CTA (유지/강화)

현행 `Ready to see it on your skin?` 유지. 필요 시 신뢰 배지 1줄 재노출.

---

## 3. 구현 순서 (ROI 순)

1. **헤드라인 교체** (page.tsx H1 1곳) — 즉시, 위험 0
2. **신뢰 스트립 + FAQ** — 사실 기반, 새 콘텐츠 불필요
3. **Why / Styles 티저** — about 콘텐츠 재사용
4. **Reviews** — 실제 코멘트 확보 후 마지막

---

> **검토 메모 / 확인 필요**
> - H1 후보 A/B/C 중 선택.
> - 히어로 배경: 현행 박스형 유지 vs 레퍼런스식 풀블리드 — 의견 필요(초안은 현행 유지 권장).
> - Reviews 섹션: 실제 후기 확보 가능 여부? 없으면 보류.
> - 신뢰 스트립 4개 문구·구성 OK인지.
> - 스타일 티저가 `/about#styles`로 갈지, 개별 `/tattoo-styles/*` 페이지로 갈지.
