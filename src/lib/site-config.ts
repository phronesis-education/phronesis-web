/**
 * 全站共用設定：網站名稱、LINE 連結、主選單結構。
 * 改選單只要改這個檔案，Header 和 Footer 會一起更新。
 */

export const SITE_NAME = "實聿國際教育 Phronesis Education";
export const SITE_URL = "https://www.phronesis-education.com";
export const LINE_URL = "https://line.me/R/ti/p/@australia-edu";

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; items: readonly NavLink[] };

/** 線上課程下拉：兩層選單（分類 → 課程） */
export const COURSE_SUBMENU: readonly NavGroup[] = [
  {
    label: "升學銜接課程",
    items: [
      { label: "Prep ~ Year 6", href: "/courses/prep-year-6" },
      // TODO: 以下課程頁尚未建立，暫時連到課程總覽
      { label: "Year 7 ~ Year 10", href: "/courses" },
      { label: "Year 10 ~ Year 12", href: "/courses" },
      { label: "大學 / 研究所", href: "/courses" },
    ],
  },
  {
    label: "專項與考試特訓",
    items: [
      { label: "澳洲私校入學考試", href: "/courses" },
      { label: "澳洲獎學金考試 / 面試", href: "/courses" },
      { label: "IB IA / EE / TOK 寫作", href: "/courses" },
      { label: "醫學院輔導申請", href: "/courses" },
      { label: "成人英文", href: "/courses" },
    ],
  },
];

/** 中小學插班下拉 */
export const PLACEMENT_SUBMENU: readonly NavLink[] = [
  // TODO: 未來可改成 /placement 頁內的錨點
  { label: "何謂插班", href: "/placement" },
  { label: "選校指南", href: "/placement" },
  { label: "申請流程與時程", href: "/courses/enrollment" },
  { label: "方案與服務費用", href: "/courses/enrollment" },
  { label: "精選合作學校", href: "/placement" },
  { label: "短期微留學體驗", href: "/placement" },
];

/** 澳洲在地服務下拉：同一頁的五個錨點 */
export const CONCIERGE_SUBMENU: readonly NavLink[] = [
  { label: "落地管家", href: "/concierge#butler" },
  { label: "學業與升學輔導", href: "/concierge#academic" },
  { label: "才藝班媒合", href: "/concierge#living" },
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

/** Footer 社群連結。TODO: 填入實聿的 Instagram／Facebook／Threads 網址 */
export const SOCIAL_LINKS = {
  line: LINE_URL,
  instagram: "#",
  facebook: "#",
  threads: "#",
} as const;
