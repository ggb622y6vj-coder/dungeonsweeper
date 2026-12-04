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

FRAMELESS_CELL = r'''cell => {
    const style = getComputedStyle(cell);
    return ['Top', 'Right', 'Bottom', 'Left'].every(side => style['border' + side + 'Width'] === '0px') &&
        style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.backgroundImage === 'none';
}'''

MONSTER_DETAILS = r'''entry => {
    const isFrameless = ''' + FRAMELESS_CELL + r''';
    const header = entry.querySelector('.library-detail-header');
    const summary = header.querySelector('.library-detail-summary');
    const sections = [...entry.querySelectorAll(':scope > .library-detail-section')];
    const lists = [summary, ...sections].flatMap(block => [...block.querySelectorAll('dl')]);
    const cells = lists.flatMap(list => [...list.children]);
    const fields = Object.fromEntries(cells.map(cell => {
        const [label, value] = cell.children;
        return [label.textContent, [value.firstChild.textContent, value.querySelector('small')?.textContent || null]];
    }));
    const title = header.querySelector('.library-title');
    return {
        id: entry.querySelector('img').getAttribute('src').split('/').at(-1).replace(/\.png$/, ''),
        header: [...title.children].map(e => [e.tagName, e.classList.contains('library-monster-abilities')
            ? [...e.children].map(tag => tag.textContent) : e.textContent]),
        text: entry.innerText,
        summary: summary.querySelector('h3').textContent,
        summaryLabels: [...summary.querySelectorAll('dt')].map(label => label.textContent),
        sections: sections.map(section => section.querySelector('h3').textContent),
        threeColumns: lists.every(list => getComputedStyle(list).gridTemplateColumns.split(' ').length === 3),
        framedLabels: cells.filter(cell => !isFrameless(cell)).map(cell => cell.firstElementChild.textContent),
        overflow: [entry.closest('#librarydetaildialog'), entry.parentElement, entry, header, summary,
            ...sections, ...lists, ...cells.flatMap(cell => [cell, ...cell.children])]
            .some(e => e.scrollWidth > e.clientWidth + 1),
        fields,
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
                const range = (min, max) => min === max ? null : `${min}〜${max}`;
                const dice = ([n, sides, add = 0]) => {
                    const lo = n + add, hi = n * sides + add;
                    return [`${n}d${sides}${add > 0 ? '+' : ''}${add || ''}`, range(lo, hi) ?? String(lo)];
                };
                const hp = dice(d.hp), attack = dice(d.attack);
                const stats = [['HP', hp[0]], ['集団数', group], ['攻撃力', attack[0]]];
                const floors = d.floors.map(f => `${f}F`).join('・');
                const title = d.id === 'labyrinthlord' ? d.name + ' ★ 迷宮の主' : d.name;
                const header = [['H2', title], ['SMALL', d.unknown], ['SMALL', floors], ['SMALL', `種族：${d.race}`]];
                const tags = libraryMonsterAbilities(d).map(tag => tag.label);
                if (tags.length) header.push(['DIV', tags]);
                const partner = ENEMIES.find(p => p.id === d.partnerId);
                return {id: d.id, floor: d.floors[0], stats, header, level: String(d.level),
                    diceFields: {HP: hp, 物理ダメージ: attack, 群れ: [group, range(min, max)], 金貨: dice(d.gold)},
                    partner: partner?.name || null,
                    partnerRate: `${Math.round(d.partnerRate * 100)}%`};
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
        rows = cards.locator('.library-monster-heading > .library-monster-stats')
        stats = rows.evaluate_all('''es => es.map(row => [...row.children].map(cell => {
            const [label, value] = cell.children;
            return [label.textContent, value.textContent];
        }))''')
        assert stats == [d['stats'] for d in expected]
        assert rows.locator('small').count() == 0
        stat_cells = rows.locator('.library-monster-stat')
        assert stat_cells.count() == 3 * len(expected)
        assert stat_cells.evaluate_all(f'cells => cells.every({FRAMELESS_CELL})'), width
        value_sizes = stat_cells.locator('.library-monster-stat-value').evaluate_all(
            'values => [...new Set(values.map(value => getComputedStyle(value).fontSize))]')
        assert value_sizes == ['13px' if width == 1280 else '11px'], (width, value_sizes)
        assert rows.evaluate_all('''rows => rows.every(row => {
            const heading = row.parentElement.getBoundingClientRect();
            const name = row.previousElementSibling.getBoundingClientRect();
            const stats = row.getBoundingClientRect();
            if (Math.abs(name.top - stats.top) > 1 || stats.left <= name.right ||
                Math.abs(stats.right - heading.right) > 1 || row.scrollWidth > row.clientWidth + 1) return false;
            return [...row.children].every(cell => Math.abs(cell.getBoundingClientRect().top - stats.top) <= 1 &&
                cell.scrollWidth <= cell.clientWidth + 1);
        })'''), width
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), width
        page.screenshot(path=str(output / f'library-{width}.png'))

        cards.first.click()
        detail = page.locator('#librarydetailbody .library-entry')
        next_monster = page.locator('#librarydetailnext')
        for i, monster in enumerate(expected):
            entry = detail.evaluate(MONSTER_DETAILS)
            for field in ('id', 'header'):
                assert entry[field] == monster[field], (width, entry, monster)
            assert monster['id'] not in entry['text'], (width, monster['id'], entry['text'])
            assert entry['summary'] == '識別と出現', (width, entry)
            assert entry['summaryLabels'] == ['群れ', 'Lv', '撃破数'], (width, entry)
            assert entry['sections'] == ['戦闘能力', '呪文', '随伴', '戦闘報酬'], (width, entry)
            assert entry['threeColumns'] and not entry['overflow'], (width, entry)
            assert not entry['framedLabels'], (width, entry['id'], entry['framedLabels'])
            fields = entry['fields']
            assert '不確定名' not in fields
            assert fields['Lv'] == [monster['level'], None] and fields['撃破数'] == ['1体', None]
            for label, expected_value in monster['diceFields'].items():
                assert fields[label] == expected_value, (monster['id'], label, fields[label], expected_value)
            assert fields['随伴率'] == [monster['partnerRate'], None]
            assert fields.get('随伴モンスター', [None])[0] == monster['partner']
            if entry['id'] == 'slime':
                assert fields['HP'] == ['1d6+3', '4〜9']
                assert fields['物理ダメージ'] == ['1d4', '1〜4']
                assert fields['金貨'] == ['1d4', '1〜4']
                assert [fields[k][0] for k in ('使用率', '魔法使いLv', '僧侶Lv', '魔法使い抵抗', '僧侶抵抗')] == ['0%', '0', '0', '0%', '0%']
            if i < len(expected) - 1:
                next_monster.click()
        assert next_monster.is_disabled()
        page.keyboard.press('Escape')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'horizontal scroll'

        page.locator('#librarytab-items').click()
        item_details = page.locator('#librarybody [data-library-entry="item-sword"] dl')
        assert item_details.evaluate("e => getComputedStyle(e).gridTemplateColumns.split(' ').length") == 2
        assert not errors, errors
        print(f'PASS library display Chromium {width}px: monster fields, three columns, header and no overflow')
        context.close()
    browser.close()
