import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://piworks-studio.vercel.app"),
  title: "PIWORKS STUDIO — Pi 앱·플레이스토어 앱 만들기 도우미",
  description:
    "Pi 로그인·결제 붙이기부터 Pi 앱 등록, 구글 플레이스토어 출시까지. 아이디어만 주시면 함께 만들어 드립니다. 12개국어 지원 · 24시간 온라인 접수.",
  applicationName: "PIWORKS STUDIO",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PIWORKS STUDIO — Pi 앱·플레이스토어 앱 만들기 도우미",
    description:
      "Pi 앱 4종을 직접 운영하는 스튜디오. Pi 로그인·결제, Pi 앱 등록, 플레이스토어 출시까지 함께합니다.",
    type: "website",
    images: ["/shots/tarot_full.png"],
  },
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
