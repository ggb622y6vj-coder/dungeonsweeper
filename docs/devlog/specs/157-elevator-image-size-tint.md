# 指示書157: 昇降機の画像を小さくし、階の色に合わせる

日付: 2026-11-30
根拠: オーナーの指示（2026-11-30）。担当: Codex（gpt-6.2-sol・high）。

## 現行

昇降機の行き先選択ダイアログ（#elevatorpick）では、assets/elevator.png（48×48、グレー4階調＋透明）が幅240pxで表示され、色はグレーのまま。上下の間隔も詰まっている。

## 変更

- 画像の表示幅を 240px から 120px に小さくする。
- ダイアログ全体の余白に合わせて、画像の上下に適度な間隔を付ける（見出しや行き先ボタンとくっつかないようにする）。横方向は中央寄せのまま。
- 色を、今いる階のテーマ色に合わせる。モンスター画像と同じ仕組み（階テーマごとの SVG フィルタ filter:url(#enemy-{テーマ})）を使い、現在の階テーマ（1F=green、2〜3F=blue、4〜5F=yellow、6〜7F=orange、8〜9F=red、10F=purple）で表示する。階が変われば色も変わること。
- 画像ファイル自体（dist/assets/elevator.png）は変更しない。

## 対象外・制約

- 昇降機の行き先の選択肢や移動の処理は変更しない。
- 新しい色を CSS で使う場合は :root にトークンを追加する（tests/css-structure.cjs を通すこと）。
- SPECIFICATION.md、README.md、docs/devlog/ 配下、MANIFEST.sha256 は変更しない（記録工程で Muse が扱う）。本指示書ファイル自体も変更しない。
- 変更は作業ツリーに残すこと（コミットしない）。

## 検証

- `node tests/game.cjs`、全 `tests/*.cjs`、`python3 scripts/compile-monsters.py --check`、sim セルフテストを通す。
- ブラウザテストは昇降機関係を中心に影響範囲を通す（サンドボックスで実行できない場合はその旨を明記する。Muse が実測する）。
