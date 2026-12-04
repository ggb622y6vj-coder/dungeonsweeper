"""060: identified library screen monster fields, order, nF floors, ailment/other tags and CSV values.
Run: /tmp/pyv/bin/python tests/library-fields-browser.py [http://127.0.0.1:8000/]
"""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from library_screen import open_library, show, primary_floor

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8000/'
chrome_path = os.environ.get('CHROME_PATH') or next((p for p in (
    '/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser',
    '/opt/google/chrome/chrome', '/opt/ungoogled-chromium/chrome',
) if Path(p).exists()), None)
output = Path(os.environ.get('LIBRARY_FIELDS_SCREENSHOT_DIR', '/tmp/library-fields-browser'))
output.mkdir(parents=True, exist_ok=True)
SECTIONS = ['戦闘能力', '呪文', '随伴', '戦闘報酬']
# Spot checks straight from data/monsters.csv (HP, 物理ダメージ, 経験値, 出現階, 種族).
CSV = {'rat': ('獣', '1F', '1d6+2', '1d5', '15'), 'evileye': ('魔獣', '8F', '6d8', '1d10', '3000'),
       'daidaraboti': ('人型', '9F・10F', '15d10', '5d9', '4500')}
STYLE = 'e=>{const c=getComputedStyle(e);return [c.color,c.backgroundColor,c.borderTopColor]}'

with sync_playwright() as p:
    options = {'headless': True, 'args': ['--no-sandbox']}
    if chrome_path:
        options['executable_path'] = chrome_path
    browser = p.chromium.launch(**options)
    for width in (1280, 390):
        context = browser.new_context(viewport={'width': width, 'height': 900}, has_touch=width < 700)
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(url)
        page.evaluate("localStorage.removeItem('ash-v1')")
        page.reload()
        # Legacy-shaped records (count + firstFloor, no version) migrate to identified and render without errors.
        page.evaluate('''const r=generateRecruit('A',0);registerRecruit(r);changeRecruitParty(r.members.id,true);
          s.library.monsters={rat:{count:3,firstFloor:1},evileye:{count:1,firstFloor:8},daidaraboti:{count:2,firstFloor:10},
            slime:{count:1,firstFloor:1},poisonslime:{count:1,firstFloor:2},kashadokuro:{count:1},
            dynamotuboro:{count:1},bluedragon:{count:1},poisongiant:{count:1},reaper:{count:1},watcher:{count:1},
            stone:{count:1},labyrinthlord:{count:1},blob:{count:1},rafflesia:{count:1},scout:{count:1},wight:{count:1}};
          delete s.library.monsterIdentifyVersion;save();''')
        page.reload()
        open_library(page)
        assert all(h.endswith('F') for h in page.locator('#librarybody h3').all_inner_texts())
        assert page.locator('#libraryfilter-floor option').all_inner_texts() == ['すべて'] + [f'{f}F' for f in range(1, 11)]
        assert '地下' not in page.locator('#librarybody').inner_text()
        assert '初撃破階' not in page.locator('#librarybody').inner_text()
        guardian_heading = page.locator('[data-library-entry="monster-stone"] h4')
        assert guardian_heading.evaluate('e => e.firstChild.textContent') == '石の番人'
        assert '◆ 守護者' not in page.locator('#librarybody').inner_text()
        detail = page.locator('#librarydetaildialog')
        show(page, 'monsters', q='★ 迷宮の主')
        lord = page.locator('[data-library-entry="monster-labyrinthlord"]')
        assert '★ 迷宮の主' not in lord.locator('h4').inner_text()
        lord.click()
        assert '★ 迷宮の主' in detail.locator('h2').inner_text()
        page.keyboard.press('Escape')
        for key, (race, floor, hp, dmg, xp) in CSV.items():
            show(page, 'monsters', floor=primary_floor(page, key))
            e = page.locator(f'[data-library-entry="monster-{key}"]')
            e.scroll_into_view_if_needed()
            assert e.locator('h4').inner_text().startswith(page.evaluate(f"ENEMIES.find(d=>d.id==='{key}').name"))
            assert e.locator('.library-subtext').inner_text() == page.evaluate(f"ENEMIES.find(d=>d.id==='{key}').unknown")
            assert e.locator('dl').count() == 0
            e.click()
            assert detail.locator('.library-detail-section h3').all_inner_texts() == SECTIONS
            assert detail.locator('.library-subtext').all_inner_texts() == [
                e.locator('.library-subtext').inner_text(), floor, f'種族：{race}']
            summary = detail.locator('.library-detail-header .library-detail-summary')
            assert summary.locator('h3').inner_text() == '識別と出現'
            assert summary.locator('dt').all_inner_texts() == ['群れ', 'Lv', '撃破数']
            assert summary.locator('dd').last.inner_text() == {'rat': '3体', 'evileye': '1体', 'daidaraboti': '2体'}[key]
            assert key not in detail.inner_text()
            fields = dict(zip(detail.locator('dt').all_inner_texts(),
                              detail.locator('dd').evaluate_all('es=>es.map(e=>e.firstChild.textContent)')))
            assert tuple(fields[label] for label in ('HP', '物理ダメージ', '経験値')) == (hp, dmg, xp), fields
            stats = e.locator('.library-monster-heading > .library-monster-stats > .library-monster-stat')
            assert stats.locator('.library-monster-stat-label').all_inner_texts() == ['HP', '集団数', '攻撃力']
            values = stats.locator('.library-monster-stat-value').evaluate_all('es=>es.map(e=>e.firstChild.textContent)')
            assert values[0] == hp and values[2] == dmg, values
            if key == 'evileye':
                assert tuple(fields[k] for k in ('使用率', '魔法使いLv', '僧侶Lv', '魔法使い抵抗', '僧侶抵抗')) == ('40%', '1', '0', '20%', '20%')
            if key == 'rat':
                assert fields['随伴率'] == '40%'
                assert fields['随伴モンスター'] == page.evaluate("enemyDefinition('wolf').unknown")
            assert detail.locator('dt, dd').evaluate_all('es=>es.every(e=>e.scrollWidth<=e.clientWidth+1)')
            page.keyboard.press('Escape')
            assert detail.is_hidden()
            box = e.bounding_box()
            assert box['x'] >= 0 and box['x'] + box['width'] <= width
            page.screenshot(path=str(output / f'{key}-{width}.png'))
        def select(key):
            show(page, 'monsters', floor=primary_floor(page, key))
        def tags(key):
            select(key)
            return page.locator(f'[data-library-entry="monster-{key}"] .library-monster-heading + .library-monster-abilities > .ailment-tag')
        assert [t.inner_text() for t in tags('evileye').all()] == ['麻痺', '石化', '後衛攻撃']
        assert [t.inner_text() for t in tags('evileye').all()].count('麻痺') == 1
        expected_count = page.evaluate('''ENEMIES.filter(d=>d.floors.includes(8)
          && (s.library.monsters[d.id]?.identified || d.floors[0]===8)).length''')
        assert page.locator('#librarybody .library-entry').count() == expected_count
        assert '%' not in page.locator('#librarybody').inner_text()
        assert page.locator('.library-chance').count() == 0
        assert [t.inner_text() for t in tags('daidaraboti').all()] == ['麻痺', '後衛攻撃', '自動回復', '炎半減', '氷半減']
        def shared_style(kind):
            return page.evaluate(f'''kind => {{
                const tag = document.createElement('span');
                tag.className = 'ailment-tag ailment-' + kind;
                document.body.append(tag);
                const style = ({STYLE})(tag);
                tag.remove();
                return style;
            }}''', kind)

        gray = shared_style('stone')
        assert gray == ['rgb(214, 216, 207)', 'rgb(60, 60, 55)', 'rgb(146, 144, 135)']
        for key, label in (
            ('daidaraboti', '炎半減'), ('daidaraboti', '氷半減'), ('kashadokuro', '炎半減'), ('reaper', '毒無効'),
        ):
            resistance = tags(key).filter(has_text=label)
            assert resistance.get_attribute('class') == 'ailment-tag ailment-resist'
            assert resistance.evaluate(STYLE) == gray
        fire = tags('kashadokuro').filter(has_text='炎のブレス')
        assert fire.get_attribute('class') == 'ailment-tag ailment-fire'
        fire_style = fire.evaluate(STYLE)
        assert fire_style == shared_style('fire') != gray
        ice = tags('watcher').filter(has_text='氷のブレス')
        assert ice.get_attribute('class') == 'ailment-tag ailment-ice'
        ice_style = ice.evaluate(STYLE)
        assert ice_style == shared_style('ice') != gray
        assert fire_style != ice_style
        for key in ('watcher', 'blob', 'rafflesia', 'daidaraboti'):
            regen = tags(key).filter(has_text='自動回復')
            assert regen.count() == 1 and regen.inner_text() == '自動回復'
            red, green, blue = regen.evaluate(r'e => getComputedStyle(e).color.match(/\d+/g).map(Number)')
            assert green > red and green > blue
        for key, label, kind in (
            ('dynamotuboro', '麻痺のブレス', 'paralysis'), ('bluedragon', '雷のブレス（麻痺）', 'paralysis'),
            ('poisongiant', '毒のブレス', 'poison'), ('reaper', '即死', 'dead'),
            ('rat', '仲間呼び', 'summon'),
        ):
            tag = tags(key).filter(has_text=label)
            assert tag.inner_text() == label and tag.get_attribute('class') == f'ailment-tag ailment-{kind}'
        assert tags('rat').first.inner_text() == '仲間呼び'
        assert tags('slime').count() == 0, 'slime no longer inflicts poison'
        # Poison and paralysis still use the shared party colours.
        for key, kind in (('poisonslime', 'poison'), ('evileye', 'paralysis')):
            select(key)
            lib = page.locator(f'[data-library-entry="monster-{key}"] .library-monster-abilities .ailment-{kind}')
            assert lib.evaluate(STYLE) == shared_style(kind), kind

        distinct_styles = []
        for key, labels in (
            ('evileye', ('石化', '後衛攻撃')), ('wight', ('レベル吸収',)),
            ('scout', ('アイテム奪取', '逃走')), ('rat', ('仲間呼び',)),
        ):
            card_tags = tags(key)
            for label in labels:
                distinct_styles.append(card_tags.filter(has_text=label).evaluate(STYLE))
            card_styles = card_tags.evaluate_all(f'es=>es.map({STYLE})')
            page.locator(f'[data-library-entry="monster-{key}"]').click()
            assert detail.locator('.library-title .ailment-tag').evaluate_all(f'es=>es.map({STYLE})') == card_styles
            page.keyboard.press('Escape')
        assert all(style != gray for style in distinct_styles)
        assert all(len(set(component)) == 6 for component in zip(*distinct_styles)), distinct_styles
        summon = tags('rat').first.evaluate(STYLE)
        poison = tags('poisonslime').filter(has_text='毒').evaluate(STYLE)
        assert summon != poison
        assert tags('poisongiant').filter(has_text='毒のブレス').evaluate(STYLE) == poison
        assert tags('reaper').filter(has_text='毒無効').evaluate(STYLE) != poison
        # Tags wrap inside the entry without horizontal overflow.
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'horizontal scroll'
        assert page.evaluate("[...document.querySelectorAll('#librarybody dd')].every(e=>e.scrollWidth<=e.clientWidth+1)")
        select('daidaraboti')
        page.locator('[data-library-entry="monster-daidaraboti"]').click()
        assert detail.is_visible()
        assert detail.locator('dd small').all_inner_texts() == ['15〜150', '5〜45', '90〜160']
        assert detail.locator('.library-title .ailment-tag').evaluate_all(f'es=>es.map({STYLE})') == [
            tag.evaluate(STYLE) for tag in
            page.locator('[data-library-entry="monster-daidaraboti"] .ailment-tag').all()
        ]
        page.screenshot(path=str(output / f'detail-{width}.png'))
        assert not errors, errors
        print(f'PASS library-fields Chromium {width}px: order, nF, CSV values, tags/colours, wrap, legacy firstFloor; no JS errors')
        context.close()
    browser.close()
