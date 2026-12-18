import type { Metadata } from "next";
import { PrepHighlights, PrepMaterials } from "@/components/courses/prep-year-6";
import { ClassroomCarousel } from "@/components/shared/classroom-carousel";
import { CTABand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「Prep ~ Year 6 英語應用力提升｜實聿國際教育」
  title: "Prep ~ Year 6 英語應用力提升",
  description:
    "Phonics 與文法強化、故事書與 Excel Workbooks 閱讀寫作訓練、澳洲 NAPLAN 標準評量，由當地中小學老師一對一專業指導，全面提升聽說讀寫。",
  openGraph: {
    title: "Prep ~ Year 6 英語應用力提升｜實聿國際教育",
    description:
      "由澳洲當地中小學老師一對一指導，打好拼讀與句子架構基礎，讓孩子愛上閱讀、自然學會寫作。",
  },
  alternates: { canonical: "/courses/prep-year-6" },
};

export default function PrepYear6Page() {
  return (
    <>
      <PageHero
        label="線上課程"
        title="Prep ~ Year 6 "
        highlight="英語應用力提升"
        description="由澳洲當地中小學老師一對一專業指導，從 Phonics 拼讀基礎到閱讀寫作策略，對標 NAPLAN 評量標準，讓孩子的聽說讀寫全面進步。"
      />
      <PrepHighlights />
      <PrepMaterials />
      <ClassroomCarousel />
      <CTABand
        title="不確定孩子適合哪個程度？"
        description="讓老師幫您評估！加入 LINE 告訴我們孩子的年級與程度，為孩子規劃最合適的學習路徑。"
      />
    </>
  );
}
