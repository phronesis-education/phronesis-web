import type { Article } from "@/lib/articles";

// TODO: 上線前必須確認「國際學生可以申請嗎？」：維州政府規定付國際學費的學生不能報考，和圖卡內容相反
// https://www.vic.gov.au/selective-entry-high-schools
// TODO: 報名時間、考試科目、報考人數照圖卡，和 2027 年官方資料不同，待確認後更新
export const melbourneSelectiveSchools: Article = {
  slug: "melbourne-selective-schools",
  title: "認識墨爾本的 Selective School 菁英公校",
  category: "菁英公校",
  date: "2026-09-03",
  excerpt:
    "免高額私校學費的頂級教育選擇！墨爾本四所菁英公校的入學方式、考試內容與適合的孩子，這篇一次說明。",
  blocks: [
    { type: "p", text: "**澳洲也有「明星高中」制度？**" },
    { type: "h2", text: "Selective School 有什麼特色？" },
    {
      type: "ul",
      items: [
        "競爭激烈且入學門檻高，需通過嚴格的選拔考試申請入學",
        "學風、課程設計、學習氛圍與一般的公立學校不同",
      ],
    },
    { type: "h2", text: "墨爾本的四所 Selective Schools" },
    { type: "h3", text: "1. Melbourne High School（男校）" },
    {
      type: "p",
      text: "維多利亞州歷史最悠久的菁英男校，創校超過百年，**學術成績年年位居全州頂尖**，VCE 高分學生比例驚人",
    },
    { type: "h3", text: "2. Mac.Robertson Girls' High School（女校）" },
    {
      type: "p",
      text: "**以數理與寫作見長**，是許多女孩的第一志願，被譽為「全澳最聰明的女孩聚集地」之一",
    },
    { type: "h3", text: "3. Nossal High School（男女合校）" },
    {
      type: "p",
      text: "建校時間較短但名譽快速積累，被視為新一代菁英學校代表，強調**批判性思維與創造力**",
    },
    { type: "h3", text: "4. Suzanne Cory High School（男女合校）" },
    {
      type: "p",
      text: "四所 Selective School 中最年輕的學校，教學品質持續提升、穩定發展，對學生照顧較細緻，**適合逐步適應高強度課程的學生**",
    },
    { type: "h2", text: "入學流程與考試內容" },
    {
      type: "table",
      caption: "Selective School 入學流程與考試內容",
      head: ["項目", "說明"],
      rows: [
        ["**招收對象**", "Year 8 學生參加考試，錄取後從 Year 9 開始就讀"],
        ["**報名時間**", "每年約 2 月至 3 月"],
        ["**考試時間**", "5 月或 6 月，考試由州政府統一舉辦"],
        [
          "**考試科目**",
          "・閱讀理解（Reading）\n・數學推理（Mathematical Reasoning）\n・抽象邏輯（Thinking Skills）\n・英文寫作（包括敘事與說理文）",
        ],
      ],
    },
    {
      type: "callout",
      text: "考試由 ACER 命題，難度高、競爭激烈，每年報考人數超過 4000 人，錄取名額僅幾百位。",
    },
    { type: "h2", text: "國際學生可以申請嗎？" },
    { type: "p", text: "可以，但須符合以下條件：" },
    {
      type: "ul",
      items: [
        "持有合法學生簽證（如 500 簽證）",
        "英文能力建議擁有 AEAS 成績或同等程度",
        "額外申請文件與程序需依各校規定辦理",
      ],
    },
    {
      type: "callout",
      text: "若孩子目前還在台灣，我們通常會建議先來墨爾本插班一段時間，熟悉語言與學習環境，再進一步準備考試。",
    },
    { type: "h2", text: "適合什麼樣的孩子？" },
    {
      type: "ul",
      items: [
        "自律、能主動規劃時間",
        "對學習有興趣，願意接受挑戰",
        "能夠承受一定的壓力",
        "英文理解與書寫能力已達中高水準",
      ],
    },
    { type: "h2", text: "如果沒考上，還有其他選擇嗎？" },
    {
      type: "p",
      text: "墨爾本也有許多提供 Accelerated Program（加速課程）的公立中學，如：",
    },
    {
      type: "ul",
      items: [
        "**Balwyn High School**",
        "**Glen Waverley Secondary College**",
        "**Box Hill High School**",
        "**University High School**",
      ],
    },
    {
      type: "p",
      text: "這些學校也會針對能力超前的學生開設進階課程，學習氣氛也很積極，是非常不錯的選擇。",
    },
    {
      type: "p",
      text: "但也要注意這些學校的學習競爭較強，功課壓力會比較大喔！",
    },
    { type: "h2", text: "我們怎麼協助家長與孩子？" },
    {
      type: "p",
      text: "在**實聿**，我們並不希望只協助家長選校或填表，而是陪著家長一起思考：",
    },
    {
      type: "ul",
      items: [
        "孩子的性格與學習方式適合什麼樣的環境？",
        "現在的英文程度，離 Selective School 考試還差多少？",
        "需不需要先透過插班適應，再報考學校？",
        "如果沒考上，第二選項會是什麼？",
      ],
    },
    {
      type: "p",
      text: "我們會根據孩子的情況，提供一套**實際可行的規劃路線與備考安排**，讓孩子與家長在不同階段都不會感到迷惘。",
    },
  ],
};
