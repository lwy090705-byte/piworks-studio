import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { BRAND } from "@/lib/brand";
import { getLegalContext } from "@/lib/legal/context";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { dict } = await getLegalContext(await searchParams);
  return {
    title: `${dict.privacy.title} — ${BRAND.name}`,
    description: dict.privacy.lead.split("{brand}").join(BRAND.name),
    applicationName: BRAND.name,
    alternates: { canonical: "/privacy" },
    robots: { index: true, follow: true },
    icons: { icon: "/icon-web.svg", shortcut: "/icon-web.svg", apple: "/icon-web.svg" },
  };
}

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const { dict } = await getLegalContext(sp);

  return <LegalPage kind="privacy" dict={dict} />;
}
