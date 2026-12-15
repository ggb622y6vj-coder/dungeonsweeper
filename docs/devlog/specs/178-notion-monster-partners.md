# 指示書178: NotionモンスターDBの随伴設定8件を反映する

## 背景

オーナーがNotionのモンスターDBを更新した。Museが全114件を現行データ（`data/notion-monsters.json` スナップショット）と照合した結果、差分は随伴モンスターの設定8件だけだった。新規・削除・その他の数値変更はない。いずれも随伴側と出現階が重なっているため、出現階の拡張は不要。

## 仕様

次の8件について、`data/monsters.csv` の「随伴モンスターID」「随伴率」列（現行は空欄・0）を設定する。対象行は確定名で特定する。

| 確定名 | 随伴モンスターID | 随伴率 |
|---|---|---|
| 戦闘グマ | rafflesia | 30 |
| 忍びの頭目 | hellhound | 30 |
| ヘルハウンド | minotaur | 30 |
| 感電ムカデ | crawler | 40 |
| 死霊魔導士 | fleshgolem | 40 |
| 真紅のミノタウロス | fleshgolem | 30 |
| 肉の巨像 | crawler | 50 |
| 毒竜 | crawler | 30 |

- `scripts/compile-monsters.py` で `dist/monster-data.js` を再生成する。生成JSだけを直接編集しない。
- `data/notion-monsters.json` の該当8行の「随伴モンスターID」「随伴率」を同じ値に更新する。他の行・他のフィールドは変更しない（群れの表記など既存スナップショットの形を保つ）。
- 上記以外のデータ、ゲームコード、セーブ形式は変更しない。

## テスト

- `node tests/game.cjs` が全て通ること（現行302 PASS。`tests/notion-sync.cjs` の差分0を含む）。
- `python3 scripts/compile-monsters.py --check` が通ること（モンスター114件）。
- 随伴の件数や対象を固定している既存テストがあれば、その箇所だけを新しい値に更新して報告書に挙げる。期待値を緩めない。

## 記録

- docs/devlog/reports/178.md を新規作成し、docs/devlog/TIMELINE.md に行を追加する（コミットハッシュは「未コミット」。Muse が統合時に記入する）。
- コミットと push はしない。変更は作業ツリーに残す。MANIFEST.sha256 の再生成もしない。
- SPECIFICATION.md、README.md、docs/HANDOFF.md は変更しない。
