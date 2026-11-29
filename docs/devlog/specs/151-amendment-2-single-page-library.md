# 指示書151 Amendment 2: 図書館を同一HTML内の一画面として作り直す

日付: 2026-11-29
対象ブランチ: claude/beautiful-ride-lp0z93
根拠: オーナーの決定。別HTMLファイル（dist/library.html）が増える構成は不可。オーナーの言う「別ページ」は、町から迷宮へ移るような同一HTML内の画面切り替えの意味だった。本 Amendment は指示書151仕様書の「届け方」（別ページ化）の部分を置き換える。カタログ・検索・絞り込み・モンスター画像の仕様は151仕様書のまま維持する。

## 作り直しの内容

1. dist/library.html と dist/library-page.js を削除する。HTMLは dist/index.html のみに戻る。
2. index.html に図書館専用の画面（セクション）を追加する。町の「図書館」ボタンで町画面から図書館画面へ切り替え、「町へ戻る」で町画面へ戻る。s.area は 'town' のまま変えない（セーブ形式・状態に変更なし）。
3. 画面の中身は library.html／library-page.js の移植とする。要素ID（librarytab-*、librarysearch、libraryfilter-*、libraryreset、librarycount、librarynotice、libraryprogress、librarybody）は可能な限りそのまま使い、描画処理（カード生成、画像、タグ、グループ見出し、件数表示）を活かす。ただしデータ源はセーブの読み直しではなく、実行中の s そのもの（libraryCatalog() は開くたびに最新の状態から作る）。
4. 画面表示の管理は一箇所にまとめる。render() が走っても、図書館を開いている間は町画面が再表示されたり図書館画面が消えたりしないこと。閉じれば通常の町画面に戻る。
5. キーボード操作は keynav.js の既存の仕組みに統合する。開いた直後は（キーボード利用時）カテゴリタブへフォーカスし、Esc または「町へ戻る」で町へ戻り、図書館ボタンへフォーカスが戻る。タブのキー操作（左右・A/D・Home/End、Q/E、検索への / ）はページ版の挙動を維持する。図書館画面を開いている間、移動キー等のゲーム操作が背後に漏れないこと。
6. 画像の色付けはページ版と同じ見た目（固定の色付けフィルタ、目撃のみは brightness(.75) saturate(.6)）を index.html 内で再現する。フィルタ定義の置き方は既存の #enemy-sprite-filters の流儀に合わせる。
7. CSS は index.html のスタイルシートへ移し、色は :root パレットのトークンで表す（tests/css-structure.cjs を通すこと）。狭い画面での1列表示・画像64px化も維持する。

## 取り消すもの（Amendment 1を含む）

- openLibraryPage() のページ遷移（location.assign）、遷移前の save()、sessionStorage 'ash-library-keys' の受け渡し。
- keynav.js の location.hash==='#library' の分岐。
- Amendment 1 の変更一式: game.js の pageshow リスナー、save() の成否返却（元の形に戻す）、scripts/sim/harness.cjs のイベント配送と location.reload の記録、tests/library.cjs の Amendment 1 用テストブロック。ページ遷移がなくなるため、これらの対策は不要になる。

## テスト

- tests/library-page-browser.py と tests/library_page.py は削除する。
- 図書館画面のブラウザテストを新設（または既存の図書館系テストへ移行）し、少なくとも次を検証する: 町から開くと町画面が隠れて図書館画面が出る、検索で絞り込める、未発見の情報は検索で見つからない、確定したモンスターに画像が出る、戻る操作で町へ戻り図書館ボタンにフォーカスが戻る、Esc でも戻れる。
- tests/library.cjs は新しい開閉の形に合わせて直す（遷移の検証は画面切り替えの検証へ）。
- 120-library-display-browser.py と town-keys-browser.py がページ前提の検証を含んでいれば、画面前提へ移行する。

## 文書

- docs/ARCHITECTURE.md、docs/HANDOFF.md、docs/SPECIFICATION.md、README.md、dist/README.md のうち、別ページとして記述した箇所を同一HTML内の一画面の記述へ直す。

## 対象外・制約

- 記録条件、カタログの中身、検索の意味（未発見情報を漏らさない）、画像の選択規則、セーブ形式 ash-v1 は変更しない。
- docs/devlog/ 配下と MANIFEST.sha256 は変更しない（Muse の記録工程で扱う）。
- 変更は作業ツリーに残すこと（コミットしない）。

## 検証

- `node tests/game.cjs`、`python3 scripts/compile-monsters.py --check`、sim セルフテストを通す。
- ブラウザテストは全本を通す（サンドボックスで実行できない場合は、その旨を報告に明記する。Muse が実測する）。
