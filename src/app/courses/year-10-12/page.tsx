import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/shared/coming-soon-page";

export const metadata: Metadata = {
  title: "Year 10 ~ Year 12",
  // 建置中，先不讓搜尋引擎收錄
  robots: { index: false },
};

export default function Page() {
  return <ComingSoonPage title="Year 10 ~ Year 12" backHref="/courses" backLabel="回到線上課程" />;
}
