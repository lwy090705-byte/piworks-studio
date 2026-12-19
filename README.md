# APPWORKS STUDIO (Play Store build)

홈페이지 · 웹앱 · 플레이스토어 **앱 만들기 도우미** 랜딩 사이트의 플레이스토어 출시용 무(無)Pi 빌드다.

- 브랜치: `feat/playstore-no-pi` (Vercel 프로젝트 `appworks-studio-play` Production)
- 주소: https://appworks-studio-play.vercel.app
- GitHub: `lwy090705-byte/piworks-studio`
- 17개국어: ko · en · zh · ja · es · fr · de · pt · vi · th · id · ru · tl · tr · ar · bn · hi

## 이 빌드의 원칙

- Pi 모드·SDK·로그인·출석·결제·Pi 전용 API 와 에셋을 모두 제거했다. `?mode=pi` 나 Pi Browser UA 로 열어도 항상 같은 APPWORKS STUDIO 화면 하나만 나온다.
- 가격은 원화(KRW)만 표시한다.
- 포트폴리오: `운명과 타로`는 무Pi 앱 주소(`https://destiny-tarot-playstore.vercel.app`)로 열리고, 나머지 3종(햄찌팡!, Global Robot Hub, 세계여행)은 외부로 나가지 않고 앱 안의 미리보기 모달(스크린샷 + 설명)로 소개한다.
- 크몽: 승인·판매 중인 1번(`922494`)·2번(`922626`)은 `https://kmong.com/gig/{id}` 로, 심사 중인 3번(`926345`)은 프로필(`https://kmong.com/@앱웍스스튜디오`)로 연다 (`lib/brand.ts` `KMONG.services[].live`).

## 주요 기능

- 1분 견적 계산기 (`components/quote.tsx`)
- 패키지 3종(입문 30,000원~ · 제작 99,000원~ · 풀패키지 250,000원~) + 추가 수정 1회 10,000원
- 24시간 문의 폼 → `POST /api/inquiries` (접수번호 `PW-YYMMDD-XXXX`, 대기 순번, 통화 상담 희망 + 희망 시간)
  - Vercel Blob 비공개 저장 + Gmail SMTP 실시간 알림(`GMAIL_APP_PASSWORD_PIWORKS`)
- 약관 `/terms` · 개인정보처리방침 `/privacy` (17개국어), `robots.txt` · `sitemap.xml`

## 환경 변수 (Vercel)

| 이름 | 필수 | 설명 |
|---|---|---|
| `GMAIL_APP_PASSWORD_PIWORKS` | 메일 알림 시 | 상담 접수 알림용 Gmail 앱 비밀번호 |
| `BLOB_READ_WRITE_TOKEN` | Blob 연결 시 자동 | 문의 영구 저장(비공개 Blob) |
| `SUPABASE_URL` | 선택 | 문의 영구 저장(대안) |
| `SUPABASE_SERVICE_KEY` | 선택 | 위와 함께 사용 |
| `INQUIRY_WEBHOOK_URL` | 선택 | 새 문의를 외부로 전달 |
| `INQUIRIES_ADMIN_TOKEN` | 선택 | `GET /api/inquiries` 조회 토큰(`x-admin-token`) |
| `INQUIRY_FILE` | 선택 | 파일 저장 경로(기본 `/tmp/appworks-inquiries.jsonl`) |
| `SITE_URL` | 선택 | sitemap 기준 주소 |

## 개발

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```
