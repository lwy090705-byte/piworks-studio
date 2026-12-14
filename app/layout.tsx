import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { SITE_URL } from "@/lib/brand";
import "./globals.css";

/**
 * Only the shared, mode-independent metadata lives here: each page sets its own title,
 * description and icon for the mode it was opened in (see app/page.tsx and the legal pages).
 * The site address follows the deployment actually serving the request, so the Pi address and
 * the store-facing address each describe themselves.
 */
export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const host = h.get("host") ?? "";
  const base = /^[a-z0-9.-]+(:\d+)?$/i.test(host) ? `${h.get("x-forwarded-proto") ?? "https"}://${host}` : SITE_URL;

  return {
    metadataBase: new URL(base),
    title: "APPWORKS STUDIO",
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#07060d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
