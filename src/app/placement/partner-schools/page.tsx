import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/shared/coming-soon-page";

export const metadata: Metadata = {
  title: "精選合作學校",
  // 建置中，先不讓搜尋引擎收錄
  robots: { index: false },
};

export default function Page() {
  return <ComingSoonPage title="精選合作學校" backHref="/placement" backLabel="回到中小學插班" />;
}
