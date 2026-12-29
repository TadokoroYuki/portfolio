# 表示速度と検索・共有用メタデータ

## 最初の表示

- 本文と実績一覧を事前生成する。出典や日付のために外部APIを呼び出さない。
- [HeroSection](../app/components/HeroSection.tsx) は [富士山と白鳥のSVG](../public/art/fuji.svg) の寸法を指定し、最初の表示で優先して読み込む。テーマ切替はCSSで色を変える。画面幅・解像度・配色にかかわらず同じSVGを使い、JavaScriptを無効にしても表示できる。
- 英字と和文の見出し用フォントはローカルで配信する。英語ページでは和文用フォントを先読みしない。日英の共有用画像には画面と同じフォントを使う。
- [配信設定](../next.config.ts) で挿絵のSVG、サイトアイコン、WOFFだけを1時間キャッシュする。日英の切り替えや事例間の移動で同じ素材を再利用できる。すぐに差し替える必要がある場合は、ファイル名と参照元を合わせて更新する。
- 手動スクロール時の位置計算はアニメーションフレーム単位でまとめ、URLの置換はスクロールが収まってから行う。

## 検索と共有

| 対象 | 設定 |
| --- | --- |
| タイトルと説明 | 日英の辞書からトップと個別事例ごとに作成 |
| canonical | [seo.ts](../app/seo.ts) が生成するクエリ・フラグメントなしの絶対URL |
| 言語別リンク | `ja`、`en` と、日本語を指す `x-default`。事例では同じスラッグ同士を対応させる |
| Open GraphとTwitter | 正規URLごとに見出しと画像を設定。[生成処理](../app/social-card.tsx) はローカルのフォントと素材を使う |
| 構造化データ | トップに [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page) のJSON-LDを出力。氏名、職種、公開プロフィールを表示内容と対応させる |
| サイトマップ | [sitemap.ts](../app/sitemap.ts) と [robots.ts](../app/robots.ts) を使用。リダイレクト、画像、未提供のページ、所有確認用HTMLは登録しない |

構造化データを変更する場合は [Next.jsのJSON-LDガイド](https://nextjs.org/docs/app/guides/json-ld) も参照する。出力前に `<` をエスケープし、メールアドレスや未確認の実績を加えない。

## 再現手順

1. [本番用ビルド](DEPLOYMENT_GUIDE.md) を準備する。`npm run test:e2e` でHTTP状態、HTMLのhead、JSON-LD、画像の形式と寸法、サイトマップを検査する。
2. Chromeの新しいプロファイルでローカルのトップと事例を開く。DevToolsのNetworkで不要な外部通信や404がないか調べる。
3. LighthouseでPCとモバイルを測定する。URL、ビルド、ブラウザ、測定条件を残し、LCP・CLS・TBTと各カテゴリの指摘を見る。ローカル値は利用者の実測値と分けて記録する。
4. OG画像を日英で直接開き、氏名や英字の端が切れていないか、事例の見出しと画像が一致するか確認する。
