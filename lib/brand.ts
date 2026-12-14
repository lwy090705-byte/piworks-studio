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

/**
 * The two deployments of the same code:
 * - pi: the Pi Browser / Pi App Studio address.
 * - web: the store-facing address that carries no Pi reference of its own.
 * Both names serve the same deployment; `web` points at the address that actually opens,
 * because legal copy prints it and `appworks-studio.vercel.app` returns 404.
 */
export const SITE_URLS: { pi: string; web: string } = {
  pi: "https://piworks-studio.vercel.app",
  web: "https://piworks-studio.vercel.app",
};

/** The Pi deployment's address, also the host written in the original legal copy. */
export const PI_SITE_HOST = "piworks-studio.vercel.app";

/** Absolute address of the studio site, used in copy and metadata. */
export const SITE_URL = SITE_URLS.pi;

/** Replace the `{brand}` placeholder and the address a translated string may carry. */
export function fillBrand(text: string, piMode: boolean): string {
  const host = SITE_URLS[piMode ? "pi" : "web"].replace(/^https?:\/\//, "");
  return text
    .split("{brand}")
    .join(brandOf(piMode).name)
    .split(PI_SITE_HOST)
    .join(host);
}
