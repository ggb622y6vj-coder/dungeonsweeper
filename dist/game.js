const $=s=>document.querySelector(s);let s,mode='move',logQueue=[],logTimer=null;let inventoryMember=0,displayVitals=null,displayCombat=undefined,encounterNotice='';const logBusy=()=>logTimer!==null||logQueue.length>0;const size=()=>s?.size||8;
const wrapsFloor=()=>s.floor===6;
function cellIndex(x,y){
 const n=size();
 if(wrapsFloor())return ((y+n)%n)*n+(x+n)%n;
 return x<0||x>=n||y<0||y>=n?-1:y*n+x;
}
function around(i){
 const n=size(),x=i%n,y=i/n|0,neighbors=[];
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
  if(!dx&&!dy)continue;
  const j=cellIndex(x+dx,y+dy);
  if(j>=0)neighbors.push(j);
 }
 // Keep row-major order for escape fallback and random selection.
 return wrapsFloor()?neighbors.sort((a,b)=>a-b):neighbors;
}
function axisDistance(a,b){
 const d=Math.abs(a-b);
 return wrapsFloor()?Math.min(d,size()-d):d;
}
function chebyshevDistance(a,b){
 const n=size();
 return Math.max(axisDistance(a%n,b%n),axisDistance(a/n|0,b/n|0));
}
function adjacent(a,b){
 const n=size();
 return axisDistance(a%n,b%n)+axisDistance(a/n|0,b/n|0)===1;
}
function freshAilments(){return {poison:false,paralysis:0,sleep:0,silence:0,fear:0}}
function normalizeAilments(a){const fresh=freshAilments();if(a&&typeof a==='object')for(const key of Object.keys(fresh))if(a[key]===undefined)a[key]=fresh[key];return a&&typeof a==='object'?a:fresh}
function isWall(c){return c?.type==='wall'}
function explorable(c){return !c.trap&&!isWall(c)}
const floor6RoomDistance=i=>chebyshevDistance(i,cellIndex(6,6));
function floorLandmarks(indices,keep=-1){
 const pick=pool=>pool[Math.random()*pool.length|0];
 const keepStart=keep>=0&&keep===s.start;
 if(s.floor===6){
  const boss=pick([cellIndex(6,5),cellIndex(6,7),cellIndex(5,6),cellIndex(7,6)]);
  const start=keepStart?keep:pick(indices.filter(i=>i!==keep&&floor6RoomDistance(i)>2&&chebyshevDistance(i,boss)>2));
  return {start,boss};
 }
 const start=keepStart?keep:pick(indices.filter(i=>i!==keep));
 const boss=pick(indices.filter(i=>i!==keep&&chebyshevDistance(i,start)>2));
 return {start,boss};
}
function placeFloor6Room(safe){
 const openings=[cellIndex(6,4),cellIndex(6,8),cellIndex(4,6),cellIndex(8,6)];
 const door=openings[Math.random()*openings.length|0];
 for(let y=4;y<=8;y++)for(let x=4;x<=8;x++){
  const i=cellIndex(x,y);
  safe.add(i);
  // A reroll may leave the party in the old doorway.
  if(i!==door&&i!==s.pos&&(x===4||x===8||y===4||y===8))s.cells[i].type='wall';
 }
}
function fresh(floor=1,{settledPosition=true,initialLog='迷宮に到着。守護者のいる部屋を探そう。'}={}){let profile=s?{unknownEquipWarned:s.unknownEquipWarned,elevatorFloors:s.elevatorFloors||[],gold:s.gold,itemBox:s.itemBox,library:s.library,templeReport:s.templeReport,guardiansDefeated:s.guardiansDefeated||[],cleared:!!s.cleared,flagKind:s.flagKind,inventory:s.inventory,equipped:s.equipped,members:s.members,mp:s.mp,hp:s.hp,armor:s.armor,ailments:s.ailments,light:s.light,milwaSteps:s.milwaSteps||0,teppeki:!!s.teppeki,flagSight:!!s.flagSight,partyVersion:s.partyVersion,reserve:s.reserve,corpses:s.corpses,dumapicUses:s.dumapicUses,floodUses:s.floodUses,watchful:s.watchful}:null;clearTimeout(logTimer);logTimer=null;logQueue=[];displayVitals=null;displayCombat=undefined;encounterNotice='';
 s??={};
 s.floor=floor;
 s.size=Math.min(12,6+floor*2);
 const indices=Array.from({length:size()*size()},(_,i)=>i);
 const {start,boss}=floorLandmarks(indices);
 s={floor,size:size(),area:'dungeon',itemBox:[],corpses:[],cleared:false,clearNotice:false,pendingStairs:false,dir:1,start,boss,pos:start,pendingBoss:null,hp:[32,24,26],scan:5,commands:['fight','fight','fight'],gold:0,relic:false,guardianKilledThisRun:false,enemy:null,done:false,logs:[initialLog],cells:Array.from({length:size()*size()},()=>({trap:false,open:false,flag:false,type:''}))};
 const safe=placeFloorTraps(indices);
 s.cells[boss].type='boss';
 s.cells[start].type='stairs';
 s.cells[start].open=true;
 if(profile)Object.assign(s,profile);
 else{for(const key of PARTY_FIELDS)s[key]=[];s.reserve=[];s.partyVersion=1}
 ensureProfile();
 if(floor<MAX_FLOOR&&(s.guardiansDefeated||[]).includes(floor)){s.cells[boss].type='down';s.relic=true}
 placeCorpses(safe);
 placeElevator();
 if(floor===3){
  const spinCount=1+(Math.random()*4|0);
  const eligible=s.cells.filter(c=>c.trap===false&&!c.type);
  for(let n=0;n<spinCount;n++)eligible.splice(Math.random()*eligible.length|0,1)[0].spin=true;
 }
 if(floor===5){
  const outcomes=['blind','anti',null,null];
  s.floorZones=Array.from({length:4},()=>outcomes[Math.floor(Math.random()*4)]);
 }
 if(floor===5||floor===7||floor===9){
  const eligible=s.cells.filter((c,i)=>!c.trap&&c.type===''&&num(i)===0&&!s.corpses.some(x=>x.floor===s.floor&&x.cell===i));
  if(eligible.length)eligible[Math.floor(Math.random()*eligible.length)].fountain=true;
 }
 render({settledPosition})}
// Both fresh floors and reload protect the origin's neighbors; only 1F protects a route.
function floorTrapSafety(origin,boss,floor){
 let safe=new Set([origin,...around(origin),boss]),p=origin;
 if(floor===1)while(p!==boss){let choices=[];if(p%size()!==boss%size())choices.push(p+(p%size()<boss%size()?1:-1));if((p/size()|0)!==(boss/size()|0))choices.push(p+(p<boss?size():-size()));p=choices[Math.random()*choices.length|0];safe.add(p)}
 return safe;
}
function placeFloorTraps(indices){
 const safe=floorTrapSafety(s.pos,s.boss,s.floor);
 safe.add(s.start);
 if(s.floor===6)placeFloor6Room(safe);
 const pool=indices.filter(i=>!safe.has(i));
 const count=Math.min(trapCount(s.floor,size())-(s.cells[s.pos].trap?1:0),pool.length);
 for(let n=0;n<count;n++)s.cells[pool.splice(Math.random()*pool.length|0,1)[0]].trap=true;
 return safe;
}
function reloadFloor(){
 const pos=s.pos,current=s.cells[pos],indices=s.cells.map((_,i)=>i);
 Object.assign(s,floorLandmarks(indices,pos));
 s.cells=indices.map(i=>i===pos?current:{trap:false,open:false,flag:false,type:''});
 // Keep the current cell's exploration state when the guardian or descent moves.
 if(pos!==s.boss&&(current.type==='boss'||current.type==='down'))current.type=pos===s.start?'stairs':'';
 if(s.start!==pos)s.cells[s.start].type='stairs';
 s.cells[s.boss].type=s.floor<MAX_FLOOR&&(s.guardiansDefeated||[]).includes(s.floor)?'down':'boss';
 placeFloorTraps(indices);
 // Move bodies rather than traps, preserving the trap count and current cell.
 for(const corpse of s.corpses.filter(c=>c.floor===s.floor)){
  corpse.cell=nearestNormalCell(corpse.cell);
 }
 if(current.type!=='elevator')placeElevator();
 log('現在地を残して、この階を再抽選した。');
}
function nearestNormalCell(origin,allowTrap=false){
 const eligible=c=>c?.type===''&&!c.chest&&(allowTrap||!c.trap);
 if(eligible(s.cells[origin]))return origin;
 const normal=s.cells.flatMap((c,i)=>eligible(c)?[i]:[]);
 const distance=i=>Math.abs(i%size()-origin%size())+Math.abs((i/size()|0)-(origin/size()|0));
 return normal.reduce((best,i)=>distance(i)<distance(best)?i:best);
}
// Keep corpse locations across regenerated floors; protect the generated safe area (and the trap-free route on 1F).
function placeCorpses(safe){
 const corpses=s.corpses.filter(c=>c.floor===s.floor);
 for(const corpse of corpses){
  if(isWall(s.cells[corpse.cell]))corpse.cell=nearestNormalCell(corpse.cell);
  else if(corpse.cell===s.start||corpse.cell===s.boss)corpse.cell=nearestNormalCell(corpse.cell,true);
 }
 const occupied=new Set(corpses.map(c=>c.cell));let displaced=0;
 for(const i of occupied){if(s.cells[i].trap)displaced++;s.cells[i].trap=false}
 const pool=s.cells.flatMap((c,i)=>!c.trap&&c.type===''&&!safe.has(i)&&!occupied.has(i)?[i]:[]);
 for(let n=0;n<displaced&&pool.length;n++)s.cells[pool.splice(Math.random()*pool.length|0,1)[0]].trap=true;
}
function recoverCorpses(i){
 const corpses=s.corpses.filter(c=>c.floor===s.floor&&c.cell===i);
 if(!corpses.length)return;
 for(const corpse of corpses){s.reserve.push(...corpse.records);s.gold+=corpse.gold}
 s.corpses=s.corpses.filter(c=>!corpses.includes(c));
 log('遺体を回収した。');
}
function enemyDefinition(id){return ENEMIES.find(e=>e.id===id)||ENEMIES[0]}
const UNKNOWN_NAMES=Object.fromEntries(ENEMIES.map(e=>[e.id,e.unknown]));
function enemyDisplay(e){return e?.identified?enemyDefinition(e.id).name:(UNKNOWN_NAMES[e?.id]||'正体不明')}
function identifyEnemies(force=false){if(!s.enemy)return;let chance=Math.min(1,Math.max(0,...s.members.map((m,i)=>activeMember(i)?(m.intelligence||0)*.03:0)));for(const g of enemyGroups(s.enemy)){if(!g.units.some(e=>e.hp>0)||g.units.some(e=>e.identified))continue;if(force||Math.random()<chance){for(const e of g.units)e.identified=true}}}
function makeEnemy(id,index){const hp=dice(...enemyDefinition(id).hp).value;return {id,uid:index,hp,maxHP:hp,rewarded:false}}
function visibleCombat(){return displayCombat===undefined?s.enemy:displayCombat}
function rowKey(e){return e.row??e.id}
function enemyGroups(combat=s.enemy){return [...new Set(combat.units.filter(e=>!e.rewarded).map(rowKey))].map((key,index)=>{let units=combat.units.filter(e=>rowKey(e)===key);return {key,index,id:units[0].id,units}})}
function enemyReady(e){return !e.rewarded&&e.hp>0&&!e.sleep&&!e.paralysis&&!e.stone&&!e.fear}
function groupAdvanceStrength(group){
 let total=0;
 for(const e of group.units){
  if(!enemyReady(e))continue;
  const d=enemyDefinition(e.id);
  total+=e.hp-3*(d.mageSpellLevel+d.priestSpellLevel);
 }
 return Math.max(0,total);
}
function advanceChance(rear,front){
 if(front===0)return rear>0 ? 0.95 : 0.51;
 return Math.min(0.95,0.31+0.20*(rear/front));
}
function advanceEnemyGroups(){
 const groups=enemyGroups();
 if(groups.length<2)return;
 for(const group of groups)group.strength=groupAdvanceStrength(group);
 for(let i=groups.length-1;i>0;i--){
  const rear=groups[i],front=groups[i-1];
  if(Math.random()>=advanceChance(rear.strength,front.strength))continue;
  // A summon can be at the tail, and a rewarded unit does not set its row's display position.
  const units=s.enemy.units.filter(e=>rowKey(e)!==rear.key);
  const frontIndex=units.findIndex(e=>!e.rewarded&&rowKey(e)===front.key);
  units.splice(frontIndex,0,...rear.units);
  s.enemy.units=units;
  groups[i-1]=rear;
  groups[i]=front;
  log(`${enemyDisplay(rear.units[0])}が前に出た。`);
 }
}
function encounterRate(i,wasOpen,action='forward'){return (wasOpen ? .095+num(i)*.005 : .16)+(['strafeLeft','strafeRight'].includes(action) ? .01 : 0)}
function rollInitiative(action='forward',boss=false){if(boss)return 'normal';let r=Math.random(),enemyChance=action==='back' ? .12 : .10;if(r<enemyChance)return s.watchful?'normal':'enemy';return r<enemyChance+.10?'party':'normal'}
function encounter(i,unexplored=false,action='forward'){let boss=s.cells[i].type==='boss',formation=monsterFormation(boss),units=[];for(let [row,id] of formation.entries()){let [min,max]=enemyDefinition(id).groupSize,n=min+(Math.random()*(max-min+1)|0);for(let j=0;j<n;j++)units.push({...makeEnemy(id,units.length),row})}resetCommandEntry();s.attackRows=s.members.map(()=>0);s.dispelRows=s.members.map(()=>null);s.enemy={dataVersion:1,flagEffect:flagEffect(),weaponEffects:snapshotWeaponEffects(i),boss,chestBattle:unexplored,lootMonsterId:formation[0],lootGold:0,units,target:0,escapeTo:s.previousPos??s.start,initiative:rollInitiative(action,boss)};initEnemySpellState();recordLibraryEncounter(s.enemy);identifyEnemies();let message={normal:'敵が現れた！',enemy:'敵の奇襲！',party:'敵はまだ気づいていない！'}[s.enemy.initiative];log(message,{encounter:true});if(s.enemy.flagEffect.bad)log('誤った旗がパーティーを惑わせた！');if(s.enemy.initiative==='enemy'){s.enemy.initiative='normal';enemyTurn(s.members.map(()=>'fight'))}}
// A legacy up staircase can share a cell with the new guardian after a reroll.
// Keep the way back available after declining the fight or the descent.
function sharedStairs(){return s.floor===6&&s.pos===s.start&&s.pos===s.boss}
function offerAscent(){s.pendingStairs=true;log(s.floor===1?'町に移動しますか？':`地下${s.floor-1}階に移動しますか？`)}
function answerBoss(yes){if(logBusy()||!s.pendingBoss)return;let pending=s.pendingBoss;s.pendingBoss=null;if(yes)encounter(s.pos);else if(sharedStairs())offerAscent();else{setPlayerPosition(pending.previous);log('戦闘を避け、一つ前の部屋へ戻った。')}render()}
function snapshotVitals(){return {hiddenIds:(s.enemy?.hiddenIds||[]).slice(),hp:s.hp.slice(),mp:s.mp.slice(),ailments:structuredClone(s.ailments),members:structuredClone(s.members),ac:s.members.map((_,i)=>effectiveAC(i))}}
function log(t,options={}){const combat=options.combat??s.enemy;if(displayCombat===undefined)displayCombat=structuredClone(combat);if(!displayVitals)displayVitals=snapshotVitals();logQueue.push({enemy:structuredClone(combat),text:t,encounter:!!options.encounter,trap:!!options.trap,...snapshotVitals()});if(logTimer===null)logTimer=setTimeout(pumpLog,0)}function pumpLog(){encounterNotice='';if(!logQueue.length){logTimer=null;displayVitals=null;displayCombat=undefined;if(s.defeatPending){finishDefeat();return}render();return}let entry=logQueue.shift();if(entry.encounter)encounterNotice=entry.text;if(entry.trap)encounterNotice='！';displayCombat=entry.enemy;displayVitals={hiddenIds:entry.hiddenIds,hp:entry.hp,mp:entry.mp,ailments:entry.ailments,members:entry.members,ac:entry.ac};s.logs.unshift(entry.text);s.logs=s.logs.slice(0,30);logTimer=setTimeout(pumpLog,entry.encounter||entry.trap?500:300);render({logPrepended:true});$('#log').scrollTop=0}
function flagSightCount(){return around(s.pos).filter(j=>!!s.cells[j].flag).length}
function num(i){return around(i).filter(j=>s.cells[j].trap&&!isWall(s.cells[j])).length}function save(){try{if(typeof recordLibrarySpells==='function')recordLibrarySpells();localStorage.setItem('ash-v1',JSON.stringify(rosterSaveState()))}catch{}}function markDeaths(){s.members.forEach((m,i)=>{if(s.hp[i]<=0&&m.status==='ok'){leaveHiding(i);m.status='dead'}})}
function hurt(n){s.hp=s.hp.map((h,i)=>activeMember(i)?Math.max(0,h-n):h);markDeaths();if(!activeMembers().length){defeat()}}
function cell(i,action='forward'){if(currentChest()||s.area!=='dungeon'||s.pendingStairs||s.pendingElevator||logBusy()||s.done||s.enemy||s.pendingBoss||s.pendingFountain)return;let c=s.cells[i];
 if(isWall(c)){
  if(mode==='flag')flag(i);
  else{log('外壁が行く手を塞いでいる。');render()}
  return;
 }
 if(mode==='flag'){if(!c.open)c.flag=c.flag?false:(s.flagKind||'power');render();return}if(!adjacent(s.pos,i)){log('現在地の上下左右に隣接するマスを選んでください。');render();return}if(c.flag){log('旗のあるマスには移動できない。旗を外すと進めます。');render();return}tickAilments(false);if(s.done){render();return}let previous=s.pos,wasOpen=c.open;s.previousPos=previous;setPlayerPosition(i);if(s.milwaSteps>0)s.milwaSteps--;
 if(c.spin===true)s.dir=Math.random()*4|0;
 if(c.type==='elevator'){c.open=true;s.pendingElevator=true;renderElevatorPick();$('#elevatorpick').showModal();render();return}if(c.type==='boss'&&!s.relic){c.open=true;s.pendingBoss={previous};log('階段の上に誰かが覆いかぶさっている。');render();return}if(!c.open){c.open=true;if(c.trap){if(triggerFloorTrap(c)){render();return}}else log(num(i)?`警告：周囲に罠が${num(i)}個。`:'静かな部屋。周囲に罠はない。')}
 if(!s.done){
  if(!wasOpen)checkElevatorUnlock();
  recoverCorpses(i);
  if(c.type==='down'){
   s.pendingStairs='down';log(`地下${s.floor+1}階に移動しますか？`);
  }else if(c.type==='stairs'){
   offerAscent();
  }else if(c.fountain){
   s.pendingFountain=true;
  }else if(Math.random()<encounterRate(i,wasOpen,action))encounter(i,!wasOpen,action);
 }
 render();
}

function answerFountain(pool){
 if(!s.pendingFountain)return;
 s.pendingFountain=false;
 if(pool==='hp'||pool==='mp'){
  const maximum=pool==='hp'?'maxHP':'maxMP';
  s.members.forEach((member,i)=>{if(member.status==='ok')s[pool][i]=member[maximum]});
  s.cells[s.pos].fountain=false;
  log(`命の泉の力で、全員の${pool.toUpperCase()}が全回復した！`);
 }
 $('#fountaindialog').close();
 render();
}
$('#fountainhp').onclick=()=>answerFountain('hp');
$('#fountainmp').onclick=()=>answerFountain('mp');
$('#fountainskip').onclick=()=>answerFountain();
$('#fountaindialog').oncancel=e=>{e.preventDefault();answerFountain()};
$('#fountaindialog').onclose=()=>{if(!$('#fountaindialog').open&&s.pendingFountain)answerFountain()};

function finish(){s.done=true;log(s.relic&&s.guardianKilledThisRun?`秘宝を持ち帰った！ 探索成功。金貨 ${s.gold}枚。`:`無事に帰還。金貨 ${s.gold}枚を持ち帰った。`)}const MAX_HP=[32,24,26],NAMES=['戦士','魔法使い','僧侶'];
function dice(n,d,add=0){let rolls=Array.from({length:n},()=>1+(Math.random()*d|0));return {value:rolls.reduce((a,b)=>a+b,add),text:`${n}d${d}${add?'+'+add:''} [${rolls.join(', ')}]${add?' + '+add:''}`}}
function strengthFor(job,level){return Math.min(18,([15,9,12,12,13,14,12,9][job]??10)+Math.floor((Math.max(1,level)-1)/5))}
function strengthBonus(str){return str<=5?str-6:str>=16?str-15:0}
function migrateStrength(m,job){if(m.str==null)m.str=strengthFor(job,m.level);}
function agilityFor(job,level){return Math.min(18,([10,9,9,14,10,9,14,9][job]??10)+Math.floor((Math.max(1,level)-1)/5))}
function migrateAgility(m,job){if(m.agi==null)m.agi=agilityFor(job,m.level)}
function memberAgility(i){return s.members[i].agi??agilityFor(jobOf(i),s.members[i].level)}
// Freeze terrain and equipment ownership before any combat action or log playback.
function snapshotWeaponEffects(pos=s.pos){
 const cells=around(pos).map(j=>s.cells[j]);
 return {pos,number:num(pos),flags:cells.filter(c=>c.flag).length,
  correctFlags:cells.filter(c=>c.flag&&c.trap).length,unexplored:cells.some(c=>!c.open&&!isWall(c)),
  members:s.members.flatMap((m,i)=>activeMember(i)?[{id:m.id,weapon:equippedWeapon(i).id,firstHit:false}]:[])};
}
function combatWeaponEffect(i){
 const state=s.enemy?.weaponEffects;if(!state||!activeMember(i))return null;
 const w=equippedWeapon(i),owner=state.members.find(m=>m.id===s.members[i].id&&m.weapon===w.id);
 return owner&&w.effect?{...state,owner,...w.effect}:null;
}
function victoryWeaponEffects(combat){
 if(!combat.weaponEffects||combat.weaponVictoryDone)return;
 combat.weaponVictoryDone=true;
 for(let i=0;i<s.members.length;i++){
  const effect=combatWeaponEffect(i);
  if(!effect||!['victoryDisarm','victoryOpen'].includes(effect.kind)||Math.random()>=effect.chance)continue;
  const neighbors=around(effect.pos);
  if(effect.kind==='victoryDisarm'){
   let count=0;
   for(const j of neighbors){const c=s.cells[j];if(c.trap&&c.flag){c.trap=false;c.disarmed=true;c.flag=false;count++}}
   log(`${NAMES[i]}の武器が周囲の罠を${count}個解除した。`);
  }else{
   const candidates=neighbors.filter(j=>s.cells[j].safe&&!s.cells[j].open&&explorable(s.cells[j]));
   if(candidates.length){
    const j=candidates[Math.random()*candidates.length|0];s.cells[j].open=true;s.cells[j].flag=false;
    log(`${NAMES[i]}の武器が周囲の安全なマスを1つ開いた。`);
    checkElevatorUnlock(j);
   }else log(`${NAMES[i]}の武器が周囲を探ったが、開ける安全なマスはなかった。`);
  }
 }
}
function physicalAttack(i,e){
 const m=s.members[i],w=equippedWeapon(i),effect=combatWeaponEffect(i),bonus=strengthBonus(m.str);
 const extraSwing=effect?.kind==='zeroSwings'&&effect.number===0?1:0;
 const attackInterval=({0:5,4:6,5:6,6:8})[jobOf(i)];
 const count=Math.min(10,Math.max(w.minAttacks??1,attackInterval?1+Math.floor(m.level/attackInterval):1)+extraSwing);
 const classHit=[0,2,4,5].includes(jobOf(i))?2+Math.floor(m.level/3):Math.floor(m.level/5);
 // In this hit formula higher AC is easier to hit: lower the threshold for the weapon bonus.
 const accuracy=effect?.kind==='flagMatchAC'&&effect.flags===effect.number?1:0;
 const enemyAC=enemyDefinition(e.id).ac+(e.acPenalty||0)-(s.enemy?.monsterAC||0);
 const threshold=Math.max(1,Math.min(19,21-accuracy-enemyAC-classHit-(w.hitBonus||0)-bonus+3*(s.enemy?enemyGroups().findIndex(g=>g.key===rowKey(e)):(e.row||0))));
 const addedDamage=effect?.kind==='flagDamage'?effect.correctFlags:effect?.kind==='numberDamage'?effect.number:0;
 let damage=0,hitsCount=0;
 for(let n=0;n<count;n++)if((Math.random()*20|0)>=threshold){
  hitsCount++;
  let hitDamage=Math.max(1,dice(...w.dice).value+bonus+addedDamage);
  if(effect&&!effect.owner.firstHit){
   if((effect.kind==='flagMatchFirstHit'&&effect.flags===effect.number)||(effect.kind==='firstHitUnexplored'&&effect.unexplored))hitDamage=Math.floor(hitDamage*(100+effect.pct)/100);
   effect.owner.firstHit=true;
  }
  damage+=hitDamage;
 }
 return {damage,hitsCount,count};
}
function hits(hit,ac){let roll=dice(1,20).value;return roll===20||(roll!==1&&roll+hit+ac>=20)}
function canUseStealth(i){
 return !!s.enemy&&s.area==='dungeon'&&!s.done&&[3,6].includes(jobOf(i))&&!partyIncapacitated(i)&&!s.ailments[i].sleep&&!s.ailments[i].fear;
}
function isHidden(i){return !!s.enemy?.hiddenIds?.includes(s.members[i].id)}
function leaveHiding(i){
 if(isHidden(i))s.enemy.hiddenIds=s.enemy.hiddenIds.filter(id=>id!==s.members[i].id);
}
function restoreBattleCommands(){
 if(!s.enemy)return;
 const ids=Array.isArray(s.enemy.hiddenIds)?s.enemy.hiddenIds:[];
 s.enemy.hiddenIds=s.members.filter((m,i)=>typeof m.id==='string'&&m.id&&ids.includes(m.id)&&canUseStealth(i)).map(m=>m.id);
 const cursor=s.enemy.commandIndex,members=commandMembers();
 delete s.enemy.commandIndex;
 if(s.area==='dungeon'&&Number.isInteger(cursor)&&cursor>=0&&cursor<=members.length){
  commandIndex=cursor;
  for(const i of members.slice(0,cursor))commandConfirmed[i]=true;
 }
}
function reachableEnemyGroups(i,combat=s.enemy,ambush=false){
 const groups=enemyGroups(combat).filter(g=>g.units.some(e=>e.hp>0));
 const weapon=equippedWeapon(i);
 if(!weapon?.dice)return [];
 if(weapon.range==='ranged')return groups;
 if(ambush)return groups.slice(0,i<3?3:2);
 return i<3?groups.slice(0,2):[];
}
function selectedEnemy(i,groups=reachableEnemyGroups(i)){
 let key=s.attackRows?.[i];
 if(key==null){
  const legacy=s.enemy.units.find(e=>e.uid===s.enemy.target)||s.enemy.units[0];
  if(legacy)key=rowKey(legacy);
 }
 return groups.find(g=>String(g.key)===String(key))?.units.find(e=>e.hp>0);
}
function killReward(e,showLog=true){if(e.rewarded)return;e.rewarded=true;let d=enemyDefinition(e.id);s.enemy.pendingXP=(s.enemy.pendingXP||0)+d.xp;s.enemy.pendingGold=(s.enemy.pendingGold||0)+Math.floor(dice(...d.gold).value/3);if(showLog)log('敵を倒した。')}
function awardVictory(combat){let xp=combat.pendingXP||0,gold=combat.pendingGold||0,survivors=activeMembers().length,share=xp>0&&survivors>0?Math.max(1,Math.floor(xp/survivors)):0;for(let i=0;i<s.members.length;i++)if(activeMember(i))s.members[i].xp+=share;if(share)log(`生存者は経験値${share}を獲得。`);if(combat.chestBattle)combat.lootGold=(combat.lootGold||0)+gold;else if(gold){s.gold+=gold;log(`金貨${gold}枚を獲得。`)}combat.pendingXP=0;combat.pendingGold=0}

// Resolve each action completely before moving party slots. The round's actor
// IDs stay fixed so a retreat cannot skip someone or make them act twice.
function partyAction(i){
 if(s.hp[i]<=0||['dead','ash','lost','stone'].includes(s.members[i].status))return;
 if(s.ailments[i].paralysis>0){log(`${NAMES[i]}は麻痺して動けない。`);return}
 const command=s.commands[i];
 if(command==='hide'){
  if(!canUseStealth(i)||isHidden(i))return;
  if(Math.random()<.9){
   (s.enemy.hiddenIds??=[]).push(s.members[i].id);
   log(`${NAMES[i]}は身を隠した。`);
  }else log(`${NAMES[i]}は身を隠せなかった。`);
  return;
 }
 if(command==='guard')return;
 const ambush=command==='ambush'&&canUseStealth(i)&&isHidden(i);
 leaveHiding(i);
 if(command==='ambush'&&(s.ailments[i].sleep||s.ailments[i].fear))return;
 if(command==='ambush'&&!ambush)log(`${NAMES[i]}の奇襲に失敗した。`);
 if(command==='dispel'){dispelUndead(i);return}
 if(command==='item'){
  const plan=s.itemPlans[i];if(plan)useMedicine(i,plan.slot,plan.target,true,plan.id);return;
 }
 if(command==='spell'){
  const plan=s.magicPlans[i];
  if(plan){
   const x=magic(plan.id);let t=plan.target;
   if(x&&(x.target==='enemy'||x.target==='group')&&!validMagicTarget(x,t)){
    const original=s.enemy.units.find(e=>e.uid===t);
    t=s.enemy.units.find(e=>e.hp>0&&original&&rowKey(e)===rowKey(original))?.uid??s.enemy.units.find(e=>e.hp>0)?.uid;
   }
   castMagic(i,plan.id,t);
  }else log(`${NAMES[i]}の呪文が選ばれていない。`);
  return;
 }
 if(s.ailments[i].fear>0){log(`${NAMES[i]}は恐怖で攻撃できない。`);return}
 const groups=reachableEnemyGroups(i,s.enemy,ambush);
 let e=selectedEnemy(i,groups);
 // A vanished row can be replaced. A living ambush target beyond the
 // current reach (including after discovery) must never redirect the attack.
 const reservedAlive=command==='ambush'&&s.enemy.units.some(unit=>unit.hp>0&&String(rowKey(unit))===String(s.attackRows[i]));
 if(!e&&!reservedAlive)e=groups[0]?.units.find(unit=>unit.hp>0);
 if(!e){
  if(command==='ambush')log(`${NAMES[i]}の奇襲は届かなかった。`);
  else if(!canWeaponAttack(i))log(`${NAMES[i]}の近接攻撃は後衛から届かない。`);
  else log(`${NAMES[i]}の攻撃対象の列は全滅している。`);
  return;
 }
 const label=ambush?'奇襲':'攻撃',result=physicalAttack(i,e);
 if(!result.hitsCount){log(`${NAMES[i]}の${label}は${enemyDisplay(e)}にかわされた。`);return}
 const effect=equippedWeapon(i).effect;
 const raceMultiplier=effect?.kind==='raceSlayer'&&enemyDefinition(e.id).race===effect.race?effect.mult:1;
 const damage=flagDamage(result.damage)*(ambush?2:1)*raceMultiplier;e.hp=Math.max(0,e.hp-damage);
 log(`${NAMES[i]}の${label}。${enemyDisplay(e)}に${damage}ダメージ。`);
 if(effect?.kind==='poison'&&e.hp>0&&!e.poison&&Math.random()<effect.chance&&afflictMonster(e,'poison'))log(`${enemyDisplay(e)}は毒に侵された。`);
 if(effect?.kind==='drainMP'&&damage>0){const before=s.mp[i];s.mp[i]=Math.min(s.members[i].maxMP,before+damage);if(s.mp[i]>before)log(`${NAMES[i]}のMPが${s.mp[i]-before}回復した。`)}
 if(e.hp===0)killReward(e);
}
function attack(){
 if(logBusy()||!s.enemy||s.done)return;
 displayVitals=snapshotVitals();
 for(let i=0;i<s.members.length;i++)if(s.commands[i]==='guard')leaveHiding(i);
 tickAilments();
 if(s.done){render();return}
 identifyEnemies();log('── ターン開始 ──');
 for(let i=0;i<s.members.length;i++)if(!partyIncapacitated(i)&&s.commands[i]==='guard')log(`${NAMES[i]}は身を守る。`);
 const commandsById=new Map(s.members.map((m,i)=>[m.id,s.commands[i]]));
 for(const entry of combatActionOrder()){
  if(entry.side==='party'){
   const idx=s.members.findIndex(m=>m.id===entry.id);if(idx<0)continue;
   partyAction(idx);
   autoReorderParty('ally-action');
   if(!s.enemy.units.some(e=>e.hp>0))break;
  }else{
   if(s.enemy.initiative==='party')continue;
   const e=s.enemy.units.find(e=>e.uid===entry.uid);if(!e||e.hp<=0)continue;
   enemyAction(e,commandsById);
   if(!activeMembers().length){defeat();break}
   if(!s.enemy.units.some(e=>e.hp>0))break;
  }
 }
 if(s.enemy&&!s.enemy.units.some(e=>e.hp>0))finishMonsterBattle();
 else if(s.enemy?.initiative==='party')s.enemy.initiative='normal';
 finishBattleTurn();
 resetCommandEntry();resetPartyCommands();
 if(s.enemy){
  const next=s.enemy.units.find(e=>e.hp>0);
  s.attackRows=s.attackRows.map(key=>s.enemy.units.some(e=>String(rowKey(e))===String(key)&&e.hp>0)?key:rowKey(next));
  advanceEnemyGroups();
 }
 render();
}
function canQuickStealth(i){return i>=3&&canUseStealth(i)&&equippedWeapon(i)?.range!=='ranged'}
function canQuickAttack(members){return members.some(i=>canWeaponAttack(i)||canQuickStealth(i))}
function quickAttack(){
 if(logBusy()||!s.enemy||s.done)return;
 const members=commandMembers();
 if(!canQuickAttack(members))return;
 const front=enemyGroups().find(g=>g.units.some(e=>e.hp>0));
 if(!front)return;
 for(const i of members){
  if(canQuickStealth(i))s.commands[i]=isHidden(i)?'ambush':'hide';
  else s.commands[i]=canWeaponAttack(i)?'fight':'guard';
  if(s.commands[i]==='fight'||s.commands[i]==='ambush')s.attackRows[i]=front.key;
 }
 attack();
}

function shownMember(i){return displayVitals?.members?.[i]||s.members[i]}
function maxHP(i){return s.members[i].maxHP}
function levelUp(indices=s.members.map((_,i)=>i)){
 const reports=[],stats=[['STR','str'],['AGI','agi'],['IQ','intelligence'],['PIE','piety'],['VIT','vit']];
 const signed=n=>n>0?`+${n}`:n<0?String(n):'±0';
 indices.forEach(i=>{
  const m=s.members[i];if(!m)return;
  const old={...m},c=memberClass(i);
  while(m.level<LEVEL_CAP&&m.xp>=requiredXP(m.level+1,i)){
   m.level++;
   for(const [,key] of stats){
    const roll=Math.random(),delta=roll<.30?1:roll<.40?-1:0;
    m[key]=Math.max(3,Math.min(18,m[key]+delta));
   }
   m.maxHP=Math.max(m.maxHP+1,hpCandidate(c.id,m.level,m.vit));
   if(m.level>=(c.mpFromLevel??1))m.maxMP+=dice(...c.mpGrowth).value;
   const learned=learnMagic(i,m.level);
   if(learned.length)reports.push(`${NAMES[i]}は${learned.join("・")}を習得した。`);
  }
  if(m.level!==old.level){
   const changes=[['HP','maxHP'],['MP','maxMP'],...stats].map(([label,key])=>`${label} ${signed(m[key]-old[key])}`);
   reports.push(`${NAMES[i]} Lv.${old.level} → ${m.level}　${changes.join(' / ')}`);
  }
 });
 s.levelReport=reports;
}
function renderStats(){ renderActiveSpells(); $('#partyreorder').disabled=!idle()||s.done; $('#statsbody').innerHTML=s.members.map((_,i)=>{let m=shownMember(i);let values=[['HP',`${(displayVitals?.hp||s.hp)[i]}/${m.maxHP}`],['MP',`${(displayVitals?.mp||s.mp)[i]}/${m.maxMP}`],['STR',m.str],['AGI',m.agi??agilityFor(jobOf(i),m.level)],['AC',displayVitals?.ac?.[i]??effectiveAC(i)],['IQ',m.intelligence],['PIE',m.piety],['VIT',m.vit],['経験値',m.xp],['NEXT',m.level>=LEVEL_CAP?'上限':Math.max(0,m.xpTargets[m.level+1]-m.xp)]];return `<article class="statcard" tabindex="0" data-stat-member="${i}"><h3>${m.name||CLASSES[m.job??i].name} <small>Lv.${m.level} · ${i<3?'前衛':'後衛'}</small>${ailmentTags(i)}</h3><dl class="stat-metrics">${values.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl><div class="stat-actions"><button data-stat-inventory="${i}" ${!idle()?'disabled':''}>アイテム</button>${[3,6].includes(jobOf(i))?`<button data-stat-disarm="${i}" ${canThiefDisarm(i)?'':'disabled'}>罠解除</button>`:''}${m.known?.length?`<button data-stat-cast="${i}" ${s.enemy||logBusy()?'disabled':''}>呪文</button>`:''}</div></article>`}).join('')}
function showLevelReport(){if(!s.levelReport?.length)return;$('#levelreport').textContent=s.levelReport.join('\n');if(!$('#leveldialog').open)$('#leveldialog').showModal()}
function showTempleCarryReport(){if(!s.templeReport?.length){showLevelReport();return}const lines=[],normal=s.templeReport.filter(r=>r.status==='dead'||r.status==='ash'),lost=s.templeReport.filter(r=>r.status==='lost'),stone=s.templeReport.filter(r=>r.status==='stone');if(normal.length)lines.push(`${normal.map(r=>`${r.name}（${r.status==='dead'?'死亡':'灰'}）`).join('、')}を寺院に運んだ。寺院で蘇生できます。`);if(stone.length)lines.push(`${stone.map(r=>`${r.name}（石化）`).join('、')}を寺院に運んだ。寺院で石化を解除できます。`);for(const r of lost)lines.push(`${r.name}（ロスト）はパーティーから外れた。ロストは蘇生できません。`);$('#templecarrylist').textContent=lines.join('\n');$('#templecarrydialog').showModal()}
function canWeaponAttack(i){return !(s.ailments[i].fear>0)&&(i<3||equippedWeapon(i)?.range==='ranged')}
function itemDescription(w){if(w.unknown)return '';return diceLabel(w)+(w.dice?' · '+(w.range==='ranged'?'遠距離':'近距離'):'')+(w.desc?' · '+w.desc:'')}
const failedEnemySprites=new Set();
function enemySpritePath(unit){return monsterSpritePath(unit.id,!!unit.identified)}
function drawEnemies(groups){
 let sprites='',frames='';
 const firstX=groups.length===1?320:240;
 for(const [row,group] of groups.slice(0,2).entries()){
  const e=group.units.find(unit=>!unit.rewarded),x=firstX+row*160,src=enemySpritePath(e);
  const uid=Number(e.uid);
  if(src&&!failedEnemySprites.has(src)){
   sprites+=`<img class="enemy-sprite" data-enemy-uid="${uid}" src="${src}" alt="" style="left:${100*x/640}%;filter:url(#enemy-${currentFloorTheme})">`;
  }else{
   frames+=`<g data-enemy-uid="${uid}"><rect x="${x-54}" y="160" width="108" height="121" rx="6" fill="#20271f" stroke="#66725d"/><text x="${x}" y="244.5" text-anchor="middle" fill="#dac595" font-size="52">${enemyDefinition(e.id).icon}</text></g>`;
  }
 }
 return {sprites,frames};
}
function ensureProfile(){s.itemBox??=[];s.milwaSteps??=0;s.teppeki??=false;s.flagSight??=false;s.elevatorFloors??=[];s.elevatorFloors=[...new Set(s.elevatorFloors.filter(Number.isInteger))].sort((a,b)=>a-b);s.pendingElevator??=false;s.pendingFountain??=false;s.floorZones??=s.floor===5?Array(4).fill(null):null;ensureLibrary();s.templeReport??=[];s.corpses??=[];s.cleared??=false;s.clearNotice??=false;refreshNames();s.floor??=1;s.size??=8;s.floors??={};for(const f of [s,...Object.values(s.floors)])if(f.floor>=MAX_FLOOR)for(const c of f.cells||[])if(c.type==='down')c.type='';if(s.floor>=MAX_FLOOR&&s.pendingStairs==='down')s.pendingStairs=false;s.ailments??=s.members.map(()=>freshAilments());s.ailments=s.ailments.map(normalizeAilments);for(const r of s.reserve||[])if(r.ailments)r.ailments=normalizeAilments(r.ailments);s.members.forEach((m,i)=>{m.status??=s.hp[i]<=0&&s.area!=='town'?'dead':'ok';m.ac=memberClass(i).ac;migrateStrength(m,jobOf(i));migrateAgility(m,jobOf(i))});for(const r of s.reserve||[])if(r.members){r.members.status??='ok';migrateStrength(r.members,r.members.job??0);migrateAgility(r.members,r.members.job??0)}for(const m of [...s.members,...(s.reserve||[]).map(r=>r.members),...s.corpses.flatMap(c=>(c.records||[]).map(r=>r.members))]){if(m)m.vit??=10;ensureCareerHistory(m)}ensureMagic();ensureProgression();s.area??='dungeon';s.pendingStairs??=false;for(let key of ['commands','magicPlans','itemPlans','attackRows','dispelRows'])s[key]=s.members.map((m,i)=>s[key]?.[i]??(key==='commands'?(i<3?'fight':'guard'):null));for(let i=0;i<s.members.length;i++){if(!s.inventory[i].every(weapon))s.inventory[i]=s.inventory[i].filter(id=>!!weapon(id));while(usedSlots(s.inventory[i])>10){const slot=s.inventory[i].length-1;s.inventory[i].pop();for(const part in s.armor[i])if(s.armor[i][part]===slot)delete s.armor[i][part];}if(!s.inventory[i].length)s.inventory[i]=[starterWeapon(i)];if(!s.inventory[i][s.equipped[i]])s.equipped[i]=0}}
function equippedWeapon(i){return weapon(s.inventory[i][s.equipped[i]])}
function diceLabel(w){if(w.kind==='medicine')return w.description;if(w.part)return `${{head:"頭",body:"胴体",feet:"足"}[w.part]} AC −${w.ac}`;return `${w.dice[0]}d${w.dice[1]}${w.dice[2]?'+'+w.dice[2]:''}`}
function idle(){return !s.pendingElevator&&!allyTargetPick&&!currentChest()&&!logBusy()&&!s.enemy&&!s.pendingBoss&&!s.pendingFountain&&!s.pendingStairs}
// File transfer keeps pending data outside the saved game state.
let pendingSaveImport=null,saveImportRequest=0;
function saveExportEnvelope(){return {format:'dungeonsweeper-save',formatVersion:1,exportedAt:new Date().toISOString(),data:rosterSaveState()}}
function exportSaveData(){
 const notice=$('#savenotice');
 if(!idle()){notice.textContent='操作が終わってから書き出してください。';return}
 let url,link;
 try{
  const envelope=saveExportEnvelope(),now=new Date(envelope.exportedAt),pad=n=>String(n).padStart(2,'0');
  url=URL.createObjectURL(new Blob([JSON.stringify(envelope,null,2)],{type:'application/json'}));
  link=document.createElement('a');link.href=url;
  link.download=`ds_${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}.json`;
  document.body.append(link);link.click();
  notice.textContent='セーブデータを書き出しました。';
 }catch{notice.textContent='書き出しに失敗しました。'}
 finally{if(link)link.remove();if(url)setTimeout(()=>URL.revokeObjectURL(url),0)}
}
function isSaveObject(value){
 if(!value||Object.prototype.toString.call(value)!=='[object Object]')return false;
 const proto=Object.getPrototypeOf(value);
 return proto===null||Object.getPrototypeOf(proto)===null;
}
function validateSaveData(data){
 if(!isSaveObject(data)||data.rosterVersion!==1||!Array.isArray(data.roster))return false;
 const strings=value=>Array.isArray(value)&&value.every(item=>typeof item==='string');
 const cells=value=>Array.isArray(value)&&[64,100,144].includes(value.length)&&value.every(c=>{
  if(!isSaveObject(c))return false;
  const items=c.chest?.items;
  return items===undefined||(strings(items)&&items.every(id=>weapon(id)?.id===id));
 });
 const validRecord=record=>{
  if(!isSaveObject(record)||!isSaveObject(record.members))return false;
  const m=record.members;
  if(typeof m.id!=='string'||!m.id.length||typeof m.name!=='string'||m.name.length<1||m.name.length>20||/[<>&"'\u0000-\u001f]/.test(m.name)||!Number.isInteger(m.job)||m.job<0||m.job>7||!Number.isInteger(m.level)||m.level<1||m.level>30)return false;
  if('status' in m&&!['ok','dead','ash','lost','stone'].includes(m.status))return false;
  for(const key of ['str','agi','intelligence','piety','vit'])if(key in m&&!Number.isFinite(m[key]))return false;
  if('xp' in m&&(!Number.isFinite(m.xp)||m.xp<0))return false;
  if('xpTargets' in m&&(!Array.isArray(m.xpTargets)||!m.xpTargets.every(Number.isFinite)))return false;
  if('known' in m&&!strings(m.known)||'careerHistory' in m&&!Array.isArray(m.careerHistory))return false;
  if(!Number.isFinite(record.hp)||!Number.isFinite(record.mp)||!strings(record.inventory)||!record.inventory.every(weapon)||usedSlots(record.inventory)>10||!isSaveObject(record.armor)||!isSaveObject(record.ailments))return false;
  const slot=value=>Number.isInteger(value)&&value>=0&&(!record.inventory.length||value<record.inventory.length);
  return slot(record.equipped)&&Object.values(record.armor).every(slot);
 };
 const ids=new Set();
 for(const record of data.roster){
  if(!validRecord(record)||ids.has(record.members.id))return false;
  ids.add(record.members.id);
 }
 if(!Array.isArray(data.partyIds)||data.partyIds.length>6||new Set(data.partyIds).size!==data.partyIds.length||!data.partyIds.every(id=>typeof id==='string'&&ids.has(id)))return false;
 if(!Array.isArray(data.corpses)||!data.corpses.every(c=>isSaveObject(c)&&(!('records' in c)||(Array.isArray(c.records)&&c.records.every(validRecord)))))return false;
 if(!Number.isInteger(data.floor)||data.floor<1||data.floor>10||!Number.isInteger(data.size)||!cells(data.cells)||data.cells.length!==data.size*data.size)return false;
 if(!Number.isFinite(data.gold)||data.gold<0)return false;
 for(const key of ['guardiansDefeated','elevatorFloors','templeReport'])if(key in data&&!Array.isArray(data[key]))return false;
 if('logs' in data&&!strings(data.logs))return false;
 if('itemBox' in data&&(!strings(data.itemBox)||!data.itemBox.every(weapon)||data.itemBox.length>1000||usedSlots(data.itemBox)>100))return false;
 if('floors' in data&&(!isSaveObject(data.floors)||!Object.values(data.floors).every(f=>isSaveObject(f)&&
  (!('cells' in f)||cells(f.cells))&&(!('size' in f)||(Number.isInteger(f.size)&&(!('cells' in f)||f.size*f.size===f.cells.length)))&&
  (!('floor' in f)||(Number.isInteger(f.floor)&&f.floor>=1&&f.floor<=10)))))return false;
 if('enemy' in data&&data.enemy!==null&&(!isSaveObject(data.enemy)||('units' in data.enemy&&(!Array.isArray(data.enemy.units)||!data.enemy.units.every(isSaveObject)))))return false;
 return true;
}
function clearSaveImport(){pendingSaveImport=null;saveImportRequest++;$('#savefileinput').value=''}
async function importSaveFile(file){
 clearSaveImport();
 const request=saveImportRequest,notice=$('#savenotice');notice.textContent='';
 if(!file)return;
 if(!idle()){notice.textContent='操作が終わってから読み込んでください。';return}
 if(file.size>5*1024*1024){notice.textContent='ファイルが大きすぎます。上限は5MiBです。';return}
 let envelope;
 try{envelope=JSON.parse(await file.text())}catch{if(request===saveImportRequest)notice.textContent='JSONファイルを読み込めませんでした。';return}
 if(request!==saveImportRequest)return;
 if(!isSaveObject(envelope)||envelope.format!=='dungeonsweeper-save'){notice.textContent='セーブファイルの形式が正しくありません。';return}
 if(envelope.formatVersion!==1){notice.textContent='未対応のセーブファイルバージョンです。';return}
 if(!validateSaveData(envelope.data)){notice.textContent='セーブデータの内容が正しくありません。';return}
 try{
  const restored=restoreRoster(structuredClone(envelope.data));
  if(!restored||!Array.isArray(restored.cells)||![64,100,144].includes(restored.cells.length)||!Array.isArray(restored.members))throw Error('restore');
 }catch{notice.textContent='セーブデータを復元できませんでした。';return}
 if(!idle()){notice.textContent='操作が終わってから読み込んでください。';return}
 const date=typeof envelope.exportedAt==='string'?new Date(envelope.exportedAt):null;
 $('#importsummary').textContent=`書き出し日時：${date&&Number.isFinite(date.getTime())?date.toLocaleString():'日時不明'}\n登録冒険者数：${envelope.data.roster.length}人\nパーティ人数：${envelope.data.partyIds.length}人\n現在階：地下${envelope.data.floor}階`;
 $('#importnotice').textContent='';pendingSaveImport=envelope.data;
 $('#importdialog').showModal();
}
function confirmSaveImport(){
 if(!pendingSaveImport)return;
 const data=pendingSaveImport,notice=$('#importnotice');
 if(!idle()){notice.textContent='操作が終わってから読み込んでください。';return}
 let raw;
 try{raw=localStorage.getItem('ash-v1');if(raw!==null)localStorage.setItem('ash-v1-backup',raw)}
 catch{notice.textContent='現在のデータの退避に失敗しました。読み込みを中止しました。';return}
 try{localStorage.setItem('ash-v1',JSON.stringify(data))}
 catch{notice.textContent='セーブデータの保存に失敗しました。';return}
 try{
  const saved=JSON.parse(localStorage.getItem('ash-v1'));
  if(saved?.rosterVersion!==1||!Array.isArray(saved.roster)||saved.roster.length!==data.roster.length)throw Error('readback');
 }catch{
  try{if(raw===null)localStorage.removeItem('ash-v1');else localStorage.setItem('ash-v1',raw)}
  catch{notice.textContent='保存の確認と元のデータの復元に失敗しました。';return}
  notice.textContent='保存の確認に失敗したため、元のデータに戻しました。';return;
 }
 location.reload();
}
function canThiefDisarm(i){const k=target();return !!s.members[i]&&[3,6].includes(jobOf(i))&&!partyIncapacitated(i)&&idle()&&s.area==='dungeon'&&!s.members[i].disarmUsed&&k>=0&&k<s.cells.length&&!isWall(s.cells[k])&&!s.cells[k].open}
function thiefDisarm(i){if(!canThiefDisarm(i))return;const t=target(),c=s.cells[t];s.members[i].disarmUsed=true;c.flag=false;if(c.trap){c.trap=false;c.disarmed=true;log(`${NAMES[i]}は目の前の罠を解除した。`)}else log(`${NAMES[i]}は目の前を調べた。罠はなかった。`);c.open=true;checkElevatorUnlock(t);render()}
function enterTown(){if(!idle())return;const carried=s.defeatPending?[]:s.members.filter(m=>['dead','ash','lost','stone'].includes(m.status)).map(m=>({id:m.id,name:m.name||CLASSES[m.job??0].name,status:m.status}));s.area='town';const levels=s.members.map((m,i)=>m.status==='ok'?i:-1).filter(i=>i>=0);levelUp(levels);s.hp=s.members.map((m,i)=>m.status==='ok'?m.maxHP:s.hp[i]);s.mp=s.members.map((m,i)=>m.status==='ok'?m.maxMP:s.mp[i]);s.templeReport=carried.map(({name,status})=>({name,status}));s.ailments=s.ailments.map(()=>freshAilments());if(carried.length)removeFromParty(carried.map(x=>x.id));s.light=false;s.milwaSteps=0;s.teppeki=false;s.watchful=false;s.flagSight=false;s.dumapicUses=0;s.floodUses=0;for(const m of s.members)delete m.disarmUsed;for(const r of s.reserve||[])delete r.members.disarmUsed;s.ailments=s.ailments.map(()=>freshAilments());s.scan=5;s.commands=s.members.map((m,i)=>i<3?'fight':'guard');s.enemy=null;s.pendingBoss=null;s.pendingStairs=false;s.pendingElevator=false;s.pendingFountain=false;resetDungeon();autoReorderParty('town');render();showTempleCarryReport()}
function resetDungeon(){let report=s.levelReport;fresh(1);s.area='town';s.floors={};s.cells.forEach(c=>c.open=false);s.logs=[];s.levelReport=report;s.dungeonCycleVersion=1;}
function enterDungeon(){if(!s.members.length||s.area!=='town'||!idle())return;if(s.members.some(m=>m.status!=='ok')){$('#townnotice').textContent='死亡したメンバーを外してください。';render();return;}$('#townnotice').textContent='';if(s.done||s.floor!==1||!s.dungeonCycleVersion)resetDungeon();s.area='dungeon';s.pos=s.start;s.cells[s.start].open=true;revealHeadlight();log('迷宮へ入った。');render()}
function answerStairs(yes){if(logBusy()||!s.pendingStairs)return;let down=s.pendingStairs==='down';s.pendingStairs=false;if(yes){if(down)travelFloor(s.floor+1);else if(s.floor>1)travelFloor(s.floor-1);else enterTown();}else{if(down&&sharedStairs())offerAscent();else log('階段の前にとどまった。');render()}}
function defeat(){
 if(s.defeatPending||!s.members.length)return;
 clearBattleSilence();clearBattleFear();
 s.members.forEach((m,i)=>{if(m.status==='stone')return;if(m.status==='ok')m.status='dead';s.hp[i]=0});
 (s.corpses??=[]).push({id:crypto.randomUUID(),floor:s.floor,cell:isWall(s.cells[s.pos])?nearestNormalCell(s.pos):s.pos,records:structuredClone(partyRecords()),gold:s.gold});
 s.gold=0;s.defeatPending=true;s.done=true;s.enemy=null;s.pendingBoss=null;s.pendingStairs=false;
 // Keep the party visible until its queued damage/death snapshots have played.
 log('一行は全滅した。遺体は迷宮に残された。町で態勢を立て直そう。');save();
}
function finishDefeat(){
 if(!s.defeatPending)return;
 for(const key of PARTY_FIELDS)s[key]=[];
 delete s.defeatPending;s.done=false;s.light=false;s.milwaSteps=0;s.teppeki=false;s.watchful=false;s.flagSight=false;s.dumapicUses=0;s.floodUses=0;s.levelReport=[];
 resetPartyCommands();resetDungeon();render();
}
function weightedLoot(pool){let total=pool.reduce((n,x)=>n+x.weight,0),roll=Math.random()*total;for(let entry of pool){roll-=entry.weight;if(roll<0)return entry.item}return pool.at(-1).item}
const SHOP_PURCHASE_NOTICE_MS=500;
let shopTab='weapon',shopPanel='trade';
function showShopPanel(panel){
 shopPanel=panel;
 for(const name of ['trade','identify']){
  const active=name===panel,button=$('#shoptab-'+name);
  button.setAttribute('aria-selected',String(active));
  button.tabIndex=active?0:-1;
  $('#shoppanel-'+name).hidden=!active;
 }
 $('#shopservicenotice').textContent='';
 renderShop();
}
function buy(id,i){if(!s.members[i])return;let w=weapon(id);if(s.area!=='town'||!idle()||!w||id!==w.id||w.shop===false||!Number.isFinite(w.price)||!canEquipJob(w,jobOf(i))||s.gold<w.price||usedSlots(s.inventory[i])>=10)return;s.gold-=w.price;s.inventory[i].push(id);recordLibraryItem(id);render();renderShop();$('#shoppurchasemessage').textContent=`${NAMES[i]}が${w.name}を購入した。`;$('#shoppurchasedialog').showModal();setTimeout(()=>$('#shoppurchasedialog').close(),SHOP_PURCHASE_NOTICE_MS)}
function equip(i,slot){
 const token=s.inventory[i]?.[slot],w=weapon(token);
 if(!idle()||!w||w.kind==='medicine')return;
 if(unidentified(token)&&!s.unknownEquipWarned&&!isEquipped(i,slot)&&!boundItem(token)&&!lockedPart(i,w)){
  openItemChoice('equip',itemTarget(i,slot));return;
 }
 return applyEquip(i,slot);
}
function applyEquip(i,slot,acknowledged=false){
 const token=s.inventory[i]?.[slot],w=weapon(token);
 if(!idle()||!w||w.kind==='medicine')return false;
 if(lockedPart(i,w)){$('#inventorynotice').textContent=CURSE_LOCK;return false}
 if(!canEquipJob(w,jobOf(i))&&!isEquipped(i,slot)){$('#inventorynotice').textContent='この職業では装備できません。';return false}
 if(w.part&&isEquipped(i,slot))delete s.armor[i][w.part];
 else if(!boundItem(token)&&cursedItem(token))bindEquipment(i,slot);
 else setEquipmentSlot(i,w,slot);
 if(acknowledged)s.unknownEquipWarned=true;
 render();renderInventory();
 if(boundItem(s.inventory[i][slot]))$('#inventorynotice').textContent=CURSE_LOCK;
 return true;
}
// Remove only copies from this displayed chunk, preserving equipment references.
function removeInventoryRow(i,slot,count){
 const ids=s.inventory[i],row=ids&&itemRows(ids).find(row=>row.slot===slot);
 if(!row?.item||boundItem(row.id)||!Number.isInteger(count)||count<1||count>row.count)return false;
 const slots=[];
 for(let n=slot;n<ids.length&&slots.length<count;n++)if(ids[n]===row.id)slots.push(n);
 if(slots.some(n=>isEquipped(i,n)))return false;
 for(const n of slots.reverse())removeInventorySlot(i,n);
 return true;
}
function sell(i,slot,count=1){
 if(s.area!=='town'||!idle())return false;
 const w=visibleItem(s.inventory[i]?.[slot]);
 if(!w||!removeInventoryRow(i,slot,count))return false;
 s.gold+=w.sell*count;render();renderInventory();renderShop();return true;
}
function discard(i,slot,count=1){
 if(s.area!=='dungeon'||!idle()||!removeInventoryRow(i,slot,count))return false;
 render();renderInventory();return true;
}
let inventoryAction=null;
function openInventoryAction(action,i,slot){
 if(!['sell','discard'].includes(action)||s.area!==(action==='sell'?'town':'dungeon')||!idle()||!s.members[i])return false;
 const row=itemRows(s.inventory[i]).find(row=>row.slot===slot);
 if(!row?.item||boundItem(row.id)||isEquipped(i,slot))return false;
 if(action==='sell'&&row.count===1)return sell(i,slot);
 inventoryAction={action,target:itemTarget(i,slot),row};
 $('#inventoryactiontitle').textContent=action==='sell'?'売却':'捨てる';
 $('#inventoryactionname').textContent=action==='sell'?row.item.name:`${row.item.name}を捨てますか？`;
 $('#inventoryquantitylabel').hidden=row.count===1;
 $('#inventoryquantity').innerHTML=Array.from({length:row.count},(_,n)=>`<option value="${n+1}">${n+1}</option>`).join('');
 $('#inventoryquantity').value='1';
 $('#inventoryactionconfirm').textContent=action==='sell'?'売却する':'捨てる';
 updateInventoryAction();$('#inventoryactiondialog').showModal();return true;
}
function updateInventoryAction(){
 if(!inventoryAction)return;
 const {action,row}=inventoryAction,count=Number($('#inventoryquantity').value);
 const valid=Number.isInteger(count)&&count>=1&&count<=row.count;
 $('#inventoryactionconfirm').disabled=!valid;
 $('#inventoryactiontotal').hidden=action!=='sell';
 $('#inventoryactiontotal').textContent=action==='sell'&&valid?`合計 ${row.item.sell*count} G（単価 ${row.item.sell} G × ${count}）`:'';
}
function closeInventoryAction(){inventoryAction=null;$('#inventoryactiondialog').close()}
function confirmInventoryAction(){
 const pending=inventoryAction;if(!pending)return;
 const {action,target}=pending,{i,slot}=target,count=Number($('#inventoryquantity').value);
 // Recheck the owner and inventory as well as scene/equipment guards at confirmation.
 if(currentItemTarget(target)){
  if(action==='sell')sell(i,slot,count);else discard(i,slot,count);
 }
 closeInventoryAction();
}
$('#itemchoicecancel').onclick=()=>{pendingItemChoice=null;$('#itemchoicedialog').close()};
$('#itemchoicedialog').addEventListener('close',()=>{if(!$('#itemchoicedialog').open)pendingItemChoice=null});
$('#itemchoiceconfirm').onclick=confirmItemChoice;
$('#inventoryquantity').onchange=updateInventoryAction;
$('#inventoryactioncancel').onclick=closeInventoryAction;
$('#inventoryactionconfirm').onclick=confirmInventoryAction;
$('#inventoryactiondialog').addEventListener('close',()=>{if(!$('#inventoryactiondialog').open)inventoryAction=null});
// 寺院の費用・成功率の上下限は本作の仕様。成功率は百分率で返す。
function templeCost(m){return m.status==='dead'?Math.min(100*m.level,25*m.level*m.level):m.status==='ash'?Math.min(250*m.level,60*m.level*m.level):m.status==='stone'?Math.min(150*m.level,40*m.level*m.level):0}
function templeChance(m){const vit=m.vit??10;return m.status==='dead'?Math.max(50,Math.min(95,50+3*vit)):m.status==='ash'?Math.max(40,Math.min(90,40+3*vit)):m.status==='stone'?100:0}
function templeRaise(id){
 if(s.area!=='town'||!idle())return false;
 const r=trainingRoster().find(r=>r.members.id===id);
 if(!r||!['dead','ash','stone'].includes(r.members.status))return false;
 const m=r.members,cost=templeCost(m),petrified=m.status==='stone';
 if(s.gold<cost)return false;
 s.gold-=cost;
 const success=petrified||Math.random()*100<templeChance(m);
 m.status=success?'ok':m.status==='dead'?'ash':'lost';
 const i=s.members.findIndex(m=>m.id===id),hp=success?m.maxHP:0;
 if(success){if(i>=0)s.mp[i]=m.maxMP;else r.mp=m.maxMP;}
 if(petrified){const ailments=freshAilments();if(i>=0)s.ailments[i]=ailments;else r.ailments=ailments;}
 if(i>=0)s.hp[i]=hp;else r.hp=hp;
 const result={id,name:m.name||CLASSES[m.job??0].name,success,status:m.status,cost,petrified};
 render();renderTemple(result);
 return result;
}
function renderTemple(result=null){
 $('#templegold').textContent=`金貨 ${s.gold} G`;
 if(result)$('#templenotice').textContent=result.petrified?`${result.name}の石化が解けた。HPが全快した。`:result.success?`${result.name}は蘇生した。HP・MPが全快した。`:`${result.name}の蘇生に失敗した。${result.status==='ash'?'灰になった。':'ロストした。'}`;
 const list=$('#templemembers');list.replaceChildren();
 const records=trainingRoster().filter(r=>['dead','ash','stone'].includes(r.members.status));
 if(!records.length){const p=document.createElement('p');p.textContent='蘇生が必要な冒険者はいません。';list.append(p)}
 for(const r of records){
  const m=r.members,row=document.createElement('div'),info=document.createElement('div'),name=document.createElement('b'),detail=document.createElement('small'),price=document.createElement('span'),button=document.createElement('button');
  row.className='shopitem';row.setAttribute('data-recruit-id',m.id);
  if(r===records[0])button.setAttribute('data-key-default','');
  name.textContent=m.name||CLASSES[m.job??0].name;
  detail.textContent=`${s.members.some(p=>p.id===m.id)?'パーティ':'控え'} · Lv.${m.level} · ${{dead:'死亡',ash:'灰',stone:'石化'}[m.status]} · 成功率 ${templeChance(m)}%`;
  price.textContent=`${templeCost(m)} G`;button.textContent=m.status==='stone'?'石化解除':'蘇生';
  button.disabled=s.area!=='town'||!idle()||s.gold<templeCost(m);
  button.onclick=()=>templeRaise(m.id);
  info.append(name,detail);row.append(info,price,button);list.append(row);
 }
}
$('#templeopen').onclick=()=>{if(s.area!=='town'||!idle())return;$('#templenotice').textContent='';renderTemple();$('#templedialog').showModal()};
$('#templeclose').onclick=()=>$('#templedialog').close();
function renderShop(){
 $('#shopgold').textContent=`金貨 ${s.gold} G`;
 if(shopPanel==='identify'){
  renderShopServiceList('identify',$('#shopidentifylist'));
  renderShopServiceList('uncurse',$('#shopuncurselist'));
  return;
 }
 if(!s.members.length)return;
 for(const tab of ['weapon','head','body','feet']){const button=$('#shoptab-'+tab),active=tab===shopTab;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1}$('#shopitems').setAttribute('aria-labelledby','shoptab-'+shopTab);let selected=+$('#shopmember').value||0;$('#shopmember').innerHTML=NAMES.map((name,i)=>`<option value="${i}">${name}</option>`).join('');$('#shopmember').value=String(selected);let i=+$('#shopmember').value||0;$('#shopitems').innerHTML=WEAPONS.filter(w=>w.shop!==false&&(w.part||'weapon')===shopTab&&canEquipJob(w,jobOf(i))).map(w=>`<div class="shopitem"><div><b>${w.name}</b><small>${itemDescription(w)}</small></div><span>${w.price} G</span><button data-buy="${w.id}" ${s.gold<w.price||usedSlots(s.inventory[i])>=10?'disabled':''}>購入</button></div>`).join('')}
function collectibleUnknownItems(recipient){
 const items=[];
 for(const member of s.members.keys()){
  if(member===recipient)continue;
  s.inventory[member].forEach((token,slot)=>{
   if(unidentified(token)&&!boundItem(token)&&!isEquipped(member,slot)){
    items.push({member,slot,token});
   }
  });
 }
 return items;
}
// 182: "回収して鑑定" is usable when something can be collected, or the bishop holds
// unidentified items of their own (even with all ten slots full).
function bishopBulkAvailable(i){
 if(!canBishopIdentify(i))return false;
 const inventory=s.inventory[i];
 return inventory.some(unidentified)||collectibleUnknownItems(i).some(({token})=>canAccept(inventory,token,10));
}
function openBishopBulk(){
 const i=inventoryMember;
 if(!$('#inventorydialog').open||!bishopBulkAvailable(i))return;
 pendingItemChoice={action:'bishopBulk',i,id:s.members[i].id};
 $('#itemchoiceprompt').textContent='謎のアイテムを回収し鑑定します。呪いに触れる可能性があります。実行しますか？';
 $('#itemchoiceconfirm').disabled=false;
 $('#itemchoicedialog').showModal();
}
// Collect in party/inventory order, then identify every unidentified bishop item in slot order once.
function bishopCollectAndIdentify(i){
 if(!bishopBulkAvailable(i))return false;
 const inventory=s.inventory[i],items=collectibleUnknownItems(i);
 const removedByMember=Array(s.members.length).fill(0);
 let collected=0;
 for(const {member,slot,token} of items){
  if(!canAccept(inventory,token,10))break;
  removeInventorySlot(member,slot-removedByMember[member]);
  removedByMember[member]++;
  inventory.push(token);
  collected++;
 }
 const remaining=items.length-collected;
 let identified=0,tooLow=0,bound=0;
 // Identification and binding rewrite tokens in place, so slot indices stay stable.
 for(let slot=0;slot<inventory.length;slot++){
  if(!unidentified(inventory[slot]))continue;
  const result=bishopIdentifySlot(i,slot);
  if(result.identified)identified++;else tooLow++;
  if(result.contact)bound++;
 }
 const parts=[];
 if(collected)parts.push(`${collected}個回収`);
 if(identified)parts.push(`鑑定完了${identified}個`);
 if(tooLow)parts.push(`レベル不足${tooLow}個`);
 if(bound)parts.push(`呪い拘束${bound}個`);
 if(remaining)parts.push(`枠不足で${remaining}個残留`);
 const message=parts.join('／');
 s.logs.unshift(message);s.logs=s.logs.slice(0,30);render({logPrepended:true});
 return message;
}
function confirmBishopBulk({i,id}){
 // A stale prompt (another member, reordered party, closed inventory) does nothing.
 if(!$('#inventorydialog').open||inventoryMember!==i||s.members[i]?.id!==id)return;
 const message=bishopCollectAndIdentify(i)||'所持品・所持金・状態を確認してください。';
 renderInventory();
 if($('#shopdialog').open)renderShop();
 $('#inventorynotice').textContent=message;
}
$('#inventorycollect').onclick=openBishopBulk;
function renderInventory(){
 const i=inventoryMember,inventory=s.inventory[i],rows=itemRows(inventory),canIdentify=canBishopIdentify(i);
 const slots=usedSlots(inventory),collect=$('#inventorycollect');
 $('#itemboxopen').hidden=s.area!=='town';$('#itemboxopen').disabled=s.area!=='town'||!idle();
 collect.hidden=jobOf(i)!==7;
 collect.disabled=!bishopBulkAvailable(i);
 $('#inventorytitle').textContent=`${NAMES[i]}のアイテム ${slots}/10`;
 $('#inventorynotice').textContent='';
 renderEquipmentSummary(i);renderTransfer(i);
 $('#inventoryslots').innerHTML=Array.from({length:10},(_,index)=>{
  const row=rows[index],slot=row?.slot,w=row?.item;
  let content='<span>—</span>';
  if(w){
   const equipped=isEquipped(i,slot),bound=boundItem(row.id);
   const lock=lockedPart(i,w),reason=lock?' title="'+CURSE_LOCK+'"':'';
   let use='';
   if(w.kind==='medicine')use=`<button data-use-medicine="${slot}" ${!canChooseMedicine(i)?'disabled':''}>使う</button>`;
   else if(w.unknown||canEquipJob(w,jobOf(i))||equipped)
    use=`<button data-equip="${slot}"${reason} ${lock||(equipped&&!w.part)?'disabled':''}>${equipped?w.part?'外す':'装備中':'装備'}</button>`;
   const guard=bound?'disabled title="'+CURSE_LOCK+'"':!idle()||equipped?'disabled':'';
   const remove=s.area==='town'?`<button data-sell="${slot}" ${guard}>${bound?'売却不可':'売却 '+w.sell+' G'}</button>`:
    `<button data-discard="${slot}" ${guard}>捨てる</button>`;
   const identify=canIdentify&&w.unknown?`<button data-inventory-identify="${slot}">鑑定</button>`:'';
   content=`<div class="slotmain"><b>${itemRowName(row)}</b><p>${itemDescription(w)}</p></div>${use}${identify}${remove}`;
  }
  return `<div class="slot"><small>${index+1}</small>${content}</div>`;
 }).join('');
}
function openInventory(i){if(!idle())return;inventoryMember=i;renderInventory();$('#inventorydialog').showModal()}
// The box is shared by the party; slots always refer to the unfiltered arrays.
let itemBoxTab='weapon';
const ITEM_BOX_TABS=['weapon','head','body','feet','medicine'];
function itemBoxCategory(w){return w.kind==='medicine'?'medicine':(w.part||'weapon')}
function depositItem(i,slot){
 if(s.area!=='town'||!idle()||!Number.isInteger(slot)||slot<0||!s.inventory[i]?.[slot]||boundItem(s.inventory[i][slot])||isEquipped(i,slot))return false;
 if(!canAccept(s.itemBox,s.inventory[i][slot],100)){renderItemBox('ボックスがいっぱいです（100/100）。');return false}
 const id=s.inventory[i][slot];
 removeInventorySlot(i,slot);
 s.itemBox.push(id);
 render();renderInventory();renderItemBox('預けました。');return true;
}
function withdrawItem(i,slot){
 if(s.area!=='town'||!idle()||!s.inventory[i]||!Number.isInteger(slot)||slot<0||!s.itemBox[slot]||boundItem(s.itemBox[slot]))return false;
 if(!canAccept(s.inventory[i],s.itemBox[slot],10)){renderItemBox('所持品がいっぱいです（10/10）。');return false}
 const [id]=s.itemBox.splice(slot,1);s.inventory[i].push(id);
 render();renderInventory();renderItemBox('取り出しました。');return true;
}
function renderItemBox(notice=''){
 const i=inventoryMember;
 $('#itemboxcapacity').textContent=`ボックス ${usedSlots(s.itemBox)}/100 · ${NAMES[i]}の所持 ${usedSlots(s.inventory[i])}/10`;
 $('#itemboxnotice').textContent=notice;
 for(const tab of ITEM_BOX_TABS){
  const button=$('#itemboxtab-'+tab),active=tab===itemBoxTab;
  button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
 }
 const body=$('#itemboxbody');body.setAttribute('aria-labelledby','itemboxtab-'+itemBoxTab);body.replaceChildren();
 for(const fromBox of [false,true]){
  const group=document.createElement('section'),heading=document.createElement('h3');
  group.setAttribute('data-itembox-group',fromBox?'box':'inventory');
  heading.textContent=fromBox?'ボックス':`${NAMES[i]}の所持品`;group.append(heading);
  let count=0;
  itemRows(fromBox?s.itemBox:s.inventory[i]).forEach(entry=>{
   const {id,slot,item:w}=entry;
   if((w?itemBoxCategory(w):'weapon')!==itemBoxTab)return;
   count++;
   const row=document.createElement('div'),name=document.createElement('span'),button=document.createElement('button');
   const equipped=!fromBox&&isEquipped(i,slot);
   row.className='itembox-row';name.textContent=itemRowName(entry)+(equipped?'（装備中）':'');
   button.textContent=fromBox?'取り出す':'預ける';
   button.setAttribute(fromBox?'data-itembox-withdraw':'data-itembox-deposit',String(slot));
   button.disabled=boundItem(id)||equipped||s.area!=='town'||!idle();
   if(boundItem(id))button.title=CURSE_LOCK;else if(equipped)button.title='装備中のアイテムは預けられません。';
   button.onclick=()=>fromBox?withdrawItem(i,slot):depositItem(i,slot);
   row.append(name,button);group.append(row);
  });
  if(!count){const empty=document.createElement('p');empty.textContent='アイテムはありません。';group.append(empty)}
  body.append(group);
 }
}
function openItemBox(){
 if(s.area!=='town'||!idle()||!s.members[inventoryMember])return;
 itemBoxTab='weapon';renderItemBox();$('#itemboxbody').scrollTop=0;$('#itemboxdialog').showModal();
}
$('#itemboxopen').onclick=openItemBox;
$('#itemboxclose').onclick=()=>$('#itemboxdialog').close();
for(const tab of ITEM_BOX_TABS)$('#itemboxtab-'+tab).onclick=()=>{itemBoxTab=tab;renderItemBox();$('#itemboxbody').scrollTop=0};
function target(turn=0){const d=((s.dir||0)+turn+4)%4;const dx=[0,1,0,-1][d],dy=[-1,0,1,0][d];const x=s.pos%size()+dx,y=(s.pos/size()|0)+dy;return cellIndex(x,y)}
function move(action){if(allyTargetPick||currentChest()||s.area!=='dungeon'||s.pendingStairs||s.pendingElevator||logBusy()||s.done||s.enemy||s.pendingBoss||s.pendingFountain)return;if(action==='left'||action==='right'){s.dir=(s.dir+(action==='left'?3:1))%4;render();return}let i=target(({back:2,strafeLeft:-1,strafeRight:1})[action]??0);if(i<0){log('外壁が行く手を塞いでいる。');render();return}mode='move';cell(i,action)}
function flag(i){if(allyTargetPick||currentChest()||s.area!=='dungeon'||s.pendingStairs||s.pendingElevator||logBusy()||s.done||s.enemy||s.pendingBoss||s.pendingFountain||i<0)return;let c=s.cells[i];if(isWall(c)){log('壁には旗を立てられない。');render();return}if(c.open){log('探索済みの部屋には旗を立てられない。');render();return}c.flag=c.flag?false:(s.flagKind||'power');render()}
// Environment colors only; green preserves the existing view.
const SCENE_PALETTES={
  green:{ceiling:'#121914',back:'#2d382d',floor:'#202722',current:'#3b493c',numbered:'#34413a',open:'#202722',door:'#151f1b',line:'#46513f',symbol:'#d6d9c9',guardian:'#231b18',guardianLine:'#b58663',faceSymbol:'#e8d2a2',corridorLine:'#829079'},
  blue:{ceiling:'#101623',back:'#232c42',floor:'#1b2334',current:'#2e3c5c',numbered:'#2a3852',open:'#1b2334',door:'#141b29',line:'#3d4f73',symbol:'#d3dcee',guardian:'#1d1a24',guardianLine:'#7d86b5',faceSymbol:'#d3dcee',corridorLine:'#3d4f73'},
  yellow:{ceiling:'#171408',back:'#38331e',floor:'#28241a',current:'#4a422a',numbered:'#443d27',open:'#28241a',door:'#1d1a10',line:'#5c5535',symbol:'#e8dfc3',guardian:'#241d12',guardianLine:'#b59a5e',faceSymbol:'#e8dfc3',corridorLine:'#5c5535'},
  orange:{ceiling:'#1a120b',back:'#3a2c1e',floor:'#2a2016',current:'#54402a',numbered:'#4d3b27',open:'#2a2016',door:'#201810',line:'#6b5136',symbol:'#eed9c3',guardian:'#26180f',guardianLine:'#c08d54',faceSymbol:'#eed9c3',corridorLine:'#6b5136'},
  red:{ceiling:'#1a0f10',back:'#3a2326',floor:'#2a1a1c',current:'#542e33',numbered:'#4d2a2f',open:'#2a1a1c',door:'#201214',line:'#6e3a40',symbol:'#ecc9c9',guardian:'#261214',guardianLine:'#bd7268',faceSymbol:'#ecc9c9',corridorLine:'#6e3a40'},
  purple:{ceiling:'#140f1d',back:'#2c2340',floor:'#211a30',current:'#41335c',numbered:'#3b2f52',open:'#211a30',door:'#191325',line:'#554573',symbol:'#ddd3ee',guardian:'#201226',guardianLine:'#9a7fc0',faceSymbol:'#ddd3ee',corridorLine:'#554573'},
};
let currentFloorTheme='green';
function face(i){const p=SCENE_PALETTES[currentFloorTheme];if(i<0||isWall(s.cells[i]))return {wall:true,fill:p.back,label:'壁',symbol:'',sub:''};let c=s.cells[i],symbol=c.open&&c.type==='elevator'?'E':c.open&&c.type==='boss'?'☠':c.open&&c.chest&&!c.chest.opened?'▣':c.open&&c.type==='down'?'⇩':c.open&&c.type==='stairs'?'⇧':c.open&&c.fountain?'✚':c.flag?'⚑':c.open?(c.spent?'×':String(num(i))):c.disarmed?'✓':c.safe?'✓':'？';return {color:c.flag?FLAG_COLORS[placedFlag(c)]:/^(?:[0-9]+|？)$/.test(symbol)?'#e8d2a2':p.faceSymbol,fill:c.open?p.current:c.safe?p.numbered:p.door,label:c.open?'探索済み':c.safe?'安全確認済み':'未探索',symbol,sub:c.disarmed?'罠を解除済み':c.spent?'作動済みの罠':c.flag?'旗あり':c.open?'周囲の罠の数':''}}
function sceneEnemyRow(g){
 const units=g.units.filter(e=>!e.rewarded);
 const ready=units.filter(enemyReady).length;
 return `<div>${g.index+1}：${enemyDisplay(g.units[0])} ×${units.length}(${ready})</div>`;
}
function enemySpriteSize(width,height,dpr){
 const target=Math.min(width*150/640,height*200/400*.95)*1.15;
 const snapped=Math.round(target*dpr/48)*48/dpr;
 return Math.abs(snapped-target)<=target*.15?snapped:target;
}
function updateEnemySpriteSize(){
 const el=$('#scene'),{width,height}=el.getBoundingClientRect();
 el.style.setProperty('--enemy-sprite-size',enemySpriteSize(width,height,globalThis.devicePixelRatio||1)+'px');
}
if(typeof ResizeObserver!=='undefined'){
 new ResizeObserver(updateEnemySpriteSize).observe($('#scene'));
 globalThis.addEventListener('resize',updateEnemySpriteSize);
}
$('#scene').addEventListener('error',event=>{
 if(!event.target.matches('img.enemy-sprite'))return;
 failedEnemySprites.add(event.target.getAttribute('src'));
 scene();
},true);

// The four input grays are uniformly spaced in sRGB.
$('#enemy-sprite-filters').innerHTML=Object.entries(SCENE_PALETTES).map(([theme,p])=>{
 const mid=theme==='green'?p.corridorLine:p.guardianLine;
 const channels=['R','G','B'].map((channel,i)=>{
  const value=parseInt(mid.slice(1+2*i,3+2*i),16)/255;
  return `<feFunc${channel} type="table" tableValues="${value*.1} ${value*.45} ${value} ${value*.4+.6}"/>`;
 }).join('');
 return `<filter id="enemy-${theme}" color-interpolation-filters="sRGB"><feComponentTransfer>${channels}</feComponentTransfer></filter>`;
}).join('');
function wallJoints(front,left,right,color){
 const side='M0 100L200 150M0 200H200M0 300L200 250M120 60V140M60 125V200M120 200V260M60 285V370';
 const lines=[
  front.wall?'<path d="M200 150H440M200 200H440M200 250H440M280 100V150M360 100V150M240 150V200M320 150V200M400 150V200M280 200V250M360 200V250M240 250V300M320 250V300M400 250V300"/>':'',
  left.wall?`<path d="${side}"/>`:'',
  right.wall?`<path transform="translate(640 0) scale(-1 1)" d="${side}"/>`:''
 ].join('');
 return lines?`<g class="wall-face" fill="none" stroke="${color}" stroke-width="2">${lines}</g>`:'';
}
function scene(){
 const p=SCENE_PALETTES[currentFloorTheme],combat=visibleCombat();
 const f=face(target()),l=face(target(-1)),r=face(target(1));
 if(combat){
  f.symbol='';
  for(const side of [l,r])if(/^\d+$/.test(side.symbol))side.symbol='';
 }
 const txt=(x,y,t,size,color=p.symbol)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="700">${t}</text>`;
 const panel=(v,x,size=58)=>v.symbol?txt(x,209,v.symbol,size,v.color):'';
 const groups=combat?enemyGroups(combat):[];
 const {sprites,frames}=drawEnemies(groups);
 const shade=combat?'<div class="combat-shade" aria-hidden="true"></div>':'';
 const guardian=!combat&&s.pendingBoss?`<rect x="200" y="90" width="240" height="170" rx="8" fill="${p.guardian}" stroke="${p.guardianLine}"/>${txt(320,196,'☠',55)}`:'';
 const list=combat?`<div class="scene-enemies" aria-label="敵の列">${groups.map(sceneEnemyRow).join('')}</div>`:'';
 const notice=encounterNotice?`<div class="encounter-notice" role="status">${encounterNotice}</div>`:'';
 $('#scene').innerHTML=`<svg viewBox="0 0 640 400" preserveAspectRatio="none" role="img" aria-label="正面：${f.label} ${f.symbol}、左：${l.label} ${l.symbol}、右：${r.label} ${r.symbol}">
  <path d="M0 0H640L440 100H200Z" fill="${p.ceiling}"/>
  <path d="M0 400H640L440 300H200Z" fill="${p.back}"/>
  <path d="M0 0L200 100V300L0 400Z" fill="${l.fill}"/>
  <path d="M640 0L440 100V300L640 400Z" fill="${r.fill}"/>
  <path d="M200 100H440V300H200Z" fill="${f.fill}"/>${wallJoints(f,l,r,p.line)}
  <g fill="none" stroke="${p.corridorLine}" stroke-width="1.5"><path d="M0 0L200 100H440L640 0M0 400L200 300H440L640 400M200 100V300M440 100V300"/></g>
  ${panel(l,96)}${panel(f,320,diagonalSight().some(i=>i>=0)?38:58)}${panel(r,544)}
  ${combat?'':txt(320,378,String(num(s.pos)),36,'#ffdf9e')}${distantSight(!!combat)}${frames}${guardian}
 </svg>${shade}${sprites}${list}${notice}`;
}
function mapZoneRadius(){
 if(s.floor!==6)return 3;
 let opened=0;
 for(const c of s.cells)if(explorable(c)&&c.open)opened++;
 if(opened<=11)return Infinity;
 if(opened<=51)return 6;
 if(opened<=82)return 3;
 if(opened<=92)return 1.5;
 return 0;
}
function inMapBlindZone(x,y,n,radius=3){
 const center=(n-1)/2;
 const dx=x-center,dy=y-center;
 return dx*dx+dy*dy<=radius*radius;
}
function floor5ZoneAt(i){
 const quadrant=(i>=6*12?2:0)+(i%12>=6?1:0);
 return s.floorZones?.[quadrant]??null;
}
function isMapBlind(radius=mapZoneRadius()){
 if(s.floor===5)return floor5ZoneAt(s.pos)==='blind';
 const n=size();
 return (s.floor===3||s.floor===6)&&radius>0&&inMapBlindZone(s.pos%n,Math.floor(s.pos/n),n,radius);
}
function isAntimagicZone(){
 if(s.floor===5)return floor5ZoneAt(s.pos)==='anti';
 const n=size();
 return s.floor===4&&inMapBlindZone(s.pos%n,Math.floor(s.pos/n),n);
}
function dispelAntimagicEffects(){
 if(!isAntimagicZone())return;
 s.milwaSteps=0;
 s.light=false;
 s.watchful=false;
 s.flagSight=false;
 s.teppeki=false;
}
function setPlayerPosition(pos){
 s.pos=pos;
 dispelAntimagicEffects();
}
function mapZoneFrame(i,n,frame,radius){
 const x=i%n,y=Math.floor(i/n);
 if(!inMapBlindZone(x,y,n,radius))return '';
 const wrap=wrapsFloor();
 let edges='';
 if((!wrap||y>0)&&!inMapBlindZone(x,y-1,n,radius))edges+=` ${frame}-top`;
 if((!wrap||x<n-1)&&!inMapBlindZone(x+1,y,n,radius))edges+=` ${frame}-right`;
 if((!wrap||y<n-1)&&!inMapBlindZone(x,y+1,n,radius))edges+=` ${frame}-bottom`;
 if((!wrap||x>0)&&!inMapBlindZone(x-1,y,n,radius))edges+=` ${frame}-left`;
 return edges?` ${frame}${edges}`:'';
}
function floor5ZoneFrame(i){
 const zone=floor5ZoneAt(i);
 if(!zone)return '';
 const frame=zone==='blind'?'zoneframe':'antiframe';
 const x=i%12,y=Math.floor(i/12);
 let edges='';
 if(y>0&&floor5ZoneAt(i-12)!==zone)edges+=` ${frame}-top`;
 if(x<11&&floor5ZoneAt(i+1)!==zone)edges+=` ${frame}-right`;
 if(y<11&&floor5ZoneAt(i+12)!==zone)edges+=` ${frame}-bottom`;
 if(x>0&&floor5ZoneAt(i-1)!==zone)edges+=` ${frame}-left`;
 return edges?` ${frame}${edges}`:'';
}
function syncMapBlindNotice(mapBlind=isMapBlind()){
 $('#mapblindnotice').hidden=!$('#mapdialog').open||!mapBlind;
}
function renderTownScreen(){
 const inTown=s.area==='town',showLibrary=inTown&&libraryOpen;
 const header=$('header');
 header.hidden=showLibrary;
 header.classList.toggle('in-dungeon',!inTown);
 $('#gametitle').hidden=!inTown;
 $('#statsopen').hidden=showLibrary;
 $('#town').hidden=!inTown||showLibrary;
 $('#emptyparty').hidden=showLibrary||!!s.members.length;
 $('#library').hidden=!showLibrary;
}
function render({settledPosition=true,logPrepended=false}={}){
 if(settledPosition){
  dispelAntimagicEffects();
  // Remember the front three cells even in a blind zone, before saving.
  // Floor generation in transit has not chosen the actual landing yet.
  if(s.area==='dungeon'&&!s.done&&s.floor===6){
   s.dir??=1;
   for(const i of [target(),...forwardDiagonals()])if(isWall(s.cells[i]))s.cells[i].wallSeen=true;
  }
 }
 const fountainDialog=$('#fountaindialog');
 if(s.pendingFountain&&!fountainDialog.open)fountainDialog.showModal();
 if(!s.pendingFountain&&fountainDialog.open)fountainDialog.close();
 currentFloorTheme=s.area==='town'||s.floor===1?'green':s.floor<=3?'blue':s.floor<=5?'yellow':s.floor<=7?'orange':s.floor<=9?'red':'purple';$('body').setAttribute('data-floor-theme',currentFloorTheme);let focusedAllyTarget=document.activeElement?.dataset?.allyTarget;ensureProfile();renderElevatorDialogs();$('#clearresult').hidden=s.area!=='dungeon'||!s.clearNotice||s.done||logBusy()||!!visibleCombat();$('#cleartown').disabled=!idle();$('#clearchestnotice').hidden=!currentChest();$('#clearedmark').hidden=!s.cleared;$('#entrance').disabled=!s.members.length;$('#blacksmith').disabled=!s.members.length;renderFlags();$('#board').style.gridTemplateColumns=`repeat(${size()},1fr)`;$('.maplocation').textContent=`地下${s.floor}階`;$('#maptitle').textContent=`地図（地下${s.floor}階）`;let shownHP=displayVitals?.hp||s.hp,shownMP=displayVitals?.mp||s.mp;s.dir??=1;s.commands??=['fight','fight','fight'];save();renderTownScreen();$('#dungeon').hidden=s.area==='town';$('#backtown').hidden=s.area==='town'||!s.done;$('#backtown').disabled=logBusy();if(escapeMapHold&&!logBusy())escapeMapHold=false;const mapCombat=!!visibleCombat()||escapeMapHold;if(mapCombat&&$('#mapdialog').open)$('#mapdialog').close();$('#maptoggle').hidden=s.area!=='dungeon'||mapCombat;if($('#statsdialog').open)renderStats();$('#status').textContent=`金貨 ${s.gold} G${s.relic&&s.guardianKilledThisRun?' / 秘宝 ✦':''}`;$('#party').innerHTML=(displayVitals?.members||s.members).map((m,i)=>{let n=m.name||CLASSES[m.job??i].name;return `<div class="card"><b>${n} <small>Lv.${shownMember(i).level}</small>${ailmentTags(i)}${(displayVitals?displayVitals.hiddenIds:s.enemy?.hiddenIds)?.includes(m.id)?'<span class="ailment-tag">潜伏</span>':''}</b><div class="hpbar ${shownHP[i]<=shownMember(i).maxHP/6?'low':''}" role="progressbar" aria-label="${n}のHP" aria-valuemin="0" aria-valuemax="${shownMember(i).maxHP}" aria-valuenow="${shownHP[i]}"><div class="hpfill" style="width:${shownHP[i]/shownMember(i).maxHP*100}%"></div><span class="hpvalue">${shownHP[i]}/${shownMember(i).maxHP}</span></div><div class="mpbar" role="progressbar" aria-label="${n}のMP" aria-valuemin="0" aria-valuemax="${shownMember(i).maxMP||1}" aria-valuenow="${shownMP[i]}"><div style="width:${shownMember(i).maxMP?shownMP[i]/shownMember(i).maxMP*100:0}%"></div><span>${shownMP[i]}/${shownMember(i).maxMP}</span></div></div>`}).join('');
 const radius=mapZoneRadius();
 const mapBlind=isMapBlind(radius);
 syncMapBlindNotice(mapBlind);
 const lit=hasLight();
 const frameClass=lit&&radius>0&&Number.isFinite(radius)?({3:'zoneframe',4:'antiframe',6:'zoneframe'})[s.floor]:undefined;
 const boardSize=size();
 const corpseCells=new Set(s.corpses.filter(c=>c.floor===s.floor).map(c=>c.cell));
 $('#board').innerHTML=s.cells.map((c,i)=>{
  const frame=lit&&s.floor===5?floor5ZoneFrame(i):frameClass?mapZoneFrame(i,boardSize,frameClass,radius):'';
  const wall=isWall(c)&&c.wallSeen;
  const openFountain=c.open&&c.fountain;
  return mapBlind
  ? `<button class="cell blind${frame}" data-i="${i}" aria-label="地図のマス"></button>`
  : `<button class="cell ${wall?'wall':c.open?'open':''} ${s.pos===i?'here':''} ${[target(),target(-1),target(1),...diagonalSight()].includes(i)?'in-view':''} ${c.open&&c.type==='boss'?'boss-cell':''}${frame}" data-i="${i}"  aria-label="${(i/size()|0)+1}行${i%size()+1}列 ${s.pos===i?'現在地 ':''}${corpseCells.has(i)?'遺体 ':''}${c.open&&c.type==='elevator'?'昇降機 ':''}${openFountain?'命の泉 ':''}${wall?'壁':c.open?'周囲の罠'+num(i):c.flag?FLAG_NAMES[placedFlag(c)]:'未探索'}${s.flagSight&&s.pos===i?'、周囲の旗'+flagSightCount()+'本':''}">${s.pos===i?`<svg class="direction-marker" viewBox="0 0 40 40" aria-hidden="true"><polygon points="20,3 34,35 6,35" transform="rotate(${s.dir*90} 20 20)" fill="#d7b881" fill-opacity=".12" stroke="#d7b881" stroke-width="1.5" stroke-linejoin="round"/></svg>`:''}<span class="cell-number" style="${c.flag?'color:'+FLAG_COLORS[placedFlag(c)]:''}">${wall?'':corpseCells.has(i)?'🦴':s.pos===i?(openFountain?'✚':num(i)):c.open?(c.type==='elevator'?'E':c.type==='boss'?'☠':c.chest&&!c.chest.opened?'▣':c.type==='down'?'⇩':c.type==='stairs'?'⇧':openFountain?'✚':c.spent?'×':num(i)):c.flag?'⚑':c.safe?'✓':''}</span>${s.flagSight&&s.pos===i?`<span class="flag-sight-count">${flagSightCount()}</span>`:''}</button>`;
 }).join('');
 $('#log').replaceChildren(...s.logs.map(t=>{let d=document.createElement('div');d.innerHTML=coloredLog(t);return d}));
 if($('#logdialog').open)syncLogDialog({logPrepended});
 $('#bosschoice').hidden=!s.pendingBoss&&!s.pendingStairs;$('#bossyes').textContent=s.pendingBoss?'戦う':'はい';$('#bossno').textContent=s.pendingBoss?(sharedStairs()?'上り階段':'戻る'):'いいえ';$('#bossyes').disabled=logBusy();$('#bossno').disabled=logBusy();let combat=visibleCombat();$('.controls').hidden=!!combat||!!s.enemy;$('#battle').hidden=!combat;$('#commandreviewpopup').hidden=true;if(combat){$('#battle').innerHTML=`<div id="commandentry"></div>`;renderCommandEntry()}$('#frontflag').disabled=!!allyTargetPick||!!currentChest()||s.area!=='dungeon'||!!s.pendingStairs||s.pendingElevator||logBusy()||s.done||!!s.enemy||!!s.pendingBoss||s.pendingFountain||target()<0;document.querySelectorAll('[data-action]').forEach(b=>b.disabled=!!allyTargetPick||!!currentChest()||s.area!=='dungeon'||!!s.pendingStairs||s.pendingElevator||logBusy()||s.done||!!s.enemy||!!s.pendingBoss||s.pendingFountain);$('#chestactions').hidden=!currentChest()||!!s.enemy||!!visibleCombat()||logBusy()||s.done;const chestOpener=thiefMember();$('#chestthief').hidden=chestOpener<0;if(chestOpener>=0)$('#chestthief').textContent=memberClass(chestOpener).name+'が調べて開ける';$('#chestthief').disabled=logBusy();$('#chestcalfo').hidden=calfoCaster()<0;$('#chestcalfo').disabled=logBusy();$('#chestopen').disabled=logBusy();$('#chestabandon').disabled=logBusy();$('#statsopen').disabled=!!allyTargetPick;$('#maptoggle').disabled=!!allyTargetPick;renderAllyTargetPick(focusedAllyTarget);scene()}
function syncLogDialog({showLatest=false,logPrepended=false}={}){
 const body=$('#logdialogbody'),scrollTop=body.scrollTop;
 const rows=Array.from($('#log').children,row=>row.cloneNode(true));
 body.replaceChildren(...rows);
 if(showLatest||scrollTop<=1){
  body.scrollTop=0;
  return;
 }
 // Keep the same history in view when a row is inserted above it.
 const addedHeight=logPrepended?rows[0].getBoundingClientRect().height:0;
 body.scrollTop=scrollTop+addedHeight;
}
$('#log').onclick=()=>{
 const dialog=$('#logdialog');
 if(dialog.open)return;
 dialog.showModal();
 syncLogDialog({showLatest:true});
};
$('#logclose').onclick=()=>$('#logdialog').close();
$('#logdialog').onclick=e=>{
 const dialog=e.currentTarget;
 if(e.target!==dialog)return;
 const {left,top,right,bottom}=dialog.getBoundingClientRect();
 if(e.clientX<left||e.clientX>=right||e.clientY<top||e.clientY>=bottom)dialog.close();
};
$('#activespells').onclick=()=>{renderActiveSpells();$('#activespelldialog').showModal()};
$('#activespellclose').onclick=()=>$('#activespelldialog').close();
$('#statsopen').onclick=e=>{if(allyTargetPick){if(e)partyTargetEvent(e);return}renderStats();$('#statsdialog').showModal()};$('#party').onclick=$('#statsopen').onclick;$('#party').onkeydown=e=>{if(globalThis.KeyNav||e.ctrlKey||e.altKey||e.metaKey)return;if(partyTargetEvent(e))return;if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#statsopen').onclick()}};$('#statsclose').onclick=()=>$('#statsdialog').close();$('#statsbody').onclick=e=>{let disarm=e.target.closest('[data-stat-disarm]');if(disarm){$('#statsdialog').close();thiefDisarm(+disarm.dataset.statDisarm);return}let b=e.target.closest('[data-stat-inventory]');if(b)openInventory(+b.dataset.statInventory);let cast=e.target.closest('[data-stat-cast]');if(cast)openMagic(+cast.dataset.statCast)};$('#maptoggle').onclick=()=>{if(visibleCombat()||escapeMapHold)return;$('#mapdialogbody').append($('#mappanel'));$('#mapdialog').showModal();syncMapBlindNotice()};$('#mapclose').onclick=()=>$('#mapdialog').close();$('#mapdialog').addEventListener('close',()=>{syncMapBlindNotice();$('#mapdock').append($('#mappanel'))});
$('#bossyes').onclick=()=>s.pendingStairs?answerStairs(true):answerBoss(true);$('#bossno').onclick=()=>s.pendingStairs?answerStairs(false):answerBoss(false);$('#board').onclick=e=>{let b=e.target.closest('[data-i]');if(b)flag(+b.dataset.i)};document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>move(b.dataset.action));$('#frontflag').onclick=()=>flag(target());
$('#party').onchange=e=>{if(!e.target.matches('input[data-person]')||logBusy()||!s.enemy)return;s.commands[+e.target.dataset.person]=e.target.value;render()};
$('#cleartown').onclick=enterTown;$('#backtown').onclick=enterTown;$('#entrance').onclick=enterDungeon;$('#blacksmith').onclick=()=>{if(!s.members.length)return;shopTab='weapon';showShopPanel('trade');$('#shopdialog').showModal()};$('#shopclose').onclick=()=>$('#shopdialog').close();$('#inventoryclose').onclick=()=>$('#inventorydialog').close();$('#shopmember').onchange=()=>renderShop();$('#shopitems').onclick=e=>{let b=e.target.closest('[data-buy]');if(b)buy(b.dataset.buy,+$('#shopmember').value)};$('#shopinventory').onclick=()=>openInventory(+$('#shopmember').value);$('#inventoryslots').onclick=e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.useMedicine!==undefined)openMedicine(inventoryMember,+b.dataset.useMedicine);if(b.dataset.equip!==undefined)equip(inventoryMember,+b.dataset.equip);if(b.dataset.inventoryIdentify!==undefined)openItemChoice('bishop',itemTarget(inventoryMember,+b.dataset.inventoryIdentify));if(b.dataset.sell!==undefined)openInventoryAction('sell',inventoryMember,+b.dataset.sell);if(b.dataset.discard!==undefined)openInventoryAction('discard',inventoryMember,+b.dataset.discard)};
try{s=restoreRoster(JSON.parse(localStorage.getItem('ash-v1')))}catch{}if(s&&(!Array.isArray(s.members)||['hp','mp','inventory','equipped','armor','ailments'].some(k=>!Array.isArray(s[k]))))s=null;if(!s||!s.cells||![64,100,144].includes(s.cells.length)){fresh();s.area='town';s.logs=[];render()}else{if(s.enemy&&!Array.isArray(s.enemy.units))s.enemy=null;if(s.enemy)initEnemySpellState();ensureProfile();restoreBattleCommands();s.guardiansDefeated??=[];s.guardiansDefeated=[...new Set(s.guardiansDefeated)].sort((a,b)=>a-b);if(s.relic&&s.done){s.done=false;s.cells[s.boss].type=s.floor<MAX_FLOOR?'down':''}s.guardianKilledThisRun??=!!s.relic;if(s.floor<MAX_FLOOR&&(s.guardiansDefeated||[]).includes(s.floor)&&s.cells[s.boss].type==='boss'){s.cells[s.boss].type='down';s.relic=true}if(s.cells[s.start].type!=='boss'&&s.cells[s.start].type!=='down')s.cells[s.start].type='stairs';for(let c of s.cells){if(c.open&&c.trap){c.trap=false;c.spent=true}}if(s.area==='town'&&!s.defeatPending){const carried=s.members.filter(m=>m.status!=='ok').map(m=>({id:m.id,name:m.name||CLASSES[m.job??0].name,status:m.status}));if(carried.length){s.templeReport=carried.map(({name,status})=>({name,status}));removeFromParty(carried.map(x=>x.id));s.levelReport=[];s.templeReportFromLoad=true;save()}autoReorderParty('load')}render();if(s.area==='town'&&s.templeReport?.length)showTempleCarryReport()}
if(s.defeatPending)finishDefeat();

for(const id of ['mapdialog','statsdialog','leveldialog']){const d=$('#'+id);d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})}

function isEquipped(i,slot){return s.equipped[i]===slot||Object.values(s.armor[i]).includes(slot)}
function effectiveAC(i){return memberClass(i).ac-Object.values(s.armor[i]||{}).reduce((n,k)=>n+(weapon(s.inventory[i]?.[k])?.ac||0),0)-Math.max(s.teppeki?2:0,s.enemy?.partyAC||0)+(s.enemy?.partyACPenalty||0)}
$('#saveexport').onclick=exportSaveData;
$('#saveimport').onclick=()=>{if(idle()){clearSaveImport();$('#savefileinput').click()}else $('#savenotice').textContent='操作が終わってから読み込んでください。'};
$('#savefileinput').onchange=()=>importSaveFile($('#savefileinput').files[0]);
$('#importcancel').onclick=()=>{clearSaveImport();$('#importdialog').close()};
$('#importdialog').addEventListener('close',()=>{if(!$('#importdialog').open)clearSaveImport()});
$('#keysettingsdialog').addEventListener('close',()=>{if(!$('#keysettingsdialog').open)clearSaveImport()});
$('#importconfirm').onclick=confirmSaveImport;
$('#resetopen').onclick=()=>$('#resetdialog').showModal();$('#resetcancel').onclick=()=>$('#resetdialog').close();$('#resetconfirm').onclick=()=>{s=null;fresh();s.area='town';s.hp=s.members.map(m=>m.maxHP);s.mp=s.members.map(m=>m.maxMP);$('#resetdialog').close();render()};

function visibleAilments(i){let a=(displayVitals?.ailments||s.ailments)[i]||{},hp=(displayVitals?.hp||s.hp)[i],status=shownMember(i).status,label={dead:'死亡',ash:'灰',lost:'ロスト',stone:'石化'}[status];return label?[[status,label]]:hp<=0?[['dead','死亡']]:[[a.poison,'poison','毒'],[a.paralysis>0,'paralysis','麻痺'],[a.sleep>0,'sleep','睡眠'],[a.silence>0,'silence','沈黙'],[a.fear>0,'fear','恐怖']].filter(([active])=>active).map(([,kind,label])=>[kind,label])}
function ailmentLabel(i){return visibleAilments(i).map(([,label])=>label).join('・')||'正常'}
function ailmentTags(i){return visibleAilments(i).map(([kind,label])=>`<span class="ailment-tag ailment-${kind}">${label}</span>`).join('')}
function afflict(i,type){
 if(!activeMember(i))return;
 if(!['poison','paralysis','stone','silence','fear'].includes(type)){console.warn('Unknown ailment type:',type);return}
 displayVitals??=snapshotVitals();
 if(sacrificeBeforeAilment(i,type))return;
 if(['stone','fear','paralysis'].includes(type))leaveHiding(i);
 if(type==='stone'){s.members[i].status='stone';s.ailments[i]=freshAilments();log(`${NAMES[i]}は石になった。`);return}
 if(type==='fear'){s.ailments[i].fear=3;log(`${NAMES[i]}は恐怖に怯えた。`);return}
 if(type==='silence'){s.ailments[i].silence=3;log(`${NAMES[i]}は沈黙した。`);return}
 if(type==='poison')s.ailments[i].poison=true;else if(type==='paralysis')s.ailments[i].paralysis=4;
 if(type==='poison'||type==='paralysis')log(`${NAMES[i]}は${type==='poison'?'毒':'麻痺'}に侵された。`);
}
// Silence counts completed combat turns, independently of poison ticks at turn start.
function tickBattleSilence(){
 if(!s.enemy)return;
 for(let i=0;i<s.members.length;i++)if(s.ailments[i].silence>0){
  s.ailments[i].silence--;
  if(s.ailments[i].silence===0)log(`${NAMES[i]}の沈黙が解けた。`);
 }
}
function clearBattleSilence(){for(const a of s.ailments)a.silence=0}
// Fear follows the same completed-turn boundaries as silence.
function tickBattleFear(){
 if(!s.enemy)return;
 for(let i=0;i<s.members.length;i++)if(s.ailments[i].fear>0){
  s.ailments[i].fear--;
  if(s.ailments[i].fear===0)log(`${NAMES[i]}は落ち着きを取り戻した。`);
 }
}
function clearBattleFear(){for(const a of s.ailments)a.fear=0}
function tickBattleSleep(){
 if(!s.enemy)return;
 for(let i=0;i<s.members.length;i++){
  const a=s.ailments[i];
  if(activeMember(i)&&a.sleep>0&&Math.random()<Math.min(50,10*s.members[i].level)/100){
   a.sleep=0;
   log(`${NAMES[i]}は目を覚ました。`);
  }
 }
}
function finishBattleTurn(){
 if(!s.enemy)return;
 tickBattleSilence();tickBattleFear();tickBattleSleep();
 for(const group of enemyGroups()){
  let recovered=false;
  for(const e of group.units){
   const maxHP=e.maxHP??e.hp;
   if(!livingMonster(e)||e.hp>=maxHP)continue;
   const regen=enemyDefinition(e.id).regen;
   if(!regen)continue;
   e.hp=Math.min(maxHP,e.hp+regen);
   recovered=true;
  }
  if(recovered)log(`${enemyDisplay(group.units[0])}の列はHPが回復した。`);
 }
}
function tickAilments(logPoison=true){
 for(const id of s.members.map(m=>m.id)){
  const i=s.members.findIndex(m=>m.id===id),a=s.ailments[i];
  if(!activeMember(i))continue;
  if(a.poison){s.hp[i]=Math.max(0,s.hp[i]-2);markDeaths();if(logPoison)log(`${NAMES[i]}は毒で2ダメージ。`);sacrificeAfterDamage(i);if(s.hp[i]===0)log(`${NAMES[i]}は毒で倒れた。`)}
  if(!activeMembers().length){defeat();return}
 }
 markDeaths();if(!activeMembers().length)defeat();else autoReorderParty('ailment-tick');
}
function currentChest(){let c=s.cells[s.pos]?.chest;return c&&!c.opened?c:null}
function triggerChestTrap(c){
 // 針のダメージ式と末尾の全滅判定・並び替えは triggerFloorTrap (traps.js) と意図的に対応。変更時は双方を確認・同期し、並び替え理由などの意図的な違いは保つ。
 if(c.trap==='none')return;log('罠だ！',{trap:true});let alive=activeMembers(),i=alive[Math.random()*alive.length|0];if(i===undefined)return;if(c.trap==='pitfall'){if(s.floor>=MAX_FLOOR){log('落とし穴の罠は不発に終わった。');return false}log('落とし穴の罠！ 一行は下の階へ落ちた。');delete s.cells[s.pos].chest;descendPitfall();return true}if(c.trap==='needle'){let damage=Math.max(1,Math.floor(dice(3,6,4).value*trapPower(s.floor)));s.hp[i]=Math.max(0,s.hp[i]-damage);markDeaths();log(`針の罠！ ${NAMES[i]}に${damage}ダメージ。`);sacrificeAfterDamage(i)}else{log((c.trap==='poison'?'毒':'麻痺')+'の罠！');afflict(i,c.trap)}if(!activeMembers().length)defeat();else autoReorderParty('chest-trap');return false}
function chestItemPool(floor){
 const cap=CHEST_LOOT.priceCap[floor-1]??CHEST_LOOT.priceCap.at(-1);
 const equipment=WEAPONS.filter(w=>w.drop===true||w.part);
 const pool=equipment.filter(w=>w.price<=cap);
 if(!pool.length)pool.push(equipment.reduce((a,b)=>a.price<=b.price?a:b));
 return pool.map(item=>({item,weight:1}));
}
function rewardChest(c){
 if(c.rewarded)return;
 c.rewarded=true;c.opened=true;s.gold+=c.gold*3;
 log(`宝箱を開けた。金貨${c.gold*3}枚を獲得。`);
 if(c.rewardVersion!==undefined){
  for(const id of c.items||[]){const w=WEAPONS.find(w=>w.id===id)||MEDICINES.find(w=>w.id===id);if(w)receiveLoot(w)}
 }else{
  // Only chests saved before rewardVersion use the former opening-time rolls.
  if(Math.random()<CHEST_LOOT.itemChance[s.floor-1])receiveLoot(weightedLoot(chestItemPool(s.floor)));
  dropMedicine();
 }
}
function openChest(){let c=currentChest();if(!c||logBusy()||s.enemy||s.done)return;fixChestTrap(c);c.opened=true;let fell=triggerChestTrap(c);if(!fell&&!s.done)rewardChest(c);render()}
$('#chestcalfo').onclick=()=>{let i=calfoCaster();if(i>=0&&!logBusy()){castMagic(i,'calfo',null);render()}};
$('#chestopen').onclick=()=>openChest(false);

function rememberFloor(){
 // 保存項目は floor, size, cells, start, boss, relic, guardianKilledThisRun, floorZones の8項目。追加時は tests/travel-characterization.cjs の保存項目の期待値も更新する。
 s.floors??={};s.floors[s.floor]={floor:s.floor,size:s.size,cells:structuredClone(s.cells),floorZones:s.floor===5?structuredClone(s.floorZones):null,start:s.start,boss:s.boss,relic:s.relic,guardianKilledThisRun:s.guardianKilledThisRun};}
// enterFloor: 現在階を保存し、移動先の階を復元または新規生成する。戻り値は新規生成なら true、保存済みの階の復元なら false。
function enterFloor(next,{keepLog}={}){
 rememberFloor();
 const floors=s.floors,scan=s.scan,saved=floors[next];
 if(saved){
  Object.assign(s,{floorZones:next===5?Array(4).fill(null):null},structuredClone(saved));
  s.area='dungeon';s.done=false;s.enemy=null;s.pendingBoss=null;s.pendingFountain=false;s.pendingStairs=false;
  return false;
 }
 const pending=keepLog?logQueue.slice():[];
 // The caller chooses the landing cell after generation.
 fresh(next,{settledPosition:false,initialLog:`地下${next}階に到着した。`});s.floors=floors;s.scan=scan;
 if(pending.length){logQueue.push(...pending);if(logTimer===null)logTimer=setTimeout(pumpLog,0)}
 return true;
}
function placeElevator(exclude=-1){if(!s.elevatorFloors.includes(s.floor))return;
 // Already generated 6F saves without walls retain the original placement pool.
 const hasRoom=s.floor===6&&s.cells.some(isWall);
 const eligible=i=>{const c=s.cells[i];return c&&c.type===''&&!c.trap&&!c.chest&&!c.fountain&&(!hasRoom||floor6RoomDistance(i)>2)&&!s.corpses.some(x=>x.floor===s.floor&&x.cell===i)&&i!==s.pos&&i!==s.start&&i!==s.boss};let pool=s.cells.map((_,i)=>i).filter(i=>eligible(i));if(s.floor===1)pool=pool.filter(i=>Math.max(Math.abs(i%size()-s.start%size()),Math.abs((i/size()|0)-(s.start/size()|0)))<=2);// If exclusion leaves no candidate after the floor distance limit, keep the legacy pool so the elevator is not lost.
const filtered=pool.filter(i=>i!==exclude);if(filtered.length)pool=filtered;if(!pool.length)return;const i=pool[Math.random()*pool.length|0];s.cells[i].type='elevator';s.cells[i].open=false;}
function checkElevatorUnlock(exclude=-1){if(s.elevatorFloors.includes(s.floor)||s.cells.some(c=>!c.open&&explorable(c)))return;s.elevatorFloors.push(s.floor);s.elevatorFloors.sort((a,b)=>a-b);placeElevator(exclude);const msg=s.floor===1?'昇降機が使えるようになった！ 昇降機（E）から解放した階へ移動できます。':`地下${s.floor}階に昇降機が止まるようになった。`;log(msg);s.elevatorNotice=msg;}
function travelElevator(n){
 if(!s.elevatorFloors.includes(n)||n===s.floor)return false;
 const generated=enterFloor(n);
 s.pos=s.cells.findIndex(c=>c.type==='elevator');
 if(s.pos<0){
  placeElevator();
  s.pos=s.cells.findIndex(c=>c.type==='elevator');
 }
 dispelAntimagicEffects();
 if(!generated)log(`地下${n}階に到着した。`);
 s.cells[s.pos].open=true;
 if(generated&&s.start!==s.pos)s.cells[s.start].open=false;
 s.clearNotice=false;s.pendingStairs=false;s.pendingElevator=false;
 revealHeadlight();render();return true;
}
function travelFloor(next,fromTown=false){if(!Number.isInteger(next)||next<1||next>MAX_FLOOR)return false;let previous=s.floor;if(next>previous&&!(fromTown&&s.floors?.[next])&&(next!==previous+1||(!(s.relic||((s.guardiansDefeated||[]).includes(s.floor)&&s.floor<MAX_FLOOR)))||s.cells[s.boss].type!=='down'||s.pos!==s.boss)){log('次の階層へ進むには守護者を倒す必要がある。');render();return false;}const generated=enterFloor(next);setPlayerPosition(fromTown||next>previous||!s.relic?s.start:s.boss);if(!generated&&!fromTown&&next!==previous)log(`地下${next}階に到着した。`);s.clearNotice=false;s.cells[s.pos].open=true;s.pendingStairs=false;revealHeadlight();render();}

function abandonChest(){if(logBusy()||s.enemy||!currentChest())return;delete s.cells[s.pos].chest;log('宝箱を放棄した。');render()}
$('#chestabandon').onclick=abandonChest;

function enemyAction(e,commandsById){
 const currentCommands=s.members.map(m=>commandsById.get(m.id));
 if(e.poison){e.hp=Math.max(0,e.hp-2);log(`${enemyDisplay(e)}は毒で2ダメージ。`);if(e.hp===0){killReward(e);return}}
 if(e.sleep>0&&Math.random()<Math.min(50,20*monsterLevel(e))/100){
  e.sleep=0;
  log(`${enemyDisplay(e)}は目を覚ました。`);
 }
 if(e.sleep>0)log(`${enemyDisplay(e)}は眠っている。`);
 else if(!monsterAction(e,currentCommands)){
  const d=enemyDefinition(e.id);
  for(let n=0;n<d.swings;n++){
   const alive=activeMembers(),front=alive.filter(i=>i<3),pool=d.rear||!front.length?alive:front;
   if(!pool.length)break;
   const exposed=pool.filter(i=>!isHidden(i)),targets=exposed.length?exposed:pool;
   const i=targets[Math.random()*targets.length|0];
   if(isHidden(i)){leaveHiding(i);log(`${enemyDisplay(e)}に${NAMES[i]}の潜伏が見破られた。`)}
   if(!hits(d.hit+levelHitBonus(e,i),effectiveAC(i))){log(`${NAMES[i]}は${enemyDisplay(e)}の攻撃をかわした。`);continue}
   monsterHurt(i,dice(...d.attack).value,currentCommands,enemyDisplay(e));if(s.hp[i]>0)monsterOnHit(e,i);
  }
 }
 if(activeMembers().length>0)autoReorderParty('enemy-action');
}
function enemyTurn(cmds){
 // Guard/flee commands belong to people even when a previous enemy moved them.
 const commandsById=new Map(s.members.map((m,i)=>[m.id,cmds[i]]));
 for(const e of s.enemy.units.filter(e=>e.hp>0)){
  if(!activeMembers().length)break;
  enemyAction(e,commandsById);
 }
 if(!activeMembers().length){defeat();return}
 if(!s.enemy.units.some(e=>e.hp>0))finishMonsterBattle();
}

function monsterLevel(e){return enemyDefinition(e.id).level}
function enemyAgility(e){return Math.min(18,6+Math.floor((monsterLevel(e)-1)/2))}
function agilityInitiativeBonus(agi){return agi<=3?-2:agi<=5?-1:agi<=8?0:agi<=12?1:agi<=15?2:3}
function combatActionOrder(){
 const entries=[...s.members.map((m,i)=>({side:'party',id:m.id,agi:memberAgility(i)})),...s.enemy.units.filter(e=>e.hp>0).map(e=>({side:'enemy',uid:e.uid,agi:enemyAgility(e)}))];
 for(const entry of entries)entry.key=(1+Math.floor(Math.random()*10))-agilityInitiativeBonus(entry.agi);
 // Array.sort is stable, preserving the original sequence after both tie-breaks.
 return entries.sort((a,b)=>a.key-b.key||b.agi-a.agi||(a.side===b.side?0:a.side==='party'?-1:1));
}
// Relative levels preserve the floor-tuned CSV hit values at the intended party level.
function levelHitBonus(e,i){return Math.max(-3,Math.min(3,Math.trunc((monsterLevel(e)-s.members[i].level)/3)))||0}
function escapeChance(){if(!s.enemy||s.enemy.boss||s.enemy.flagEffect?.bad)return 0;let party=s.members.reduce((a,m,i)=>{if(activeMember(i)&&!s.ailments[i].poison&&!s.ailments[i].paralysis){a.total+=m.level;a.count++}return a},{total:0,count:0}),enemies=s.enemy.units.reduce((a,e)=>{if(e.hp>0&&!e.sleep){a.total+=monsterLevel(e);a.count++}return a},{total:0,count:0});if(!party.count)return 10;let bonus=party.count===1?15:party.count===2?10:party.count===3?5:0,partyAverage=party.total/party.count,enemyAverage=enemies.count?enemies.total/enemies.count:0;return Math.max(10,Math.min(95,50+5*(partyAverage-enemyAverage)+bonus))}
var escapeMapHold=false;
function flee(){if(logBusy()||!s.enemy||s.done||s.enemy.boss||s.enemy.flagEffect?.bad)return;displayVitals=snapshotVitals();tickAilments();if(s.done){render();return}if(Math.random()*100<escapeChance()){let from=s.pos,to=s.enemy.escapeTo??s.previousPos??s.start;if(!adjacent(from,to)||isWall(s.cells[to])){to=around(from).find(i=>adjacent(from,i)&&!isWall(s.cells[i])&&s.cells[i].open&&!s.cells[i].trap)??from}clearBattleSilence();clearBattleFear();s.enemy=null;setPlayerPosition(to);s.previousPos=from;autoReorderParty('escape');escapeMapHold=true;log('逃走に成功。一歩前のマスへ戻った。')}else{s.enemy.hiddenIds=[];log('逃走に失敗！');if(s.enemy.initiative==='party')s.enemy.initiative='normal';else enemyTurn(s.members.map(()=>'flee'))}finishBattleTurn();render()}

magicUI();medicineUI();flagUI();partyUI();libraryUI();

function coloredLog(text){
 const foes=[...ENEMIES.flatMap(e=>[e.name,e.unknown]),'毒スライム','ゴーストナイト','オーク戦士','ゴヅメヅ'];
 const spells=MAGIC.map(x=>x.name);
 const itemNames=[...WEAPONS,...MEDICINES].map(x=>x.name);
 const plainPhrases=['麻痺・睡眠・沈黙・恐怖','沈黙が解けた'];
 const flagNames=Object.values(FLAG_NAMES);const names=[...plainPhrases,...itemNames,...foes,...NAMES,...spells,...flagNames].filter(Boolean).sort((a,b)=>b.length-a.length);
 const escape=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pattern=new RegExp(names.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')+'|\\d+(?:\\.\\d+)?(?:(?:・\\d+)*ダメージ|回復)','g');
 let result='',last=0;
 for(const match of text.matchAll(pattern)){
  const word=match[0],at=match.index;
  if(itemNames.includes(word)||plainPhrases.includes(word)){result+=escape(text.slice(last,at))+escape(word);last=at+word.length;continue}
  const kind=flagNames.includes(word)?'flag-'+Object.keys(FLAG_NAMES).find(k=>FLAG_NAMES[k]===word):foes.includes(word)?'enemy':NAMES.includes(word)?'ally':spells.includes(word)?'spell':word.endsWith('回復')?'heal':'damage';
  result+=escape(text.slice(last,at))+'<span class="log-'+kind+'">'+escape(word)+'</span>';last=at+word.length;
 }
 return result+escape(text.slice(last));
}
inventoryPartyUI();

$('#levelclose').onclick=()=>$('#leveldialog').close();
$('#templecarryok').onclick=()=>$('#templecarrydialog').close();$('#templecarrydialog').addEventListener('close',()=>{s.templeReport=[];save();if(s.templeReportFromLoad){delete s.templeReportFromLoad;save()}else showLevelReport()});

function renderElevatorDialogs(){
 if(s.area!=='dungeon'){s.pendingElevator=false;s.elevatorNotice=null;return}
 $('#elevatorpick img').style.filter=`url(#enemy-${currentFloorTheme})`;
 if(s.elevatorNotice&&!s.pendingFountain&&!logBusy()&&!s.enemy&&!visibleCombat()&&!s.done&&!$('#elevatordialog').open){$('#elevatormessage').textContent=s.elevatorNotice;s.elevatorNotice=null;$('#elevatordialog').showModal()}
 if(s.pendingElevator&&!$('#elevatorpick').open&&!$('#elevatordialog').open){renderElevatorPick();$('#elevatorpick').showModal()}
}
function renderElevatorPick(){const root=$('#elevatorchoices');root.replaceChildren();for(const n of s.elevatorFloors.filter(n=>n!==s.floor)){const b=document.createElement('button');b.textContent=`地下${n}階`;b.setAttribute('data-elevator-floor',n);if(!root.children.length)b.setAttribute('data-key-default','');b.onclick=()=>{ $('#elevatorpick').close();travelElevator(n)};root.append(b)}if(!root.children.length){const p=document.createElement('p');p.textContent='移動できる階はありません。';root.append(p)} }
$('#elevatorok').onclick=()=>$('#elevatordialog').close();$('#elevatorcancel').onclick=()=>$('#elevatorpick').close();$('#elevatorpick').addEventListener('click',e=>{if(e.target===$('#elevatorpick'))$('#elevatorpick').close()});$('#elevatorpick').addEventListener('close',()=>{if(s.pendingElevator){s.pendingElevator=false;render()}});

for(const panel of ['trade','identify'])$('#shoptab-'+panel).onclick=()=>showShopPanel(panel);
for(const tab of ['weapon','head','body','feet'])$('#shoptab-'+tab).onclick=()=>{shopTab=tab;renderShop()};
$('#shoppurchasedialog').addEventListener('cancel',e=>e.preventDefault());
