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
 * 1-minute quote calculator (KRW).
 * base = the smallest package, platforms are add-ons, features are optional toggles.
 */
export const QUOTE = {
  base: 30000,
  platforms: [0, 49000, 69000] as number[],
  features: [30000, 25000, 15000, 20000] as number[],
};

export const PKG_KEYS: PkgKey[] = ["starter", "build", "full"];

export function fmtInt(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

/** Base KRW price: "30,000원~" (ko) / "₩30,000~" */
export function krwPrice(amount: number, code: string, open: boolean): string {
  const base = code === "ko" ? `${fmtInt(amount)}원` : `₩${fmtInt(amount)}`;
  return open ? `${base}~` : base;
}

/** Add-on amount in won: "+49,000원" */
export function addonPrice(amount: number, code: string): string {
  if (amount <= 0) return `+${krwPrice(0, code, false)}`;
  return `+${krwPrice(amount, code, false)}`;
}
