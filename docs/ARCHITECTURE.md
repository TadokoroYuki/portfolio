# アプリケーションの構成

Next.js App RouterでHTMLを事前生成する。通常の閲覧ではGitHubやMDNのAPIを呼び出さない。実績のリンク先に移動したときだけ、利用者がそのサイトを開く。

## ルーティング

| パス | 実装 | 役割 |
| --- | --- | --- |
| `/` | `app/page.tsx` | 日本語トップへ転送 |
| `/{locale}` | `app/[locale]/page.tsx` | 実績、自己紹介、スキルマップ、連絡先 |
| `/{locale}/work/{slug}` | `app/[locale]/work/[slug]/page.tsx` | 個別事例と操作例、参照先、次の事例 |
| 各ページの `/opengraph-image` | 対応する `route.ts` と `app/social-card.tsx` | ビルド時に画像を生成 |
| `/icon.svg`、`/robots.txt`、`/sitemap.xml` | `app/icon.svg`、`app/robots.ts`、`app/sitemap.ts` | サイト共通のメタデータ |
| 未知のページ | `app/not-found.tsx` | HTTP 404、日英の実績一覧への案内 |

`app/layout.tsx` は子をそのまま返す。言語別の `html lang`、テーマ、ナビゲーション、`main`、フッターは `app/[locale]/layout.tsx` が持つ。404は言語に依存しない独立した文書。言語と事例の両方を型ガードで検証する。

## データの流れ

1. [evidence.ts](../app/data/evidence.ts) の `sources` が公開URLとUTC日付を持つ。`projects` は主な出典と関連する出典をIDで参照する。
2. [skill-map.ts](../app/data/skill-map.ts) も同じ出典を参照する。`publicWork` は出典が必須で、ほかの状態には出典を指定できない。
3. [辞書の型](../app/i18n/types.ts) が実績・出典・スキルのIDから必要なキーを導く。各ページは選択中の言語の辞書で本文を生成する。
4. [seo.ts](../app/seo.ts) が言語と事例から正規URL、言語別URL、共有画像URLを生成する。サイトマップも同じ経路を使う。
5. [examples.ts](../app/data/examples.ts) の例は固定データで動く。利用者のファイル、実際の食事記録、外部APIにはアクセスしない。

## ブラウザ側の状態

- `useActiveSection` はスクロール位置と、表示中のパスに付くクエリ・ハッシュを扱う。初期表示では明示された移動先を優先し、手動スクロール後は現在のセクションを `replaceState` で反映する。ブラウザの「戻る」でスクロールごとの履歴をたどらずに済む。
- スキルの分野は `details` で開閉する。特定の分野へのリンクは `#skills-api` などのフラグメントを持つ。`?evidence=public` は公開実績に絞る。URLが表すのは最後に選んだ分野と絞り込みで、複数の開閉履歴は保存しない。
- テーマ設定は `next-themes` が扱う。操作例とコピー結果はページ内の一時的な状態。メールは利用者のメールアプリで作成する。

[コンポーネントの責務](COMPONENTS.md) · [更新手順](TODO_MANUAL.md)
