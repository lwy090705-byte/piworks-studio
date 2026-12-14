import type { Metadata } from "next";
import { headers } from "next/headers";
import Studio from "@/components/studio";
import { brandOf, fillBrand } from "@/lib/brand";
import { forMode, getDict, pickLang } from "@/lib/i18n";
import { resolvePiMode } from "@/lib/pi-mode";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function resolve(searchParams: Props["searchParams"]) {
  const sp = await searchParams;
  const h = await headers();
  const modeParam = typeof sp.mode === "string" ? sp.mode : "";
  const langParam = typeof sp.lang === "string" ? sp.lang : "";

  // The host decides for share scrapers (KakaoTalk, Slack, …) that send no Pi user agent:
  // every mainnet/PiNet address always speaks as PIWORKS STUDIO unless ?mode=web says otherwise.
  const piMode = resolvePiMode({
    modeParam,
    ua: h.get("user-agent") ?? "",
    host: h.get("x-forwarded-host") ?? h.get("host") ?? "",
  });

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
      images: [
        {
          url: piMode ? "/og-piworks.jpg" : "/og-appworks.jpg",
          width: 1200,
          height: 630,
          alt: piMode ? "PIWORKS STUDIO — π 앱·웹앱 제작" : "APPWORKS STUDIO — 홈페이지·웹앱 제작",
        },
      ],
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
