"use client";

import { useState } from "react";

const STEPS = [
  { title: "免費諮詢", desc: "由專業顧問團隊了解孩子特質、家庭需求與預算，產出初步方向建議。" },
  {
    title: "規劃選校",
    // TODO: 確認「100+ 合作學校」有依據（同首頁數據）
    desc: "依孩子的年級、性格與學習目標，從 100+ 合作學校中篩選最合適的插班選項。",
  },
  { title: "文件申請", desc: "協助準備入學文件、成績證明與推薦信，並代為向學校遞交申請、追蹤進度。" },
  { title: "簽證輔導", desc: "指導學生簽證與監護安排，文件清單、時程提醒一次到位，避免疏漏。" },
  { title: "行前準備", desc: "提供住宿、接機、保險與行前說明會，讓家長與孩子出發前充分安心。" },
  { title: "海外關懷", desc: "抵澳後持續追蹤孩子的適應狀況，定期回報家長，遇到問題隨時有專人協助。" },
];

/** 插班六步驟：點選步驟編號，下方卡片切換說明 */
export function PlacementSteps() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl border border-border bg-cream p-6 shadow-sm md:p-12">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-coffee">{"// PROCESS"}</span>
            <h2 className="mt-3 text-3xl font-bold text-foreground">六個步驟，安心啟程</h2>
          </div>

          <ol className="mt-12 grid grid-cols-2 gap-x-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative">
                {i < STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(50%+1.5rem)] right-[calc(-50%+1.5rem)] top-5 hidden h-px bg-border lg:block"
                  />
                ) : null}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className="group relative flex w-full flex-col items-center gap-2"
                >
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full border text-sm font-bold transition ${
                      active === i
                        ? "border-coffee bg-coffee text-cream shadow-md shadow-coffee/25"
                        : "border-border bg-card text-muted-foreground group-hover:border-coffee/50 group-hover:text-coffee"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={`text-sm font-medium transition ${
                      active === i ? "text-coffee" : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div
            aria-live="polite"
            className="mx-auto mt-10 max-w-3xl rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-coffee">
              Step {active + 1} / {STEPS.length}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-foreground">{step.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{step.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
