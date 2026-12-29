import type { Article } from "@/lib/articles";
import curriculumThemes from "@/assets/articles/australia-primary-school/curriculum-themes.png";
import prisonShip from "@/assets/articles/australia-primary-school/prison-ship-teaching-aids.png";
import projectBasedLearning from "@/assets/articles/australia-primary-school/project-based-learning.png";
import legIrons from "@/assets/articles/australia-primary-school/vocabulary-leg-irons.png";

// TODO: 四張教學圖片來自第三方（來源標在圖上），上線前確認授權
export const australiaPrimarySchool: Article = {
  slug: "australia-primary-school",
  title: "澳洲小學怎麼教？和台灣差在哪？",
  category: "澳洲小學",
  date: "2026-09-20",
  excerpt:
    "在地註冊老師的深度觀察：澳洲小學的上課方式、功課量與評量和台灣大不同，這篇帶你了解孩子會經歷什麼。",
  blocks: [
    { type: "p", text: "**來自老師的親身觀察**" },
    { type: "h2", text: "如果想讓孩子來澳洲讀書，什麼時候最適合？" },
    {
      type: "callout",
      text: "這問題沒有標準答案，但我的經驗是：**越早準備其實越輕鬆**。",
    },
    {
      type: "p",
      text: "我自己也走過「台灣教育 → 澳洲教育」的轉變，後來在墨爾本當了老師，研究過不同年級的課程，也幫不少家庭規劃過孩子的學習路線。",
    },
    {
      type: "p",
      text: "高年級才想來澳洲讀書的學生，可能剛抵達就要面對 VCE（維多利亞州的高中考試，相當於台灣的學測），壓力超大。",
    },
    {
      type: "p",
      text: "如果有計畫讓孩子來澳洲，小學或國中過來會適應得比較好。",
    },
    {
      type: "p",
      text: "但問題來了：**澳洲的小學，到底怎麼教？和台灣有什麼不同？**",
    },
    { type: "h2", text: "學習方式" },
    {
      type: "table",
      caption: "台灣與墨爾本小學的學習方式比較",
      head: ["地區", "學習方式"],
      rows: [
        ["**台灣**", "老師講解，學生抄筆記、背重點、準備考試。"],
        ["**墨爾本**", "探究式學習，學生主動提問、合作實踐、動手做。"],
      ],
    },
    { type: "h2", text: "墨爾本小學學習方式" },
    { type: "h3", text: "1. 探究式學習（Inquiry-Based Learning）" },
    {
      type: "p",
      text: "舉個例子，台灣小學上自然課：老師講解「什麼是太陽能？」，學生大多在課堂中抄筆記、準備考試。澳洲小學的課堂則是先問：「如果沒有電，你會怎麼解決生活問題？」讓學生自己想辦法，可能去設計一個太陽能燈，最後做簡報或寫報告。",
    },
    {
      type: "image",
      src: projectBasedLearning,
      alt: "英文流程圖：傳統教學依序為講課、活動、小考、複習、考試，最後加上專題；專題式學習則從專題任務開始，經過活動、討論、製作與反思，最後以成果發表結束",
      caption: "傳統和 Project Based 的教學方式比較",
    },
    { type: "h3", text: "2. 跨學科學習" },
    {
      type: "p",
      text: "孩子在小學階段就會接觸到文科與理科並重的課程內容，同時，學校非常重視培養學生的溝通合作能力、自主學習精神，讓孩子在各學科知識之外，發展團隊合作與解決問題的技能。",
    },
    {
      type: "image",
      src: curriculumThemes,
      alt: "英文概念圖：個人關注與社會、世界關注的交集形成課程主題，並結合知識與民主、尊嚴、多元等概念",
      caption: "澳洲的民主課綱設計",
    },
    { type: "h3", text: "3. STEM 教育（科學、科技、工程、數學）" },
    {
      type: "p",
      text: "不少學校從低年級就開設 STEM 課程，由專科老師帶學生進實驗室做實驗、參加機器人競賽、學寫程式等。這和台灣的「理化課」不同，這裡更注重動手做，從失敗中學習。",
    },
    { type: "h2", text: "教學方式" },
    {
      type: "p",
      text: "澳洲的小學課堂氛圍較為活潑，以**學生參與**為主。教師通常沒有固定的課本可以照本宣科，而是**根據課綱自訂教材和活動**。",
    },
    {
      type: "image",
      src: legIrons,
      alt: "英文單字學習單，以 leg-irons（腳鐐）為例，寫出定義、同義詞與例句，並附上圖片",
      caption: "歷史課中的單字學習",
    },
    {
      type: "image",
      src: prisonShip,
      alt: "監獄船主題的教具，包含手銬、士兵、監獄船、錫杯、銼刀與手帕，旁邊貼有英文單字卡",
      caption: "監獄船歷史事件的教具",
    },
    { type: "h3", text: "為什麼學生上課不是坐在桌子前？" },
    {
      type: "p",
      text: "澳洲小學的課堂氛圍比台灣更輕鬆。很多時候，老師會讓學生坐在地毯區討論，或分組進行不同的學習活動。舉例而言，一堂數學課可能是這樣的：",
    },
    {
      type: "ol",
      items: [
        "**地毯時間：**老師引導大家思考問題，例如「如果你有 10 塊錢，你能買什麼？」",
        "**小組活動：**學生去不同學習站，有的做數學遊戲，有的玩計數積木，有的寫解題步驟。",
        "**分享討論：**最後，每組學生分享學到的東西，老師再補充重點。",
      ],
    },
    { type: "h3", text: "課後作業" },
    {
      type: "p",
      text: "墨爾本小學生的課後作業量也比台灣少，一般小學一年級的作業可能是每天讀一本書（Home Reader）、每週練寫 20 個單字、完成兩頁數學練習。",
    },
    {
      type: "p",
      text: "如果孩子真的忘了寫，老師通常不會責備，因為學校的**重點是學習，而不是寫作業的數量**。",
    },
    {
      type: "callout",
      text: "**澳洲小學評量方式以平時表現、學習歷程、專題作業為主，更重視孩子的成長，而不是一次考試的分數。**",
    },
    { type: "h2", text: "家長該怎麼調整心態？" },
    { type: "p", text: "台灣家長在面對澳洲小學時，需要調整幾個觀念：" },
    { type: "h3", text: "1. 學習不是考高分，而是學會思考" },
    {
      type: "p",
      text: "孩子在這裡不會每天考試、寫大量功課，但他們會學會如何解決問題、如何表達自己的想法。",
    },
    { type: "h3", text: "2. 家長不用簽聯絡簿，但可以參與學校活動" },
    {
      type: "p",
      text: "澳洲學校鼓勵家長當志工，例如課堂閱讀協助、校外教學陪同等，這是認識學校和老師的好機會。",
    },
    { type: "h3", text: "3. 學校希望孩子獨立，家長不要過度干涉" },
    {
      type: "p",
      text: "澳洲老師不會幫孩子整理書包、不會天天提醒作業，因為這是孩子該學習的責任。家長要學會放手，讓孩子自己管理時間和學習。",
    },
  ],
};
