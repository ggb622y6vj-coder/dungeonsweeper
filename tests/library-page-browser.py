"""151: library page (dist/library.html) at 1280/390px.

Replaces the old floor/spell/item sub-tab tests of the library dialog. Checks the
page reached from town: sprites by discovery state, search and filters that never
reveal undiscovered data, URL-kept view, read-only access to ash-v1,
layout without horizontal scroll, and the way back to town.
Run: python3 tests/library-page-browser.py [http://127.0.0.1:8000/]
"""
import json
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from library_page import open_library, show, back_to_town

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8000/'
OUT = Path(os.environ.get('LIBRARY_PAGE_SCREENSHOT_DIR', '/tmp/library-page-browser'))
OUT.mkdir(parents=True, exist_ok=True)
CHROME = os.environ.get('CHROME_PATH') or next((x for x in (
    '/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser') if Path(x).exists()), None)


def keys(page):
    return page.locator('#librarybody .library-entry').evaluate_all('es=>es.map(e=>e.dataset.libraryEntry||null)')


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
        page.evaluate("localStorage.removeItem('ash-v1')")
        page.reload()
        facts = page.evaluate('''() => {
          const r = generateRecruit('魔術師', 1); registerRecruit(r); changeRecruitParty(r.members.id, true);
          s.library.monsters = {slime: {identified: true, count: 2, seen: true}, wolf: {seen: true, count: 1},
                                succubus: {identified: true, count: 0}};
          s.library.items = {sword: true, healingPotion: true};
          const pick = id => { const d = ENEMIES.find(e => e.id === id); return {name: d.name, unknown: d.unknown, race: d.race, floors: d.floors}; };
          return {wolf: pick('wolf'), goblin: pick('goblin'), succubus: pick('succubus'), slime: pick('slime')};
        }''')
        open_library(page)
        saved = page.evaluate("localStorage.getItem('ash-v1')")
        assert page.locator('#librarytab-monsters').get_attribute('aria-selected') == 'true'
        assert page.evaluate("document.activeElement===document.body"), 'no focus ring after a tap or click'
        assert page.locator('#libraryprogress').inner_text() == 'モンスター 2/114 · アイテム 1/87 · 薬 1/5 · 呪文 ' + \
            page.evaluate("String(new Set(JSON.parse(localStorage.getItem('ash-v1')).roster.flatMap(r=>r.members.known)).size)") + '/45'
        assert page.locator('#librarybody .library-entry').count() == 114
        assert page.locator('#librarycount').inner_text() == '114件 / 114件'

        # Sprites: own sprite once identified, race sprite when only seen, nothing when never met.
        slime = page.locator('[data-library-entry="monster-slime"]')
        wolf = page.locator('[data-library-entry="monster-wolf"]')
        goblin = page.locator('[data-library-entry="monster-goblin"]')
        assert slime.locator('img').get_attribute('src') == 'assets/monsters/slime.png'
        race_src = wolf.locator('img').get_attribute('src')
        assert race_src.startswith('assets/monsters/unknown/') and 'wolf' not in race_src
        assert goblin.locator('img').count() == 0 and goblin.locator('.library-sprite').inner_text() == '？'
        page.wait_for_function("['slime','wolf'].every(k=>document.querySelector(`[data-library-entry=monster-${k}] img`)?.complete)")
        assert slime.locator('img').evaluate('i=>i.naturalWidth') == 48
        assert wolf.locator('img').evaluate('i=>i.naturalWidth') == 48
        assert wolf.locator('h4').inner_text() == facts['wolf']['unknown']
        assert facts['wolf']['name'] not in wolf.inner_text()
        assert wolf.locator('dd').all_inner_texts() == [facts['wolf']['race'], '1体']
        assert goblin.locator('h4').inner_text() == '？？？' and goblin.locator('dl').count() == 0
        assert slime.locator('h4').inner_text() == facts['slime']['name']
        page.screenshot(path=str(OUT / f'monsters-{width}.png'))

        # Layout: two card columns on desktop, one on phones; no horizontal scroll.
        columns = page.locator('#librarybody').evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")
        assert columns == (2 if width == 1280 else 1), columns
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')

        # Search sees only what is shown: hidden names find nothing, unknown names and races do.
        show(page, 'monsters', q=facts['wolf']['name'])
        assert keys(page) == [] and page.locator('.library-empty').inner_text() == '該当する記録はありません。'
        assert page.locator('#librarycount').inner_text() == '0件 / 114件'
        show(page, 'monsters', q=facts['wolf']['unknown'])
        assert keys(page) == ['monster-wolf']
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

        # The view is kept in the URL across a reload.
        show(page, 'items', q='剣', kind='weapon')
        assert page.url.endswith('library.html#tab=items&q=%E5%89%A3&kind=weapon'), page.url
        page.reload()
        page.wait_for_selector('#librarybody > *')
        assert page.locator('#librarytab-items').get_attribute('aria-selected') == 'true'
        assert page.locator('#librarysearch').input_value() == '剣'
        assert page.locator('#libraryfilter-kind').input_value() == 'weapon'
        assert 'item-sword' in keys(page)
        assert page.locator('#libraryfilter-floor').locator('xpath=..').is_hidden()
        # Unknown items keep their id out of the page.
        page.locator('#libraryreset').click()
        assert page.locator('#librarysearch').input_value() == '' and page.url.endswith('#tab=items')
        html = page.locator('#librarybody').inner_html()
        assert 'cursedHelm' not in html and 'item-holysword' not in html
        show(page, 'items', cls='1', status='known')
        assert keys(page) == page.evaluate("['sword','healingPotion'].filter(id=>weapon(id).classes.includes(1)).map(id=>'item-'+id)")
        assert len(keys(page)) > 0
        show(page, 'items', cls='', status='', kind='medicine')
        assert len(keys(page)) == 5 and keys(page).count('item-healingPotion') == 1
        page.screenshot(path=str(OUT / f'items-{width}.png'))
        show(page, 'spells', job='2', status='')
        assert page.locator('#librarybody h3').all_inner_texts()[0] == '僧侶 Lv.1'
        assert page.locator('#librarybody .library-entry').count() == page.evaluate('MAGIC.filter(x=>x.job===2).length')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.screenshot(path=str(OUT / f'spells-{width}.png'))

        # Reading never writes the save.
        assert page.evaluate("localStorage.getItem('ash-v1')") == saved
        back_to_town(page)
        assert page.evaluate("s.area") == 'town' and page.locator('#town').is_visible()
        assert page.evaluate("s.library.monsters.slime.count") == 2

        # A missing or broken save still opens the page with a notice.
        for raw, notice in ((None, '冒険の記録がまだありません。'), ('{broken', '冒険の記録を読み込めませんでした。')):
            page.evaluate('(raw)=>raw===null?localStorage.removeItem("ash-v1"):localStorage.setItem("ash-v1",raw)', raw)
            page.goto(URL.rstrip('/') + '/library.html')
            page.wait_for_selector('#librarybody > *')
            assert page.locator('#librarynotice').inner_text() == notice
            assert page.locator('#librarybody h4').all_inner_texts() == ['？？？'] * 114
            stored = page.evaluate("localStorage.getItem('ash-v1')")
            assert stored == raw, 'the library page never writes ash-v1'
        assert not errors, errors
        print(f'PASS library page Chromium {width}px: sprites by discovery, search/filters hide undiscovered data, '
              'URL state, read-only save, layout and return to town')
        context.close()
    browser.close()
