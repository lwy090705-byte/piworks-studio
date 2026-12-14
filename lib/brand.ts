/**
 * Two faces of the same studio:
 * - piMode (Pi Browser / ?mode=pi): the Pi ecosystem brand.
 * - web mode (default site, Play Store build): a clean app-studio brand with no Pi reference at all.
 */
export type Brand = {
  name: string;
  /** The single glyph used as the logo mark and the hero watermark. */
  mark: string;
};

export const BRAND: { pi: Brand; web: Brand } = {
  pi: { name: "PIWORKS STUDIO", mark: "π" },
  web: { name: "APPWORKS STUDIO", mark: "A" },
};

export function brandOf(piMode: boolean): Brand {
  return piMode ? BRAND.pi : BRAND.web;
}

/** Replace the `{brand}` placeholder a translated string may carry. */
export function fillBrand(text: string, piMode: boolean): string {
  return text.split("{brand}").join(brandOf(piMode).name);
}

/** Absolute address of the studio site, used in copy and metadata. */
export const SITE_URL = "https://piworks-studio.vercel.app";
