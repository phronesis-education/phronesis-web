# 實聿國際教育官網

Phronesis Education 的正式官網，從 Lovable 設計稿搬移到 Next.js。

## 溝通規則
- 一律用繁體中文回覆，不要用簡體中文
- 任何輸出都不要用破折號（——）
- 有不確定要不要保留的頁面或內容，先問我，不要自己決定

## 技術
- Next.js 16（App Router、Cache Components）、React 19、Tailwind CSS v4、lucide-react
- 套件管理一律用 npm，不要用 bun、yarn 或 pnpm
- 改 Next.js 相關程式前，先查 node_modules/next/dist/docs/ 裡的官方文件，這個版本有不少新寫法

## 指令
- 開發：npm run dev
- 建置：npm run build
- 檢查：npm run lint

## 設計原稿
- Lovable 設計稿在 ../web-design-read-only（TanStack Start 專案）
- 只讀不改，所有修改都做在本專案
- 搬頁面時照 README.md 的「從 Lovable 搬頁面的對照表」
- 原稿裡 .asset.json 結尾的圖片放在 Lovable CDN，本機讀不到，遇到時告訴我

## 專案結構
- src/app/：路由，一個資料夾一個網址
- src/components/layout/：Header、Footer
- src/components/shared/：共用元件（CTABand、PageHero、SectionHeading、LineButton、WaveDivider）
- src/components/home/：首頁各區塊
- src/lib/site-config.ts：LINE 連結、主選單、社群連結
- src/content/articles/：文章內容，一篇一個檔案，檔名就是網址
- src/lib/articles.ts：文章型別與清單（新增文章要加進清單，順序就是列表順序）
- src/assets/articles/：文章圖片，一篇一個資料夾
- src/assets/：圖片素材

## 寫程式的規則
- 所有「加 LINE」按鈕都用 <LineButton />，不要自己寫 <a href={LINE_URL}>
- Header 和 Footer 已經在 layout.tsx，頁面裡不要再放
- 圖片用 next/image，只設寬度時加 h-auto
- 有 useState、onClick、useEffect 的元件，檔案最上面加 "use client"
- 首頁數據、家長評價、價格這些內容不要自己編，標 TODO 讓我確認
- 實聿沒有「15 年經驗」，原稿的「15 年以上經驗／代辦經驗」是模板文字，全站任何地方（含 metadata）都不能出現
- 年級範圍一律用「~」，例如 Prep ~ Year 6、Year 10 ~ Year 12，不用「-」

## 每次完成一個段落
1. 跑 npm run build 和 npm run lint，兩個都要通過
2. 告訴我改了哪些檔案、要我確認畫面的地方
3. 我確認後再 commit，commit 訊息用繁體中文
