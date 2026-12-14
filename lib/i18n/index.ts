import type { Dict } from "./types";
import ko from "./ko";
import en from "./en";
import zh from "./zh";
import ja from "./ja";
import es from "./es";
import fr from "./fr";
import de from "./de";
import pt from "./pt";
import vi from "./vi";
import th from "./th";
import id from "./id";
import ru from "./ru";
import tl from "./tl";
import tr from "./tr";
import ar from "./ar";
import bn from "./bn";
import hi from "./hi";

export const DICTS: Dict[] = [ko, en, zh, ja, es, fr, de, pt, vi, th, id, ru, tl, tr, ar, bn, hi];

export const LANGS = DICTS.map((d) => ({ code: d.code, label: d.label }));

export function getDict(code: string | undefined | null): Dict {
  if (!code) return ko;
  const c = code.toLowerCase().split(/[-_]/)[0];
  return DICTS.find((d) => d.code === c) ?? ko;
}

/**
 * The dictionary as one mode reads it. Pi mode keeps the Pi copy; web mode swaps in the
 * Pi-free overlay so the store-facing site never shows a Pi word or a π price.
 */
export function forMode(d: Dict, piMode: boolean): Dict {
  if (piMode) return d;
  const w = d.web;
  return {
    ...d,
    meta: w.meta,
    nav: { ...d.nav, sub: w.nav.sub },
    quote: { ...d.quote, platforms: w.quote.platforms, features: w.quote.features },
    hero: { ...d.hero, eyebrow: w.hero.eyebrow, l2: w.hero.l2, sub: w.hero.sub, helper: w.hero.helper },
    pf: { ...d.pf, badge: w.pf.badge, items: w.pf.items },
    pkg: { ...d.pkg, descs: w.pkg.descs },
    policy: { ...d.policy, items: w.policy.items },
    process: { ...d.process, steps: w.process.steps },
    faq: { ...d.faq, items: w.faq.items },
    footer: { ...d.footer, tagline: w.footer.tagline, disclaimer: w.footer.disclaimer },
  };
}

const PREF: string[] = [
  "ko",
  "en",
  "zh",
  "ja",
  "es",
  "fr",
  "de",
  "pt",
  "vi",
  "th",
  "id",
  "ru",
  "tl",
  "tr",
  "ar",
  "bn",
  "hi",
];

export function pickLang(acceptLanguage: string | null | undefined): string {
  if (!acceptLanguage) return "ko";
  const wanted = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .map((x) => x.tag.split("-")[0]);
  for (const tag of wanted) {
    if (PREF.includes(tag)) return tag;
  }
  return "en";
}
