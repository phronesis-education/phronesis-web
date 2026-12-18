import Image, { type StaticImageData } from "next/image";
import methodIcon1 from "@/assets/method-icon-1.png";
import methodIcon2 from "@/assets/method-icon-2.png";
import methodIcon3 from "@/assets/method-icon-3.png";
import methodIcon4 from "@/assets/method-icon-4.png";
import { SectionHeading } from "@/components/shared/section";
import { ServiceNotebook } from "./service-notebook";

const METHODS = [
  {
    icon: methodIcon1,
    title: "語言沉浸",
    body: "全程以英語授課與互動，讓孩子在自然的對話情境中累積聽說能力，而不是死背單字與文法。",
  },
  {
    icon: methodIcon2,
    title: "故事導入",
    body: "以故事作為每堂課的起點，從閱讀與討論延伸到字彙、句型與表達，讓語言跟著情節一起記住。",
  },
  {
    icon: methodIcon3,
    title: "寫作與表達練習",
    body: "從句子到段落，逐步練習把想法寫清楚、說明白，並由老師逐篇回饋與修正。",
  },
  {
    icon: methodIcon4,
    title: "批判性思維訓練",
    body: "透過提問與討論，引導孩子檢視理由、比較不同觀點，練習說出「為什麼」，而不只是記住答案。",
  },
];

/** 對話泡泡：圖示在左或右，泡泡尾巴指向圖示 */
function MethodBubble({
  icon,
  side,
  title,
  body,
}: {
  icon: StaticImageData;
  side: "left" | "right";
  title: string;
  body: string;
}) {
  const isLeft = side === "left";
  return (
    <div className={`flex items-end gap-3 ${isLeft ? "" : "flex-row-reverse"}`}>
      <Image
        src={icon}
        alt=""
        aria-hidden="true"
        className="h-14 w-14 shrink-0 object-contain"
      />
      <div
        className={`relative flex-1 rounded-[1.75rem] border border-coffee/15 bg-card px-6 py-5 shadow-sm md:px-7 md:py-6 ${
          isLeft ? "rounded-bl-[0.6rem]" : "rounded-br-[0.6rem]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute bottom-7 h-4 w-4 rotate-45 bg-card ${
            isLeft
              ? "-left-2 border-b border-l border-coffee/15"
              : "-right-2 border-r border-t border-coffee/15"
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute bottom-6 h-6 w-[3px] bg-card ${isLeft ? "left-0" : "right-0"}`}
        />
        <h3 className="text-lg font-bold text-coffee md:text-xl">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{body}</p>
      </div>
    </div>
  );
}

/** 教學方式（對話泡泡）＋配套服務（聯絡簿） */
export function MethodAndSupport() {
  // overflow-x-clip：筆記本旁的鉛筆在卡片外側，避免窄螢幕出現左右捲軸
  return (
    <section className="overflow-x-clip bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          label="教學方式"
          title="實聿的老師怎麼教？"
          description="每堂課我們都只問一個問題：這堂課對這個學生有沒有實質幫助？「讓學生自然地學、真正地懂」是我們的核心精神。"
        />
        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-6 md:gap-8">
          {METHODS.map((m, i) => (
            <MethodBubble
              key={m.title}
              icon={m.icon}
              side={i % 2 === 0 ? "left" : "right"}
              title={m.title}
              body={m.body}
            />
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading
            label="配套服務"
            title="配套服務與支援"
            description="光上一堂好課還不夠。讓家長真正安心的，是孩子能循序漸進、有專人陪同學習。"
          />
          <ServiceNotebook />
        </div>
      </div>
    </section>
  );
}
