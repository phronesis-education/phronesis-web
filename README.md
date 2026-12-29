# 實聿國際教育官網（Next.js）

設計稿來源：Lovable 專案「Phronesis v1」。這個 repo 是正式網站，Lovable 只當設計參考。

技術：Next.js 16（App Router、Cache Components）、React 19、Tailwind CSS v4、lucide-react、npm。

## 第一次啟動

1. 安裝並啟動
   ```bash
   npm install
   npm run dev
   ```
   打開 http://localhost:3000

2. **圖片素材**
   `src/assets/` 已經是 Lovable 的真正圖片，路徑跟原稿一樣，程式碼可以直接 import。
   原稿裡還有一些目前沒用到的版本沒有搬過來，之後搬頁面需要時再從原稿複製：
   ```bash
   cp ../web-design-read-only/src/assets/<檔名> src/assets/<檔名>
   ```
   原稿裡 `.asset.json` 結尾的素材放在 Lovable CDN，本機讀不到，要從 Lovable 預覽網站另外下載。

3. 上線前確認可以 build
   ```bash
   npm run build
   npm run lint
   ```

## 資料夾結構

```text
src/
├─ app/                      路由（一個資料夾一個網址）
│  ├─ layout.tsx             全站外框：字體、metadata、Header、Footer
│  ├─ page.tsx               首頁（已完成）
│  ├─ globals.css            色票、動畫（從 Lovable 的 styles.css 搬來）
│  ├─ not-found.tsx / error.tsx
│  ├─ courses/               線上課程總覽、prep-year-6、enrollment（已完成）
│  │                         其他 8 個課程（year-7-10、university 等）是建置中頁面
│  ├─ about/ faq/ placement/ 關於我們、常見問題、中小學插班（已完成）
│  │                         placement/ 下的 school-guide、partner-schools、short-term 是建置中頁面
│  ├─ concierge/             在地服務（已完成）
│  └─ articles/ 與 articles/[slug]/（文章列表與 13 篇文章內頁，build 時產生靜態頁）
├─ components/
│  ├─ layout/                header（client）、footer
│  ├─ shared/                CTABand、PageHero、SectionHeading、LineButton、WaveDivider、FAQItem、ClassroomCarousel、ComingSoonPage（給訪客看的建置中頁）、圖示
│  ├─ home/                  首頁各區塊
│  ├─ about/                 關於我們各區塊
│  ├─ placement/             中小學插班各區塊
│  ├─ courses/               線上課程總覽、Prep ~ Year 6、報名頁各區塊
│  └─ concierge/             在地服務各區塊
└─ lib/
   ├─ site-config.ts         LINE 連結、主選單、社群連結（改選單只改這裡）
   ├─ articles.ts            文章型別與清單（內容在 src/content/articles/，一篇一個檔案）
   └─ faq.ts                 常見問題頁的問答資料
```

## 從 Lovable 搬頁面的對照

| Lovable（TanStack Start） | 這裡（Next.js） |
|---|---|
| `src/routes/xxx.tsx` | `src/app/xxx/page.tsx` |
| `head: () => ({ meta })` | `export const metadata` |
| `<Link to="/x">` | `<Link href="/x">`（next/link） |
| `<Link to="/x" hash="y">` | `<Link href="/x#y">` |
| `<img src={importedPng}>` | `<Image src={importedPng}>`（next/image，只設寬度時加 `h-auto`） |
| `useState`、`onClick`、`useEffect` | 檔案最上面加 `"use client"` |
| `{new Date()...}` 直接寫在元件裡 | 放進 `"use cache"` 函式（見 footer.tsx） |
| 加 LINE 按鈕 | 一律用 `<LineButton />` |
| Header / Footer | 已在 layout，頁面裡不用再放 |

## 待辦（TODO）

- [x] 逐頁搬移：~~關於我們~~ → ~~常見問題~~ → ~~中小學插班~~ → 線上課程三頁（~~總覽~~、~~Prep ~ Year 6~~、~~報名~~） → ~~在地服務~~ → ~~文章~~
- [ ] 首頁數據（98%、500+、100+）確認有依據
- [ ] 首頁家長評價換成真實評價
- [ ] Footer 的 Facebook 粉專網址（`site-config.ts`，目前不顯示 Facebook 圖示）
- [ ] 線上課程選單中的 8 個建置中課程頁補上內容
- [ ] 中小學插班選單中的 3 個建置中頁面補上內容
- [ ] Lovable CDN 上還沒下載的素材：hero 影片（hero-video.mp4）、phronesis-hero.png、koala-hero.png，原稿頁面目前都沒用到，可能不需要（課堂照片、founder-emu、kangaroo-main、koala-school、價目 PDF 已下載）
- [ ] 文章改用 MDX、sitemap.ts、robots.ts、og:image、Squarespace 舊網址 301 轉址
- [ ] GA4 與 LINE 按鈕點擊追蹤
- [x] 文章頁名稱統一為「澳洲升學全攻略」（選單、首頁、列表頁、文章返回連結）
- [ ] 文章日期換成真實發布日期（目前是原稿的日期，在 `src/content/articles/` 各篇檔案裡）
- [ ] 常見問題頁 CTA 標題「看完文章還有疑問？」看起來是從文章頁複製來的，要換一句
- [ ] 課程名稱「Year 7 ~ Year 10」和價目 PDF 的 Year 7 ~ 9、Year 10 ~ 12 對不上
- [ ] 報名頁寫免費程度評估，但價目 PDF 是付費試聽價，確認哪個對
- [ ] 報名頁的請假補課規則確認
- [ ] 中小學插班選單的「申請流程與時程」「方案與服務費用」目前連到線上課程報名頁，要改連哪裡
