import { LINE_URL } from "@/lib/site-config";
import { LineIcon } from "./icons";

type Variant = "line" | "coffee" | "text";
type Size = "md" | "sm";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200";

const VARIANTS: Record<Exclude<Variant, "text">, string> = {
  line: "bg-line text-white shadow-lg shadow-line/25 hover:-translate-y-0.5 hover:bg-line-hover",
  coffee:
    "bg-coffee text-primary-foreground shadow-lg shadow-coffee/20 hover:bg-coffee/90",
};

const SIZES: Record<Size, string> = {
  md: "px-6 py-3 text-base",
  sm: "px-6 py-3 text-sm",
};

/**
 * 所有「加 LINE」按鈕都用這個元件，之後要加 GA4 點擊追蹤只要改這裡。
 * variant="text" 不帶按鈕外觀，樣式完全由 className 決定（例如 Header 的「即刻諮詢」）。
 */
export function LineButton({
  children = "加 LINE 好友，免費諮詢",
  variant = "line",
  size = "md",
  withIcon = false,
  className = "",
}: {
  children?: React.ReactNode;
  variant?: Variant;
  size?: Size;
  withIcon?: boolean;
  className?: string;
}) {
  const look = variant === "text" ? "" : `${BASE} ${SIZES[size]} ${VARIANTS[variant]}`;
  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${look} ${className}`.trim()}
    >
      {withIcon ? <LineIcon /> : null}
      {children}
    </a>
  );
}
