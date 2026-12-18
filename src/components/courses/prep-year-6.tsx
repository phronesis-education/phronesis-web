import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import decorBook from "@/assets/decor/book.png";
import decorStar from "@/assets/decor/star.png";
import { SectionHeading } from "@/components/shared/section";

const HIGHLIGHTS = [
  { bold: "Phonics + 文法強化", rest: "，打好拼讀與句子架構基礎" },
  { bold: "故事書 + Excel Workbooks", rest: "，讓孩子愛上閱讀，自然學會寫作" },
  { bold: "澳洲 NAPLAN 標準評量", rest: "，確保詞彙、句型、表達力全面進步" },
  { bold: "當地中小學老師 1對1 專業指導", rest: "，提升聽說讀寫綜合能力" },
];

const MATERIALS = [
  {
    icon: decorBook,
    name: "ABC Reading Eggs",
    desc: "是一套專為兒童設計的閱讀與語言學習教材，透過系統化的閱讀、寫作與文法訓練，幫助學齡前兒童建立良好的語言基礎。",
  },
  {
    icon: decorStar,
    name: "Excel Reading Workbook",
    desc: "閱讀不僅是解碼文字的過程，更是理解、分析與批判性思考的訓練。Excel Reading Workbook 透過多種文章類型，搭配循序漸進的理解練習，引導學生一步步建立閱讀策略，全面提升閱讀素養與思辨能力。",
  },
];

/** 課程重點：四項勾選清單 */
export function PrepHighlights() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          label="課程重點"
          title="這門課帶孩子學什麼？"
          description="針對 Prep 到 Year 6 的孩子設計，從拼讀基礎到閱讀寫作，對標澳洲當地課綱與 NAPLAN 評量標準。"
        />
        <ul className="mx-auto mt-12 max-w-2xl space-y-5">
          {HIGHLIGHTS.map((h) => (
            <li
              key={h.bold}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition hover:shadow-md md:p-6"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
              <p className="text-base leading-relaxed text-foreground md:text-lg">
                <span className="font-bold">{h.bold}</span>
                {h.rest}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 教材介紹：兩張教材卡 */
export function PrepMaterials() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          label="教材介紹"
          title="課堂上使用的教材"
          description="選用澳洲當地學校也在使用的教材，讓孩子的學習內容與當地課堂無縫接軌。"
        />
        <div className="mt-12 space-y-6">
          {MATERIALS.map((m) => (
            <div
              key={m.name}
              className="flex flex-col items-start gap-6 rounded-3xl border border-caramel/15 bg-card/70 p-7 transition hover:shadow-md sm:flex-row md:p-10"
            >
              <Image
                src={m.icon}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="h-20 w-auto shrink-0 select-none object-contain md:h-24"
              />
              <div>
                <h3 className="text-xl font-bold text-coffee md:text-2xl">{m.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
