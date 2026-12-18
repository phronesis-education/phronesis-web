"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import decorPencil from "@/assets/decor/pencil.png";
import { DECOR, Eyebrow, SectionTitle } from "@/components/shared/section";

/**
 * TODO（上線前必查）：目前是 Lovable 產生的示意評價，
 * 必須換成真實家長的評價（並取得同意），不能用虛構內容上線。
 */
const REVIEWS = [
  {
    name: "林媽媽",
    child: "孩子就讀昆士蘭公立中學",
    text: "從選校到申請，每一步都有顧問詳細說明，讓我們非常放心。孩子現在適應得很好，成績也進步很多。",
  },
  {
    name: "陳爸爸",
    child: "孩子參加墨爾本小學插班",
    text: "本來很擔心簽證和住宿問題，結果團隊都處理得很完善。抵澳後還持續關心孩子狀況，真的很專業。",
  },
  {
    name: "王媽媽",
    child: "孩子就讀雪梨私立小學",
    text: "顧問非常耐心，幫我們比較了好幾所學校。孩子現在在澳洲交到了很多朋友，也變得更獨立自信。",
  },
  {
    name: "張爸爸",
    child: "孩子參加阿德萊德中學遊學團",
    text: "行前說明很完整，孩子出發後我們也不擔心。整趟遊學安排充實，孩子回來後對英文更有興趣了。",
  },
];

const GAP = 24;

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const cardStep = () => (scrollRef.current?.firstElementChild?.clientWidth ?? 0) + GAP;

  const scrollTo = (index: number) => {
    scrollRef.current?.scrollTo({ left: index * cardStep(), behavior: "smooth" });
    setActiveIndex(index);
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / cardStep());
    setActiveIndex(Math.max(0, Math.min(index, REVIEWS.length - 1)));
  };

  return (
    <section className="relative isolate bg-[#F6EEE0] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="w-full text-center">
          <Eyebrow>Stories</Eyebrow>
          <SectionTitle
            decor={
              <Image
                src={decorPencil}
                alt=""
                aria-hidden="true"
                className={`${DECOR} left-full top-1/2 ml-2 hidden w-[130px] -translate-y-1/2 lg:block`}
              />
            }
          >
            他們都安心把孩子交給我們
          </SectionTitle>
        </div>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-10 flex select-none snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="w-[85vw] shrink-0 snap-start rounded-2xl border border-border bg-card p-6 sm:w-[calc(50%-12px)] md:p-8"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-caramel text-caramel" />
                ))}
              </div>
              <p className="mt-5 leading-relaxed text-foreground">「{review.text}」</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-card font-semibold text-coffee">
                  {review.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{review.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{review.child}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => scrollTo(Math.max(activeIndex - 1, 0))}
            disabled={activeIndex === 0}
            aria-label="上一則評價"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-coffee transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo(Math.min(activeIndex + 1, REVIEWS.length - 1))}
            disabled={activeIndex === REVIEWS.length - 1}
            aria-label="下一則評價"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-coffee transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-2 flex justify-center gap-2">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollTo(idx)}
              aria-label={`跳到第 ${idx + 1} 則評價`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? "w-6 bg-coffee" : "w-2 bg-coffee/30 hover:bg-coffee/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
