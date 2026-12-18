import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "線上課程" };

export default function Page() {
  return <PlaceholderPage title="線上課程" source="src/routes/courses.index.tsx" />;
}
