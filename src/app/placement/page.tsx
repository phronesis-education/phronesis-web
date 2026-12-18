import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "中小學插班" };

export default function Page() {
  return <PlaceholderPage title="中小學插班" source="src/routes/placement.tsx" />;
}
