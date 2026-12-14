import type { LegalDict } from "./types";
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

export const LEGAL_DICTS: LegalDict[] = [ko, en, zh, ja, es, fr, de, pt, vi, th, id, ru];

export function getLegal(code: string | undefined | null): LegalDict {
  if (!code) return ko;
  const c = code.toLowerCase().split(/[-_]/)[0];
  return LEGAL_DICTS.find((d) => d.code === c) ?? ko;
}

export const CONTACT_EMAIL = "lwy090705@gmail.com";

export type { LegalDict, LegalDoc, LegalSection } from "./types";
