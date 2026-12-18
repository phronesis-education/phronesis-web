import { HighlightText, SideEyebrow } from "./parts";

/** 品牌故事：頁面主標（h1）＋右側拱形卡片 */
export function BrandStory() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 md:pb-28 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SideEyebrow>Brand Story</SideEyebrow>
          <h1 className="text-4xl font-bold leading-[1.2] text-foreground sm:text-5xl md:text-6xl">
            源自墨爾本的
            <br />
            <HighlightText>教育初心</HighlightText>
          </h1>
          <div className="mt-10 max-w-xl space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              實聿國際教育創立於 2020
              年，最初在墨爾本以實體課程的方式授課，為剛落腳澳洲的家庭提供英語銜接教學。
            </p>
            <p>
              隨著需求擴展，我們逐步轉型為線上教學機構，讓更多學生無論身處何地都能享受高品質的學習體驗。
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-b-3xl rounded-t-[8rem] bg-card p-8 shadow-xl shadow-coffee/10 md:rounded-t-[10rem] md:p-12">
            <div className="flex h-full flex-col justify-end gap-8 pt-10 md:pt-16">
              <div className="border-l-2 border-caramel pl-6 md:pl-8">
                <p className="text-base leading-relaxed text-foreground md:text-lg">
                  雖然教學形式有所改變，我們始終堅持由具備當地教學經驗、或在特定領域具專業背景的老師親自授課。
                </p>
              </div>
              <div className="border-l-2 border-caramel pl-6 md:pl-8">
                <p className="text-base leading-relaxed text-foreground md:text-lg">
                  我們相信，真正有效的學習，來自於老師與學生之間
                  <span className="font-medium text-coffee">真實且有深度的互動與信任</span>
                  ，而非仰賴制式化的教學系統。
                </p>
              </div>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-10 select-none text-[8rem] font-bold leading-none text-coffee/5 md:-right-8 md:-top-14 md:text-[12rem]"
          >
            P.
          </span>
        </div>
      </div>
    </section>
  );
}
