import type { Dictionary } from '../types';

export const ja: Dictionary = {
  meta: {
    title: '田所 佑基 | フロントエンドエンジニア',
    description:
      '田所佑基のポートフォリオ。Next.js・TypeScriptを軸にWebの画面とAPIを開発しています。Obsidian Gitの不具合修正、日本語版MDNへの貢献、食事記録アプリMealanceでの担当を、公開PRとともに紹介します。',
  },
  nav: {
    label: 'メインナビゲーション',
    home: 'Yuki Tadokoro ホーム',
    items: { projects: '実績', about: '自己紹介', skills: 'スキル', contact: '連絡先' },
    open: 'メニューを開く',
    close: 'メニューを閉じる',
    language: '表示言語',
    theme: {
      label: 'テーマ切替',
      toLight: 'ライトモードに切り替える',
      toDark: 'ダークモードに切り替える',
    },
  },
  hero: {
    name: '田所 佑基',
    role: 'フロントエンドエンジニア',
    intro:
      'React と TypeScript で Web アプリを作っています。\nObsidian Git のバグを直し、日本語版 MDN にも加筆しました。',
    work: '実績を見る',
    scene: '富士山を背に、湖を泳ぐ一羽の白鳥。',
  },
  headings: { projects: '主な実績', about: '自己紹介', skills: 'スキルマップ', contact: '連絡先' },
  work: {
    cases: {
      'obsidian-git': {
        category: 'OSS・不具合修正',
        summary:
          'スマホで clone や fetch が失敗する不具合を直しました。修正は 2.38.4 に含まれています。',
        heading: '必要なバイトだけをファイルに書き込む',
        context:
          'Obsidian Git はノートの変更をGitで管理するプラグインです。モバイルでリポジトリを取得すると、データの破損を示すエラーで止まることがありました。',
        change:
          'Gitライブラリから渡されるデータが、大きなバッファの一部分だけを指す場合があります。書き込み前に開始位置と長さを確認し、対象範囲にぴったり合う ArrayBuffer を渡すよう、アダプターを変更しました。',
        result:
          '書き込んだデータの長さをローカルで検証し、モバイル実機でも clone と fetch の動作を確認できました。修正はマージされ、2.38.4の変更履歴に掲載されています。',
        published: '2.38.4 の変更履歴',
      },
      mdn: {
        category: 'OSS・日本語ドキュメント',
        summary: 'URLSearchParams.getAll() が空配列を返す条件を日本語版に追記しました。',
        heading: 'getAll() が空配列を返す条件を明記',
        context:
          'URLSearchParams.getAll() は、指定した名前に対応する値をすべて取得します。日本語版の返値欄には、該当する名前が一つもない場合の説明がありませんでした。',
        change:
          'URL Standard と Web Platform Tests を参照し、該当する名前がない場合は空配列を返すことを返値欄に書き加えました。',
        result:
          '日本語ドキュメントへの修正がマージされ、公開ページに反映されました。値が空文字のパラメーターがある場合との違いは、下の例で試せます。',
        published: '日本語版MDNの返値欄',
      },
      mealance: {
        category: 'チーム開発',
        summary:
          '食事記録アプリで API の設計と Go の入力検証を担当し、保存した食事を読み出すテストを書きました。',
        heading: '食事記録を支えるAPIの設計とテスト',
        context:
          'Mealance（リポジトリ名 konbini-navi）は、チームで開発したコンビニ食品の食事記録アプリです。商品を選んで食事を登録し、履歴や栄養バランスを確認できます。',
        change:
          'OpenAPI 3.0でAPIの仕様を記述し、TypeScriptの型を生成できるようにしました。Goの記録処理では、JSONの読み取り、必須項目、食事区分の確認を商品照会の前に行います。',
        result:
          '登録後の記録をAPIで読み直すテストと、履歴画面で確認するテストをPlaywrightで追加しました。ほかにも、画面によって「今日」の日付がずれる原因を調べ、端末の現地日付に統一しました。',
        published: 'チームのリポジトリ',
      },
    },
    details: '事例を読む',
    all: '実績一覧に戻る',
    context: '背景',
    change: '担当した変更',
    result: '確認したこと',
    references: '公開された変更',
    sources: {
      binary: 'モバイルのバイナリ書き込み',
      getAll: '日本語版MDNの返値の説明',
      contract: 'OpenAPI仕様とTypeScript型生成',
      handlers: 'Goのリクエスト処理と入力検証',
      localDate: '画面間の日付のずれを修正',
      e2e: 'APIゲートウェイとE2Eテスト',
      guide: '構成図とローカルでの確認手順',
      webDialog: 'Web版の削除確認ダイアログ',
      fonts: 'Expo Webのフォント配置',
      locales: 'ポートフォリオの日英対応',
    },
    merged: 'マージ',
    committed: 'コミット',
    demoTitle: '挙動を試す',
    demoNote: '仕組みを説明するための例です。ブラウザ内で動作し、データは送信しません。',
    staticDemo: '最初の例を表示しています。例を切り替えるには JavaScript を有効にしてください。',
    demo: {
      binary: {
        input: '元のバッファ',
        view: '書き込む範囲',
        options: ['中央の4バイト', '先頭の2バイト', '全8バイト'],
        output: '書き込むバイト列',
        note: '選択した範囲だけを取り出すと、前後のバイトがファイルに混ざりません。',
      },
      mdn: {
        input: 'クエリ文字列',
        key: '取得する名前',
        output: '返値',
        note: 'tag は値が2つ、q は空文字が1つ。page という名前は存在しないため、空の配列になります。',
      },
      mealance: {
        input: 'リクエストの例',
        options: ['不明な食事区分', '商品IDなし', '壊れたJSON', '必須項目あり'],
        output: 'ハンドラーの分岐',
        valid: '入力チェックを通過し、商品を照会する段階へ進みます。',
        invalid: '商品照会と保存の前に処理を終了します。',
        note: '記録の作成処理のうち、リクエスト本文のチェックを再現しています。日付の形式や商品が存在するかどうかは判定しません。',
      },
    },
    next: '次の事例',
  },
  about: {
    paragraphs: [
      'フリーランスで Web アプリを開発している田所佑基です。普段は React と Next.js で画面を作り、その裏で動く API の設計やテストも担当しています。',
      'Mealance で食事を記録しても、履歴に出てこないことがありました。原因を追うと、ある画面では UTC で、別の画面では端末の時刻で「今日」を決めていました。そこで、4つの画面で同じ関数を使い、端末の日付にそろえました。',
    ],
    profile: 'GitHubプロフィール',
    timeline: 'これまでの変更',
    source: 'サイトのソースを見る',
  },
  skills: {
    intro: '実際に書いたコードやドキュメントを分野別にまとめました。',
    updated: '更新日',
    roadmap: '参考　roadmap.sh / API Design',
    status: { publicWork: '公開実績あり', nextCheck: '次に確かめる', notAssessed: '未評価' },
    tracks: {
      api: 'API設計',
      frontend: 'フロントエンド',
      testing: 'テスト・品質',
      delivery: '開発環境・文書',
    },
    topics: {
      httpContracts: {
        title: 'API契約と型生成',
        detail: 'MealanceでOpenAPI 3.0の仕様を定義し、TypeScriptの型を生成するコマンドを追加。',
      },
      requestValidation: {
        title: 'リクエスト本文の検証',
        detail:
          '食事の登録時にJSONの読み取り、必須項目、食事区分を確認。違反時は商品照会や保存の前に400を返す。',
      },
      errors: {
        title: 'HTTPステータスの使い分け',
        detail: '商品取得のGoハンドラーで、IDが空なら400、該当商品がなければ404を返す分岐を実装。',
      },
      documentingApis: {
        title: 'APIの利用手順',
        detail: '構成図を実装に合わせて更新し、Swagger UIやcurlを使った確認手順を整理。',
      },
      pathAndQuery: {
        title: 'パスとクエリの検証',
        detail: 'パスのIDや検索条件に不正な値を渡す例と、境界値のテストを確認する。',
      },
      pagination: {
        title: 'ページネーション',
        detail: '一覧の途中にデータが増えた場合のカーソル方式とオフセット方式の違い。',
      },
      idempotency: {
        title: '冪等性',
        detail: '通信の再試行で同じ記録が二重に作られるのを防ぐ設計。',
      },
      localization: {
        title: 'Next.jsの多言語対応',
        detail: 'このサイトに日英のルート、型付き辞書、言語別のメタデータを追加。',
      },
      platform: {
        title: 'Webとネイティブの差異',
        detail: 'Mealanceの履歴を削除するとき、Webではブラウザの確認ダイアログを使うよう変更。',
      },
      dates: {
        title: '日付とタイムゾーン',
        detail: '4画面で重複していた日付処理をまとめ、端末の現地日付に統一。',
      },
      screenReaders: {
        title: '読み上げの確認',
        detail: '日英の見出しとナビゲーションをスクリーンリーダーでたどり、読み上げ順を確かめる。',
      },
      endToEnd: {
        title: 'PlaywrightによるE2Eテスト',
        detail: '食事記録の保存、履歴画面での表示、APIでの再取得を確かめるテストを追加。',
      },
      binary: {
        title: '不具合の再現と切り分け',
        detail: 'Obsidian Gitでバイト範囲を確認し、モバイル実機でcloneとfetchを再確認。',
      },
      invalidRequests: {
        title: '入力エラーのテスト',
        detail:
          '不正なJSONや未知の食事区分で、400を返し、照会や保存をしないことをテストで確かめる。',
      },
      load: { title: '負荷テスト', detail: '同時リクエスト数と応答時間の変化を追える計測例。' },
      docs: {
        title: '技術文書の改善',
        detail: '仕様とテストを参照し、getAll() が空配列を返す条件を日本語版MDNに追記。',
      },
      assets: {
        title: 'Webビルドの修正',
        detail:
          'Expo Web出力のアイコンフォントを短いパスに移し、JavaScriptの参照先も書き換える処理を追加。',
      },
      gateway: {
        title: 'ローカルのAPIゲートウェイ',
        detail:
          '開発用のDocker Composeにnginxを加え、複数のサービスを一つの入口から呼び出せるようにした。',
      },
      rollback: {
        title: 'リリースの切り戻し',
        detail: '障害時に以前のバージョンへ戻し、復旧を確認する手順。',
      },
    },
    evidenceOnly: '公開実績がある項目に絞る',
    proofCount: '根拠あり {count}項目',
    note: '習熟度の点数は付けていません。「未評価」は、経験の有無をまだ確認していない項目です。',
  },
  contact: {
    text: '開発のご相談や、実績についてのご質問はメールでどうぞ。',
    send: 'メールを作成',
    copy: 'メールアドレスをコピー',
    copied: 'コピーしました',
    copyError: 'コピーできませんでした。表示中のメールアドレスを選択してコピーしてください。',
  },
  skip: '本文へスキップ',
  back: 'ページ上部へ戻る',
  notFound: {
    title: 'ページが見つかりません',
    text: 'アドレスをご確認いただくか、実績一覧からお探しください。',
  },
};
