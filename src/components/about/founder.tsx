import Image from "next/image";
import founderEmu from "@/assets/founder-emu.png";
import { HighlightText, SideEyebrow } from "./parts";

/** 認識創辦人：文字在左、插畫在右（手機版插畫在上） */
export function Founder() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 md:pb-28 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-md">
            <div className="relative overflow-hidden rounded-[2rem] border-[3px] border-coffee/70 bg-[#FFFDF7] p-3 shadow-[8px_10px_0_0_rgba(199,173,151,0.35)] md:rounded-[2.5rem]">
              <Image
                src={founderEmu}
                alt="實聿國際教育創辦人鴯鶓示意插畫"
                sizes="(min-width: 768px) 448px, 100vw"
                className="h-auto w-full rounded-[1.6rem] md:rounded-[2rem]"
              />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-8 -left-8 -z-0 h-36 w-36 rounded-full bg-peach/50"
            />
          </div>
        </div>

        <div className="order-2 lg:order-1">
          <SideEyebrow>Founder</SideEyebrow>
          <h2 className="text-3xl font-bold leading-[1.25] text-foreground sm:text-4xl md:text-5xl">
            認識創辦人
            <br />
            <HighlightText>Jazelle</HighlightText>
          </h2>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-1.5 text-sm font-bold text-coffee-dark">
            創辦人暨教學總監・澳洲當地註冊教師
          </p>
          <div className="mt-8 max-w-xl space-y-5 leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Jazelle 是澳洲當地註冊教師，長年在墨爾本的教室裡陪伴來自不同文化背景的孩子，非常了解孩子在澳洲學習路上會遇到的挑戰與機會。
            </p>
            <p>
              2020 年創立實聿國際教育，從墨爾本的實體課程起步，一路陪伴無數家庭走過插班、升學與適應的每個階段，希望把澳洲教室裡最真實的學習經驗，帶給更多家庭。
            </p>
          </div>
          <div className="mt-8 border-l-2 border-caramel pl-6">
            <p className="text-base leading-relaxed text-foreground md:text-lg">
              「教學不是把知識塞進孩子的腦袋，而是
              <span className="font-medium text-coffee">
                陪每個孩子找到自己的步調，學得踏實、走得長遠
              </span>
              。」
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
