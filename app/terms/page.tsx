import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";
import { getLegalContext } from "@/lib/legal/context";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { dict } = await getLegalContext(await searchParams);
  return {
    title: `${dict.terms.title} — PIWORKS STUDIO`,
    description: dict.terms.lead,
    alternates: { canonical: "/terms" },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const { dict, piMode, modeParam } = await getLegalContext(sp);

  return <LegalPage kind="terms" dict={dict} piMode={piMode} modeParam={modeParam} />;
}
