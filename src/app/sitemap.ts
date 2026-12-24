import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { SITE_URL } from "@/lib/site-config";

// 新增頁面時，記得把網址加進這個清單
const STATIC_PATHS = [
  "/",
  "/about",
  "/concierge",
  "/faq",
  "/articles",
  "/courses",
  "/courses/prep-year-6",
  "/courses/year-7-10",
  "/courses/year-10-12",
  "/courses/ib-writing",
  "/courses/scholarship",
  "/courses/private-school-entrance",
  "/courses/medical-school",
  "/courses/university",
  "/courses/enrollment",
  "/courses/adult-english",
  "/placement",
  "/placement/school-guide",
  "/placement/short-term",
  "/placement/partner-schools",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
  const posts = articles.map((a) => ({
    url: `${SITE_URL}/articles/${a.slug}`,
    lastModified: a.date,
  }));
  return [...pages, ...posts];
}
