import {
  BadgeCheck,
  CalendarCheck,
  GraduationCap,
  Heart,
  Home,
  Landmark,
  MapPinned,
  Plane,
  Sparkles,
  Tag,
  X,
  type LucideIcon,
} from "lucide-react";
import { LineButton } from "@/components/shared/line-button";

/**
 * 區塊錨點的停留位置，要避開上方黏住的東西：
 * 手機與平板 Header 77px＋膠囊導覽 58px；桌機只有 Header 77px
 */
const ANCHOR = "scroll-mt-36 lg:scroll-mt-28";

const TIMELINE = [
  {
    icon: Plane,
    stage: "落地第一週",
    desc: "住宿媒合、銀行開戶、協助手機門號與網路開通，讓生活基礎一次到位。",
  },
  {
    icon: CalendarCheck,
    stage: "開學第一天",
    desc: "開學當天全程陪同、認識班導、協助申請學校課後班、制服購買與訂購午餐。",
  },
  {
    icon: GraduationCap,
    stage: "開學之後",
    desc: "學校聯繫全由我們代為處理，包含請假、遲到、學生表現溝通與信件代讀代回。",
  },
  {
    icon: Heart,
    stage: "日常每一天",
    desc: "生活大小事隨時問、緊急事件即時協助、生病陪同就醫、協助預約家庭醫師。",
  },
];

const COMPARE = [
  {
    topic: "門號與銀行開戶",
    other: "給一張說明單，家長自己想辦法跑流程",
    ours: "專人陪同開戶、設定網銀，門號與網路一次辦好",
  },
  {
    topic: "開學第一天",
    other: "家長自理，孩子自己面對陌生校園",
    ours: "專人親自陪同入校、認識班導、辦理課後班與制服",
  },
  {
    topic: "學校信件與請假",
    other: "不在服務範圍內，家長硬著頭皮寫英文信",
    ours: "全權代為對口，信件代讀代回、請假與表現溝通",
  },
  {
    topic: "突發就醫與緊急事件",
    other: "有時差，常常找不到人",
    ours: "墨爾本在地即時支援，陪同預約看診與處理狀況",
  },
];

const ACADEMIC = [
  {
    name: "媒合＋陪同學校參觀（3 所）",
    desc: "由我們聯繫學校、預約參觀時段、規劃交通動線，並全程陪同與接送。參觀後提供選校建議，協助您比較各校差異。超過 3 所也可依需求安排。",
  },
  {
    name: "陪同親師會／家長聚會",
    desc: "會前提供重點整理、當天全程陪同並提供即時口譯，會後以口頭或文字摘要重點與後續行動。",
  },
  {
    name: "成績單深度解析",
    desc: "逐項翻譯解讀老師評語，分析孩子的強項與待加強之處，並提供具體改善建議。",
  },
  {
    name: "學涯規劃諮詢／升學輔導",
    desc: "一對一 60 分鐘深度諮詢，釐清目標與現況落差，面談後提供專屬升學路徑書面報表，含讀書計畫、時間軸、每學期重點與目標學校。",
  },
  {
    name: "選科建議 ＋ 實習申請協助",
    desc: "依孩子的成績表現與興趣方向規劃選科與實習路徑，對照目標科系先修要求提出科目組合建議與備案，並陪同搜尋職缺、準備申請文件、聯繫雇主。",
  },
];

const LIVING = [
  {
    name: "住宿媒合",
    desc: "從篩選合適選項、完成訂房，到入住期間的聯繫與溝通協調，皆由我們代為處理。服務費不含實際住宿費用。",
  },
  {
    name: "才藝班媒合（學生）",
    desc: "依孩子的興趣與時間安排研究可行選項，代為聯繫詢問、確認上課時段並協助完成報名。才藝班學費與報名費由家庭另行負擔。",
  },
  {
    name: "才藝班媒合（家長）",
    desc: "同上，適用於家長本人的才藝或興趣課程，讓陪讀生活也能充實有節奏。",
  },
  {
    name: "專屬顧問諮詢",
    desc: "線上一對一 30 分鐘有問必答，主題不限，生活、學校、交通、就醫、採買、優惠、觀光都可以。會後提供客製清單，含超市、亞洲超市、家庭醫師、藥局、圖書館、車站、優惠、活動與假日推薦去處。",
  },
];

const CITY_TOUR_POINTS = [
  "熱門觀光景點與州立圖書館",
  "免費電車範圍與交通備忘",
  "在地餐廳與展覽推薦",
  "親子假日活動推薦",
];

const BENEFITS = [
  { title: "學員專屬加購價", description: "報名實聿課程或插班服務的家庭，可詢問適合的在地服務組合。" },
  { title: "多項服務自由選配", description: "依孩子的抵澳時間與家庭需求，選擇真正需要的協助。" },
  { title: "多項加購優惠", description: "單筆加選多項服務，可向顧問洽詢適用的組合優惠。" },
];

const NOTES = [
  "優惠依單筆訂單計算，分次購買不累計。實際適用項目與折抵金額以顧問報價為準。",
  "在地服務不包含學校學費、才藝班學費、實際住宿費、交通票券與個人消費。",
  "服務內容可依家庭實際需求彈性組合，加 LINE 告訴我們抵澳時間與孩子狀況，顧問會提供專屬方案與報價。",
];

/** 區塊標題：左側圖示方塊＋大標 */
function IconHeading({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-coffee">
        <Icon size={22} aria-hidden />
      </div>
      <h2 className="text-3xl font-bold text-foreground md:text-4xl">{children}</h2>
    </div>
  );
}

function ServiceCard({ name, desc }: { name: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-coffee/40 hover:shadow-lg hover:shadow-coffee/5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-foreground">{name}</h3>
        <span className="text-xs font-semibold text-coffee">學員加購特惠</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}

/** 一、落地管家 */
export function ButlerSection() {
  return (
    <section id="butler" className={ANCHOR}>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-caramel/25 px-4 py-1.5 text-sm font-bold text-coffee-dark">
        <Sparkles size={15} aria-hidden />
        實聿獨家服務
      </span>
      <h2 className="mt-5 text-3xl font-bold text-foreground md:text-4xl">
        落地管家，就是你在墨爾本的那個「本地家人」
      </h2>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        從下飛機到適應校園生活的每一步，都有一位熟悉墨爾本的專屬顧問在身邊。服務可依抵澳時間與家庭需求彈性安排。
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {TIMELINE.map((item) => (
          <div key={item.stage} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-coffee">
              <item.icon size={22} aria-hidden />
            </div>
            <h3 className="mt-4 text-lg font-bold text-foreground">{item.stage}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-cream p-6">
        <div>
          <p className="text-sm font-bold text-coffee">學員專屬方案</p>
          <p className="mt-1 text-sm text-muted-foreground">依家庭需求安排服務，請向顧問索取專屬報價。</p>
        </div>
        <LineButton variant="coffee" size="sm">
          加 LINE 諮詢落地管家方案
        </LineButton>
      </div>

      <h3 className="mt-14 text-2xl font-bold text-foreground">一般代辦與實聿落地管家的差別</h3>
      <div className="mt-6 space-y-3">
        {COMPARE.map((row) => (
          <div
            key={row.topic}
            className="grid gap-3 rounded-2xl border border-border bg-card p-5 md:grid-cols-[160px_1fr_1fr] md:items-center"
          >
            <p className="font-bold text-foreground">{row.topic}</p>
            <div className="flex items-start gap-2 rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
              <X size={16} className="mt-0.5 shrink-0" aria-hidden />
              <span>{row.other}</span>
            </div>
            <div className="flex items-start gap-2 rounded-xl bg-cream p-3 text-sm text-coffee">
              <BadgeCheck size={16} className="mt-0.5 shrink-0" aria-hidden />
              <span>{row.ours}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** 二、學業與升學輔導 */
export function AcademicSection() {
  return (
    <section id="academic" className={ANCHOR}>
      <IconHeading icon={GraduationCap}>學業與升學輔導</IconHeading>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        語言不通也不用怕。從看校、親師會到選科與實習，孩子在澳洲學校體制內的每個關卡，都有人幫您翻譯與規劃。
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {ACADEMIC.map((item) => (
          <ServiceCard key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}

/** 三、生活安頓與媒合 */
export function LivingSection() {
  return (
    <section id="living" className={ANCHOR}>
      <IconHeading icon={Home}>生活安頓與媒合</IconHeading>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        住哪裡、上什麼才藝班、生活疑難去哪問，這些瑣碎又費神的事，交給熟門熟路的在地顧問。
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {LIVING.map((item) => (
          <ServiceCard key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}

/** 四、官方城市導覽 */
export function CityTourSection() {
  return (
    <section id="citytour" className={ANCHOR}>
      <IconHeading icon={MapPinned}>官方城市導覽</IconHeading>
      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="border-b border-border bg-cream px-8 py-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-2xl font-bold text-coffee">墨爾本市區深度導覽</h3>
            <span className="text-sm font-semibold text-coffee">依需求自由選配</span>
          </div>
        </div>
        <div className="space-y-4 px-8 py-7 text-muted-foreground">
          <p className="leading-relaxed">
            由具墨爾本官方城市大使身份的顧問實體陪同 90 分鐘，帶您與孩子走一趟市區核心步行圈。
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {CITY_TOUR_POINTS.map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm">
                <Landmark size={16} className="mt-0.5 shrink-0 text-coffee" aria-hidden />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed">
            導覽後提供路線圖與收藏清單，包含免費活動、常去地點與交通備忘。服務費不含交通票券與個人消費。
          </p>
        </div>
      </div>
    </section>
  );
}

/** 五、學員特惠與諮詢 */
export function DiscountSection() {
  return (
    <section id="discount" className={ANCHOR}>
      <IconHeading icon={Tag}>學員特惠與諮詢</IconHeading>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        已報名實聿課程或插班服務的家庭，可依需求加購在地服務並享學員專屬優惠。
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <div
            key={benefit.title}
            className="rounded-2xl border-2 border-dashed border-coffee/30 bg-cream p-7 text-center"
          >
            <h3 className="text-lg font-bold text-coffee">{benefit.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 space-y-3">
        {NOTES.map((n) => (
          <p key={n} className="rounded-xl bg-muted/40 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
            {n}
          </p>
        ))}
      </div>
      <LineButton variant="coffee" size="sm" className="mt-8">
        加 LINE 索取學員專屬方案
      </LineButton>
    </section>
  );
}
