# AdSense 승인 준비 계획

> 목적: `inkpeek.vercel.app` AdSense 심사 통과를 위한 필수 페이지 / 푸터 구축 계획서
>
> 최종 업데이트: 2026-05-20

---

## 1. 전체 목표

현재 사이트는 도구(tool) 중심의 3페이지 구조라 AdSense 거절 위험이 높음. 다음을 추가하여 승인 가능성을 높인다.

| 우선순위 | 항목 | 상태 |
|---|---|---|
| 🔴 필수 | Privacy Policy 페이지 | ✅ 완료 |
| 🔴 필수 | Terms of Service 페이지 | ✅ 완료 |
| 🔴 필수 | About 페이지 (운영자 + 연락처) | 대기 |
| 🔴 필수 | Footer (모든 페이지 공통) | 대기 |
| 🟡 권장 | 메인 페이지 콘텐츠 보강 | 추후 |
| 🟡 권장 | 가이드/FAQ 페이지 | 추후 |

---

## 2. 공통 정보 (모든 페이지에 적용)

| 항목 | 값 |
|---|---|
| **사이트명** | inkPEEK |
| **URL** | https://inkpeek.vercel.app |
| **운영자 표기** | inkPEEK (개인, 닉네임만) |
| **연락처 이메일** | qkrxogus53@gmail.com |
| **언어** | English |
| **준거법** | Republic of Korea ✅ |
| **연령 기준** | 13세 이상 |
| **AdSense Pub ID** | ca-pub-6214034802157285 |

---

## 3. 데이터 흐름 분석 (Privacy Policy 작성의 핵심 근거)

### 서버 측 (Google Cloud Run worker, FastAPI)
- 위치: [inkpeek-worker/app/routers/process.py](../inkpeek-worker/app/routers/process.py)
- 동작: 이미지를 메모리에서만 처리하고 base64로 즉시 반환
- **DB 저장 없음, 디스크 저장 없음**
- 코드 주석에 명시: `"DB 저장 없음 — 처리 후 클라이언트에 직접 반환한다."`

### 프론트엔드 측
- 위치: [lib/session.ts](../lib/session.ts)
- 동작: 처리 결과(base64 PNG)를 브라우저 `sessionStorage`에만 저장
- **탭/브라우저 닫으면 자동 삭제**
- 서버로 다시 전송되지 않음

### → Privacy Policy 핵심 메시지
> "Your uploaded images are processed in-memory on our server and **never stored** in any database or file system. Processing results are kept only in your browser's session storage and are **automatically deleted when you close your browser tab**."

---

## 4. 제3자 서비스 목록

| 서비스 | 용도 | 비고 |
|---|---|---|
| Google AdSense | 광고 표시 | 쿠키 사용, 광고 개인화 |
| Vercel Analytics | 사용 통계 | [@vercel/analytics/next](../app/layout.tsx) |
| Vercel Speed Insights | 성능 측정 | [@vercel/speed-insights/next](../app/layout.tsx) |
| Google Cloud Run | 이미지 처리 서버 호스팅 | Stateless, 데이터 보관 안 함 |

---

## 5. Privacy Policy 페이지 계획

### 파일/URL
- 파일: `app/privacy/page.tsx`
- URL: `https://inkpeek.vercel.app/privacy`

### 섹션 구성 (16개)

1. **Introduction** — 서비스 소개, Data Controller 명시
2. **Information We Collect** — 업로드 이미지(민감성 인지), 자동 수집(IP=PII 가능성), 쿠키
3. **How We Handle Your Images** ⭐ — 메모리 처리, 영구 저장 없음, "no human reviews"
4. **Third-Party Services** — AdSense, Vercel Analytics/Speed Insights, Google Cloud Run (stateless로 표현)
5. **Cookies and Advertising** — DART 쿠키, EEA/UK/CH CMP 동의, opt-out 링크
6. **Data Sharing** — 판매/공유 안 함, 예외 사항
7. **Data Retention** — 이미지: 즉시 해제 / 분석: 제3자 정책
8. **Your Rights** (general) — opt-out, 쿠키 거부, 문의
9. **GDPR / UK GDPR** — 접근/정정/삭제/제한/이의/이식/철회/감독기관 신고 + 법적 근거
10. **CCPA / CPRA** — 캘리포니아 권리, "sale" 안 함 / "sharing"은 광고 쿠키 해당 가능
11. **PIPA (Republic of Korea)** — 한국 사용자 권리, PIPC/KISA 신고권
12. **Children's Privacy** — 13세 미만(EU 16세, KR 14세) 사용 금지
13. **International Data Transfers** — 글로벌 처리, SCC 등 적법 이전
14. **Security** — HTTPS, 메모리 처리로 공격 표면 최소
15. **Changes to This Policy** — 업데이트 방식
16. **Contact** — Data Controller 명시 + qkrxogus53@gmail.com

### 디자인
- 다크 테마 (`#0a0a0a` 배경, `#f5f5f5` 텍스트)
- 헤더(로고 + 뒤로가기) 포함
- 본문 최대 너비 `max-w-3xl mx-auto`
- 섹션 제목: `text-xl font-bold`
- 본문: `text-[#ccc] leading-relaxed`

---

## 6. Terms of Service 페이지 계획 ✅

### 기본 정보

| 항목 | 값 |
|---|---|
| **파일** | `app/terms/page.tsx` |
| **URL** | `https://inkpeek.vercel.app/terms` |
| **언어** | English |
| **상업적 사용** | 허용 |
| **유료 기능** | 없음 (무료) |
| **책임** | as-is, 책임 없음 |
| **준거법** | Republic of Korea |

### 섹션 구성 (13개)

**1. Acceptance of Terms & Eligibility**
- 약관 동의해야 서비스 이용 가능. 동의 안 하면 사용 중단
- **연령 요건**: 최소 13세 이상 (한국 14세, EEA 일부 16세)
- 사용 시 본인이 해당 연령 이상임을 표명

**2. Description of Service**
- inkPEEK은 타투 미리보기 시뮬레이션 도구
- 결과물은 시각적 시뮬레이션이며 실제 타투 결과와 다를 수 있음
- 타투 시술 관련 전문 조언이 아님 (의료/미용 전문가 상담 권고)

**3. Use License**
- 개인 및 상업적 사용 모두 허용 (예: 타투 아티스트가 고객 상담용으로 사용)
- 사용자가 생성한 시뮬레이션 결과물은 자유롭게 사용 가능 (단, 원본 타투 디자인의 저작권은 별도)
- inkPEEK 자체(로고, 브랜드, 코드, UI)를 무단 복제·재배포·판매하는 것은 금지

**4. Prohibited Content & Enforcement**
다음 콘텐츠 업로드 금지:
- 타인의 저작권 있는 타투 디자인 (무단 복제)
- 성적/노출 신체 사진
- 혐오·폭력적 콘텐츠
- **미성년자 관련 성적·착취적 콘텐츠** — 즉시 차단 + 관련 기관(KCSC, NCMEC 등) 신고
- **위반 시 제재**: IP 주소·디바이스 차단, 필요 시 사법기관 신고

**5. Intellectual Property & No AI Training** ⭐
- 사용자가 업로드한 이미지의 저작권은 사용자에게 있음
- inkPEEK은 이미지를 처리 목적으로만 일시 사용하며 보유하지 않음
- **inkPEEK은 업로드된 콘텐츠를 AI/ML 모델 학습·파인튜닝·평가에 사용하지 않음**
- inkPEEK의 브랜드·UI·코드는 운영자 소유

**6. Disclaimers**
- 서비스는 "as-is", "as-available" 기준으로 제공
- 처리 결과의 정확성, 서비스 연속성, 특정 목적 적합성 보장 안 함
- 서비스 중단·장애·데이터 손실에 대한 책임 없음 (**관련 법령이 허용하는 범위 내에서**)
- **타투 시뮬레이션 면책 강화**: 시뮬레이션 결과는 시각적 근사치일 뿐이며, 실제 타투 결과는 피부 타입·시술자 기법·잉크 품질·치유 과정 등에 따라 달라짐. 시뮬레이션 미리보기에 기반한 실제 타투 시술의 만족도·금전적 손실·신체적 피해에 대해 inkPEEK은 책임을 지지 않음

**7. Limitation of Liability**
- **관련 법령이 허용하는 최대 범위 내에서**, inkPEEK의 총 누적 배상 책임은 (a) 사용자가 서비스에 지불한 금액(0원) 또는 (b) USD 100 중 큰 금액으로 제한
- 간접 손해, 결과적 손해, 일실이익에 대한 책임 없음
- 한국법상 고의·중과실에 대한 책임은 제한되지 않을 수 있음

**8. Indemnification**
- **관련 법령이 허용하는 범위 내에서**, 사용자가 약관 위반으로 발생한 제3자 클레임에 대해 inkPEEK을 면책

**9. Third-Party Advertisements**
- inkPEEK은 Google AdSense를 통해 제3자 광고를 표시
- 광고 콘텐츠 및 광고 클릭으로 발생하는 거래·분쟁에 대해 inkPEEK은 책임을 지지 않음
- 광고 관련 데이터 처리는 Privacy Policy 참조

**10. Changes to Service**
언제든 서비스를 수정·중단할 권리 보유, 사전 고지 의무 없음

**11. Changes to Terms**
약관 변경 시 페이지 상단 날짜 갱신. 중요 변경 사항은 사이트에 공지. 계속 사용 시 변경 동의로 간주

**12. Severability**
약관 일부 조항이 무효·집행 불가로 판정되어도 나머지 조항은 효력 유지

**13. Governing Law & Contact**
- 준거법: Republic of Korea
- 분쟁 해결: 서울중앙지방법원 (Seoul Central District Court) 전속 관할 (단, 한국 소비자기본법상 소비자 거주지 관할도 인정 가능)
- 분쟁 발생 시 우선 이메일을 통한 우호적 협의 권장
- 연락처: qkrxogus53@gmail.com

### 디자인
Privacy Policy와 동일한 스타일 (다크 테마, 헤더, `max-w-3xl mx-auto`)

---

## 7. About 페이지 계획 ✅

### 기본 정보

| 항목 | 값 |
|---|---|
| **파일** | `app/about/page.tsx` |
| **URL** | `https://inkpeek.vercel.app/about` |
| **언어** | English |
| **분량** | 300~500단어 |
| **공개 범위** | 닉네임(inkPEEK) + 이메일만 |
| **스토리 톤** | 1인칭, 본인이 타투를 고민하다 만든 도구 |

### 섹션 구성 (6개)

**1. Hero / Intro**
한 줄 요약: "inkPEEK lets you preview a tattoo on your body before getting inked — free, no signup, no data stored."

**2. The Story (Why I built this)** ⭐
- 1인칭 화법으로 친근하게
- 본인이 타투를 고민하다가 "실제로 내 몸에 어떻게 보일지" 가늠하기 어려워서 만든 도구임을 명시
- 기존 솔루션(스튜디오 상담, 포토샵 합성)의 한계 언급
- "그래서 직접 만들었다" — 진정성 있는 founder 스토리
- AdSense는 콘텐츠 farm이 아닌 **실제 사람이 만든 프로젝트**를 선호 → 가산점

**3. How It Works (3 steps)**
1. **Upload your body photo** — 타투 넣고 싶은 부위
2. **Upload the tattoo design** — PNG / JPG
3. **Preview the result** — 깊이 추정 + 배경 제거로 자연스러운 합성

**4. Privacy Promise** (중요 — Privacy Policy로 연결)
- "Your photos never leave the moment of processing."
- 인메모리 처리 / sessionStorage / AI 학습 사용 안 함 한 줄씩
- Privacy Policy / Terms 링크

**5. About the Maker**
- "Built by a solo developer who goes by **inkPEEK**."
- 1인 개발자, 한국에서 운영
- 본명·직업·위치 비공개 유지
- 도구로서 무료 제공, AdSense 광고로만 운영비 충당

**6. Contact**
- qkrxogus53@gmail.com
- 피드백·버그 리포트·삭제 요청 환영

### 디자인
Privacy Policy / Terms와 동일한 스타일 (다크 테마, 헤더, `max-w-3xl mx-auto`)
- 단, About은 본문이 짧고 스토리텔링 중심이라 단락 사이 여백 더 넓게 (`space-y-8`)
- Hero 섹션은 큰 타이틀 + 한 줄 카피 (`text-3xl font-bold` + `text-lg text-[#888]`)

---

## 8. Footer 계획

### 파일
- 새 파일: `components/Footer.tsx`
- 수정: [app/layout.tsx](../app/layout.tsx) — `{children}` 아래에 `<Footer />` 추가

### 레이아웃 (확정)
```
┌──────────────────────────────────────────────────────────┐
│ [메인 콘텐츠]                                            │
├──────────────────────────────────────────────────────────┤
│ ink**PEEK**                  About · Privacy · Terms     │
│ Try before you ink.                                      │
│                                                          │
│ © 2026 inkPEEK. All rights reserved.                     │
└──────────────────────────────────────────────────────────┘
```

### 디자인
- 배경: `bg-[#0a0a0a]`
- 상단 보더: `border-t border-[#222]`
- 텍스트: `text-[#888]`
- 좌측: 로고 + 짧은 태그라인
- 우측: About · Privacy · Terms 링크
- 하단: `© 2026 inkPEEK. All rights reserved.`

### 링크 구성 ✅
**About · Privacy · Terms** (Contact는 About 안에 이메일 표기)

---

## 9. 작업 순서 ✅

**옵션 A로 확정**

1. ✅ Privacy Policy 페이지 작성
2. Terms 페이지 작성
3. About 페이지 작성
4. Footer 작성 + [app/layout.tsx](../app/layout.tsx) 연결
5. 배포 후 AdSense 심사 신청

---

## 10. 미확정 항목 체크리스트

모든 결정 확정 ✅

- [x] 준거법 → Republic of Korea
- [x] Footer 링크 구성 → About · Privacy · Terms
- [x] 작업 순서 → 옵션 A

---

## 11. Privacy Policy 영문 본문 초안

> 검토 대기 상태. 승인 후 [app/privacy/page.tsx](../app/privacy/page.tsx)로 구현.

---

**Privacy Policy**
*Effective date: May 20, 2026*
*Last updated: May 20, 2026*

### 1. Introduction

Welcome to inkPEEK ("we", "us", or "our"). inkPEEK is a free web-based tool that lets you preview how a tattoo design would look on your body before getting inked. This Privacy Policy explains what information we collect, how we use it, and what choices you have. By using inkPEEK, you agree to the practices described in this policy.

inkPEEK is operated from the Republic of Korea. The data controller responsible for the processing described here is **inkPEEK** (contact: qkrxogus53@gmail.com).

### 2. Information We Collect

We collect the following limited information:

- **Images you upload.** Tattoo design images and body photos you upload to use the service. Body photos may incidentally contain identifying features (such as your face or distinctive markings). We treat all uploaded images as sensitive and handle them as described in Section 3.
- **Automatically collected technical data.** IP address, browser type, device type, operating system, approximate region, and pages visited — collected via Vercel Analytics and Vercel Speed Insights for performance and usage statistics. Some of this data (such as IP address) may be considered personal data under laws like the GDPR.
- **Cookies and similar technologies.** Set by Google AdSense and our analytics providers for ad delivery and aggregated usage measurement. See Section 5.

We do not require account creation and we do not ask you to provide identifiers such as your name, email address, phone number, or postal address.

### 3. How We Handle Your Images

This is the most important section. Please read carefully:

- Your uploaded images are sent to our processing server (hosted on Google Cloud Run) over an encrypted HTTPS connection.
- Images are processed **entirely in memory**. They are **never written to any database, file, or persistent storage** that we control.
- The lifetime of your image on our server is the duration of a single HTTP request — typically a few seconds.
- After processing, the result (a background-removed PNG or depth map) is returned directly to your browser.
- Processing results are stored only in your browser's **session storage** and are **automatically deleted when you close the browser tab**.
- **No human at inkPEEK reviews your uploads.** We do not view, share, sell, or retain your images after processing completes.

### 4. Third-Party Services

We use the following third-party services. Each has its own privacy policy:

- **Google AdSense** — Displays advertisements. Uses cookies, including the DART cookie. [Google Privacy Policy](https://policies.google.com/privacy)
- **Vercel Analytics & Speed Insights** — Aggregated, privacy-friendly usage and performance metrics. [Vercel Privacy Policy](https://vercel.com/legal/privacy-policy)
- **Google Cloud Run** — Hosts our image-processing server. Our service on Cloud Run is stateless: no image data is written to Google Cloud's disk or database. [Google Cloud Privacy Notice](https://cloud.google.com/terms/cloud-privacy-notice)

### 5. Cookies and Advertising

inkPEEK uses cookies and similar technologies primarily through Google AdSense:

- Google, as a third-party vendor, uses cookies to serve ads on our site.
- Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to inkPEEK and other sites on the Internet.
- For visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland, we use a Google-certified Consent Management Platform (CMP) to obtain your consent before non-essential cookies (including advertising cookies) are set. You can change your choices at any time via the consent banner.
- You may opt out of personalized advertising at any time by visiting [Google Ads Settings](https://adssettings.google.com) or [www.aboutads.info](https://www.aboutads.info/choices).
- You can also disable cookies in your browser settings; doing so may affect site functionality.

### 6. Data Sharing

We do not sell, trade, or rent your personal information to third parties. The only times your data is processed outside our direct control are:

- When handled by our infrastructure and service providers (Vercel, Google) strictly to operate the service.
- When required to comply with applicable laws, regulations, or valid legal requests.

### 7. Data Retention

- **Uploaded images:** Not retained. Released from server memory immediately after the processing request completes.
- **Processed results:** Stored only in your browser's session storage, cleared when you close the tab.
- **Analytics data:** Retained according to the policies of Vercel Analytics and Vercel Speed Insights.
- **Cookies:** Retained according to the policies of the respective providers and your own browser settings.

### 8. Your Rights

You generally have the right to:

- **Opt out** of personalized advertising at [Google Ads Settings](https://adssettings.google.com).
- **Disable cookies** through your browser settings or our cookie consent banner (where shown).
- **Request information** about how your data is processed by contacting us at qkrxogus53@gmail.com.

Because we do not store your uploaded images and do not maintain user accounts, in most cases there is no personal data on our side to access, correct, or delete.

### 9. Rights of Users in the European Economic Area, the United Kingdom, and Switzerland (GDPR / UK GDPR)

If you are located in the EEA, the UK, or Switzerland, you have the following rights under the General Data Protection Regulation and equivalent laws:

- The right to **access** the personal data we hold about you.
- The right to **rectify** inaccurate personal data.
- The right to **erasure** ("right to be forgotten").
- The right to **restrict** or **object** to processing, including objecting to processing based on legitimate interests.
- The right to **data portability**.
- The right to **withdraw consent** at any time, where processing is based on consent (for example, advertising cookies).
- The right to **lodge a complaint** with your local data protection authority.

Our legal bases for processing are: (i) your **consent** for advertising cookies and similar technologies; (ii) our **legitimate interests** in operating, securing, and improving the service (aggregated analytics, fraud prevention); and (iii) **performance of a service** you actively request (image processing).

To exercise any of these rights, contact us at qkrxogus53@gmail.com.

### 10. Rights of California Residents (CCPA / CPRA)

If you are a California resident, the California Consumer Privacy Act, as amended by the CPRA, gives you the right to:

- **Know** what categories of personal information we collect and how we use them.
- **Access** the personal information we hold about you.
- **Delete** personal information we hold about you, subject to certain exceptions.
- **Opt out** of the "sale" or "sharing" of personal information for cross-context behavioral advertising.
- **Non-discrimination** for exercising your privacy rights.

**We do not sell personal information for money.** However, the use of advertising cookies by Google AdSense may be considered "sharing" for cross-context behavioral advertising under the CPRA. You can opt out at [Google Ads Settings](https://adssettings.google.com) and via our cookie consent banner (where shown).

### 11. Rights of Users in the Republic of Korea (PIPA)

inkPEEK is operated from the Republic of Korea and complies with the Personal Information Protection Act (PIPA, 개인정보보호법). Korean users have the right to access, correct, delete, and suspend the processing of their personal information, and to lodge a complaint with the **Personal Information Protection Commission (개인정보보호위원회)** or the **Korea Internet & Security Agency Personal Information Infringement Report Center (privacy.kisa.or.kr, 국번없이 118)**.

### 12. Children's Privacy

inkPEEK is not intended for children under the age of 13 (or the equivalent minimum age in your jurisdiction, such as 14 in the Republic of Korea or 16 in some parts of the EEA). We do not knowingly collect data from anyone below that age. If you believe a child has used our service, please contact us and we will take appropriate action.

### 13. International Data Transfers

inkPEEK is operated from the Republic of Korea, and our service providers (Vercel, Google) operate globally. By using our service, you understand that your data may be processed in the Republic of Korea, the United States, the European Union, and other countries where our service providers operate. Where required, our providers rely on lawful transfer mechanisms such as Standard Contractual Clauses.

### 14. Security

We use HTTPS for all data in transit between your browser and our servers. Because uploaded images are processed in memory and discarded immediately, the attack surface for image data is minimal. No method of transmission or storage is 100% secure, however, and we cannot guarantee absolute security.

### 15. Changes to This Policy

We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page. Material changes will be announced on the site. Continued use of inkPEEK after changes means you accept the updated policy.

### 16. Contact

For any questions, concerns, or requests regarding this Privacy Policy or your data, please contact:

**inkPEEK** (Data Controller)
Email: qkrxogus53@gmail.com
Governing law: Republic of Korea

---

## 12. Terms of Service 영문 본문 초안

> 검토 대기 상태. 승인 후 [app/terms/page.tsx](../app/terms/page.tsx)로 구현.

---

**Terms of Service**
*Effective date: May 20, 2026*
*Last updated: May 20, 2026*

### 1. Acceptance of Terms & Eligibility

By accessing or using inkPEEK ("we", "us", or "our"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, you must stop using the service.

You represent that you are at least **13 years old** (or the equivalent minimum age in your jurisdiction — **14 years old in the Republic of Korea**, and **16 years old in parts of the European Economic Area**). By using inkPEEK, you confirm that you meet this requirement.

### 2. Description of Service

inkPEEK is a free web-based tool that simulates how a tattoo design would look on a body photo you provide.

- The output is a **visual simulation only** and may differ significantly from a real tattoo applied to skin.
- inkPEEK does **not** provide medical, dermatological, or professional tattoo advice. You should consult a qualified tattoo artist and, where appropriate, a medical professional before getting a real tattoo.
- We may modify, suspend, or discontinue any part of the service at any time without notice.

### 3. Use License

Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to use inkPEEK for:

- **Personal use.**
- **Commercial use**, such as tattoo artists previewing designs for clients in a studio.

The simulation results you generate using inkPEEK are yours to use freely, **subject to the rights of the underlying tattoo design's copyright holder**.

You may **not**:

- Copy, redistribute, resell, or modify the inkPEEK service itself (including our brand, logo, UI, or source code).
- Use the service to build a competing product, scrape outputs at scale, or reverse-engineer our processing pipeline.

### 4. Prohibited Content & Enforcement

You agree not to upload, submit, or process any of the following content:

- Tattoo designs you do not own or have permission to use (copyright infringement).
- Sexual, pornographic, or nude imagery.
- Hateful, harassing, or violent content.
- **Any content depicting minors in a sexual, exploitative, or otherwise harmful context.**

Uploads involving the sexual exploitation of minors will be **immediately blocked and reported** to the appropriate authorities, including the **Korea Communications Standards Commission (KCSC, 방송통신심의위원회)** and, where applicable, the **National Center for Missing & Exploited Children (NCMEC)**.

**Enforcement.** Because inkPEEK does not maintain user accounts, we enforce violations by blocking access from the offending IP address or device, and by reporting the matter to law enforcement when required by law.

### 5. Intellectual Property & No AI Training

- **Your content.** You retain all intellectual property rights in the images you upload. You grant inkPEEK only the limited, transient right to process those images for the sole purpose of returning a simulation result to you.
- **No retention.** As described in our [Privacy Policy](/privacy), uploaded images are processed entirely in memory and are not stored after the request completes.
- **No AI training.** **inkPEEK does not use your uploaded content to train, fine-tune, evaluate, or otherwise develop any AI or machine learning model.** Uploaded images are never used to improve our underlying models or any third party's models.
- **Our content.** The inkPEEK name, logo, branding, user interface, design, and source code are owned by the inkPEEK operator and protected by intellectual property laws.

### 6. Disclaimers

THE SERVICE IS PROVIDED **"AS IS"** AND **"AS AVAILABLE"**, WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW. This includes, but is not limited to:

- Warranties of merchantability, fitness for a particular purpose, or non-infringement.
- Guarantees regarding accuracy, reliability, availability, or uninterrupted operation of the service.
- Guarantees against data loss, service interruption, or service errors.

**Tattoo simulation disclaimer.** Simulation results produced by inkPEEK are **visual approximations only**. Actual tattoo outcomes depend on many factors outside our control, including skin type, body movement, the artist's technique, ink type and quality, lighting conditions, and the healing process. **inkPEEK is not liable for any dissatisfaction, financial loss, or physical harm arising from real tattoo work based on a simulated preview produced by our service.**

### 7. Limitation of Liability

**To the maximum extent permitted by applicable law**, inkPEEK's total cumulative liability arising out of or in connection with the service shall not exceed the greater of (a) the amount you have paid to use the service (which is zero, since the service is free) or (b) **USD 100**.

In no event shall inkPEEK be liable for any indirect, incidental, consequential, special, exemplary, or punitive damages, or for any loss of profits, revenue, data, business, or goodwill, even if advised of the possibility of such damages.

**Korean law exception.** Under the laws of the Republic of Korea, liability for **intentional misconduct or gross negligence** cannot be excluded or limited, and nothing in these Terms shall exclude such liability.

### 8. Indemnification

**To the extent permitted by applicable law**, you agree to indemnify and hold harmless inkPEEK and its operator from and against any third-party claims, damages, liabilities, costs, and expenses (including reasonable legal fees) arising out of or related to (i) your breach of these Terms, (ii) your misuse of the service, or (iii) your violation of any law or any third party's rights.

### 9. Third-Party Advertisements

inkPEEK displays third-party advertisements served by **Google AdSense**. inkPEEK does not endorse and is not responsible for:

- The content, accuracy, or legality of any third-party advertisement.
- Any transaction, dispute, or loss arising from your interaction with advertisers or advertised products.

Data processing related to advertising (including cookies and personalization) is described in our [Privacy Policy](/privacy).

### 10. Changes to the Service

We reserve the right to modify, suspend, or discontinue any part of inkPEEK at any time, with or without notice. We are not liable to you or any third party for any such modification, suspension, or discontinuance.

### 11. Changes to These Terms

We may revise these Terms from time to time. When we do, we will update the "Last updated" date at the top of this page, and material changes will be announced on the site. Your continued use of inkPEEK after a change takes effect constitutes your acceptance of the revised Terms.

### 12. Severability

If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, that provision shall be enforced to the maximum extent permissible, and the remaining provisions shall remain in full force and effect.

### 13. Governing Law & Contact

- **Governing law.** These Terms are governed by and construed in accordance with the laws of the **Republic of Korea**, without regard to its conflict-of-laws principles.
- **Jurisdiction.** Any dispute arising out of or related to these Terms or the service shall be brought exclusively in the **Seoul Central District Court (서울중앙지방법원)**, except where the **Framework Act on Consumers (소비자기본법)** of the Republic of Korea grants a consumer the right to bring an action in the court of the consumer's place of residence.
- **Amicable resolution.** Before filing any formal claim, we encourage you to contact us by email so we can attempt to resolve the dispute informally.
- **Contact.**

**inkPEEK**
Email: qkrxogus53@gmail.com

---

## 13. About 페이지 영문 본문 초안

> 검토 대기 상태. 승인 후 [app/about/page.tsx](../app/about/page.tsx)로 구현.
> 약 **430 단어** (목표 300~500 범위 내).

---

# About inkPEEK

**Try before you ink.**
inkPEEK is a free web tool that lets you preview how a tattoo design would look on your body — before you ever sit in the chair.

---

## The story behind inkPEEK

I built inkPEEK because I was thinking about getting a tattoo.

I had a design I liked, and I knew where on my body I wanted it, but I couldn't actually *see* it. I'd stare at the reference image, then look at my arm, then back at the reference, and try to imagine the two combined. Stencils at the studio help a little, but by then you've already booked the appointment.

I tried the usual workarounds — overlaying images in Photoshop, asking artists to mock something up — and none of it really worked. The result always looked flat, pasted on, like a sticker. Skin has curves, depth, lighting. A tattoo on a forearm doesn't sit the same way it sits on a piece of paper.

So I built the thing I wished existed: a tool that takes a photo of your body, takes a tattoo design, and shows you a preview that actually looks like it's *on* you. Not pasted on top — sitting on the skin, following the contour, matching the angle.

That's all inkPEEK does. It doesn't try to be a tattoo studio, a marketplace, or a social network. It's one tool, doing one job, for the moment right before you commit.

---

## How it works

1. **Upload a photo** of the body part where you want the tattoo.
2. **Upload the tattoo design** as a PNG or JPG.
3. **Preview the result** — inkPEEK uses depth estimation and background removal to blend the design onto your skin naturally.

That's it. No account. No payment. No "premium tier."

---

## Your privacy

Your photos are processed **entirely in memory** on our server and are **never stored** in any database or file system. The preview result lives only in your browser's session storage and disappears the moment you close the tab.

**We do not use your uploads to train AI models.** Ever.

For full details, see our [Privacy Policy](/privacy) and [Terms of Service](/terms).

---

## About the maker

inkPEEK is built and operated by a solo developer who goes by **inkPEEK**, based in the Republic of Korea. The service is offered free of charge; operating costs are covered by ads served through Google AdSense.

If you have feedback, a bug to report, or a deletion request, please reach out:

📧 **qkrxogus53@gmail.com**

---

## 14. AdSense 심사 신청 전 최종 체크리스트 (추후 사용)

- [ ] Privacy Policy 페이지 라이브
- [x] Terms of Service 페이지 라이브
- [ ] About 페이지 라이브
- [ ] Footer가 모든 페이지에 노출
- [ ] Footer 링크 정상 작동
- [ ] `https://inkpeek.vercel.app/ads.txt` 정상 접근
- [ ] AdSense 스크립트 모든 페이지 `<head>`에 주입 확인
- [ ] `<meta name="google-adsense-account">` 모든 페이지 노출 확인
- [ ] 모바일/데스크탑 양쪽에서 푸터 정상 노출
- [ ] 연락처 이메일(qkrxogus53@gmail.com) 수신 테스트
- [ ] **EEA/UK/CH 트래픽용 CMP 배너 구현** (Google Funding Choices 또는 인증 CMP) — Privacy Policy Section 5에서 약속한 동의 절차 실제 구현
- [ ] Privacy Policy 페이지 하단에 CMP "쿠키 설정 다시 열기" 링크 추가 (CMP 도입 시)
