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
// Special abilities as tags: status effects keep their party-screen colour, everything else is neutral.
function libraryMonsterAbilities(d){
 const abilities=[];
 if(d.breath)abilities.push({label:`${d.breath.element}のブレス${(d.breath.statuses||[]).map(a=>`（${({poison:'毒',paralysis:'麻痺'})[a.type]}）`).join('')}`,kind:'other'});
 for(const a of d.statuses)if(a.chance>0)abilities.push({label:LIBRARY_STATUS_LABELS[a.type]||a.type,kind:a.type});
 for(const [key,label] of [['steal','アイテム奪取'],['drain','レベル吸収'],['death','即死'],['summon','仲間呼び'],['rear','後衛攻撃'],['flee','逃走']])if(d[key])abilities.push({label,kind:'other'});
 if(d.resistance&&d.resistance!=='なし')for(const resistance of d.resistance.split(/[・、]/))abilities.push({label:resistance,kind:'other'});
 return abilities;
}
// Facts shown for an identified monster. A value is text, or {tags} for the special abilities.
function libraryMonsterFacts(d,record){
 const abilities=libraryMonsterAbilities(d);
 return [
  ['種族',d.race],['出現階',d.floors.map(f=>`${f}F`).join('・')],['集団数',libraryGroupDice(d.groupSize)],['HP',libraryDice(d.hp)],['物理ダメージ',libraryDice(d.attack)],['攻撃回数',`${d.swings}回`],
  ['呪文抵抗（魔／僧）',`${Math.round(d.mageResist*100)}/${Math.round(d.priestResist*100)}`],
  ['特殊能力',abilities.length?{tags:abilities}:'なし'],
  ...(d.mageSpellLevel||d.priestSpellLevel?[
   ['呪文Lv（魔／僧）',`${d.mageSpellLevel}／${d.priestSpellLevel}`],['詠唱率',`${Math.round(d.spell*100)}%`]
  ]:[]),
  ['経験値',String(Number.isInteger(d.xp)?d.xp:Math.round(d.xp))],['撃破数',`${record.count||0}体`]
 ];
}
function libraryTags(tags){
 const dd=document.createElement('dd');
 for(const {label,kind} of tags){const tag=libraryElement('span',label);tag.className=`ailment-tag ailment-${kind}`;dd.append(tag)}
 return dd;
}
function libraryMonsterDetails(d,record){return libraryMonsterFacts(d,record).map(([label,value])=>[label,typeof value==='string'?value:libraryTags(value.tags)])}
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
 const facts=entry.facts.flatMap(([label,value])=>[label,typeof value==='string'?value:value.tags.map(t=>t.label).join(' ')]);
 return libraryNormalize([entry.name,entry.mark,entry.subtext,...entry.tags.map(t=>t.label),...facts].filter(Boolean).join(' '));
}
// The library as plain data. Only what the player has discovered is filled in, so the
// page, its search and its filters can never reveal more than the old dialog did.
function libraryCatalog(){
 ensureLibrary();recordLibrarySpells();
 const lib=s.library;
 // Grouped by primary floor like the old floor tabs; data order within a floor.
 const monsters=ENEMIES.map((d,order)=>({d,order})).sort((a,b)=>a.d.floors[0]-b.d.floors[0]||a.order-b.order).map(({d},order)=>{
  const record=lib.monsters[d.id],known=!!record?.identified,seen=known||!!record?.seen||record?.count>0;
  const status=known?'known':seen?'seen':'unknown';
  return {key:'monster-'+d.id,category:'monsters',status,order,group:d.floors[0],groupLabel:`${d.floors[0]}F`,
   name:known?d.name:seen?(d.unknown||'？？？'):'？？？',
   mark:known?(d.id==='labyrinthlord'?'★ 迷宮の主':d.boss?'◆ 守護者':''):'',
   subtext:known?d.unknown||'':'',tags:[],
   sprite:seen?monsterSpritePath(d.id,known):'',
   race:seen?d.race:'',floors:known?d.floors.slice():[d.floors[0]],
   facts:known?libraryMonsterFacts(d,record):seen?[['種族',d.race],['撃破数',`${record.count||0}体`]]:[]};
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
 const count=list=>list.filter(e=>e.status==='known').length;
 const equipment=items.filter(e=>e.kind!=='medicine'),medicine=items.filter(e=>e.kind==='medicine');
 return {monsters,items,spells,progress:{monsters:[count(monsters),monsters.length],items:[count(equipment),equipment.length],medicine:[count(medicine),medicine.length],spells:[count(spells),spells.length]}};
}
function libraryProgressText(progress){
 const [m,mt]=progress.monsters,[i,it]=progress.items,[p,pt]=progress.medicine,[sp,st]=progress.spells;
 return `モンスター ${m}/${mt} · アイテム ${i}/${it} · 薬 ${p}/${pt} · 呪文 ${sp}/${st}`;
}
// Search terms must all match; filters only look at fields the entry shows.
function librarySelect(entries,{q='',floor='',race='',status='',kind='',job='',cls=''}={}){
 const terms=libraryNormalize(q).split(' ').filter(Boolean),set=v=>v!==''&&v!=null;
 return entries.filter(e=>terms.every(term=>e.search.includes(term))
  &&(!set(floor)||e.floors?.includes(Number(floor)))&&(!set(race)||e.race===race)&&(!set(status)||e.status===status)
  &&(!set(kind)||e.kind===kind)&&(!set(job)||e.job===Number(job))&&(!set(cls)||e.classes?.includes(Number(cls))));
}
// Town-only: the page reads ash-v1, so the latest state is saved before leaving.
function openLibraryPage(){
 if(s.area!=='town'||!idle()||s.done)return false;
 if(!save()){
  $('#townnotice').textContent='冒険データを保存できなかったため、図書館を開けませんでした。';
  return false;
 }
 // Keyboard players land on the category tabs; touch and mouse players get no focus ring.
 try{if(document.documentElement?.classList?.contains('keynav-keyboard'))sessionStorage.setItem('ash-library-keys','1')}catch{}
 location.assign('library.html');return true;
}
function libraryUI(){$('#libraryopen').onclick=openLibraryPage}
