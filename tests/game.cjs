const vm=require('vm'),fs=require('fs');let timers=[],els={};const el=()=>({style:{},setAttribute(){},addEventListener(){},append(){},replaceChildren(){},classList:{toggle(){}},value:'0',showModal(){this.open=true},close(){this.open=false}});let ctx={crypto:require("node:crypto").webcrypto,structuredClone,document:{querySelector:k=>els[k]??=el(),querySelectorAll:()=>[],createElement:el,style:{},setAttribute(){},addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},setTimeout:f=>(timers.push(f),timers.length),clearTimeout(){timers=[]},Math:Object.create(Math),confirm:()=>true};vm.createContext(ctx);for(let f of ['weapons.js','monster-data.js','balance.js','spells.js','items.js','loot.js','flags.js','traps.js','combatui.js','party.js','monsters.js','recruits.js','library.js','game.js'])vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../dist',f),'utf8'),ctx);let run=s=>vm.runInContext(s,ctx),drain=()=>{let n=0;while(timers.length){timers.shift()();if(n++>100)throw Error('timer loop')}};run(`/* Hand-built fixture for the combat regression suite (formerly produced by the removed pre-roster save migration). New games start empty. */ function fixtureThreeMembers(){s.members=CLASSES.slice(0,3).map(c=>({level:1,xp:0,maxHP:c.hp,maxMP:c.mp,attack:c.attack,ac:c.ac}));s.mp=CLASSES.slice(0,3).map((c,i)=>i===1?Math.min(c.mp,(s.spell===undefined?c.mp:s.spell*SPELLS.blast.cost)):i===2?Math.min(c.mp,(s.heal===undefined?c.mp:s.heal*SPELLS.heal.cost)):0);if(s.area==='town')s.mp=s.members.map(m=>m.maxMP);delete s.spell;delete s.heal}function fixtureSixParty(){s.members.forEach((m,i)=>{m.job??=i;m.id??='member-'+i;m.name??=CLASSES[m.job].name});s.inventory=[['sword'],['staff'],['mace']];s.equipped=[0,0,0];s.armor=[{},{},{}];s.ailments=s.members.map(()=>freshAilments());s.members[0].name='戦士Ⅰ';for(let [job,name] of [[0,'戦士Ⅱ'],[0,'戦士Ⅲ'],[3,'盗賊']]){let c=CLASSES[job],id='member-'+s.members.length;s.members.push({id,job,name,level:1,xp:0,maxHP:c.hp,maxMP:c.mp,attack:c.attack,ac:c.ac});s.hp.push(c.hp);s.mp.push(c.mp);s.inventory.push([['sword','staff','mace','dagger'][job]]);s.equipped.push(0);s.armor.push({});s.ailments.push(freshAilments())}let order=[0,3,4,2,1,5];for(let key of PARTY_FIELDS)s[key]=order.map(i=>s[key][i]);s.partyVersion=1;resetPartyCommands();refreshNames()}s.hp=[32,24,26];fixtureThreeMembers();fixtureSixParty();ensureProfile();var sixInitial=structuredClone(s);for(let key of PARTY_FIELDS)s[key]=[0,4,3].map(i=>s[key][i]);s.members.forEach((m,i)=>{m.name=CLASSES[i].name;m.job=i});refreshNames();resetPartyCommands();`);run(`if(s.area!=='town'||s.inventory.some(a=>a.length!==1))throw Error('initial');s.gold=500;buy('longsword',0);if(s.gold!==440||s.inventory[0].length!==2)throw Error('buy');equip(0,1);if(equippedWeapon(0).id!=='longsword')throw Error('equip');sell(0,1);if(s.gold!==440)throw Error('sell equipped');sell(0,0);if(s.gold!==450||s.equipped[0]!==0)throw Error('sell');s.inventory[0]=Array(10).fill('longsword');buy('sword',0);if(s.gold!==450||s.inventory[0].length!==10)throw Error('capacity');enterDungeon();`);drain();run(`Math.random=()=>.4;var near=s.start%8<7?s.start+1:s.start-1;s.cells[near].type='';s.cells[near].trap=true;let old=num(s.start);cell(near);if(!s.cells[near].spent||s.cells[near].trap||num(s.start)!==old-1)throw Error('spent trap');`);drain();run(`cell(s.start);if(!s.pendingStairs)throw Error('stairs');`);drain();run(`answerStairs(false);if(s.pos!==s.start||s.pendingStairs)throw Error('stay');`);drain();run(`var near=s.start%8<7?s.start+1:s.start-1;cell(near);`);drain();run(`cell(s.start)`);drain();run(`answerStairs(true);if(s.area!=='town'||!s.hp.every((h,i)=>h===s.members[i].maxHP)||!s.mp.every((m,i)=>m===s.members[i].maxMP)||s.scan!==5)throw Error('town return heals ok members');let map=s.cells;enterDungeon();if(s.cells!==map)throw Error('map lost')`);drain();run(`s.hp=[10,10,10];castMagic(2,'dios',0);if(s.hp[0]<=10||s.hp[1]!==10||s.mp[2]!==13)throw Error('heal')`);drain();run(`Math.random=()=>.01;var near=s.start%8<7?s.start+1:s.start-1;cell(near);if(!s.enemy)throw Error('random encounter')`);drain();run(`s.enemy.units[0].hp=1;Math.random=()=>.99;s.inventory[0]=['sword'];s.equipped[0]=0;attack();`);drain();run(`if(!s.logs.some(t=>/^敵を倒した。(?:金貨[0-9]+枚を獲得。)?$/.test(t)))throw Error('victory log')`);console.log('PASS town loop, stairs yes/no, map persistence, buy/equip/sell/capacity, trap consumption, heal, random encounters, drops, combined log');run(`s.area='town';s.enemy=null;s.pendingBoss=null;s.pendingStairs=false;s.members.forEach((m,i)=>{m.status=i===0?'dead':i===1?'ash':'ok';m.level=1;m.xp=650});s.hp=[0,0,10];s.mp=[0,0,0];let deadMax=s.members[0].maxHP,ashMax=s.members[1].maxHP;s.gold=0;levelUp([2]);if(s.members[0].level!==1||s.members[1].level!==1||s.members[0].maxHP!==deadMax||s.members[1].maxHP!==ashMax||s.members[2].level<=1)throw Error('inn dead/ash level exclusion');s.members[0].status='ok';levelUp([0]);if(s.members[0].level<=1)throw Error('inn level after revival');s.members.forEach(m=>{m.level=1;m.xp=0;m.status='ok'});`);run(`var guardianSaved=structuredClone(s);s.area='dungeon';s.pendingBoss=null;s.pendingStairs=false;s.enemy=null;s.done=false;s.relic=false;s.logs=[];s.cells.forEach(c=>{c.open=false;c.flag=false});s.pos=s.boss%size()?s.boss-1:s.boss+1;s.cells[s.boss].type='boss';var guardianPrevious=s.pos;s.cells[s.pos].open=true;cell(s.boss);if(!s.pendingBoss||s.pendingBoss.previous!==guardianPrevious||logQueue.at(-1)?.text!=='階段の上に誰かが覆いかぶさっている。'||$('#bossyes').textContent!=='戦う'||$('#bossno').textContent!=='戻る')throw Error('guardian scene prompt');`);drain();run(`answerBoss(false);if(s.pos!==guardianPrevious||s.pendingBoss||logQueue.at(-1)?.text!=='戦闘を避け、一つ前の部屋へ戻った。')throw Error('guardian return');s.pendingStairs=true;render();if($('#bossyes').textContent!=='はい'||$('#bossno').textContent!=='いいえ')throw Error('stairs labels');s.pendingStairs=false;s=guardianSaved;render();`);drain();console.log('PASS guardian prompt scene, return, and stairs labels');
console.log('PASS inn skips dead/ash level-up and levels after revival');
drain();run(`
s.enemy=null;delete s.cells[s.pos].chest;s.members.forEach(m=>m.xp=650);s.hp=s.members.map(()=>7);s.mp=s.members.map(()=>0);if(s.members.some(m=>m.level!==1))throw Error('premature level');enterTown();if(s.members.some(m=>m.level<=1)||!s.hp.every((h,i)=>h===s.members[i].maxHP)||!s.mp.every((mp,i)=>mp===s.members[i].maxMP))throw Error('return must level and refill all ok members');if(!$('#leveldialog').open||!s.members.every((m,i)=>$('#levelreport').textContent.includes(NAMES[i]+' Lv.1 → '+m.level)))throw Error('return level report');if($('#innopen').onclick||$('#stable').onclick)throw Error('inn handlers remain');$('#leveldialog').close();let xp=s.members[0].xp,hp=s.members[0].maxHP;enterTown();s.done=true;enterDungeon();if(s.members[0].xp!==xp||s.members[0].maxHP!==hp)throw Error('new map stats');`);drain();run(`
Math.random=()=>.5;if(hits(3,3)||!hits(3,9))throw Error('AC direction');Math.random=()=>0;if(hits(100,9))throw Error('natural1');Math.random=()=>.999;if(!hits(-100,-10))throw Error('natural20');
s.enemy={boss:false,target:1,units:[{id:'slime',uid:0,hp:1000,rewarded:false},{id:'wolf',uid:1,hp:1,rewarded:false}]};s.commands=['fight','guard','guard'];var oldxp=s.members[0].xp;attack();if(!s.enemy||s.enemy.units[0].hp!==1000||s.enemy.units[1].hp!==0||s.members[0].xp!==oldxp||s.enemy.pendingXP!==14)throw Error('target or reward');`);drain();run(`var ex=s.members[0].xp;killReward(s.enemy.units[1]);if(s.members[0].xp!==ex)throw Error('double reward');s.enemy.units[0].hp=1000;s.mp[1]=2;s.magicPlans[1]={id:'halito',target:0};s.commands=['guard','spell','guard'];attack();if(s.mp[1]!==0||s.enemy.units[0].hp!==992)throw Error('spell MP damage');`);drain();run(`s.enemy=null;s.mp[2]=1;var before=s.hp.join();castMagic(2,'dios',0);if(s.hp.join()!==before||s.mp[2]!==1)throw Error('insufficient MP');s.area='dungeon';s.spell=2;s.heal=1;fixtureThreeMembers();s.enemy={boss:false,target:0,units:[{id:'skeleton',uid:0,hp:11,rewarded:false}]};ensureProfile();`);
console.log('PASS town return multi-level growth/report/full refill, persistence, AC, target selection, multiple enemies, reward once, MP spending and save compatibility');
drain();run(`s.enemy=null;s.pendingStairs=false;s.pendingBoss=null;s.gold=1000;enterTown();buy('helm',0);var k=s.inventory[0].length-1;equip(0,k);if(effectiveAC(0)!==4)throw Error('armor');sell(0,k);if(s.inventory[0][k]!=='helm')throw Error('equipped sale');equip(0,k);if(effectiveAC(0)!==6)throw Error('remove');fresh(2);if(s.cells.length!==100||size()!==10||s.floor!==2)throw Error('floor');if(enemyDefinition('poisonslime').name!=='有毒スライム')throw Error('enemy floor');fresh(3);if(s.cells.length!==144)throw Error('floor3');`);console.log('PASS armor equip/remove/sale guard, 10x10 and 12x12 floors and enemy scaling');
drain();run(`s.enemy=null;s.pendingStairs=false;s.done=false;s.cells[s.pos].chest={gold:7,opened:false,trap:'none'};s.scan=2;var oldgold=s.gold;Math.random=()=>.99;openChest(true);if(s.gold!==oldgold+21||currentChest())throw Error('safe chest');`);drain();run(`openChest(false);if(s.gold!==oldgold+21)throw Error('double chest');s.cells[s.pos].chest={gold:9,opened:false};s.scan=0;if(!currentChest())throw Error('new chest');s.hp=[32,24,26];afflict(0,'poison');tickAilments();if(s.hp[0]!==30)throw Error('poison');afflict(1,'paralysis');tickAilments();if(s.ailments[1].paralysis!==4)throw Error('paralysis must persist after tick');`);drain();run(`abandonChest()`);drain();run(`enterTown();if(s.ailments.some(a=>a.poison||a.paralysis))throw Error('town cure');`);console.log('PASS direct chest, once-only rewards, poison, paralysis, town cure');

const generationRandom=ctx.Math.random;ctx.Math.random=Math.random;
drain();run(`for(let floor of [1,2,3]){
  let expected=[9,15,23][floor-1],boardSize=6+floor*2,blockedPaths=0;
  if(trapCount(floor,boardSize)!==expected)throw Error('trap count formula');
  for(let trial=0;trial<1000;trial++){
    fresh(floor);
    if(s.cells.filter(c=>c.trap).length!==expected)throw Error('generated trap count');
    if([s.start,...around(s.start),s.boss].some(i=>s.cells[i].trap))throw Error('unsafe start area or guardian');
    // Explore both monotone choices: a greedy branch can miss the protected route.
    let reached=new Set([s.start]);
    for(const p of reached){
      let choices=[];
      if(p%size()!==s.boss%size())choices.push(p+(p%size()<s.boss%size()?1:-1));
      if((p/size()|0)!==(s.boss/size()|0))choices.push(p+(p<s.boss?size():-size()));
      for(const i of choices)if(!s.cells[i].trap)reached.add(i);
    }
    if(floor===1){if(!reached.has(s.boss))throw Error('trapped floor 1 guardian path');continue}
    if(!reached.has(s.boss))blockedPaths++;
  }
  if(floor>1&&blockedPaths===0)throw Error('guardian path protection remains above floor 1');
  console.log('PASS floor '+floor+': 1000 maps, maps without a trap-free monotone path: '+blockedPaths);
}`);ctx.Math.random=generationRandom;drain();console.log('PASS floor trap counts and safe start area/guardian on all floors; path protection only on floor 1');
drain();run(`s.enemy=null;s.pendingStairs=false;s.done=false;s.area='dungeon';fresh(1);s.scan=2;var firstStart=s.start;s.cells[5].flag=true;s.relic=true;s.cells[s.boss].type='down';s.pos=s.boss;travelFloor(2);var secondStart=s.start;s.cells[7].safe=true;if(s.cells.length!==100||s.scan!==2)throw Error('descend');travelFloor(1);if(s.start!==firstStart||!s.cells[5].flag||s.pos!==s.boss)throw Error('ascend persistence');s.relic=true;s.cells[s.boss].type='down';s.pos=s.boss;travelFloor(2);if(s.start!==secondStart||!s.cells[7].safe||s.pos!==s.start)throw Error('revisit');travelFloor(1);`);drain();run(`enterTown();enterDungeon();if(s.floor!==1||s.pos!==s.start)throw Error('town entrance');`);console.log('PASS floor round trips, exploration persistence, charge persistence and town entrance');

drain();run(`s.area='dungeon';s.cells[s.pos].chest={gold:100,opened:false};var chestPos=s.pos,chestGold=s.gold;move('forward');if(s.pos!==chestPos)throw Error('chest movement');abandonChest();if(currentChest()||s.gold!==chestGold)throw Error('abandon');`);drain();run(`if(s.cells[chestPos].chest)throw Error('chest remains');ensureProfile();`);console.log('PASS mandatory chest decision, abandonment without reward');
drain();run(`var escapeOriginalMembers=structuredClone(s.members),escapeOriginalHP=s.hp.slice(),escapeOriginalAilments=structuredClone(s.ailments);fresh(1);s.members=Array.from({length:6},(_,i)=>({...structuredClone(s.members[i%3]),level:1}));s.hp=Array(6).fill(20);s.ailments=Array.from({length:6},()=>({poison:false,paralysis:0}));s.pos=s.start%size()<size()-1?s.start+1:s.start-1;s.cells[s.pos].open=true;s.enemy={boss:false,escapeTo:s.start,units:[{id:'wolf',uid:0,hp:20}]};if(escapeChance()!==45)throw Error('escape six level 1 vs level 2');s.members.forEach(m=>m.level=10);if(escapeChance()!==90)throw Error('escape six level 10 vs level 2');s.members=s.members.slice(0,1);s.hp=s.hp.slice(0,1);s.ailments=s.ailments.slice(0,1);s.members[0].level=1;if(escapeChance()!==60)throw Error('escape one level 1 vs level 2');s.members[0].level=20;if(escapeChance()!==95)throw Error('escape upper clamp');s.hp[0]=0;if(escapeChance()!==10)throw Error('escape no eligible party');s.hp[0]=20;s.members[0].level=1;s.enemy.units[0].id='goblin';if(escapeChance()!==65)throw Error('escape one level 1 vs level 1 after eligibility restore');Math.random=()=>.99;var enemyHP=s.enemy.units[0].hp;flee();if(!s.enemy||s.enemy.units[0].hp!==enemyHP)throw Error('failed escape attacks');`);drain();run(`s.members[0].level=20;s.enemy.units[0].id='wolf';if(escapeChance()!==95)throw Error('escape clamp at 95');Math.random=()=>0;var oldGold=s.gold;flee();if(s.enemy||s.gold!==oldGold||currentChest())throw Error('escape success');`);drain();run(`s.enemy={boss:true,units:[{id:'guardian',uid:0,hp:30}]};if(escapeChance()!==0)throw Error('boss chance');flee();if(!s.enemy)throw Error('boss escape');s.members=escapeOriginalMembers;s.hp=escapeOriginalHP;s.ailments=escapeOriginalAilments`);console.log('PASS escape average-level formula, party-count bonus, clamp, empty party, flee outcomes, boss restriction');
drain();run(`
s.enemy=null;s.pendingStairs=false;s.pendingBoss=null;s.done=false;s.area='dungeon';s.hp=[32,24,26];s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});s.members[1].level=13;s.members[2].level=13;delete s.members[1].known;delete s.members[2].known;Math.random=()=>0;ensureMagic();
if(MAGIC.length!==45||s.members[1].known.length!==24||s.members[2].known.length!==21)throw Error('learning migration');
var known=JSON.stringify(s.members.map(m=>m.known));Math.random=()=>.99;ensureMagic();if(JSON.stringify(s.members.map(m=>m.known))!==known)throw Error('reroll');
s.mp=[0,200,200];s.enemy={boss:false,units:[{id:'goblin',uid:0,hp:500},{id:'goblin',uid:1,hp:500},{id:'wolf',uid:2,hp:500}]};
castMagic(1,'mahalito',0);if(s.enemy.units[0].hp!==476||s.enemy.units[1].hp!==476||s.enemy.units[2].hp!==500)throw Error('group');
castMagic(1,'mamorlis',null);if(s.enemy.units.some(e=>e.acPenalty!==3))throw Error('debuff');
var base=effectiveAC(0);castMagic(2,'matu',null);castMagic(2,'kalki',null);if(effectiveAC(0)!==base-2)throw Error('strongest buff');
Math.random=()=>0;castMagic(1,'katino',0);if(s.enemy.units[0].sleep!==2||s.enemy.units[1].sleep!==2||s.enemy.units[2].sleep)throw Error('sleep group');
var beforeSleepHP=s.hp.join(),wakeRolls=[.99,.99];Math.random=()=>wakeRolls.shift()??0;
enemyTurn(['fight','fight','fight']);if(s.hp.join()!==beforeSleepHP||s.enemy.units.slice(0,2).some(e=>e.sleep!==2))throw Error('sleep turn');
s.enemy=null;if(effectiveAC(0)!==base)throw Error('buff expires');
s.hp[0]=1;s.ailments[0]={poison:true,paralysis:3};castMagic(2,'madi',0);if(s.hp[0]!==maxHP(0)||s.ailments[0].poison||s.ailments[0].paralysis)throw Error('restore');
s.hp[0]=0;var mp=s.mp[2];castMagic(2,'dios',0);if(s.hp[0]||s.mp[2]!==mp)throw Error('no revive');
s.hp[0]=10;s.cells[s.pos].chest={gold:3,opened:false,trap:'poison'};castMagic(2,'calfo',null);if(currentChest().reading!=='毒'||currentChest().trap!=='poison'||currentChest().opened)throw Error('identify');delete s.cells[s.pos].chest;
castMagic(2,'lomilwa',null);if(!s.light)throw Error('light');
if(validMagicTarget(magic('malor'),999))throw Error('unvisited warp');castMagic(1,'malor',s.floor);if(s.pos!==s.start||s.pendingStairs)throw Error('warp');
`);drain();run(`enterTown();if(s.light)throw Error('town light');`);console.log('PASS 45 spells, one-time migration, group targeting, debuff, nonstacking AC, sleep turns, restore, no revive, fixed chest identification, light and visited warp');
drain();run(`
s.enemy=null;s.pendingStairs=false;s.pendingBoss=null;s.done=false;s.area='dungeon';s.floor=1;s.hp=s.members.map(m=>m.maxHP);
if(ENEMIES.length!==114)throw Error('CSV count');for(let f=1;f<=10;f++){s.floor=f;ENEMIES.filter(e=>e.floor===f).forEach(e=>{if(enemyDefinition(e.id).xp!==e.xp)throw Error('fixed CSV XP')})}s.floor=1;
var thresholds=s.members.map(m=>JSON.stringify(m.xpTargets));Math.random=()=>{throw Error('unexpected reroll')};ensureProgression();if(s.members.some((m,i)=>JSON.stringify(m.xpTargets)!==thresholds[i]))throw Error('persistent thresholds');
var previousMembers=s.members;s.members=CLASSES.map(c=>({level:1,xp:0}));Math.random=()=>.5;ensureProgression();if(requiredXP(2,0)!==92||requiredXP(2,2)!==115||requiredXP(2,1)!==138)throw Error('class thresholds');for(let i=0;i<3;i++)for(let lv=2;lv<=30;lv++)if(requiredXP(lv,i)<=requiredXP(lv-1,i))throw Error('nonmonotonic');
s.members=[{level:8,xp:2900},{level:8,xp:2900},{level:8,xp:2900}];ensureProgression();if(s.members.some(m=>m.level!==8||m.xp!==2900||m.xpTargets[8]!==2800))throw Error('legacy migration');s.members=previousMembers;
function enemySceneMarkup(){scene();return $('#scene').innerHTML}
for(let r of [0,.999]){Math.random=()=>r;s.cells[s.pos].type='';encounter(s.pos);if(new Set(s.enemy.units.map(e=>e.uid)).size!==s.enemy.units.length)throw Error('uids');for(let g of enemyGroups()){let range=enemyDefinition(g.id).groupSize;if(g.units.length!==range[r===0?0:1])throw Error('group bound');}if(!enemySceneMarkup().includes('<img class="enemy-sprite"'))throw Error('group drawing');}
s.cells[s.pos].type='boss';var formationRolls=[0,.99,0];Math.random=()=>formationRolls.shift()??.99;encounter(s.pos);if(s.enemy.units.map(e=>e.id).join()!=='guardian,slime,slime,slime'||s.enemy.units.map(e=>e.row).join()!=='0,1,1,1')throw Error('guardian escort formation');
s.enemy=null;s.cells[s.pos].type='';s.members.forEach((m,i)=>{m.level=1;m.xp=m.xpTargets[2]});var beforeGrowth=s.members.map(m=>m.maxMP);levelUp();if(s.members.some((m,i)=>m.maxMP-beforeGrowth[i]!== (i===0?0:2)))throw Error('MP growth');
`);drain();console.log('PASS fixed CSV XP on all floors, persistent random thresholds, class order, migration, group bounds and unique IDs, floor guardian, slow MP growth');
run(`{const oldFloor=s.floor,oldRandom=Math.random;s.floor=10;let seen=new Set();for(let n=0;n<10000;n++){Math.random=()=>((n*7919)%10000)/10000;for(const id of monsterFormation(false))seen.add(id)}if(!seen.has('succubus')||!seen.has('daidaraboti'))throw Error('10F normal encounter pool');s.floor=oldFloor;Math.random=oldRandom;}`);
run(`{const succ=enemyDefinition('succubus'),dai=enemyDefinition('daidaraboti');if(succ.unknown!=='悪魔'||dai.unknown!=='巨大な影'||succ.boss||dai.boss)throw Error('10F new monster metadata');s.floor=10;s.area='dungeon';s.enemy={units:[makeEnemy('succubus',0)]};s.enemy.units[0].identified=false;if(enemyDisplay(s.enemy.units[0])!=='悪魔')throw Error('succubus unknown name');s.library.monsters.succubus=undefined;recordLibraryVictory({units:[{id:'succubus',rewarded:true}]});if(!s.library.monsters.succubus)throw Error('succubus library entry');s.enemy={units:[makeEnemy('daidaraboti',0)]};let d=s.enemy.units[0];d.hp=100;let before=d.hp;let spell=magic('dalto');let damage=6;let reduced=spellHalvedBy(spell,d)?Math.floor(damage/2):damage;if(reduced!==3)throw Error('daidaraboti dalto half resistance');spell=magic('halito');damage=1;reduced=spellHalvedBy(spell,d)?Math.floor(damage/2):damage;if(reduced!==0)throw Error('daidaraboti halito half resistance rounded down');if(enemyDefinition('daidaraboti').icon!=='♟'||enemyDefinition('succubus').icon!=='♜')throw Error('race icons');}`);
drain();run(`
s.floor=1;s.area='dungeon';s.done=false;s.pendingStairs=false;s.pendingBoss=null;s.hp=s.members.map(m=>m.maxHP);s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});s.enemy={boss:false,units:[{id:'slime',uid:0,hp:1,rewarded:false},{id:'slime',uid:1,hp:999,rewarded:false}],target:0};s.commands=['fight','guard','guard'];Math.random=()=>.99;attack();
if(s.commands.some(c=>c!=='fight'))throw Error('guard reset');
if(!enemySceneMarkup().includes('data-enemy-uid="0"'))throw Error('early removal');
`);
while(timers.length){timers.shift()();run(`if(s.logs[0]==='敵を倒した。'){if(enemySceneMarkup().includes('data-enemy-uid="0"')||!enemySceneMarkup().includes('data-enemy-uid="1"'))throw Error('kill sync')}else if(s.logs[0].includes('ダメージ')&&!s.logs.some(t=>t==='敵を倒した。')){if(!enemySceneMarkup().includes('data-enemy-uid="0"'))throw Error('damage early removal')}`)}
run(`
s.enemy={boss:false,chestBattle:true,lootGold:0,units:[{id:'slime',uid:0,hp:1,rewarded:false},{id:'slime',uid:1,hp:1,rewarded:false}],target:0};s.members[1].known.push('mahalito');s.mp[1]=100;s.magicPlans[1]={id:'mahalito',target:0};s.commands=['guard','spell','guard'];attack();if(s.enemy!==null||s.commands.some(c=>c!=='fight')||s.magicPlans.some(Boolean))throw Error('spell reset');if(!enemySceneMarkup().includes('data-enemy-uid="0"')||enemySceneMarkup().includes('data-enemy-uid="1"'))throw Error('last battle representative before kill');
`);
let summaryShown=0;
while(timers.length){
 timers.shift()();
 if(run("s.logs[0]==='敵を倒した。'"))throw Error('individual kill log for column spell');
 if(run("s.logs[0]==='不定形の列に24・24ダメージ！2体の不定形を倒した。'")){
  summaryShown++;
  if(run("enemySceneMarkup().includes('data-enemy-uid')"))throw Error('column kills not synchronized with summary');
 }else if(!summaryShown&&run("!enemySceneMarkup().includes('data-enemy-uid=\"0\"')")){
  throw Error('column removed before summary');
 }
}
if(summaryShown!==1)throw Error('expected one column damage summary');
run(`
if(enemySceneMarkup().includes('data-enemy-uid'))throw Error('battle icons remain');
var antidoteLog=coloredLog('○○は解毒剤を使った。');
if(antidoteLog.includes('log-spell')||!antidoteLog.includes('解毒剤'))throw Error('item name must remain plain and unbroken');
if(!coloredLog('○○は解毒を唱えた。').includes('class="log-spell">解毒</span>'))throw Error('standalone antidote spell color');
for(const item of [...WEAPONS,...MEDICINES])if(coloredLog(item.name)!==item.name)throw Error('item name color: '+item.name);
var colored=coloredLog('戦士の攻撃。オーク戦士に12ダメージ。僧侶のHPが8回復した。');
if(!colored.includes('class="log-ally">戦士</span>')||!colored.includes('class="log-enemy">オーク戦士</span>')||!colored.includes('class="log-damage">12ダメージ</span>')||!colored.includes('class="log-heal">8回復</span>'))throw Error('log colors');
if(!coloredLog('不定形の列に24・24ダメージ！2体の不定形を倒した。').includes('class="log-damage">24・24ダメージ</span>'))throw Error('column damage log colors');
if(coloredLog('<img src=x onerror=alert(1)>').includes('<img'))throw Error('log escaping');
`);console.log('PASS single/group/last kill log synchronization, guard and spell reset, log colors and escaping');
drain();run(`s.enemy=null;s.done=false;s.pendingBoss=null;s.pendingStairs=false;s.area='dungeon';s.floor=1;s.hp=s.members.map(m=>m.maxHP);s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});s.cells.forEach(c=>{c.type='';c.trap=false;c.open=true;c.flag=false;delete c.chest});Math.random=()=>.99;`);
for(let dir=0;dir<4;dir++){
run(`s.pos=size()*3+3;s.dir=${dir};var origin=s.pos;var leftTile=target(-1);move('strafeLeft');if(s.pos!==leftTile||s.dir!==${dir})throw Error('left strafe');`);drain();
run(`move('strafeRight');if(s.pos!==origin||s.dir!==${dir})throw Error('right strafe');`);drain();
}
run(`s.pos=0;s.dir=0;move('strafeLeft');if(s.pos!==0||s.dir!==0)throw Error('wall strafe');`);drain();
run(`s.pos=size()*3+3;s.dir=0;var stay=s.pos;s.enemy={boss:false,units:[{id:'slime',uid:0,hp:10}]};move('strafeRight');if(s.pos!==stay)throw Error('combat strafe');s.enemy=null;s.pendingStairs=true;move('strafeRight');if(s.pos!==stay)throw Error('stairs strafe');s.pendingStairs=false;
if(!coloredLog('僧侶は超回復を唱えた。HPが12回復した。').includes('class="log-spell">超回復</span>'))throw Error('spell color or prefix');
render();if(!$('#gametitle').hidden||$('#party').innerHTML.includes('data-inventory')||$('#party').innerHTML.includes('<span>MP ')||$('#party').innerHTML.includes('⚔'))throw Error('compact UI');s.area='town';render();if($('#gametitle').hidden)throw Error('town title');
`);console.log('PASS strafe all directions, orientation, walls, battle/stairs locks, spell color, compact party and title visibility');
drain();run(`
s.area='dungeon';s.enemy=null;s.done=false;s.pendingBoss=null;s.pendingStairs=false;delete s.cells[s.pos].chest;s.hp=s.members.map(m=>m.maxHP);s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});fresh(2);s.cells[s.pos].type='';
// Draw gas (no partner on 2F) into three independently targetable rows.
var pool2F=ENEMIES.filter(d=>!d.boss&&d.floors.includes(2)),gasPick=(pool2F.findIndex(d=>d.id==='gas')+.5)/pool2F.length;
var rowDraws=[gasPick,gasPick,gasPick];Math.random=()=>rowDraws.shift()??.999;encounter(s.pos);
if(enemyGroups().length!==3||enemyGroups()[0].id!==enemyGroups()[2].id)throw Error('three independent rows');
s.attackRows=[2,1,0];if(selectedEnemy(0)!==undefined||rowKey(selectedEnemy(1))!==1||rowKey(selectedEnemy(2))!==0)throw Error('member targeting');
render();if(!$('.controls').hidden)throw Error('combat controls');
s.members[1].known.push('dilto');s.mp[1]=100;castMagic(1,'dilto',s.enemy.units.find(e=>e.row===2).uid);if(s.enemy.units.some(e=>e.row===0&&e.acPenalty)||s.enemy.units.some(e=>e.row===2&&!e.acPenalty))throw Error('spell crosses rows');
`);drain();run(`s.enemy=null;render();if($('.controls').hidden)throw Error('exploration controls');s.inventory[0]=['healingPotion','sword','helm','antidote'];s.equipped[0]=1;s.armor[0]={head:2,body:null,feet:null};s.hp[1]=1;var medicineMP=s.mp.join();Math.random=()=>.999;if(!useMedicine(0,0,1)||s.hp[1]!==9||s.inventory[0].length!==3||s.equipped[0]!==0||s.armor[0].head!==1||s.mp.join()!==medicineMP)throw Error('healing medicine / equipment indices');`);drain();run(`s.ailments[1].poison=true;if(!useMedicine(0,2,1)||s.ailments[1].poison||s.inventory[0].length!==2)throw Error('antidote');`);drain();run(`s.inventory[0].push('healingPotion');s.hp[1]=maxHP(1);if(useMedicine(0,2,1)||s.inventory[0].length!==3)throw Error('wasted medicine');`);drain();run(`s.hp[1]=1;s.enemy={boss:false,units:[{id:'slime',uid:0,row:0,hp:9999}]};s.commands=['item','guard','guard'];s.itemPlans[0]={slot:2,target:1,id:'healingPotion'};Math.random=()=>0;var medicineMP=s.mp.join();attack();if(s.inventory[0].length!==2||s.commands.some(c=>c!=='fight')||s.itemPlans.some(Boolean)||s.mp.join()!==medicineMP)throw Error('battle medicine');`);drain();run(`s.enemy=null;s.inventory[0]=['sword'];Math.random=()=>0;dropMedicine();if(s.inventory[0][1]!=='healingPotion')throw Error('medicine drop');var rolls=[0,.5];Math.random=()=>rolls.shift()??.99;dropMedicine();if(s.inventory[0][2]!=='antidote')throw Error('antidote drop');ensureProfile();if(s.inventory[0][2]!=='antidote')throw Error('medicine migration');`);drain();
console.log('PASS three rows, independent member targeting, group spell isolation, hidden exploration controls, medicine effects, slot shifts, battle action/reset, drops and save compatibility');
drain();run(`
s.enemy=null;s.pendingBoss=null;s.pendingStairs=false;s.done=false;delete s.cells[s.pos].chest;fresh(1);s.pos=s.boss;
var lockedFloor=s.floor;if(travelFloor(2)!==false||s.floor!==lockedFloor||s.cells[s.boss].type!=='boss')throw Error('guardian bypass');
`);drain();run(`
s.hp=s.members.map(m=>m.maxHP);s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});s.pos=s.boss;var guardianTile=s.boss,expectedFormation=monsterFormation(true);if(expectedFormation.length!==2||expectedFormation[0]!=='guardian'||expectedFormation[1]==='guardian')throw Error('guardian escort encounter');
// Select the first escort group (slimes), with no second escort row.
var escortRolls=[0,.999];Math.random=()=>escortRolls.shift()??.999;encounter(s.boss);s.enemy.units.forEach(e=>e.row=e.id==='guardian'?0:1);s.enemy.boss=true;s.enemy.units.forEach(e=>e.hp=1);s.members[0].attack=999;s.members[1].attack=999;s.members[2].attack=999;s.attackRows=s.members.map(()=>1);s.commands=['fight','guard','guard'];Math.random=()=>.999;
`);drain();run(`attack()`);drain();run(`
if(!s.enemy||!s.enemy.units.some(e=>e.id==='guardian'&&e.hp>0)||s.relic||s.cells[guardianTile].type!=='boss')throw Error('escort clear must continue guardian battle');s.attackRows=s.members.map(()=>0);s.commands=s.members.map(()=> 'fight');attack();`);drain();run(`if(s.enemy||!s.relic||s.cells[guardianTile].type!=='down'||s.boss!==guardianTile||s.pendingStairs!=='down')throw Error('guardian stairs same tile');answerStairs(true);if(s.floor!==2||s.cells[s.boss].type!=='boss'||s.relic)throw Error('next floor guardian');
s.cells[2].open=true;s.cells[3].flag='power';rememberFloor();var oldFloor2=JSON.stringify(s.cells);travelFloor(1);if(s.cells[s.boss].type!=='down')throw Error('cleared floor retained');s.pos=s.boss;travelFloor(2);if(JSON.stringify(s.cells)!==oldFloor2)throw Error('dungeon roundtrip');
`);drain();run(`
var inventoryBefore=JSON.stringify(s.inventory),goldBefore=s.gold,xpBefore=s.members.map(m=>m.xp).join();enterTown();if(s.area!=='town'||s.floor!==1||Object.keys(s.floors).length||s.cells.some(c=>c.open||c.flag||c.spent||c.disarmed)||s.cells[s.boss].type!==((s.guardiansDefeated||[]).includes(s.floor)?'down':'boss'))throw Error('town reset all floors');if(JSON.stringify(s.inventory)!==inventoryBefore||s.gold!==goldBefore||s.members.map(m=>m.xp).join()!==xpBefore)throw Error('town reset profile');enterDungeon();if(s.cells.filter(c=>c.open).length!==1||!s.cells[s.start].open)throw Error('new expedition');
`);drain();run(`
var oldMembers=s.members;s.members=[{level:2,xp:105,xpTargets:Array.from({length:31},(_,l)=>50*l*(l-1))},{level:2,xp:105,xpTargets:Array.from({length:31},(_,l)=>50*l*(l-1))},{level:2,xp:105,xpTargets:Array.from({length:31},(_,l)=>50*l*(l-1))}];Math.random=()=>{throw Error('migration must not reroll')};ensureProgression();if(s.members.some(m=>m.level!==2||m.xp!==105||m.xpTargets[2]!==100||m.xpTargets[3]!==300))throw Error('v3 XP migration below Lv9');var targets=JSON.stringify(s.members);ensureProgression();if(JSON.stringify(s.members)!==targets)throw Error('double XP inflation');s.members=oldMembers;
s.enemy={units:[{id:'wolf',uid:0,row:0,hp:0},{id:'wolf',uid:1,row:0,hp:10},{id:'wolf',uid:2,row:0,hp:20},{id:'slime',uid:3,row:1,hp:10}],target:2};s.attackRows=[0,1,0];if(selectedEnemy(0).uid!==1||selectedEnemy(1).uid!==3)throw Error('first living per row');s.enemy.units[1].hp=0;if(selectedEnemy(0).uid!==2)throw Error('advance within row');s.enemy.units[2].hp=0;if(selectedEnemy(0)!==undefined)throw Error('selectedEnemy preserves reserved row ID');
`);console.log('PASS guardian gates / same-tile stairs, floor round trips and town reset, profile retention, XP curve v3 migration once, first living target and empty-row action');
drain();run(`
s.enemy=null;s.cells.forEach(c=>c.flag=false);var ts=s.cells.filter(c=>c.trap);ts[0].flag='power';ts[1].flag='guard';ts[2].flag='magic';var ef=flagEffect();if(ef.counts.power!==1||ef.counts.guard!==1||ef.counts.magic!==1)throw Error('typed flags');s.flagKind='guard';if(placedFlag(ts[0])!=='power')throw Error('recolor');Math.random=()=>0;s.enemy={units:[{id:'slime',uid:0,hp:10}],flagEffect:ef};if(flagDamage(20)!==30||flagDamage(20,true)!==10)throw Error('mixed procs');s.mp[1]=10;flagConsumeMP(1,3);if(s.mp[1]!==8)throw Error('half MP combat');s.enemy=null;flagConsumeMP(1,3);if(s.mp[1]!==6)throw Error('half MP field');s.cells.find(c=>!c.trap).flag='guard';s.enemy={units:[{id:'slime',uid:0,hp:10}],flagEffect:flagEffect()};if(flagDamage(20)!==20||flagDamage(20,true)!==30||escapeChance()!==0)throw Error('mixed curse');s.enemy=null;
`);console.log('PASS typed flags, independent procs, no recoloring, half MP in combat and field, exclusive curses');
drain();run(`
s.enemy=null;s.done=false;s.pendingBoss=null;s.pendingStairs=false;fresh(1);s.cells.forEach(c=>{c.trap=false;c.flag=false;c.chest=undefined});
if(flagChance({counts:{power:0}},'power')!==0||flagChance({counts:{power:1}},'power')!==.04||flagChance({counts:{power:5}},'power')!==.2||flagChance({counts:{power:10}},'power')!==.4||flagChance({counts:{power:100}},'power')!==.4)throw Error('4-40 percent linear');
`);
for (const [r,kind] of [[.1,'needle'],[.3,'blast'],[.6,'poison'],[.8,'paralysis'],[.92,'teleport']]){drain();run(`s.hp=s.members.map(m=>m.maxHP);s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});s.done=false;var orig=s.pos,c=s.cells[orig];c.trap=true;Math.random=()=>${r};triggerFloorTrap(c);if(c.trap||!c.spent||c.trapKind!=='${kind}')throw Error('trap consume');if('${kind}'==='needle'&&s.hp.filter((h,i)=>h<maxHP(i)).length!==1)throw Error('single damage');if('${kind}'==='blast'&&s.hp.some((h,i)=>h>=maxHP(i)))throw Error('party damage');if('${kind}'==='poison'&&s.ailments.some(a=>!a.poison))throw Error('poison gas');if('${kind}'==='paralysis'&&!s.ailments.some(a=>a.paralysis>0))throw Error('paralysis');if('${kind}'==='teleport'&&(s.pos===orig||s.cells[s.pos].type||s.cells[s.pos].trap||!s.cells[s.pos].open||s.enemy||s.pendingStairs))throw Error('safe teleport');`)}
drain();run(`
s.hp=s.members.map(m=>m.maxHP);s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});s.enemy={units:[{id:'slime',uid:0,row:0,hp:99}],target:0};resetCommandEntry();render();if(!$('#commandentry').innerHTML.includes('戦士：行動')||!$('#attack').hidden)throw Error('first prompt');s.commands[0]='guard';confirmCommand(0);if(!$('#commandentry').innerHTML.includes('魔法使い：行動'))throw Error('second prompt');confirmCommand(1);if(!$('#commandentry').innerHTML.includes('僧侶：行動'))throw Error('third prompt');confirmCommand(2);if($('#attack').hidden||!$('#commandreviewpopup').innerHTML.includes('<td>守る</td>'))throw Error('review');resetCommandEntry();s.hp[0]=0;s.ailments[1].paralysis=3;render();if(!$('#commandentry').innerHTML.includes('僧侶：行動'))throw Error('skip incapacitated');
`);console.log('PASS linear 4-40% flags, five floor traps, safe teleport and sequential command entry/review');
drain();run(`
s.hp=s.members.map(m=>m.maxHP);s.ailments.forEach(a=>{a.poison=false;a.paralysis=0});s.mp=[0,100,100];s.pendingBoss=null;s.pendingStairs=false;s.done=false;s.area='dungeon';s.enemy={units:[{id:'slime',uid:0,row:0,hp:99}]};resetCommandEntry();render();
$('#commandentry').onclick({target:{closest:q=>q==='[data-command-choice]'?{dataset:{commandChoice:'fight'}}:null}});if(commandIndex!==1||choosingRow||s.attackRows[0]!==0)throw Error('single row attack auto target');
openMagic(1);chooseBattleSpell(1,magic('halito'));if($('#magicdialog').open||pendingSpell||commandIndex!==2||s.magicPlans[1].target!==0)throw Error('single row spell auto target');
s.enemy.units.push({id:'wolf',uid:1,row:1,hp:99});resetCommandEntry();commandIndex=1;openMagic(1);chooseBattleSpell(1,magic('halito'));if($('#magicdialog').open||!pendingSpell||!$('#commandentry').innerHTML.includes('data-spell-target'))throw Error('main spell target');
$('#commandentry').onclick({target:{closest:q=>q==='[data-spell-target]'?{dataset:{spellTarget:'1'}}:null}});if(s.magicPlans[1].target!==1||commandIndex!==2||pendingSpell)throw Error('spell target confirmed');
s.enemy=null;render();renderStats();if($('#party').innerHTML.includes('data-magic')||!$('#statsbody').innerHTML.includes('data-stat-cast'))throw Error('field spell placement');s.flagKind='magic';renderFlags();if(!$('#flagopen').textContent.includes('呪禁')||!$('#mapflagopen').textContent.includes('呪禁'))throw Error('flag labels');
`);console.log('PASS automatic single-row targets, battle spell modal closure and main-screen targets, field spell placement, linked flag labels');

drain();run(`s.enemy={units:[{id:'slime',uid:0,row:0,hp:99}],target:0};resetCommandEntry();confirmCommand(0);confirmCommand(1);confirmCommand(2);if(!$('#flee').hidden||$('#attack').hidden||!$('#commandreviewpopup').innerHTML.includes('<table')||$('#commandentry').innerHTML.includes('data-edit-command'))throw Error('review layout');$('#commandentry').onclick({target:{closest:q=>q==='[data-command-back]'?{}:null}});if(commandIndex!==2||!$('#attack').hidden||!$('#flee').hidden)throw Error('review back');if(spellTargetButtons(magic('halito')).includes('<span>'))throw Error('target grid extra cell');`);console.log('PASS review table, back to final member, hidden flee in review, aligned target grid');

drain();run(`s.enemy=null;s.done=false;s.pendingBoss=null;s.pendingStairs=false;s.area='dungeon';s.cells[s.pos].chest={opened:false};s.members[2].known.push('calfo');s.mp[2]=10;s.hp[2]=20;s.ailments[2].paralysis=0;if(calfoCaster()!==2)throw Error('chest calfo available');s.mp[2]=0;if(calfoCaster()!==-1)throw Error('calfo insufficient MP');s.mp[2]=10;s.ailments[2].paralysis=1;if(calfoCaster()!==-1)throw Error('calfo paralysis');s.ailments[2].paralysis=0;delete s.cells[s.pos].chest;if(calfoCaster()!==-1)throw Error('no chest');s.light=true;s.pos=3*size()+3;for(let d=0;d<4;d++){s.dir=d;let ids=diagonalSight();if(ids.length!==2||ids.some(i=>!around(s.pos).includes(i)||adjacent(s.pos,i)))throw Error('diagonal direction');}s.pos=0;s.dir=0;if(diagonalSight().some(i=>i!==-1)||distantSight())throw Error('outer wall');s.pos=3*size()+3;scene();if(!$('#scene').innerHTML.includes('class="透視"')||$('#scene').innerHTML.includes('歩先'))throw Error('SVG light view');s.light=false;if(diagonalSight().length||distantSight())throw Error('light off');s.cells[s.pos].open=true;s.cells[s.pos+1].open=true;for(let i of around(s.pos).slice(0,2))s.cells[i].trap=true;s.enemy={units:[{id:'slime',uid:0,row:0,hp:99}]};scene();if($('#scene').innerHTML.includes('>2</text>')||$('#scene').innerHTML.includes('>1</text>'))throw Error('combat scene trap numbers');s.enemy=null;scene();if(!$('#scene').innerHTML.includes('>2</text>'))throw Error('exploration scene number restored');`);console.log('PASS chest Calfo availability, all-facing diagonal sight and wall boundaries');
// Six-person migration, profession-independent formation and new exploration rules.
drain();run(`
s=structuredClone(sixInitial);ensureProfile();if(s.members.length!==6||s.members.map(m=>m.job).join()!=='0,0,0,2,1,3'||s.inventory[5][0]!=='dagger')throw Error('default six');var initialIDs=s.members.map(m=>m.id).join();ensureProfile();if(s.members.map(m=>m.id).join()!==initialIDs)throw Error('migration twice');
s.members[4].xp=123;s.inventory[4].push('runestaff');s.equipped[4]=1;s.armor[4]={};var mageID=s.members[4].id;s.area='town';reorderParty([4,1,2,3,0,5]);if(jobOf(0)!==1||s.members[0].id!==mageID||s.members[0].xp!==123||equippedWeapon(0).id!=='runestaff'||effectiveAC(0)!==9)throw Error('formation profile identity');
s.area='dungeon';if(reorderParty([0,1,2,3,4,5]))throw Error('field formation');s.mp[0]=100;s.hp=s.members.map(m=>m.maxHP);s.ailments=s.members.map(()=>({poison:false,paralysis:0}));s.enemy={units:[{id:'slime',uid:0,row:0,hp:999}]};s.cells.forEach(c=>c.flag=false);Math.random=()=>.5;var enemyBefore=s.enemy.units[0].hp;castMagic(0,'halito',0);if(s.enemy.units[0].hp>=enemyBefore||s.mp[0]!==98)throw Error('reordered spell');
`);drain();run(`
s.enemy=null;s.area='town';let records=partyRecords();if(!setPartyFromRoster(records,[0,1,2,3,4,-1])||s.reserve.length!==1||thiefMember()!==-1)throw Error('bench thief');var all=[...partyRecords(),...s.reserve];if(!setPartyFromRoster(all,[0,1,2,3,4,5])||thiefMember()!==5)throw Error('restore thief');var saved=JSON.stringify(s);s=JSON.parse(saved);ensureProfile();if(s.members.length!==6||equippedWeapon(0).id!=='runestaff')throw Error('reload six');
s.area='dungeon';s.pos=27;s.dir=0;s.cells[target()].open=false;s.cells[target()].trap=true;s.mp[0]=100;s.dumapicUses=0;Math.random=()=>.5;castMagic(0,'dumapic',null);if(s.mp[0]!==98||spellCost(magic('dumapic'))!==4||!s.cells[target()].trap||s.cells[target()].open)throw Error('survey cost or mutates cell');
`);drain();run(`if(s.logs[0]!=='前方は罠の可能性あり')throw Error('survey correct');Math.random=()=>.99;castMagic(0,'dumapic',null);if(s.mp[0]!==94||spellCost(magic('dumapic'))!==8)throw Error('survey double');`);drain();run(`if(s.logs[0]!=='前方にはなにもない')throw Error('survey wrong');s.cells[target()].open=true;castMagic(0,'dumapic',null);if(s.mp[0]!==86||s.dumapicUses!==3)throw Error('failed survey cost');`);drain();run(`if(s.logs[0]!=='調査に失敗した。')throw Error('explored survey');s.dumapicUses=4;s.relic=true;s.cells[s.boss].type='down';s.pos=s.boss;travelFloor(2);if(s.dumapicUses!==4||s.commands.length!==6||s.magicPlans.length!==6)throw Error('floor profile preservation');enterTown();if(s.dumapicUses!==0)throw Error('survey town reset');`);drain();run(`
s.area='dungeon';s.enemy=null;s.done=false;s.hp=s.members.map(m=>m.maxHP);s.cells[s.pos].chest={gold:10,trap:'poison',opened:false};var goldBefore=s.gold;Math.random=()=>.5;thiefOpenChest();if(currentChest()||s.gold!==goldBefore+30||s.ailments.some(a=>a.poison))throw Error('thief success');
`);drain();run(`s.cells[s.pos].chest={gold:10,trap:'needle',opened:false};var goldBefore=s.gold,hpBefore=s.hp.reduce((a,b)=>a+b);Math.random=()=>.99;thiefOpenChest();if(currentChest()||s.cells[s.pos].chest||s.gold!==goldBefore||s.hp.reduce((a,b)=>a+b)>=hpBefore)throw Error('thief failure trap and destroy');`);drain();run(`
s.hp=s.members.map(m=>m.maxHP);s.enemy={units:[{id:'slime',uid:0,row:0,hp:9999}]};s.commands=['guard','guard','guard','fight','fight','fight'];var rear=s.hp.slice(3).join(),enemyBefore=s.enemy.units[0].hp;Math.random=()=>.99;attack();if(s.enemy.units[0].hp!==enemyBefore||s.hp.slice(3).join()!==rear||s.commands.length!==6)throw Error('front rear reach');
`);drain();run(`
s.hp=s.members.map(m=>m.maxHP);var xpBefore=s.members.map(m=>m.xp);killReward({id:'slime',hp:0,rewarded:false});if(s.members.some((m,i)=>m.xp!==xpBefore[i]))throw Error('premature xp');let earned=s.enemy.pendingXP;awardVictory(s.enemy);if(s.members.some((m,i)=>m.xp!==xpBefore[i]+Math.max(1,Math.floor(earned/s.members.length))))throw Error('all six split xp');
`);drain();run(`s.enemy={units:[{id:'slime',uid:0,row:0,hp:9999}]};resetCommandEntry();for(let i=0;i<6;i++){s.commands[i]='guard';confirmCommand(i)}if(commandIndex!==6||$('#attack').hidden)throw Error('six sequential');for(let [name,kind] of Object.entries({怪力:'power',堅牢:'guard',呪禁:'magic'}))if(!coloredLog(name+'の旗がはためいた！').includes('log-flag-'+kind))throw Error('flag log color');`);
console.log('PASS six-person defaults/migration, reordered jobs and gear, bench/restore/save, doubled survey/accuracy/reset, thief success/failure, front/rear combat and six XP/commands');
drain();run(`s=structuredClone(sixInitial);s.area='dungeon';s.pendingBoss=null;s.pendingStairs=false;s.enemy=null;s.done=false;delete s.cells[s.pos].chest;ensureProfile();s.inventory[0]=['healingPotion','sword','helm'];s.equipped[0]=1;s.armor[0]={head:2};var beforeTotal=s.inventory.reduce((n,a)=>n+a.length,0);if(!transferItem(0,0,4)||s.inventory[4].at(-1)!=='healingPotion'||s.equipped[0]!==0||s.armor[0].head!==1||equippedWeapon(0).id!=='sword')throw Error('transfer / shifted gear');if(s.inventory.reduce((n,a)=>n+a.length,0)!==beforeTotal||transferItem(0,0,4)||transferItem(0,1,4)||transferItem(0,0,0))throw Error('equipped / self transfer');s.inventory[0].push('antidote');s.inventory[1]=Array(10).fill('sword');if(transferItem(0,2,1))throw Error('full recipient');s.enemy={units:[]};if(transferItem(0,2,4)||applyPartyOrder([5,1,2,3,4,0]))throw Error('combat lock');s.enemy=null;var identity=s.members[0].id;var gear=s.inventory[0].join();if(!applyPartyOrder([5,1,2,3,4,0])||s.members[5].id!==identity||s.inventory[5].join()!==gear||equippedWeapon(5).id!=='sword'||s.armor[5].head!==1)throw Error('field reorder identity');if(applyPartyOrder([0,0,2,3,4,5]))throw Error('duplicate formation');if($('#party').onclick!==$('#statsopen').onclick)throw Error('party entry');renderStats();if($('#statsbody').innerHTML.includes('習得状況')||!$('#statsbody').innerHTML.includes('>アイテム</button>'))throw Error('labels');`);console.log('PASS item transfer/capacity/equipped guard, slot remapping, field reorder identity, combat locks and party entry');
drain();run(`s=structuredClone(sixInitial);ensureProfile();s.area='dungeon';s.pendingBoss=null;s.pendingStairs=false;s.done=false;s.enemy=null;s.watchful=false;s.cells.forEach(c=>{c.trap=false;c.flag=false;c.type='';delete c.chest});s.pos=27;s.dir=0;var eps=(a,b)=>Math.abs(a-b)<1e-9;for(let n=0;n<=8;n++){around(27).forEach((j,k)=>s.cells[j].trap=k<n);if(!eps(encounterRate(27,true),.095+n*.005)||!eps(encounterRate(27,false),.16)||!eps(encounterRate(27,true,'strafeLeft'),.105+n*.005)||!eps(encounterRate(27,true,'strafeRight'),.105+n*.005)||!eps(encounterRate(27,false,'strafeRight'),.17))throw Error('encounter rates');}Math.random=()=>.099;if(rollInitiative()!=='enemy')throw Error('enemy initiative');Math.random=()=>.1;if(rollInitiative()!=='party')throw Error('party initiative');Math.random=()=>.2;if(rollInitiative()!=='normal')throw Error('normal initiative');Math.random=()=>.11;if(rollInitiative('back')!=='enemy'||rollInitiative('forward')!=='party')throw Error('back modifier');s.watchful=true;if(rollInitiative('back')!=='normal')throw Error('watchful blocks');Math.random=()=>.15;if(rollInitiative()!=='party'||rollInitiative('forward',true)!=='normal')throw Error('watchful preserves party / boss');s.watchful=false;s.cells.forEach(c=>c.trap=false);var priest=s.members.findIndex((m,i)=>jobOf(i)===2);s.members[priest].level=3;ensureMagic();s.mp[priest]=10;if(!s.members[priest].known.includes('watchful')||!castMagic(priest,'watchful',null)||!s.watchful||s.mp[priest]!==7)throw Error('watchful spell');`);drain();run(`s.relic=true;s.cells[s.boss].type='down';s.pos=s.boss;travelFloor(2);if(!s.watchful)throw Error('ward floor persistence');`);drain();run(`enterTown();if(s.watchful)throw Error('ward town reset');s.area='dungeon';s.pos=27;s.cells[27].type='';s.hp=s.members.map(m=>m.maxHP);var realInitiative=rollInitiative;rollInitiative=()=>{Math.random=()=>.999;return 'enemy'};Math.random=()=>.5;var hpBefore=s.hp.slice();encounter(27,false,'back');if(!s.hp.some((h,i)=>h<hpBefore[i])||s.enemy.initiative!=='normal'||logQueue[0].text!=='敵の奇襲！'||logQueue[0].hp.join()!==hpBefore.join()||!logQueue[0].encounter)throw Error('enemy opening / snapshot');`);timers.shift()();run(`if(encounterNotice!=='敵の奇襲！'||!$('#scene').innerHTML.includes('encounter-notice'))throw Error('encounter overlay');`);drain();run(`if(encounterNotice)throw Error('notice cleanup');s.enemy=null;s.done=false;s.hp=s.members.map(m=>m.maxHP);s.ailments=s.members.map(()=>({poison:false,paralysis:0}));s.cells[27].type='';rollInitiative=()=>'party';Math.random=()=>.5;encounter(27);if(logQueue[0].text!=='敵はまだ気づいていない！')throw Error('party banner');`);drain();run(`s.commands=s.members.map(()=>'guard');var beforeHP=s.hp.join();attack();if(s.hp.join()!==beforeHP||s.enemy.initiative!=='normal')throw Error('party free turn');`);drain();run(`Math.random=()=>.999;s.commands=s.members.map(()=>'guard');attack();if(s.hp.join()===beforeHP)throw Error('enemy turn resumes');rollInitiative=realInitiative;for(let kind of FLAG_KINDS){if(flagChance({counts:{[kind]:0}},kind)!==0||flagChance({counts:{[kind]:1}},kind)!==.04||flagChance({counts:{[kind]:5}},kind)!==.2||flagChance({counts:{[kind]:10}},kind)!==.4||flagChance({counts:{[kind]:100}},kind)!==.4)throw Error('flag curve');}`);drain();console.log('PASS numbered/revisited/strafe rates, initiative bounds/back/ward, ward MP/migration/floor/town, enemy opening and snapshots, banner cleanup, party free turn once, linear 4-40% flag curve');

drain();run(`s.enemy={boss:false,initiative:'party',units:[{id:'goblin',uid:0,row:0,hp:100}]};s.done=false;s.hp=s.members.map(m=>m.maxHP);s.members.forEach(m=>m.level=1);s.ailments=s.members.map(()=>({poison:false,paralysis:0}));Math.random=()=>.999;var escapeHP=s.hp.join();flee();if(!s.enemy||s.hp.join()!==escapeHP||s.enemy.initiative!=='normal')throw Error('surprise flee failure consumes free turn');`);drain();console.log('PASS failed escape consumes party surprise without enemy retaliation');
drain();run(`s.enemy=null;s.done=false;s.hp=s.members.map(m=>m.maxHP);s.ailments=s.members.map(()=>({poison:false,paralysis:0,sleep:0}));displayVitals=null;if(ailmentTags(0)!=='')throw Error('normal status hidden');displayVitals={hp:s.hp.slice(),mp:s.mp.slice(),ailments:structuredClone(s.ailments)};s.hp[0]=0;s.ailments[1].paralysis=2;if(ailmentTags(0)||ailmentTags(1))throw Error('status shown before log');displayVitals={hp:s.hp.slice(),mp:s.mp.slice(),ailments:structuredClone(s.ailments)};if(!ailmentTags(0).includes('死亡')||!ailmentTags(1).includes('麻痺'))throw Error('status missing at log');s.hp[0]=maxHP(0);s.ailments[1].paralysis=0;if(!ailmentTags(0).includes('死亡')||!ailmentTags(1).includes('麻痺'))throw Error('status recovery shown early');displayVitals=null;if(ailmentTags(0)||ailmentTags(1))throw Error('status recovery');`);console.log('PASS status tags follow displayed HP/ailments through damage and recovery');
drain();run(`s=structuredClone(sixInitial);ensureProfile();s.area='town';s.pendingBoss=null;s.pendingStairs=false;s.done=false;s.enemy=null;s.gold=500;buy('shortbow',5);equip(5,1);if(equippedWeapon(5).id!=='shortbow'||!canWeaponAttack(5)||canWeaponAttack(4))throw Error('ranged equip/rear reach');var price=s.gold;buy('shortbow',4);if(s.gold!==price)throw Error('bow class lock');s.area='dungeon';s.cells.forEach(c=>{c.flag=false;delete c.chest});s.enemy={units:[{id:'slime',uid:0,row:0,hp:9999,rewarded:false}],initiative:'party'};s.commands=s.members.map(()=> 'guard');s.commands[5]='fight';s.attackRows=s.members.map(()=>0);Math.random=()=>.999;var oldEnemyHP=s.enemy.units[0].hp;attack();if(s.enemy.units[0].hp>=oldEnemyHP)throw Error('rear bow no damage');`);drain();run(`s.enemy.initiative='party';s.equipped[5]=0;s.commands=s.members.map(()=> 'guard');s.commands[5]='fight';var oldEnemyHP=s.enemy.units[0].hp;attack();if(s.enemy.units[0].hp!==oldEnemyHP)throw Error('rear melee reached');`);drain();run(`s.equipped[5]=1;s.enemy.initiative='party';resetCommandEntry();commandIndex=5;renderCommandEntry();if(!$('#commandentry').innerHTML.includes('data-command-choice="fight"'))throw Error('rear bow UI');var mage=s.members.findIndex((m,i)=>jobOf(i)===1);s.mp[mage]=20;var oldMP=s.mp[mage],surveyCount=s.dumapicUses||0;if(castMagic(mage,'dumapic',null)||s.mp[mage]!==oldMP||(s.dumapicUses||0)!==surveyCount)throw Error('battle survey executed');spellMember=mage;spellBrowse=false;renderMagic();if(!/data-spell="dumapic" disabled/.test($('#magiclist').innerHTML))throw Error('survey not disabled');`);drain();run(`s.enemy=null;s.area='dungeon';s.members[0].xp=requiredXP(s.members[0].level+1,0);$('#leveldialog').open=false;enterTown();if(!$('#leveldialog').open||!$('#levelreport').textContent.includes('戦士Ⅰ'))throw Error('return level popup missing');$('#leveldialog').close();render();if($('#leveldialog').open)throw Error('popup reopened on render');s.members[0].xp=0;enterTown();if($('#leveldialog').open)throw Error('popup without level gain');`);console.log('PASS ranged shop/class/rear damage/UI, melee rear restriction, battle survey disabled/no spend and once-per-return level popup');
drain();run(`s.area='dungeon';s.done=false;s.enemy=null;s.pendingBoss=null;s.pendingStairs=false;s.hp=s.members.map(()=>100);s.ailments=s.members.map(()=>({}));Math.random=()=>0;var beforeTrap=s.hp.slice();triggerFloorTrap(s.cells[s.pos]);if(logQueue[0].text!=='罠だ！'||!logQueue[0].trap||logQueue[0].hp.join()!==beforeTrap.join()||s.hp[0]!==93)throw Error('trap sequence/damage');`);timers.shift()();run(`if(encounterNotice!=='！'||displayVitals.hp[0]!==100)throw Error('trap warning snapshot');`);drain();run(`s.cells[s.pos].chest={opened:false,gold:1};log('敵を倒した。');render();if(!$('#chestactions').hidden)throw Error('chest spoiler');`);drain();run(`if($('#chestactions').hidden)throw Error('chest not revealed after logs');`);console.log('PASS trap warning before damage and chest reveal after log playback');
drain();run(`if(strengthFor(0,1)!==15||strengthFor(0,30)!==18||strengthFor(1,1)!==9||strengthBonus(18)!==3||strengthBonus(3)!==-3)throw Error('STR migration');let m=s.members[0];m.job=0;m.level=5;m.str=18;let w=equippedWeapon(0),oldMin=w.minAttacks,oldHit=w.hitBonus;w.minAttacks=3;w.hitBonus=0;Math.random=()=>.99;let result=physicalAttack(0,{id:'slime',row:0});if(result.count!==3||result.hitsCount!==3)throw Error('multi attack');w.minAttacks=oldMin;w.hitBonus=oldHit;`);console.log('PASS STR migration and per-swing attack count');
drain();run(`{
let savedState=structuredClone(s),savedRandom=Math.random;
try {
  // Enumerate every d20 bucket, so the exact hit boundary and rate are checked.
  s.members[0].job=0;s.members[0].level=1;s.members[0].str=10;
  s.inventory[0]=['sword'];s.equipped[0]=0;
  if(equippedWeapon(0).hitBonus||enemyDefinition('slime').ac!==9)throw Error('row hit fixture');
  // Stable row IDs deliberately differ from their current positions.
  s.enemy={units:[10,20,30].map((row,uid)=>({id:'slime',row,uid,hp:100,rewarded:false}))};
  function checkRowHits(enemy,threshold,expectedHits){
    let total=0;
    for(let roll=0;roll<20;roll++){
      Math.random=()=> (roll+.5)/20;
      let result=physicalAttack(0,enemy);
      if(result.count!==1||result.hitsCount!==Number(roll>=threshold))throw Error('row hit boundary '+enemy.row+' roll '+roll);
      total+=result.hitsCount;
    }
    if(total!==expectedHits)throw Error('row hit rate '+enemy.row);
  }
  checkRowHits(s.enemy.units[0],10,10);
  checkRowHits(s.enemy.units[1],13,7);
  checkRowHits(s.enemy.units[2],16,4);
  s.enemy.units[0].hp=0;s.enemy.units[0].rewarded=true;
  if(enemyGroups()[0].key!==20||s.enemy.units[1].row!==20)throw Error('stable row ID after collapse');
  checkRowHits(s.enemy.units[1],10,10);
  checkRowHits(s.enemy.units[2],13,7);
} finally {s=savedState;Math.random=savedRandom;}
}`);console.log('PASS physical row hit thresholds 10/13/16 (50%/35%/20%) and collapse with stable row IDs');
drain();run(`{let savedNamesState=structuredClone(s);s.area='town';s.enemy=null;s.done=false;s.pendingStairs=false;s.pendingBoss=null;s.cells[s.pos].chest=null;s.members=[];s.reserve=[];for(let name of ['(','[x','a.b','a*']){let recruit=generateRecruit(name,0);if(!recruit||!registerRecruit(recruit))throw Error('special name register');let roster=trainingRoster(),index=roster.findIndex(r=>r.members.id===recruit.members.id);if(!setPartyFromRoster(roster,[index]))throw Error('special name join');refreshNames();if(coloredLog('テスト').includes('log-ally'))throw Error('unrelated name color');if(coloredLog('aXbの攻撃').includes('log-ally'))throw Error('regex metacharacter interpreted');s.members=[];s.reserve=[];refreshNames();}s=savedNamesState;refreshNames();}`);console.log('PASS special character names do not break log coloring or match as regex');
drain();run(`s.area='dungeon';s.done=false;s.hp=s.members.map(()=>20);s.ailments=s.members.map(()=>({poison:false,paralysis:0}));s.ailments[0].poison=true;var poisonBefore34=s.hp[0],count34=logQueue.length;tickAilments(false);if(s.hp[0]!==poisonBefore34-2||logQueue.length!==count34)throw Error('silent exploration poison');s.ailments[0].poison=false;s.enemy={chestBattle:false,units:[{id:'slime',uid:1,row:0,hp:0,rewarded:false},{id:'wolf',uid:2,row:1,hp:5,rewarded:false}]};var xp34=s.members[0].xp,gold34=s.gold;Math.random=()=>.99;killReward(s.enemy.units[0]);if(s.members[0].xp!==xp34||s.gold!==gold34)throw Error('premature rewards');killReward(s.enemy.units[0]);if(s.enemy.pendingXP!==enemyDefinition('slime').xp)throw Error('duplicate rewards');var reward34=s.enemy.pendingXP;awardVictory(s.enemy);if(s.members[0].xp!==xp34+Math.max(1,Math.floor(reward34/s.members.length))||s.gold<=gold34)throw Error('victory rewards');var paid34=s.gold;awardVictory(s.enemy);if(s.gold!==paid34)throw Error('duplicate victory');`);console.log('PASS silent exploration poison and deferred victory rewards');
drain();run(`s.done=false;s.area='dungeon';s.hp=s.members.map(()=>20);s.enemy={units:[{id:'wolf',uid:0,row:0,hp:10},{id:'slime',uid:1,row:1,hp:10}]};s.members.forEach(m=>m.intelligence=10);Math.random=()=>.99;identifyEnemies();if(enemyDisplay(s.enemy.units[0])!=='素早い牙')throw Error('unknown');Math.random=()=>0;identifyEnemies();if(enemyDisplay(s.enemy.units[0])!==enemyDefinition('wolf').name||!s.enemy.units[1].identified)throw Error('identify');Math.random=()=>.99;identifyEnemies();if(!s.enemy.units[0].identified)throw Error('identification persistence');s.enemy.units.forEach(e=>e.identified=false);identifyEnemies(true);if(!s.enemy.units.every(e=>e.identified))throw Error('identify spell effect');`);console.log('PASS identification failure, success, persistence and spell effect');
// CSV monster implementation: deterministic branch and integration checks.
drain();run(`
{let savedMonstersState=structuredClone(s);
function resetMonstersTest(id){s=structuredClone(savedMonstersState);s.area='dungeon';s.done=false;s.pendingStairs=false;s.pendingBoss=null;delete s.cells[s.pos].chest;s.hp=s.members.map(()=>1000);s.mp=s.members.map(()=>100);s.ailments=s.members.map(()=>({poison:false,paralysis:0}));s.enemy={dataVersion:1,units:[{id,uid:0,row:0,hp:999,identified:true,rewarded:false}],chestBattle:false};displayCombat=undefined;displayVitals=null;logQueue=[];clearTimeout(logTimer);logTimer=null;resetPartyCommands();s.commands=s.members.map(()=>'fight');}
for(let f=1;f<=11;f++){s.floor=f;for(let r of [0,.2,.5,.999]){Math.random=()=>r;let formation=monsterFormation(false);if(formation.length<1||formation.length>Math.min(4,f+1)||formation.some(id=>!enemyDefinition(id).floors.includes(Math.min(10,f))||enemyDefinition(id).boss))throw Error('floor pool');if(monsterFormation(true)[0]!==['guardian','general','watcher','minogate','necromancer','vampire','ettin','demongeneral','ancientdragon','labyrinthlord'][Math.min(10,f)-1])throw Error('guardian floor')}}
resetMonstersTest('goblin');Math.random=()=>.01;let xp=s.members[0].xp,gold=s.gold;s.enemy.chestBattle=true;enemyTurn(s.commands);if(s.enemy||s.gold!==gold||s.members[0].xp!==xp||s.cells[s.pos].chest)throw Error('flee rewards');
resetMonstersTest('goblin');s.enemy.chestBattle=true;s.enemy.units.push({id:'slime',uid:1,row:1,hp:0,rewarded:false});Math.random=()=>.01;killReward(s.enemy.units[1]);enemyTurn(s.commands);if(s.enemy||!s.cells[s.pos].chest||s.members[0].xp!==xp+Math.max(1,Math.floor(6/s.members.length)))throw Error('mixed escape victory');
resetMonstersTest('rat');Math.random=()=>.01;enemyTurn(s.commands);if(s.enemy.units.length!==2||s.hp.some(h=>h!==1000))throw Error('summon acts same turn');for(let n=0;n<10;n++)monsterAction(s.enemy.units[0],s.commands);if(s.enemy.units.length!==5||s.enemy.summoned!==4||new Set(s.enemy.units.map(e=>e.uid)).size!==5||!logQueue.some(x=>x.text.includes('仲間を呼んだが、現れなかった。')))throw Error('battle summon cap');displayCombat=undefined;let svg=enemySceneMarkup();if((svg.match(/data-enemy-uid/g)||[]).length!==1||!svg.includes('data-enemy-uid="0"'))throw Error('summoned row representative');
resetMonstersTest('firefly');Math.random=()=>0;monsterAction(s.enemy.units[0],s.commands);if(s.hp.some(h=>h!==998))throw Error('breath all targets');
resetMonstersTest('mage');Math.random=()=>0;monsterAction(s.enemy.units[0],s.commands);if(s.hp[0]!==999||s.hp.slice(1).some(h=>h!==1000))throw Error('single spell');
resetMonstersTest('highmage');s.enemy.units[0].identified=true;Math.random=()=>.15;let oldDice=dice;dice=()=>({value:16,text:''});monsterAction(s.enemy.units[0],s.commands);dice=oldDice;if(s.hp.length<3||logQueue.length<4||s.hp.slice(0,3).some(h=>h!==984)||s.hp.slice(3).some(h=>h!==1000)||!logQueue.some(x=>x.text.includes('大火炎')))throw Error('group spell targets one living row');
resetMonstersTest('general');Math.random=()=>.99;enemyTurn(s.commands);if(logQueue.filter(x=>x.text.includes('ダメージ')).length!==2||s.hp.slice(3).some(h=>h!==1000))throw Error('multi attacks/front target');
resetMonstersTest('archer');Math.random=()=>.99;enemyTurn(s.commands);if(s.hp[5]===1000||s.hp.slice(0,5).some(h=>h!==1000))throw Error('rear target');
resetMonstersTest('acidslime');Math.random=()=>0;monsterOnHit(s.enemy.units[0],0);if(!s.ailments[0].poison||!s.ailments[0].paralysis)throw Error('multiple afflictions');
resetMonstersTest('rabbit');Math.random=()=>0;monsterOnHit(s.enemy.units[0],0);if(s.hp[0]!==0)throw Error('instant death');
resetMonstersTest('terror');s.members[0].level=5;s.members[0].maxHP=100;s.members[0].maxMP=0;s.members[0].xp=10000;Math.random=()=>0;monsterOnHit(s.enemy.units[0],0);if(s.members[0].level!==4||s.members[0].xp!==requiredXP(4,0)||s.hp[0]>s.members[0].maxHP||s.members[0].maxMP<0)throw Error('level drain');s.members[0].level=1;monsterOnHit(s.enemy.units[0],0);if(s.members[0].level!==1)throw Error('drain floor');
resetMonstersTest('thief');s.inventory[0]=['sword','sword','sword'];s.equipped[0]=1;s.armor[0]={};s.itemPlans[0]={slot:0};Math.random=()=>0;monsterOnHit(s.enemy.units[0],0);if(s.inventory[0].length!==2||s.equipped[0]!==0||s.itemPlans[0]!==null)throw Error('theft/slots');s.inventory[0]=['sword'];monsterOnHit(s.enemy.units[0],0);if(s.inventory[0].length!==1)throw Error('stolen equipped item');
if(afflictMonster({id:'skeleton'},'poison')||!afflictMonster({id:'slime'},'poison'))throw Error('poison immunity');
resetMonstersTest('dragon');let mageIndex=s.members.findIndex((m,i)=>jobOf(i)===1);s.members[mageIndex].known.push('halito');Math.random=()=>.99;castMagic(mageIndex,'halito',0);if(s.enemy.units[0].hp!==995)throw Error('fire resistance');
s=structuredClone(savedMonstersState);s.enemy=null;logQueue=[];clearTimeout(logTimer);logTimer=null;displayCombat=undefined;displayVitals=null;
}`);console.log('PASS monster floor pools, guardians, flee rewards, mixed victory, summon cap/timing, multi-hit/rear, spell/breath, statuses, instant death, drain, theft, resistances and save compatibility');
drain();run(`{let chance=dispelChance,close=(a,b)=>Math.abs(a-b)<1e-10;if(!close(chance(12,10),.7)||!close(chance(12,11),.6)||!close(chance(12,12),.5))throw Error('dispel Wizardry coefficients');if(Math.abs(chance(12,11)-.55)>.0500001)throw Error('6F ghost calibration');if(chance(30,-20)!==.95||chance(1,30)!==.05)throw Error('dispel clamps');s.done=false;s.hp=s.members.map(()=>20);s.enemy={units:[{id:'skeleton',uid:0,row:0,hp:10},{id:'wolf',uid:1,row:1,hp:10}]};let priest=s.members.findIndex((m,i)=>jobOf(i)===2),mp=s.mp[priest];s.members[priest].level=12;s.dispelRows=s.members.map(()=>0);Math.random=()=>0;dispelUndead(priest);if(s.enemy.units[0].hp!==0||s.enemy.units[1].hp!==10||s.enemy.pendingXP||s.mp[priest]!==mp)throw Error('dispel effect');s.enemy.units[0].hp=10;s.enemy.units[0].rewarded=false;s.enemy.units[0].escaped=false;Math.random=()=>.999;dispelUndead(priest);if(s.enemy.units[0].hp!==10)throw Error('dispel failure');}`);console.log('PASS dispel Lv12 vs Lv10/11/12, -10pt per enemy level, clamp, undead only, no MP or XP');

// Exercise movement itself: stale flags/chests or queued logs must not block cell().
drain();
run(`var savedPoisonState=structuredClone(s),savedPoisonRandom=Math.random,savedPoisonMode=mode;
s.area='dungeon';s.enemy=null;s.done=false;s.pendingBoss=null;s.pendingStairs=false;
mode='move';s.logs=[];s.hp=s.members.map(()=>20);
s.ailments=s.members.map(()=>({poison:false,paralysis:0}));
s.cells.forEach(c=>{c.type='';c.trap=false;c.flag=false;c.open=true;delete c.chest});
var poisonId=s.members[0].id,poisonName=NAMES[0],poisonIndex=()=>s.members.findIndex(m=>m.id===poisonId);s.pos=0;s.hp[poisonIndex()]=2;s.ailments[0].poison=true;Math.random=()=>.99;`);
try {
  run(`cell(1);
if(s.pos!==1||s.hp[poisonIndex()]!==0)throw Error('poison death on movement');
var poisonDeathText=poisonName+'は毒で倒れた。';
var poisonDeathEntries=logQueue.filter(e=>e.text===poisonDeathText);
if(poisonDeathEntries.length!==1||poisonDeathEntries[0].hp[0]!==0)throw Error('poison death log / snapshot');
if(logQueue.some(e=>e.text.includes('毒で2ダメージ')))throw Error('exploration poison damage log');`);
  drain();
  run(`cell(0);
if(s.pos!==0||s.hp[poisonIndex()]!==0||logQueue.some(e=>e.text===poisonDeathText))throw Error('duplicate poison death');
if(s.logs.filter(t=>t===poisonDeathText).length!==1)throw Error('rendered poison death count');
s.logs=[];s.members[poisonIndex()].status='ok';s.hp[poisonIndex()]=10;cell(1);
if(s.pos!==1||s.hp[poisonIndex()]!==8)throw Error('nonfatal poison on movement');
if(logQueue.some(e=>e.text.includes('毒')))throw Error('nonfatal poison queued log');`);
  drain();
  run(`if(s.logs.some(t=>t.includes('毒')))throw Error('nonfatal poison rendered log');
s.hp[poisonIndex()]=2;tickAilments();
if(s.hp[poisonIndex()]!==0||logQueue.filter(e=>e.text===poisonDeathText).length!==1||!logQueue.some(e=>e.text===poisonName+'は毒で2ダメージ。'))throw Error('combat poison death and damage logs');`);
  drain();
} finally {
  run(`clearTimeout(logTimer);logTimer=null;logQueue=[];displayVitals=null;displayCombat=undefined;
s=savedPoisonState;Math.random=savedPoisonRandom;mode=savedPoisonMode;refreshNames();`);
}
console.log('PASS exploration poison death once with HP snapshot, silent nonfatal movement and combat poison logs');

run(`s=structuredClone(sixInitial);ensureProfile();if(s.magicPlans.length!==6)throw Error('six-member magic plans');s.magicPlans=[null,null,null];ensureMagic();if(s.magicPlans.length!==6)throw Error('short plan padding');s.members=s.members.slice(0,3);for(const key of PARTY_FIELDS)s[key]=s[key].slice(0,3);s.magicPlans=[null,null,null];ensureMagic();if(s.magicPlans.length!==3)throw Error('legacy three-member magic plans');`);
console.log('PASS magic plans pad to party length and preserve legacy three-member saves');

run(`{
 const caps=[150,200,350,500,1800,2200,3000,3600,6000,6000];
 const equipment=WEAPONS.filter(w=>w.drop===true||w.part);
 for(const [index,cap] of caps.entries()){
  const pool=chestItemPool(index+1),expected=equipment.filter(w=>w.price<=cap);
  if(pool.length!==expected.length||!expected.every(w=>pool.some(x=>x.item===w&&x.weight===1)))throw Error('legacy chest pool on floor '+(index+1));
 }
 const originalCap=CHEST_LOOT.priceCap[0];
 try{
  CHEST_LOOT.priceCap[0]=0;
  const pool=chestItemPool(1);
  if(pool.length!==1||pool[0].weight!==1||pool[0].item.price!==Math.min(...equipment.map(w=>w.price)))throw Error('legacy chest fallback');
 }finally{CHEST_LOOT.priceCap[0]=originalCap}
}`);
console.log('PASS legacy chest equipment by price cap, equal weights on all floors and cheapest fallback');

run(`{let oldRandom=Math.random;try{
let foundFlame=false,foundHoly=false;for(let i=0;i<10000;i++){Math.random=()=>((i*7919)%10000)/10000;let item=weightedLoot(chestItemPool(5));if(item.id==='flamesword')foundFlame=true;Math.random=()=>((i*7919+173)%10000)/10000;item=weightedLoot(chestItemPool(10));if(item.id==='holysword')foundHoly=true}if(!foundFlame||!foundHoly)throw Error('deep floor weighted loot reachability');
for(let floor of [1,5,10]){let chance=CHEST_LOOT.itemChance[floor-1],items=0;for(let i=0;i<10000;i++){s.floor=floor;s.inventory=s.members.map(()=>[]);s.gold=0;let rolls=[(i+.5)/10000,.99,.99];Math.random=()=>rolls.shift()??.99;rewardChest({gold:0});if(s.inventory.some(a=>a.length))items++}if(Math.abs(items/10000-chance)>.02)throw Error('chest item chance floor '+floor+': '+items/10000)}
}finally{Math.random=oldRandom;}}`);
console.log('PASS legacy chest prices, deep items, and 10,000-draw item chance rates');

run(`{
let savedState=structuredClone(s),savedRandom=Math.random;
try{
  s=structuredClone(sixInitial);ensureProfile();s.area='town';s.floor=1;s.gold=10000;
  let legacyIds=['shortbow','longbow','compositebow','dagger','thiefblade','sword','staff','mace','longsword','battleaxe','greatsword','oakstaff','runestaff','starstaff','ironmace','warhammer','sacredmace','cap','helm','robe','leather','chain','plate','boots','greaves','wardrobe'];
  if(legacyIds.some(id=>!weapon(id)))throw Error('legacy equipment ids lost');
  renderShop();let shop=$('#shopitems').innerHTML;
  if(shop.includes('flamesword')||shop.includes('magichelm'))throw Error('shop:false item visible');
  let gold=s.gold,count=s.inventory[0].length;buy('flamesword',0);
  if(s.gold!==gold||s.inventory[0].length!==count)throw Error('shop:false item bought');
  s.floor=1;s.inventory[0]=['sword'];
  const weights={healingPotion:70,antidote:30,paralysisCure:20,greaterPotion:35,elixir:20};
  const total=Object.values(weights).reduce((a,b)=>a+b,0),counts={};
  for(let n=0;n<total;n++){
   const rolls=[.299999,(n+.5)/total];Math.random=()=>rolls.shift();
   dropMedicine();const id=s.inventory[0].pop();counts[id]=(counts[id]||0)+1;
  }
  if(Object.entries(weights).some(([id,weight])=>counts[id]!==weight))throw Error('floor 1 medicine weights');
  Math.random=()=>.30;dropMedicine();if(s.inventory[0].length!==1)throw Error('legacy medicine chance');
  s.members[0].job=0;s.members[0].level=1;s.members[0].str=10;s.inventory[0]=['flamesword'];s.equipped[0]=0;
  s.enemy={units:[{id:'slime',uid:0,row:0,hp:100,rewarded:false}]};Math.random=()=>.525;
  let result=physicalAttack(0,s.enemy.units[0]);if(result.hitsCount!==1)throw Error('weapon hitBonus not applied');
}finally{s=savedState;Math.random=savedRandom;displayCombat=undefined;displayVitals=null;logQueue=[];clearTimeout(logTimer);logTimer=null;renderShop();}
}`);
console.log('PASS expanded equipment ids, shop:false gate, weighted floor 1 medicines, and hitBonus');

run(`{let savedChestState=structuredClone(s),savedChestRandom=Math.random;try{s=structuredClone(sixInitial);ensureProfile();s.members=s.members.slice(0,3);for(const key of PARTY_FIELDS)s[key]=s[key].slice(0,3);s.members.forEach((m,i)=>m.job=i===1?1:i===2?2:0);s.inventory=s.members.map(()=>['sword']);s.equipped=[0,0,0];s.armor=s.members.map(()=>({}));s.floor=1;s.gold=0;let dagger=WEAPONS.find(w=>w.id==='dagger'),staff=WEAPONS.find(w=>w.id==='staff');let rolls=[0,.5,.99];Math.random=()=>rolls.shift()??.99;rewardChest({gold:0,rewardVersion:1,items:['staff']});if(s.inventory[0].at(-1)!=='unid:staff'||!logQueue.some(x=>x.text==='謎の武器を入手。'+NAMES[0]+'が受け取った。'))throw Error('unidentified chest recipient order');s.inventory[1]=Array(10).fill('staff');s.inventory[0]=Array(10).fill('sword');s.inventory[2]=['sword'];let beforeLog=logQueue.length;rolls=[0,.5,.99];Math.random=()=>rolls.shift()??.99;rewardChest({gold:0,rewardVersion:1,items:['staff']});if(s.inventory[2].at(-1)!=='unid:staff'||!logQueue.slice(beforeLog).some(x=>x.text.includes('を入手。')&&x.text.endsWith('が受け取った。')))throw Error('fallback chest recipient');s.inventory=s.members.map(()=>Array(10).fill('sword'));beforeLog=logQueue.length;rolls=[0,.5,.99];Math.random=()=>rolls.shift()??.99;rewardChest({gold:0,rewardVersion:1,items:['staff']});if(logQueue.slice(beforeLog).filter(x=>x.text==='謎の武器を見つけたが、アイテムがいっぱいだ。').length!==1)throw Error('full chest inventory');}finally{s=savedChestState;Math.random=savedChestRandom;}}`);
console.log('PASS chest item unusable, full inventory and normal receipt logs');

// Isolate reward cases from the shared combat fixtures and their random overrides.
drain();run(`{let savedXPState=structuredClone(s);try{
  s=structuredClone(sixInitial);s.area='dungeon';s.done=false;
  s.enemy={units:[],chestBattle:true};
  for(let [total,alive,expected] of [[100,[0,2,5],33],[100,[4],100],[2,[0,2,5],1],[0,[0,2,5],0],[100,[],0]]){
    s.hp=s.members.map((_,i)=>alive.includes(i)?20:0);
    let before=s.members.map(m=>m.xp),logCount=logQueue.length;
    s.enemy.pendingXP=total;awardVictory(s.enemy);
    if(s.members.some((m,i)=>m.xp!==before[i]+(alive.includes(i)?expected:0)))throw Error('survivor XP split / dead exclusion');
    let rewardLogs=logQueue.slice(logCount).filter(x=>x.text.startsWith('生存者は経験値'));
    if(expected?rewardLogs.length!==1||rewardLogs[0].text!=='生存者は経験値'+expected+'を獲得。':rewardLogs.length!==0)throw Error('per survivor XP log');
    let paid=s.members.map(m=>m.xp).join();awardVictory(s.enemy);
    if(s.members.map(m=>m.xp).join()!==paid||s.enemy.pendingXP!==0)throw Error('duplicate XP award');
  }
}finally{s=savedXPState;}}`);drain();
console.log('PASS XP split 100/3=33, 100/1=100, dead exclusion, minimum 1, zero reward, no survivors, per-person log and duplicate guard');

// 10-floor trap configuration and scaling regression.
drain();run(`if(trapPower(1)!==1||trapPower(5)!==2||trapPower(10)!==3.25||trapPower(11)!==3.25)throw Error('trap power bounds');for(let f=1;f<=10;f++){fresh(f);if(size()!==Math.min(12,6+2*f)||trapCount(f,size())!==[9,15,23,24,26,27,29,30,31,31][f-1])throw Error('floor config '+f)}s.members=s.members.slice(0,1);s.hp=[100];s.ailments=[{poison:false,paralysis:0}];Math.random=()=>0;s.floor=1;let needle=s.cells[s.pos];needle.trap=true;triggerFloorTrap(needle);if(s.hp[0]!==100-7)throw Error('floor 1 needle baseline');s.hp[0]=100;s.floor=10;needle.trap=true;triggerFloorTrap(needle);if(s.hp[0]!==100-Math.floor(7*3.25))throw Error('floor 10 needle scaling');s.hp[0]=100;triggerChestTrap({trap:'needle'});if(s.hp[0]!==100-Math.floor(7*3.25))throw Error('chest needle scaling');`);drain();console.log('PASS 10-floor trap configuration and scaling');

require('./final-boss.cjs');
require('./encounter-adjustments.cjs');
require('./partner-formation.cjs');
require('./formation-chain.cjs');
require('./enemy-group-advance.cjs');
require('./monster-regeneration.cjs');

require('./death-status.cjs');
require('./temple.cjs');
require('./library.cjs');
require('./resistance.cjs');
require('./target-select.cjs');
require('./auto-reorder.cjs');
require('./petrify.cjs');
require('./enemy-spells.cjs');
require('./ailments.cjs');
require('./fear.cjs');
require('./sleep-recuperation.cjs');
require('./monster-level-hit.cjs');

const html=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8');if(/id=["'](?:room|inncost|innopen|inndialog|stable)["']/.test(html)||html.includes('宿屋')||html.includes('馬小屋'))throw Error('inn remains in UI');console.log('PASS inn removed from town UI');

require('./keynav.cjs');

require('./makanito.cjs');
require('./attack-retarget.cjs');
require('./dispel-row.cjs');
require('./quick-attack.cjs');

require('./floodfill.cjs');

require('./notion-sync.cjs');
require('./spell-sync-logic.cjs');
require('./spells-update.cjs');
require('./weapon-effects.cjs');
require('./reload.cjs');

require('./spell-list.cjs');
require('./pitfall.cjs');
require('./rise-trap.cjs');
require('./travel-characterization.cjs');
require('./action-order.cjs');
require('./hide-ambush.cjs');
require('./race-slayer.cjs');

require('./xp-curve.cjs');
require('./class-change.cjs');
require('./elite-jobs.cjs');
require('./training-menu.cjs');

require('./flag-sight.cjs');
require('./stat-growth.cjs');

require('./save-transfer.cjs');
require('./item-box.cjs');
require('./item-stacking.cjs');
require('./inventory-ui.cjs');

require('./notion-equipment-effects.cjs');

require('./chest-loot.cjs');
require('./loot-recipient.cjs');
require('./legacy-save.cjs');
require('./css-structure.cjs');

require('./item-identification.cjs');

require('./monster-sprites.cjs');
require('./floor5-zones.cjs');
require('./floor6-wrap-around.cjs');
require('./floor6-shrinking-blind-zone.cjs');
require('./wall-cells-floor6-room.cjs');
require('./reload-duplicate-down-stairs.cjs');
