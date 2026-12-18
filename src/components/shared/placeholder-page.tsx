import { CTABand } from "./cta-band";

/**
 * 暫時頁面：骨架階段先佔住路由，讓選單連結不會 404。
 * 逐頁搬移時直接把整個 page.tsx 換掉即可。
 */
export function PlaceholderPage({ title, source }: { title: string; source: string }) {
  return (
    <>
      <section className="bg-hero px-4 py-20 text-center">
        <span className="inline-block rounded-full bg-cream px-4 py-1.5 text-sm font-medium text-coffee">
          建置中
        </span>
        <h1 className="mt-6 text-4xl font-bold text-foreground md:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          待從 Lovable 轉換：<code className="rounded bg-card px-1.5 py-0.5">{source}</code>
        </p>
      </section>
      <CTABand />
    </>
  );
}
