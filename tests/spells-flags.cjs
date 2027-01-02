const assert=require('node:assert/strict');
const {game}=require('../scripts/sim/harness.cjs');
const {createParty,seededRandom}=require('../scripts/sim/combat.cjs');
function setup(){const g=game(null,seededRandom(83));createParty(g,[1,2]);g.run(`
s.area='dungeon';s.size=5;s.pos=12;s.cells=Array.from({length:25},()=>({trap:false,flag:false,open:false,type:''}));s.cells[12].open=true;
s.members.forEach((m,i)=>{m.level=15;m.known=MAGIC.filter(x=>x.job===jobOf(i)).map(x=>x.id);s.mp[i]=100});
s.enemy={units:[0,1,2].map(n=>({...makeEnemy('goblin',800+n),row:n===2?91:44,hp:999})),flagEffect:{},initiative:'party'};
resistsEnemySpell=()=>false;Math.random=()=>.5;
checkElevatorUnlock=()=>{s.unlockChecks=(s.unlockChecks||0)+1};
`);g.drain();return g}
const read=(g,e)=>JSON.parse(g.run(`JSON.stringify(${e})`));
for(const id of ['flagkill','flagkill2','flagdebuff','flagdebuff2'])for(const count of [0,1,3]){
 const g=setup();g.run(`for(const j of [6,7,8].slice(0,${count}))Object.assign(s.cells[j],{trap:true,flag:'power'});s.cells[0].trap=true;s.cells[0].flag=true;s.cells[10].flag=true;castMagic(0,'${id}',800)`);
 const n=id.endsWith('2')?count:Math.min(count,1);
 assert.equal(g.run('s.cells.filter(c=>c.disarmed).length'),n,id);
 assert.equal(g.run('s.unlockChecks||0'),n?1:0);
 assert(g.run('s.cells.filter(c=>c.disarmed).every(c=>!c.trap&&!c.flag&&c.open)'));
 assert.equal(g.run('s.cells[0].trap&&s.cells[0].flag'),true,'distant flag preserved');
 assert.equal(g.run('s.cells[10].flag'),true,'distant false flag preserved');
 if(n===1)assert.equal(g.run('s.cells[6].disarmed'),true,'lowest index first');
 assert.equal(g.run('s.mp[0]'),100-g.run(`magic('${id}').mp`));
 if(id.startsWith('flagkill')){assert(g.run('s.enemy.units[0].hp')<999);assert.equal(g.run('s.enemy.units[1].hp<999'),id.endsWith('2'));}
 else assert.deepEqual(read(g,'s.enemy.units.map(e=>e.acPenalty||0)'),[id==='flagdebuff'?1:count,id==='flagdebuff'?1:count,0]);
 assert.equal(g.run('s.enemy.units[2].hp'),999,'other stable row untouched');
 if(id==='flagdebuff2'&&!count)assert(g.run('logQueue.some(e=>e.text.includes("効果がなかった"))'));
}
for(const id of ['flagkill','flagkill2','flagdebuff','flagdebuff2']){
 const g=setup();g.run(`s.cells[6].trap=true;s.cells[6].flag=true;resistsEnemySpell=()=>true;castMagic(0,'${id}',800)`);
 assert.equal(g.run('s.cells[6].trap'),true,'all resist: flag retained');assert.equal(g.run('s.unlockChecks||0'),0);
 assert.deepEqual(read(g,'s.enemy.units.map(e=>[e.hp,e.acPenalty||0])'),[[999,0],[999,0],[999,0]]);
}
{
 const g=setup();g.run("for(const j of [6,7,8])Object.assign(s.cells[j],{trap:true,flag:true});resistsEnemySpell=e=>e.uid===800;castMagic(0,'flagdebuff2',800)");
 assert.deepEqual(read(g,'s.enemy.units.map(e=>e.acPenalty||0)'),[0,3,0]);assert.equal(g.run('s.unlockChecks'),1);
}
{
 // 重ねがけ: AC補正は既存の減退系呪文と同じ最大値方式で、合算しない
 const g=setup();g.run("s.enemy.units.forEach(e=>e.acPenalty=2);s.cells[6].trap=true;s.cells[6].flag=true;castMagic(0,'flagdebuff2',800)");
 assert.deepEqual(read(g,'s.enemy.units.map(e=>e.acPenalty||0)'),[2,2,2]);
 const h=setup();h.run("s.enemy.units.forEach(e=>e.acPenalty=2);for(const j of [6,7,8])Object.assign(s.cells[j],{trap:true,flag:true});castMagic(0,'flagdebuff2',800)");
 assert.deepEqual(read(h,'s.enemy.units.map(e=>e.acPenalty||0)'),[3,3,2]);
}
// 184: 周囲8マスに誤った旗があると旗呪文6種は成立せず、MPだけを消費する
const FIZZLE='誤った旗があるため、呪文は成立しなかった。';
const spellState=g=>read(g,'{cells:s.cells,hp:s.hp,enemies:s.enemy&&s.enemy.units,unlocks:s.unlockChecks||0}');
for(const [id,caster,target] of [['flagkill',0,800],['flagkill2',0,800],['flagdebuff',0,800],['flagdebuff2',0,800],['flaghp',1,0],['flaghp2',1,0]]){
 const heal=id.startsWith('flaghp'),cost=setup().run(`magic('${id}').mp`);
 const cast=g=>g.run(`castMagic(${caster},'${id}',${target})`),logs=g=>read(g,'logQueue.map(e=>e.text)');
 for(const field of heal?[false,true]:[false])for(const traps of [[],[6,7]]){
  const g=setup(),label=`${id} field=${field} traps=${traps.length}`;
  g.run(`${field?'s.enemy=null;':''}s.hp[0]=1;for(const j of ${JSON.stringify(traps)})Object.assign(s.cells[j],{trap:true,flag:'power'});s.cells[18].flag='guard';
  resistsEnemySpell=()=>{throw Error('resistance must not be rolled')}`);
  const before=spellState(g);
  assert.equal(cast(g),true,label);assert.deepEqual(spellState(g),before,label);
  assert.equal(g.run(`s.mp[${caster}]`),100-cost,label);
  const name=g.run(`NAMES[${caster}]`),spell=g.run(`magic('${id}').name`);
  assert.deepEqual(logs(g),[`${name}は${spell}を唱えた。`,FIZZLE],label);
 }
 {
  // 周囲の外（2マス先）の誤った旗は関係しない
  const g=setup();g.run("s.hp[0]=1;Object.assign(s.cells[6],{trap:true,flag:true});for(const j of [2,10,14,22,24])s.cells[j].flag=true");
  assert.equal(cast(g),true,id);assert(!logs(g).includes(FIZZLE),id);
  assert.equal(g.run('s.cells[6].disarmed'),true,id);assert.equal(g.run(`s.mp[${caster}]`),100-cost,id);
  if(heal)assert(g.run('s.hp[0]')>1,id);
  else if(id.startsWith('flagkill'))assert(g.run('s.enemy.units[0].hp')<999,id);
  else assert.equal(g.run('s.enemy.units[0].acPenalty'),1,id);
 }
 {
  // 血の代償: 不成立でもMPとHPを通常どおり消費する
  const g=setup();g.run(`s.inventory[${caster}]=['bloodsac'];s.equipped[${caster}]=0;s.hp[0]=s.hp[1]=10;s.cells[18].flag=true`);
  const before=spellState(g);before.hp[caster]-=Math.ceil(cost/2);
  assert.equal(cast(g),true,id);assert.deepEqual(spellState(g),before,id);
  assert.equal(g.run(`s.mp[${caster}]`),100-Math.ceil(cost/2),id);assert(logs(g).includes(FIZZLE),id);
 }
 {
  // 反呪文の結界の判定が先で、MPを消費しない
  const g=setup();g.run('s.cells[18].flag=true;isAntimagicZone=()=>true');
  const before=spellState(g);
  assert.equal(cast(g),false,id);assert.deepEqual(spellState(g),before,id);
  assert.equal(g.run(`s.mp[${caster}]`),100,id);assert(!logs(g).includes(FIZZLE),id);
 }
}
{
 // 183: 一掃は呪文一覧になく、習得済みとして残っていても唱えられない
 const g=setup();assert.equal(g.run("MAGIC.some(x=>x.id==='sweep'||x.name==='一掃')"),false);
 g.run("s.enemy=null;for(const j of [0,6,24])Object.assign(s.cells[j],{trap:true,flag:true});s.members[1].known.push('sweep')");
 const cells=read(g,'s.cells');
 assert.equal(g.run("castMagic(1,'sweep',null)"),false);assert.deepEqual(read(g,'s.cells'),cells);assert.equal(g.run('s.mp[1]'),100);
}
{
 // 183: 既存セーブの読み込みで、パーティー・控え・遺体・図書館の記録から一掃だけを取り除く
 const g=game(null,seededRandom(183));createParty(g,[1,2]);g.drain();
 g.run(`for(const name of ['控え','遺体'])registerRecruit(generateRecruit(name,2));
 s.corpses=[{id:'corpse',floor:1,cell:2,gold:0,records:[s.reserve.pop()]}];
 Object.assign(s.members[0],{classChanged:true,careerHistory:[{from:2,to:1,fromLevel:10}],known:['sweep','halito']});
 for(const m of [s.members[1],s.reserve[0].members,s.corpses[0].records[0].members])m.known=['dios','sweep','kalki'];
 recordLibrarySpells();s.library.spells.sweep=true`);
 const known='[...s.members,...s.reserve.map(r=>r.members),...s.corpses[0].records.map(r=>r.members)].map(m=>m.known)';
 const expected=[['halito'],['dios','kalki'],['dios','kalki'],['dios','kalki']];
 const records=read(g,'Object.keys(s.library.spells).filter(id=>id!=="sweep").sort()');
 let saved=g.run('JSON.stringify(rosterSaveState())');assert(saved.includes('"sweep"'));
 for(let n=0;n<2;n++){
  const h=game(saved,seededRandom(184));h.drain();
  assert.deepEqual(read(h,known),expected);assert.deepEqual(read(h,'Object.keys(s.library.spells).sort()'),records);
  h.run('var spells=libraryCatalog().spells');assert.equal(h.run('spells.length'),44);
  assert.equal(h.run("spells.some(e=>e.key==='spell-sweep'||e.name==='一掃')"),false);
  assert.equal(h.run("spells.filter(e=>e.status==='known').length"),records.length);
  h.run('save()');saved=h.run("localStorage.getItem('ash-v1')");
  assert(!saved.includes('"sweep"'));assert.equal(JSON.parse(saved).rosterVersion,1);
 }
}
// 183 Amendment 1: 控え・遺体の known が文字列の破損セーブでも起動でき、正常な冒険者からは一掃を取り除く
for(const broken of ['reserve','corpse'])for(const level of [1,9]){
 const g=game(null,seededRandom(185));createParty(g,[1,2]);g.drain();
 g.run(`for(const name of ['控え','遺体'])registerRecruit(generateRecruit(name,1));
 s.corpses=[{id:'corpse',floor:1,cell:2,gold:0,records:[s.reserve.pop()]}];
 var reserveMember=s.reserve[0].members,corpseMember=s.corpses[0].records[0].members;
 s.members[1].known=['dios','sweep','kalki'];reserveMember.known=['halito','sweep'];corpseMember.known=['halito','sweep'];
 Object.assign(${broken}Member,{level:${level},known:'sweep'})`);
 const h=game(g.run('JSON.stringify(rosterSaveState())'),seededRandom(186));h.drain();
 const label=`${broken} Lv${level}`,known={reserve:read(h,'s.reserve[0].members.known'),corpse:read(h,'s.corpses[0].records[0].members.known')};
 assert.equal(h.run('s.members.length'),2,label);assert.deepEqual(read(h,'s.members[1].known'),['dios','kalki'],label);
 assert.equal(known[broken],'sweep',label);assert.deepEqual(known[broken==='reserve'?'corpse':'reserve'],['halito'],label);
}
{
 const g=setup();g.run("openMagic(0)");assert(!g.run("$('#magiclist').innerHTML.includes('data-spell=\"tempt\"')"));
 assert.equal(g.run("castMagic(0,'tempt',null)"),false);g.drain();
 g.run("s.enemy=null;encounterRate=()=>{throw Error('rate must not be used')};commitMagicChoice(0,magic('tempt'),null)");
 assert(g.run('!!s.enemy.units.length'));assert.equal(g.run('s.enemy.chestBattle'),false);assert.equal(g.run('s.mp[0]'),99);assert.equal(g.run('s.dumapicUses||0'),0);
}
console.log('PASS spells flags, wrong-flag failure, sweep removal (list, cast, old saves, library) and tempt');

{
 // 重ねがけ: AC補正は既存の減退系呪文と同じ最大値方式で、合算しない
 const g=setup();g.run("s.enemy.units.forEach(e=>e.acPenalty=2);s.cells[6].trap=true;s.cells[6].flag=true;castMagic(0,'flagdebuff2',800)");
 assert.deepEqual(read(g,'s.enemy.units.map(e=>e.acPenalty||0)'),[2,2,2]);
 const h=setup();h.run("s.enemy.units.forEach(e=>e.acPenalty=2);for(const j of [6,7,8])Object.assign(s.cells[j],{trap:true,flag:true});castMagic(0,'flagdebuff2',800)");
 assert.deepEqual(read(h,'s.enemy.units.map(e=>e.acPenalty||0)'),[3,3,2]);
}
{
 const g=setup();g.run("s.enemy=null;s.members[0].level=6;s.members[0].known=['mamahalito'];s.members[1].level=6;s.members[1].known=['lomilwa'];ensureMagic()");
 assert(g.run("s.members[0].known.includes('mamahalito')&&s.members[1].known.includes('lomilwa')"),'previously learned spells retained');
 assert.equal(g.run("magic('mamahalito').level"),8);assert.equal(g.run("magic('lomilwa').level"),7);
}
