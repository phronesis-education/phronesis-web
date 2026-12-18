import type { Metadata } from "next";
import koalaSchool from "@/assets/koala-school.png";
import { Cities } from "@/components/placement/cities";
import { PlacementSteps } from "@/components/placement/placement-steps";
import { WhatIsPlacement } from "@/components/placement/what-is-placement";
import { CTABand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「中小學插班｜實聿國際教育」
  title: "中小學插班",
  description:
    "澳洲中小學插班與遊學規劃：免費諮詢、選校評估、申請與簽證協助、抵澳後關懷，雪梨、墨爾本、阿德萊德、布里斯本四大城市據點。",
  openGraph: {
    title: "中小學插班｜實聿國際教育 Phronesis Education",
    description: "讓孩子實際進入澳洲當地學校上課，從選校到抵澳全程有專人陪伴。",
  },
  alternates: { canonical: "/placement" },
};

export default function PlacementPage() {
  return (
    <>
      <PageHero
        label="中小學插班"
        title="走進澳洲教室，"
        highlight="上一堂真正的當地課"
        titleNowrap
        // TODO: 確認「98% 申請成功率」有依據（同首頁數據）
        description="98% 申請成功率。從免費諮詢、選校評估、申請簽證到抵澳關懷，全程有專人陪伴家長與孩子。"
        image={koalaSchool}
        imageWidthClass="w-44 lg:w-[350px]"
        imageAlt="在教室上課的無尾熊"
      />
      <WhatIsPlacement />
      <PlacementSteps />
      <Cities />
      <CTABand
        title="插班流程比想像中簡單"
        description="讓我們幫您一次搞定！加入 LINE 聊聊孩子的年級與時間規劃，顧問將為您評估最合適的學校與城市。"
      />
    </>
  );
}
