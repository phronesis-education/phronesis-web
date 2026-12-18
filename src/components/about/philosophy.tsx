import Image from "next/image";
import decorStar from "@/assets/decor/star.png";
import wombatAha from "@/assets/wombat-aha-1.png";

/** 名字由來：左側袋熊＋右側 Phronesis 單字卡 */
export function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-hero pb-2 pt-16 md:pb-4 md:pt-24">
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 lg:grid-cols-[auto_1fr] lg:gap-8">
        <div className="flex justify-center self-end lg:justify-start">
          <Image
            src={wombatAha}
            alt="恍然大悟的袋熊"
            className="h-auto w-48 select-none lg:w-66"
          />
        </div>

        <div className="relative rounded-3xl border border-coffee/35 bg-card px-6 py-9 shadow-sm sm:px-9 md:px-12 md:py-11">
          <Image
            src={decorStar}
            alt=""
            aria-hidden
            className="animate-hero-twinkle pointer-events-none absolute -right-3 top-6 h-auto w-7 select-none opacity-90 md:-right-5 md:w-9"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-caramel/20 bg-caramel/10 px-4 py-1.5 text-sm font-medium text-coffee">
                <span className="h-2 w-2 animate-pulse rounded-full bg-caramel" aria-hidden="true" />
                我們的名字由來
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-coffee/50 md:text-xs">
                Philosophy
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b-2 border-dashed border-coffee/15 pb-6">
              <h2 className="text-4xl font-bold tracking-tight text-coffee sm:text-5xl md:text-6xl">
                Phronesis
              </h2>
              <span className="text-sm text-muted-foreground md:text-base">/ˌfroʊˈniːsɪs/</span>
              <span className="rounded-full border border-caramel/60 bg-caramel/10 px-3 py-0.5 text-xs font-bold text-coffee md:text-sm">
                n. 實踐智慧
              </span>
            </div>

            <div className="mt-6 space-y-3 leading-relaxed text-foreground md:text-lg">
              <div className="flex items-start gap-3">
                <span className="mt-1 shrink-0 rounded-md bg-coffee/90 px-2.5 py-0.5 text-xs font-bold text-card">
                  定義
                </span>
                <p>「Phronesis」這個字是從古希臘哲學來的，亞里斯多德用它來形容一種特別的智慧。</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 shrink-0 rounded-md bg-coffee/90 px-2.5 py-0.5 text-xs font-bold text-card">
                  意涵
                </span>
                <p>
                  不是那種考試都一百分的聰明，而是一種
                  <span className="font-medium text-coffee">知道什麼才是真正重要的事情</span>
                  、能在關鍵時刻做出對的選擇的判斷力。
                </p>
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-cream px-5 py-4">
              <span className="mb-2 inline-block rounded-md bg-caramel px-2.5 py-0.5 text-xs font-bold text-coffee-dark">
                我們相信
              </span>
              <p className="leading-relaxed text-muted-foreground md:text-lg">
                這種智慧，不只是為了拿高分，而是能幫一個人在人生的路上走得穩、走得遠。
                <br className="hidden md:block" />
                <span className="font-medium text-coffee">
                  我們相信，教育應該要培養的，就是這樣的能力。
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
