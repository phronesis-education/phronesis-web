import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "關於我們" };

export default function Page() {
  return <PlaceholderPage title="關於我們" source="src/routes/about.tsx" />;
}
