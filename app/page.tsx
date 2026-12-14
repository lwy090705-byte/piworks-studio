import type { Metadata } from "next";
import { headers } from "next/headers";
import Studio from "@/components/studio";
import { brandOf, fillBrand } from "@/lib/brand";
import { forMode, getDict, pickLang } from "@/lib/i18n";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function resolve(searchParams: Props["searchParams"]) {
  const sp = await searchParams;
  const h = await headers();
  const ua = h.get("user-agent") ?? "";
  const modeParam = typeof sp.mode === "string" ? sp.mode : "";
  const langParam = typeof sp.lang === "string" ? sp.lang : "";

  const piMode =
    modeParam === "pi" ? true : modeParam === "web" ? false : /pibrowser|pi\sbrowser/i.test(ua);

  const dict = forMode(getDict(langParam || pickLang(h.get("accept-language"))), piMode);
  return { piMode, modeParam, dict };
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { piMode, dict } = await resolve(searchParams);
  const brand = brandOf(piMode);
  const title = fillBrand(dict.meta.title, piMode);

  return {
    title,
    description: dict.meta.desc,
    applicationName: brand.name,
    alternates: { canonical: "/" },
    ...(piMode
      ? {}
      : { icons: { icon: "/icon-web.svg", shortcut: "/icon-web.svg", apple: "/icon-web.svg" } }),
    openGraph: {
      title,
      description: dict.meta.desc,
      siteName: brand.name,
      type: "website",
      images: [piMode ? "/shots/tarot_full.png" : "/shots/tarot_web.png"],
    },
  };
}

export default async function Page({ searchParams }: Props) {
  const { piMode, modeParam, dict } = await resolve(searchParams);
  const piConfigured = Boolean(process.env.PI_API_KEY?.trim());

  return (
    <Studio
      initialLang={dict.code}
      initialPiMode={piMode}
      initialModeParam={modeParam === "pi" || modeParam === "web" ? modeParam : ""}
      piConfigured={piConfigured}
    />
  );
}
