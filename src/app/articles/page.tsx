import type { Metadata } from "next";
import Link from "next/link";
import { CTABand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  // 套用 layout 範本，輸出「澳洲教育資訊｜實聿國際教育」
  // TODO: 請確認頁面名稱，Header 選單寫「澳洲升學全攻略」，原稿頁面寫「澳洲教育資訊」
  title: "澳洲教育資訊",
  description:
    "澳洲中小學學制、選校指南、插班入門與生活安排等實用文章，幫助家長做出最安心的留學決定。",
  openGraph: {
    title: "澳洲教育資訊｜實聿國際教育",
    description: "澳洲中小學學制、選校、插班與生活安排的實用指南。",
  },
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  return (
    <>
      <PageHero
        label="澳洲教育資訊"
        title="留學前先懂澳洲，"
        highlight="決定才不會後悔"
        description="學制、選校、插班與生活安排，我們把家長最關心的問題整理成文章，陪您一步步了解澳洲教育。"
        withCta={false}
      />

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group block border-b border-border py-4 transition first:border-t md:py-5"
            >
              <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <div className="min-w-0">
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-coffee">
                    {article.category}
                  </span>
                  <h2 className="mt-1.5 text-lg font-bold leading-snug text-foreground transition group-hover:text-coffee md:mt-2 md:text-xl">
                    {article.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground md:mt-2">
                    {article.excerpt}
                  </p>
                </div>
                <time
                  dateTime={article.date}
                  className="shrink-0 text-sm text-muted-foreground md:mt-1"
                >
                  {article.date}
                </time>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTABand
        title="看完文章還有疑問嗎？"
        description="加入 LINE 直接問我們，顧問會依您孩子的狀況給予具體建議。"
      />
    </>
  );
}
