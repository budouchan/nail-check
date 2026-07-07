# おばあちゃんの爪チェック 💅

10問でわかる、高齢者向けの爪深刻度チェックアプリ。
回答に応じて「安心・注意・相談」の3レベルで判定し、ケアのアドバイスと専門家への相談導線を表示します。

## 技術スタック

- [Next.js](https://nextjs.org/) (App Router / 静的エクスポート)
- [React](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- TypeScript

## 開発

```bash
npm install
cp .env.example .env.local   # 必要に応じて値を設定
npm run dev
```

http://localhost:3000 で起動します。

## 環境変数

| 変数 | 説明 | 例 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | サイトの公開URL（OGP用） | `https://nail-check.vercel.app` |
| `NEXT_PUBLIC_CONSULT_URL` | LINE等の無料相談リンク | `https://lin.ee/xxxxxxx` |
| `NEXT_PUBLIC_GA_ID` | GA4 測定ID（未設定なら計測なし） | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_GTM_ID` | GTM コンテナID（未設定ならGTMなし） | `GTM-XXXXXXX` |

いずれも未設定でも動作します（相談ボタンはリンク先なし、計測タグは出力されません）。
静的エクスポートのため、環境変数は**ビルド時**に埋め込まれます。値を変えたら再デプロイしてください。

## Vercel へのデプロイ

1. [Vercel](https://vercel.com/new) でこのリポジトリをインポート（設定変更は不要。自動で Next.js として認識されます）
2. Project Settings → Environment Variables に上記の環境変数を設定
3. Deploy

## GitHub Pages へのデプロイ

`main` への push で `.github/workflows/deploy.yml` が自動デプロイします
（リポジトリの Settings → Pages で Source を「GitHub Actions」に設定）。

## ディレクトリ構成

```
app/
  layout.tsx        # メタデータ(SEO/OGP)・フォント・計測タグ
  page.tsx          # 画面（イントロ → 質問 → 結果）
  globals.css       # テーマカラー・アニメーション
components/
  Analytics.tsx     # GA4 / GTM タグ（環境変数があるときのみ出力）
lib/
  questions.ts      # 診断の質問・選択肢・配点
  result.ts         # 判定ロジック・結果テキスト・相談URL
  analytics.ts      # イベント計測ヘルパー (quiz_start / quiz_complete / consult_click)
public/
  ogp.png           # OGP画像 (1200x630)
```

質問や結果の文言は `lib/questions.ts` と `lib/result.ts` を編集するだけで変更できます。
