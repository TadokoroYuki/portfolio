# コンポーネントの責務

ファイルは原則として `app/components/` に置く。本文と出典はサーバーで組み立て、操作に必要なラベルだけをクライアント側に渡す。

## ページと共通部品

| ファイル | 責務 |
| --- | --- |
| [HeroSection](../app/components/HeroSection.tsx) | h1の氏名、職種、技術、実績とGitHubへのリンク、富士山と白鳥の線画、日英の代替テキスト |
| [ProjectsSection](../app/components/ProjectsSection.tsx) | 実績の一覧。作品名・挿絵・右矢印から詳細へ移動できる。PR番号は該当の変更に直接リンクする |
| [ProjectArt](../app/components/ProjectArt.tsx) | 一覧と詳細に共通の装飾画像 |
| [AboutSection](../app/components/AboutSection.tsx) | 自己紹介、日付の不具合を調べた具体例、各案件の主な変更とこのサイトの変更を日付順に表示 |
| [SkillsSection](../app/components/SkillsSection.tsx) | 分野ごとの状態、説明、公開変更へのリンクと件数 |
| [CalendarDate](../app/components/CalendarDate.tsx) | UTCの日付を日英の書式に変換。`time` の `dateTime` はISO日付 |
| [ContactSection](../app/components/ContactSection.tsx) | 公開メールアドレス、`mailto:`、GitHub |
| [SectionTitle](../app/components/SectionTitle.tsx) | セクション名をh2にし、各領域の `aria-labelledby` に対応するIDを付ける |
| [SkipLink](../app/components/SkipLink.tsx) | 最初のTab操作で、ヘッダーより手前に本文へのリンクを表示 |

## 操作を扱う部品

| ファイル | 注意点 |
| --- | --- |
| [Navigation](../app/components/Navigation.tsx) | 実際のリンクを使い、言語を切り替えても同じ事例やアンカーを保つ。モバイルメニューの開閉ボタンとリンク一覧を関連付ける |
| [useActiveSection](../app/hooks/useActiveSection.ts) | スクロール、再読込、履歴、絞り込みによるURLの変化を追う |
| [ThemeProvider](../app/components/ThemeProvider.tsx) / [ThemeToggle](../app/components/ThemeToggle.tsx) | 初期状態はOS設定に従い、ボタンのラベルには切替先を表示 |
| [SkillControls](../app/components/SkillControls.tsx) | 目次、分野の開閉、公開実績の絞り込みをURLと同期 |
| [CaseDemo](../app/components/CaseDemo.tsx) | 事例ごとのラジオボタンと計算結果。各事例の辞書だけを受け取る |
| [CopyEmail](../app/components/CopyEmail.tsx) | Clipboard APIの成功・失敗を通知。利用できない場合に手動でコピーする方法を案内 |

変更後は [ブラウザでの確認](ACCESSIBILITY_CHECKLIST.md) と `npm run test:e2e` を行う。
