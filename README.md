# PIWORKS STUDIO

Pi 앱 · 웹 · 플레이스토어 **앱 만들기 도우미** 랜딩 사이트.
디자인 기준: `mockup-pi-agency/v2`의 승인 시안(v2).

- 운영: https://piworks-studio.vercel.app (Vercel · GitHub `main` 자동 배포)
- GitHub: `lwy090705-byte/piworks-studio`
- 17개국어: ko · en · zh · ja · es · fr · de · pt · vi · th · id · ru · tl · tr · ar · bn · hi

## 화면 두 가지 모드

| 모드 | 감지 | 가격 표시 |
|---|---|---|
| Pi 모드 | PiBrowser UA 또는 `?mode=pi` | **π 가격만** (원화 완전 숨김) · `플레이스토어` 표기 없이 Pi 전용/반응형 옵션 |
| 웹 모드 | 일반 브라우저 또는 `?mode=web` | 원화 + 실시간 π 병기 |

실시간 환율: `/api/pi-price` — OKX `PI-USDT` × open.er-api `USD/KRW` (5분 캐시, 실패 시 직전값/폴백).

## 주요 기능

- **크몽 주문 안내(웹 모드 전용)**: 패키지 아래 `#kmong` 밴드에서 같은 작업을 크몽에서도 주문할 수 있게 안내한다.
  - 링크: `https://kmong.com/@앱웍스스튜디오`(프로필). 서비스 페이지(`/gig/{id}`)는 크몽 승인 전까지 404라서, 승인 후 `lib/brand.ts`의 `KMONG.gigLinksLive`만 `true`로 바꾸면 카드가 각 서비스 페이지로 바로 연결된다.
  - 등록 서비스 3종: `#922494` 반응형 홈페이지·랜딩 30,000원~ · `#922626` 맞춤형 계산기·업무 자동화 웹툴 49,000원~ · `#926345` AI 챗봇·알림 봇 59,000원~
  - **Pi 모드에는 절대 노출하지 않는다**(`!piMode` 가드). 원화·외부 마켓 링크가 Pi 화면에 나오면 안 되기 때문이다.

- **Pi 로그인·포인트**: 헤더 `π 로그인` → `Pi.authenticate(["username", "payments"])` → `@아이디 · 보유 XX P`
  - **자동 로그인**: Pi 모드로 열리면 부팅할 때 SDK 준비 후 `Pi.authenticate`를 **페이지당 1회 조용히** 먼저 시도한다(실패·무응답은 토스트 없이 `π 로그인` 버튼만 남김 · 새로고침 없음)
  - `username` 스코프가 있어야 `auth.user.username`이 항상 돌아온다(없으면 빈 값 → 로그인 실패로 보임)
  - 실패하면 SDK가 준 실제 오류 문구를 `Pi 연결 오류 · …` 토스트로 보여 준다(`Pi Browser에서만`이라고 단정하지 않음)
  - 첫 로그인 웰컴 `+30P`(1회) · 매일 출석 `+10P` · 7일 연속마다 `+30P` 보너스
  - 포인트는 다음 패키지에서 **최대 30%**까지만 할인(100% 무료 불가) · 포인트로 대신 낼 수 없는 **최소 1 π 실결제** 필수
  - 저장: `GET/POST /api/points` (Vercel Blob 비공개 또는 `/tmp`, `POINTS_FILE`로 경로 지정)
- **PiNet iframe**: `apppiworksstudio0106.pinet.com`은 앱을 iframe 안에 띄운다. 그 안에서도 `Pi.authenticate`는 정상이라 **로그인·매일 출석·1 π 신청 접수는 페이지를 새로 열지 않고 그 자리에서** 끝난다(예전에는 클릭 즉시 `?mode=pi`로 새로고침되어 로그인이 안 된 것처럼 보였다). `Pi.createPayment`만 프레임에서 안 되므로(`Method unsupported in PiNet`) **`1 π 결제하고 신청하기`를 누른 순간에만** `lib/iframe-escape.ts`의 `escapeToTopIfFramed()`가 `window.top.location.replace(현재주소 + mode=pi)`로 최상위 창을 넘긴다.
- **1 π 맞춤 시안 체험**: `1 π 맞춤 시안 신청` → **의뢰 내용 접수(앱 이름·필요 기능·연락처) 먼저** 저장 → 그다음 `Pi.createPayment`로 **1 π**(메모: `PIWORKS 맞춤 시안 및 기획서 신청`) → 완료 화면 "접수 및 1 π 결제 완료"
  - 신청 시트에는 개인 메일 주소를 **화면에 표시하지 않는다** — `접수처: PIWORKS STUDIO 공식 접수 · 24시간 내 답변` 라벨만 보여 준다(실제 수신 주소는 서버 라우팅용)
- 패키지·추가 수정 등 큰 결제는 **온라인 직접 결제 없이 상담·견적 접수만** (수동 검토 후 안내)
- 포트폴리오 4종 실제 링크(카드 배지 문구는 순위가 아니라 `Pi App Studio · 인기 실운영` 같은 상시 문구 — 순위가 바뀌어도 낡지 않게)
- 패키지 3종 + 추가 수정권 1회
- 24시간 문의 폼 → `POST /api/inquiries` (접수번호 `PW-YYMMDD-XXXX`, 대기 순번, 통화 상담 희망 + 희망 시간 `callTime`)
  - 필수칸 누락 시 **어느 칸이 비었는지** 빨간 테두리·항목별 문구로 안내하고 그 칸으로 이동(로그인 상태면 이름은 `@아이디` 자동 입력)
- Pi SDK: `Pi.authenticate(["username", "payments"])` → `Pi.createPayment` → `/api/pi/approve` → `/api/pi/complete`, `Pi.init({ version: "2.0", sandbox: false })`는 페이지당 1회(`window.__piInitDone`)
- `PI_API_KEY` 미설정 시 "Pi 결제는 준비 중입니다" 안내만 표시(사이트는 정상 동작)

## 환경 변수 (Vercel)

| 이름 | 필수 | 설명 |
|---|---|---|
| `PI_API_KEY` | Pi 결제 시 | Pi Developer Portal의 서버 API 키 |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob 연결 시 자동 | 문의 영구 저장(비공개 Blob) |
| `SUPABASE_URL` | 선택 | 문의 영구 저장(대안) |
| `SUPABASE_SERVICE_KEY` | 선택 | 위와 함께 사용 |
| `INQUIRY_WEBHOOK_URL` | 선택 | 새 문의를 외부(메일·슬랙·Make 등)로 전달 |
| `INQUIRIES_ADMIN_TOKEN` | 선택 | `GET /api/inquiries` 조회 토큰(`x-admin-token`) |
| `INQUIRY_FILE` | 선택 | 파일 저장 경로(기본 `/tmp/piworks-inquiries.jsonl`) |
| `POINTS_FILE` | 선택 | 포인트 파일 저장 경로(기본 `/tmp/piworks-points.json`, Blob 없을 때만) |
| `SITE_URL` | 선택 | sitemap 기준 주소 |

`PI_API_KEY`가 없어도 사이트·문의 접수는 모두 동작합니다.

### Supabase 표 (선택)

```sql
create table if not exists piworks_inquiries (
  ticket text primary key,
  name text not null,
  contact text not null,
  "callRequested" boolean not null default false,
  pkg text not null,
  message text not null,
  lang text not null,
  mode text not null,
  "createdAt" timestamptz not null default now(),
  "createdAtKst" date not null default (now() at time zone 'Asia/Seoul')::date
);
```

저장 순서: **Vercel Blob**(연결됨) → Supabase(설정 시) → `/tmp` 파일(인스턴스 임시).
Blob에는 `inquiries/YYYY-MM-DD/PW-YYMMDD-XXXX.json`으로 비공개 저장되며, Vercel Storage 화면에서 확인하거나
`GET /api/inquiries`(`x-admin-token`)로 최근 30건을 볼 수 있다. 플랫폼 로그에는 개인정보 없이 ticket·패키지·통화 여부·저장 위치만 남는다.

## 개발

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## 검증

`/workspace/check_piworks.py` (Playwright): 360×800 · 390×844, 웹/Pi 모드 × 17개국어 68조합의 가로 넘침·콘솔 오류, Pi 모드 원화 노출 여부, 문의 폼 제출을 확인하고 `downloads/piworks-live/`에 스크린샷을 남긴다.
