/**
 * PiNet(`apppiworksstudio0106.pinet.com`)은 이 앱을 **자기 iframe 안**에 띄운다.
 * 그 안에서는 `window.Pi.authenticate` / `Pi.createPayment`가 부모 창과 다리를
 * 잇지 못해 실패한다(부모가 Pi Browser 호스트가 아니라 PiNet 셸이기 때문).
 *
 * 그래서 사용자가 Pi 버튼(π 로그인 · 매일 출석 · 1 π 맞춤 시안 신청)을 누른
 * **그 제스처의 동기 구간에서** 최상위 창을 지금 주소로 넘긴다. 최상위로
 * 올라가면 부모가 Pi Browser 호스트가 되어 로그인·결제가 정상 동작한다.
 *
 * 규칙:
 *  - 반드시 **await 없이** 클릭 처리의 동기 구간에서 부른다(교차 오리진 iframe의
 *    최상위 이동은 살아 있는 사용자 제스처에서만 허용된다).
 *  - 넘길 주소에는 항상 `mode=pi`를 넣는다. 최상위로 올라가도 Pi 모드가 유지되어
 *    로그인·결제 버튼이 그대로 있어야 한다.
 *  - 이미 최상위(일반 방문자)면 아무것도 하지 않고 `false`만 돌려준다.
 */
export function escapeToTopIfFramed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.top === window) return false; // 이미 최상위 — 아무것도 하지 않는다
    const url = new URL(window.location.href);
    url.searchParams.set("mode", "pi");
    window.top?.location.replace(url.toString());
    return true;
  } catch {
    // 교차 오리진이라 top에 접근할 수 없더라도, 최상위 이동 자체는 시도한다.
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("mode", "pi");
      window.top?.location.replace(url.toString());
    } catch {
      /* noop */
    }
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
