import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleBody } from "@/components/articles/article-body";
import { CTABand } from "@/components/shared/cta-band";
import { articles, getArticle } from "@/lib/articles";

// 13 篇文章在 build 時全部產生成靜態頁
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "找不到文章", robots: { index: false } };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      images: article.cover ? [article.cover.src.src] : undefined,
    },
    alternates: { canonical: `/articles/${article.slug}` },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition hover:text-coffee"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          澳洲升學全攻略
        </Link>
        <div className="mt-6 flex items-center gap-3 text-xs">
          <span className="rounded-full bg-cream px-3 py-1 font-medium text-coffee">
            {article.category}
          </span>
          <time dateTime={article.date} className="text-muted-foreground">
            {article.date}
          </time>
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-snug text-foreground md:text-4xl">
          {article.title}
        </h1>
        {article.cover && (
          <Image
            src={article.cover.src}
            alt={article.cover.alt}
            sizes="(min-width: 768px) 736px, 100vw"
            preload
            className="mt-8 h-auto w-full rounded-2xl"
          />
        )}
        <ArticleBody blocks={article.blocks} />
      </article>

      <CTABand />
    </>
  );
}
