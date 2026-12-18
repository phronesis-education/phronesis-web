import Image, { type StaticImageData } from "next/image";
import { LineButton } from "./line-button";

/** 內頁共用：頁首 Hero（標籤＋大標＋簡介＋LINE CTA＋右側插畫） */
export function PageHero({
  label,
  title,
  highlight,
  description,
  image,
  imageAlt,
  imageWidthClass = "w-44 lg:w-56",
  titleNowrap,
  withCta = true,
}: {
  label: string;
  title: string;
  highlight?: string;
  description: string;
  image?: StaticImageData;
  imageAlt?: string;
  imageWidthClass?: string;
  titleNowrap?: boolean;
  /** 是否顯示 LINE 按鈕，預設顯示 */
  withCta?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background to-cream">
      <div
        className={`mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:py-20 ${
          image ? "md:grid-cols-[1fr_auto]" : ""
        }`}
      >
        <div>
          <span className="inline-block rounded-full bg-cream px-4 py-1.5 text-sm font-medium text-coffee">
            {label}
          </span>
          <h1
            className={`mt-6 text-balance text-4xl font-bold leading-tight text-foreground md:text-5xl ${
              titleNowrap ? "whitespace-nowrap" : ""
            }`}
          >
            {title}
            {highlight ? <span className="text-coffee">{highlight}</span> : null}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{description}</p>
          {withCta ? <LineButton variant="coffee" className="mt-8" /> : null}
        </div>
        {image ? (
          <div className="pointer-events-none mx-auto hidden select-none lg:block">
            <Image src={image} alt={imageAlt ?? ""} className={`h-auto ${imageWidthClass}`} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
