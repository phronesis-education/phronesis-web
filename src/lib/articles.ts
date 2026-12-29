import type { StaticImageData } from "next/image";
import { australiaPrimarySchool } from "@/content/articles/australia-primary-school";
import { australiaHighSchool } from "@/content/articles/australia-high-school";
import { vceGuide } from "@/content/articles/vce-guide";
import { vceEal } from "@/content/articles/vce-eal";
import { aeasGuide } from "@/content/articles/aeas-guide";
import { melbourneSelectiveSchools } from "@/content/articles/melbourne-selective-schools";
import { nossalHighExperience } from "@/content/articles/nossal-high-experience";
import { aeasWritingTips } from "@/content/articles/aeas-writing-tips";
import { studyAbroadFirstSteps } from "@/content/articles/study-abroad-first-steps";
import { australiaSchoolSystem } from "@/content/articles/australia-school-system";
import { publicVsPrivate } from "@/content/articles/public-vs-private";
import { whatIsImmersion } from "@/content/articles/what-is-immersion";
import { guardianAndHomestay } from "@/content/articles/guardian-and-homestay";

/** 所有文字都可以用 **粗體** 標記重點，表格內可以用 \n 換行 */
export type ArticleBlock =
  | { type: "p" | "h2" | "h3" | "callout" | "note"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "image"; src: StaticImageData; alt: string; caption: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] };

export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  cover?: { src: StaticImageData; alt: string };
  blocks: ArticleBlock[];
}

// 文章內容放在 src/content/articles/，一篇一個檔案，檔名就是網址
// 新增文章：建立檔案後，在這裡 import 並加進清單，列表依這裡的順序顯示
// TODO: 文章日期是原稿的日期，請換成真實發布日期
export const articles: Article[] = [
  australiaPrimarySchool,
  australiaHighSchool,
  vceGuide,
  vceEal,
  aeasGuide,
  melbourneSelectiveSchools,
  nossalHighExperience,
  aeasWritingTips,
  studyAbroadFirstSteps,
  australiaSchoolSystem,
  publicVsPrivate,
  whatIsImmersion,
  guardianAndHomestay,
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
