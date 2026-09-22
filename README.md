# 株式会社Filix コーポレートサイト

[公開サイト](https://www.filix.jp/)。静的HTML・CSS・JavaScriptと、JSONから生成するニュースページで構成しています。Node.js 22を使用し、外部パッケージのインストールは不要です。

## ローカル確認

```sh
npm run build
npm start
```

http://127.0.0.1:4173/ を開きます。プレビューも実際の問い合わせ先につながるため、動作確認でフォームを送信しないでください。

## ニュース追加手順（3行）

1. `news/posts.json` に既存記事と同じ形式の1件を追加します。`slug` は公開後も維持します。
2. `draft: false` にして `npm run build` を実行し、トップ・一覧・個別記事を確認します。
3. 公開する変更をコミットして `main` にpushすると、Vercelが再生成した `dist/` を配信します。

トップは最新3件、一覧は新しい順です。`draft: true` は公開用ファイルに含まれません。未来の日付による自動予約はありません。本文は文字列の段落配列で、HTMLは実行されません。固定OGPは `images/og/default.png`（1200×630）です。

このリポジトリは公開されています。下書きはWebサイトへの配信から除外されますが、機密情報をGitHubにコミットしないでください。

## 編集するファイル

- `templates/index.html`：トップの構成・文章・会社概要
- `templates/news-*.html`：ニュースページの構成
- `assets/site.css`：配色・文字・余白・画面幅への対応
- `assets/site.js`：メニューと問い合わせフォーム
- `assets/config.js`：既存Google Formsの送信先と設問ID
- `news/posts.json`：ニュース本文
- `scripts/build.mjs`：HTML・OGP・sitemap生成
- `scripts/export.mjs`：公開用ファイルだけを `dist/` に書き出し

生成済みHTMLと `dist/` は直接編集しません。デザイン判断は `DESIGN.md`、使用素材は `IMAGES.md` を参照してください。

## 配信

既存VercelプロジェクトのGit連携を使用します。`vercel.json` は `npm run build` と出力先 `dist/` を指定し、ドメイン設定は変更しません。テンプレート・ニュースJSON・編集スクリプトはWeb配信に含めません。既存画像のURLは維持しています。

Google Formsの送信先と3設問ID（名前・メール・本文）を維持し、所属・種別・同意は既存本文欄にまとめます。送信結果は別タブで確認します。
