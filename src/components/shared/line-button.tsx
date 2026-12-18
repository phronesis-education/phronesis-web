import { LINE_URL } from "@/lib/site-config";
import { LineIcon } from "./icons";

type Variant = "line" | "coffee";

const VARIANTS: Record<Variant, string> = {
  line: "bg-line text-white shadow-lg shadow-line/25 hover:-translate-y-0.5 hover:bg-line-hover",
  coffee:
    "bg-coffee text-primary-foreground shadow-lg shadow-coffee/20 hover:bg-coffee/90",
};

/**
 * 所有「加 LINE」按鈕都用這個元件，之後要加 GA4 點擊追蹤只要改這裡。
 */
export function LineButton({
  children = "加 LINE 好友，免費諮詢",
  variant = "line",
  withIcon = false,
  className = "",
}: {
  children?: React.ReactNode;
  variant?: Variant;
  withIcon?: boolean;
  className?: string;
}) {
  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium transition-all duration-200 ${VARIANTS[variant]} ${className}`}
    >
      {withIcon ? <LineIcon /> : null}
      {children}
    </a>
  );
}
