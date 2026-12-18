import { CalendarClock, CheckCircle2, FileDown, Laptop, PlayCircle } from "lucide-react";
import { SectionHeading } from "@/components/shared/section";

/** 價目表 PDF（放在 public/files） */
const PRICING_PDF = "/files/phronesis-course-pricing.pdf";

const STEPS = [
  {
    title: "加 LINE 預約諮詢",
    desc: "告訴我們孩子的年級、英文程度與學習目標，顧問會在 24 小時內回覆。",
  },
  {
    title: "免費程度評估",
    desc: "由老師進行約 30 分鐘的 1 對 1 線上評估，了解孩子的閱讀、寫作與口說能力。",
  },
  {
    title: "學習方案與報價",
    desc: "依評估結果建議課程類型、每週堂數與教材，完整報價一次列清楚，家長可以慢慢考慮。",
  },
  {
    title: "完成付款與排課",
    desc: "確認方案後完成付款，排定固定上課時段，並協助測試視訊設備與上課連結。",
  },
  {
    title: "正式開課與學習回饋",
    desc: "每堂課後提供學習回饋與錄影回放，定期寄送學習報告，讓家長隨時掌握進度。",
  },
];

const PLANS = [
  {
    name: "學術課程",
    level: "Prep ~ Year 12",
    features: ["澳洲當地師資 1 對 1 指導", "閱讀、寫作與學科英語", "對標 NAPLAN 的學習報告"],
  },
  {
    name: "私校與獎學金備考",
    level: "AEAS／獎學金考試",
    features: ["入學考試題型精講", "模擬試題與寫作批改", "面試與口說模擬訓練"],
  },
  {
    name: "IB 寫作指導",
    level: "IA／EE／TOK",
    features: ["選題方向與架構規劃", "逐段寫作回饋與修改", "評分標準重點解析"],
  },
  {
    name: "成人英文",
    level: "家長與成人學員",
    features: ["生活與職場英語會話", "依需求客製主題", "時段彈性好安排"],
  },
];

const NOTES = [
  {
    icon: Laptop,
    title: "上課設備",
    desc: "電腦或平板，搭配穩定網路、鏡頭與耳機麥克風即可，第一堂課前會協助測試。",
  },
  {
    icon: CalendarClock,
    title: "請假與補課",
    // TODO: 確認請假補課規則（價目表只寫了退費政策）
    desc: "上課前 24 小時在 LINE 告知即可請假，老師會另外安排補課時段。",
  },
  {
    icon: PlayCircle,
    title: "錄影回放",
    desc: "每堂課全程錄影，孩子可以隨時回放複習，家長也能了解上課狀況。",
  },
];

/** 報名步驟：五步驟清單 */
export function EnrollmentProcess() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          label="報名步驟"
          title="五個步驟，輕鬆開始上課"
          description="從預約諮詢到正式開課，每一步都有顧問陪著您，隨時可以在 LINE 上詢問進度。"
        />
        <ol className="mt-12 space-y-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition hover:shadow-md md:p-7"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-coffee text-sm font-bold text-cream">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-coffee">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 四種課程類型卡 */
export function EnrollmentPlans() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          label="課程介紹"
          title="四種線上課程類型"
          description="從學術課程到成人英文，由澳洲在地師資針對不同學習目標量身規劃。"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded-3xl border border-border bg-card p-7 transition hover:shadow-md"
            >
              <span className="inline-flex w-fit rounded-full bg-coffee/10 px-3 py-1 text-xs font-bold text-coffee">
                {p.level}
              </span>
              <h3 className="mt-4 text-xl font-bold text-foreground">{p.name}</h3>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 收費方式：價目表 PDF 下載卡 */
export function EnrollmentPricing() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          label="收費方式"
          title="線上課程收費方式"
          description="依課程類型以堂計費，可購買堂數方案，沒有強制綁約，詳細費用請下載價格表。"
        />
        <div className="mx-auto mt-12 max-w-3xl rounded-[2rem] bg-coffee/10 p-1">
          <div className="flex flex-col items-center gap-6 rounded-[1.75rem] border border-coffee/20 bg-card p-8 shadow-sm md:flex-row md:p-10">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-coffee/10 bg-cream">
              <FileDown className="h-8 w-8 text-coffee" strokeWidth={1.6} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-coffee">下載最新課程價格表</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                各課程的堂數方案與收費方式都整理在價格表裡，費用如有調整會以最新版本為準。
              </p>
            </div>
            <a
              href={PRICING_PDF}
              target="_blank"
              rel="noopener noreferrer"
              download="實聿課程價格表.pdf"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-coffee px-7 py-3.5 text-base font-medium text-primary-foreground shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-coffee/90 hover:shadow-lg"
            >
              <FileDown className="h-4 w-4" />
              下載 PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 上課須知：三張說明卡 */
export function EnrollmentNotes() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading label="上課須知" title="開課前，家長可以先知道" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {NOTES.map((n) => (
            <div key={n.title} className="rounded-2xl border border-border bg-card p-7 transition hover:shadow-md">
              <n.icon className="h-7 w-7 text-coffee" strokeWidth={1.6} />
              <h3 className="mt-4 text-lg font-bold text-coffee">{n.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{n.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
