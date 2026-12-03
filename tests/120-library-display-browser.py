"""Library screen monster fields and grid layout at desktop and mobile widths.
Run: python3 tests/120-library-display-browser.py [http://127.0.0.1:8000/]
"""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from library_screen import open_library

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8000/'
chrome_path = os.environ.get('CHROME_PATH') or next((p for p in (
    '/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser',
    '/opt/google/chrome/chrome', '/opt/ungoogled-chromium/chrome',
) if Path(p).exists()), None)
output = Path(os.environ.get('LIBRARY_DISPLAY_SCREENSHOT_DIR', '/tmp/120-library-display-browser'))
output.mkdir(parents=True, exist_ok=True)

MONSTER_DETAILS = r'''entry => {
    const list = entry.querySelector('dl');
    const cells = [...list.children];
    const fields = Object.fromEntries(cells.filter(cell => cell.tagName === 'DT')
        .map(label => [label.textContent, label.nextElementSibling.textContent]));
    const boxes = cells.map(cell => cell.getBoundingClientRect());
    const overlap = boxes.some((a, i) => boxes.slice(i + 1).some(b =>
        a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom));
    const stats = entry.querySelector('.library-monster-heading > .library-monster-stats');
    const statCells = [...(stats?.children || [])];
    const statBoxes = statCells.map(cell => cell.getBoundingClientRect());
    return {
        id: entry.querySelector('img').getAttribute('src').split('/').at(-1).replace(/\.png$/, ''),
        stats: statCells.map(cell => [...cell.children].map(part => part.textContent)),
        statLayout: statCells.length === 3 && stats.offsetWidth < stats.parentElement.clientWidth &&
            stats.getBoundingClientRect().right <= stats.parentElement.getBoundingClientRect().right + 1 &&
            statCells.every((cell, i) =>
            getComputedStyle(cell).borderTopStyle === 'solid' &&
            statBoxes[i].top === statBoxes[0].top &&
            (i === 0 || statBoxes[i - 1].right < statBoxes[i].left) &&
            cell.scrollWidth <= cell.clientWidth + 1 &&
            [...cell.children].every(part => part.scrollWidth <= part.clientWidth + 1 &&
                part.getBoundingClientRect().height <= parseFloat(getComputedStyle(part).fontSize) * 1.5)),
        resist: fields['呪文抵抗（魔／僧）'],
        extraFields: ['HP', '集団数', '攻撃力', '物理ダメージ', '特殊能力'].filter(label => label in fields),
        tracks: getComputedStyle(list).gridTemplateColumns.split(' ').length,
        overlap,
        overflow: cells.some(cell => cell.scrollWidth > cell.clientWidth + 1),
    };
}'''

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
        expected = page.evaluate('''() => {
            for (const {id} of ENEMIES) s.library.monsters[id] = {count: 1, identified: true};
            s.library.items.sword = true; save();
            return ENEMIES.map(d => {
                const [min, max] = d.groupSize;
                const group = min === max ? String(min) : `1d${max - min + 1}${min >= 2 ? `+${min - 1}` : ''}`;
                const dice = ([n, sides, add]) => `${n}d${sides}${add > 0 ? '+' : ''}${add || ''}`;
                const stats = [['HP', dice(d.hp)], ['集団数', group], ['攻撃力', dice(d.attack)]];
                const resist = `${Math.round(d.mageResist * 100)}/${Math.round(d.priestResist * 100)}`;
                return {id: d.id, floor: d.floors[0], stats, resist};
            });
        }''')
        open_library(page)
        assert page.locator('.library-head > *').all_inner_texts() == ['← 町へ戻る', '図書館']

        # Every monster is on the same screen, grouped under nF headings in primary-floor order.
        headings = page.locator('#librarybody h3').all_inner_texts()
        assert headings == [f'{f}F' for f in sorted({d['floor'] for d in expected})], headings
        expected.sort(key=lambda d: d['floor'])
        cards = page.locator('#librarybody .library-entry')
        assert cards.evaluate_all("es => es.map(e => e.dataset.libraryEntry)") == ['monster-' + d['id'] for d in expected]
        assert cards.locator('dl').count() == 0
        stats = cards.locator('.library-monster-heading > .library-monster-stats').evaluate_all('''es => es.map(row =>
            [...row.children].map(cell => [...cell.children].map(part => part.textContent)))''')
        assert stats == [d['stats'] for d in expected]
        page.screenshot(path=str(output / f'library-{width}.png'))

        cards.first.click()
        detail = page.locator('#librarydetailbody .library-entry')
        next_monster = page.locator('#librarydetailnext')
        for i, monster in enumerate(expected):
            entry = detail.evaluate(MONSTER_DETAILS)
            for field in ('id', 'stats', 'resist'):
                assert entry[field] == monster[field], (width, entry, monster)
            assert entry['statLayout'], (width, entry)
            assert not entry['extraFields'], entry
            assert entry['tracks'] == (4 if width == 1280 else 2) and not entry['overlap'] and not entry['overflow'], (width, entry)
            if entry['id'] == 'slime':
                assert (entry['stats'], entry['resist']) == ([['HP', '1d6+3'], ['集団数', '1d2+1'], ['攻撃力', '1d4']], '0/0')
            if i < len(expected) - 1:
                next_monster.click()
        assert next_monster.is_disabled()
        page.keyboard.press('Escape')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'horizontal scroll'

        page.locator('#librarytab-items').click()
        item_details = page.locator('#librarybody [data-library-entry="item-sword"] dl')
        assert item_details.evaluate("e => getComputedStyle(e).gridTemplateColumns.split(' ').length") == 2
        assert not errors, errors
        print(f'PASS library display Chromium {width}px: monster fields, grid tracks, header and no cell overlap')
        context.close()
    browser.close()
