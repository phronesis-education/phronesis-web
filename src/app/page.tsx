import type { Metadata } from "next";
import { ArticlesPreview } from "@/components/home/articles-preview";
import { FAQPreview } from "@/components/home/faq-preview";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { StatsBand } from "@/components/home/stats-band";
import { Testimonials } from "@/components/home/testimonials";
import { WhyUs } from "@/components/home/why-us";
import { CTABand } from "@/components/shared/cta-band";
import { WaveDivider } from "@/components/shared/section";

const TITLE = "實聿國際教育｜澳洲中小學留學與線上課程";

export const metadata: Metadata = {
  // absolute：首頁不套用 layout 的標題範本
  title: { absolute: TITLE },
  description:
    "實聿國際教育（Phronesis Education）：線上英語課程與澳洲中小學插班規劃，15年以上經驗、98%申請成功率。加 LINE 免費諮詢，陪伴家長與孩子穩健啟程。",
  openGraph: {
    title: TITLE,
    description: "線上英語課程與澳洲中小學插班規劃，15年以上經驗、98%申請成功率。加 LINE 免費諮詢。",
  },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <Services />
      <WhyUs />
      <WaveDivider fill="#F6EEE0" className="bg-[#F7F2E7]" />
      <Testimonials />
      <WaveDivider fill="#F7F2E7" className="bg-[#F6EEE0]" />
      <ArticlesPreview />
      <FAQPreview />
      <WaveDivider fill="#F5EEE0" className="bg-[#F7F2E7]" />
      <CTABand />
    </>
  );
}
