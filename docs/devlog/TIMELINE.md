# 開発タイムライン / Development timeline

仕様番号ごとに1行。コミットは origin/main の `git log` から件名の番号（先頭の `NNN:` または `(NNN)`）で対応付けています。日付はコミット日（JST）です。`*` 付きの日付はコミットを特定できなかった行で、仕様ファイルの更新日を使っています。`†` は件名に番号がない初期コミットを内容から対応付けたもの（推定）です。023b/023e/026a/027b は提案・差し替えでコミットがありません。

| # | 日付 | 概要 | main コミット | 仕様 | レポート |
|---|---|---|---|---|---|
| 001 | 2026-11-01 | 001-bugfix-name-regex | `642c95f`† | [spec](specs/001-bugfix-name-regex.md) | [001-bugfix-name-regex-verify.md](reports/001-bugfix-name-regex-verify.md), [001-bugfix-name-regex.md](reports/001-bugfix-name-regex.md) |
| 001b | 2026-11-01 | 001b-bugfix-row-hit-modifier | `34beb5f`† | [spec](specs/001b-bugfix-row-hit-modifier-retry.md) | [001b-bugfix-row-hit-modifier-verify.md](reports/001b-bugfix-row-hit-modifier-verify.md), [001b-bugfix-row-hit-modifier.md](reports/001b-bugfix-row-hit-modifier.md), [001b-codex-retry-output.md](reports/001b-codex-retry-output.md) |
| 002 | 2026-11-01 | 002-bugfix-poison-death-log | `2298ca5`† | [spec](specs/002-bugfix-poison-death-log-retry.md) | [002-bugfix-poison-death-log-verify.md](reports/002-bugfix-poison-death-log-verify.md), [002-bugfix-poison-death-log.md](reports/002-bugfix-poison-death-log.md) |
| 003 | 2026-11-01 | 003-bugfix-attack-dead-branch | `52ab8f1`† | [spec](specs/003-bugfix-attack-dead-branch.md) | [003-bugfix-attack-dead-branch-verify.md](reports/003-bugfix-attack-dead-branch-verify.md), [003-bugfix-attack-dead-branch.md](reports/003-bugfix-attack-dead-branch.md) |
| 004 | 2026-11-02 | 004-bugfix-magicplans-length | `4efff57`† | [spec](specs/004-bugfix-magicplans-length.md) | [004-bugfix-magicplans-length-verify.md](reports/004-bugfix-magicplans-length-verify.md), [004-bugfix-magicplans-length.md](reports/004-bugfix-magicplans-length.md) |
| 005 | 2026-11-02 | 005-bugfix-chest-item-pool | `6d9fb09`† | [spec](specs/005-bugfix-chest-item-pool.md) | [005-bugfix-chest-item-pool-verify.md](reports/005-bugfix-chest-item-pool-verify.md), [005-bugfix-chest-item-pool.md](reports/005-bugfix-chest-item-pool.md) |
| 005a | 2026-11-02 | 005a-bugfix-chest-unequippable-message | `b22c023`† | [spec](specs/005a-bugfix-chest-unequippable-message.md) | [005a-bugfix-chest-unequippable-message-verify.md](reports/005a-bugfix-chest-unequippable-message-verify.md), [005a-bugfix-chest-unequippable-message.md](reports/005a-bugfix-chest-unequippable-message.md) |
| 006 | 2026-11-02 | 006-bugfix-summon-cap | `a73eebd`† | [spec](specs/006-bugfix-summon-cap.md) | [006-bugfix-summon-cap-verify.md](reports/006-bugfix-summon-cap-verify.md), [006-bugfix-summon-cap.md](reports/006-bugfix-summon-cap.md) |
| 007 | 2026-11-02 | 007-bugfix-combat-hide-numbers | `4ba9306`† | [spec](specs/007-bugfix-combat-hide-numbers.md) | [007-bugfix-combat-hide-numbers-verify.md](reports/007-bugfix-combat-hide-numbers-verify.md), [007-bugfix-combat-hide-numbers.md](reports/007-bugfix-combat-hide-numbers.md) |
| 010 | 2026-11-02 | 010-light-sim-tool | `ea7020b`† | [spec](specs/010-light-sim-tool-retry.md) | [010-light-sim-tool-codex-retry.md](reports/010-light-sim-tool-codex-retry.md), [010-light-sim-tool-retry.md](reports/010-light-sim-tool-retry.md), [010-light-sim-tool-verify.md](reports/010-light-sim-tool-verify.md), [010-light-sim-tool.md](reports/010-light-sim-tool.md) |
| 010a | 2026-11-02 | 010a-bugfix-sim-katino-policy | `8eb4706` | [spec](specs/010a-bugfix-sim-katino-policy.md) | [010a-bugfix-sim-katino-policy-verify.md](reports/010a-bugfix-sim-katino-policy-verify.md), [010a-bugfix-sim-katino-policy.md](reports/010a-bugfix-sim-katino-policy.md) |
| 011 | 2026-11-02 | 011-light-exp-split | `e43421e` | [spec](specs/011-light-exp-split.md) | [011-light-exp-split-codex-attempt1-output.md](reports/011-light-exp-split-codex-attempt1-output.md), [011-light-exp-split-codex-retry-output.md](reports/011-light-exp-split-codex-retry-output.md), [011-light-exp-split-verify.md](reports/011-light-exp-split-verify.md), [011-light-exp-split.md](reports/011-light-exp-split.md) |
| 012 | 2026-11-02 | 012-light-escape-rate | `73a9edd` | [spec](specs/012-light-escape-rate.md) | [012-light-escape-rate-codex-output.md](reports/012-light-escape-rate-codex-output.md), [012-light-escape-rate-verify.md](reports/012-light-escape-rate-verify.md), [012-light-escape-rate.md](reports/012-light-escape-rate.md) |
| 013 | 2026-11-02 | 013-light-guardian-escort | `6c02680` | [spec](specs/013-light-guardian-escort.md) | [013-light-guardian-escort-codex-output.md](reports/013-light-guardian-escort-codex-output.md), [013-light-guardian-escort-verify.md](reports/013-light-guardian-escort-verify.md), [013-light-guardian-escort.md](reports/013-light-guardian-escort.md) |
| 014 | 2026-11-02 | 014-light-trap-count | `3f04840` | [spec](specs/014-light-trap-count.md) | [014-light-trap-count-codex-output.md](reports/014-light-trap-count-codex-output.md), [014-light-trap-count-verify.md](reports/014-light-trap-count-verify.md), [014-light-trap-count.md](reports/014-light-trap-count.md) |
| 015 | 2026-11-02 | 015-light-flag-tuning | `76817d9` | [spec](specs/015-light-flag-tuning.md) | [015-light-flag-tuning-codex-output.md](reports/015-light-flag-tuning-codex-output.md), [015-light-flag-tuning-verify.md](reports/015-light-flag-tuning-verify.md), [015-light-flag-tuning.md](reports/015-light-flag-tuning.md) |
| 016 | 2026-11-02 | 016-light-floor-config-10f | `b3f0c26` | [spec](specs/016-light-floor-config-10f.md) | [016-light-floor-config-10f-codex-output.md](reports/016-light-floor-config-10f-codex-output.md), [016-light-floor-config-10f-verify.md](reports/016-light-floor-config-10f-verify.md), [016-light-floor-config-10f.md](reports/016-light-floor-config-10f.md) |
| 017 | 2026-11-02 | 017-light-monsters-4-10f | `e59a742` | [spec](specs/017-light-monsters-4-10f.md) | [017-light-monsters-4-10f-codex-output.md](reports/017-light-monsters-4-10f-codex-output.md), [017-light-monsters-4-10f-verify.md](reports/017-light-monsters-4-10f-verify.md), [017-light-monsters-4-10f.md](reports/017-light-monsters-4-10f.md) |
| 017b | 2026-11-02 | 017b-light-sim-floor-range | `085678d` | [spec](specs/017b-light-sim-floor-range.md) | [017b-light-sim-floor-range-codex-output.md](reports/017b-light-sim-floor-range-codex-output.md), [017b-light-sim-floor-range.md](reports/017b-light-sim-floor-range.md) |
| 017c | 2026-11-02 | 017c-bugfix-sim-gear-ignored | `679cb92` | [spec](specs/017c-bugfix-sim-gear-ignored.md) | [017c-bugfix-sim-gear-ignored-codex-output.md](reports/017c-bugfix-sim-gear-ignored-codex-output.md), [017c-bugfix-sim-gear-ignored.md](reports/017c-bugfix-sim-gear-ignored.md) |
| 018 | 2026-11-02 | 018-light-items-4-10f | `c143812` | [spec](specs/018-light-items-4-10f.md) | [018-light-items-4-10f-codex-output.md](reports/018-light-items-4-10f-codex-output.md), [018-light-items-4-10f-verify.md](reports/018-light-items-4-10f-verify.md), [018-light-items-4-10f.md](reports/018-light-items-4-10f.md) |
| 019 | 2026-11-02 | 019-light-chest-loot-table | `188ff14` | [spec](specs/019-light-chest-loot-table.md) | [019-light-chest-loot-table-codex-output.md](reports/019-light-chest-loot-table-codex-output.md), [019-light-chest-loot-table-verify.md](reports/019-light-chest-loot-table-verify.md), [019-light-chest-loot-table.md](reports/019-light-chest-loot-table.md) |
| 019a | 2026-11-02 | 019a-light-guardian-8f-9f-tuning | `78e51b7` | [spec](specs/019a-light-guardian-8f-9f-tuning.md) | [019a-light-guardian-8f-9f-tuning-codex-output.md](reports/019a-light-guardian-8f-9f-tuning-codex-output.md), [019a-light-guardian-8f-9f-tuning-verify.md](reports/019a-light-guardian-8f-9f-tuning-verify.md), [019a-light-guardian-8f-9f-tuning.md](reports/019a-light-guardian-8f-9f-tuning.md) |
| 019b | 2026-11-02 | 019b-light-ancientdragon-tuning | `c86181b` | [spec](specs/019b-light-ancientdragon-tuning.md) | [019b-light-ancientdragon-tuning-codex-output.md](reports/019b-light-ancientdragon-tuning-codex-output.md), [019b-light-ancientdragon-tuning-verify.md](reports/019b-light-ancientdragon-tuning-verify.md), [019b-light-ancientdragon-tuning.md](reports/019b-light-ancientdragon-tuning.md) |
| 01A | 2026-11-02 | 01A-heavy-10f-final-boss | `60eee8e` | [spec](specs/01A-heavy-10f-final-boss.md) | [01A-heavy-10f-final-boss-codex-output.md](reports/01A-heavy-10f-final-boss-codex-output.md), [01A-heavy-10f-final-boss-codex-report.md](reports/01A-heavy-10f-final-boss-codex-report.md), [01A-heavy-10f-final-boss-verify.md](reports/01A-heavy-10f-final-boss-verify.md), [01A-heavy-10f-final-boss.md](reports/01A-heavy-10f-final-boss.md) |
| 01Ab | 2026-11-02 | 01Ab-light-final-boss-tuning | `12be35f` | [spec](specs/01Ab-light-final-boss-tuning.md) | [01Ab-light-final-boss-tuning-codex-output.md](reports/01Ab-light-final-boss-tuning-codex-output.md), [01Ab-light-final-boss-tuning-codex-report.md](reports/01Ab-light-final-boss-tuning-codex-report.md), [01Ab-light-final-boss-tuning-verify.md](reports/01Ab-light-final-boss-tuning-verify.md) |
| 020 | 2026-11-02 | 020-heavy-death-status | `9e3291a` | [spec](specs/020-heavy-death-status.md) | [020-heavy-death-status-codex-output.md](reports/020-heavy-death-status-codex-output.md), [020-heavy-death-status-codex-report.md](reports/020-heavy-death-status-codex-report.md), [020-heavy-death-status-verify.md](reports/020-heavy-death-status-verify.md), [020-heavy-death-status.md](reports/020-heavy-death-status.md) |
| 020a | 2026-11-02 | 020a-bugfix-town-entry-message | `6451d7f` | [spec](specs/020a-bugfix-town-entry-message.md) | [020a-bugfix-town-entry-message-codex-output.md](reports/020a-bugfix-town-entry-message-codex-output.md), [020a-bugfix-town-entry-message-codex-report.md](reports/020a-bugfix-town-entry-message-codex-report.md) |
| 021 | 2026-11-02 | 021-heavy-temple | `f7a88e1` | [spec](specs/021-heavy-temple.md) | [021-heavy-temple-codex-output.md](reports/021-heavy-temple-codex-output.md), [021-heavy-temple-codex-report.md](reports/021-heavy-temple-codex-report.md), [021-heavy-temple-report.md](reports/021-heavy-temple-report.md), [021-heavy-temple-verify.md](reports/021-heavy-temple-verify.md) |
| 022 | 2026-11-02 | 022-light-lost-roster | `8eb1efa` | [spec](specs/022-light-lost-roster.md) | [022-light-lost-roster-codex-output.md](reports/022-light-lost-roster-codex-output.md), [022-light-lost-roster-report.md](reports/022-light-lost-roster-report.md), [022-light-lost-roster-verify.md](reports/022-light-lost-roster-verify.md) |
| 023 | 2026-11-02 | 023-light-inn | `493b82f` | [spec](specs/023-light-inn.md) | [023-light-inn-codex-output.md](reports/023-light-inn-codex-output.md), [023-light-inn-report.md](reports/023-light-inn-report.md), [023-light-inn-verify.md](reports/023-light-inn-verify.md) |
| 023a | 2026-11-02 | 023a-bugfix-inn-dead-levelup | `9866613` | [spec](specs/023a-bugfix-inn-dead-levelup.md) | [023a-bugfix-inn-dead-levelup-codex-output.md](reports/023a-bugfix-inn-dead-levelup-codex-output.md), [023a-bugfix-inn-dead-levelup-report.md](reports/023a-bugfix-inn-dead-levelup-report.md), [023a-bugfix-inn-dead-levelup-verify.md](reports/023a-bugfix-inn-dead-levelup-verify.md) |
| 023b | 2026-11-02* | 023b-light-early-inn-economy | — | [spec](specs/023b-light-early-inn-economy.md) | — |
| 023c | 2026-11-02 | 023c-light-town-full-heal（023b は取り下げ・ユーザー決定） | `6539a46` | [spec](specs/023c-light-town-full-heal.md) | [023c-light-town-full-heal-report.md](reports/023c-light-town-full-heal-report.md), [023c-light-town-full-heal-verify.md](reports/023c-light-town-full-heal-verify.md) |
| 023d | 2026-11-02 | 023d-bugfix-training-browser-backtown | `b59952e` | [spec](specs/023d-bugfix-training-browser-backtown.md) | [023d-bugfix-training-browser-backtown-report.md](reports/023d-bugfix-training-browser-backtown-report.md), [023d-bugfix-training-browser-backtown-verify.md](reports/023d-bugfix-training-browser-backtown-verify.md) |
| 023e | 2026-11-02* | 023e-light-raised-hp-proposal | — | [spec](specs/023e-light-raised-hp-proposal.md) | — |
| 023f | 2026-11-02 | 023f-light-temple-full-hp（023e は取り下げ・ユーザー決定） | `e9223cf` | [spec](specs/023f-light-temple-full-hp.md) | [023f-light-temple-full-hp-report.md](reports/023f-light-temple-full-hp-report.md), [023f-temple-full-heal-verify.md](reports/023f-temple-full-heal-verify.md) |
| 023g | 2026-11-02 | 023g-light-browser-test-chrome-path | `c654cc6` | [spec](specs/023g-light-browser-test-chrome-path.md) | [023g-light-browser-test-chrome-path-report.md](reports/023g-light-browser-test-chrome-path-report.md), [023g-verify.md](reports/023g-verify.md) |
| 024 | 2026-11-02 | 024 [light] 帰還時に自動レベルアップし、宿屋（馬小屋）を廃止する | `5e27d8f` | [spec](specs/024-light-auto-levelup-remove-inn.md) | [024-light-auto-levelup-remove-inn-report.md](reports/024-light-auto-levelup-remove-inn-report.md), [024-verify.md](reports/024-verify.md) |
| 025 | 2026-11-02 | 025 [heavy] 町に「図書館」を追加する（モンスター図鑑・アイテム図鑑） | `7b009b0` | [spec](specs/025-heavy-library.md) | [025-heavy-library.md](reports/025-heavy-library.md), [025-verify.md](reports/025-verify.md) |
| 026 | 2026-11-02 | 026-light-temple-cost-scaling：寺院費用を低レベルで安く | `47f2a18` | [spec](specs/026-light-temple-cost-scaling.md) | [026-analysis.md](reports/026-analysis.md), [026-light-temple-cost-scaling.md](reports/026-light-temple-cost-scaling.md), [026-verify.md](reports/026-verify.md) |
| 026a | 2026-11-02* | 026a-light-2f3f-monster-dice：2F/3F 通常敵の物理ダイス平準化 | — | [spec](specs/026a-light-2f3f-monster-dice.md) | [026a-light-2f3f-monster-dice-report.md](reports/026a-light-2f3f-monster-dice-report.md) |
| 026b | 2026-11-02 | 026b-light-2f3f-monster-dice-v2：2F/3F 通常敵の物理ダイス平準化（026a 改訂版） | `82a0774` | [spec](specs/026b-light-2f3f-monster-dice-v2.md) | [026b-verify.md](reports/026b-verify.md), [026b.md](reports/026b.md) |
| 027 | 2026-11-02 | 027-heavy-status-panel-target-select：味方対象をパーティー欄のタップで選ぶ | `f392212` | [spec](specs/027-heavy-status-panel-target-select.md) | [027-verify.md](reports/027-verify.md), [027.md](reports/027.md) |
| 027b | 2026-11-02* | 027b-light-target-bar-below：対象選択バーをパーティー欄の下へ、「キャンセル」を「戻る」の位置に | — | [spec](specs/027b-light-target-bar-below.md) | [027b-light-target-bar-below-HOLD.md](reports/027b-light-target-bar-below-HOLD.md) |
| 027c | 2026-11-02 | 027b-light-target-bar-below：対象選択バーをパーティー欄の下へ、「キャンセル」を「戻る」の位置に | `d5f19e5` | [spec](specs/027c-light-target-bar-below-v2.md) | [027c-light-target-bar-below-v2.md](reports/027c-light-target-bar-below-v2.md), [027c-verify.md](reports/027c-verify.md) |
| 028 | 2026-11-02 | 028-light-town-menu-layout：町メニューのレイアウト整理 | `8dcc206` | [spec](specs/028-light-town-menu-layout.md) | [028-light-town-menu-layout.md](reports/028-light-town-menu-layout.md), [028-verify.md](reports/028-verify.md) |
| 029 | 2026-11-02 | 029-light-auto-temple-on-return：帰還時に死者を自動で寺院へ | `05c6c47` | [spec](specs/029-light-auto-temple-on-return.md) | [029-light-auto-temple-on-return.md](reports/029-light-auto-temple-on-return.md), [029-verify.md](reports/029-verify.md) |
| 029a | 2026-11-02 | 029a bugfix: 酒場のパーティ編成で死亡/灰/ロストを加入できない様にする | `16eaced` | [spec](specs/029a-bugfix-tavern-dead-join.md) | [029a-bugfix-tavern-dead-join.md](reports/029a-bugfix-tavern-dead-join.md), [029a-verify.md](reports/029a-verify.md) |
| 029b | 2026-11-02 | 029b light: 町でロードした時、パーティ内の死亡/灰/ロストを寺院へ自動搬送 | `987558e` | [spec](specs/029b-light-load-carry-nonok.md) | [029b-light-load-carry-nonok.md](reports/029b-light-load-carry-nonok.md), [029b-verify.md](reports/029b-verify.md) |
| 030 | 2026-11-02 | 030-heavy-corpse-on-wipe | `3027892` | [spec](specs/030-heavy-corpse-on-wipe.md) | [030-heavy-corpse-on-wipe-codex-output.md](reports/030-heavy-corpse-on-wipe-codex-output.md), [030-heavy-corpse-on-wipe-codex-report.md](reports/030-heavy-corpse-on-wipe-codex-report.md), [030-heavy-corpse-on-wipe-report.md](reports/030-heavy-corpse-on-wipe-report.md), [030-heavy-corpse-on-wipe-verify.md](reports/030-heavy-corpse-on-wipe-verify.md) |
| 030a | 2026-11-02 | 030a-bugfix-sim-wipe-deaths | `e7f6594` | [spec](specs/030a-bugfix-sim-wipe-deaths.md) | [030a-bugfix-sim-wipe-deaths-codex-output.md](reports/030a-bugfix-sim-wipe-deaths-codex-output.md), [030a-bugfix-sim-wipe-deaths-report.md](reports/030a-bugfix-sim-wipe-deaths-report.md) |
| 031 | 2026-11-02 | 031-heavy-corpse-rescue | `84d5396` | [spec](specs/031-heavy-corpse-rescue.md) | [031-heavy-corpse-rescue-codex-output.md](reports/031-heavy-corpse-rescue-codex-output.md), [031-heavy-corpse-rescue-codex-report.md](reports/031-heavy-corpse-rescue-codex-report.md), [031-heavy-corpse-rescue-report.md](reports/031-heavy-corpse-rescue-report.md), [031-heavy-corpse-rescue-verify.md](reports/031-heavy-corpse-rescue-verify.md) |
| 032 | 2026-11-02 | 032 heavy: 行動不能メンバーの自動後退（前衛⇔後衛の自動入れ替え） | `c4b550e` | [spec](specs/032-heavy-auto-reorder-incapacitated.md) | [032-heavy-auto-reorder-incapacitated.md](reports/032-heavy-auto-reorder-incapacitated.md), [032-verify.md](reports/032-verify.md) |
| 033 | 2026-11-02 | 033 heavy: 石化（stone）の実装 | `253b827` | [spec](specs/033-heavy-petrification.md) | [033-petrification.md](reports/033-petrification.md), [033-verify.md](reports/033-verify.md) |
| 034 | 2026-11-02 | 034 [light] 石化解除でMPも全快にする | `0277c91` | [spec](specs/034-light-stone-cure-full-mp.md) | [034-light-stone-cure-full-mp.md](reports/034-light-stone-cure-full-mp.md), [034-verify.md](reports/034-verify.md) |
| 035 | 2026-11-02 | 035 [light][bugfix] 状態異常オブジェクトの形と afflict の種類判定を整理する（036/037の前提） | `95198ec` | [spec](specs/035-light-bugfix-ailment-shape.md) | [035-light-bugfix-ailment-shape.md](reports/035-light-bugfix-ailment-shape.md), [035-verify.md](reports/035-verify.md) |
| 036 | 2026-11-02 | 036 [heavy] 沈黙とモンティノ | `aaf7324` | [spec](specs/036-heavy-silence-montino.md) | [036-heavy-silence-montino.md](reports/036-heavy-silence-montino.md), [036-verify.md](reports/036-verify.md) |
| 037 | 2026-11-02 | 037 [heavy] 恐怖 | `a754406` | [spec](specs/037-heavy-fear.md) | [037-heavy-fear.md](reports/037-heavy-fear.md), [037-verify.md](reports/037-verify.md) |
| 038 | 2026-11-02 | 038 [heavy] キーボード操作の基盤（フォーカス移動・決定・戻る） | `6e6d80c` | [spec](specs/038-heavy-keyboard-focus-core.md) | [038-039-verify.md](reports/038-039-verify.md), [038-heavy-keyboard-focus-core.md](reports/038-heavy-keyboard-focus-core.md) |
| 039 | 2026-11-02 | 039 [light] 探索のキー割り当てと旗（F） | `4d928ad` | [spec](specs/039-light-exploration-keys-flag.md) | [038-039-verify.md](reports/038-039-verify.md), [039-light-exploration-keys-flag.md](reports/039-light-exploration-keys-flag.md) |
| 040 | 2026-11-03 | 040 [heavy] 町と施設のキーボード操作 | `99e8118` | [spec](specs/040-heavy-keyboard-town-facilities.md) | [040-heavy-keyboard-town-facilities-HOLD.md](reports/040-heavy-keyboard-town-facilities-HOLD.md), [040-heavy-keyboard-town-facilities.md](reports/040-heavy-keyboard-town-facilities.md), [040-verify.md](reports/040-verify.md) |
| 041 | 2026-11-03 | 041 [heavy] 戦闘・確認・各種ダイアログのキーボード操作 | `711e286` | [spec](specs/041-heavy-keyboard-battle-dialogs.md) | [041-keyboard-battle-dialogs.md](reports/041-keyboard-battle-dialogs.md), [041-verify.md](reports/041-verify.md) |
| 042 | 2026-11-03 | 042 heavy: 敵の命中にモンスターLvを反映 | `885a4f3` | [spec](specs/042-heavy-monster-level-hit.md) | [042-heavy-monster-level-hit.md](reports/042-heavy-monster-level-hit.md), [042-verify.md](reports/042-verify.md) |
| 043 | 2026-11-03 | 043 heavy: 新呪文マカニト（Lv8未満の敵を即死） | `1c25508` `219f6e2` | [spec](specs/043-heavy-makanito.md) | [043-heavy-makanito.md](reports/043-heavy-makanito.md), [043-verify.md](reports/043-verify.md) |
| 044 | 2026-11-03 | 044 light: 既存ラカニトのLv判定を整理 | `4b70d1c` | [spec](specs/044-light-lakanito-level-rule.md) | [044-light-lakanito-level-rule.md](reports/044-light-lakanito-level-rule.md), [044-verify.md](reports/044-verify.md) |
| 045 | 2026-11-03 | 045 light: ディスペル（消え去った）の敵Lv係数を Wizardry 式に | `6472066` | [spec](specs/045-light-dispel-undead-wiz.md) | [045-light-dispel-undead-wiz.md](reports/045-light-dispel-undead-wiz.md), [045-verify.md](reports/045-verify.md) |
| 046 | 2026-11-03 | 046 [light] 「戦う」の対象列が全滅していたら自動で別の列へ切り替える | `cf747bd` | [spec](specs/046-light-fight-auto-retarget.md) | [046-light-fight-auto-retarget.md](reports/046-light-fight-auto-retarget.md), [046-verify.md](reports/046-verify.md) |
| 047 | 2026-11-03 | 047 [light] 味方対象のプルダウン選択を廃止し、パーティー枠選択に統一 | `0c4eb24` | [spec](specs/047-light-remove-ally-target-select.md) | [047-light-remove-ally-target-select.md](reports/047-light-remove-ally-target-select.md), [047-verify.md](reports/047-verify.md) |
| 048 | 2026-11-03 | 048 [light] 拾ったアイテムは使える職業のメンバーを優先して受け取る | `7c88d18` | [spec](specs/048-light-loot-class-priority.md) | [048-light-loot-class-priority.md](reports/048-light-loot-class-priority.md), [048-verify.md](reports/048-verify.md) |
| 049 | 2026-11-03 | 049 [light] Gray out petrified members and make them unselectable when targeting | `f5ffafb` | [spec](specs/049-light-stone-member-grayout.md) | [049-light-stone-member-grayout.md](reports/049-light-stone-member-grayout.md), [049-verify.md](reports/049-verify.md) |
| 050 | 2026-11-03 | 050 [light] Clicking a grayed-out card and then pressing Space must not use anyt | `cd5e7ca` | [spec](specs/050-light-grayed-card-space-guard.md) | [050-light-grayed-card-space-guard.md](reports/050-light-grayed-card-space-guard.md), [050-verify.md](reports/050-verify.md) |
| 051 | 2026-11-03 | 051 [light] Sync monster names and unidentified names with the Notion monster DB | `d0b9307` | [spec](specs/051-light-monster-rename-unknown-sync.md) | [051-054-verify.md](reports/051-054-verify.md), [051-light-monster-rename-unknown-sync.md](reports/051-light-monster-rename-unknown-sync.md) |
| 052 | 2026-11-03 | 052 [light] Sync monster stats and specials with the Notion monster DB (keep pet | `0c520a0` | [spec](specs/052-light-monster-stat-special-sync.md) | [052-light-monster-stat-special-sync.md](reports/052-light-monster-stat-special-sync.md) |
| 053 | 2026-11-03 | 053 [light] Add the 氷半減 (half ice damage) resistance, and allow more than one re | `6ab6204` | [spec](specs/053-light-ice-half-resistance.md) | [053-light-ice-half-resistance.md](reports/053-light-ice-half-resistance.md) |
| 054 | 2026-11-03 | 054 [light] Add サッキュバス and ダイダラボチ (10F) from the Notion monster DB | `9d6c988` | [spec](specs/054-light-add-succubus-daidaraboti.md) | [051-054-verify.md](reports/051-054-verify.md), [054-light-add-succubus-daidaraboti.md](reports/054-light-add-succubus-daidaraboti.md) |
| 055 | 2026-11-03 | 055 [light] Guardian encounter: new message and 「戦う」/「戻る」 choices | `f6f91ba` | [spec](specs/055-light-guardian-encounter-text.md) | [055-057-verify.md](reports/055-057-verify.md), [055.md](reports/055.md) |
| 056 | 2026-11-03 | 056 [light] A defeated guardian never reappears (persists across town, regenerat | `67c7ef0` | [spec](specs/056-light-guardian-defeated-persist.md) | [056.md](reports/056.md) |
| 057 | 2026-11-03 | 057 [light] Priest spell: flood-fill exploration (minesweeper-style auto-reveal) | `3d91187` | [spec](specs/057-light-priest-floodfill-spell.md) | [055-057-verify.md](reports/055-057-verify.md), [057.md](reports/057.md) |
| 058 | 2026-11-03 | 058 [light] 「識別」を列指定・確率成功にする | `f3f1234` | [spec](specs/058-light-identifyfoe-row-chance.md) | [058-060-verify.md](reports/058-060-verify.md), [058-questions.md](reports/058-questions.md), [058.md](reports/058.md) |
| 059 | 2026-11-03 | 059 [light] 図書館のモンスター情報は「識別」の呪文で識別したものだけ開示する | `78bf21d` | [spec](specs/059-light-library-unlock-by-identify.md) | [059.md](reports/059.md) |
| 060 | 2026-11-03 | 060 [light] 図書館のモンスター情報の項目・表記の変更と状態異常タグ | `6662bc1` | [spec](specs/060-light-library-monster-fields.md) | [058-060-verify.md](reports/058-060-verify.md), [060.md](reports/060.md) |
| 061 | 2026-11-04 | 061 [light] モンスターの出現階を複数指定できるようにする（Notion 同期） | `e48c10a` | [spec](specs/061-light-monster-multi-floor.md) | [061-063-verify.md](reports/061-063-verify.md), [061-questions.md](reports/061-questions.md), [061.md](reports/061.md) |
| 062 | 2026-11-04 | 062 [light] シンキロウ・火車髑髏を追加する（Notion 同期） | `e51e65c` | [spec](specs/062-light-add-shinkirou-kashadokuro.md) | [062.md](reports/062.md) |
| 063 | 2026-11-04 | 063 [heavy] モンスターの呪文抵抗率（魔法使い呪文／僧侶呪文で別々） | `32018f8` | [spec](specs/063-heavy-monster-spell-resistance.md) | [061-063-verify.md](reports/061-063-verify.md), [063.md](reports/063.md) |
| 064 | 2026-11-04 | 064 [light] Notion のモンスター編集を反映する（3回目：19体） | `ced50eb` | [spec](specs/064-light-notion-monster-sync3.md) | [064-verify.md](reports/064-verify.md), [064.md](reports/064.md) |
| 065 | 2026-11-04 | 065 [light] スマホ表示では戦闘中に地図ボタンを隠す | `63f7710` | [spec](specs/065-light-mobile-hide-map-in-battle.md) | [065-shots](reports/065-shots/), [065-shots-live](reports/065-shots-live/), [065-verify.md](reports/065-verify.md), [065.md](reports/065.md) |
| 066 | 2026-11-04 | 066 [light] 識別呪文で図書館に初めて登録されたときの専用ログ | `a98843e` | [spec](specs/066-light-identify-library-log.md) | [066-067-shots-live](reports/066-067-shots-live/), [066-067-verify.md](reports/066-067-verify.md), [066-shots](reports/066-shots/), [066.md](reports/066.md) |
| 067 | 2026-11-04 | 067 [light] 図書館のモンスター情報から確率（%）表記を消す | `fe1565e` | [spec](specs/067-light-library-tags-no-percent.md) | [066-067-shots-live](reports/066-067-shots-live/), [066-067-verify.md](reports/066-067-verify.md), [067-shots](reports/067-shots/), [067.md](reports/067.md) |
| 068 | 2026-11-04 | 068 [heavy] 昇降機 | `d1caaad` | [spec](specs/068-heavy-elevator.md) | [068-shots](reports/068-shots/), [068-shots-live](reports/068-shots-live/), [068-verify.md](reports/068-verify.md), [068.md](reports/068.md) |
| 069 | 2026-11-04 | 069 [light] 僧侶の「呪いを解く」を、選んだ敵 1 列だけにする | `7762131` | [spec](specs/069-light-priest-dispel-row.md) | [069-shots](reports/069-shots/), [069-shots-live](reports/069-shots-live/), [069-verify.md](reports/069-verify.md), [069.md](reports/069.md) |
| 070 | 2026-11-04 | 070 戦闘コマンド：「戻る」位置固定・「逃げる」を先頭メンバーのみ・「クイック攻撃」追加 | `d79e7aa` | [spec](specs/070-medium-battle-back-escape-quick.md) | [070-shots](reports/070-shots/), [070-shots-live](reports/070-shots-live/), [070-verify.md](reports/070-verify.md), [070.md](reports/070.md) |
| 071 | 2026-11-04 | 071 クイック攻撃ボタンを見出し横の小ボタンに（main e393da0 から） | `aca4692` | [spec](specs/071-light-quick-attack-header.md) | [071-shots](reports/071-shots/), [071-shots-live](reports/071-shots-live/), [071-verify.md](reports/071-verify.md), [071.md](reports/071.md) |
| 072 | 2026-11-04 | 072 Notionのモンスター・呪文DBの更新をゲームデータに反映する | `c60e4d0` | [spec](specs/072-heavy-notion-monster-spell-sync.md) | [072-shots](reports/072-shots/), [072-shots-live](reports/072-shots-live/), [072-verify.md](reports/072-verify.md), [072.md](reports/072.md) |
| 073 | 2026-11-05 | 073 [light][bugfix] ログで「解毒剤」の一部が呪文色になる | `2b74186` | [spec](specs/073-light-antidote-log-color.md) | [073-shots](reports/073-shots/), [073-verify.md](reports/073-verify.md), [073.md](reports/073.md) |
| 074 | 2026-11-05 | 074 [light] 図書館の呪文を「魔法使い」「僧侶」タブに分ける | `hold/074` | [spec](specs/074-light-library-spell-job-tabs.md) | [074-shots](reports/074-shots/), [074-verify.md](reports/074-verify.md), [074.md](reports/074.md) |
| 075 | 2026-11-06 | 075 [light] 図書館の呪文詳細から「職業」欄を削除／盗賊の罠解除（遠征中1回）（hold/075・push済み） | `fe3b400` | [spec](specs/075-light-spell-job-row-and-thief-disarm.md) | [075-shots](reports/075-shots/), [075.md](reports/075.md) |
| 076 | 2026-11-06 | 076 [light] エレベーター到着時に上昇する階段を最初から見せない（hold/076・push済み） | `d5ed8db` | [spec](specs/076-light-elevator-stairs-hidden.md) | [076.md](reports/076.md) |
| 077 | 2026-11-06 | 077 [light] 階移動ログ／階層テーマカラー／図書館の詳細ウィンドウ廃止／鍛冶屋タブと購入ポップアップ（hold/077・push済み） | `586238d` | [spec](specs/077-mixed-floorlog-theme-library-shop.md) | [077.md](reports/077.md) |
| 078 | 2026-11-06 | 078 [light] マス数が多い階で地図のアイコンが下にずれる不具合の修正（hold/078・push済み） | `333c20d` | [spec](specs/078-bugfix-map-cell-icon-alignment.md) | [078.md](reports/078.md) |
| 079 | 2026-11-06 | 079 [mixed] 鍛冶屋のヘッダー固定／テーマカラーを視界とステータス画面へ拡張／Notion同期（モンスター96・アイテム72・呪文34、Amendment 1で新呪文2種と新武器15種の効果まで実装） | `3c49784` | [spec](specs/079-shop-header-theme-scene-notion-spells.md) | [079.md](reports/079.md) |
| 080 | 2026-11-07 | 080 [UI] 図書館のタブ分けと並び替え（呪文はレベル順＋見出し／アイテムは分類タブ＋表示整理／モンスターは階タブ＋2列）（hold/080） | `b9aea8b` | [spec](specs/080-library-tabs-sorting.md) | [080.md](reports/080.md) |
| 081 | 2026-11-07 | 081 [notion] Notion 呪文DBの表記を実態に合わせて修正（呪文低効率→呪文抵抗、nofice の ID セル正常化）しゲーム側へ同期(hold/081) | `05a3268` | [spec](specs/081-notion-spell-wording.md) | [081.md](reports/081.md) |
| 082 | 2026-11-07 | 082 [generation] 罠の「階段までの道」保護を1Fのみに限定（2F以降は道筋にも罠を配置）(hold/082) | `48a04c5` | [spec](specs/082-trap-path-floor1-only.md) | [082.md](reports/082.md) |
| 083 | 2026-11-07 | Notion差分の実装: モンスター新規4種（100種）＋ブレス付随効果、呪文新規7件（41件、旗呪文・一掃・誘惑・再抽選）と習得Lv変更 | (hold/083) | `430686f` |
| 086 | 2026-11-08 | 呪文リストを習得済みのみに表示、探索中は戦闘専用呪文をグレーアウト | (hold/086) | `b7200f2` |
| 087 | 2026-11-08 | 昇降機で戻ったとき、探索済みの階段は見えたままにする（未探索の階段は従来どおり秘匿） | (hold/087) | `f528314` |
| 088 | 2026-11-08 | 床の罠と宝箱の罠に「落とし穴」を追加（パーティーを下の階のランダムなマスへ強制転移、10Fでは不発） | (hold/088) | `b4053ff` |
| 089 | 2026-11-08 | 特性テストの追加（階層移動3経路の現行挙動を固定。ゲームコード変更なし） | (hold/089) | `2102d3d` |
| 090 | 2026-11-09 | 階層移動の骨格共通化リファクタリング（enterFloor ヘルパー新設、到着処理は各関数に残置、挙動変更なし） | (hold/090) | `91828ca` |
| 091 | 2026-11-09 | 発動中の呪文の確認（透視・警戒結界・鉄壁）と重複使用防止、気付け薬ログの「沈黙」の色修正、装備できない装備のボタン非表示 | (hold/091) | `d05fd8f` |
| 092 | 2026-11-09 | AGI（俊敏性）の導入と俊敏性を用いた戦闘の行動順（combatActionOrder 共通化、敵はレベルから導出、回帰テスト新設） | (hold/092) | `8e2945a` |
| 093 | 2026-11-09 | 落とし穴で生成された階の上り階段が見えてしまう問題の修正（descendPitfall で生成時のみ開始マスを閉じる、回帰テスト追加） | (hold/093) | `0afc8c5` |
| 094 | 2026-11-09 | 転職システム第1段階：既存4職間の転職基盤（訓練所の転職、呪文の使用と習得の分離、系統タブ、セーブ互換） | (hold/094) | `def9584` |
| 095 | 2026-11-09 | 転職システム第2段階：上級4職（侍・君主・忍者・司教）の追加（前職条件、遅れて進む呪文習得、装備互換、固有の戦闘・罠能力、履歴修復と classChanged） | (hold/095) | `a241a40` |
| 085 | 2026-11-07 | 一人称ビューの未探索階段アイコン秘匿、地図ウィンドウのヘッダーに階表示、図書館の薬タブの件数表示削除、旧呪文名の整理（薬の説明とモンスター使用呪文） | (hold/085) | `1779fc0` |

| 096 | 2026-11-10 | 旗視（魔法使いLv5・MP5・確率習得）：周囲の旗数を探索者マス左下に表示し、町帰還まで持続 | `c93ade9` | [spec](specs/096-medium-mage-flag-count-spell.md) | [096.md](reports/096.md), [Grok Build 中断メモ](grok-build-notes.md) |

| 096b | 2026-11-10 | 旗視レビュー修正：発動中の理由優先、Lv5位置、旗数の読み上げ、遡及抽選なしの固定、075画像復元と出力先修正 | `e8f9abb` | [spec](specs/096b-medium-flagview-review-fixes.md) | [096b.md](reports/096b.md) |
| 097 | 2026-11-10 | 麻痺の自然回復を廃止（tick で解けず、治療は強壮・気付け薬・真回復・帰還のみ） | (hold/097) | `c8f656b` |
| 098 | 2026-11-10 | 石化は町（寺院）でのみ治療可能に（真回復で治せない）。Codex と Grok Build の比較実験で実装し Grok Build 版を採用 | (hold/098-grok) | [spec](specs/098-stone-cure-town-only.md) | [098.md](reports/098.md) |
| 099 | 2026-11-11 | レベルアップで5能力値が確率で増減（+30%/−10%）、VIT追加、最大HPを原作型に再計算。レベル吸収で能力値は戻らない | (hold/099) | [spec](specs/099-stat-growth-vit-hp-recalc.md) | [099.md](reports/099.md) |

## 番号なしレポート / Other reports

- [048a-verify.md](reports/048a-verify.md)
- [monster-hit-bonus.md](reports/monster-hit-bonus.md)
- [monster-spell-resist.md](reports/monster-spell-resist.md)
- [spell-guaranteed-why.md](reports/spell-guaranteed-why.md)
- [spell-learning-vs-original.md](reports/spell-learning-vs-original.md)
- [grok-build-notes.md](grok-build-notes.md)（096 の Grok Build 中断と、次に指示するときの注意）

| 100 | 寺院の蘇生成功率をVIT依存にする（上限は維持） | docs/devlog/specs/100-temple-chance-by-vit.md |

| 101 | セーブデータのJSON書き出し・読み込み | docs/devlog/specs/101-save-json-export-import.md |
| 102 | 2026-11-11 | Notion DBの差分反映（装備職・呪文MP・新規アイテム9件） |  | [spec](specs/102-notion-db-sync.md) |  |
| 103 | 2026-11-11 | 呪いを解くの対象列が1つのとき自動選択 | d8c08fc | [spec](specs/103-dispel-single-row-autoselect.md) | [実施](reports/103.md) |
| 104 | 2026-11-11 | 訓練所メニューの整理（タブ化・名前の変更・前職表示の削除ほか） | e850775 | [spec](specs/104-training-menu-reorganization.md) | [実施](reports/104.md) |
| 105 | 2026-11-11 | 転職時にMP上限が1割減少する | da28aa3 | [spec](specs/105-class-change-mp-reduction.md) | [実施](reports/105.md) |
| 106 | 2026-11-12 | アイテムボックスの導入 | 922d1f0 | [spec](specs/106-item-box.md) | [実施](reports/106.md) |
| 107 | 2026-11-12 | 薬のスタック所持 | 989b8ae | [spec](specs/107-item-stacking.md) | [実施](reports/107.md) |
| 108 | 2026-11-12 | 宝箱報酬を初代Wizardry #1型へ変更（敵別宝物テーブル・A/B/C 3枠抽選） | hold/108 | f4fb289 |
| 112 | 2026-11-14 | 必要経験値カーブの引き上げ（Lv9から1.2倍ずつ・最大6倍） | fe87592 | [spec](specs/112-xp-curve.md) | [実施](reports/112.md) |
| 113 | 2026-11-16 | 開く導線のない敵データ一覧ダイアログと残存ハンドラの整理 | 098d1bb | [spec](specs/113-dead-code-catalog.md) | [実施](reports/113.md) |
| 114 | 2026-11-17 | MPバーの背景に青系トークンを戻す（CSS整理の任意改善C-02） | 21d27fa | [spec](specs/114-mpbar-background.md) | [実施](reports/114.md) |
| 115 | 2026-11-18 | 3F中心部の「地図が見えない」ゾーン（半径3マス・32マス） | 82d04fc | [spec](specs/115-dark-zone-3f.md) | [実施](reports/115.md) |
| 116 | 2026-11-18 | 地図ブラインド時の「地図が反応しない！」通知と透視中のゾーン枠表示 | d4874a0 | [spec](specs/116-map-blind-notice-frame.md) | [実施](reports/116.md) |
| 117 | 2026-11-18 | 4F の反呪文ゾーン（呪文の解除・打ち消し、透視で赤破線の枠） | 78ef76f | [spec](specs/117-antimagic-zone-4f.md) | [実施](reports/117.md) |
| 118 | 2026-11-19 | 透視の階またぎ持続、宝箱ボタンの表記を「仕掛解除」に統一、呪文リストをレベル昇順に | dbc01a9 | [spec](specs/118-milwa-persistence-and-spell-list.md) | [実施](reports/118.md) |
| 119 | 2026-11-19 | 3F の回転床（1d4個、歩いて入ると向きがランダムに変わる、目印なし） | 2fa0ec9 | [spec](specs/119-spinner-3f.md) | [実施](reports/119.md) |
| 120 | 2026-11-21 | 図書館のモンスター情報に集団数（ダイス表記）と呪文抵抗（魔／僧）を追加、詳細を2列化、進捗表示を見出し行へ移動 | 00fc738 | [spec](specs/120-library-monster-display.md) | [実施](reports/120.md) |
| 121 | 2026-11-21 | アイテム鑑定と呪いの装備を導入（未鑑定入手、司教鑑定、鍛冶屋の鑑定・呪い解除、呪い付き装備4品） | 2618f16 | [spec](specs/121-item-identification-curse.md) | [実施](reports/121.md) |
| 122 | 2026-11-21 | 未鑑定品の表示と鑑定導線の見直し（謎の武器・謎の防具、司教鑑定をアイテム欄へ、「謎のアイテムを集める」、鍛冶屋に売買／鑑定タブ、常時警告の全廃） | 7f08094 | [spec](specs/122-identification-ui-rework.md) | [実施](reports/122.md) |
| 123 | 2026-11-21 | 反呪文の結界の説明、探索済みマスの遭遇率、撃破後の守護者の通常遭遇 | 64759e4 | [spec](specs/123-encounter-adjustments.md) | [実施](reports/123.md) |
| 124 | 2026-11-21 | 盗賊・忍者に「隠れる／奇襲」を追加。防御はターン開始時に潜伏解除 | bf7175b | [spec](specs/124-hide-ambush.md) | [実施](reports/124.md) |
| 125 | 2026-11-22 | 狭い画面で図書館のモンスター階タブを1行化し、高さを縮小 | 03ad092 | [spec](specs/125-library-floor-tabs.md) | [実施](reports/125.md) |
| 126 | 2026-11-22 | Notion更新を反映。モンスター8種追加・3種改名、呪文抵抗と宝物グループの更新、植物に特効を持つ伐採の鎌を追加 | 4667ac1 | [spec](specs/126-notion-data-update.md) | [実施](reports/126.md) |
| 127 | 2026-11-22 | 術者22種に系統・習得Lv別の詠唱を導入。戦闘中は敵グループで魔力低下を共有 | e528b82 | [spec](specs/127-enemy-spellcasting.md) | [実施](reports/127.md) |
| 128 | 2026-11-22 | ログ文8件を訂正し、悪魔・竜・魔獣に対する種族特効武器を6種追加 | 47fac1b | [spec](specs/128-log-text-and-new-weapons.md) | [実施](reports/128.md) |
| 129 | 2026-11-23 | 床罠「浮上穴」を追加。1つ上の階へ転移し、1Fでは不発 | 29ef368 | [spec](specs/129-upward-teleport-trap.md) | [実施](reports/129.md) |
| 130 | 2026-11-23 | モンスター随伴機能を混合方式で導入。設定例12種を先行 | 65de4d0 | [spec](specs/130-monster-partner.md) | [実施](reports/130.md) |
| 131 | 2026-11-23 | 随伴連鎖による最大4列の遭遇、前2列の代表アイコンと全列の行動可能数の表示 | d6d7ee5 | [spec](specs/131-formation-chain-and-enemy-display.md) | [実施](reports/131.md) |
| 132 | 2026-11-23 | 戦闘画面の敵列ラベルを短縮し、代表アイコン2つを左右に配置 | 7ccf776／c310f1c／1fbcd60 | [spec](specs/132-enemy-display-tweaks.md) | [実施](reports/132.md) |
| 133 | 2026-11-23 | 随伴設定を48種に拡張し、4種の出現階・15種の群れ・僧侶呪文抵抗・確定名を更新 | 31a51fa | [spec](specs/133-partner-table-expansion.md) | [実施](reports/133.md) |
| 134 | 2026-11-24 | 対象選択の列ラベルを「N：」に統一し、旧資料2件の確定名を「サラマンダー」に更新 | fb644e5 | [spec](specs/134-label-and-doc-unification.md) | [実施](reports/134.md) |
| 135 | 2026-11-24 | 巌熊・遊女の流し目・戦闘グマを追加。随伴設定を63種に更新。猛毒タケへの改名、チシャ猫の抵抗調整、ラフレシアの6F追加を反映 | a244570 | [spec](specs/135-notion-monsters-update.md) | [実施](reports/135.md) |
| 136 | 2026-11-24 | 迷宮のログダイアログを追加し、パーティー欄の区切りラベルを削除 | 0612b65 | [spec](specs/136-log-dialog-and-party-rank.md) | [実施](reports/136.md) |
| 137 | 2026-11-25 | 呪文14件の消費MPを引き下げ、僧侶に治癒の旗・大治癒の旗・示現を追加 | 未コミット | [spec](specs/137-spells-update.md) | [実施](reports/137.md) |
| 138 | 2026-11-25 | パーティー欄に呪文ダイアログを重ね、閉じる・探索呪文の発動・味方対象選択のキャンセルで復帰 | a4504dd | [spec](specs/138-stats-magic-return.md) | [実施](reports/138.md) |
| 139 | 2026-11-25 | 戦闘継続時のラウンド末尾に敵グループの前進を判定し、列IDを保持したままログと隊列を同期 | 0e59578 | [spec](specs/139-enemy-group-advance.md) | [実施](reports/139.md) |
| 140 | 2026-11-25 | 味方はラウンド終了時、敵は自分の行動順にレベルに応じて睡眠から回復。目覚めた敵はその手番で行動 | `861dd85` | [spec](specs/140-sleep-recuperation.md) | [実施](reports/140.md) |
| 141 | 2026-11-25 | 祈祷者3種を追加し、亡霊を「霧の幽霊」に改名。随伴69種、術者29種に更新し、能力値・モンスターLvを調整 | 5649920 | [spec](specs/141-notion-monsters-update.md) | [実施](reports/141.md) |
| 142 | 2026-11-26 | 敵からの直接装備ドロップとアイテムの最浅階を廃止。旧宝箱は価格上限内の装備を等確率で、薬は全5種から重み付きで抽選 | 002d058 | [spec](specs/142-remove-minfloor-and-direct-drops.md) | [実施](reports/142.md) |
| 143 | 2026-11-26 | 探索中に薬の対象選択をキャンセルすると、開いていたパーティー欄とアイテム画面が薬ダイアログの下に復帰 | `c3678c9` | [spec](specs/143-medicine-target-cancel-restore.md) | [実施](reports/143.md) |
| 144 | 2026-11-26 | 戦闘の前2列に階層色の種族ドット絵を表示し、戦闘中は正面と透視の斜め前の記号を隠す | `485e763` | [spec](specs/144-monster-race-sprites.md) | [実施](reports/144.md) |
| 145 | 2026-11-26 | 探索中の呪文発動完了で呪文画面とパーティー欄を閉じ、迷宮画面に戻る | `c99f7d9` | [spec](specs/145-spell-cast-closes-stats.md) | [実施](reports/145.md) |
| 146 | 2026-11-26 | 戦闘シーンの背景に黒い暗幕を重ね、モンスター画像の目標サイズを1.15倍にする | `8c406ba` | [spec](specs/146-combat-scene-shade-and-larger-sprites.md) | [実施](reports/146.md) |
| 147 | 2026-11-26 | 昇降機の階層選択ダイアログにドット絵を表示 | `62f96ab` | [spec](specs/147-elevator-dialog-image.md) | [実施](reports/147.md) |
| 148 | 2026-11-26 | 5Fの各象限に地図無効・反呪文の結界を抽選し、HPかMPを一度だけ全回復できる命の泉を追加 | `269c117` | [spec](specs/148-floor5-quadrant-zones-and-fountain.md) | [実施](reports/148.md) |
| 149 | 2026-11-27 | 戦闘中のモンスター画像と代替表示を下げ、クイック攻撃で後衛の近距離武器装備の盗賊・忍者が潜伏・奇襲 | 2a4bff1 | [spec](specs/149-sprite-position-and-quick-stealth.md) | [実施](reports/149.md) |
| 150 | 2026-11-28 | 確定済みの敵を114体の固有ドット絵で表示（未確定の間は種族画像のまま） | 792a61f | [spec](specs/150-monster-unique-sprites.md) | [実施](reports/150.md) |
| 151 | 2026-11-29 | 図書館を検索・絞り込みできる一画面にし、モンスターカードに画像を表示 | de38b53 | [spec](specs/151-library-searchable-page.md) | [実施](reports/151.md) |
| 152 | 2026-11-30 | 図書館の進捗表示を消し、特殊能力を見出しの色付きタグへ移し、HP・集団数・攻撃力を名前の下に独立表示。ダイナモツボロのブレスを麻痺のブレスに改名 | bdd3b75 | [spec](specs/152-library-card-layout.md) | [実施](reports/152.md) |
| 153 | 2026-11-30 | モンスターカードの並びを名前→不確定名→HP等にし、HP・集団数・攻撃力をラベル付き3セルで識別済みだけに表示 | 365b3de | [spec](specs/153-library-monster-card-order.md) | [実施](reports/153.md) |
| 154 | 2026-11-30 | 呪文「識別」の判定を敵1体ごとから列ごとにし、ログも列ごとにまとめる | e732986 | [spec](specs/154-identifyfoe-per-column.md) | [実施](reports/154.md) |
| 155 | 2026-11-30 | 行動確認で、列を指定する呪文も「呪文名 → N列」と出す | b8da83b | [spec](specs/155-command-review-spell-column.md) | [実施](reports/155.md) |
| 156 | 2026-11-30 | 列全体へのダメージのログを列ごとに1行へまとめる | 557f519 | [spec](specs/156-column-damage-log-summary.md) | [実施](reports/156.md) |
| 157 | 2026-12-01 | 昇降機の画像を120pxに小さくし、階のテーマ色に合わせる | 3a441a7 | [spec](specs/157-elevator-image-size-tint.md) | [実施](reports/157.md) |
| 158 | 2026-12-01 | 図書館カードで数値を見出しへ、特殊能力を未確定名の下へ入れ替え、「◆ 守護者」を消し、毒耐性のタグ色を変える | a76029c | [spec](specs/158-library-card-swap-stats-abilities.md) | [実施](reports/158.md) |
| 159 | 2026-12-01 | モンスターカードを最小表示にし、タップで全情報の詳細ダイアログを開く（×なし・外側で閉じる・前後移動） | 2387e07 | [spec](specs/159-library-monster-detail-dialog.md) | [実施](reports/159.md) |
| 160 | 2026-12-03 | 図書館モンスター画面のUI整理（Claude Codeウェブセッションがブランチで実装、Codexレビューの必須修正2件を Codex が修正） | 693fc23 | — | [実施](reports/160.md) |
| 161 | 2026-12-03 | 図書館モンスターの確定名と不確定名を詰め、特殊能力を下段に表示。詳細ダイアログの高さを固定し、本文だけをスクロール | 9d15ab5 | [spec](specs/161-library-name-block-and-fixed-detail-size.md) | [実施](reports/161.md) |
| 162 | 2026-12-03 | 図書館モンスター一覧の数値セルを個体名と同じ行の右端へ揃え、480px以下の詳細を画像とタイトルの2列にする | a408271 | [spec](specs/162-library-stats-same-row-and-detail-two-columns.md) | [実施](reports/162.md) |
| 163 | 2026-12-03 | アイテムボックスで所持品の欄をボックスの欄より先に出す | c135045 | [spec](specs/163-itembox-inventory-first.md) | [実施](reports/163.md) |
| 164 | 2026-12-03 | 敵の特殊能力「自動回復」を追加（地獄の獄卒・ブロブ・ラフレシアがターン終了時にHP1回復、ログは列ごとに1行、図鑑タグは緑） | 607593e | [spec](specs/164-monster-regeneration.md) | [実施](reports/164.md) |
| 165 | 2026-12-04 | Notion モンスターDBの差分を反映（改名3件、自動回復の追加5体と回復量の一般化、魔界の猟犬のブレス削除ほか19体・24件） | 8ccce81 |
| 166 | 2026-12-04 | モンスター詳細ダイアログを見出し付きの段落構成にし、ダイス表記に範囲の実数を併記（カード側の数値セルにも範囲を併記） | a9d27d9 | [spec](specs/166-library-monster-detail-sections.md) | [実施](reports/166.md) |
| 167 | 2026-12-04 | 図書館の一覧カードをダイス表記のみにし、特殊能力タグの色と詳細ヘッダーを変更。前後ボタンをフッターに移し、ローマ字IDを詳細表示と検索から除外 | b38b762 | [spec](specs/167-library-card-ranges-tag-colors-detail-header-footer.md) | [実施](reports/167.md) |
| 168 | 2026-12-04 | 詳細の「識別と出現」をヘッダーへ移し、詳細と一覧のステータス枠を外し、一覧の数値文字を大きくする | 938c67b | [spec](specs/168-library-detail-header-no-frames-card-font.md) | [実施](reports/168.md) |
| 169 | 2026-12-06 | Notion モンスターDBの差分を反映（改名4件、後衛攻撃の削除4体・追加2体、ドウニモコウニモへの特殊の新規設定ほか19体） | 5e37840 | [spec](specs/169-notion-monster-diff-2026-12-06.md) | [実施](reports/169.md) |
| 170 | 2026-12-06 | ログ色付け用名前一覧から旧名「地獄の犬」の直書きを除去 | 9c6b1db | [spec](specs/170-hellhound-literal-cleanup.md) | [実施](reports/170.md) |
| 171 | 2026-12-08 | 階段での到着マスを常に解放し、守護者撃破済みの階へ上ったときの降り階段マスにも適用 | 08ab6da | [spec](specs/171-stairs-arrival-cell-open.md) | [実施](reports/171.md) |
| 172 | 2026-12-08 | 階層移動で新規生成された階の初期ログを「地下N階に到着した。」に統一 | 88e1aab | [spec](specs/172-unify-floor-arrival-log.md) | [実施](reports/172.md) |
| 173 | 2026-12-13 | 6Fの四辺を反対側につなぎ、移動・逃走・周囲8マス・視界・守護者配置・再抽選に回り込みを適用 | fc84631 | [spec](specs/173-floor6-wrap-around.md) | [実施](reports/173.md) |
| 174 | 2026-12-13 | 6Fに探索が進むと全面から同心円状に縮小し、最後に消滅する「地図が反応しないゾーン」を追加 | 32ca653 | [spec](specs/174-floor6-shrinking-blind-zone.md) | [実施](reports/174.md) |
| 175 | 2026-12-14 | 壁マスと6F中央の小部屋を追加。守護者を中央に固定し、再抽選では現在地を優先する（Amendment 1） | cca9305 | [spec](specs/175-wall-cells-floor6-room.md) | [実施](reports/175.md) |
| 176 | 2026-12-14 | 再抽選で現在地に残る旧守護者マス・下り階段を全階で整理し、重複を解消 | df2868a | [spec](specs/176-reload-duplicate-down-stairs.md) | [実施](reports/176.md) |
| 177 | 2026-12-15 | 6Fの「地図が反応しないゾーン」の中間2段階を半径3と1.5に縮小 | ae3005d | [spec](specs/177-floor6-blind-zone-radius.md) | [実施](reports/177.md) |
| 178 | 2026-12-15 | NotionモンスターDBの随伴設定8件を反映 | b8cb77e | [spec](specs/178-notion-monster-partners.md) | [実施](reports/178.md) |
| 179 | 2026-12-16 | 命の泉のアイコン「✚」を設定し、7F・9Fにも出現させる | 6690149 | [spec](specs/179-fountain-icon-floors7-9.md) | [実施](reports/179.md) |
| 180 | 2026-12-17 | 5F・7F・9Fの生成時に命の泉の抽選から遺体のマスを除外 | 44199d3 | [spec](specs/180-fountain-exclude-corpse.md) | [実施](reports/180.md) |
| 181 | 2026-12-28 | 6Fの「地図が反応しないゾーン」の段階を開けたマス数（11／51／82／92）で決め、縮小を緩める | 9019bc1 | [spec](specs/181-floor6-blind-zone-slower.md) | [実施](reports/181.md) |
| 182 | 2026-12-28 | 司教の鑑定をランク別最低Lv方式にし、「回収して鑑定」で一括回収・自動鑑定 | f5382b4 | [spec](specs/182-bishop-bulk-identify.md) | [実施](reports/182.md) |
| 183 | 2027-01-01 | 呪文「一掃」を削除し、既存セーブの習得一覧と図書館の記録からも取り除く | 074f870 | [spec](specs/183-remove-sweep-spell.md) | [実施](reports/183.md) |
| 184 | 2027-01-02 | 旗呪文6種は、周囲8マスに誤った旗があると成立せず、MPだけを消費する | 0d74338 | [spec](specs/184-flag-spell-wrong-flag.md) | [実施](reports/184.md) |
