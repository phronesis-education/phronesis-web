/**
 * 全站共用設定：網站名稱、LINE 連結、主選單結構。
 * 改選單只要改這個檔案，Header 和 Footer 會一起更新。
 */

export const SITE_NAME = "實聿國際教育 Phronesis Education";
export const SITE_URL = "https://www.phronesis-education.com";
export const LINE_URL = "https://line.me/R/ti/p/@259spiqw";

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; items: readonly NavLink[] };

/** 線上課程下拉：兩層選單（分類 → 課程） */
export const COURSE_SUBMENU: readonly NavGroup[] = [
  {
    label: "升學銜接課程",
    items: [
      { label: "Prep ~ Year 6", href: "/courses/prep-year-6" },
      { label: "Year 7 ~ Year 10", href: "/courses/year-7-10" },
      { label: "Year 10 ~ Year 12", href: "/courses/year-10-12" },
      { label: "大學 / 研究所", href: "/courses/university" },
    ],
  },
  {
    label: "專項與考試特訓",
    items: [
      { label: "澳洲私校入學考試", href: "/courses/private-school-entrance" },
      { label: "澳洲獎學金考試 / 面試", href: "/courses/scholarship" },
      { label: "IB IA / EE / TOK 寫作", href: "/courses/ib-writing" },
      { label: "醫學院輔導申請", href: "/courses/medical-school" },
      { label: "成人英文", href: "/courses/adult-english" },
    ],
  },
];

/** 中小學插班下拉 */
export const PLACEMENT_SUBMENU: readonly NavLink[] = [
  { label: "何謂插班", href: "/placement#what" },
  { label: "選校指南", href: "/placement/school-guide" },
  { label: "申請流程與時程", href: "/courses/enrollment" },
  { label: "方案與服務費用", href: "/courses/enrollment" },
  { label: "精選合作學校", href: "/placement/partner-schools" },
  { label: "短期微留學體驗", href: "/placement/short-term" },
];

/** 澳洲在地服務下拉：同一頁的五個錨點 */
export const CONCIERGE_SUBMENU: readonly NavLink[] = [
  { label: "落地管家", href: "/concierge#butler" },
  { label: "學業與升學輔導", href: "/concierge#academic" },
  { label: "生活安頓與媒合", href: "/concierge#living" },
  { label: "官方城市導覽", href: "/concierge#citytour" },
  { label: "學員特惠與諮詢", href: "/concierge#discount" },
];

export type NavItem =
  | { label: string; href: string; kind: "link" }
  | { label: string; href: string; kind: "courses" }
  | { label: string; href: string; kind: "list"; items: readonly NavLink[] };

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "線上課程", href: "/courses", kind: "courses" },
  { label: "中小學插班", href: "/placement", kind: "list", items: PLACEMENT_SUBMENU },
  { label: "澳洲在地服務", href: "/concierge", kind: "list", items: CONCIERGE_SUBMENU },
  { label: "澳洲升學全攻略", href: "/articles", kind: "link" },
  { label: "關於我們", href: "/about", kind: "link" },
  { label: "常見問題", href: "/faq", kind: "link" },
];

/** Footer 社群連結。值是 null 的項目，Footer 不會顯示圖示 */
export const SOCIAL_LINKS: Record<"line" | "instagram" | "facebook" | "threads", string | null> = {
  line: LINE_URL,
  instagram: "https://www.instagram.com/phronesis_education/",
  // TODO: 填入實聿的 Facebook 粉專網址，填好後 Footer 就會出現 Facebook 圖示
  facebook: null,
  threads: "https://www.threads.com/@phronesis_education",
};
