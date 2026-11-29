# 実装構成と保存

## ファイル

| パス | 役割 |
|---|---|
| dist/index.html | ゲーム画面のHTML・CSS・dialog・script読込順 |
| dist/library.html | 図書館ページ（独立ページ、専用CSS）。ash-v1を読むだけで書き込まない |
| dist/library-page.js | 図書館ページの描画・検索・絞り込み・URLへの表示状態保存・キー操作 |
| dist/library.js | 図鑑の記録（ゲーム側）と、ページ・テスト共用のデータ化 `libraryCatalog`・検索 `librarySelect` |
| dist/game.js | 中央状態s、迷宮生成、移動、戦闘、描画、保存、ログ、商店・宝箱 |
| dist/combatui.js | 順番コマンド、対象選択、行動確認 |
| dist/recruits.js | キャラクター生成、登録・編成・抹消、登録簿の保存復元 |
| dist/training.js | 訓練所のUIと確認ダイアログ |
| dist/party.js | 職業識別、酒場、並べ替え、譲渡、装備概要、盗賊開封 |
| dist/balance.js | 職業、経験値曲線と移行 |
| dist/weapons.js | 武器17・防具9。防具もWEAPONS配列に追加 |
| dist/items.js | 薬2・消費・対象選択・スロット削除 |
| dist/spells.js | 呪文25・習得・MP・効果・選択UI |
| dist/flags.js | 旗種・発動・デバフ・ボタン |
| dist/traps.js | 床罠5種類 |
| data/monsters.csv | 敵31種類の編集正本 |
| scripts/compile-monsters.py | CSV検証・JS生成。固定IDは確定名に紐付く |
| dist/monster-data.js | 生成されたENEMIES。直接編集しない |
| dist/monsters.js | 敵特殊行動、戦闘終了、解呪、モンスター画像の選択 `monsterSpritePath`（戦闘・図書館共用） |
| tests/game.cjs | Node vm＋簡易DOM＋タイマーによる回帰テスト |

ビルド不要、classic scriptのグローバル共有。index.htmlのscript順を維持。迷宮はSVG、戦闘中の敵はシーンに重ねるHTMLの img で描く。種族画像は dist/assets/monsters/unknown/、識別済みの敵に使う固有画像は dist/assets/monsters/<ID>.png に同梱し、階層ごとのSVGフィルターで着色する。画像読込エラーは表示側で扱い、同じログ時点の代表個体をSVGの枠と文字で描き直す。フォント・CDN・バックエンドAPIへの依存はなく、distフォルダ単独で配信できる。

## 状態と保存

sが状態本体。localStorageのキー`ash-v1`にJSON保存。別端末・別ブラウザ・別ドメインとは共有しない。サーバーDB、アカウント別セーブ、クラウド同期はない。

- members：id,job,name,level,xp,maxHP,maxMP,str,ac,intelligence,piety,known,xpTargets等。
- hp,mp,inventory,equipped,armor,ailments：membersと同順の並行配列。装備はアイテムIDではなくinventory内の添字。
- reserve：控えのレコード。PARTY_FIELDSごとに1名分の状態を保持。
- floor,size,start,boss,pos,dir,cells：現在階。cellsはtrap,open,flag,type,spent,trapKind,chest等。
- floors：訪問階のマップ保存。帰還時破棄。
- enemy：units（id,uid,row,hp,rewarded,identified,sleep等）、boss,chestBattle,lootGold,pendingXP,pendingGold,pendingDrops,initiative,flagEffect等。
- commands,attackRows,magicPlans,itemPlans：選択した行動。UI側にcommandIndex等の一時変数もある。
- light,watchful,dumapicUses：帰還までの魔法状態。
- pendingBoss,pendingStairs,done,area：画面・イベント遷移のガード。

ensureProfile→ensureLibrary/ensureCareerHistory/ensureMagic/ensureProgression等が旧セーブを補完する（renderのたびに呼ばれ、新規状態の既定値埋めも兼ねる）。GitHub公開前の形式専用の移行（3人→6人パーティー変換、members導入前の状態、旧敵ID、スコア削除、真偽値の旗、healコマンド）は2026-11-16に削除した。対応する最古の形式は最初のGitHub Pages公開版（88b675f、2026-11-01）で、訓練所導入前の並列配列形式（partyVersion:1）である。公開版が書き出したセーブは保存時点で正規化済みのため変換は不要で、members配列を持つセーブはそのまま読む。公開前の形式は対象外とし、membersまたは並行配列（hp/mp/inventory/equipped/armor/ailments）を欠くセーブは起動時に安全に新規開始へ倒す。unitsのない戦闘は破棄する。初期状態生成と移行は同じではない。

## ログ同期

計算は同期で完了するが、log()でenemy・hp・mp・ailments・membersをstructuredCloneしキューへ格納。pumpLogが順番にdisplayCombat/displayVitalsへ適用。visibleCombat()はスナップショット優先。logBusy中は操作を抑止。ログ再生末尾で実状態へ復帰。

敵のhp=0とrewarded=trueは別の瞬間。ダメージログではまだ姿を残し、撃破ログで消す。enemyGroupsはrewardedのない列を表示順に詰める。rowは内部ID、indexが現在の表示位置。保存するのは実状態sで、ログ再生途中のキューは永続化しない。そのため途中リロード時は計算済みの結果で再開する。

## セーブを移す場合

このZIPに利用者のブラウザのlocalStorageは含まれない。開発用の空セーブから動く。元サイトの進行を移す必要がある場合は、別途セーブのエクスポート／インポート機能を追加すること。現時点で既存の機能と説明してはいけない。

## テストの限界

tests/game.cjsはブラウザではない。DOMの見た目、タッチ操作、dialogのフォーカス、スクロール、モバイルサイズは実ブラウザで確認が必要。テストのPASSは原作仕様の正しさや全ての境界条件を証明しない。

## 訓練所導入後の保存形式

`rosterVersion: 1` のセーブは `roster` に全登録者のPARTY_FIELDSレコードを保存し、`partyIds` に参加者のIDを隊列順に保存する。保存時に従来のmembers/hp等とreserveは重複して書き込まない。`restoreRoster` は起動時に戦闘処理が使用する並行配列と控えに復元する。実行中は既存処理がこれらの配列を更新し、保存時に最新値から登録簿を組み立てるため、戦闘・装備・レベルアップ後の値を失わない。

新規ゲームは空のパーティから開始。旧形式は既存の移行経路で読み取れるが、新機能は旧データ破棄を必要としない。迷宮再生成で登録者を初期化しない。生成時STRはbaseStrとして記録し、成長・レベル吸収に使用する。

`node tests/training.cjs` は生成範囲・400人のID/個体差・編成・装備保持・保存復元・成長/吸収・戦闘/呪文・全員抹消を検証。`tests/training-browser.py` は実Chromiumで訓練所操作と戦闘コマンド、保存復元、空パーティの導線をPC/スマートフォン幅で検証する。
