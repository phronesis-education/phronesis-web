import type { Metadata } from "next";
import emuButler from "@/assets/emu-butler-3.png";
import { ConciergeMobileNav, ConciergeSideNav } from "@/components/concierge/concierge-nav";
import {
  AcademicSection,
  ButlerSection,
  CityTourSection,
  DiscountSection,
  LivingSection,
} from "@/components/concierge/concierge-sections";
import { CTABand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「澳洲在地管家｜實聿國際教育」
  title: "澳洲在地管家",
  description:
    "實聿獨家的墨爾本落地管家服務：住宿與銀行開戶、開學日全程陪同、學校聯繫代辦、親師會即時口譯、成績單解析與城市導覽，孩子在澳洲的每一天都有人照應。",
  openGraph: {
    title: "澳洲在地管家｜實聿國際教育",
    description:
      "簽證拿到只是開始。實聿在墨爾本有專屬在地團隊，從落地第一週到日常每一天，都是您孩子的本地家人。",
  },
  alternates: { canonical: "/concierge" },
};

export default function ConciergePage() {
  return (
    <>
      <PageHero
        label="實聿獨家・墨爾本在地守護"
        title="簽證拿到只是開始，"
        highlight="我們在墨爾本等您"
        description="許多代辦在出發前就結案，實聿是業界極少數擁有墨爾本在地專屬團隊的教育機構。從落地開卡、開學陪同到日常就醫，我們就是孩子在當地的本地家人。"
        image={emuButler}
        imageAlt="當管家的鴯鶓"
      />

      <ConciergeMobileNav />

      <div className="mx-auto flex max-w-7xl gap-12 px-4 py-16 md:py-20">
        <ConciergeSideNav />
        <div className="min-w-0 flex-1 space-y-24">
          <ButlerSection />
          <AcademicSection />
          <LivingSection />
          <CityTourSection />
          <DiscountSection />
        </div>
      </div>

      <CTABand
        title="不確定需要哪些服務？"
        description="加 LINE 告訴我們孩子幾年級、什麼時候抵澳，顧問會依照您的情況，直接建議最合適的服務組合與預算。"
      />
    </>
  );
}
