import Image from "next/image";
import Link from "next/link";
import decorEucalyptusNew from "@/assets/decor/eucalyptus-new.png";
import { DECOR, Eyebrow, LearnMoreLink, SectionTitle } from "@/components/shared/section";
import { articles } from "@/lib/articles";

export function ArticlesPreview() {
  const featured = articles.slice(0, 4);

  return (
    <section className="relative isolate overflow-x-clip bg-[#F7F2E7] py-12 md:py-16">
      <div className="relative mx-auto max-w-4xl px-4">
        {/* 尤加利葉固定在文章列表右外側，兩邊留白夠（xl 以上）才顯示 */}
        <Image
          src={decorEucalyptusNew}
          alt=""
          aria-hidden="true"
          className={`${DECOR} -top-10 left-full -ml-4 hidden w-[170px] rotate-12 xl:block`}
        />
        <div className="text-center">
          <Eyebrow>Articles</Eyebrow>
          <SectionTitle>澳洲升學全攻略</SectionTitle>
        </div>
        <div className="mt-8 md:mt-10">
          {featured.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group -mx-3 block rounded-xl border-b border-border px-3 py-4 transition first:border-t hover:bg-card/70 md:py-5"
            >
              <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <div className="min-w-0">
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-coffee">
                    {article.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-foreground transition group-hover:text-coffee md:mt-2 md:text-xl">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground md:mt-2">
                    {article.excerpt}
                  </p>
                </div>
                <time dateTime={article.date} className="shrink-0 text-sm text-muted-foreground md:mt-1">
                  {article.date}
                </time>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <LearnMoreLink href="/articles" />
        </div>
      </div>
    </section>
  );
}
