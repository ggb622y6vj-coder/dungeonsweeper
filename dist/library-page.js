// Library page: a read-only, searchable view of the records kept in ash-v1.
// It never writes the save; the game saves just before navigating here.
(() => {
  const $ = q => document.querySelector(q);
  const CATEGORIES = [['monsters', 'モンスター'], ['items', 'アイテム'], ['spells', '呪文']];
  const FILTERS = {
    monsters: ['floor', 'race', 'status'],
    items: ['kind', 'cls', 'status'],
    spells: ['job', 'status'],
  };
  const STATUS_LABELS = {
    monsters: [['known', '識別済み'], ['seen', '遭遇のみ'], ['unknown', '未遭遇']],
    items: [['known', '入手済み'], ['unknown', '未入手']],
    spells: [['known', '習得済み'], ['unknown', '未習得']],
  };

  // Build the state the shared library functions expect from the stored save.
  function loadSave() {
    let saved = null, notice = '';
    try { saved = JSON.parse(localStorage.getItem('ash-v1')); }
    catch { notice = '冒険の記録を読み込めませんでした。'; }
    if (!saved || typeof saved !== 'object') { saved = {}; notice ||= '冒険の記録がまだありません。'; }
    const library = saved.library && typeof saved.library === 'object' ? structuredClone(saved.library) : {};
    const records = [...(Array.isArray(saved.roster) ? saved.roster : []), ...(Array.isArray(saved.reserve) ? saved.reserve : [])];
    const members = [...(Array.isArray(saved.members) ? saved.members : []), ...records.map(r => r?.members)].filter(Boolean);
    return { state: { library, members }, notice };
  }

  const { state, notice } = loadSave();
  window.s = state;
  const catalog = libraryCatalog();

  const params = new URLSearchParams(location.hash.slice(1));
  const view = { tab: CATEGORIES.some(([k]) => k === params.get('tab')) ? params.get('tab') : 'monsters' };
  for (const key of ['q', 'floor', 'race', 'status', 'kind', 'cls', 'job']) view[key] = params.get(key) || '';

  function option(value, label) { const o = document.createElement('option'); o.value = String(value); o.textContent = label; return o; }
  function fillSelect(id, options) {
    const select = $(id);
    select.replaceChildren(option('', 'すべて'), ...options.map(([v, l]) => option(v, l)));
  }
  fillSelect('#libraryfilter-floor', libraryMonsterFloors().map(f => [f, `${f}F`]));
  fillSelect('#libraryfilter-race', [...new Set(ENEMIES.map(d => d.race))].map(r => [r, r]));
  fillSelect('#libraryfilter-kind', LIBRARY_ITEM_KINDS);
  fillSelect('#libraryfilter-cls', CLASSES.map((c, i) => [i, c.name]));
  fillSelect('#libraryfilter-job', LIBRARY_SPELL_JOBS);

  $('#libraryprogress').textContent = libraryProgressText(catalog.progress);
  if (notice) { $('#librarynotice').textContent = notice; $('#librarynotice').hidden = false; }

  function sprite(entry) {
    const box = document.createElement('div');
    box.className = 'library-sprite';
    if (entry.sprite) {
      const img = document.createElement('img');
      img.src = entry.sprite; img.alt = ''; img.width = 96; img.height = 96; img.loading = 'lazy'; img.decoding = 'async';
      img.addEventListener('error', () => { box.replaceChildren(libraryElement('span', '？')); box.classList.add('missing'); }, { once: true });
      box.append(img);
    } else {
      box.classList.add('missing');
      box.append(libraryElement('span', '？'));
    }
    return box;
  }

  // Sprite, then the title block, then the facts list as a direct child (as in the old dialog).
  function card(entry) {
    const el = document.createElement('article');
    el.className = 'library-entry';
    el.dataset.status = entry.status;
    if (entry.key) el.setAttribute('data-library-entry', entry.key);
    if (entry.category === 'monsters') el.append(sprite(entry));
    const title = document.createElement('div');
    title.className = 'library-title';
    const heading = libraryElement('h4', entry.name + (entry.mark ? ' ' + entry.mark : ''));
    for (const tag of entry.tags) { const t = libraryElement('span', tag.label); t.className = `ailment-tag ailment-${tag.kind}`; heading.append(t); }
    title.append(heading);
    if (entry.subtext) { const sub = libraryElement('small', entry.subtext); sub.className = 'library-subtext'; title.append(sub); }
    el.append(title);
    if (entry.facts.length) {
      const list = document.createElement('dl');
      for (const [label, value] of entry.facts) list.append(libraryElement('dt', label), typeof value === 'string' ? libraryElement('dd', value) : libraryTags(value.tags));
      el.append(list);
    }
    return el;
  }

  function writeHash() {
    const next = new URLSearchParams();
    next.set('tab', view.tab);
    for (const key of ['q', ...FILTERS[view.tab]]) if (view[key]) next.set(key, view[key]);
    history.replaceState(null, '', '#' + next.toString());
  }

  function render({ scroll = false } = {}) {
    for (const [key] of CATEGORIES) {
      const tab = $('#librarytab-' + key), active = key === view.tab;
      tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1;
    }
    for (const id of ['floor', 'race', 'kind', 'cls', 'job']) $('#libraryfilter-' + id).closest('label').hidden = !FILTERS[view.tab].includes(id);
    fillSelect('#libraryfilter-status', STATUS_LABELS[view.tab]);
    for (const key of ['floor', 'race', 'status', 'kind', 'cls', 'job']) {
      const select = $('#libraryfilter-' + key);
      if (![...select.options].some(o => o.value === view[key])) view[key] = '';
      select.value = view[key];
    }
    $('#librarysearch').value = view.q;
    const filters = Object.fromEntries(['q', ...FILTERS[view.tab]].map(k => [k, view[k]]));
    const shown = librarySelect(catalog[view.tab], filters);
    const body = $('#librarybody');
    body.setAttribute('aria-labelledby', 'librarytab-' + view.tab);
    body.dataset.category = view.tab;
    const children = [];
    let group;
    for (const entry of shown) {
      if (entry.group !== group) { group = entry.group; children.push(libraryElement('h3', entry.groupLabel)); }
      children.push(card(entry));
    }
    if (!shown.length) { const empty = libraryElement('p', '該当する記録はありません。'); empty.className = 'library-empty'; children.push(empty); }
    body.replaceChildren(...children);
    $('#librarycount').textContent = `${shown.length}件 / ${catalog[view.tab].length}件`;
    writeHash();
    if (scroll) window.scrollTo({ top: 0 });
  }

  for (const [key] of CATEGORIES) {
    $('#librarytab-' + key).addEventListener('click', () => { if (view.tab !== key) { view.tab = key; render({ scroll: true }); } });
  }
  function switchTab(step, index) {
    const keys = CATEGORIES.map(([k]) => k);
    view.tab = keys[index ?? (keys.indexOf(view.tab) + step + keys.length) % keys.length];
    render({ scroll: true });
    $('#librarytab-' + view.tab).focus();
  }
  // The game's keys: A/D and arrows on the tabs, Q/E anywhere, Esc leaves a field first, then returns to town.
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    const field = /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName);
    const onTab = document.activeElement?.getAttribute('role') === 'tab';
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === 'Escape') {
      e.preventDefault();
      if (field) $('#librarytab-' + view.tab).focus();
      else location.assign($('#libraryback').getAttribute('href'));
      return;
    }
    if (field) return;
    let handled = true;
    if (key === '/') $('#librarysearch').focus();
    else if (key === 'q' || key === 'e') switchTab(key === 'q' ? -1 : 1);
    else if (onTab && ['a', 'd', 'ArrowLeft', 'ArrowRight'].includes(key)) switchTab(key === 'a' || key === 'ArrowLeft' ? -1 : 1);
    else if (onTab && (key === 'Home' || key === 'End')) switchTab(0, key === 'Home' ? 0 : CATEGORIES.length - 1);
    else handled = false;
    if (handled) e.preventDefault();
  });
  $('#librarysearch').addEventListener('input', e => { view.q = e.target.value; render(); });
  for (const key of ['floor', 'race', 'status', 'kind', 'cls', 'job']) {
    $('#libraryfilter-' + key).addEventListener('change', e => { view[key] = e.target.value; render(); });
  }
  $('#libraryreset').addEventListener('click', () => {
    for (const key of ['q', ...FILTERS[view.tab]]) view[key] = '';
    render(); $('#librarysearch').focus();
  });
  render();
  let keyboard = false;
  try { keyboard = sessionStorage.getItem('ash-library-keys') === '1'; sessionStorage.removeItem('ash-library-keys'); } catch { /* storage may be unavailable */ }
  if (keyboard) $('#librarytab-' + view.tab).focus({ preventScroll: true });
})();
