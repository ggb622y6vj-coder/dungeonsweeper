const assert = require('node:assert/strict');
const { game } = require('../scripts/sim/harness.cjs');
const { createParty } = require('../scripts/sim/combat.cjs');

const g = game(null, () => .99);
createParty(g, [0]);
g.drain();
const read = expression => JSON.parse(g.run(`JSON.stringify(${expression})`));
const regenerationLogs = () => read("logQueue.filter(entry=>entry.text.endsWith('の列はHPが回復した。')).map(entry=>entry.text)");

assert.deepEqual(read('ENEMIES.filter(d=>d.regen).map(d=>[d.id,d.regen]).sort()'), [
  ['blob', 1], ['daidaraboti', 2], ['ettin', 3], ['fleshgolem', 3], ['ganyu', 3],
  ['greaterdemon', 3], ['rafflesia', 1], ['warbear', 1], ['watcher', 1],
]);

g.run(`
  function unit(id, uid, row, hp, extra={}){
    return {...makeEnemy(id,uid),row,hp,maxHP:10,sleep:2,...extra};
  }
  s.area='dungeon';
  s.enemy={boss:true,initiative:'normal',units:[
    unit('blob',0,7,8,{poison:true}),
    unit('watcher',1,3,5,{identified:true}),
    unit('rafflesia',2,9,6),
    unit('blob',3,7,9),
    unit('blob',4,7,1,{poison:true}),
    unit('blob',5,7,0,{rewarded:true}),
    unit('blob',6,4,10),
    unit('slime',7,1,6),
  ]};
  s.commands.fill('guard');
  attack();
`);

const blobLog = '泡立つ膜の列はHPが回復した。';
assert.deepEqual(regenerationLogs(), [blobLog, '地獄の獄卒の列はHPが回復した。', '巨大な花の列はHPが回復した。']);
assert.deepEqual(read('s.enemy.units.map(e=>e.hp)'), [7, 6, 7, 10, 0, 0, 10, 6]);
assert.deepEqual(read('visibleCombat().units.map(e=>e.hp)'), [8, 5, 6, 9, 1, 0, 10, 6]);
assert.deepEqual(read(`logQueue.slice(-4).map(entry=>entry.enemy.units.map(e=>e.hp))`), [
  [6, 5, 6, 9, 0, 0, 10, 6],
  [7, 5, 6, 10, 0, 0, 10, 6],
  [7, 6, 6, 10, 0, 0, 10, 6],
  [7, 6, 7, 10, 0, 0, 10, 6],
]);
g.drain();

g.run(`
  for(const e of s.enemy.units.filter(livingMonster)){
    if(enemyDefinition(e.id).regen)e.hp=e.maxHP;
    e.poison=false;
  }
  s.commands.fill('guard');
  attack();
`);
assert.deepEqual(regenerationLogs(), []);
assert.deepEqual(read('s.enemy.units.map(e=>e.hp)'), [10, 10, 10, 10, 0, 0, 10, 6]);
g.drain();

g.run(`
  var fleeingBlob=unit('blob',0,0,5);
  s.enemy={boss:false,initiative:'party',units:[fleeingBlob]};
  flee();
`);
assert.deepEqual(read('logQueue.map(entry=>entry.text)'), ['逃走に失敗！', blobLog]);
assert.equal(g.run('fleeingBlob.hp'), 6);
g.drain();

g.run('Math.random=()=>0;flee()');
assert.equal(g.run('s.enemy'), null);
assert.equal(g.run('fleeingBlob.hp'), 6);
assert.deepEqual(regenerationLogs(), []);
g.drain();

g.run(`
  Math.random=()=>.99;
  s.enemy={boss:false,initiative:'normal',units:[
    unit('daidaraboti',0,7,5,{identified:true}),
    unit('fleshgolem',1,3,5,{identified:true}),
    unit('ganyu',2,9,5,{identified:true}),
    unit('greaterdemon',3,4,5,{identified:true}),
    unit('ettin',4,2,5,{identified:true}),
  ]};
  s.commands.fill('guard');
  attack();
`);
assert.deepEqual(read('s.enemy.units.map(e=>e.hp)'), [7, 8, 8, 8, 8]);
assert.deepEqual(regenerationLogs(), [
  'ダイダラボチの列はHPが回復した。', '肉の巨像の列はHPが回復した。',
  '巌熊の列はHPが回復した。', 'グレーターデーモンの列はHPが回復した。',
  'ドウニモコウニモの列はHPが回復した。',
]);

console.log('PASS monster regeneration: completed turns, living units, HP cap, row log snapshots and escape outcomes');
