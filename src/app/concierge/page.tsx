import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = { title: "澳洲在地服務" };

export default function Page() {
  return <PlaceholderPage title="澳洲在地服務" source="src/routes/concierge.tsx" />;
}
