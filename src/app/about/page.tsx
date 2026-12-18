import type { Metadata } from "next";
import { BrandStory } from "@/components/about/brand-story";
import { Founder } from "@/components/about/founder";
import { Philosophy } from "@/components/about/philosophy";
import { CTABand } from "@/components/shared/cta-band";
import { WaveDivider } from "@/components/shared/section";

const DESCRIPTION =
  "實聿國際教育（Phronesis Education）創立於 2020 年，從墨爾本的實體英語課程起步，逐步轉型為線上教學機構。認識 Phronesis 的名字由來、我們的教學理念與配套服務。";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「關於實聿｜實聿國際教育」
  title: "關於實聿",
  description: DESCRIPTION,
  openGraph: {
    title: "關於實聿｜實聿國際教育 Phronesis Education",
    description:
      "「Phronesis」是亞里斯多德所說的一種智慧，知道什麼才是真正重要的事。認識實聿國際教育與創辦人 Jazelle 的教學理念。",
  },
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <BrandStory />
      <Philosophy />
      <WaveDivider fill="#F8F5EE" className="bg-hero" heightClass="h-14 md:h-20" />
      <Founder />
      <CTABand
        title="認同我們的理念嗎？"
        description="讓孩子也成為我們的故事！加入 LINE 與我們聊聊孩子的未來規劃。"
      />
    </>
  );
}
