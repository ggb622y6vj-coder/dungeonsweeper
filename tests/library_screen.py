"""Helpers for the in-game library screen."""


def open_library(page):
    """Open 図書館 and wait for its visible screen and entries."""
    page.locator('#libraryopen').click()
    page.locator('#library').wait_for(state='visible')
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
    """Return to the town screen."""
    page.locator('#libraryback').click()
    page.locator('#town').wait_for(state='visible')
