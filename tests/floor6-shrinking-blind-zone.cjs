const assert = require('node:assert/strict');
const { game } = require('../scripts/sim/harness.cjs');

function checkMap(g, blind) {
  const board = g.run("$('#board').innerHTML");
  const count = g.run('s.cells.length');
  assert.equal((board.match(/class="cell blind\b/g) || []).length, blind ? count : 0);
  assert.equal((board.match(/class="cell-number"/g) || []).length, blind ? 0 : count);
  assert.equal(board.includes('direction-marker'), !blind);
  assert.equal(g.run("$('#mapblindnotice').hidden"), !blind);
  return board;
}

function checkCircle(board, radius, frame = 'zoneframe') {
  const inside = (x,y) => Math.hypot(x-5.5,y-5.5) <= radius;
  const cells = [...board.matchAll(/class="(cell [^"]*)" data-i="(\d+)"/g)];
  assert.equal(cells.length, 144);
  for (const [,classes,index] of cells) {
    const x = index%12, y = Math.floor(index/12);
    const expected = [];
    if (inside(x,y)) {
      if (y>0 && !inside(x,y-1)) expected.push(frame+'-top');
      if (x<11 && !inside(x+1,y)) expected.push(frame+'-right');
      if (y<11 && !inside(x,y+1)) expected.push(frame+'-bottom');
      if (x>0 && !inside(x-1,y)) expected.push(frame+'-left');
      if (expected.length) expected.unshift(frame);
    }
    assert.deepEqual(classes.split(' ').filter(c => c.includes('frame')).sort(), expected.sort(),
      `radius ${radius}, cell ${index}`);
  }
}

{
  const g = game(null, () => 0);
  g.run(`
    fresh(6);
    // Model a pre-175 save so the original 117/120-cell boundaries stay covered.
    for(const c of s.cells)if(c.type==='wall')c.type='';
    function explore(count) {
      // Keep the corner and center open for the two map views.
      const safe = s.cells.filter((c,i) => !c.trap && i!==0 && i!==65);
      s.cells[0].open = s.cells[65].open = true;
      safe.forEach((c,i) => c.open = i < count-2);
    }
  `);
  assert.equal(g.run("$('#mapblindnotice').hidden"), true);
  g.run("$('#maptoggle').onclick()");
  checkCircle(checkMap(g,true), Infinity);
  const logs = g.run('JSON.stringify(s.logs)');
  // 117 safe cells on a legacy floor. Disarming three traps makes each exact cutoff reachable.
  for (const [total, stages] of [
    // 181: cutoffs are opened-cell counts, so both denominators share 11/51/82/92.
    [117, [[11,Infinity],[12,6],[51,6],[52,3],[82,3],[83,1.5],[92,1.5],[93,0],[117,0]]],
    [120, [[11,Infinity],[12,6],[51,6],[52,3],[82,3],[83,1.5],[92,1.5],[93,0],[120,0]]],
  ]) {
    if (total===120) g.run('s.cells.filter(c=>c.trap).slice(0,3).forEach(c=>{c.trap=false;c.disarmed=true})');
    assert.equal(g.run('s.cells.filter(c=>!c.trap).length'), total);
    for (const [opened,radius] of stages) {
      g.run(`explore(${opened}); s.light=true`);
      assert.equal(g.run('s.cells.filter(c=>c.open).length'), opened);
      const mask = g.run('s.cells.map((_,i)=>{s.pos=i;return isMapBlind()})');
      for (let i=0; i<144; i++) {
        assert.equal(mask[i], Math.hypot(i%12-5.5,Math.floor(i/12)-5.5)<=radius,
          `${opened}/${total} open, cell ${i}`);
      }
      g.run('setPlayerPosition(0); render()');
      checkCircle(checkMap(g,radius===Infinity),radius);
      g.run('setPlayerPosition(65); render()');
      checkCircle(checkMap(g,radius>0),radius);
      g.run('s.light=false; render()');
      assert.doesNotMatch(checkMap(g,radius>0), /zoneframe|antiframe/);
    }
  }
  assert.equal(g.run('JSON.stringify(s.logs)'), logs);
}
console.log('PASS 174 6F threshold boundaries, all positions, map masking, notice, light frames and silent changes');

{
  const g = game(null, () => 0);
  g.run('fresh(6); s.cells.filter(c=>!c.trap&&c.type!=="wall").slice(0,40).forEach(c=>c.open=true); s.milwaSteps=5; save()');
  const resumed = game(g.run("localStorage.getItem('ash-v1')"), () => 0);
  resumed.run("$('#maptoggle').onclick()");
  checkCircle(checkMap(resumed,false),6);
  resumed.run('reloadFloor(); render()');
  resumed.drain();
  assert.equal(resumed.run('s.cells.filter(c=>c.open).length'),1);
  checkCircle(checkMap(resumed,true),Infinity);
}
console.log('PASS 174 6F saved exploration restores the circle and reloadFloor resets it');

{
  const g = game(null, () => 0);
  g.run("fresh(3); s.light=true; setPlayerPosition(65); render(); $('#maptoggle').onclick()");
  checkCircle(checkMap(g,true),3);
  g.run('s.cells.forEach(c=>c.open=!c.trap); setPlayerPosition(0); render()');
  checkCircle(checkMap(g,false),3);
  g.run('fresh(4); s.light=true; setPlayerPosition(0); render()');
  checkCircle(checkMap(g,false),3,'antiframe');
  g.run("fresh(5); s.floorZones=['blind','anti',null,null]; s.light=true; setPlayerPosition(0); render()");
  assert.match(checkMap(g,true), /zoneframe-right zoneframe-bottom" data-i="65"/);
  g.run('setPlayerPosition(143); render()');
  assert.match(checkMap(g,false), /antiframe-bottom antiframe-left" data-i="66"/);
  for (const floor of [1,2,7,8,9,10]) {
    g.run(`fresh(${floor}); s.light=true; setPlayerPosition(0); render()`);
    assert.doesNotMatch(checkMap(g,false), /zoneframe|antiframe/);
  }
}
console.log('PASS 174 unchanged 3F/4F circles, 5F quadrant frames and normal maps on other floors');
