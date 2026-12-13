# PIWORKS STUDIO

Pi 앱 · 웹 · 플레이스토어 **앱 만들기 도우미** 랜딩 사이트.
디자인 기준: `mockup-pi-agency/v2`의 승인 시안(v2).

- 운영: https://piworks-studio.vercel.app (Vercel · GitHub `main` 자동 배포)
- GitHub: `lwy090705-byte/piworks-studio`
- 12개국어: ko · en · zh · ja · es · fr · de · pt · vi · th · id · ru

## 화면 두 가지 모드

| 모드 | 감지 | 가격 표시 |
|---|---|---|
| Pi 모드 | PiBrowser UA 또는 `?mode=pi` | **π 가격만** (원화 완전 숨김) |
| 웹 모드 | 일반 브라우저 또는 `?mode=web` | 원화 + 실시간 π 병기 |

실시간 환율: `/api/pi-price` — OKX `PI-USDT` × open.er-api `USD/KRW` (5분 캐시, 실패 시 직전값/폴백).

## 주요 기능

- 포트폴리오 4종 실제 링크(『운명과 타로』에만 작은 `Pi App Studio 8위` 배지)
- 패키지 3종 + 추가 수정권 1회
- 24시간 문의 폼 → `POST /api/inquiries` (접수번호 `PW-YYMMDD-XXXX`, 대기 순번, 통화 상담 희망)
- Pi SDK: `Pi.authenticate` → `Pi.createPayment` → `/api/pi/approve` → `/api/pi/complete`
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

`/workspace/check_piworks.py` (Playwright): 360×800 · 390×844, 웹/Pi 모드 × 12개국어 48조합의 가로 넘침·콘솔 오류, Pi 모드 원화 노출 여부, 문의 폼 제출을 확인하고 `downloads/piworks-live/`에 스크린샷을 남긴다.
