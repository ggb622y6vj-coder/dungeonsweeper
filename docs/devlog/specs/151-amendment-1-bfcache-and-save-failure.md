# 指示書151 Amendment 1: bfcache 復元対策と保存失敗時の遷移中止

日付: 2026-11-29
対象ブランチ: claude/beautiful-ride-lp0z93
根拠: 指示書151のレビュー（Claude Code、opus、読み取り専用）の必須修正1・2。必須修正3（MANIFEST 未更新）は Muse の記録工程で対応するため、本 Amendment の対象外。

## 修正1: bfcache から復元された古いゲーム画面でセーブを巻き戻さない

現状: 図書館ページ（dist/library.html）からブラウザの履歴で戻ると、ゲーム画面が bfcache から古い状態（古い s）のまま復元される場合がある。その画面で save() が走ると、新しい進行を古いセーブで上書きする恐れがある。dist/*.js に pageshow 等の対策はない。

対応:
- ゲーム側（index.html で読み込まれるスクリプトのいずれか、既存の初期化の流儀に合う場所）に pageshow リスナーを追加し、`event.persisted` が真なら `location.reload()` する。通常の pageshow（persisted でない）では何もしない。
- 回帰テストを追加する。登録された実際のリスナーに対し、persisted=true の合成イベントで再読み込みが呼ばれ、persisted=false では呼ばれないことを検証する。ブラウザの bfcache 自体を Playwright で確定的に駆動できない場合は、Node 側のハーネスで実リスナーを検証する形でよい（テストが実コードを通ること）。

## 修正2: 保存に失敗したら図書館ページへ遷移しない

現状: `save()`（dist/game.js:112）は例外を握りつぶし、成否を返さない。`openLibraryPage()`（dist/library.js）は save() の結果を見ずに `location.assign('library.html')` するため、localStorage が使えない・容量超過のときに未保存の進行を失う恐れがある。

対応:
- `save()` が成功時に真、失敗時に偽を返すようにする。save() の呼び出し元は多数ある（render、party.js、recruits.js、寺院ダイアログ等）が、いずれも戻り値を使っていないため、他の呼び出し元の挙動は変えない。
- `openLibraryPage()` は save() が失敗したら遷移せず、`#townnotice` に保存できなかったため図書館を開けなかった旨を表示して false を返す。成功時の挙動（キーボード利用者向けの sessionStorage の処理を含む）は従来どおり。
- Node テストを追加する。localStorage.setItem が例外を投げる状態で openLibraryPage() を呼び、遷移しないこととお知らせが出ることを検証する。

## 対象外・制約

- library.html の直接開きはオーナーが許容したため、変更しない。
- セーブ形式 ash-v1、保存内容、図書館の記録処理は変更しない。
- docs/devlog/ 配下と MANIFEST.sha256 は変更しない（Muse の記録工程で扱う）。
- 変更は作業ツリーに残すこと（コミットしない）。

## 検証

- `node tests/game.cjs`、`python3 scripts/compile-monsters.py --check`、sim セルフテストを通す。
- 図書館まわりのブラウザテスト（library-page-browser.py、120-library-display-browser.py、town-keys-browser.py 等）と enemy-display-browser.py を通す。
