import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { brandOf } from "@/lib/brand";
import { getLegalContext } from "@/lib/legal/context";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { dict, piMode } = await getLegalContext(await searchParams);
  const brand = brandOf(piMode);
  return {
    title: `${dict.privacy.title} — ${brand.name}`,
    description: dict.privacy.lead.split("{brand}").join(brand.name),
    applicationName: brand.name,
    alternates: { canonical: "/privacy" },
    robots: { index: true, follow: true },
    ...(piMode
      ? {}
      : { icons: { icon: "/icon-web.svg", shortcut: "/icon-web.svg", apple: "/icon-web.svg" } }),
  };
}

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const { dict, piMode, modeParam } = await getLegalContext(sp);

  return <LegalPage kind="privacy" dict={dict} piMode={piMode} modeParam={modeParam} />;
}
