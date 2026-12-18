import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "常見問題" };

export default function Page() {
  return <PlaceholderPage title="常見問題" source="src/routes/faq.tsx" />;
}
