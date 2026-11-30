# 指示書153: 図書館のモンスターカードの並びを直し、HP等の情報は識別済みだけに出す

日付: 2026-11-30
根拠: オーナーの指示（2026-11-30）。対象は指示書152で整えた図書館画面のモンスターカード。
担当: Codex（gpt-6.2-sol・medium）。オーナーの解釈確認は 2026-11-30 12:24 JST に済み、担当の選択は同日 18:00 JST。

## 1. カードの並びを「モンスター名 → 不確定名 → HP等の情報」にする

- 現行（`dist/library.js` の `card()`）は見出し（モンスター名）→ HP等の情報（`.library-monster-stats`）→ 不確定名（`.library-subtext`）の順になっている。これを、見出し → 不確定名 → HP等の情報の順に入れ替える。
- 不確定名は識別済みのモンスターにだけ付く（`libraryCatalog()` で `subtext` は `known` のときだけ設定される）。目撃のみのモンスターは見出し自体が不確定名で、不確定名の行は追加しない。
- 見出しの色付きタグ（特殊能力）はそのまま見出しの列に残す。

## 2. HP・集団数・攻撃力をラベル付きのセルで見やすく出す

- 現行は `HP 2d5+3` のような span を横に並べただけの羅列（`.library-monster-stats` は flex）になっている。これをやめ、HP・集団数・攻撃力をそれぞれ「ラベル＋値」のセルに分けた独立した枠にする（3つのセルを並べる形）。
- 新しい色が要る場合は `:root` にトークンを追加して使う（`tests/css-structure.cjs` を通すこと）。390px 幅でも読めることをブラウザテストで確認する。
- 値は現行どおりダイス表記（HP は `libraryDice(d.hp)`、集団数は `libraryGroupDice(d.groupSize)`、攻撃力は `libraryDice(d.attack)`）。数値そのものは変えない。

## 3. HP等の情報は識別済みのモンスターだけに出す

- 152では目撃のみにも HP等の情報を出したが、これを取り消す。`libraryCatalog()` の `stats` は `seen` ではなく `known` のときだけ設定する。
- 目撃のみのカードは、見出し（不確定名）と種族・撃破数だけに戻る（`facts` は現行どおり種族と撃破数のみ）。
- 未遭遇のカードは現行どおり何も出さない。
- 検索の対象は表示している内容と一致させる。`stats` は `librarySearchText()` に含まれるため、識別済みだけに限定すれば検索も自動的に揃う。数値で検索できるのは識別済みのモンスターだけになることをテストで確認する。

## 対象外・制約

- 記録条件、セーブ形式、戦闘の計算は変更しない。
- 仕様書（SPECIFICATION.md）の「敵の数値を出さない方針の例外（図書館）」の一文は、152で戻した形から「識別済みのモンスターに限る」へ絞る必要がある。これは Muse の記録工程で扱い、実装者の対象外とする。
- docs/devlog/ 配下と MANIFEST.sha256 は変更しない（Muse の記録工程で扱う）。ただし本指示書ファイル自体は除く。
- 変更は作業ツリーに残すこと（コミットしない）。

## 検証

- `node tests/game.cjs`、全 `tests/*.cjs`、`python3 scripts/compile-monsters.py --check`、sim セルフテストを通す。
- ブラウザテストは図書館関係を中心に全本を通す（サンドボックスで実行できない場合はその旨を明記する。Muse が実測する）。
- 影響を受ける既存テストは想定に合わせて直す（`tests/library.cjs` の stats 検証、`tests/120-library-display-browser.py`・`tests/library-fields-browser.py`・`tests/library-identify-browser.py`・`tests/library-screen-browser.py` の `.library-monster-stats`／`.library-subtext` の位置・有無の検証、`tests/training-browser.py` の図書館表示の検証など）。
