# Nexter

CSS Grid でレイアウトを組んだ、架空の不動産サイトのランディングページです。

**公開サイト: https://kc-73.github.io/nexter/**

[![Nexter のトップ画面](docs/screenshot.jpg)](https://kc-73.github.io/nexter/)

## このプロジェクトについて

Jonas Schmedtmann 氏の Udemy 講座「Advanced CSS and Sass」の課題として制作しました。デザイン、画像、文章は講座の教材によるものです。

## 使用技術

- HTML
- Sass (SCSS) / CSS Grid
- Vite
- Autoprefixer
- ESLint / Stylelint
- GitHub Actions / GitHub Pages

## 工夫した点

### ビルドツールに Vite を採用

開発から公開用の build までを Vite にまとめました。

- **開発**: SCSS を保存すると、すぐにブラウザへ反映される
- **build**: Sass のコンパイル、Autoprefixer の適用、CSS と JavaScript の圧縮を 1 つのコマンドで実行できる
- **キャッシュ対策**: CSS や画像のファイル名にハッシュが付くため、更新後に古いファイルが表示されにくい

`main` ブランチに push すると、GitHub Actions が build して GitHub Pages に公開します。

## 手元で動かす

Node.js 24 で動作します。

```bash
git clone https://github.com/kc-73/nexter.git
cd nexter
npm ci
npm run dev
```

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバーを起動する |
| `npm run build` | 公開用ファイルを `dist/` に出力する |
| `npm run preview` | build した結果を手元で確認する |
| `npm run lint` | ESLint でコードをチェックする |

## クレジット

デザインと教材: © Jonas Schmedtmann
