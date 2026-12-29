# Yuki Tadokoro · Portfolio

田所 佑基のポートフォリオです。日英どちらからでも、担当した変更と公開されたコードを一緒に確認できます。

A Japanese and English portfolio of selected engineering work. Each case study explains the problem, the change and how it was checked. The skill map links to specific contributions and keeps proficiency ratings separate.

[日本語](https://tdkryk-portfolio.vercel.app/ja) · [English](https://tdkryk-portfolio.vercel.app/en) · [GitHub](https://github.com/TadokoroYuki)

## デザイン

名前と短い自己紹介の横に、富士山と白鳥の線画を添えました。実績一覧から事例を開いたり、PR番号を選んでコードの変更を確認したりできます。色、書体、画面幅ごとの配置は [画面設計](docs/DESIGN_SPEC.md) にまとめています。

## 掲載内容

| 事例 | 担当範囲 | 公開された変更 |
| --- | --- | --- |
| Obsidian Git | モバイルのバイナリ書き込みで対象範囲のバイトだけを渡す修正 | [PR #1090](https://github.com/Vinzent03/obsidian-git/pull/1090) |
| MDN Web Docs | 指定した名前がないときの `getAll()` の返値を日本語版に追記 | [PR #40976](https://github.com/mdn/translated-content/pull/40976) |
| Mealance | チーム開発でのOpenAPIと型生成、Goの入力検証、保存後の読み直しを含むE2E | [PR #9](https://github.com/TadokoroYuki/konbini-navi/pull/9) · [#11](https://github.com/TadokoroYuki/konbini-navi/pull/11) · [#125](https://github.com/TadokoroYuki/konbini-navi/pull/125) |

各事例の操作例はブラウザ内で完結します。外部サービスの認証やデータベースは不要です。

## Local development

ローカルではNode.js 24とnpmを使います。初回の表示に環境変数やAPIキーは不要です。

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

[ローカルの日本語版](http://127.0.0.1:3000/ja) と [English version](http://127.0.0.1:3000/en) を開きます。`/` は `/ja` に転送されます。

| ローカルの確認先 | 確認する内容 |
| --- | --- |
| `/ja#projects` · `/en#projects` | 事例から詳細と一次資料へ移動 |
| `/ja#now` | 公開された変更を日付順に表示 |
| `/en?evidence=public#skills-frontend` | 公開実績に絞った状態で分野を開き、言語を切り替える |
| `/ja/work/mdn#demo` | パラメーターなし、空文字、複数の値の違いを試す |
| `/en/work/mealance#references` | 役割ごとの公開PRとマージ日を確認 |

## Checks

[GitHub ActionsのCI](.github/workflows/ci.yml) は、`main` 向けのPRと `main` へのpushで、Node.js 24を使ってESLint、整形、型チェック、単体テスト、ビルドの順に確認します。続いてChromiumとWebKitでビルド済みのサイトを検査します。手元で同じ検査を行うときは、開発サーバーを停止してから次のコマンドを実行してください。

`npm test` では公開実績の出典、日英のデータ、操作例、文書内のリンクを検査します。`npm run test:e2e` はビルド済みのサイトを `127.0.0.1:48172` に起動し、PC・スマホでの操作や言語切替、アクセシビリティを検査してからサーバーを停止します。

```sh
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npx playwright install chromium webkit
npm run test:e2e
```

Linuxでブラウザのシステム依存も必要な場合は `npx playwright install --with-deps chromium webkit` を使います。インストール済みのGoogle Chromeを使う場合は `PLAYWRIGHT_USE_CHROME=1 npm run test:e2e` とします。WebKitは別途必要です。

本番用ビルドを手元で見るには `npm run start -- --hostname 127.0.0.1` を実行します。URLの基準は [設定ガイド](docs/DEPLOYMENT_GUIDE.md) を参照してください。

## 更新する場所

- [実績・出典](app/data/evidence.ts) に公開URL、GitHubのUTC日付、案件と担当箇所の対応をまとめています。
- [スキルマップ](app/data/skill-map.ts) で分野、項目、根拠の状態、更新日を管理します。公開できる変更だけを `publicWork` にします。
- [日本語](app/i18n/dictionaries/ja.ts) と [English](app/i18n/dictionaries/en.ts) は同じIDの辞書です。出典の追加や翻訳の欠落は型とテストで検出します。
- [更新手順](docs/TODO_MANUAL.md) に、根拠と掲載可否の確認、リンク、画像の点検手順をまとめています。

## Documentation

[要件](docs/REQUIREMENTS.md) · [画面設計](docs/DESIGN_SPEC.md) · [構成](docs/ARCHITECTURE.md) · [コンポーネント](docs/COMPONENTS.md) · [技術選定](docs/TECH_STACK.md) · [アクセシビリティ](docs/ACCESSIBILITY_CHECKLIST.md) · [表示速度とSEO](docs/PERFORMANCE_SEO_GUIDE.md) · [参考資料](docs/REFERENCE.md)
