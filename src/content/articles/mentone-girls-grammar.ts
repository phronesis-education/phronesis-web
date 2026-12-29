import type { Article } from "@/lib/articles";
import campus from "@/assets/articles/mentone-girls-grammar/campus.jpg";
import classroom from "@/assets/articles/mentone-girls-grammar/classroom.jpg";
import cover from "@/assets/articles/mentone-girls-grammar/cover.jpg";
import facilities from "@/assets/articles/mentone-girls-grammar/facilities.png";
import learning from "@/assets/articles/mentone-girls-grammar/learning.png";
import library from "@/assets/articles/mentone-girls-grammar/library.jpg";
import students from "@/assets/articles/mentone-girls-grammar/students.jpg";

// TODO: 學費、AEAS 分數、Year 7 ~ Year 8 住宿與 IB 說明依原圖卡（2025 年），與學校目前公布的不同，之後更新時確認
// https://www.mentonegirls.vic.edu.au/enrolments/overseas-students/
export const mentoneGirlsGrammar: Article = {
  slug: "mentone-girls-grammar",
  title: "澳洲學校探索：Mentone Girls' Grammar",
  category: "學校介紹",
  date: "2025-12-13",
  excerpt:
    "墨爾本私立女校 Mentone Girls' Grammar 的學校優勢、Homestay 安排、學費與申請需準備的文件。",
  cover: {
    src: cover,
    alt: "六位穿紅色西裝外套與格紋裙制服的 Mentone Girls' Grammar 學生，拿著帽子站在樹下談笑",
  },
  blocks: [
    {
      type: "p",
      text: "**Mentone Girls' Grammar** 是一所位於墨爾本的**私立女子學校**，成立於 1899 年，以學術優勢與全人教育聞名，專注於培養自信、獨立且具全球眼界的女性人才。",
    },
    {
      type: "p",
      text: "提供從**幼兒**學習階段（Early Learning Centre）到**高中**（Year 12）的完整女子教育課程。",
    },
    {
      type: "image",
      src: students,
      alt: "穿紅色西裝外套制服的學生手勾著手走在校園草地上",
      caption: "Mentone Girls' Grammar 的學生",
    },
    { type: "h2", text: "地理位置" },
    {
      type: "p",
      text: "11 Mentone Parade, Mentone, VIC 3194，墨爾本近海濱郊區 Mentone",
    },
    {
      type: "image",
      src: campus,
      alt: "校舍前的庭院，有長椅、花圃與遮陽帆",
      caption: "校園一景",
    },
    { type: "h2", text: "學校優勢" },
    {
      type: "ul",
      items: [
        "**女校教育：** 著重於女性學生的學習方式與需求，減少性別刻板印象的影響。",
        "學校**設施先進**",
        "提供 **IB** 和 **STEM** 課程",
        "**全面且多元的課程：** 豐富的課外活動，包括運動隊、音樂團體、戲劇社和各種學術俱樂部",
        "強調**個性化**學習內容和**全面**發展",
      ],
    },
    {
      type: "image",
      src: learning,
      alt: "兩張照片：學生在教室使用筆記型電腦；學生和老師圍著筆記型電腦討論",
      caption: "學生的學習情況",
    },
    {
      type: "image",
      src: facilities,
      alt: "兩張照片：印有校徽的草地球場；室內游泳池",
      caption: "球場與游泳池",
    },
    { type: "h2", text: "寄宿 / Homestay 安排" },
    {
      type: "p",
      text: "Homestay 僅接受 **Year 9 以上**的學生，必須透過學校認可的提供者並簽署相應住宿與監護相關文件。",
    },
    {
      type: "callout",
      text: "**Year 7 ~ Year 8** 的國際學生必須與父母一起居住或經由合法監護安排。",
    },
    { type: "h2", text: "學費" },
    {
      type: "table",
      caption: "2025 年 Year 7 ~ Year 12 學費（澳幣）",
      head: ["年級", "全年學費（澳幣）", "2025 年第一學期", "2025 年第二學期"],
      rows: [["**Year 7 ~ Year 12**", "$49,530", "$24,765", "$24,765"]],
    },
    {
      type: "image",
      src: classroom,
      alt: "學生在看得到海的教室裡寫作業",
      caption: "教室上課情況",
    },
    { type: "h2", text: "申請需準備的文件或流程" },
    {
      type: "ul",
      items: [
        "**AEAS 成績：** Year 7 ~ Year 9 為 71 分以上，Year 10 ~ Year 11 為 80 分以上",
        "學生護照影本",
        "最近期的成績單（英文版）",
        "英文學習證明",
        "出生證明影本",
        "申請表",
        "面試",
        "海外學生健康保險（OSHC）證明",
      ],
    },
    {
      type: "image",
      src: library,
      alt: "一位女士在書架前拿著書，微笑和學生交談",
      caption: "圖書館裡的交流",
    },
  ],
};
