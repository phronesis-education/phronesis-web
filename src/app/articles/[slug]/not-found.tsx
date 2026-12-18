import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** 文章網址打錯或文章已移除時顯示 */
export default function ArticleNotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-foreground">找不到這篇文章</h1>
      <p className="mt-4 text-muted-foreground">文章可能已移除，或網址有誤。</p>
      <Link
        href="/articles"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-coffee px-6 py-3 text-base font-medium text-primary-foreground transition hover:bg-coffee/90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        回到文章列表
      </Link>
    </section>
  );
}
