# 指示書183: 呪文「一掃」を削除する

## 依頼

2027-01-01、オーナー指示: 「一掃の呪文自体を無くしてください。」
経緯: 未探索マス全部に旗を立てて一掃を唱えるとフロア中の罠が一括解除できる攻略法が見つかったため、呪文そのものを削除する。実装は Claude Code（オーナー指定）。

## 現行挙動（コードで確認済み）

- `dist/spells.js` の `MAGIC` に `sweep`（一掃、僧侶Lv4、MP5、探索専用）があり、`castMagic` 内に専用処理がある（旗のある罠を全て解除し探索済みにする）。
- 呪文は全45件。`data/notion-spells.json`（Notion呪文DBのスナップショット）にも sweep の行があり、`tests/notion-sync.cjs` が45件で照合している。
- `docs/SPECIFICATION.md` の呪文表に sweep の行がある。
- 固定テスト: `tests/spells-flags.cjs`（sweep の挙動）、`tests/spells-update.cjs`（MP表に sweep:5）、`tests/118-milwa-spelllist-browser.py`（呪文一覧の並びに sweep を含む）。
- 既存セーブの習得一覧 `known` に `'sweep'` が残り得る。図書館の呪文記録にも残り得る。

## 変更内容

1. `MAGIC` から sweep の行を削除し、`castMagic` の sweep 専用処理も削除する。習得も使用もできなくなる。
2. 既存セーブ対策: 読み込み時（`ensureMagic` 等の既存の補修経路）に、パーティーと控えの `known` から `'sweep'` を取り除く。図書館の呪文記録に sweep があっても表示・件数に影響しないこと（必要なら同じ経路で取り除く）。セーブ形式 `ash-v1` 自体は変えない。
3. `data/notion-spells.json` から sweep の行を削除する（44件になる）。Notion側DBの行削除は Muse が別途行う。
4. `docs/SPECIFICATION.md` の呪文表から sweep の行を削除する。他の文書に一掃への言及があれば、現行仕様として書かれている箇所だけ直す（過去の指示書・報告書は直さない）。
5. 他の旗呪文（生贄の旗・壊滅の旗・減退の旗・大減退の旗・治癒の旗・大治癒の旗）は変更しない。

## 固定テストの更新（この指示書で許可する）

- `tests/spells-flags.cjs`: sweep の確認を削除し、代わりに「sweep が呪文一覧に存在せず、習得済みセーブからも取り除かれる」ことを確認する形にしてよい。PASS行の文言も合わせてよい。
- `tests/spells-update.cjs`: MP表から sweep を除く。
- `tests/notion-sync.cjs`: 呪文の件数を45から44に更新する（PASS行の文言も）。
- `tests/118-milwa-spelllist-browser.py`: 期待する呪文一覧から sweep を除く。
- 上記以外で呪文件数45を前提にしたテストが落ちた場合は、44への更新を許可するが、箇所と理由を報告に明記すること。無関係な失敗は期待値を変えずに報告して止まること。

## 検証

- `node tests/game.cjs` 全件 PASS（終了コードとPASS行数の両方）、`python3 scripts/compile-monsters.py --check`（114体）。
- ブラウザテストは Muse が別途実行する。

## 記録

- `docs/devlog/reports/183.md` に実施報告を書き、`docs/devlog/TIMELINE.md` に行を追加する（ハッシュは「未コミット」でよい）。
- コミットはしない。作業ツリーに変更を残すこと。
