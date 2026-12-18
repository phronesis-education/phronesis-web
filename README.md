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

2. **換成真正的圖片素材**
   `src/assets/` 目前放的是標著 PLACEHOLDER 的佔位圖，讓專案可以先跑起來。
   把 Lovable 專案 clone 下來後，將它的 `src/assets/` 整個複製過來覆蓋：
   ```bash
   cp -R ../phronesis-lovable/src/assets/. src/assets/
   cp ../phronesis-lovable/public/favicon.png src/app/icon.png
   ```
   路徑維持一樣，程式碼就能直接讀到。

   骨架目前用到的圖：
   - `logo.png`、`hero-station-final-cutout.png`
   - `decor/`：paper-plane、book、flag、tram、star、star-new、eucalyptus-new、cloud-new、pencil
   - `mascot/wombat-text-2.png`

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
│  ├─ courses/               線上課程、prep-year-6、enrollment（建置中）
│  ├─ placement/ concierge/ about/ faq/（建置中）
│  └─ articles/ 與 articles/[slug]/（建置中，13 篇文章已會產生靜態頁）
├─ components/
│  ├─ layout/                header（client）、footer
│  ├─ shared/                CTABand、PageHero、SectionHeading、LineButton、WaveDivider、圖示
│  └─ home/                  首頁各區塊
└─ lib/
   ├─ site-config.ts         LINE 連結、主選單、社群連結（改選單只改這裡）
   └─ articles.ts            文章資料（之後改成 MDX）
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

- [ ] 把 `src/assets/` 的佔位圖換成 Lovable 的真正圖片

- [ ] 逐頁搬移：關於我們 → 常見問題 → 中小學插班 → 線上課程三頁 → 在地服務 → 文章
- [ ] 首頁數據（98%、500+、100+）確認有依據
- [ ] 首頁家長評價換成真實評價
- [ ] Footer 社群連結填入真實網址（`site-config.ts`）
- [ ] 線上課程選單中尚未建立的課程頁
- [ ] 8 個放在 Lovable CDN 的素材（課堂照片 7 張、founder-emu、kangaroo-main、koala-school、價目 PDF、hero 影片）要從 Lovable 預覽網站另外下載
- [ ] 文章改用 MDX、sitemap.ts、robots.ts、og:image、Squarespace 舊網址 301 轉址
- [ ] GA4 與 LINE 按鈕點擊追蹤
