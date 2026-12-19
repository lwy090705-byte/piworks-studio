/**
 * APPWORKS STUDIO — the store-facing app studio brand.
 * This build carries no Pi reference of any kind.
 */
export type Brand = {
  name: string;
  /** The single glyph used as the logo mark and the hero watermark. */
  mark: string;
};

export const BRAND: Brand = { name: "APPWORKS STUDIO", mark: "A" };

/** The site address that actually opens (Vercel production domain). */
export const SITE_URL = "https://appworks-studio-play.vercel.app";

/** Host written in legal copy and metadata. */
export const SITE_HOST = "appworks-studio-play.vercel.app";

/**
 * The Kmong listings — Korean marketplace that settles in won.
 *
 * Approved listings open their own service page (`/gig/{id}`); a listing still under
 * review opens the studio profile instead.
 */
export const KMONG = {
  /** One word to hide the whole band again, if the listings should wait. */
  show: true,
  profile: "https://kmong.com/@앱웍스스튜디오",
  /** In the same order as `market.items` in every language pack. */
  services: [
    { id: "922494", price: 30000, live: true },
    { id: "922626", price: 49000, live: true },
    { id: "926345", price: 59000, live: false },
  ],
};

/** Where service `i` opens: its own Kmong page once approved, the profile until then. */
export function kmongHref(i: number): string {
  const service = KMONG.services[i];
  return service && service.live ? `https://kmong.com/gig/${service.id}` : KMONG.profile;
}

/** Replace the `{brand}` placeholder in a translated string. */
export function fillBrand(text: string): string {
  return text.split("{brand}").join(BRAND.name);
}
