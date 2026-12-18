import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "澳洲升學全攻略" };

export default function Page() {
  return <PlaceholderPage title="澳洲升學全攻略" source="src/routes/articles.tsx" />;
}
