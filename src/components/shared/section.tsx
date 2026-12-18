import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** 板塊標題上方的小標籤：左右短橫線 + 寬字距英文 */
export function Eyebrow({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-coffee">
      <span className="h-px w-10 bg-coffee" aria-hidden="true" />
      {children}
      <span className="h-px w-10 bg-coffee" aria-hidden="true" />
    </span>
  );
}

/**
 * 板塊大標：咖啡色字 + 焦糖色螢光筆底線。
 * decor 是掛在標題文字旁的裝飾圖，用 right-full／left-full 定位在文字外側，
 * 會跟著標題走，不會疊到字上。
 */
export function SectionTitle({
  children,
  decor,
}: {
  children: string;
  decor?: React.ReactNode;
}) {
  return (
    <h2 className="mt-3 text-3xl font-bold text-[#8F5B30] md:text-4xl">
      <span className="relative inline-block">
        {decor}
        <span className="relative z-10 text-[#8F5B30]">{children}</span>
        <span className="absolute bottom-0.5 left-0 -z-0 h-3 w-full bg-caramel/25 md:bottom-1 md:h-3.5" />
      </span>
    </h2>
  );
}

/**
 * 裝飾圖共用樣式：不能點、不能選取，放在內容後面。
 * 搭配 section 的 isolate，-z-10 只會退到文字後面，不會被區塊底色蓋掉。
 */
export const DECOR = "pointer-events-none absolute -z-10 h-auto select-none";

/** 內頁章節標題列：Eyebrow + 大標 + 說明 */
export function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="text-center">
      <Eyebrow>{label}</Eyebrow>
      <SectionTitle>{title}</SectionTitle>
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

/** 「了解更多」外框按鈕 */
export function LearnMoreLink({ href, label = "了解更多" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full border border-coffee/40 bg-transparent px-5 py-2 text-sm font-medium text-coffee transition hover:border-coffee hover:bg-coffee hover:text-white"
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

/** 板塊之間的波浪過渡：外層帶上一個板塊的底色，波浪填下一個板塊的底色 */
export function WaveDivider({
  fill,
  className = "bg-background",
  heightClass = "h-8 md:h-12",
}: {
  fill: string;
  className?: string;
  /** 波浪高度，預設 h-8 md:h-12 */
  heightClass?: string;
}) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={`block w-full ${heightClass}`}>
        <path
          d="M0,44 C120,74 260,18 420,34 C580,50 700,78 860,66 C1020,54 1160,14 1300,28 C1360,34 1410,46 1440,54 L1440,90 L0,90 Z"
          fill={fill}
        />
        <path
          d="M0,60 C160,30 320,70 500,58 C680,46 840,18 1020,34 C1200,50 1340,66 1440,58 L1440,90 L0,90 Z"
          fill={fill}
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
