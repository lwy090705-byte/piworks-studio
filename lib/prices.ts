export type PkgKey = "starter" | "build" | "full";

export const KRW: Record<PkgKey | "revision", [number, number]> = {
  starter: [50000, 90000],
  build: [190000, 390000],
  full: [490000, 690000],
  revision: [20000, 20000],
};

export const FALLBACK_PI_KRW = 75.2;

export const PKG_KEYS: PkgKey[] = ["starter", "build", "full"];

export function toPi(krw: number, piKrw: number): number {
  const rate = piKrw > 0 ? piKrw : FALLBACK_PI_KRW;
  return Math.max(1, Math.round(krw / rate));
}

export function fmtInt(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

/** KRW range for regular web: "50,000~90,000원" (ko) / "₩50,000–90,000" */
export function krwRange(range: [number, number], code: string): string {
  const [a, b] = range;
  if (code === "ko") {
    return a === b ? `${fmtInt(a)}원` : `${fmtInt(a)}~${fmtInt(b)}원`;
  }
  return a === b ? `₩${fmtInt(a)}` : `₩${fmtInt(a)}–${fmtInt(b)}`;
}

/** π range: "667~1,200 π" */
export function piRange(range: [number, number], piKrw: number): string {
  const a = toPi(range[0], piKrw);
  const b = toPi(range[1], piKrw);
  return a === b ? `${fmtInt(a)} π` : `${fmtInt(a)}~${fmtInt(b)} π`;
}
