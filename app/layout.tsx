import type { Metadata, Viewport } from "next";
import { Analytics, GtmNoScript } from "@/components/Analytics";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const TITLE = "おばあちゃんの爪、大丈夫？｜10問でわかる爪の深刻度チェック";
const DESCRIPTION =
  "高齢者の爪トラブルは、放置すると歩行困難や転倒のリスクに。10問でわかる無料の爪深刻度チェックです。ログイン不要・約1分。介護美容の専門家監修。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "おばあちゃんの爪チェック",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/ogp.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/ogp.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff6f9",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
        <Analytics />
      </head>
      <body className="min-h-dvh font-sans">
        <GtmNoScript />
        {children}
      </body>
    </html>
  );
}
