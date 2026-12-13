export type PkgKey = "starter" | "build" | "full";

/**
 * Base KRW prices. Packages are "from" prices (shown with ~);
 * an extra revision has a fixed price.
 */
export const KRW: Record<PkgKey | "revision", number> = {
  starter: 30000,
  build: 99000,
  full: 250000,
  revision: 10000,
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

/** Base KRW price: "30,000원~" (ko) / "₩30,000~" */
export function krwPrice(amount: number, code: string, open: boolean): string {
  const base = code === "ko" ? `${fmtInt(amount)}원` : `₩${fmtInt(amount)}`;
  return open ? `${base}~` : base;
}

/** π price converted from the KRW base at the live rate: "367 π~" / "122 π" */
export function piPrice(amount: number, piKrw: number, open: boolean): string {
  const value = `${fmtInt(toPi(amount, piKrw))} π`;
  return open ? `${value}~` : value;
}
