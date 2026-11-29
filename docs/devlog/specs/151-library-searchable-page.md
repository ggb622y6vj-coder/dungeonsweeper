# 指示書151: 図書館を検索できる別ページにする（モンスター画像付き）

日付: 2026-11-29
ブランチ: claude/beautiful-ride-lp0z93
根拠: Claude（Claude Code ウェブセッション）が試行として作成したブランチを、オーナーが「指示書151として正式に進める」と決定して採用したもの。実装は既存コミット de38b53、本指示書はその内容を正本として記録する。

## 1. 目的

町の図書館を、ダイアログから検索・絞り込みのできる別ページへ移す。あわせて、指示書150で入ったモンスター固有画像を図書館のモンスターカードにも表示する。

## 2. 変更内容

- 町の「図書館」ボタンは、保存してから `dist/library.html` を開く。図書館ページはセーブ（ash-v1）を読み取り専用で表示し、モンスター・アイテム・呪文をそれぞれ1ページに並べる。
- 検索（かな・全角半角の揺れを吸収）と絞り込み（階・種族・種類・職業・系統・記録状態）を備え、表示状態は URL に保持する。検索と絞り込みは各項目が表示している内容だけを対象とし、未発見の名前・種族・アイテムIDでは引けない。
- Esc または戻るリンクで町へ戻り、図書館ボタンにフォーカスが戻る。
- モンスターカードの画像は、確定済みは固有画像、目撃のみは種族画像、未遭遇は画像なし。目撃のみのモンスターにも種族を表示する。
- スプライト表（RACE_SPRITES / MONSTER_SPRITES）は `dist/game.js` から `dist/monsters.js` へ移し、`monsterSpritePath(id, identified)` の背後に置く。戦闘側の `enemySpritePath` は委譲のみとし、画像パスの意味は変えない。
- `dist/library.js` は記録処理を保持し、ダイアログ描画を `libraryCatalog()`・`librarySelect()`・`libraryProgressText()` に置き換える。図書館ダイアログ、そのスタイル、keynav の図書館向け分岐は削除する。

## 3. テスト

- Node 側はカタログ（libraryCatalog 等）を検証し、ブラウザ側はページを検証する（tests/library_page.py 経由）。タブ専用だったブラウザテスト2本は tests/library-page-browser.py に置き換える。検証の強さは落とさない。
- 戦闘の画像表示（tests/monster-sprites.cjs、tests/enemy-display-browser.py）は従来どおり合格すること。

## 4. 文書・MANIFEST

- SPECIFICATION・ARCHITECTURE・HANDOFF の図書館の記述を現状に合わせる（実装コミットで実施済み）。
- MANIFEST.sha256 を再生成する（実装コミットでは未実施だったため、記録工程で補う）。
- docs/devlog/reports/151.md を作成し、docs/devlog/TIMELINE.md に151の行を追加する。

## 5. 対象外

- セーブ形式の変更（ash-v1 のまま）。
- 図書館の記録条件・記録内容の変更。
- 戦闘画面の画像表示位置・大きさ・色付けの変更。
