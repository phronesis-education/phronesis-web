import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "Prep ~ Year 6 英語應用力提升" };

export default function Page() {
  return <PlaceholderPage title="Prep ~ Year 6 英語應用力提升" source="src/routes/courses.prep-year-6.tsx" />;
}
