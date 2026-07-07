# Nail Check — 爪の健康セルフチェック

5つの質問に答えるだけで、爪の健康状態とおすすめのケア方法がわかる無料セルフ診断アプリです。

## 技術スタック

- [Next.js](https://nextjs.org/) (App Router / 静的エクスポート)
- [React](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- TypeScript

## 開発

```bash
npm install
npm run dev
```

http://localhost:3000 で起動します。

## ビルド

```bash
npm run build
```

静的サイトが `out/` に出力されます。

## デプロイ

`main` ブランチへの push で GitHub Actions が自動的に GitHub Pages へデプロイします
（リポジトリの Settings → Pages で Source を「GitHub Actions」に設定してください）。

## 診断内容のカスタマイズ

質問・選択肢・結果テキストはすべて [`lib/quiz.ts`](lib/quiz.ts) にまとまっています。
このファイルを編集するだけで診断内容を変更できます。
