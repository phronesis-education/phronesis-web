import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ALLOW_INDEXING, SITE_NAME, SITE_URL } from "@/lib/site-config";
import "./globals.css";

// 中文字形檔很大，不預載，改由 next/font 自動託管與分段載入
const notoSansTC = Noto_Sans_TC({
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-noto-sans-tc",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s｜實聿國際教育",
  },
  description:
    "實聿國際教育提供澳洲中小學插班、線上課程與在地學習支援，陪伴孩子與家長走好每一步。",
  authors: [{ name: "實聿國際教育" }],
  // 測試期間加 noindex，正式上線改環境變數 ALLOW_INDEXING=true
  robots: ALLOW_INDEXING ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: "澳洲中小學插班、線上課程與在地學習支援，給孩子與家長專業、溫暖的陪伴。",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" className={notoSansTC.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
