# 本番用ビルドとURL設定

[GitHub ActionsのCI](../.github/workflows/ci.yml) はESLint、整形、型チェック、単体テスト、ビルド、ブラウザテストを実行する。VercelのGitHub連携は別に動作し、`main` へのマージで本番デプロイが始まる。マージ前に、PRのCI結果と掲載内容を確認する。

## ローカルで本番用ビルドを確認する

Node.js 24とnpmを使用する。別の `next dev` が同じ `.next` を使っている場合は停止しておく。

```sh
npm ci
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npx playwright install chromium webkit
npm run test:e2e
npm run start -- --hostname 127.0.0.1
```

最後のコマンドで [日本語](http://127.0.0.1:3000/ja) と [English](http://127.0.0.1:3000/en) を確認できる。終了は Ctrl+C。実行環境はNext.jsのサーバーとルートハンドラー、リダイレクトに対応している必要がある。

## 正規URLの選択

[seo.ts](../app/seo.ts) はビルド時に次の順で最初の空でない値を使う。

1. `NEXT_PUBLIC_SITE_URL`
2. `SITE_URL`
3. 既定の `https://tdkryk-portfolio.vercel.app`

HTTPまたはHTTPSのオリジンを指定する。パス、認証情報、クエリ、フラグメントを含む値は拒否する。末尾のスラッシュは取り除く。設定を変更したら同じ環境変数でテストとビルドをやり直す。`NEXT_PUBLIC_` から始まる設定に秘密情報を入れない。

## 確認する応答

| リクエスト | 期待する応答 |
| --- | --- |
| `/` | `/ja` へ転送 |
| `/ja`、`/en` と各言語の `/work/{slug}` | HTTP 200、対応する言語・正規URL・共有画像 |
| 各ページの末尾に `/opengraph-image` を付けたURL | 1200 × 630のPNG |
| `/robots.txt` | 正しいオリジンの `/sitemap.xml` を参照 |
| `/sitemap.xml` | 両言語のトップと事例ページ |
| `/sitemap-0.xml` | 以前のインデックス用URL。`/sitemap.xml` へ308転送 |
| `/ja/work/unknown` など | HTTP 404、日英の戻り先、noindex |

`public/` 直下の所有確認用HTMLは独立した静的ファイルとして扱う。サイトマップへ追加したり、言語ルートへ転送したりしない。以前のビルドで生成したサイトマップがローカルに残っている場合は、クリーンな作業コピーでもビルドを比較する。

## 公開を決めた場合の再確認

[手動チェックリスト](TODO_MANUAL.md) で掲載範囲、外部リンク、スマホ画面を確認する。公開先の環境変数、既存の所有確認、戻せるリビジョンを確認した上で、公開後も上の応答を点検する。ビルド成功だけではDNS、検索結果、配信環境の状態は判断できない。
