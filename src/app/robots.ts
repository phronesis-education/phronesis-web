import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site-config";

// 一律允許爬取：測試期間要讓 Google 爬得進來，才看得到 noindex
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(ALLOW_INDEXING && { sitemap: `${SITE_URL}/sitemap.xml` }),
  };
}
