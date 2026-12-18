/** 關於我們頁的小標：左側一條短橫線 + 寬字距英文，靠左對齊 */
export function SideEyebrow({ children }: { children: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="h-px w-10 bg-coffee" aria-hidden="true" />
      <span className="text-xs font-bold uppercase tracking-[0.35em] text-coffee">{children}</span>
    </div>
  );
}

/** 大標裡的重點字：咖啡色字 + 焦糖色螢光筆底線 */
export function HighlightText({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10 text-coffee">{children}</span>
      <span className="absolute bottom-1 left-0 -z-0 h-4 w-full bg-caramel/25 md:bottom-2" />
    </span>
  );
}
