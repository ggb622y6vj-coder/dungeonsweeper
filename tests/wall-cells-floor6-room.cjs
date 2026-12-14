const assert = require('node:assert/strict');
const { game } = require('../scripts/sim/harness.cjs');
const { createParty, seededRandom } = require('../scripts/sim/combat.cjs');
const read = (g, expr) => JSON.parse(g.run(`JSON.stringify(${expr})`));
const save = g => g.run("localStorage.getItem('ash-v1')");
const cells = Array.from({length:144}, (_,i)=>i);
const distance = i => Math.max(Math.abs(i%12-6),Math.abs(Math.floor(i/12)-6));
const ring = cells.filter(i=>distance(i)===2);
const doors = [54,102,76,80];
const guardianCells = [66,90,77,79];

function setup() {
  const g = game(null, seededRandom(175));
  createParty(g,[1,2,3]);
  g.drain();
  // Start at 0 with the north door open. Subsequent movement avoids encounters.
  g.run('Math.random=()=>0; fresh(6); Math.random=()=>.99');
  return g;
}

function checkRoom(g, defeated) {
  const {cells:board,start,boss,pos} = read(g,'s');
  assert(guardianCells.includes(boss));
  assert.equal(board[boss].type,defeated?'down':'boss');
  assert.equal(board.filter(c=>c.type==='boss'||c.type==='down').length,1);
  assert.equal(board[start].type,'stairs');
  assert(distance(start)>2);
  assert(g.run('chebyshevDistance(s.start,s.boss)>2'));
  assert.equal(board.filter(c=>c.trap).length,27);
  assert.equal(g.run('num(s.pos)'),0);
  assert.equal(board[pos].trap,false);
  assert.equal(board.filter(c=>c.type==='elevator').length,1);
  const openings = ring.filter(i=>board[i].type!=='wall');
  assert.equal(openings.length,1);
  assert(doors.includes(openings[0]));
  for(const i of cells) {
    if(distance(i)<=2) {
      assert.equal(board[i].trap,false);
      if(i!==boss)assert.equal(board[i].type,ring.includes(i)&&i!==openings[0]?'wall':'');
    } else assert.notEqual(board[i].type,'wall');
  }
  return {door:openings[0],boss};
}

{
  const g = game(null,seededRandom(175));
  const freshDoors = new Set(), rerolledDoors = new Set();
  const freshGuardians = new Set(), rerolledGuardians = new Set();
  g.run('s.elevatorFloors=[6]');
  for(let n=0;n<48;n++) {
    const defeated=n%2===1;
    g.run(`s.guardiansDefeated=${defeated?'[6]':'[]'};fresh(6)`);
    const fresh = checkRoom(g,defeated);
    freshDoors.add(fresh.door);
    freshGuardians.add(fresh.boss);
    g.run("s.pos=s.cells.findIndex((c,i)=>!c.trap&&!c.type&&i<48); s.cells[s.pos].open=true; reloadFloor()");
    const rerolled = checkRoom(g,defeated);
    rerolledDoors.add(rerolled.door);
    rerolledGuardians.add(rerolled.boss);
  }
  assert.deepEqual(freshDoors,new Set(doors));
  assert.deepEqual(rerolledDoors,new Set(doors));
  assert.deepEqual(freshGuardians,new Set(guardianCells));
  assert.deepEqual(rerolledGuardians,new Set(guardianCells));
  for(const floor of [1,2,3,4,5,7,8,9,10]) {
    g.run(`fresh(${floor})`);
    assert(!g.run("s.cells.some(c=>c.type==='wall')"));
    g.run('reloadFloor()');
    assert(!g.run("s.cells.some(c=>c.type==='wall')"));
  }
}
console.log('PASS 175 room perimeter, four doors, guardian, traps, start, elevator, rerolls and other floors');

{
  const g = setup();
  g.run(`s.pos=54; Object.assign(s.cells[54],{open:true,spent:true});
    s.members[0].known=['reload'];s.mp[0]=20`);
  const before = read(g,'s.cells[54]');
  assert(g.run("castMagic(0,'reload',null)"));
  assert.deepEqual(read(g,'s.cells[54]'),before);
  assert.deepEqual(read(g,"[s.pos,...s.cells.flatMap((c,i)=>c.type==='wall'?[i]:[])]"),
    [54,...ring.filter(i=>i!==54&&i!==80)]);
  assert.equal(g.run('s.cells.filter(c=>c.trap).length'),27);
  g.drain();
  g.run('s.pos=79; s.cells[79].open=true; reloadFloor()');
  assert.deepEqual(read(g,'[s.pos,s.boss,s.cells[79].type,s.pendingBoss,s.pendingStairs,s.enemy]'),
    [79,79,'boss',null,false,null]);
  g.drain();
  g.run("move('forward')");g.drain();
  g.run("move('back')");g.drain();
  assert.deepEqual(read(g,'s.pendingBoss'),{previous:80});
  g.run('answerBoss(true)');g.drain();
  assert(g.run('s.enemy.boss'));
  g.run('for(const e of s.enemy.units){e.hp=0;e.rewarded=true} finishMonsterBattle()');
  assert.deepEqual(read(g,'[s.cells[79].type,s.pendingStairs]'),['down','down']);
  g.drain();
  g.run('answerStairs(false)');g.drain();
  g.run('reloadFloor()');g.drain();
  assert.deepEqual(read(g,'[s.pos,s.boss,s.cells[79].type,s.pendingBoss,s.pendingStairs]'),[79,79,'down',null,false]);
  g.run("move('forward')");g.drain();
  g.run("move('back')");g.drain();
  g.run('answerStairs(true)');
  assert.equal(g.run('s.floor'),7);
}
console.log('PASS 175 reroll on old doorway and drawn guardian cell, guardian on re-entry, victory and travel to 7F');

for(const [start,defeated] of [[52,false],[65,false],[78,false],[79,false],[79,true]]) {
  const old = setup();
  old.run(`for(const c of s.cells){c.type='';c.open=false}
    s.start=s.pos=${start};s.boss=143;s.cells[143].type=${defeated?"'down'":"'boss'"};
    s.guardiansDefeated=${defeated?'[6]':'[]'};s.relic=${defeated};
    Object.assign(s.cells[s.pos],{type:'stairs',open:true});save()`);
  const g = game(save(old),()=>.99);
  assert.deepEqual(read(g,'s.cells'),read(old,'s.cells'));
  g.run('reloadFloor()');g.drain();
  const type=start===79?(defeated?'down':'boss'):'stairs';
  assert.deepEqual(read(g,'[s.start,s.pos,s.boss,s.cells[s.pos].type,s.pendingBoss,s.pendingStairs]'),
    [start,start,79,type,null,false]);
  assert.equal(g.run("s.cells.filter(c=>c.type==='wall').length"),start===52?14:15);
  if(start===79) {
    g.run('cell(78)');g.drain();
    g.run('cell(79)');g.drain();
    g.run(defeated?'answerStairs(false)':'answerBoss(false)');g.drain();
    assert.equal(g.run('s.pendingStairs'),true);
    g.run('answerStairs(true)');
    assert.equal(g.run('s.floor'),5);
  }
  g.run('fresh(6)');
  assert(distance(g.run('s.start'))>2);
}
console.log('PASS 175 wall-free legacy save and preserved ascent on the ring, inside and on a shared cell');

for(const [position,shared,defeated] of [[78,false,false],[79,false,true],[79,true,true]]) {
  const old = setup();
  const type=defeated?'down':'boss';
  old.run(`s.cells[s.boss].type='';s.boss=s.pos=${position};
    s.cells[s.boss]={type:'${type}',open:true,trap:false,flag:false,spent:true};
    s.guardiansDefeated=${defeated?'[6]':'[]'};s.relic=${defeated};
    if(${shared}){s.cells[s.start].type='';s.start=s.pos}save()`);
  const g = game(save(old),()=>0);
  assert.deepEqual(read(g,'[s.boss,s.cells[s.pos].type]'),[position,type]);
  g.run('reloadFloor()');g.drain();
  assert.deepEqual(read(g,'[s.pos,s.boss,s.cells[s.pos].type,s.cells[s.pos].open,s.cells[s.pos].spent,s.pendingBoss,s.pendingStairs,s.enemy]'),
    [position,66,shared?'stairs':'',true,true,null,false,null]);
  assert.deepEqual(read(g,"s.cells.flatMap((c,i)=>c.type==='boss'||c.type==='down'?[i]:[])"),[66]);
}
console.log('PASS 175 reroll moves the old guardian or descent off the current cell and restores a shared ascent');

function button(g,i) {
  return g.run("$('#board').innerHTML").split('</button>').find(b=>b.includes(`data-i="${i}"`));
}
{
  const g = setup();
  g.run(`s.pos=90;s.dir=0;s.cells.forEach((c,i)=>c.open=!c.trap&&c.type!=='wall'&&i!==120);
    render();`);
  for(const i of [101,102,103]) {
    assert.match(button(g,i),/未探索/);
    assert.doesNotMatch(button(g,i),/壁|wall/);
  }
  g.run("$('#board').onclick({target:{closest:()=>({dataset:{i:'102'}})}})");g.drain();
  assert.equal(g.run('s.logs[0]'),'壁には旗を立てられない。');
  assert.match(button(g,102),/未探索/);
  g.run("move('right');move('right')");
  assert.match(g.run("$('#scene').innerHTML"),/正面：壁.*wall-face/s);
  for(const i of [101,102,103])assert.match(button(g,i),/cell wall.*aria-label="\d+行\d+列 壁"><span class="cell-number" style=""><\/span>$/);
  assert.match(button(g,100),/未探索/);
  g.run("$('#frontflag').onclick()");g.drain();
  assert.equal(g.run('s.logs[0]'),'壁には旗を立てられない。');
  assert.equal(g.run('s.cells[102].flag'),false);
  g.run("move('left');move('left');rememberFloor();save()");
  const resumed=game(save(g),()=>.99);
  for(const i of [101,102,103])assert.match(button(resumed,i),/cell wall.*aria-label="\d+行\d+列 壁"><span class="cell-number" style=""><\/span>$/);
  assert(g.run("s.floors[6].cells[102].wallSeen&&!s.cells[102].open"));
  g.run('s.ailments[0].poison=true; s.milwaSteps=6; s.previousPos=89; Math.random=()=>{throw Error("unexpected roll")}');
  const before = read(g,'[s.hp,s.previousPos,s.pos,s.milwaSteps,s.enemy]');
  for(const [action,dir] of [['forward',2],['back',0],['strafeLeft',3],['strafeRight',1]]) {
    g.run(`s.dir=${dir};move('${action}')`);g.drain();
    assert.deepEqual(read(g,'[s.hp,s.previousPos,s.pos,s.milwaSteps,s.enemy]'),before);
    assert.equal(g.run('s.logs[0]'),'外壁が行く手を塞いでいる。');
  }
  assert.equal(g.run('num(90)'),0);
  assert.equal(g.run('s.cells[91].trap=true;num(90)'),1);
}
console.log('PASS 175 hidden and saved wall views, flag refusal, all movement actions, no ticks or rolls, numbers');

{
  const g = setup();
  g.run(`s.pos=65;s.dir=0;s.inventory[2]=['scoutingdagger','headlight'];s.equipped[2]=0;
    s.armor[2].head=1;s.cells[65].open=true;revealHeadlight()`);
  assert(g.run('s.cells[66].open&&s.cells[77].open'));
  assert(!g.run("s.cells.some(c=>c.type==='wall'&&c.open)"));
  assert.equal(g.run('canThiefDisarm(2)'),false);
  g.run(`s.cells[53].safe=true;encounter(65);Math.random=()=>0;victoryWeaponEffects(s.enemy)`);
  assert(g.run("logQueue.some(e=>e.text.includes('開ける安全なマスはなかった'))"));
  assert.equal(g.run('s.cells[53].open'),false);
  g.drain();
  // Both an obsolete escapeTo and the first open fallback may now be walls.
  g.run('s.cells[53].open=true;s.enemy.escapeTo=53;flee()');g.drain();
  assert.equal(g.run('s.pos'),66);
}
{
  const g=setup();
  g.run(`s.cells.forEach(c=>{c.trap=false;c.open=false});s.cells[54].flag='power';
    s.members[1].known=['floodfill'];s.mp[1]=20`);
  assert(g.run("castMagic(1,'floodfill',null)"));g.drain();
  assert.deepEqual(read(g,'s.cells.flatMap((c,i)=>!c.open?[i]:[])'),cells.filter(i=>distance(i)<=2));
  g.run('flag(54)');
  assert(g.run("castMagic(1,'floodfill',null)"));g.drain();
  assert(g.run("s.cells.every(c=>c.open===(c.type!=='wall'))"));
  g.run('checkElevatorUnlock()');
  assert(g.run('s.elevatorFloors.includes(6)'));
}
console.log('PASS 175 headlight, thief, victory weapon, flee and floodfill blocked by the wall ring');

{
  const g=setup();
  assert.equal(g.run("var safeCells=s.cells.filter(c=>!c.trap&&c.type!=='wall');safeCells.length"),102);
  for(const [opened,radius] of [[10,Infinity],[11,6],[30,6],[31,3],[50,3],[51,1.5],[81,1.5],[82,0],[101,0]]) {
    g.run(`safeCells.forEach((c,i)=>c.open=i<${opened});checkElevatorUnlock()`);
    assert.equal(g.run('mapZoneRadius()'),radius);
    assert(!g.run('s.elevatorFloors.includes(6)'));
  }
  g.run('safeCells.at(-1).open=true;checkElevatorUnlock()');
  assert(g.run('s.elevatorFloors.includes(6)'));
  assert(distance(g.run("s.cells.findIndex(c=>c.type==='elevator')"))>2);
  assert.equal(g.run("s.cells.filter(c=>c.type==='wall'&&!c.open).length"),15);
}
console.log('PASS 175 map radius on 102 explorable cells and elevator unlock with closed walls');

function checkBody(g,origin) {
  const {cells:board,corpses:[body]}=read(g,'s');
  const steps=i=>Math.abs(i%12-origin%12)+Math.abs(Math.floor(i/12)-Math.floor(origin/12));
  const normal=cells.filter(i=>!board[i].type&&!board[i].trap&&!board[i].chest);
  assert.equal(board[origin].type,'wall');
  assert.equal(board[origin].open,false);
  assert(normal.includes(body.cell));
  assert.equal(steps(body.cell),Math.min(...normal.map(steps)));
  assert.equal(body.gold,175);
  assert.equal(body.floor,6);
  assert.equal(board.filter(c=>c.trap).length,27);
}
{
  const g=setup();
  // Only walls remain eligible. The first wall at (4,4) has two blocked
  // neighbors. The nearest normal cell must survive defeat and regeneration.
  g.run(`s.gold=175;s.members[1].status='stone';
    s.cells.forEach(c=>{if(!c.type&&!c.trap)c.flag='power'});
    s.cells[1].flag=false;s.cells[1].trap=true;
    var rolls=[.92,0,0];Math.random=()=>rolls.shift()??.99;move('forward')`);
  assert.deepEqual(read(g,'[s.pos,s.previousPos,s.done,s.defeatPending,s.gold]'),[52,1,true,true,0]);
  const queue=read(g,'logQueue');
  assert.deepEqual(queue.map(e=>e.text),['罠だ！','転移の罠！ 一行は別の部屋に飛ばされた。','石の中にいる。',
    '一行は全滅した。遺体は迷宮に残された。町で態勢を立て直そう。']);
  assert(queue[1].hp.every(h=>h>0));
  const expectedHp=queue[1].hp.map((hp,i)=>i===1?hp:0);
  const expectedStatuses=expectedHp.map((_,i)=>i===1?'stone':'dead');
  assert.deepEqual(queue[2].hp,expectedHp);
  assert.deepEqual(queue[2].members.map(m=>m.status),expectedStatuses);
  assert.deepEqual(read(g,'s.corpses[0].records.map(r=>r.hp)'),expectedHp);
  assert.deepEqual(read(g,'s.corpses[0].records.map(r=>r.members.status)'),expectedStatuses);
  checkBody(g,52);
  g.drain();
  assert.deepEqual(read(g,'[s.area,s.members.length,s.corpses.length]'),['town',0,1]);
  const resumed=game(save(g),seededRandom(176));
  createParty(resumed,[0]);resumed.drain();
  resumed.run(`Math.random=()=>.99;fresh(6);var dest=s.corpses[0].cell;
    s.pos=around(dest).find(i=>adjacent(i,dest)&&!isWall(s.cells[i]));cell(dest)`);
  assert.deepEqual(read(resumed,'[s.corpses.length,s.reserve.length,s.gold]'),[0,3,175]);
  assert(resumed.run("logQueue.some(e=>e.text==='遺体を回収した。')"));
}
{
  const g=setup();
  g.run("s.corpses=[{floor:6,cell:54,gold:175,records:[]}]; fresh(6)");
  checkBody(g,54);
  g.run('s.corpses[0].cell=80; Math.random=()=>0; reloadFloor()');
  checkBody(g,80);
}
console.log('PASS 175 teleport death snapshots, nearest recoverable bodies, regeneration and reroll');

for(const [from,travel] of [[5,'descendPitfall()'],[7,'ascendRise()'],[5,'travelElevator(6)'],[5,"castMagic(0,'malor',6)"]]) {
  const g=setup();
  g.run(`s.elevatorFloors=[5,6];placeElevator();
    for(const c of s.cells)if(!c.type)c.flag='power';
    rememberFloor();var floors=s.floors;fresh(${from});s.floors=floors;
    s.members[0].known=['malor'];s.mp[0]=20;${travel}`);
  assert.equal(g.run('s.floor'),6,travel);
  assert.equal(g.run('s.cells[s.pos].type'),travel.startsWith('travelElevator')?'elevator':'stairs',travel);
  assert(!g.run("s.cells.some(c=>c.type==='wall'&&c.open)"));
}
console.log('PASS 175 walls excluded from pitfall, rise, elevator and warp arrivals');
