import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/shared/coming-soon-page";

export const metadata: Metadata = {
  title: "澳洲獎學金考試 / 面試",
  // 建置中，先不讓搜尋引擎收錄
  robots: { index: false },
};

export default function Page() {
  return <ComingSoonPage title="澳洲獎學金考試 / 面試" backHref="/courses" backLabel="回到線上課程" />;
}
