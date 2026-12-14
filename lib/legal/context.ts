import { headers } from "next/headers";
import { pickLang } from "@/lib/i18n";
import { resolvePiMode } from "@/lib/pi-mode";
import { getLegal, type LegalDict } from "./index";

export type LegalContext = {
  dict: LegalDict;
  piMode: boolean;
  /** The explicit ?mode= value ("pi" | "web" | ""), kept so links do not flip modes. */
  modeParam: string;
  /** Query string that keeps language and mode across pages. */
  qs: string;
};

export async function getLegalContext(
  sp: Record<string, string | string[] | undefined>,
): Promise<LegalContext> {
  const h = await headers();
  const modeParam = typeof sp.mode === "string" ? sp.mode : "";
  const langParam = typeof sp.lang === "string" ? sp.lang : "";

  const piMode = resolvePiMode({
    modeParam,
    ua: h.get("user-agent") ?? "",
    host: h.get("x-forwarded-host") ?? h.get("host") ?? "",
  });

  const dict = getLegal(langParam || pickLang(h.get("accept-language")));

  const params = new URLSearchParams();
  params.set("lang", dict.code);
  if (modeParam) params.set("mode", modeParam);
  else if (piMode) params.set("mode", "pi");

  return { dict, piMode, modeParam, qs: `?${params.toString()}` };
}
