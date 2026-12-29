import Image from "next/image";
import type { ArticleBlock } from "@/lib/articles";

/** 把 **文字** 轉成粗體 */
function RichText({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-coffee">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="pt-4 text-2xl font-bold text-foreground">{block.text}</h2>;
    case "h3":
      return <h3 className="pt-2 text-lg font-bold text-foreground">{block.text}</h3>;
    case "p":
      return (
        <p className="text-base leading-loose text-foreground/90">
          <RichText text={block.text} />
        </p>
      );
    case "callout":
      return (
        <p className="rounded-xl border-l-4 border-caramel bg-cream px-5 py-4 text-base leading-loose text-foreground/90">
          <RichText text={block.text} />
        </p>
      );
    case "note":
      return (
        <p className="text-sm leading-relaxed text-muted-foreground">
          <RichText text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List
          className={`${block.type === "ul" ? "list-disc" : "list-decimal"} space-y-2 pl-6 text-base leading-loose text-foreground/90 marker:font-bold marker:text-caramel`}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "image":
      // 圖片不放大超過原始寬度，避免變模糊
      return (
        <figure>
          <Image
            src={block.src}
            alt={block.alt}
            sizes={`(min-width: 768px) ${Math.min(block.src.width, 736)}px, 100vw`}
            style={{ maxWidth: block.src.width }}
            className="mx-auto h-auto w-full rounded-xl border border-border"
          />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">
            {block.caption}
          </figcaption>
        </figure>
      );
    case "table":
      // 手機改成一列一張卡片，不用左右滑動
      return (
        <table className="block w-full text-left text-base leading-relaxed text-foreground/90 md:table md:border-collapse">
          <caption className="sr-only">{block.caption}</caption>
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr>
              {block.head.map((cell) => (
                <th
                  key={cell}
                  scope="col"
                  className="border border-border bg-cream px-4 py-3 font-bold text-coffee"
                >
                  {cell || <span className="sr-only">項目</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block space-y-4 md:table-row-group">
            {block.rows.map((row) => (
              <tr
                key={row[0]}
                className="block overflow-hidden rounded-xl border border-border bg-card md:table-row"
              >
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th
                      key={i}
                      scope="row"
                      className="block bg-cream px-4 py-3 font-medium md:table-cell md:w-[30%] md:border md:border-border md:bg-transparent"
                    >
                      <RichText text={cell} />
                    </th>
                  ) : (
                    <td
                      key={i}
                      className="block whitespace-pre-line px-4 py-3 md:table-cell md:border md:border-border"
                    >
                      {row.length > 2 && (
                        <span className="block text-sm text-muted-foreground md:hidden">
                          {block.head[i]}
                        </span>
                      )}
                      <RichText text={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

/** 文章內文：段落、標題、清單、重點框、圖片、表格 */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="mt-10 space-y-6">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}
