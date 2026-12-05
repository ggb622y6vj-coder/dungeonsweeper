const assert = require('node:assert/strict');
const { game } = require('../scripts/sim/harness.cjs');
const reload = g => game(g.run("save();localStorage.getItem('ash-v1')"));
function party(){
 const g=game(null,()=>.5);
 g.run("const r=generateRecruit('冒険者',0);registerRecruit(r);changeRecruitParty(r.members.id,true);");
 return g;
}
let g=game();
assert.equal(g.run('ENEMIES.length'),114);
assert.equal(g.run('WEAPONS.length'),87);
assert.equal(g.run('JSON.stringify(s.library)'),'{"monsters":{},"items":{},"monsterIdentifyVersion":1,"spells":{}}');
assert.equal(g.run("$('#town').hidden"),false);
assert.equal(g.run("$('#library').hidden"),true);
g.run(`var beforeOpen=localStorage.getItem('ash-v1');
 s.library.monsters.slime={identified:true,count:1};
 $('#libraryopen').onclick();`);
assert.equal(g.run('s.area'),'town');
assert.equal(g.run("$('#town').hidden&&$('#statsopen').hidden&&$('#emptyparty').hidden&&!$('#library').hidden"),true);
assert.equal(g.run("$('#librarybody').children.some(card=>card.attributes['data-library-entry']==='monster-slime')"),true);
assert.equal(g.run("localStorage.getItem('ash-v1')"),g.run('beforeOpen'),'opening does not save');
g.run('render()');
assert.equal(g.run("$('#town').hidden&&!$('#library').hidden"),true,'render keeps the library screen open');
g.run(`var beforeClose=localStorage.getItem('ash-v1');$('#libraryback').onclick()`);
assert.equal(g.run("!$('#town').hidden&&!$('#statsopen').hidden&&!$('#emptyparty').hidden&&$('#library').hidden"),true);
assert.equal(g.run("localStorage.getItem('ash-v1')"),g.run('beforeClose'),'closing does not save');
g.run("s.library.monsters={};$('#libraryopen').onclick()");
assert.equal(g.run("$('#librarybody').children.find(card=>card.attributes['data-library-entry']==='monster-slime').attributes['data-status']"),'unknown','reopening rebuilds the catalog from live state');
g=party();
assert.equal(g.run('Object.keys(s.library.items).length'),0,'starter equipment is not acquired loot');
for(const format of ['rosterSaveState()','s']){
 const old=g.run(`JSON.stringify((()=>{const old=structuredClone(${format});delete old.library;return old})())`);
 const migrated=game(old);
 assert.equal(migrated.run('Object.keys(s.library.items).length'),0);
 assert.equal(migrated.run('Object.keys(s.library.monsters).length'),0);
 assert.equal(migrated.run('s.inventory[0][0]'),'sword');
}
console.log('PASS library: in-game screen, live records, empty new/legacy saves, totals and starter exclusion');

// One real turn per unit: registration happens only when the final enemy falls.
g.run(`enterDungeon()`);g.drain();
g.run(`s.enemy={units:[0,1,2].map(uid=>({id:'slime',uid,row:uid,hp:1,rewarded:false})),initiative:'party'};
 Math.random=()=>.999;s.commands=['fight'];s.attackRows=[0];attack();`);g.drain();
assert.equal(g.run('Object.keys(s.library.monsters).length'),0);
g.run('s.attackRows=[1];attack()');g.drain();
g.run('s.attackRows=[2];attack()');g.drain();
assert.equal(g.run('s.enemy'),null);
assert.equal(g.run('s.library.monsters.slime.count'),3);
assert.equal(g.run('s.library.monsters.slime.firstFloor'),1);
g=reload(g);
assert.equal(g.run('s.library.monsters.slime.count'),3);
g.run(`fresh(2);s.enemy={units:[{id:'slime',hp:0,rewarded:true},{id:'skeleton',hp:0,rewarded:true,escaped:true}]};finishMonsterBattle()`);g.drain();
assert.equal(g.run('s.library.monsters.slime.count'),4);
assert.equal(g.run('s.library.monsters.slime.firstFloor'),1);
assert.equal(g.run('s.library.monsters.skeleton'),undefined,'escaped/dispelled enemies do not count');
g.run(`s.enemy={units:[{id:'goblin',hp:0,rewarded:true},{id:'wolf',hp:10}],escapeTo:s.start};Math.random=()=>0;flee()`);g.drain();
assert.equal(g.run('s.library.monsters.goblin'),undefined,'partial kills before fleeing are not a victory');
g.run(`s.enemy={units:[{id:'goblin',hp:0,rewarded:true},{id:'wolf',hp:10}]};hurt(999)`);
const duringWipe=reload(g);g.drain();
for(const saved of [g,duringWipe]){
 saved.drain();assert.equal(saved.run('s.library.monsters.slime.count'),4);
 assert.equal(saved.run('s.library.monsters.goblin'),undefined);
}
console.log('PASS library: multi-row victory counts, first floor, reload, flee/dispel exclusion and wipe during/after logs');

g=party();
g.run("s.gold=1000;buy('helm',0);buy('helm',0)");
assert.deepEqual(JSON.parse(g.run('JSON.stringify(s.library.items)')),{helm:true},'purchase immediately registers equipment once');
g.run("buy('staff',0);buy('holysword',0);s.gold=0;buy('longsword',0)");
assert.deepEqual(JSON.parse(g.run('JSON.stringify(s.library.items)')),{helm:true},'rejected purchases do not unlock entries');
g.run("s.inventory[0]=Array(10).fill('sword');s.gold=1000;buy('longsword',0);Math.random=()=>0;rewardChest({gold:0});rewardChest({gold:0,rewardVersion:1,items:['plate','healingPotion']})");g.drain();
assert.deepEqual(JSON.parse(g.run('JSON.stringify(s.library.items)')),{helm:true},'full inventory does not record unreceived loot');
g.run("s.inventory[0]=['sword'];enterDungeon()");g.drain();
// Force the loot selection, while retaining the actual acquisition paths.
g.run("var actualLoot=weightedLoot;weightedLoot=()=>weapon('longsword');var legacyRolls=[0,.99];Math.random=()=>legacyRolls.shift()??.99;s.inventory[0]=['sword'];rewardChest({gold:0});rewardChest({gold:0,rewardVersion:1,items:['plate','healingPotion']});weightedLoot=actualLoot");g.drain();
assert.deepEqual(JSON.parse(g.run('JSON.stringify(s.inventory[0])')),['sword','unid:longsword','unid:plate','healingPotion']);
assert.deepEqual(JSON.parse(g.run('JSON.stringify(s.library.items)')),{helm:true,healingPotion:true},'medicine registers on receipt and dungeon equipment awaits identification');
g.run("enterTown();performItemService('identify',itemTarget(0,1));performItemService('identify',itemTarget(0,2))");
for(const id of ['longsword','plate'])assert.equal(g.run(`s.library.items.${id}`),true,id);
g.run("var acquired=JSON.stringify(s.library);sell(0,1)");
assert.equal(g.run('JSON.stringify(s.library)'),g.run('acquired'),'selling keeps the record');
g=reload(g);
g.run("var acquired=JSON.stringify(s.library);trainingRoster().map(r=>r.members.id).forEach(deleteRecruit)");
assert.equal(g.run('s.members.length'),0);
assert.equal(g.run('JSON.stringify(s.library)'),g.run('acquired'));
g=reload(g);
for(const id of ['helm','plate','healingPotion'])assert.equal(g.run(`s.library.items.${id}`),true,id);
g.run("const second=generateRecruit('冒険者',0);registerRecruit(second);changeRecruitParty(second.members.id,true);enterDungeon()");g.drain();
g.run('hurt(999)');g.drain();g=reload(g);
assert.equal(g.run('s.library.items.longsword'),true);
g.run("$('#resetconfirm').onclick()");
assert.equal(g.run('Object.keys(s.library.items).length'),0,'explicit full reset clears the library');
console.log('PASS library: purchases, ranked and legacy chests/medicine, capacity, sale, deletion, wipe, reload and explicit reset');

g=party();
g.run('enterDungeon()');g.drain();g.run("$('#libraryopen').onclick()");
assert.equal(g.run("$('#library').hidden"),true,'library is town-only');
g.run('enterTown();log("待機中");');g.run("$('#libraryopen').onclick()");
assert.equal(g.run("$('#library').hidden"),true,'library cannot expose future log results');
g.drain();
assert.match(g.run("JSON.stringify(libraryItemDetails(weapon('holysword')))"),/4d8\+5.*hitBonus \+3.*2回.*6000.*迷宮限定/);
assert.match(g.run("JSON.stringify(libraryItemDetails(weapon('plate')))"),/AC −5/);
assert.match(g.run("JSON.stringify(libraryItemDetails(weapon('healingPotion')))"),/1d8.*購入価格なし.*迷宮限定/);
for(const [id,source] of [['plate','店売り・迷宮'],['holysword','迷宮限定'],['healingPotion','迷宮限定']]){
 assert.equal(g.run(`libraryItemDetails(weapon('${id}')).find(([label])=>label==='入手先')[1]`),source);
}
console.log('PASS library: town/idle guards and source-backed item details');

// The catalog behind the library page: ordering, concealed details and marks.
const catalog=(g,expr)=>JSON.parse(g.run(`JSON.stringify(${expr})`));
let monsters=catalog(g,'libraryCatalog().monsters');
assert.equal(monsters.length,114);
assert.ok(monsters.every(e=>e.status==='unknown'&&e.name==='？？？'&&!e.detail&&!e.stats.length&&!e.tags.length&&!e.facts.length&&!e.sprite&&!e.race&&!e.subtext&&!e.mark&&e.search==='???'),'undiscovered monsters reveal nothing');
g.run(`s.library.monsters=Object.fromEntries(ENEMIES.map(d=>[d.id,{identified:true,count:1,firstFloor:d.floor}]));
 s.library.items=Object.fromEntries([...WEAPONS,...MEDICINES].map(w=>[w.id,true]));`);
monsters=catalog(g,'libraryCatalog().monsters');
const byFloor=catalog(g,'[...ENEMIES].sort((a,b)=>a.floors[0]-b.floors[0]).map(d=>d.id)');
assert.deepEqual(monsters.map(e=>e.key),byFloor.map(id=>'monster-'+id),'grouped by primary floor in data order');
assert.deepEqual(monsters.map(e=>e.groupLabel),catalog(g,'[...ENEMIES].sort((a,b)=>a.floors[0]-b.floors[0]).map(d=>d.floors[0]+"F")'));
assert.deepEqual(monsters.filter(e=>e.mark).map(e=>[e.key,e.mark]),[['monster-labyrinthlord','★ 迷宮の主']]);
assert.deepEqual(catalog(g,"librarySelect(libraryCatalog().monsters,{q:'◆ 守護者'})"),[]);
assert.deepEqual(catalog(g,"librarySelect(libraryCatalog().monsters,{q:'★ 迷宮の主'}).map(e=>e.key)"),['monster-labyrinthlord']);
const slime=monsters.find(e=>e.key==='monster-slime');
assert.equal(slime.name,'スライム');assert.equal(slime.detail.floors,'1F');assert.equal(slime.detail.race,'種族：不定形');
assert.equal(slime.sprite,'assets/monsters/slime.png','identified monsters use their own sprite');
assert.equal(g.run('ENEMIES.length'),114);
for(const d of JSON.parse(g.run('JSON.stringify(ENEMIES)'))){
 const entry=monsters.find(e=>e.key==='monster-'+d.id);
 const fields=entry.detail.sections.find(section=>section.heading==='呪文').fields;
 const expected=[
  ['使用率',Math.round(d.spell*100)+'%'],['魔法使いLv',String(d.mageSpellLevel)],['僧侶Lv',String(d.priestSpellLevel)],
  ['魔法使い抵抗',Math.round(d.mageResist*100)+'%'],['僧侶抵抗',Math.round(d.priestResist*100)+'%']
 ];
 assert.deepEqual(fields,expected,d.id);
 assert.doesNotMatch(entry.search,/初撃破階|宝物グループ|呪文抵抗|詠唱率/);
}
const oldRecordSave=reload(g);
assert.equal(oldRecordSave.run("libraryCatalog().monsters.find(e=>e.key==='monster-slime').search.includes('初撃破階')"),false);
const items=catalog(g,'libraryCatalog().items');
assert.equal(items.filter(e=>e.kind==='weapon').length,g.run('WEAPONS.filter(w=>!w.part).length'));
assert.ok(items.filter(e=>e.kind==='weapon').every(e=>e.tags.length===1&&e.facts.length>0));
console.log('PASS library: complete catalog, floor order, labyrinth lord mark, own sprites and hidden details');

// Seen-but-unidentified monsters show the unknown name and race sprite; search and filters see only that.
{
 const g=game();
 g.run("s.library.monsters={wolf:{seen:true,count:2},slime:{identified:true,count:1},dynamotuboro:{seen:true}};s.library.monsterIdentifyVersion=1;var wolf=enemyDefinition('wolf');var multi=ENEMIES.find(d=>d.floors.length>1&&d.id!=='wolf')");
 const all=catalog(g,'libraryCatalog().monsters'),wolf=all.find(e=>e.key==='monster-wolf'),d=catalog(g,'wolf');
 assert.equal(wolf.status,'seen');assert.equal(wolf.name,d.unknown);assert.equal(wolf.race,d.race);
 assert.equal(wolf.detail,undefined);
 assert.deepEqual(wolf.facts,[['種族',d.race],['撃破数','2体']]);
 assert.deepEqual(wolf.stats,[]);
 assert.equal(wolf.sprite,g.run("monsterSpritePath('wolf',false)"));
 assert.match(wolf.sprite,/^assets\/monsters\/unknown\//,'race sprite until identified');
 assert.ok(!wolf.search.includes(g.run("libraryNormalize(wolf.name)")),'the true name is not searchable');
 const pick=(category,filters)=>catalog(g,`librarySelect(libraryCatalog().${category},${JSON.stringify(filters)}).map(e=>e.key)`);
 assert.deepEqual(pick('monsters',{q:d.name}),[],'hidden name finds nothing');
 assert.deepEqual(pick('monsters',{q:d.unknown}),['monster-wolf']);
 assert.deepEqual(pick('monsters',{q:'すらいむ'}),['monster-slime'],'kana-insensitive');
 assert.deepEqual(pick('monsters',{q:'ｽﾗｲﾑ 1f'}),['monster-slime'],'half-width and several terms');
 assert.deepEqual(pick('monsters',{q:'スライム 獣'}),[],'all terms must match');
 assert.deepEqual(pick('monsters',{q:'2d5+3'}),[]);
 assert.deepEqual(pick('monsters',{q:'HP'}),['monster-slime']);
 assert.deepEqual(pick('monsters',{q:'SLIME'}),[],'identified monster IDs are hidden from search');
 assert.deepEqual(pick('monsters',{q:'不定形 1F 種族：不定形 HP 1d6+3 4〜9 群れ 2〜3 物理ダメージ 1d4 使用率 0% 経験値 6'}),['monster-slime']);
 assert.deepEqual(pick('monsters',{q:'HP 1d6+3 4〜9 集団数 1d2+1 2〜3 攻撃力 1d4 1〜4'}),['monster-slime']);
 for (const q of ['1〜2','詠唱率','呪文抵抗','0/0','宝物グループ','初撃破階']) {
  assert.deepEqual(pick('monsters',{q}),[],q);
 }
 assert.deepEqual(pick('monsters',{q:'HP',status:'unknown'}),[]);
 assert.deepEqual(pick('monsters',{q:'2d10+5'}),[]);
 assert.deepEqual(pick('monsters',{q:'物理ダメージ',status:'seen'}),[]);
 assert.deepEqual(pick('monsters',{q:'麻痺のブレス'}),[]);
 g.run("s.library.monsters.dynamotuboro.identified=true");
 assert.deepEqual(pick('monsters',{q:'2d10+5'}),['monster-dynamotuboro']);
 assert.deepEqual(pick('monsters',{q:'物理ダメージ 2d10+5 麻痺のブレス'}),['monster-dynamotuboro']);
 assert.ok(pick('monsters',{race:d.race}).includes('monster-wolf'));
 assert.ok(pick('monsters',{race:d.race}).every(k=>['monster-wolf','monster-slime','monster-dynamotuboro'].includes(k)),'race filter ignores undiscovered monsters');
 assert.deepEqual(pick('monsters',{status:'seen'}),['monster-wolf']);
 assert.equal(pick('monsters',{status:'unknown'}).length,111);
 // Unknown entries filter only by their primary floor; identified ones by every floor they appear on.
 const later=g.run('multi.floors[1]'),id=g.run('multi.id');
 assert.equal(pick('monsters',{floor:later}).includes('monster-'+id),false);
 g.run('s.library.monsters[multi.id]={identified:true,count:0}');
 assert.equal(pick('monsters',{floor:later}).includes('monster-'+id),true);
 g.run("s.library.items={sword:true,healingPotion:true}");
 assert.deepEqual(pick('items',{q:'剣'}).includes('item-sword'),true);
 assert.equal(catalog(g,'libraryCatalog().items').filter(e=>e.status==='unknown').every(e=>e.key===null&&e.name==='？？？'&&!e.classes.length&&!e.tags.length),true,'unknown items expose no id');
 assert.deepEqual(pick('items',{cls:0,kind:'weapon'}),['item-sword']);
 assert.deepEqual(pick('items',{kind:'medicine',status:'known'}),['item-healingPotion']);
 console.log('PASS library: race sprites before identification; search and filters only see what each entry shows');
}

// Identified cards group the names alongside stats, with abilities on the next row.
{
 const g=game();
 g.run(`s.library.monsters = {
  slime:{identified:true},wolf:{seen:true},evileye:{identified:true},kashadokuro:{identified:true},
  watcher:{identified:true},blob:{identified:true},rafflesia:{seen:true},reaper:{identified:true},labyrinthlord:{identified:true},
  poisonslime:{identified:true},poisongiant:{identified:true},highmage:{identified:true},minogate:{identified:true},
  wight:{identified:true},daidaraboti:{identified:true},fleshgolem:{identified:true},scout:{identified:true},rat:{identified:true},
  crawler:{identified:true},ettin:{identified:true},hellhound:{identified:true},minotaur:{identified:true}
 };
 var guardian=ENEMIES.find(d=>d.boss&&d.id!=='labyrinthlord');
 s.library.monsters[guardian.id]={identified:true};
 $('#libraryopen').onclick();
 function monsterCard(id){
  return $('#librarybody').children.find(card=>card.attributes['data-library-entry']==='monster-'+id);
 }`);
 const title=id=>catalog(g,`monsterCard('${id}').children.find(e=>e.className==='library-title').children`);
 const [row]=title('slime');
 assert.equal(title('slime').length,1);
 assert.equal(row.className,'library-monster-heading');
 const [nameBlock,summary]=row.children;
 assert.equal(row.children.length,2);
 assert.equal(nameBlock.className,'library-monster-name');
 const [heading,subtext]=nameBlock.children;
 assert.equal(nameBlock.children.length,2);
 assert.equal(heading.tagName,'H4');
 assert.equal(heading.textContent,'スライム');
 assert.equal(heading.children.length,0);
 assert.equal(subtext.className,'library-subtext');
 assert.equal(subtext.textContent,g.run("enemyDefinition('slime').unknown"));
 assert.equal(summary.className,'library-monster-stats');
 assert.deepEqual(summary.children.map(e=>e.className),Array(3).fill('library-monster-stat'));
 assert.deepEqual(summary.children.map(({children:[label,value]})=>[
  label.textContent,value.textContent,...value.children.filter(e=>e.tagName).map(e=>[e.tagName,e.textContent])
 ]),[
  ['HP','1d6+3'],['集団数','1d2+1'],['攻撃力','1d4']
 ]);
 assert.deepEqual(title('wolf').map(e=>[e.tagName,e.textContent]),[['H4',g.run("enemyDefinition('wolf').unknown")]]);
 assert.deepEqual(title('goblin').map(e=>e.tagName),['H4']);
 const monsterHeading=children=>children[0].children[0].children[0];
 assert.equal(monsterHeading(title(g.run('guardian.id'))).textContent,g.run('guardian.name'));
 assert.equal(monsterHeading(title('labyrinthlord')).textContent,g.run("enemyDefinition('labyrinthlord').name"));
 for(const [id,name] of [
  ['highmage','ハイメイジ'],['minogate','ミノタウロス'],['wight','ワイト'],['crawler','感電ムカデ'],
  ['ettin','ドウニモコウニモ'],['hellhound','ヘルハウンド'],['minotaur','真紅のミノタウロス']
 ]){
  assert.equal(monsterHeading(title(id)).textContent,name);
 }
 const tags=id=>{
  const [row,abilities]=title(id);
  assert.deepEqual(row.children.map(e=>e.className),['library-monster-name','library-monster-stats']);
  const [,subtext]=row.children[0].children;
  assert.equal(subtext.className,'library-subtext');
  assert.equal(abilities.className,'library-monster-abilities');
  return abilities.children.map(e=>[e.textContent,e.className]);
 };
 assert.deepEqual(tags('evileye'),[['麻痺','ailment-tag ailment-paralysis'],['石化','ailment-tag ailment-stone'],['後衛攻撃','ailment-tag ailment-rear']]);
 assert.deepEqual(tags('kashadokuro'),[['炎のブレス','ailment-tag ailment-fire'],['炎半減','ailment-tag ailment-resist']]);
 for(const [id,label,kind] of [
  ['wight','レベル吸収','drain'],['scout','アイテム奪取','steal'],['rat','仲間呼び','summon'],['scout','逃走','flee']
 ]){
  assert.ok(tags(id).some(([text,cls])=>text===label&&cls===`ailment-tag ailment-${kind}`));
 }
 assert.deepEqual(tags('watcher')[0],['氷のブレス','ailment-tag ailment-ice']);
 for(const id of ['watcher','blob','daidaraboti','fleshgolem']){
  assert.deepEqual(tags(id).filter(([label])=>label.startsWith('自動回復')),[['自動回復','ailment-tag ailment-regen']]);
 }
 assert.deepEqual(title('rafflesia').map(e=>[e.tagName,e.textContent]),[['H4','巨大な花']]);
 assert.ok(tags('reaper').some(([label,cls])=>label==='即死'&&cls==='ailment-tag ailment-dead'));
 assert.ok(tags('reaper').some(([label,cls])=>label==='毒無効'&&cls==='ailment-tag ailment-resist'));
 assert.ok(tags('poisonslime').some(([label,cls])=>label==='毒'&&cls==='ailment-tag ailment-poison'));
 assert.ok(tags('poisongiant').some(([label,cls])=>label==='毒のブレス'&&cls==='ailment-tag ailment-poison'));
 assert.deepEqual(catalog(g,"libraryMonsterAbilities({...enemyDefinition('slime'),resistance:'毒半減・炎無効、氷半減'})"),[
  {label:'毒半減',kind:'resist'},{label:'炎無効',kind:'resist'},{label:'氷半減',kind:'resist'}
 ]);
 assert.ok(g.run("$('#librarybody').children.filter(e=>e.attributes['data-status']==='known').every(e=>e.tabIndex===0&&e.attributes['aria-haspopup']==='dialog'&&typeof e.onclick==='function'&&!e.children.some(c=>c.tagName==='DL'))"));
 assert.deepEqual(catalog(g,"monsterCard('wolf').children.find(e=>e.tagName==='DL').children.map(e=>e.textContent)"),['種族',g.run("enemyDefinition('wolf').race"),'撃破数','0体']);
 assert.ok(g.run("['wolf','goblin'].every(id=>!monsterCard(id).onclick&&monsterCard(id).tabIndex===undefined)"));
 g.run("monsterCard('labyrinthlord').focus=()=>{};monsterCard('labyrinthlord').onclick()");
 const [detailHeading]=catalog(g,"$('#librarydetailbody').children[0].children[0].children[1].children");
 assert.equal(detailHeading.textContent,g.run("enemyDefinition('labyrinthlord').name")+' ★ 迷宮の主');
 console.log('PASS library: identified-only stat cells beside the names, abilities below, guardian mark removed');
}

// Detail navigation uses the filtered order and opens only identified entries.
{
 const g=game();
 g.run(`s.library.monsters={slime:{identified:true},wolf:{seen:true},rat:{identified:true},evileye:{identified:true}};
  globalThis.location={hash:'#tab=monsters&floor=1'};
  $('#libraryopen').onclick();
  var opener=$('#librarybody').children.find(e=>e.attributes['data-library-entry']==='monster-slime');
  opener.focus=()=>{document.activeElement=opener};
  opener.onclick();
  var detail=$('#librarydetaildialog'),prev=$('#librarydetailprev'),next=$('#librarydetailnext');
  function detailCard(){return $('#librarydetailbody').children[0]}
  function detailHeader(){return detailCard().children[0]}
  function detailFields({children:[heading,body]}){
   return [heading.textContent,body.children.map(({children:[label,value]})=>[label.textContent,value.textContent,...value.children.filter(e=>e.tagName).map(e=>[e.tagName,e.textContent])])];
  }
  detail.getBoundingClientRect=()=>({left:10,right:100,top:10,bottom:100});
 `);
 assert.equal(g.run('detail.open && document.activeElement===opener && prev.disabled && !next.disabled'),true);
 assert.equal(g.run('detailHeader().tagName'),'HEADER');
 assert.equal(g.run('detailHeader().children[0].children[0].src'),'assets/monsters/slime.png');
 const detailTitle=()=>catalog(g,'detailHeader().children[1].children.map(e=>[e.tagName,e.textContent,e.id])');
 assert.deepEqual(detailTitle(),[
  ['H2','スライム','librarydetailtitle'],['SMALL','不定形',null],['SMALL','1F',null],['SMALL','種族：不定形',null]
 ]);
 assert.equal(g.run("$('#librarydetailposition').textContent"),'1 / 2');
 assert.deepEqual(catalog(g,'detailFields(detailHeader().children[2])'),
  ['識別と出現',[['群れ','1d2+1',['SMALL','2〜3']],['Lv','1'],['撃破数','0体']]]);
 const detailSections=()=>catalog(g,'detailCard().children.slice(1).map(detailFields)');
 assert.deepEqual(detailSections(),[
  ['戦闘能力',[['HP','1d6+3',['SMALL','4〜9']],['物理ダメージ','1d4',['SMALL','1〜4']],['AC','9'],['攻撃回数','1回'],['命中補正','1']]],
  ['呪文',[['使用率','0%'],['魔法使いLv','0'],['僧侶Lv','0'],['魔法使い抵抗','0%'],['僧侶抵抗','0%']]],
  ['随伴',[['随伴率','40%'],['随伴モンスター',g.run("enemyDefinition('ameba').unknown")]]],
  ['戦闘報酬',[['経験値','6'],['金貨','1d4',['SMALL','1〜4']]]]
 ]);
 g.run('prev.onclick();next.onclick();next.onclick()');
 assert.equal(g.run('detailHeader().children[0].children[0].src'),'assets/monsters/rat.png');
 assert.equal(g.run("$('#librarydetailposition').textContent"),'2 / 2');
 assert.deepEqual(detailTitle(),[
  ['H2','ミソカネズミ','librarydetailtitle'],['SMALL',g.run("enemyDefinition('rat').unknown"),null],
  ['SMALL','1F',null],['SMALL','種族：獣',null],['DIV',null,null]
 ]);
 assert.deepEqual(catalog(g,'detailHeader().children[1].children[4].children.map(e=>[e.className,e.textContent])'),[['ailment-tag ailment-summon','仲間呼び']]);
 assert.deepEqual(detailSections().map(([heading])=>heading),['戦闘能力','呪文','随伴','戦闘報酬']);
 assert.deepEqual(detailSections()[2][1],[['随伴率','40%'],['随伴モンスター',g.run("enemyDefinition('wolf').unknown")]]);
 assert.equal(g.run('!prev.disabled && next.disabled'),true);
 g.run('prev.onclick()');
 assert.equal(g.run('detailHeader().children[0].children[0].src'),'assets/monsters/slime.png');
 g.run(`var inside={target:detail,clientX:50,clientY:50},outside={target:detail,clientX:5,clientY:5};
  detail.onpointerdown(inside);detail.onclick(inside);
  detail.onpointerdown(inside);detail.onclick(outside);
 `);
 assert.equal(g.run('detail.open'),true);
 g.run('detail.onpointerdown(outside);detail.onclick(outside)');
 assert.equal(g.run('detail.open'),false);
 g.run("$('#libraryback').onclick();s.library.monsters.wolf.identified=true;$('#libraryopen').onclick();opener=$('#librarybody').children.find(e=>e.attributes['data-library-entry']==='monster-rat');opener.focus=()=>{};opener.onclick()");
 assert.deepEqual(detailSections()[2][1],[['随伴率','40%'],['随伴モンスター','ハイウルフ']]);
 console.log('PASS library: complete monster detail, filtered previous/next, boundaries and backdrop dismissal');
}

{
 const g=game();
 g.run("s.library.monsters={rat:{identified:true},daidaraboti:{identified:true,count:2},wolf:{seen:true}}");
 const find=(q)=>catalog(g,`librarySelect(libraryCatalog().monsters,{q:${JSON.stringify(q)}}).map(e=>e.key)`);
 assert.deepEqual(find('daidaraboti'),[]);
 assert.deepEqual(find('巨大な影 9F・10F 種族：人型 後衛攻撃 識別と出現 群れ Lv 撃破数 2体 -3 15〜150 5〜45 90〜160 30% 随伴率 0%'),['monster-daidaraboti']);
 const giant=catalog(g,"libraryCatalog().monsters.find(e=>e.key==='monster-daidaraboti').detail");
 assert.deepEqual(giant.summary.fields,[['群れ','1'],['Lv','10'],['撃破数','2体']]);
 assert.deepEqual(giant.sections.find(s=>s.heading==='随伴').fields,[['随伴率','0%']]);
 assert.deepEqual(catalog(g,"libraryDiceField('金貨',[2,1,3])"),['金貨','2d1+3','5']);
 assert.deepEqual(catalog(g,'libraryMonsterStats({hp:[2,1,3],groupSize:[1,1],attack:[1,1]})'),[
  ['HP','2d1+3'],['集団数','1'],['攻撃力','1d1']
 ]);
 assert.deepEqual(find('ミソカネズミ 随伴モンスター '+g.run("enemyDefinition('wolf').unknown")),['monster-rat']);
 assert.deepEqual(find('ハイウルフ'),[]);
 assert.deepEqual(find('wolf'),[]);
 g.run('s.library.monsters.wolf.identified=true');
 assert.deepEqual(find('ミソカネズミ 随伴モンスター ハイウルフ'),['monster-rat']);
 assert.deepEqual(find('ミソカネズミ '+g.run("enemyDefinition('wolf').unknown")),[]);
 assert.deepEqual(find('wolf'),[]);
 console.log('PASS library: detail search, dice bounds, and partner names follow identification');
}

g=party();g.run('enterDungeon()');g.drain();
g.run(`var summoner=ENEMIES.find(d=>d.summon>0);
 s.enemy={units:[{...makeEnemy(summoner.id,0),row:7}]};
 Math.random=()=>summoner.flee+.00001;monsterAction(s.enemy.units[0],['guard']);
 s.enemy.units.forEach(e=>{e.hp=0;killReward(e)});var completed=s.enemy;finishMonsterBattle();`);
assert.equal(g.run('completed.units.length'),2);
assert.equal(g.run('s.library.monsters[summoner.id].count'),2);
g.run('recordLibraryVictory(completed)');
assert.equal(g.run('s.library.monsters[summoner.id].count'),2,'same battle cannot be recorded twice');
const victoryReload=reload(g);
assert.equal(victoryReload.run('Object.values(s.library.monsters)[0].count'),2,'reload during victory logs keeps final records');
console.log('PASS library: summoned units counted individually, idempotence and reload during victory logs');

// 040: spells no registered adventurer has learned stay hidden, like other categories.
{
 const g=game(null,()=>.5);
 g.run("for(const job of [1,2]){const r=generateRecruit('術者'+job,job);registerRecruit(r);changeRecruitParty(r.members.id,true);}");
 g.run("var learned=new Set(trainingRoster().flatMap(r=>r.members.known));var spells=libraryCatalog().spells;var order=[1,2].flatMap(j=>MAGIC.filter(x=>x.job===j).sort((a,b)=>a.level-b.level));");
 assert.equal(g.run('spells.length'),g.run('MAGIC.length'));
 assert.equal(g.run("spells.every((e,i)=>e.key==='spell-'+order[i].id&&e.job===order[i].job)"),true,'magic-user spells first, then priest, each by level');
 assert.ok(g.run('learned.size')>0&&g.run('learned.size')<g.run('MAGIC.length'));
 assert.equal(g.run("spells.every((e,i)=>learned.has(order[i].id)?(e.name===order[i].name&&e.facts.length===3):(e.name==='？？？'&&!e.facts.length))"),true);
 g.run("s.members[0].known.push(MAGIC.find(x=>x.job===1&&!learned.has(x.id)).id);spells=libraryCatalog().spells;");
 assert.equal(g.run("spells.filter(e=>e.status==='known').length"),g.run('MAGIC.filter(x=>s.library.spells[x.id]).length'));
 assert.equal(g.run("JSON.stringify(librarySelect(spells,{job:2}).map(e=>e.job))"),JSON.stringify(Array(g.run('MAGIC.filter(x=>x.job===2).length')).fill(2)));
 console.log('PASS library: spells grouped by job and level, discovery preserved, job filter');
}

// 040b: the spell record is permanent and stored in the save like other discoveries.
{
 const g=game(null,()=>.5);
 g.run("var mage=generateRecruit('術者',1);registerRecruit(mage);changeRecruitParty(mage.members.id,true);var only=mage.members.known.slice();");
 assert.ok(g.run('only.length')>0);
 assert.equal(g.run('only.every(id=>s.library.spells[id]===true)'),true,'creation records spells');
 g.run("var extra=MAGIC.find(x=>x.job===1&&x.level===3);Math.random=()=>0;learnMagic(0,3);");
 assert.equal(g.run('s.members[0].known.includes(extra.id)&&s.library.spells[extra.id]'),true,'level-up learning records spells');
 let r=reload(g);
 assert.equal(r.run('JSON.parse(localStorage.getItem("ash-v1")).library.spells.dilto'),true,'saved in ash-v1 library');
 const ids=r.run("JSON.stringify(s.members[0].known)");
 r.run("trainingRoster().map(x=>x.members.id).forEach(deleteRecruit);");
 assert.equal(r.run('trainingRoster().length'),0);
 r=reload(r);
 r.run(`var ids=${ids};var entries=libraryCatalog().spells.filter(e=>e.job===1);`);
 assert.equal(r.run("entries.every((e,i)=>{const spell=MAGIC.filter(x=>x.job===1).sort((a,b)=>a.level-b.level)[i];return ids.includes(spell.id)?(e.name===spell.name&&e.facts.length===3):(e.name==='？？？'&&!e.facts.length)})"),true,'learned spells stay after deleting the only learner');
 // Legacy save without spells: seed from party + reserve.
 const h=game(null,()=>.5);
 h.run("var a=generateRecruit('僧侶',2);registerRecruit(a);changeRecruitParty(a.members.id,true);var b=generateRecruit('術者',1);registerRecruit(b);b=trainingRoster()[1];b.members.known.push(MAGIC.find(x=>x.job===1&&x.level===5).id);");
 assert.equal(h.run('trainingRoster().length'),2);assert.equal(h.run('s.members.length'),1);
 const old=h.run("JSON.stringify((()=>{const o=structuredClone(rosterSaveState());delete o.library.spells;return o})())");
 const m=game(old);
 const want=h.run("JSON.stringify([...new Set(trainingRoster().flatMap(r=>r.members.known))].sort())");
 assert.equal(m.run("JSON.stringify(Object.keys(s.library.spells).sort())"),want,'old save migrates from party + reserve');
 console.log('PASS library: permanent spell record (creation, level up, deletion, reload, legacy migration)');
}

// 075: spell rows omit job; equipment and medicine retain job restrictions.
{
 const g=game();
 g.run('s.library.spells=Object.fromEntries(MAGIC.map(x=>[x.id,true]))');
 assert.equal(g.run("libraryCatalog().spells.every(e=>JSON.stringify(e.facts.map(([k])=>k))===JSON.stringify(['消費MP','使用場所','効果']))"),true);
 assert.equal(g.run("libraryItemDetails(weapon('sword'))[0][0]"),'職業');
 assert.equal(g.run("libraryItemDetails(weapon('healingPotion'))[0][0]"),'職業');
}

// Details stay inline and every entry is built with text nodes.
const fs = require('node:fs');
const html = fs.readFileSync('dist/index.html','utf8');
assert.match(html,/<section id="library"/);
const detailMarkup=html.match(/<dialog id="librarydetaildialog"[^>]*>([\s\S]*?)<\/dialog>/)?.[1];
assert.ok(detailMarkup,'monster detail uses the dedicated dialog in index.html');
assert.deepEqual([...detailMarkup.matchAll(/<button[^>]*>(.*?)<\/button>/g)].map(match=>match[1]),['&lt;','&gt;']);
const detailFooter=detailMarkup.match(/<footer id="librarydetailfooter">([\s\S]*?)<\/footer>/)?.[1];
assert.ok(detailFooter,'monster detail has a separate footer');
assert.deepEqual([...detailFooter.matchAll(/id="([^"]+)"/g)].map(match=>match[1]),['librarydetailprev','librarydetailposition','librarydetailnext']);
assert.doesNotMatch(fs.readFileSync('dist/library.js','utf8'),/innerHTML|insertAdjacentHTML|outerHTML/);
console.log('PASS library: the monster detail dialog has only the two navigation buttons and uses text nodes');

// 080: stable level grouping and item kinds.
{
 const g=game();
 for(const job of [1,2]){
  g.run(`var spells=MAGIC.filter(x=>x.job===${job}).sort((a,b)=>a.level-b.level);var es=libraryCatalog().spells.filter(e=>e.job===${job});`);
  assert.equal(g.run("JSON.stringify([...new Set(es.map(e=>e.groupLabel))])"),g.run(`JSON.stringify([...new Set(spells.map(x=>'${job===1?'魔法使い':'僧侶'} Lv.'+x.level))])`));
  assert.equal(g.run("JSON.stringify(es.map(e=>e.key))"),g.run("JSON.stringify(spells.map(x=>'spell-'+x.id))"));
 }
 for(const kind of ['weapon','head','body','feet','medicine']){
  g.run(`s.library.items={};var es=libraryCatalog().items.filter(e=>e.kind==='${kind}');`);
  assert.equal(g.run("es.every(e=>e.name==='？？？'&&!e.tags.length&&e.key===null)"),true);
  g.run(`s.library.items=Object.fromEntries([...WEAPONS,...MEDICINES].map(w=>[w.id,true]));es=libraryCatalog().items.filter(e=>e.kind==='${kind}');`);
  if(kind==='weapon')assert.equal(g.run("es.every(e=>{const w=weapon(e.key.slice(5));return e.tags[0].label===(w.range==='ranged'?'遠距離':'近距離')})"),true);
  assert.equal(g.run("es.length"),g.run(`[...WEAPONS,...MEDICINES].filter(w=>(w.kind==='medicine'?'medicine':w.part||'weapon')==='${kind}').length`));
  assert.equal(g.run(`es.every(e=>e.tags.length===${kind==='weapon'?1:0})`),true);
 }
 assert.equal(g.run("JSON.stringify([...new Set(libraryCatalog().items.map(e=>e.groupLabel))])"),'["武器","頭","胴体","足","薬"]');
}
console.log('PASS library: level groups/order, five item kinds in order, discovery concealment and range tags');

// 080 change 4: each monster appears exactly once, grouped on its primary floor; reading does not change records.
{
 const g=game();
 assert.equal(g.run('JSON.stringify(libraryMonsterFloors())'),'[1,2,3,4,5,6,7,8,9,10]');
 g.run('var before=JSON.stringify(s.library);var all=libraryCatalog().monsters.map(e=>e.key)');
 assert.equal(g.run('all.length===ENEMIES.length&&new Set(all).size===ENEMIES.length'),true);
 for(let floor=1;floor<=10;floor++)assert.equal(g.run(`JSON.stringify(libraryCatalog().monsters.filter(e=>e.group===${floor}).map(e=>e.key))`),g.run(`JSON.stringify(ENEMIES.filter(d=>d.floors[0]===${floor}).map(d=>'monster-'+d.id))`));
 assert.equal(g.run('JSON.stringify(s.library)'),g.run('before'));
}
console.log('PASS library: complete unique catalog grouped by primary floor, records unchanged by reading');

// 085: medicine entries remain in the catalog whether or not they were acquired.
{
 const g=game();
 for(const acquired of [false,true]){
  g.run(`s.library.items=${acquired?"Object.fromEntries(MEDICINES.map(w=>[w.id,true]))":"{}"};var meds=libraryCatalog().items.filter(e=>e.kind==='medicine')`);
  assert.equal(g.run('meds.length'),g.run('MEDICINES.length'));
  assert.equal(g.run("meds.every(e=>e.name==='？？？')"),!acquired);
 }
}
console.log('PASS library: medicine entries for empty and complete collections');
