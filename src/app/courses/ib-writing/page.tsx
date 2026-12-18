import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/shared/coming-soon-page";

export const metadata: Metadata = {
  title: "IB IA / EE / TOK 寫作",
  // 建置中，先不讓搜尋引擎收錄
  robots: { index: false },
};

export default function Page() {
  return <ComingSoonPage title="IB IA / EE / TOK 寫作" backHref="/courses" backLabel="回到線上課程" />;
}
