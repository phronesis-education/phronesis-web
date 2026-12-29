import type { Article } from "@/lib/articles";
import cover from "@/assets/articles/nossal-high-experience/cover.jpg";

// TODO: 考試五科是作者 2020 年應考時的舊制，現在是三項（https://selectiveentry.acer.org/vic/exam-day），之後更新時確認
export const nossalHighExperience: Article = {
  slug: "nossal-high-experience",
  title: "澳洲菁英公校 Nossal High School 入學考分享：準備技巧與就讀心得",
  category: "菁英公校",
  date: "2026-08-30",
  excerpt:
    "由實際就讀的學生視角，分享 Nossal High 入學考的高分錄取關鍵，與在校的真實就讀體驗。",
  cover: {
    src: cover,
    alt: "Nossal High School 校舍外觀，灰色屋頂與黃綠色外牆",
  },
  blocks: [
    { type: "h2", text: "菁英中學入學考內容是什麼？" },
    {
      type: "ul",
      items: [
        "**閱讀推理（Reading Reasoning）：** 選擇題，閱讀文章後回答理解題",
        "**數學推理（Mathematical Reasoning）：** 選擇題，以文字敘述為主的數學題",
        "**語文能力（Verbal General Ability）：** 選擇題，邏輯、詞彙相關題目",
        "**數量能力（Quantitative General Ability）：** 選擇題，數字規律、邏輯推理、找出缺漏數字等",
        "**寫作（Writing）：** 在時間限制內完成一篇作文",
      ],
    },
    { type: "h2", text: "我的經驗分享：在 Nossal 上學的感覺" },
    {
      type: "p",
      text: "我原本就讀於 Casey Grammar 私立學校，2020 年考試後，進入了 Nossal High School 就讀。",
    },
    {
      type: "p",
      text: "最初，Nossal 的老師和迎新計劃大大地幫助我順利適應新校園。學校安排的**導師制度**和**小組支持系統**，讓我們很快就能適應新的學習方式，也認識了同儕、找到歸屬感。",
    },
    {
      type: "p",
      text: "在這裡，老師不只是「教課」，更像是引導者和榜樣。他們讓我們**自己去思考、解決問題**，而不是把答案直接告訴我們。也多虧於此，我逐漸培養出**獨立學習**的能力。",
    },
    {
      type: "callout",
      text: "菁英中學最大的不同就是：更**強調自律和自主**。沒有人會一直盯著你，你必須自己規劃時間、自己承擔責任。這也是我最珍貴的收穫，它幫助我在進入大學前就養成了獨立的學習習慣。",
    },
    { type: "h2", text: "入學考準備技巧" },
    {
      type: "ul",
      items: [
        "**大量模擬考：** 在時間壓力下反覆練習，並針對自己的弱點加強。",
        "**作文：** 我會在限時內寫作，再交給老師修改。老師給的回饋很嚴厲，但卻成為我快速進步的關鍵。",
        "**數學：** 不斷做題，熟能生巧。",
      ],
    },
    {
      type: "p",
      text: "用三句話來總結我的建議，那就是：**謙虛、持之以恆、享受過程**。",
    },
    {
      type: "ul",
      items: [
        "勇於挑戰自己的弱點，承認「自己還有不足」，比一直強調「我已經很厲害」更重要。",
        "準備考試就像跑馬拉松，靠的是長期累積，而不是最後突擊。",
        "考試不應該是終點，而是新階段的開始。真正能持續發光的同學，靠的不是壓力，而是對學習的熱情。",
      ],
    },
  ],
};
