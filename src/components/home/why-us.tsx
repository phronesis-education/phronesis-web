import Image from "next/image";
import { BookOpen, Check, GraduationCap, LifeBuoy, SlidersHorizontal, X } from "lucide-react";
import decorCloudNew from "@/assets/decor/cloud-new.png";
import decorStarNew from "@/assets/decor/star-new.png";
import { DECOR, Eyebrow, LearnMoreLink, SectionTitle } from "@/components/shared/section";

const ROWS = [
  {
    icon: SlidersHorizontal,
    label: "客製化學習",
    common: "標準化課程、缺乏個人化調整，班上多為單一語言背景，開口說外語的機會有限。",
    phronesis: "高度客製化，量身訂製學習方案，並確保班級中的學生來自不同語言背景，沉浸式練習外語。",
  },
  {
    icon: LifeBuoy,
    label: "24 小時即時支援",
    common: "臨時突發狀況處理較慢，遇到問題無法即時解決，家長遠端乾著急。",
    phronesis: "保母式貼心照顧，24 小時即時支援，讓孩子與家長都能安心享受這段異國旅程。",
  },
  {
    icon: GraduationCap,
    label: "專業認證師資",
    common: "師資背景不一、缺乏在地教育專業，較難提供長遠的發展建議。",
    phronesis: "專業認證師資，深諳澳洲教育體系，能協助孩子規劃長遠的學習發展。",
  },
  {
    icon: BookOpen,
    label: "線上銜接教育",
    common: "缺乏銜接課程，孩子需要較長時間適應，影響學習效率與交流信心。",
    phronesis: "提供線上銜接教育，無縫適應澳洲學習環境，讓孩子順利交流、快速融入當地課程。",
  },
];

/** 皇冠小圖示：咖啡棕細線稿＋蜜桃色圓點 */
function CrownIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.4 9.6c-.1-.5.5-.9.9-.5l2.8 2.5 3.2-4.8c.3-.5 1.1-.5 1.4 0l3.2 4.8 2.8-2.5c.4-.4 1-.01.9.5l-1.2 6.9c-.1.5-.5.8-1 .8H6.6c-.5 0-.9-.3-1-.8l-1.2-6.9Z"
        stroke="#8F5B30"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFF9EC"
      />
      <circle cx="4.2" cy="6.9" r="1.2" stroke="#8F5B30" strokeWidth="1.5" fill="#F6C8A8" />
      <circle cx="12" cy="4.6" r="1.3" stroke="#8F5B30" strokeWidth="1.5" fill="#F6C8A8" />
      <circle cx="19.8" cy="6.9" r="1.2" stroke="#8F5B30" strokeWidth="1.5" fill="#F6C8A8" />
      <path d="M7 19.6h10" stroke="#8F5B30" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="13.8" r="1.4" stroke="#8F5B30" strokeWidth="1.5" fill="#F6C8A8" />
    </svg>
  );
}

export function WhyUs() {
  return (
    <section className="relative isolate bg-[#F7F2E7] py-12 md:py-16">
      <div className="relative mx-auto max-w-6xl px-4">
        {/* 雲朵固定在內容區右上角，標題置中，右上角是空的 */}
        <Image
          src={decorCloudNew}
          alt=""
          aria-hidden="true"
          className={`${DECOR} -top-10 right-4 hidden w-[154px] lg:block`}
        />
        <div className="text-center">
          <Eyebrow>Why Us</Eyebrow>
          <SectionTitle
            decor={
              <Image
                src={decorStarNew}
                alt=""
                aria-hidden="true"
                className={`${DECOR} right-full top-1/2 mr-2 hidden w-[120px] -translate-y-1/2 lg:block`}
              />
            }
          >
            為什麼選擇實聿？
          </SectionTitle>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            代辦那麼多，只有實聿是管你管到底的
          </p>
        </div>

        {/* 欄位標題（桌機） */}
        <div className="mt-10 hidden gap-6 md:mt-14 md:grid md:grid-cols-2">
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm font-medium tracking-wider text-muted-foreground">一般遊學團</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CrownIcon className="h-5 w-5" />
            <span className="text-sm font-bold tracking-wider text-coffee">實聿的澳洲教育體驗</span>
          </div>
        </div>

        <div className="mt-4 space-y-4 md:space-y-6">
          {ROWS.map((row) => (
            <div key={row.label} className="grid gap-3 md:grid-cols-2 md:items-stretch md:gap-6">
              <div className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/60 p-5">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground/60" />
                <div>
                  <span className="mb-1 block text-xs font-semibold tracking-wider text-muted-foreground/70 md:hidden">
                    一般遊學團
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{row.common}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-[#2F6F4E]/40 bg-[#2F6F4E]/5 p-5 shadow-sm md:p-6">
                <div className="mt-0.5 inline-flex shrink-0 rounded-full bg-[#2F6F4E]/10 p-1.5">
                  <Check className="h-4 w-4 text-[#2F6F4E]" />
                </div>
                <div>
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-bold tracking-wider text-coffee md:hidden">
                    <CrownIcon className="h-3.5 w-3.5" />
                    實聿的澳洲教育體驗
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-foreground">{row.phronesis}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <LearnMoreLink href="/about" />
        </div>
      </div>
    </section>
  );
}
