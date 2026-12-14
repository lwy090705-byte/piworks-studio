import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/brand";
import "./globals.css";

/**
 * Only the shared, mode-independent metadata lives here: each page sets its own title,
 * description and icon for the mode it was opened in (see app/page.tsx and the legal pages).
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "APPWORKS STUDIO",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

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
