"""151 Amendment 2: in-game library at desktop and phone widths.

Run: python3 tests/library-screen-browser.py [http://127.0.0.1:8000/]
"""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from library_screen import open_library, show, back_to_town

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8000/'
OUT = Path(os.environ.get('LIBRARY_SCREEN_SCREENSHOT_DIR', '/tmp/library-screen-browser'))
OUT.mkdir(parents=True, exist_ok=True)
CHROME = os.environ.get('CHROME_PATH') or next((x for x in (
    '/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser') if Path(x).exists()), None)


def keys(page):
    return page.locator('#librarybody .library-entry').evaluate_all('es=>es.map(e=>e.dataset.libraryEntry||null)')


def assert_monster_title(entry, heading):
    layout = entry.locator(heading).evaluate('''heading => {
        const unknown = heading.parentElement.querySelector('.library-subtext');
        const nameText = document.createRange();
        nameText.selectNode(heading.firstChild);
        const name = nameText.getBoundingClientRect();
        const sub = unknown.getBoundingClientRect();
        const tags = heading.closest('.library-title').querySelectorAll('.library-monster-abilities .ailment-tag');
        return {
            gap: sub.top - name.bottom,
            indent: sub.left - name.left,
            tagsBelow: [...tags].every(tag => tag.getBoundingClientRect().top >= sub.bottom),
        };
    }''')
    assert 0 <= layout['gap'] <= 6, layout
    assert abs(layout['indent']) <= 1, layout
    assert layout['tagsBelow'], layout


def assert_stats_next_to_name(entry):
    edges = entry.locator('.library-monster-heading').evaluate('''heading => {
        const name = heading.querySelector('h4').getBoundingClientRect();
        const stats = heading.querySelector('.library-monster-stats').getBoundingClientRect();
        return {
            nameTop: name.top,
            nameRight: name.right,
            statsTop: stats.top,
            statsLeft: stats.left,
            statsRight: stats.right,
            headingRight: heading.getBoundingClientRect().right,
        };
    }''')
    assert abs(edges['statsTop'] - edges['nameTop']) <= 1, edges
    assert edges['statsLeft'] > edges['nameRight'], edges
    assert abs(edges['statsRight'] - edges['headingRight']) <= 1, edges


def assert_detail_sections(body, width):
    layout = body.evaluate('''body => {
        const entry = body.querySelector('.library-entry');
        const bounds = body.getBoundingClientRect();
        const header = entry.querySelector('.library-detail-header').getBoundingClientRect();
        const sections = [...entry.querySelectorAll(':scope > .library-detail-section')];
        return {
            left: bounds.left + body.clientLeft,
            right: bounds.left + body.clientLeft + body.clientWidth,
            headerBottom: header.bottom,
            fits: [body, entry, ...sections].every(e => e.scrollWidth <= e.clientWidth + 1),
            sections: sections.map(section => ({
                box: section.getBoundingClientRect().toJSON(),
                heading: section.querySelector('h3').getBoundingClientRect().toJSON(),
                fields: section.querySelector('dl').getBoundingClientRect().toJSON(),
                rule: parseFloat(getComputedStyle(section).borderTopWidth),
            })),
        };
    }''')
    assert layout['fits'], (width, layout)
    columns = 2 if width == 1280 else 1
    sections = layout['sections']
    assert len(sections) == 4, (width, sections)
    previous_bottom = layout['headerBottom']
    for start in range(0, len(sections), columns):
        row = sections[start:start + columns]
        assert abs(row[0]['box']['left'] - layout['left']) <= 1, (width, row)
        assert abs(row[-1]['box']['right'] - layout['right']) <= 1, (width, row)
        previous_right = layout['left']
        for section in row:
            box = section['box']
            assert box['top'] >= previous_bottom - 1 and box['left'] >= previous_right - 1, (width, row)
            assert abs(box['top'] - row[0]['box']['top']) <= 1, (width, row)
            assert section['rule'] > 0, (width, section)
            assert section['heading']['bottom'] <= section['fields']['top'] + 1, (width, section)
            assert section['fields']['bottom'] <= box['bottom'] + 1, (width, section)
            for content in (section['heading'], section['fields']):
                assert abs(content['left'] - box['left']) <= 1, (width, section)
                assert abs(content['right'] - box['right']) <= 1, (width, section)
            previous_right = box['right']
        previous_bottom = max(section['box']['bottom'] for section in row)


with sync_playwright() as p:
    options = {'headless': True, 'args': ['--no-sandbox']}
    if CHROME:
        options['executable_path'] = CHROME
    browser = p.chromium.launch(**options)
    for width in (1280, 390):
        context = browser.new_context(viewport={'width': width, 'height': 900}, has_touch=width < 700)
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
        page.goto(URL)
        url = page.url
        page.evaluate("""() => {
            const recruit = generateRecruit('魔術師', 1);
            registerRecruit(recruit);
            changeRecruitParty(recruit.members.id, true);
        }""")
        saved = page.evaluate("localStorage.getItem('ash-v1')")
        facts = page.evaluate('''() => {
          s.library.monsters = {slime: {identified: true, count: 2, seen: true}, wolf: {seen: true, count: 1},
                                succubus: {identified: true, count: 0}};
          s.library.items = {sword: true, healingPotion: true};
          const pick = id => { const d = ENEMIES.find(e => e.id === id); return {name: d.name, unknown: d.unknown, race: d.race, floors: d.floors}; };
          return {wolf: pick('wolf'), goblin: pick('goblin'), succubus: pick('succubus'), slime: pick('slime')};
        }''')
        open_library(page)
        assert page.locator('#town').is_hidden()
        assert page.locator('#statsopen').is_hidden()
        assert page.locator('#librarytab-monsters').get_attribute('aria-selected') == 'true'
        assert page.locator('.kfocus').count() == 0, 'no keyboard focus ring after a tap or click'
        assert page.locator('#librarybody .library-entry').count() == 114
        assert page.locator('#librarycount').inner_text() == '114件 / 114件'

        # Sprites: own sprite once identified, race sprite when only seen, nothing when never met.
        slime = page.locator('[data-library-entry="monster-slime"]')
        succubus = page.locator('[data-library-entry="monster-succubus"]')
        wolf = page.locator('[data-library-entry="monster-wolf"]')
        goblin = page.locator('[data-library-entry="monster-goblin"]')
        assert slime.locator('img').get_attribute('src') == 'assets/monsters/slime.png'
        race_src = wolf.locator('img').get_attribute('src')
        assert race_src.startswith('assets/monsters/unknown/') and 'wolf' not in race_src
        assert goblin.locator('img').count() == 0 and goblin.locator('.library-sprite').inner_text() == '？'
        page.wait_for_function("['slime','wolf'].every(k=>document.querySelector(`[data-library-entry=monster-${k}] img`)?.complete)")
        assert slime.locator('img').evaluate('i=>i.naturalWidth') == 48
        assert wolf.locator('img').evaluate('i=>i.naturalWidth') == 48
        assert slime.locator('img').evaluate('i=>i.getBoundingClientRect().width') == (96 if width == 1280 else 64)
        assert 'library-sprite-tint' in slime.locator('img').evaluate('i=>getComputedStyle(i).filter')
        assert 'brightness(0.75) saturate(0.6)' in wolf.locator('img').evaluate('i=>getComputedStyle(i).filter')
        assert wolf.locator('h4').inner_text() == facts['wolf']['unknown']
        assert facts['wolf']['name'] not in wolf.inner_text()
        assert wolf.locator('dd').all_inner_texts() == [facts['wolf']['race'], '1体']
        assert wolf.locator('.library-subtext, .library-monster-stats').count() == 0
        assert goblin.locator('h4').inner_text() == '？？？' and goblin.locator('dl').count() == 0
        assert goblin.locator('.library-monster-stats').count() == 0
        assert slime.locator('h4').evaluate('e => e.firstChild.textContent') == facts['slime']['name']
        assert slime.locator('h4 + .library-subtext').inner_text() == facts['slime']['unknown']
        assert slime.locator('.library-monster-stat-value').all_inner_texts() == ['1d6+3', '1d2+1', '1d4']
        assert succubus.locator('.library-monster-abilities .ailment-tag').count() > 0
        for known in (slime, succubus):
            assert_monster_title(known, 'h4')
            if width == 390:
                assert_stats_next_to_name(known)
        assert page.locator('#librarybody [data-status="known"] dl').count() == 0
        page.screenshot(path=str(OUT / f'monsters-{width}.png'))

        # Layout: two card columns on desktop, one on phones; no horizontal scroll.
        columns = page.locator('#librarybody').evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")
        assert columns == (2 if width == 1280 else 1), columns
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')

        # 160 card tidy-up: seen-only facts sit beside the sprite, unknown cards recede,
        # cards that open the detail window show a chevron, and stat cells line up.
        sprite_right = wolf.locator('.library-sprite').bounding_box()
        assert wolf.locator('dl').bounding_box()['x'] >= sprite_right['x'] + sprite_right['width'], 'facts beside the sprite'
        assert wolf.locator('dl').evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length") == 2
        assert goblin.evaluate('e=>getComputedStyle(e).borderTopStyle') == 'dashed'
        assert slime.evaluate("e=>getComputedStyle(e,'::after').content") == '"›"'
        assert wolf.evaluate("e=>getComputedStyle(e,'::after').content") in ('none', 'normal')
        known_rights = page.locator('#librarybody [data-status="known"] .library-monster-stats').evaluate_all(
            'es=>es.map(e=>{const s=e.getBoundingClientRect(),c=e.closest(".library-entry").getBoundingClientRect();return Math.round(c.right-s.right)})')
        if width == 1280:
            assert len(set(known_rights)) == 1, known_rights
            rows = page.locator('#librarybody .library-entry').evaluate_all(
                'es=>es.slice(0,2).map(e=>Math.round(e.getBoundingClientRect().height))')
            assert rows[0] == rows[1], rows

        detail = page.locator('#librarydetaildialog')
        prev, next_monster = detail.locator('#librarydetailprev'), detail.locator('#librarydetailnext')
        for unknown in (wolf, goblin):
            assert unknown.get_attribute('tabindex') is None
            unknown.click()
            assert detail.is_hidden()
        if width < 700:
            slime.tap()
        else:
            slime.click()
        assert detail.is_visible()
        assert detail.locator('button').all_inner_texts() == ['<', '>']
        assert prev.is_disabled() and next_monster.is_enabled()
        position = detail.locator('#librarydetailposition')
        assert position.inner_text() == '1 / 2'
        slime_detail = detail.bounding_box()
        assert slime_detail['width'] <= min(640, width * .94) + 1
        assert slime_detail['height'] == (340 if width > 480 else 560), slime_detail
        assert detail.get_attribute('aria-labelledby') == 'librarydetailtitle'
        assert_monster_title(detail, 'h2#librarydetailtitle')
        assert detail.locator('.library-subtext').all_inner_texts() == ['不定形', '1F', '種族：不定形']
        assert detail.locator('.library-title .library-monster-stats, .library-title .ailment-tag').count() == 0
        assert detail.locator('dd small').all_inner_texts() == ['2〜3', '4〜9', '1〜4', '1〜4']
        body = detail.locator('#librarydetailbody')
        body_box = body.bounding_box()
        assert_detail_sections(body, width)
        footer = detail.locator('#librarydetailfooter')
        assert footer.locator(':scope > *').evaluate_all('es => es.map(e => e.id)') == [
            'librarydetailprev', 'librarydetailposition', 'librarydetailnext']
        prev_box, position_box, next_box = (control.bounding_box() for control in (prev, position, next_monster))
        assert body_box['y'] + body_box['height'] <= prev_box['y']
        assert prev_box['x'] + prev_box['width'] < position_box['x'] < next_box['x']
        centers_y = [b['y'] + b['height'] / 2 for b in (prev_box, position_box, next_box)]
        assert max(centers_y) - min(centers_y) <= 1, centers_y
        assert all(b['width'] > b['height'] and 44 <= b['height'] < 72 for b in (prev_box, next_box))
        content_width = detail.evaluate('''e => {
            const s = getComputedStyle(e);
            return e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
        }''')
        assert abs(body_box['width'] - content_width) <= 1, body_box
        # The 166 layout used two 40px/32px columns and two 10px/6px column gaps.
        old_body_width = content_width - (100 if width > 480 else 76)
        assert body_box['width'] - old_body_width >= (80 if width > 480 else 64), body_box
        if width == 390:
            sprite = body.locator('.library-sprite').bounding_box()
            title = body.locator('.library-title').bounding_box()
            assert sprite['width'] == sprite['height'] == 96, sprite
            assert title['x'] > sprite['x'] + sprite['width'], (sprite, title)
            assert abs(title['y'] - sprite['y']) <= 1, (sprite, title)
        detail.locator('h2').click()
        assert detail.is_visible()
        next_monster.click()
        assert detail.locator('h2').evaluate('e=>e.firstChild.textContent') == facts['succubus']['name']
        assert position.inner_text() == '2 / 2'
        assert prev.is_enabled() and next_monster.is_disabled()
        assert detail.locator('.library-monster-abilities .ailment-tag').count() > 0
        assert_monster_title(detail, 'h2#librarydetailtitle')
        assert_detail_sections(body, width)
        succubus_detail = detail.bounding_box()
        assert (succubus_detail['width'], succubus_detail['height']) == (slime_detail['width'], slime_detail['height'])
        if width <= 480:
            page.set_viewport_size({'width': width, 'height': 320})
            assert abs(detail.bounding_box()['height'] - 320 * .94) <= 1
        controls = (prev, next_monster, position)
        fixed_boxes = [control.bounding_box() for control in controls]
        assert body.evaluate('e=>{e.scrollTop=e.scrollHeight;return e.scrollTop}') > 0
        assert detail.evaluate('e=>e.scrollTop') == 0
        assert [control.bounding_box() for control in controls] == fixed_boxes
        prev.click()
        assert body.evaluate('e=>e.scrollTop') == 0
        if width <= 480:
            page.set_viewport_size({'width': width, 'height': 900})
        assert detail.locator('h2').evaluate('e=>e.firstChild.textContent') == facts['slime']['name']
        next_monster.click()
        if width < 700:
            page.touchscreen.tap(2, 2)
        else:
            page.mouse.click(2, 2)
        assert detail.is_hidden() and page.locator('#library').is_visible()
        assert slime.evaluate('e=>document.activeElement===e')

        # Detail fields remain searchable, while undisclosed names and stats stay hidden.
        show(page, 'monsters', q='経験値 撃破数 2体')
        assert keys(page) == ['monster-slime']
        slime.click()
        assert prev.is_disabled() and next_monster.is_disabled()
        page.keyboard.press('Escape')
        assert detail.is_hidden() and slime.evaluate('e=>document.activeElement===e')
        page.keyboard.press('Space')
        assert detail.is_visible()
        page.keyboard.press('Escape')
        assert detail.is_hidden() and page.locator('#library').is_visible()
        show(page, 'monsters', q=facts['wolf']['name'])
        assert keys(page) == [] and page.locator('.library-empty').inner_text() == '該当する記録はありません。'
        assert page.locator('#librarycount').inner_text() == '0件 / 114件'
        show(page, 'monsters', q=facts['wolf']['unknown'])
        assert keys(page) == ['monster-wolf']
        show(page, 'monsters', q='2d5+3')
        assert keys(page) == []
        show(page, 'monsters', q='1d6+3')
        assert keys(page) == ['monster-slime']
        show(page, 'monsters', q='集団数 2〜3 攻撃力 1〜4')
        assert keys(page) == ['monster-slime']
        show(page, 'monsters', q='slime')
        assert keys(page) == []
        show(page, 'monsters', q=facts['goblin']['name'])
        assert keys(page) == []
        show(page, 'monsters', q='', race=facts['wolf']['race'])
        assert 'monster-wolf' in keys(page) and 'monster-goblin' not in keys(page)
        show(page, 'monsters', race='', status='unknown')
        assert len(keys(page)) == 111 and all(k not in keys(page) for k in ('monster-slime', 'monster-wolf'))
        # Floors: identified monsters are listed on every floor they appear on, under their own floor heading.
        later = facts['succubus']['floors'][-1]
        show(page, 'monsters', status='', floor=later)
        assert 'monster-succubus' in keys(page)
        assert page.locator('#librarybody h3').all_inner_texts()[0] == f"{facts['succubus']['floors'][0]}F"

        show(page, 'items', q='剣', kind='weapon')
        assert page.url == url + '#tab=items&q=%E5%89%A3&kind=weapon'
        assert 'item-sword' in keys(page)
        assert page.locator('#libraryfilter-floor').locator('xpath=..').is_hidden()
        # Unknown items keep their id out of the page.
        page.locator('#libraryreset').click()
        assert page.locator('#librarysearch').input_value() == '' and page.url.endswith('#tab=items')
        html = page.locator('#librarybody').inner_html()
        assert 'cursedHelm' not in html and 'item-holysword' not in html
        unknown_item = page.locator('#librarybody .library-entry[data-status="unknown"]').first
        assert unknown_item.evaluate('e=>getComputedStyle(e).borderTopStyle') == 'solid'
        show(page, 'items', cls='1', status='known')
        assert keys(page) == page.evaluate("['sword','healingPotion'].filter(id=>weapon(id).classes.includes(1)).map(id=>'item-'+id)")
        assert len(keys(page)) > 0
        show(page, 'items', cls='', status='', kind='medicine')
        assert len(keys(page)) == 5 and keys(page).count('item-healingPotion') == 1
        page.screenshot(path=str(OUT / f'items-{width}.png'))
        show(page, 'spells', job='2', status='')
        assert page.locator('#librarybody h3').all_inner_texts()[0] == '僧侶 Lv.1'
        assert page.locator('#librarybody .library-entry').count() == page.evaluate('MAGIC.filter(x=>x.job===2).length')
        unknown_spell = page.locator('#librarybody .library-entry[data-status="unknown"]').first
        assert unknown_spell.evaluate('e=>getComputedStyle(e).borderTopStyle') == 'solid'
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.screenshot(path=str(OUT / f'spells-{width}.png'))

        # Reading and returning leave the saved adventure untouched.
        assert page.evaluate("localStorage.getItem('ash-v1')") == saved
        back_to_town(page)
        assert page.locator('#library').is_hidden()
        assert page.evaluate("document.activeElement.id") == 'libraryopen'
        assert page.url == url and page.evaluate("s.area") == 'town'
        assert page.evaluate("localStorage.getItem('ash-v1')") == saved

        # Reopening sees new records in memory. Regular game rendering keeps
        # the screen open and the current search intact.
        page.evaluate("s.library.monsters.goblin={identified:true,count:1}")
        page.keyboard.press('Enter')
        assert page.locator('#library').is_visible() and page.locator('#town').is_hidden()
        assert page.evaluate("document.activeElement.id") == 'librarytab-monsters'
        show(page, q=facts['goblin']['name'])
        assert keys(page) == ['monster-goblin']
        page.evaluate('render()')
        assert page.locator('#library').is_visible() and page.locator('#town').is_hidden()
        assert keys(page) == ['monster-goblin']

        # The hash restores tab and filters on a reload of the same HTML.
        show(page, 'items', q='剣', kind='weapon')
        page.reload()
        page.locator('#library').wait_for(state='visible')
        assert page.locator('#town').is_hidden()
        assert page.locator('#librarytab-items').get_attribute('aria-selected') == 'true'
        assert page.locator('#librarysearch').input_value() == '剣'
        assert page.locator('#libraryfilter-kind').input_value() == 'weapon'
        assert 'item-sword' in keys(page)

        # Keyboard shortcuts stay inside the library. Esc also works from search.
        snapshot = page.evaluate('[s.area,s.pos,s.dir,s.gold,s.logs.length]')
        page.locator('#librarytab-items').focus()
        for key, tab in (('Home', 'monsters'), ('End', 'spells'), ('e', 'monsters'),
                         ('ArrowRight', 'items'), ('a', 'monsters'), ('q', 'spells')):
            page.keyboard.press(key)
            assert page.evaluate("document.activeElement.id") == 'librarytab-' + tab
            assert page.locator('#librarytab-' + tab).get_attribute('aria-selected') == 'true'
        for key in ('w', 's', 'f', 'g', 'm', 'c'):
            page.keyboard.press(key)
        assert page.evaluate('[s.area,s.pos,s.dir,s.gold,s.logs.length]') == snapshot
        assert page.locator('dialog[open]').count() == 0
        page.keyboard.press('/')
        assert page.evaluate("document.activeElement.id") == 'librarysearch'
        page.locator('#librarysearch').fill('')
        page.keyboard.type('qe')
        assert page.locator('#librarysearch').input_value() == 'qe'
        assert page.locator('#librarytab-spells').get_attribute('aria-selected') == 'true'
        page.keyboard.press('Escape')
        assert page.locator('#town').is_visible() and page.locator('#library').is_hidden()
        assert page.evaluate("document.activeElement.id") == 'libraryopen'
        assert page.url == url

        assert not errors, errors
        print(f'PASS library screen Chromium {width}px: live catalog, concealed search, sprites, layout, '
              'monster detail navigation/dismissal, tab/filter restore, keyboard isolation, and focus on return')
        context.close()

    # At 840px, the bat's stats stay beside the name and align with the right edge.
    page = browser.new_page(viewport={'width': 840, 'height': 900})
    page.goto(URL)
    page.evaluate("s.library.monsters.bat = {identified: true, seen: true, count: 0}")
    open_library(page)
    assert_stats_next_to_name(page.locator('#librarybody [data-library-entry="monster-bat"]'))
    print('PASS library screen Chromium 840px: monster stats stay beside the name and align with the right edge')
    page.close()
    browser.close()
