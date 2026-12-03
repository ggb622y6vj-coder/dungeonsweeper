// Account records live beside the roster in ash-v1, never in party/floor data.
function ensureLibrary(){
 s.library??={monsters:{},items:{}};
 s.library.monsters??={};s.library.items??={};
 if(!s.library.monsterIdentifyVersion){for(const r of Object.values(s.library.monsters))if(r?.count>0)r.identified=true;s.library.monsterIdentifyVersion=1}
 // Legacy saves have no spell record: seed it from every registered adventurer (party + reserve).
 if(!s.library.spells){s.library.spells={};recordLibrarySpells()}
}
function recordLibraryEncounter(combat){ensureLibrary();for(const e of combat.units||[])if(ENEMIES.some(d=>d.id===e.id)){const r=s.library.monsters[e.id]??={count:0};r.seen=true}}
function recordLibraryIdentification(combat){ensureLibrary();for(const e of combat.units||[])if(e.identifiedBySpell&&ENEMIES.some(d=>d.id===e.id)){const r=s.library.monsters[e.id]??={count:0};r.identified=true}}
// Permanent spell record: once learned by anyone it stays, even after deletion, wipe or loss.
function recordLibrarySpells(ids){
 if(!s.library?.spells)return ensureLibrary();
 if(!ids){
  let members=s.members||[];
  try{if(typeof trainingRoster==='function')members=[...members,...trainingRoster().map(r=>r?.members)]}catch{}
  ids=members.flatMap(m=>m?.known||[]);
 }
 for(const id of ids)if(MAGIC.some(x=>x.id===id))s.library.spells[id]=true;
}
function recordLibraryVictory(combat){
 if(combat.libraryRecorded)return;
 ensureLibrary();
 for(const e of combat.units){
  if(!e.rewarded||e.escaped||!ENEMIES.some(d=>d.id===e.id))continue;
  const record=s.library.monsters[e.id]??={count:0,firstFloor:s.floor};
  record.count++;
 }
 combat.libraryRecorded=true;
}
function recordLibraryItem(id){
 if(weapon(id)?.id!==id||!id)return;
 ensureLibrary();s.library.items[id]=true;
}
function libraryDice(values){
 const [n,d,add=0]=values;
 return `${n}d${d}${add>0?'+':''}${add||''}`;
}
function libraryGroupDice([min,max]){
 if(min===max)return String(min);
 return `1d${max-min+1}${min>=2?`+${min-1}`:''}`;
}
const LIBRARY_STATUS_LABELS={poison:'毒',paralysis:'麻痺',stone:'石化',fear:'恐怖',sleep:'睡眠',silence:'沈黙'};
const LIBRARY_ELEMENT_TAGS={炎:'fire',氷:'ice',毒:'poison',麻痺:'paralysis',雷:'paralysis'};
function libraryMonsterAbilities(d){
 const abilities=[];
 if(d.breath){
  const {element,statuses=[]}=d.breath;
  const effects=statuses.map(a=>LIBRARY_STATUS_LABELS[a.type]).filter(label=>label&&label!==element);
  abilities.push({label:`${element}のブレス${effects.map(label=>`（${label}）`).join('')}`,kind:LIBRARY_ELEMENT_TAGS[element]||'other'});
 }
 for(const a of d.statuses)if(a.chance>0)abilities.push({label:LIBRARY_STATUS_LABELS[a.type]||a.type,kind:a.type});
 for(const [key,label,kind='other'] of [['steal','アイテム奪取'],['drain','レベル吸収'],['death','即死','dead'],['summon','仲間呼び'],['rear','後衛攻撃'],['flee','逃走']])if(d[key])abilities.push({label,kind});
 if(d.regen)abilities.push({label:'自動回復',kind:'regen'});
 if(d.resistance&&d.resistance!=='なし'){
  for(const label of d.resistance.split(/[・、]/)){
   const element=label.replace(/(?:無効|半減)$/,'');
   const kind=label==='毒無効'||label==='毒半減'?'poison-resist':LIBRARY_ELEMENT_TAGS[element]||'other';
   abilities.push({label,kind});
  }
 }
 return abilities;
}
function libraryMonsterStats(d){
 const options={showFixedRange:false};
 return [libraryDiceField('HP',d.hp,options),libraryGroupField('集団数',d.groupSize),libraryDiceField('攻撃力',d.attack,options)];
}
function libraryRange(min,max){
 return min===max?String(min):`${min}〜${max}`;
}
function libraryDiceField(label,dice,{showFixedRange=true}={}){
 const [count,sides,add=0]=dice;
 const min=count+add,max=count*sides+add;
 const field=[label,libraryDice(dice)];
 if(showFixedRange||min!==max)field.push(libraryRange(min,max));
 return field;
}
function libraryGroupField(label,size){
 const [min,max]=size;
 const field=[label,libraryGroupDice(size)];
 if(min!==max)field.push(libraryRange(min,max));
 return field;
}
function libraryMonsterDetail(d,record,tags,records){
 const floors=d.floors.map(f=>`${f}F`).join('・');
 const partner=ENEMIES.find(enemy=>enemy.id===d.partnerId);
 const partnerName=partner&&(records[partner.id]?.identified?partner.name:partner.unknown||'？？？');
 const percent=rate=>`${Math.round(rate*100)}%`;
 return {
  subtext:`${d.id}・${d.race}・${floors}`,
  sections:[
   {heading:'識別と出現',fields:[
    ['不確定名',d.unknown||''],libraryGroupField('群れ',d.groupSize),['Lv',String(d.level)],['撃破数',`${record.count||0}体`]
   ]},
   {heading:'戦闘能力',fields:[
    libraryDiceField('HP',d.hp),libraryDiceField('物理ダメージ',d.attack),
    ['AC',String(d.ac)],['攻撃回数',`${d.swings}回`],['命中補正',String(d.hit)]
   ]},
   ...(tags.length?[{heading:'特殊能力',tags}]:[]),
   {heading:'呪文',fields:[
    ['使用率',percent(d.spell)],['魔法使いLv',String(d.mageSpellLevel)],['僧侶Lv',String(d.priestSpellLevel)],
    ['魔法使い抵抗',percent(d.mageResist)],['僧侶抵抗',percent(d.priestResist)]
   ]},
   {heading:'随伴',fields:[
    ['随伴率',percent(d.partnerRate)],...(partnerName?[['随伴モンスター',partnerName]]:[])
   ]},
   {heading:'戦闘報酬',fields:[['経験値',String(Math.round(d.xp))],libraryDiceField('金貨',d.gold)]}
  ]
 };
}
function libraryItemDetails(w){
 const medicine=w.kind==='medicine',shop=!medicine&&w.shop!==false;
 const performance=medicine?w.description:w.part?`AC −${w.ac}`:
  `攻撃 ${libraryDice(w.dice)} / hitBonus ${w.hitBonus>=0?'+':''}${w.hitBonus} / 最低攻撃回数 ${w.minAttacks}回`;
 return [['職業',w.classes.map(i=>CLASSES[i].name).join('・')],
  ['性能',performance],...(w.desc?[['追加効果',w.desc]]:[]),['価格',`${Number.isFinite(w.price)?w.price+' G':'購入価格なし'} / 売却 ${w.sell} G`],
  ['入手先',shop?'店売り・迷宮':'迷宮限定']];
}
function librarySpellDetails(spell){
 return [['消費MP',spell.id==='dumapic'||spell.id==='floodfill'?`${spell.mp}（使用ごとに倍増）`:String(spell.mp)],
  ['使用場所',({field:'探索',battle:'戦闘',both:'探索・戦闘',chest:'宝箱'})[spell.where]||spell.where],['効果',spell.description]];
}
function libraryElement(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
function libraryMonsterFloors(){return [...new Set(ENEMIES.map(d=>d.floors[0]))].sort((a,b)=>a-b)}
const LIBRARY_ITEM_KINDS=[['weapon','武器'],['head','頭'],['body','胴体'],['feet','足'],['medicine','薬']];
const LIBRARY_SPELL_JOBS=[[1,'魔法使い'],[2,'僧侶']];
function libraryItemKind(w){return w.kind==='medicine'?'medicine':w.part||'weapon'}
// Hiragana/katakana, full/half width and case are treated alike when searching.
function libraryNormalize(text){return String(text).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)).replace(/\s+/g,' ').trim()}
function librarySearchText(entry){
 const card=[...entry.tags.map(t=>t.label),entry.subtext,...(entry.stats||[]).flat(),...entry.facts.flat()];
 const detail=entry.detail
  ? [entry.detail.subtext,...entry.detail.sections.flatMap(({heading,fields,tags})=>[heading,...(fields?fields.flat():tags.map(t=>t.label))])]
  : [];
 return libraryNormalize([entry.name,entry.mark,...card,...detail].filter(Boolean).join(' '));
}
// The catalog supplies the visible fields for rendering and search.
function libraryCatalog(){
 ensureLibrary();recordLibrarySpells();
 const lib=s.library;
 // Grouped by primary floor like the old floor tabs; data order within a floor.
 const monsters=ENEMIES.map((d,order)=>({d,order})).sort((a,b)=>a.d.floors[0]-b.d.floors[0]||a.order-b.order).map(({d},order)=>{
  const record=lib.monsters[d.id],known=!!record?.identified,seen=known||!!record?.seen||record?.count>0;
  const status=known?'known':seen?'seen':'unknown';
  const tags=known?libraryMonsterAbilities(d):[];
  const detail=known?libraryMonsterDetail(d,record,tags,lib.monsters):undefined;
  return {key:'monster-'+d.id,category:'monsters',status,order,group:d.floors[0],groupLabel:`${d.floors[0]}F`,
   name:known?d.name:seen?(d.unknown||'？？？'):'？？？',
   mark:known&&d.id==='labyrinthlord'?'★ 迷宮の主':'',
   subtext:known?d.unknown||'':'',tags,detail,
   stats:known?libraryMonsterStats(d):[],
   sprite:seen?monsterSpritePath(d.id,known):'',
   race:seen?d.race:'',floors:known?d.floors.slice():[d.floors[0]],
   facts:seen&&!known?[['種族',d.race],['撃破数',`${record.count||0}体`]]:[]};
 });
 const kindIndex=w=>LIBRARY_ITEM_KINDS.findIndex(([k])=>k===libraryItemKind(w));
 const items=[...WEAPONS,...MEDICINES].map((w,order)=>({w,order})).sort((a,b)=>kindIndex(a.w)-kindIndex(b.w)||a.order-b.order).map(({w},order)=>{
  const known=!!lib.items[w.id],kind=libraryItemKind(w);
  return {key:known?'item-'+w.id:null,category:'items',status:known?'known':'unknown',order,kind,
   group:LIBRARY_ITEM_KINDS.findIndex(([k])=>k===kind),groupLabel:LIBRARY_ITEM_KINDS.find(([k])=>k===kind)[1],
   name:known?w.name:'？？？',mark:'',subtext:'',
   tags:known&&kind==='weapon'?[{label:w.range==='ranged'?'遠距離':'近距離',kind:'other'}]:[],
   classes:known?w.classes.slice():[],facts:known?libraryItemDetails(w):[]};
 });
 const spells=MAGIC.map((spell,order)=>({spell,order})).sort((a,b)=>a.spell.job-b.spell.job||a.spell.level-b.spell.level||a.order-b.order).map(({spell},order)=>{
  const known=!!lib.spells[spell.id];
  return {key:'spell-'+spell.id,category:'spells',status:known?'known':'unknown',order,job:spell.job,level:spell.level,
   group:spell.job*100+spell.level,groupLabel:`${LIBRARY_SPELL_JOBS.find(([j])=>j===spell.job)[1]} Lv.${spell.level}`,
   name:known?spell.name:'？？？',mark:'',subtext:'',tags:[],facts:known?librarySpellDetails(spell):[]};
 });
 for(const entry of [...monsters,...items,...spells])entry.search=librarySearchText(entry);
 return {monsters,items,spells};
}
// Search terms must all match; filters only look at fields the entry shows.
function librarySelect(entries,{q='',floor='',race='',status='',kind='',job='',cls=''}={}){
 const terms=libraryNormalize(q).split(' ').filter(Boolean),set=v=>v!==''&&v!=null;
 return entries.filter(e=>terms.every(term=>e.search.includes(term))
  &&(!set(floor)||e.floors?.includes(Number(floor)))&&(!set(race)||e.race===race)&&(!set(status)||e.status===status)
  &&(!set(kind)||e.kind===kind)&&(!set(job)||e.job===Number(job))&&(!set(cls)||e.classes?.includes(Number(cls))));
}
// The library is a town screen. Its view state is independent of the adventure.
let libraryOpen = false;
function libraryUI() {
  const CATEGORIES = ['monsters', 'items', 'spells'];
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

  const view = {};
  let catalog, previousHash;
  let detailEntries = [], detailIndex = -1;
  const detailDialog = $('#librarydetaildialog');
  const detailBody = $('#librarydetailbody');
  const detailPrev = $('#librarydetailprev');
  const detailNext = $('#librarydetailnext');
  const filterOptions = {
    floor: libraryMonsterFloors().map(f => [String(f), `${f}F`]),
    race: [...new Set(ENEMIES.map(d => d.race))].map(r => [r, r]),
    kind: LIBRARY_ITEM_KINDS,
    cls: CLASSES.map((c, i) => [String(i), c.name]),
    job: LIBRARY_SPELL_JOBS.map(([id, label]) => [String(id), label]),
  };
  const filterKeys = [...Object.keys(filterOptions), 'status'];

  function fillSelect(key, options) {
    $('#libraryfilter-' + key).replaceChildren(...[['', 'すべて'], ...options].map(([value, label]) => {
      const option = libraryElement('option', label);
      option.value = value;
      return option;
    }));
  }
  for (const [key, options] of Object.entries(filterOptions)) fillSelect(key, options);

  function sprite(entry) {
    const box = document.createElement('div');
    box.className = 'library-sprite';
    function missingSprite() {
      box.className = 'library-sprite missing';
      box.replaceChildren(libraryElement('span', '？'));
    }
    if (entry.sprite) {
      const img = document.createElement('img');
      img.src = entry.sprite;
      img.alt = '';
      img.width = img.height = 96;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', missingSprite, { once: true });
      box.append(img);
    } else {
      missingSprite();
    }
    return box;
  }

  const hasMonsterDetail = entry => entry.category === 'monsters' && entry.status === 'known';

  function appendTags(container, tags) {
    for (const tag of tags) {
      const label = libraryElement('span', tag.label);
      label.className = `ailment-tag ailment-${tag.kind}`;
      container.append(label);
    }
  }

  function monsterAbilities(tags) {
    const container = document.createElement('div');
    container.className = 'library-monster-abilities';
    appendTags(container, tags);
    return container;
  }

  function card(entry) {
    const opensDetail = hasMonsterDetail(entry);
    const el = document.createElement('article');
    el.className = 'library-entry';
    el.setAttribute('data-status', entry.status);
    if (entry.key) el.setAttribute('data-library-entry', entry.key);
    if (opensDetail) {
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-haspopup', 'dialog');
      el.onclick = () => openDetail(entry, el);
    }
    if (entry.category === 'monsters') el.append(sprite(entry));
    const title = document.createElement('div');
    title.className = 'library-title';
    const heading = libraryElement('h4', entry.name);
    let nameBlock = title;
    if (entry.stats?.length) {
      const row = document.createElement('div');
      row.className = 'library-monster-heading';
      nameBlock = document.createElement('div');
      nameBlock.className = 'library-monster-name';
      const stats = document.createElement('span');
      stats.className = 'library-monster-stats';
      for (const [label, value, range] of entry.stats) {
        const cell = document.createElement('span');
        cell.className = 'library-monster-stat';
        const caption = libraryElement('span', label);
        caption.className = 'library-monster-stat-label';
        const description = libraryElement('span', value);
        description.className = 'library-monster-stat-value';
        if (range) description.append(' ', libraryElement('small', range));
        cell.append(caption, description);
        stats.append(cell);
      }
      row.append(nameBlock, stats);
      title.append(row);
    }
    nameBlock.append(heading);
    if (entry.subtext) {
      const sub = libraryElement('small', entry.subtext);
      sub.className = 'library-subtext';
      nameBlock.append(sub);
    }
    if (entry.tags.length) {
      if (entry.category === 'monsters') title.append(monsterAbilities(entry.tags));
      else appendTags(heading, entry.tags);
    }
    el.append(title);
    if (entry.facts.length) {
      const list = document.createElement('dl');
      for (const [label, value] of entry.facts) list.append(libraryElement('dt', label), libraryElement('dd', value));
      el.append(list);
    }
    return el;
  }

  function monsterDetail(entry) {
    const el = document.createElement('article');
    el.className = 'library-entry';
    el.setAttribute('data-status', entry.status);
    const title = document.createElement('div');
    title.className = 'library-title';
    const heading = libraryElement('h2', entry.mark ? `${entry.name} ${entry.mark}` : entry.name);
    heading.id = 'librarydetailtitle';
    const subtext = libraryElement('small', entry.detail.subtext);
    subtext.className = 'library-subtext';
    title.append(heading, subtext);
    el.append(sprite(entry), title);

    for (const section of entry.detail.sections) {
      const block = document.createElement('section');
      block.className = 'library-detail-section';
      block.append(libraryElement('h3', section.heading));
      if (section.fields) {
        const list = document.createElement('dl');
        for (const [label, value, range] of section.fields) {
          const cell = document.createElement('div');
          const description = libraryElement('dd', value);
          if (range) description.append(' ', libraryElement('small', range));
          cell.append(libraryElement('dt', label), description);
          list.append(cell);
        }
        block.append(list);
      } else {
        block.append(monsterAbilities(section.tags));
      }
      el.append(block);
    }
    return el;
  }

  function renderDetail(index) {
    detailIndex = index;
    detailBody.replaceChildren(monsterDetail(detailEntries[index]));
    $('#librarydetailposition').textContent = `${index + 1} / ${detailEntries.length}`;
    const focused = document.activeElement;
    detailPrev.disabled = index === 0;
    detailNext.disabled = index === detailEntries.length - 1;
    if (focused === detailPrev && detailPrev.disabled) detailNext.focus();
    if (focused === detailNext && detailNext.disabled) detailPrev.focus();
    detailBody.scrollTop = 0;
  }

  function openDetail(entry, opener) {
    const index = detailEntries.indexOf(entry);
    if (!libraryOpen || detailDialog.open || index < 0) return;
    renderDetail(index);
    // The browser and KeyNav both capture focus when the dialog opens.
    opener.focus({ preventScroll: true });
    detailDialog.showModal();
  }

  detailPrev.onclick = () => {
    if (detailDialog.open && !detailPrev.disabled) renderDetail(detailIndex - 1);
  };
  detailNext.onclick = () => {
    if (detailDialog.open && !detailNext.disabled) renderDetail(detailIndex + 1);
  };
  function outsideDetail(e) {
    if (e.target !== detailDialog) return false;
    const { left, right, top, bottom } = detailDialog.getBoundingClientRect();
    return e.clientX < left || e.clientX >= right || e.clientY < top || e.clientY >= bottom;
  }
  let pointerStartedOutside = false;
  detailDialog.onpointerdown = e => { pointerStartedOutside = outsideDetail(e); };
  detailDialog.onclick = e => {
    if (pointerStartedOutside && outsideDetail(e)) detailDialog.close();
    pointerStartedOutside = false;
  };
  detailDialog.addEventListener('close', () => {
    if (!detailDialog.open) detailBody.replaceChildren();
  });

  function renderLibrary() {
    for (const key of CATEGORIES) {
      const tab = $('#librarytab-' + key);
      const active = key === view.tab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    const activeFilters = FILTERS[view.tab];
    fillSelect('status', STATUS_LABELS[view.tab]);
    for (const key of filterKeys) {
      const select = $('#libraryfilter-' + key);
      const label = $('.library-controls label:has(#libraryfilter-' + key + ')');
      label.hidden = !activeFilters.includes(key);
      const options = key === 'status' ? STATUS_LABELS[view.tab] : filterOptions[key];
      if (!options.some(([value]) => value === view[key])) view[key] = '';
      select.value = view[key];
    }
    const search = $('#librarysearch');
    if (search.value !== view.q) search.value = view.q;
    const filters = Object.fromEntries(['q', ...activeFilters].map(key => [key, view[key]]));
    const shown = librarySelect(catalog[view.tab], filters);
    detailEntries = shown.filter(hasMonsterDetail);
    const body = $('#librarybody');
    body.setAttribute('aria-labelledby', 'librarytab-' + view.tab);
    body.setAttribute('data-category', view.tab);
    const children = [];
    let group;
    for (const entry of shown) {
      if (entry.group !== group) {
        group = entry.group;
        children.push(libraryElement('h3', entry.groupLabel));
      }
      children.push(card(entry));
    }
    if (!shown.length) {
      const empty = libraryElement('p', '該当する記録はありません。');
      empty.className = 'library-empty';
      children.push(empty);
    }
    body.replaceChildren(...children);
    $('#librarycount').textContent = `${shown.length}件 / ${catalog[view.tab].length}件`;
    if (globalThis.history) {
      const params = new URLSearchParams({ tab: view.tab });
      for (const [key, value] of Object.entries(filters)) if (value) params.set(key, value);
      history.replaceState(null, '', '#' + params);
    }
  }

  function openLibrary() {
    if (libraryOpen || s.area !== 'town' || !idle() || s.done) return;
    const hash = globalThis.location?.hash || '';
    const params = hash ? new URLSearchParams(hash.slice(1)) : null;
    const tab = params?.get('tab');
    const restore = CATEGORIES.includes(tab);
    previousHash = restore ? '' : hash;
    view.tab = restore ? tab : 'monsters';
    for (const key of ['q', ...filterKeys]) view[key] = restore ? params.get(key) || '' : '';
    catalog = libraryCatalog();
    renderLibrary();
    libraryOpen = true;
    renderTownScreen();
    globalThis.scrollTo?.(0, 0);
    globalThis.KeyNav?.sync();
  }

  $('#libraryopen').onclick = openLibrary;
  $('#libraryback').onclick = () => {
    if (!libraryOpen) return;
    libraryOpen = false;
    renderTownScreen();
    if (globalThis.history) history.replaceState(null, '', location.pathname + location.search + previousHash);
    globalThis.KeyNav?.sync();
  };
  for (const key of CATEGORIES) {
    $('#librarytab-' + key).onclick = () => {
      if (view.tab === key) return;
      view.tab = key;
      renderLibrary();
      globalThis.scrollTo?.(0, 0);
    };
  }
  $('#librarysearch').addEventListener('input', e => {
    view.q = e.target.value;
    renderLibrary();
  });
  for (const key of filterKeys) {
    $('#libraryfilter-' + key).addEventListener('change', e => {
      view[key] = e.target.value;
      renderLibrary();
    });
  }
  $('#libraryreset').onclick = () => {
    for (const key of ['q', ...FILTERS[view.tab]]) view[key] = '';
    renderLibrary();
    $('#librarysearch').focus();
  };

  // Restore the displayed tab and filters after reloading the game in town.
  if (globalThis.location?.hash && !document.querySelector('dialog[open]')) {
    const tab = new URLSearchParams(location.hash.slice(1)).get('tab');
    if (CATEGORIES.includes(tab)) openLibrary();
  }
}
