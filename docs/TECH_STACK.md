# 技術構成

依存関係は [package.json](../package.json) と [package-lock.json](../package-lock.json) で管理する。ローカルと [GitHub ActionsのCI](../.github/workflows/ci.yml) ではNode.js 24とnpmを使用する。CIではビルド後にChromiumとWebKitで日英の画面を検査する。

| 用途 | 採用しているもの | 選定理由 |
| --- | --- | --- |
| ページ生成 | Next.js 15 App Router、React 19 | 日英のページとOG画像を事前生成し、各事例に独立したURLを持たせる |
| データ | TypeScriptの型付きオブジェクト | 根拠・表示状態・翻訳の対応をビルド前に検査できる |
| 見た目 | Tailwind CSS 3、CSSカスタムプロパティ、メディアクエリ | 基本ユーティリティと配色・レイアウトの規則を分離する |
| テーマ | next-themes | OS設定と手動選択を扱う |
| 素材 | SVG、しっぽり明朝とCormorant GaramondのWOFF | 外部の画像・フォントサービスに依存せず表示できる |
| メタデータ | Next.js Metadata API、next/og | ページと同じデータから正規URL、共有画像、サイトマップを生成する |
| 検査 | TypeScript、ESLint 9、Prettier | 型、アクセシビリティ関連のルール、整形を確認する |
| テスト | Node.jsのテストランナー、tsx、Playwright、axe-core | データの整合性、操作例、実ブラウザでの移動と表示を検証する |

## 変更時の注意

- パッケージを追加する場合は、クライアントに渡るJavaScriptが増えるか確認する。重いUIライブラリを使う前にHTML標準のリンク、`details`、ラジオボタンで実現できるか検討する。
- Next.jsと `eslint-config-next` は対応するバージョンをそろえる。Playwrightを更新したときは対応するブラウザを再インストールする。
- 画像生成はNode.js上で画面と共通のSVGとWOFFを読み取る。掲載文やファイル名を変更したら、日本語・英語の共有画像を実際に開く。
- `npm run lint` は [ESLintの設定](../eslint.config.mjs) を直接使う。`npm run format:check` は [.prettierignore](../.prettierignore) の対象を除外する。Markdownは別途リンクと表示を確認する。

[構成とルート](ARCHITECTURE.md) · [コマンド一覧](../README.md)
