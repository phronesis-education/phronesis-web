import { Building2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/section";

const CITIES = [
  {
    name: "雪梨 Sydney",
    desc: "澳洲最大城市，學校選擇多元，從公立到知名私立學校都有，生活機能便利。",
  },
  {
    name: "墨爾本 Melbourne",
    desc: "連年獲選宜居城市，教育資源豐富、藝文氣息濃厚，也是實聿的起家城市。",
  },
  {
    name: "阿德萊德 Adelaide",
    desc: "生活費與物價親民，教育品質優異、環境安全悠閒，是低年齡孩子插班的熱門選擇。",
  },
  {
    name: "布里斯本 Brisbane",
    desc: "氣候溫暖宜人，昆士蘭州公立學校體系完善，對國際學生相當友善。",
  },
];

/** 插班城市：四張城市卡 */
export function Cities() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          label="插班城市"
          title="四大城市，都有我們的足跡"
          description="依孩子的個性與家庭的需求，選擇最適合的城市與學校。"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CITIES.map((city) => (
            <div
              key={city.name}
              className="rounded-2xl border border-border bg-card p-7 transition hover:shadow-md"
            >
              <div className="inline-flex rounded-xl bg-cream p-3">
                <Building2 className="h-6 w-6 text-coffee" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{city.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{city.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
