import type { Metadata } from "next";
import { Cormorant_Garamond, Shippori_Mincho, Noto_Sans_JP, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
});

const shippori = Shippori_Mincho({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-shippori",
});

const notoSansJP = Noto_Sans_JP({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mediflow株式会社 ｜ 外国人介護・医療人材紹介",
  description:
    "EPA・特定技能・看護介護人材の採用から定着まで、医療現場出身の専門チームが完全一貫サポート。入職1年定着率90%。",
  keywords: "外国人介護士,EPA介護福祉士,特定技能介護,外国人採用,介護人材紹介,医療人材",
  openGraph: {
    title: "Mediflow株式会社 ｜ 外国人介護・医療人材紹介",
    description: "EPA・特定技能・看護介護人材の採用から定着まで、完全一貫サポート。定着率90%。",
    url: "https://mediflow.site",
    siteName: "Mediflow株式会社",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${cormorant.variable} ${shippori.variable} ${notoSansJP.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
