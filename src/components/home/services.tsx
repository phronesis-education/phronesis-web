import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import decorBook from "@/assets/decor/book.png";
import decorFlag from "@/assets/decor/flag.png";
import decorTram from "@/assets/decor/tram.png";
import { Eyebrow, SectionTitle } from "@/components/shared/section";

const STAGES = [
  {
    icon: decorBook,
    href: "/courses",
    title: "1對1 銜接課程 / 入學面試準備",
    subtitle: "還沒出發，先讓孩子的英文與學力跟上澳洲課堂。",
    points: ["Prep ～ Year 12 線上學科輔導", "私校入學與獎學金備考", "NAPLAN 與英文銜接"],
  },
  {
    icon: decorFlag,
    href: "/placement",
    title: "中小學插班 / 短期遊學",
    subtitle: "選校、文件、簽證一次搞定，家長不用自己摸索。",
    points: ["公私立學校精準媒合", "簽證與申請文件輔導", "升學訪校全程陪同"],
  },
  {
    icon: decorTram,
    // Lovable 原稿連到 /placement，這張卡講的是在地管家，改連到 /concierge
    href: "/concierge",
    title: "墨爾本在地管家",
    subtitle: "抵澳不是結束，落地後的生活我們繼續陪著走。",
    points: ["開學日、親師會全程陪同", "日常就醫與急難支援", "才藝班媒合與成績解析"],
  },
];

export function Services() {
  return (
    <section className="bg-[#F7F2E7] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <Eyebrow>Services</Eyebrow>
          <SectionTitle>我們的服務</SectionTitle>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            出發前的銜接準備、申請期的插班與簽證規劃，以及抵達澳洲後的在地生活支持
            每個階段都有實聿陪著你走！
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STAGES.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group flex flex-col rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-coffee/10 md:p-8"
            >
              <Image
                src={s.icon}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="h-16 w-auto select-none object-contain object-left md:h-20"
              />
              <h3 className="mt-5 text-xl font-bold text-foreground transition group-hover:text-coffee md:text-2xl">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.subtitle}</p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                {s.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-coffee" />
                    {point}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-coffee transition group-hover:gap-2">
                了解更多
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
