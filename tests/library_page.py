"""Helpers for browser tests that visit the library page (dist/library.html).

The town's 図書館 button saves the game and navigates to library.html, which reads
ash-v1 without writing it. These helpers open it, narrow the list, and return.
"""


def open_library(page):
    """Click 図書館 in town and wait until the library page has rendered its entries."""
    page.locator('#libraryopen').click()
    page.wait_for_url('**/library.html*')
    page.wait_for_selector('#librarybody > *')


def show(page, tab='monsters', q='', **filters):
    """Pick a category and set the search box and filters (floor, race, status, kind, cls, job)."""
    page.locator(f'#librarytab-{tab}').click()
    page.locator('#librarysearch').fill(q)
    for key, value in filters.items():
        page.locator(f'#libraryfilter-{key}').select_option('' if value is None else str(value))


def primary_floor(page, monster_id):
    """The floor a monster is grouped under, read from the page's own data."""
    return page.evaluate('(id)=>ENEMIES.find(d=>d.id===id).floors[0]', monster_id)


def back_to_town(page):
    """Return to the game page and wait until the save has been restored."""
    page.locator('#libraryback').click()
    page.wait_for_url('**/index.html*')
    page.wait_for_function("typeof s!=='undefined' && typeof render==='function' && !!document.querySelector('#libraryopen')")
