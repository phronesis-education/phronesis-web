"use client";

import { useEffect, useState } from "react";
import { LineButton } from "@/components/shared/line-button";
import { CONCIERGE_SECTIONS } from "./sections";

/** 追蹤目前捲到哪個區塊，讓目錄標示當前位置 */
function useActiveSection() {
  const [active, setActive] = useState<string>(CONCIERGE_SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // 上緣扣掉 Header（約 77px）加手機膠囊導覽（約 58px），只算畫面上真的看得到的部分
      { rootMargin: "-140px 0px -60% 0px", threshold: 0 },
    );
    CONCIERGE_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

/** 捲到區塊；停留位置由各區塊的 scroll-mt 決定，避開 Header 與手機導覽列 */
function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/** 手機版：吸附在 Header（約 77px）下方的膠囊導覽 */
export function ConciergeMobileNav() {
  const active = useActiveSection();
  return (
    <div className="sticky top-[77px] z-40 border-y border-border bg-background/95 backdrop-blur-sm lg:hidden">
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 text-sm">
        {CONCIERGE_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollToSection(s.id)}
            aria-current={active === s.id ? "true" : undefined}
            className={`shrink-0 rounded-full px-4 py-1.5 transition ${
              active === s.id
                ? "bg-coffee font-semibold text-primary-foreground"
                : "bg-cream text-muted-foreground"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** 桌機版：側邊跟隨目錄 */
export function ConciergeSideNav() {
  const active = useActiveSection();
  return (
    <aside className="hidden w-60 shrink-0 lg:block">
      <nav className="sticky top-28 overflow-hidden rounded-lg border border-border bg-card py-2 shadow-lg shadow-coffee/10">
        <p className="px-5 py-2.5 text-xs font-semibold text-muted-foreground">服務目錄</p>
        {CONCIERGE_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollToSection(s.id)}
            aria-current={active === s.id ? "true" : undefined}
            className={`flex w-full items-center justify-between gap-2 px-5 py-2.5 text-left text-sm transition ${
              active === s.id
                ? "bg-cream font-semibold text-coffee"
                : "text-muted-foreground hover:bg-cream hover:text-coffee"
            }`}
          >
            <span>{s.label}</span>
            {"badge" in s ? (
              <span className="shrink-0 rounded-full bg-caramel/25 px-2 py-0.5 text-[10px] font-bold text-coffee-dark">
                {s.badge}
              </span>
            ) : null}
          </button>
        ))}
        <LineButton
          variant="text"
          className="mt-2 block border-t border-border px-5 py-3 text-sm font-medium text-coffee transition hover:bg-cream"
        >
          加 LINE 詢問服務
        </LineButton>
      </nav>
    </aside>
  );
}
