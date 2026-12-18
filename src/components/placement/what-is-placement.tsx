import { HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section";

const ITEMS = [
  {
    icon: Users,
    title: "真實插班，不是遊學團",
    desc: "孩子實際進入澳洲當地中小學的班級，和當地學生一起上課，全天沉浸在英語環境中。",
  },
  {
    icon: ShieldCheck,
    title: "適合什麼樣的孩子",
    desc: "一般建議小學三年級以上、具備基本生活自理能力。英文程度不是絕對門檻，許多學校提供英文輔導支援。",
  },
  {
    icon: HeartHandshake,
    title: "家長可以陪讀",
    desc: "針對年齡較小的孩子，我們協助說明陪讀安排與住宿選項，包含寄宿家庭的媒合與確認。",
  },
];

/** 什麼是中小學插班：三張說明卡 */
export function WhatIsPlacement() {
  return (
    <section id="what" className="scroll-mt-24 bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          label="服務介紹"
          title="什麼是中小學插班？"
          description="插班是讓孩子進入澳洲當地學校的真實班級上課，從兩週的短期體驗到一學期以上的長期就讀都能安排。"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-8 transition hover:shadow-md"
            >
              <div className="inline-flex rounded-xl bg-cream p-3">
                <item.icon className="h-6 w-6 text-coffee" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
