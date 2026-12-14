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

/**
 * Fixed π prices shown in Pi mode (파이 생태계 특별 고정가).
 * Pi mode never converts from KRW at the live rate, so the number a visitor sees
 * on the hero, the packages and the quote never drifts while the market moves.
 */
export const PI: Record<PkgKey | "revision", number> = {
  starter: 300,
  build: 1000,
  full: 2000,
  revision: 100,
};

export const FALLBACK_PI_KRW = 75.2;

/**
 * 1-minute quote calculator (KRW).
 * base = the smallest package, platforms are add-ons, features are optional toggles.
 */
export const QUOTE = {
  base: 30000,
  platforms: [0, 49000, 69000] as number[],
  features: [30000, 25000, 15000, 20000] as number[],
};

/** The same quote in clean, fixed π steps for Pi mode (no floating decimals). */
export const QUOTE_PI = {
  base: PI.starter,
  platforms: [0, 400, 600] as number[],
  features: [300, 200, 150, 200] as number[],
};

export const PKG_KEYS: PkgKey[] = ["starter", "build", "full"];

/** The steps the calculator adds up in the active mode: KRW in web mode, fixed π in Pi mode. */
export function quoteSteps(piMode: boolean): {
  base: number;
  platforms: number[];
  features: number[];
} {
  return piMode ? QUOTE_PI : QUOTE;
}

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

/** Fixed π price: "1,500 π~" / "300 π" */
export function piPrice(piAmount: number, open: boolean): string {
  const value = `${fmtInt(piAmount)} π`;
  return open ? `${value}~` : value;
}

/** Add-on amount in the active mode: "+49,000원" (web) / "+652 π" (Pi mode, already in π) */
export function addonPrice(amount: number, code: string, piMode: boolean): string {
  if (amount <= 0) return piMode ? "+0 π" : `+${krwPrice(0, code, false)}`;
  return piMode ? `+${fmtInt(amount)} π` : `+${krwPrice(amount, code, false)}`;
}
