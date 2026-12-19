import type { Metadata } from "next";
import { headers } from "next/headers";
import Studio from "@/components/studio";
import { BRAND, fillBrand } from "@/lib/brand";
import { getDict, pickLang } from "@/lib/i18n";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function resolve(searchParams: Props["searchParams"]) {
  const sp = await searchParams;
  const h = await headers();
  const langParam = typeof sp.lang === "string" ? sp.lang : "";
  const dict = getDict(langParam || pickLang(h.get("accept-language")));
  return { dict };
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { dict } = await resolve(searchParams);
  const title = fillBrand(dict.meta.title);

  return {
    title,
    description: dict.meta.desc,
    applicationName: BRAND.name,
    alternates: { canonical: "/" },
    icons: { icon: "/icon-web.svg", shortcut: "/icon-web.svg", apple: "/icon-web.svg" },
    openGraph: {
      title,
      description: dict.meta.desc,
      siteName: BRAND.name,
      type: "website",
      images: [
        {
          url: "/og-appworks.jpg",
          width: 1200,
          height: 630,
          alt: "APPWORKS STUDIO — 홈페이지·웹앱 제작",
        },
      ],
    },
  };
}

export default async function Page({ searchParams }: Props) {
  const { dict } = await resolve(searchParams);

  return <Studio initialLang={dict.code} />;
}
