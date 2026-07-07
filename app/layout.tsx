import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "爪の健康セルフチェック | Nail Check",
  description:
    "5つの質問に答えるだけで、あなたの爪の健康状態とぴったりのケア方法がわかる無料セルフ診断です。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
