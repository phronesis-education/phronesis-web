import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "報名流程及收費" };

export default function Page() {
  return <PlaceholderPage title="報名流程及收費" source="src/routes/courses.enrollment.tsx" />;
}
