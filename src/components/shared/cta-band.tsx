import Image from "next/image";
import decorStar from "@/assets/decor/star.png";
import wombatText from "@/assets/mascot/wombat-text-2.png";
import { LineButton } from "./line-button";

/** 頁尾 LINE 諮詢 CTA：袋熊坐在卡片左下角，微微超出邊框 */
export function CTABand({
  title = "不要急著做決定，\n 先跟我們聊聊孩子的狀況",
  description = "顧問會先了解孩子的狀況，評估適不適合後，再給您具體建議",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-hero px-4 pb-28 pt-6 md:pb-32">
      <div className="relative mx-auto max-w-3xl">
        <Image
          src={wombatText}
          alt="袋熊吉祥物傳訊息"
          className="pointer-events-none absolute -bottom-20 -left-11 z-20 h-auto w-[7.5rem] -rotate-2 select-none drop-shadow-md md:-bottom-16 md:-left-14 md:w-[13.5rem]"
        />

        <div className="relative rounded-[1.75rem] border-[7px] border-coffee bg-card px-6 pb-16 pt-10 text-center shadow-[9px_12px_0_0_rgba(74,53,37,0.28)] sm:px-9 md:px-12 md:py-12">
          <Image
            src={decorStar}
            alt=""
            aria-hidden
            className="animate-hero-twinkle pointer-events-none absolute -left-3 top-8 h-auto w-6 select-none opacity-90 md:-left-5 md:w-8"
          />

          <div className="relative z-10 flex flex-col items-center space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-caramel/20 bg-caramel/10 px-4 py-1.5 text-sm font-medium text-coffee">
              <span className="h-2 w-2 animate-pulse rounded-full bg-caramel" aria-hidden="true" />
              免費諮詢
            </span>
            <h2 className="text-balance text-3xl font-bold leading-tight text-coffee md:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
            <LineButton withIcon className="mt-1 whitespace-nowrap md:px-8 md:text-lg">
              加 LINE 好友聊聊
            </LineButton>
            <p className="text-sm font-medium text-muted-foreground">
              一對一專業顧問，24 小時內即時回覆
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
