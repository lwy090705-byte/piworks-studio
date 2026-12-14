/**
 * Which face of the studio a request sees.
 *
 * The Pi deployment answers as **PIWORKS STUDIO** on every request: `?mode=pi`, any Pi Browser
 * user agent, and — importantly — the deployment's own addresses (`piworks-studio-mainnet.vercel.app`,
 * `apppiworksstudio0106.pinet.com`). KakaoTalk and other share scrapers send no Pi user agent and no
 * query string, so the host is what tells them apart: a mainnet/PiNet host must never fall back to
 * the store-facing APPWORKS STUDIO face.
 *
 * `?mode=web` stays an explicit override, so a link that asks for the web face still gets it.
 */
const PI_BROWSER_UA = /pibrowser|pi\sbrowser/i;

/** Hosts that belong to the Pi (mainnet) deployment. */
export function isPiHost(host: string): boolean {
  const h = host.trim().toLowerCase();
  if (!h) return false;
  return h.includes("mainnet") || h.includes("pinet");
}

export function resolvePiMode(input: {
  /** The explicit ?mode= value: "pi", "web" or "". */
  modeParam?: string;
  /** The request's User-Agent header. */
  ua?: string;
  /** The host the request was served for (the host header). */
  host?: string;
}): boolean {
  const { modeParam = "", ua = "", host = "" } = input;
  if (modeParam === "pi") return true;
  if (modeParam === "web") return false;
  if (isPiHost(host)) return true;
  return PI_BROWSER_UA.test(ua);
}
