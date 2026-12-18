import { BookOpen, GraduationCap, PenLine } from "lucide-react";
import { SectionHeading } from "@/components/shared/section";

const COURSES = [
  {
    icon: BookOpen,
    title: "兒童英語奠基班",
    desc: "適合小學階段的孩子，以故事與對話建立聽說能力，培養語感與學習興趣。",
  },
  {
    icon: GraduationCap,
    title: "中學銜接課程",
    desc: "銜接澳洲中學課堂所需的學術英語，從閱讀理解到口語表達全面準備。",
  },
  {
    icon: PenLine,
    title: "寫作與表達班",
    desc: "從句子到段落再到完整文章，逐步建立邏輯寫作與批判思考能力。",
  },
];

/** 課程介紹：三張課程卡 */
export function CourseIntro() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          label="課程介紹"
          title="依孩子的程度，安排最適合的起點"
          description="所有課程皆為線上進行，由老師針對孩子的需求與程度設計，不套模板、不照本宣科。"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-8 transition hover:shadow-md"
            >
              <div className="inline-flex rounded-xl bg-cream p-3">
                <c.icon className="h-6 w-6 text-coffee" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
