import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import heroIllustration from "@/assets/hero-station-final-cutout.png";
import decorPlane from "@/assets/decor/paper-plane.png";
import { LineButton } from "@/components/shared/line-button";
import { DECOR } from "@/components/shared/section";

const HIGHLIGHTS = ["澳洲師資一對一銜接", "入學與簽證協助", "24小時澳洲在地協助"];

function HeroIllustration() {
  return (
    <div className="relative w-full">
      <Image
        src={heroIllustration}
        alt="袋熊與鴯鶓在福林德街車站前打招呼的插畫"
        priority
        sizes="50vw"
        className="h-auto max-h-[56vh] w-full object-contain"
      />
      <div
        className="animate-speech-left absolute left-[8%] top-[38%] rounded-2xl border border-coffee/35 bg-card px-3 py-2 text-xs font-semibold text-coffee shadow-sm sm:px-4 sm:py-2.5 sm:text-sm"
        aria-label="袋熊說：一起去上學吧"
      >
        一起去上學吧！
        <span
          className="absolute -bottom-1.5 right-5 h-3 w-3 rotate-45 border-b border-r border-coffee/35 bg-card"
          aria-hidden="true"
        />
      </div>
      <div
        className="animate-speech-right absolute right-[3%] top-[30%] rounded-2xl border border-coffee/35 bg-card px-3 py-2 text-xs font-semibold text-coffee shadow-sm sm:px-4 sm:py-2.5 sm:text-sm"
        aria-label="鴯鶓說：澳洲見"
      >
        澳洲見！
        <span
          className="absolute -bottom-1.5 left-5 h-3 w-3 rotate-45 border-b border-r border-coffee/35 bg-card"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function Hero() {
  // 手機以簡潔清楚為主：不放插畫和紙飛機，也不撐滿整個畫面高
  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-hero md:min-h-[calc(100dvh-77px)]">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-24 pt-10 md:pb-32 md:pt-16">
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-4">
          <div>
            {/* 外框貼齊標籤寬度，紙飛機才能固定在標籤右側 */}
            <div className="relative mb-6 inline-block md:mb-8">
              {/* 紙飛機飛在標籤右上方，左欄夠寬（lg 以上）才顯示 */}
              <Image
                src={decorPlane}
                alt=""
                aria-hidden="true"
                className={`${DECOR} -top-10 left-full ml-3 hidden w-[140px] -rotate-6 opacity-90 lg:block xl:w-[170px]`}
              />
              <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-caramel/50 bg-card px-5 py-2 shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-caramel" />
                <span className="text-sm font-bold tracking-wide text-coffee md:text-base">
                  澳洲中小學插班 × 銜接課程
                </span>
              </span>
            </div>
            <h1 className="text-4xl font-bold leading-[1.2] text-foreground sm:text-5xl md:text-6xl">
              孩子的未來，
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-coffee">值得最專業的規劃</span>
                <span className="absolute bottom-1 left-0 -z-0 h-4 w-full bg-caramel/25 md:bottom-2" />
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-lg">
              由澳洲本地註冊教師創辦，孩子在家就能上到澳洲老師的線上銜接課程，從申請到入學無縫銜接，讓孩子第一天踏進校園就自信滿滿
            </p>
            <div className="mt-5 flex flex-wrap gap-4 md:mt-8">
              <LineButton />
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border-2 border-coffee px-6 py-3 text-base font-medium text-coffee transition hover:bg-coffee/5"
              >
                認識實聿
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground md:mt-8 md:gap-6 md:text-sm">
              {HIGHLIGHTS.map((text) => (
                <div key={text} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-coffee" />
                  {text}
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <HeroIllustration />
          </div>
        </div>
      </div>

      {/* 波浪過渡：Hero 底色漸入下一區塊 */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 block h-20 w-full md:h-32"
      >
        <path
          d="M0,44 C120,74 260,18 420,34 C580,50 700,78 860,66 C1020,54 1160,14 1300,28 C1360,34 1410,46 1440,54 L1440,90 L0,90 Z"
          fill="#F8F5EE"
        />
        <path
          d="M0,60 C160,30 320,70 500,58 C680,46 840,18 1020,34 C1200,50 1340,66 1440,58 L1440,90 L0,90 Z"
          fill="#F8F5EE"
          opacity="0.5"
        />
      </svg>
    </section>
  );
}
