"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import class1 from "@/assets/classroom/class-1.png";
import class2 from "@/assets/classroom/class-2.png";
import class3 from "@/assets/classroom/class-3.png";
import class4 from "@/assets/classroom/class-4.png";
import class5 from "@/assets/classroom/class-5.png";
import class6 from "@/assets/classroom/class-6.png";
import class7 from "@/assets/classroom/class-7.png";
import { SectionHeading } from "./section";

const SHOTS = [
  { src: class1, caption: "寫作課：認識隱喻（Metaphor），練習更生動的英文表達" },
  { src: class2, caption: "高階寫作：逐段討論論點結構，訓練批判性思考" },
  { src: class3, caption: "寫作任務實作：從腦力激盪到完成一篇短文" },
  { src: class4, caption: "文章結構課：從引言方式到結尾行動呼籲，完整拆解一篇文章" },
  { src: class5, caption: "作文批改：老師逐句標註文法與用字，孩子當場看懂錯誤原因" },
  { src: class6, caption: "閱讀分析：用 5W1H 架構拆解文本，先想清楚再動筆" },
  { src: class7, caption: "小學寫作：從句型分級到同義詞替換，一步步打好表達基礎" },
];

/** 課堂實況輪播：可左右滑動，也可用箭頭與圓點切換（線上課程、Prep ~ Year 6 共用） */
export function ClassroomCarousel() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const total = SHOTS.length;

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = ((i % total) + total) % total;
    el.scrollTo({ left: el.clientWidth * clamped, behavior: "smooth" });
    setCurrent(clamped);
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    setCurrent(Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
  };

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          label="課堂實況分享"
          title="真實上課畫面，給家長看"
          description="每一堂課都是老師與孩子的一對一互動，左右滑動看看目前課堂的真實截圖。"
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-3xl border border-border bg-card shadow-sm"
          >
            {SHOTS.map((s, i) => (
              <figure
                key={s.caption}
                className="min-w-full snap-center p-3 pb-0 md:p-4 md:pb-0"
                aria-hidden={i !== current}
              >
                <Image
                  src={s.src}
                  alt={s.caption}
                  sizes="(min-width: 768px) 736px, 100vw"
                  draggable={false}
                  className="aspect-[16/9] h-auto w-full rounded-2xl object-cover"
                />
                <figcaption className="px-2 py-4 text-center text-sm leading-relaxed text-muted-foreground md:text-base">
                  {s.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <button
            type="button"
            aria-label="上一張"
            onClick={() => goTo(current - 1)}
            className="absolute left-2 top-[calc(50%-2rem)] flex h-11 w-11 items-center justify-center rounded-full border border-caramel/30 bg-white/90 text-coffee shadow-md transition hover:bg-caramel hover:text-white md:h-12 md:w-12 lg:left-0 lg:-translate-x-[5rem]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="下一張"
            onClick={() => goTo(current + 1)}
            className="absolute right-2 top-[calc(50%-2rem)] flex h-11 w-11 items-center justify-center rounded-full border border-caramel/30 bg-white/90 text-coffee shadow-md transition hover:bg-caramel hover:text-white md:h-12 md:w-12 lg:right-0 lg:translate-x-[5rem]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2.5">
          {SHOTS.map((s, i) => (
            <button
              key={s.caption}
              type="button"
              aria-label={`第 ${i + 1} 張`}
              aria-current={i === current}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === current ? "w-7 bg-caramel" : "w-2.5 bg-caramel/25 hover:bg-caramel/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
