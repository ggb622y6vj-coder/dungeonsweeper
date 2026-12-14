const assert = require('node:assert/strict');
const { game } = require('../scripts/sim/harness.cjs');
const { createParty } = require('../scripts/sim/combat.cjs');
const read = (g, expr) => JSON.parse(g.run(`JSON.stringify(${expr})`));

function cornerParty() {
  const g = game(null, () => .5);
  createParty(g, [2]);
  g.drain();
  g.run(`
    fresh(6);
    s.cells.forEach(c => Object.assign(c,{trap:false,open:false,type:''}));
    s.pos=0; s.dir=0; s.cells[0].open=true;
  `);
  return g;
}

{
  const g = cornerParty();
  g.run('s.light=true; s.cells[132].open=true; s.cells[11].flag="power"; render()');
  assert.deepEqual(read(g, '[target(),target(-1),target(1),...diagonalSight()]'), [132,11,1,143,133]);
  assert.deepEqual(read(g, '[0,-1,1].map(t=>face(target(t)).symbol)'), ['0','⚑','？']);
  assert.deepEqual(read(g, '[adjacent(0,132),adjacent(0,11),adjacent(0,143),adjacent(0,2)]'),
    [true,true,false,false]);
  // Clicking the wrapped neighbor toggles its flag, without moving the party.
  g.run("$('#board').onclick({target:{closest:()=>({dataset:{i:'11'}})}})");
  assert.deepEqual(read(g, '[s.pos,s.cells[11].flag]'), [0,false]);
  for (const [action,from,to] of [['forward',0,132],['back',132,0],['strafeLeft',0,11],['strafeRight',11,0]]) {
    g.run(`move('${action}')`);
    g.drain();
    assert.deepEqual(read(g, '[s.previousPos,s.pos,s.dir]'), [from,to,0], action);
  }
  assert.doesNotMatch(g.run("s.logs.join(' ')"), /外壁|隣接/);
  // An open cell at 1 would win the fallback scan if 11 were considered too far.
  g.run('s.cells[1].open=true; encounter(s.pos)');
  g.drain();
  g.run('Math.random=()=>0; flee()');
  g.drain();
  assert.deepEqual(read(g, '[s.pos,s.previousPos,s.enemy]'), [11,0,null]);
}
console.log('PASS 173 wrapped movement, facing, sight, board flag click and escape');

{
  const g = cornerParty();
  assert.deepEqual(read(g, 'around(0)'), [1,11,12,13,23,132,133,143]);
  g.run(`
    for(const i of [11,132,143])s.cells[i].trap=true;
    s.cells[143].flag='power'; s.cells[133].flag='guard';
    s.inventory[0].push('headlight'); s.armor[0].head=s.inventory[0].length-1;
    revealHeadlight(); save();
  `);
  assert.deepEqual(read(g, 's.cells.flatMap((c,i)=>c.open?[i]:[])'), [0,1,12,13,23,133]);
  const loaded = game(g.run("localStorage.getItem('ash-v1')"), () => .5);
  assert.deepEqual(read(loaded, '[s.floor,target(),num(0),flagSightCount()]'), [6,132,3,2]);
  assert.deepEqual(read(loaded, '(({number,flags,correctFlags})=>[number,flags,correctFlags])(snapshotWeaponEffects())'), [3,2,1]);
  loaded.run('s.cells[143].trap=false');
  assert.equal(loaded.run('num(0)'), 2);
}
{
  const g = cornerParty();
  // Flags cut off every route except the diagonal across both edges.
  g.run(`
    s.cells.forEach((c,i)=>c.flag=i===0||i===143?false:'power');
    s.members[0].known=['floodfill']; s.mp[0]=10;
  `);
  assert.equal(g.run("castMagic(0,'floodfill',null)"), true);
  g.drain();
  assert.deepEqual(read(g, 's.cells.flatMap((c,i)=>c.open?[i]:[])'), [0,143]);
}
console.log('PASS 173 wrapped traps, flags, headlight, saved floor, weapon snapshot and floodfill');

{
  const g = game(null, () => .5);
  // Sample every legal start for each guardian, including all four corners,
  // with traps drawn from both ends of the pool.
  function wrappedDistance(i,j) {
    const x=Math.abs(i%12-j%12), y=Math.abs(Math.floor(i/12)-Math.floor(j/12));
    return Math.max(Math.min(x,12-x),Math.min(y,12-y));
  }
  for (const [index,boss] of [66,90,77,79].entries()) {
    const guardianRoll=(index+.5)/4;
    const expected = Array.from({length:144}, (_,i)=>i)
      .filter(i=>wrappedDistance(i,78)>2&&wrappedDistance(i,boss)>2);
    for (const [k,start] of expected.entries()) {
      const startRoll=(k+.5)/expected.length;
      g.run(`var rolls=[${guardianRoll},${startRoll},0]; Math.random=()=>rolls.shift()??${k%2 ? .999 : 0}; fresh(6)`);
      for (const stage of ['fresh','reloadFloor']) {
        if (stage==='reloadFloor') g.run(`rolls=[${guardianRoll}]; reloadFloor()`);
        assert.deepEqual(read(g, '[s.start,s.boss,num(s.start),s.cells.filter(c=>c.trap).length]'), [start,boss,0,27], stage);
      }
    }
  }
  // Away from the stairs, only the current cell gets a safe neighborhood.
  g.run('fresh(6); s.pos=6; s.cells[6].trap=false; Math.random=()=>.999; reloadFloor()');
  assert.deepEqual(read(g, '[s.start,s.cells[s.start].trap,s.cells[s.boss].trap,s.cells[s.pos].trap,num(s.pos)]'),
    [143,false,false,false,0]);
  assert.deepEqual(read(g, 'around(s.start).filter(i=>s.cells[i].trap)'), [120,130,131,132,142]);
}
console.log('PASS 173 wrapped guardian exclusion and safe cells on fresh and reloaded 6F');

{
  const g = game(null, () => .5);
  for (const floor of [1,2,3,4,5,7,8,9,10]) {
    g.run(`fresh(${floor}); s.pos=0; s.dir=0; s.light=true;
      s.cells.forEach((c,i)=>c.trap=[1,size()-1,size()*(size()-1),s.cells.length-1].includes(i));
      move('forward')`);
    g.drain();
    assert.deepEqual(read(g, '[s.pos,target(),target(-1),...diagonalSight(),num(0),face(target()).label,s.logs[0]]'),
      [0,-1,-1,-1,-1,1,'壁','外壁が行く手を塞いでいる。'], `${floor}F`);
    assert.match(g.run("$('#scene').innerHTML"),/正面：壁 、左：壁 .*class="wall-face"[^>]*><path d="M200 150H440/s, `${floor}F`);
  }
}
console.log('PASS 173 unchanged corner numbers, sight and wall log on all other floors');
