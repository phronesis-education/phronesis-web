import Image from "next/image";
import decorStarNew from "@/assets/decor/star-new.png";
import { FAQItem } from "@/components/shared/faq-item";
import { DECOR, Eyebrow, LearnMoreLink, SectionTitle } from "@/components/shared/section";

const QUESTIONS = [
  {
    q: "孩子幾歲適合去澳洲中小學遊學或插班？",
    a: "一般建議小學三年級以上、具備基本生活自理能力會更順利。我們會依據孩子的成熟度、英文程度與家庭狀況給予個別建議。",
  },
  {
    q: "英文程度不夠，可以申請嗎？",
    a: "澳洲許多中小學接受不同程度的國際學生，部分學校會提供英文輔導課程（ELICOS）。我們會幫孩子評估並選擇最合適的入學路徑。",
  },
  {
    q: "費用大概是多少？",
    a: "費用依學校公立或私立、就讀週數與所在城市而異。我們會在諮詢時提供透明報價，並協助規劃符合預算的方案。",
  },
  {
    q: "家長可以陪讀嗎？",
    a: "可以。針對年齡較小的孩子，我們會說明陪讀簽證（如適用）與住宿安排，並協助家長規劃陪同行程。",
  },
];

export function FAQPreview() {
  return (
    <section className="relative isolate overflow-x-clip bg-[#F7F2E7] py-12 md:py-16">
      <div className="relative mx-auto max-w-3xl px-4">
        {/* 星星固定在問答卡片區的左右外側，兩邊留白夠（xl 以上）才顯示 */}
        <Image
          src={decorStarNew}
          alt=""
          aria-hidden="true"
          className={`${DECOR} left-full top-0 ml-6 hidden w-[154px] xl:block`}
        />
        <Image
          src={decorStarNew}
          alt=""
          aria-hidden="true"
          className={`${DECOR} left-full top-[140px] ml-28 hidden w-[92px] xl:block`}
        />
        <Image
          src={decorStarNew}
          alt=""
          aria-hidden="true"
          className={`${DECOR} bottom-16 right-full mr-6 hidden w-[154px] xl:block`}
        />
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <SectionTitle>家長最常問的問題</SectionTitle>
        </div>
        <div className="mt-10 space-y-4">
          {QUESTIONS.map((item) => (
            <FAQItem key={item.q} question={item.q} answer={item.a} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <LearnMoreLink href="/faq" />
        </div>
      </div>
    </section>
  );
}
