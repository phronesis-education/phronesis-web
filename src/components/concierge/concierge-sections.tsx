import Image, { type StaticImageData } from "next/image";
import { ChevronDown, Landmark, Sparkles } from "lucide-react";
import decorBook from "@/assets/decor/book.png";
import decorPlane from "@/assets/decor/paper-plane.png";
import decorPencil from "@/assets/decor/pencil.png";
import decorStar from "@/assets/decor/star-new.png";
import decorTram from "@/assets/decor/tram.png";
import { LineButton } from "@/components/shared/line-button";
import { SectionHeading } from "@/components/shared/section";

const TIMELINE = [
  {
    illustration: decorPlane,
    stage: "落地第一週",
    desc: "住宿媒合、銀行開戶、協助手機門號與網路開通，讓生活基礎一次到位。",
  },
  {
    illustration: decorBook,
    stage: "開學第一天",
    desc: "開學當天全程陪同、認識班導、協助申請學校課後班、制服購買與訂購午餐。",
  },
  {
    illustration: decorBook,
    stage: "開學之後",
    desc: "學校聯繫全由我們代為處理，包含請假、遲到、學生表現溝通與信件代讀代回。",
  },
  {
    illustration: decorTram,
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

/**
 * 區塊外框：全寬底色交替，id 可以當錨點直接連到該區塊，例如 /concierge#living。
 * scroll-mt-28 讓錨點停在黏住的 Header 下方。
 */
function Section({
  id,
  tone,
  decor,
  children,
}: {
  id: string;
  tone: "cream" | "background";
  /** 桌機版右上角的裝飾插圖 */
  decor?: StaticImageData;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 py-16 md:py-24 ${tone === "cream" ? "bg-cream" : "bg-background"}`}
    >
      <div className="relative mx-auto max-w-6xl px-4">
        {decor ? (
          <Image
            src={decor}
            alt=""
            aria-hidden
            sizes="96px"
            className="pointer-events-none absolute right-0 top-0 hidden h-24 w-24 select-none object-contain opacity-70 lg:block"
          />
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** 點開看說明的服務清單：同一組（name 相同）一次只會展開一項，用原生 <details>，不需要 client JS */
function ServiceCards({ group, items }: { group: string; items: { name: string; desc: string }[] }) {
  return (
    <>
      <p className="mt-4 text-center text-sm text-muted-foreground">點選服務項目，了解詳細內容。</p>
      <div className="mt-10 grid items-start gap-4 md:grid-cols-2">
        {items.map((item, index) => (
          <details
            key={item.name}
            name={group}
            className={`service-acc group overflow-hidden rounded-2xl border border-border bg-card transition-colors open:border-coffee/40 ${
              items.length % 2 !== 0 && index === items.length - 1 ? "md:col-span-2" : ""
            }`}
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-6 text-coffee focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-coffee">
              <span className="flex min-w-0 items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-sm font-bold"
                >
                  {index + 1}
                </span>
                <h3 className="text-base font-bold">{item.name}</h3>
              </span>
              <ChevronDown
                aria-hidden
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="px-6 pb-6 text-sm leading-7 text-muted-foreground md:pl-18">{item.desc}</p>
          </details>
        ))}
      </div>
    </>
  );
}

/** 一、落地管家 */
export function ButlerSection() {
  return (
    <Section id="butler" tone="cream">
      <div className="mb-5 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-coffee/20 bg-card px-4 py-1.5 text-sm font-semibold text-coffee">
          <Sparkles size={15} aria-hidden />
          實聿獨家服務
        </span>
      </div>
      <SectionHeading
        label="落地管家"
        title="抵澳後的大小事，交給在地家人"
        description="落地管家，就是你在墨爾本的那個「本地家人」。從下飛機到適應校園生活的每一步，都有一位熟悉墨爾本的專屬顧問在身邊。"
      />
      <p className="mt-4 text-center text-sm leading-7 text-muted-foreground">
        服務可依抵澳時間與家庭需求彈性安排。
      </p>

      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TIMELINE.map((item, index) => (
          <li key={item.stage} className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-5 flex items-center justify-between">
              <Image
                src={item.illustration}
                alt=""
                aria-hidden
                sizes="72px"
                className="h-18 w-18 object-contain"
              />
              <span className="grid h-8 w-8 place-items-center rounded-full bg-cream text-sm font-bold text-coffee">
                {index + 1}
              </span>
            </div>
            <h3 className="text-xl font-bold text-coffee">{item.stage}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.desc}</p>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-12 flex max-w-5xl flex-col items-center justify-between gap-5 rounded-3xl border border-coffee/15 bg-background px-6 py-7 text-center md:flex-row md:px-8 md:text-left">
        <div>
          <p className="font-bold text-coffee">學員專屬方案</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            依家庭需求安排服務，請向顧問索取專屬報價。
          </p>
        </div>
        <LineButton variant="coffee" size="sm" className="shrink-0">
          加 LINE 諮詢落地管家方案
        </LineButton>
      </div>

      <h3 className="mt-16 text-center text-xl font-bold text-coffee md:text-2xl">
        一般代辦與實聿落地管家的差別
      </h3>
      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="hidden grid-cols-[180px_1fr_1fr] gap-6 border-b border-border bg-cream px-8 py-5 md:grid">
          <span className="font-semibold text-coffee">服務項目</span>
          <span className="font-semibold text-muted-foreground">一般代辦</span>
          <span className="font-bold text-coffee">實聿落地管家</span>
        </div>
        {COMPARE.map((row) => (
          <div
            key={row.topic}
            className="grid gap-4 border-b border-border/70 p-6 last:border-b-0 md:grid-cols-[180px_1fr_1fr] md:gap-6 md:px-8"
          >
            <h4 className="font-bold text-foreground">{row.topic}</h4>
            <p className="text-sm leading-7 text-muted-foreground">
              <span className="mb-1 block text-xs font-semibold md:hidden">一般代辦</span>
              {row.other}
            </p>
            <p className="text-sm leading-7 text-coffee">
              <span className="mb-1 block text-xs font-bold md:hidden">實聿落地管家</span>
              {row.ours}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** 二、學業與升學輔導 */
export function AcademicSection() {
  return (
    <Section id="academic" tone="background" decor={decorBook}>
      <SectionHeading
        label="陪伴學習"
        title="學業與升學輔導"
        description="語言不通也不用怕。從看校、親師會到選科與實習，孩子在澳洲學校體制內的每個關卡，都有人幫您翻譯與規劃。"
      />
      <ServiceCards group="academic-services" items={ACADEMIC} />
    </Section>
  );
}

/** 三、生活安頓與媒合 */
export function LivingSection() {
  return (
    <Section id="living" tone="cream" decor={decorPencil}>
      <SectionHeading
        label="陪伴生活"
        title="生活安頓與媒合"
        description="住哪裡、上什麼才藝班、生活疑難去哪問，這些瑣碎又費神的事，交給熟門熟路的在地顧問。"
      />
      <ServiceCards group="living-services" items={LIVING} />
    </Section>
  );
}

/** 四、官方城市導覽 */
export function CityTourSection() {
  return (
    <Section id="citytour" tone="background">
      <SectionHeading label="陪伴探索" title="官方城市導覽" />
      <div className="mt-12 grid items-center gap-8 rounded-[2rem] border border-border bg-card p-6 md:grid-cols-[180px_minmax(0,1fr)] md:p-10">
        <div className="mx-auto text-center">
          <Image
            src={decorTram}
            alt=""
            aria-hidden
            sizes="160px"
            className="mx-auto h-32 w-32 object-contain md:h-40 md:w-40"
          />
          <span className="mt-3 inline-block rounded-full bg-cream px-4 py-2 text-xs font-medium text-coffee">
            依需求自由選配
          </span>
        </div>
        <div>
          <h3 className="mb-5 text-2xl font-bold text-coffee">墨爾本市區深度導覽</h3>
          <div className="space-y-5 text-muted-foreground">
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
      </div>
    </Section>
  );
}

/** 五、學員特惠與諮詢 */
export function DiscountSection() {
  return (
    <Section id="discount" tone="cream" decor={decorStar}>
      <SectionHeading
        label="專屬您的安排"
        title="學員特惠與諮詢"
        description="已報名實聿課程或插班服務的家庭，可依需求加購在地服務並享學員專屬優惠。"
      />
      <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="grid gap-8 p-7 md:grid-cols-3 md:p-10">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title}>
              <h3 className="text-lg font-bold text-coffee">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-border bg-background p-7 md:p-10">
          <h3 className="font-bold text-coffee">服務與優惠須知</h3>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-muted-foreground">
            {NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-8 text-center">
        <LineButton variant="coffee" size="sm">
          加 LINE 索取學員專屬方案
        </LineButton>
      </div>
    </Section>
  );
}
