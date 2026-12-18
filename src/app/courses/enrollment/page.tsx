import type { Metadata } from "next";
import wombatHero from "@/assets/wombat-hero.png";
import {
  EnrollmentNotes,
  EnrollmentPlans,
  EnrollmentPricing,
  EnrollmentProcess,
} from "@/components/courses/enrollment";
import { CTABand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「線上課程報名方式｜實聿國際教育」
  title: "線上課程報名方式",
  description:
    "實聿線上課程報名方式：加 LINE 預約、免費程度評估、方案報價、排課測試到正式開課，收費透明，請假可補課。",
  openGraph: {
    title: "線上課程報名方式｜實聿國際教育",
    description: "五個步驟完成線上課程報名，程度評估免費，澳洲在地師資量身規劃學習計畫。",
  },
  alternates: { canonical: "/courses/enrollment" },
};

export default function EnrollmentPage() {
  return (
    <>
      <PageHero
        label="線上課程報名方式"
        title="從程度評估到開課，"
        highlight="每一步都陪著您"
        description="程度評估完全免費，由具備澳洲當地教學經驗的老師為孩子量身規劃學習計畫，收費方式事先說明清楚。"
        image={wombatHero}
        imageWidthClass="w-44 lg:w-[260px]"
        imageAlt="揮手打招呼的袋熊"
      />
      <EnrollmentProcess />
      <EnrollmentPlans />
      <EnrollmentPricing />
      <EnrollmentNotes />
      <CTABand
        title="不確定孩子適合哪個程度？"
        description="讓老師幫您評估！加入 LINE 告訴我們孩子的年級與程度，為孩子規劃最合適的學習路徑。"
      />
    </>
  );
}
