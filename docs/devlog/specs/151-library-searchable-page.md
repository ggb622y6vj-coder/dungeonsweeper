# 指示書151: 図書館を検索できる一画面にする（モンスター画像付き）

日付: 2026-11-29
ブランチ: claude/beautiful-ride-lp0z93
根拠: Claude（Claude Code ウェブセッション）が試行として作成したブランチを、オーナーが「指示書151として正式に進める」と決定して採用したもの。試行は別HTMLページ（dist/library.html）だったが、オーナーが「別HTMLファイルが増える構成は不可。町から迷宮へ移るような同一HTML内の画面切り替えがよい」と判断したため、Amendment 2（specs/151-amendment-2-single-page-library.md）で同一HTML内の一画面へ作り直した。本指示書は最終形を正本として記録する。カタログ・検索・画像の実装は既存コミット de38b53 を土台とする。

## 1. 目的

町の図書館を、ダイアログから検索・絞り込みのできる専用画面（同一HTML内）へ移す。あわせて、指示書150で入ったモンスター固有画像を図書館のモンスターカードにも表示する。

## 2. 変更内容

- 町の「図書館」ボタンは、町画面から図書館画面（dist/index.html 内のセクション）へ切り替える。ページ遷移はなく、データは実行中の状態から開くたびにカタログを作る（セーブの読み直しはしない）。モンスター・アイテム・呪文はタブで切り替える。
- 検索（かな・全角半角の揺れを吸収）と絞り込み（階・種族・種類・職業・系統・記録状態）を備え、表示状態は URL ハッシュに保持する。検索と絞り込みは各項目が表示している内容だけを対象とし、未発見の名前・種族・アイテムIDでは引けない。
- Esc または「町へ戻る」ボタンで町画面へ戻り、図書館ボタンにフォーカスが戻る。
- モンスターカードの画像は、確定済みは固有画像、目撃のみは種族画像、未遭遇は画像なし。目撃のみのモンスターにも種族を表示する。
- スプライト表（RACE_SPRITES / MONSTER_SPRITES）は `dist/game.js` から `dist/monsters.js` へ移し、`monsterSpritePath(id, identified)` の背後に置く。戦闘側の `enemySpritePath` は委譲のみとし、画像パスの意味は変えない。
- `dist/library.js` は記録処理を保持し、ダイアログ描画を `libraryCatalog()`・`librarySelect()`・`libraryProgressText()` に置き換える。図書館ダイアログとそのスタイルは削除する。keynav には図書館画面のレイヤーを設け、開いている間はゲーム操作を背後に漏らさない。

## 3. テスト

- Node 側はカタログ（libraryCatalog 等）を検証し、ブラウザ側は同一ページ内の図書館画面を検証する（tests/library_screen.py 経由）。タブ専用だったブラウザテスト2本は tests/library-screen-browser.py に置き換える。検証の強さは落とさない。
- 戦闘の画像表示（tests/monster-sprites.cjs、tests/enemy-display-browser.py）は従来どおり合格すること。

## 4. 文書・MANIFEST

- SPECIFICATION・ARCHITECTURE・HANDOFF の図書館の記述を現状に合わせる（実装コミットで実施済み）。
- MANIFEST.sha256 を再生成する（実装コミットでは未実施だったため、記録工程で補う）。
- docs/devlog/reports/151.md を作成し、docs/devlog/TIMELINE.md に151の行を追加する。

## 5. 対象外

- セーブ形式の変更（ash-v1 のまま）。
- 図書館の記録条件・記録内容の変更。
- 戦闘画面の画像表示位置・大きさ・色付けの変更。
