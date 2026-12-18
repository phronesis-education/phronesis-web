import { CTABand } from "./cta-band";
import { PageHero } from "./page-hero";
import { LearnMoreLink } from "./section";

/**
 * 原稿還沒有內容的頁面：用內頁同款 Hero 告知建置中，並提供返回上層的連結。
 * 跟 PlaceholderPage 不同，這是給訪客看的正式畫面。
 */
export function ComingSoonPage({
  title,
  backHref,
  backLabel,
}: {
  title: string;
  backHref: string;
  backLabel: string;
}) {
  return (
    <>
      <PageHero
        label="網頁建置中"
        title={title}
        description="這個頁面正在建置中，內容整理好就會上線。想先了解的話，歡迎加 LINE 直接問我們。"
      />
      <section className="bg-background py-12 text-center md:py-16">
        <LearnMoreLink href={backHref} label={backLabel} />
      </section>
      <CTABand />
    </>
  );
}
