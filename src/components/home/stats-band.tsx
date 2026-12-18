"use client";

import { useEffect, useRef, useState } from "react";

/**
 * TODO（上線前必查）：這三個數字必須是真實、可提出依據的數據，
 * 否則可能違反澳洲消費者法對不實廣告的規定。
 */
const STATS = [
  { target: 98, suffix: "%", label: "申請成功率", delay: 200 },
  { target: 500, suffix: "+", label: "學生實現留學夢", delay: 450 },
  { target: 100, suffix: "+", label: "當地合作學校", delay: 700 },
];

function useCountUp(target: number, durationMs = 1600, startDelay = 200) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let start: number | null = null;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const tick = (now: number) => {
      if (start === null) start = now;
      const t = reduce ? 1 : Math.min(1, (now - start) / durationMs);
      setValue(Math.round(ease(t) * target));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(
      () => {
        rafRef.current = requestAnimationFrame(tick);
      },
      reduce ? 0 : startDelay,
    );
    return () => {
      window.clearTimeout(timer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, durationMs, startDelay]);

  return value;
}

function StatItem({
  target,
  suffix,
  label,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const value = useCountUp(target, 1600, delay);
  return (
    <div className="animate-stat-in" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-baseline gap-0.5 font-bold text-coffee">
        <span className="text-3xl tabular-nums md:text-4xl" aria-label={`${target}${suffix}`}>
          {value}
        </span>
        <span className="text-xl md:text-2xl">{suffix}</span>
      </div>
      <div className="mt-1 text-xs font-medium text-muted-foreground">{label}</div>
    </div>
  );
}

export function StatsBand() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <StatItem {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
