/**
 * PiNet(`apppiworksstudio0106.pinet.com`)은 이 앱을 **자기 iframe 안**에 띄운다.
 * 그 안에서도 `window.Pi.authenticate`는 정상으로 답한다 — 그래서 **로그인·출석·신청 접수는
 * 절대 페이지를 새로 열지 않고 그 자리에서** 처리한다(`components/studio.tsx`의 `piLogin`).
 *
 * 새로고침이 필요한 곳은 **`Pi.createPayment` 하나뿐**이다(부모가 Pi Browser 호스트가 아니라
 * PiNet 셸이어서 결제 다리가 없다 → `Method unsupported in PiNet`).
 * 그래서 사용자가 `1 π 결제하고 신청하기`를 눌러 **결제 창을 여는 순간에만** 이 함수로 최상위
 * 창을 지금 주소로 넘긴다.
 *
 * 규칙:
 *  - 결제 직전(클릭 처리의 살아 있는 제스처 구간)에서 부른다.
 *  - 넘길 주소에는 항상 `mode=pi`를 넣는다. 최상위로 올라가도 Pi 모드가 유지되어
 *    로그인·결제 버튼이 그대로 있어야 한다.
 *  - 이미 최상위(일반 방문자)면 아무것도 하지 않고 `false`만 돌려준다.
 *  - **부팅/자동 로그인에서는 절대 부르지 않는다**(방문하자마자 새로고침 금지).
 *  - 한 번 넘기고도 아직 iframe이면(플랫폼이 앱을 다시 프레임에 담는 경우) 두 번째부터는
 *    넘기지 않는다 — 결제 버튼마다 새로고침이 반복되는 무한 루프를 막고, 호출한 쪽이
 *    SDK의 실제 오류 문구를 보여 준다.
 */
const ESCAPED_KEY = "piworks-escape-once";

export function escapeToTopIfFramed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.top === window) return false; // 이미 최상위 — 아무것도 하지 않는다
  } catch {
    /* 교차 오리진: 비교가 막혀도 아래에서 최상위 이동은 시도한다 */
  }
  try {
    if (window.sessionStorage.getItem(ESCAPED_KEY) === "1") return false; // 반복 새로고침 방지
  } catch {
    /* storage 차단 */
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("mode", "pi");
    window.top?.location.replace(url.toString());
    try {
      window.sessionStorage.setItem(ESCAPED_KEY, "1");
    } catch {
      /* noop */
    }
    return true;
  } catch {
    // 브라우저가 교차 오리진 최상위 이동을 막은 경우: 넘어가지 않았으니 결제 쪽이 오류를 알린다.
    return false;
  }
}

/** 지금 iframe 안에 떠 있는지(스크립트가 부른 경우용). */
export function isFramed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.top !== window;
  } catch {
    return true;
  }
}
