# Japan Go-To-Market Strategy — LP

海外中小企業向け 日本市場進出支援サービス のランディングページです。

---

## 起動方法

### 1. Node.js をインストール（未インストールの場合）

[https://nodejs.org/](https://nodejs.org/) から LTS版 をダウンロードしてインストールしてください。

### 2. 依存パッケージのインストール

```bash
cd japan-gtm-lp
npm install
```

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### 4. 本番ビルド

```bash
npm run build
npm start
```

---

## ファイル構成

```
japan-gtm-lp/
├── app/
│   ├── page.tsx          # メインページ（全セクション組み立て）
│   ├── layout.tsx        # SEO metadata・OGP設定
│   └── globals.css       # グローバルスタイル・共通クラス
├── components/lp/
│   ├── Hero.tsx          # ファーストビュー + ナビゲーション
│   ├── Problem.tsx       # 課題・悩みの提示
│   ├── ServiceOverview.tsx  # サービス概要（4カテゴリ）
│   ├── Features.tsx      # 特徴・強み（6項目）
│   ├── CaseStudies.tsx   # 実績・事例（Placeholder）
│   ├── Flow.tsx          # 利用の流れ（4ステップ）
│   ├── FAQ.tsx           # よくある質問（アコーディオン）
│   ├── CTA.tsx           # 最終CTA + コンタクトフォーム枠
│   └── Footer.tsx        # フッター
├── constants/
│   └── lpContent.ts      # ★ 全文言・コンテンツを管理
├── lib/                  # 将来の拡張用（utilities など）
└── public/               # 画像・favicon など
```

---

## 編集方法

### ★ 文言・テキストの変更

**すべての文言は `constants/lpContent.ts` で管理しています。**

このファイルを編集するだけで、LP全体の内容が変わります。
コンポーネントを開く必要はありません。

```
constants/lpContent.ts
├── meta          → SEOタイトル・説明文・OGP設定
├── nav           → ナビゲーションのリンク・ボタンラベル
├── hero          → ファーストビューのすべての文言
├── problem       → 課題リストと見出し
├── serviceOverview → 4つのサービスの詳細
├── features      → 強み・差別化ポイント
├── caseStudies   → 実績・事例（差し替え必須）
├── flow          → 利用の流れ（4ステップ）
├── faq           → FAQ（質問・回答）
├── ctaSection    → 最終CTAの文言
└── footer        → フッターの内容
```

### デザイン（色・スタイル）の変更

**キーカラー（ビビッドピンク）** を変更したい場合：

```ts
// tailwind.config.ts
colors: {
  brand: {
    DEFAULT: "#FF1F78",  // ← ここを変更
    ...
  }
}
```

**共通クラス（ボタン・見出しなど）** を変更したい場合：

```css
/* app/globals.css */
.btn-primary { ... }    /* メインCTAボタン */
.btn-secondary { ... }  /* サブCTAボタン */
.section-label { ... }  /* セクションラベル */
.section-heading { ... } /* セクション見出し */
.card { ... }           /* カード共通スタイル */
```

---

## 画像の差し替え場所

| 用途 | ファイルパス | 推奨サイズ |
|------|------------|-----------|
| OGP画像（SNSシェア時） | `public/og-image.png` | 1200×630px |
| Favicon | `public/favicon.ico` | 32×32px |
| SVG Favicon | `public/favicon.svg` | 任意 |
| Apple Touch Icon | `public/apple-touch-icon.png` | 180×180px |
| ヒーロー背景など | `public/images/` 配下に追加 | 用途に応じて |

---

## 実績・事例の差し替え

`constants/lpContent.ts` の `caseStudies.items` を編集してください。

```ts
// constants/lpContent.ts の caseStudies.items
{
  tag: "Food & Beverage",       // ← 業種タグ
  tagColor: "bg-orange-100 text-orange-700",  // ← タグの色
  region: "European Brand",     // ← 地域・会社種別
  headline: "実際の事例タイトル",  // ← 変更してください
  summary: "事例の説明文...",    // ← 変更してください
  results: [
    { label: "成果指標名", value: "具体的な数値" },  // ← 変更
  ],
  isPlaceholder: false,         // ← 差し替え後は false に
}
```

---

## SEOの設定

`constants/lpContent.ts` の `meta` を編集してください。

```ts
export const meta = {
  title: "ページタイトル",         // ← 変更
  description: "meta description", // ← 変更（120文字推奨）
  ogTitle: "OGタイトル",           // ← 変更
  ogDescription: "OG説明文",       // ← 変更
  ogImage: "/og-image.png",         // 画像を public/ に配置して変更
  siteUrl: "https://your-domain.com", // ← 本番URLに変更（必須）
};
```

---

## コンタクトフォームの設置

`components/lp/CTA.tsx` の `id="contact"` のブロックに、
以下のようなフォームを埋め込んでください。

### Googleフォームの場合
```tsx
// CTA.tsx の contact ブロック内に貼り付け
<iframe
  src="https://docs.google.com/forms/d/e/XXXX/viewform?embedded=true"
  width="100%"
  height="600"
  frameBorder="0"
>
  読み込んでいます…
</iframe>
```

### Typeform の場合
```bash
npm install @typeform/embed-react
```
```tsx
import { Widget } from "@typeform/embed-react";
<Widget id="YOUR_FORM_ID" style={{ height: 500 }} />
```

---

## 次にやること（優先順）

### 🔴 必須（公開前）
- [ ] `meta.siteUrl` を本番URLに変更（`constants/lpContent.ts`）
- [ ] `public/og-image.png` を作成・配置（1200×630px）
- [ ] `public/favicon.ico` / `favicon.svg` を配置
- [ ] コンタクトフォームを `CTA.tsx` に設置
- [ ] 実績・事例を実際のデータに差し替え（`caseStudies.items`）

### 🟡 推奨
- [ ] Googleアナリティクス / GTM の設置（`layout.tsx`）
- [ ] `app/sitemap.ts` でサイトマップ生成
- [ ] `app/robots.ts` でrobots.txt生成
- [ ] OGP画像の動的生成（`app/opengraph-image.tsx`）

### 🟢 将来の拡張
- [ ] ブログ追加 → `app/blog/[slug]/page.tsx` を作成
- [ ] 多言語対応（日本語版） → `next-intl` の導入
- [ ] Calendly / Cal.com の埋め込み（予約フォーム）
- [ ] Vercel / Netlify へのデプロイ

---

## デプロイ（Vercel推奨）

```bash
npm install -g vercel
vercel
```

または [https://vercel.com](https://vercel.com) にGitHubリポジトリをつなぐだけでOKです。

---

## 技術スタック

| 項目 | 採用技術 |
|------|---------|
| Framework | Next.js 15（App Router） |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Font | Inter（Google Fonts） |
| Deploy | Vercel 推奨 |
