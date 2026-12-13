import { headers } from "next/headers";
import Studio from "@/components/studio";
import { getDict, pickLang } from "@/lib/i18n";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const h = await headers();
  const ua = h.get("user-agent") ?? "";
  const modeParam = typeof sp.mode === "string" ? sp.mode : "";
  const langParam = typeof sp.lang === "string" ? sp.lang : "";

  const piMode =
    modeParam === "pi" ? true : modeParam === "web" ? false : /pibrowser|pi\sbrowser/i.test(ua);

  const lang = getDict(langParam || pickLang(h.get("accept-language"))).code;
  const piConfigured = Boolean(process.env.PI_API_KEY?.trim());

  return (
    <Studio
      initialLang={lang}
      initialPiMode={piMode}
      initialModeParam={modeParam === "pi" || modeParam === "web" ? modeParam : ""}
      piConfigured={piConfigured}
    />
  );
}
