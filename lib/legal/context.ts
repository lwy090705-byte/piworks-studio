import { headers } from "next/headers";
import { pickLang } from "@/lib/i18n";
import { getLegal, type LegalDict } from "./index";

export type LegalContext = {
  dict: LegalDict;
  /** Query string that keeps the language across pages. */
  qs: string;
};

export async function getLegalContext(
  sp: Record<string, string | string[] | undefined>,
): Promise<LegalContext> {
  const h = await headers();
  const langParam = typeof sp.lang === "string" ? sp.lang : "";

  const dict = getLegal(langParam || pickLang(h.get("accept-language")));

  const params = new URLSearchParams();
  params.set("lang", dict.code);

  return { dict, qs: `?${params.toString()}` };
}
