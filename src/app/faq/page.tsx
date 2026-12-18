import type { Metadata } from "next";
import { CTABand } from "@/components/shared/cta-band";
import { FAQItem } from "@/components/shared/faq-item";
import { PageHero } from "@/components/shared/page-hero";
import { FAQ_GROUPS } from "@/lib/faq";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「常見問題｜實聿國際教育」
  title: "常見問題",
  description: "關於線上課程、中小學插班、費用與報名的常見問題整理，幫助家長快速找到答案。",
  openGraph: {
    title: "常見問題｜實聿國際教育 Phronesis Education",
    description: "線上課程、中小學插班、費用與報名的常見問題一次解答。",
  },
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        label="常見問題"
        title="家長想問的，"
        highlight="我們都整理好了"
        description="關於線上課程、中小學插班與費用報名的常見問題。找不到答案嗎？加入 LINE 直接問我們最快。"
        withCta={false}
      />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-14 px-4">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="text-xl font-bold text-foreground">{group.title}</h2>
              <div className="mt-5 space-y-4">
                {group.items.map((item) => (
                  <FAQItem key={item.q} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TODO: 原稿標題寫「看完文章還有疑問？」，放在常見問題頁可能要改 */}
      <CTABand
        title="看完文章還有疑問？"
        description="直接問問專業老師吧！加入 LINE 讓我們來為你解答。"
      />
    </>
  );
}
