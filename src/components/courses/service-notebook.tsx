"use client";

import Image from "next/image";
import { useState } from "react";
import decorPencil from "@/assets/decor/pencil.png";
import decorStar from "@/assets/decor/star-new.png";
import kangaroo from "@/assets/kangaroo-main.png";

const SERVICES = [
  {
    title: "個別化學習計畫制定",
    body: "依孩子的程度、目標與作息量身規劃學習路徑，並隨著進度滾動調整。",
  },
  {
    title: "每堂課後的學習回饋",
    body: "每堂課結束後提供學習重點與表現摘要，家長不用追問也能掌握狀況。",
  },
  {
    title: "專屬線上教材與練習題庫",
    body: "依課程進度搭配專屬教材與題庫，課後可以反覆練習、穩固所學。",
  },
  {
    title: "全程課程錄影回放",
    body: "課程全程錄影，缺課或想複習時都能隨時回看。",
  },
  {
    title: "學習追蹤與巡堂制度",
    body: "專人定期追蹤學習狀況、巡堂確認上課品質，問題即早發現、即早處理。",
  },
  {
    title: "學校成績單與表現分析",
    body: "整理孩子在學校的成績與表現，對照學習目標提出下一步建議。",
  },
  {
    title: "學校溝通支援服務",
    body: "需要與學校老師溝通時，我們協助翻譯與陪同，讓家長不用單打獨鬥。",
  },
];

function ServiceEntry({
  index,
  title,
  body,
  open,
  onToggle,
}: {
  index: number;
  title: string;
  body: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`rounded-2xl border-2 transition-all duration-300 ${
        open
          ? "border-coffee/40 bg-card shadow-sm"
          : "border-coffee/15 bg-background/60 hover:-translate-y-0.5 hover:border-coffee/30"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left md:px-5"
      >
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-coffee/25 bg-caramel/35 text-xs font-bold text-coffee"
        >
          {index + 1}
        </span>
        <h3 className="min-w-0 flex-1 text-base font-bold text-coffee md:text-lg">{title}</h3>
        <span
          aria-hidden="true"
          className={`shrink-0 text-2xl font-bold leading-none text-coffee/70 transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mx-4 mb-4 rounded-xl border border-dashed border-coffee/25 bg-sand/60 px-4 py-3 text-sm leading-7 text-muted-foreground md:mx-5 md:text-base">
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

/** 配套服務聯絡簿：活頁線圈＋可展開的服務項目，左下角站著袋鼠 */
export function ServiceNotebook() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mx-auto mt-16 flex w-full max-w-5xl items-end justify-center">
      <Image
        src={kangaroo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mr-8 hidden h-auto w-36 shrink-0 -rotate-2 object-contain md:block lg:w-[166px]"
      />
      <div className="relative w-full max-w-4xl rounded-[2rem] border-2 border-coffee/40 bg-paper px-5 pb-10 pt-10 shadow-[6px_8px_0_0_color-mix(in_oklab,var(--color-coffee)_15%,transparent)] md:px-12 md:pt-12">
        {/* 活頁線圈 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 -top-4 flex justify-between md:inset-x-14"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className={`h-9 w-4 rounded-full border-2 border-coffee/60 bg-background ${
                i > 5 ? "hidden md:block" : ""
              }`}
            />
          ))}
        </div>
        <div className="relative z-10 flex flex-col gap-3">
          {SERVICES.map((s, i) => (
            <ServiceEntry
              key={s.title}
              index={i}
              title={s.title}
              body={s.body}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
        <Image
          src={decorStar}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 -right-6 h-16 w-16 object-contain md:h-20 md:w-20"
        />
        <Image
          src={decorPencil}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 hidden h-28 w-28 rotate-12 object-contain lg:block"
        />
      </div>
    </div>
  );
}
