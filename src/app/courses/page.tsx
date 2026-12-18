import type { Metadata } from "next";
import emuTeacher from "@/assets/emu-teacher.png";
import { CourseIntro } from "@/components/courses/course-intro";
import { MethodAndSupport } from "@/components/courses/method-and-support";
import { ClassroomCarousel } from "@/components/shared/classroom-carousel";
import { CTABand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「線上課程｜實聿國際教育」
  title: "線上課程",
  description:
    "實聿線上課程由具備澳洲當地教學經驗的老師親自授課：語言沉浸、故事導入、寫作與表達練習、批判性思維訓練，搭配個別化學習計畫與課後回饋。",
  openGraph: {
    title: "線上課程｜實聿國際教育 Phronesis Education",
    description: "讓學生自然地學、真正地懂。認識實聿老師的教學方式與完整配套服務。",
  },
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        label="線上課程"
        title="讓孩子在家，就能上"
        highlight="澳洲老師的課"
        titleNowrap
        description="由具備澳洲當地教學經驗的老師親自授課，從英語奠基到中學銜接，搭配完整的學習追蹤與家長回饋，讓每一步學習都踏實看得見。"
        image={emuTeacher}
        imageWidthClass="w-44 lg:w-[269px]"
        imageAlt="戴眼鏡教書的鴯鶓老師"
      />
      <CourseIntro />
      <MethodAndSupport />
      <ClassroomCarousel />
      <CTABand
        title="不確定孩子適合哪個程度？"
        description="讓老師幫您評估！加入 LINE 告訴我們孩子的年級與程度，為孩子規劃最合適的學習路徑。"
      />
    </>
  );
}
