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

/**
 * The Kmong listings — web mode only. Kmong is a Korean marketplace that settles in won, so
 * nothing here may appear on the Pi face (`isPiMode` guards every use).
 *
 * The profile address answers today. A service page (`/gig/{id}`) answers only after Kmong
 * approves that listing, so every card points at the profile until `gigLinksLive` is turned on;
 * then one flag makes each service open its own page.
 */
export const KMONG = {
  /** One word to hide the whole band again, if the listings should wait for approval. */
  show: true,
  profile: "https://kmong.com/@앱웍스스튜디오",
  gigLinksLive: false,
  /** In the same order as `web.market.items` in every language pack. */
  services: [
    { id: "922494", price: 30000 },
    { id: "922626", price: 49000 },
    { id: "926345", price: 59000 },
  ],
};

/** Where service `i` opens: its own Kmong page once approved, the profile until then. */
export function kmongHref(i: number): string {
  const service = KMONG.services[i];
  return KMONG.gigLinksLive && service ? `https://kmong.com/gig/${service.id}` : KMONG.profile;
}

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
