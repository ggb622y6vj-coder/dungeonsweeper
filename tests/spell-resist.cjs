const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { game } = require('../scripts/sim/harness.cjs');
const { createParty, seededRandom } = require('../scripts/sim/combat.cjs');
const json=(g,code)=>JSON.parse(g.run(`JSON.stringify(${code})`));
function battle(ids=['goblin']){
 const g=game(null,seededRandom(623));createParty(g,[0,1,2]);
 g.run(`s.area='dungeon';s.enemy={dataVersion:1,units:${JSON.stringify(ids)}.map((id,i)=>({...makeEnemy(id,800+i),row:44,hp:999,identified:true})),initiative:'party',flagEffect:{}};
 s.members[1].level=20;s.members[2].level=20;for(const id of ['katino','dilto','mahalito','morlis','dalto','mamorlis','makanito','lakanito','tiltowait'])if(!s.members[1].known.includes(id))s.members[1].known.push(id);
 for(const id of ['montino','lorto','malikto'])if(!s.members[2].known.includes(id))s.members[2].known.push(id);s.mp=s.mp.map(()=>99);resetPartyCommands();`);g.drain();return g;
}
for(const [id,effect,job,target] of [['halito','damage',1,800],['katino','sleep',1,800],['montino','silence',2,800],['makanito','threshold-death',1,null],['lakanito','death',1,800],['dilto','debuff',1,800],['mamorlis','debuff',1,null]]){
 const g=battle();g.run(`ENEMIES.find(d=>d.id==='goblin').mageResist=1;ENEMIES.find(d=>d.id==='goblin').priestResist=1;Math.random=()=>0;`);
 assert.equal(g.run(`magic('${id}').effect`),effect);assert.equal(g.run(`castMagic(${job},'${id}',${target})`),true);
 assert.equal(g.run('s.enemy.units[0].hp'),999,id);assert.equal(g.run('s.enemy.units[0].sleep||0'),0,id);assert.equal(g.run('s.enemy.units[0].silence||false'),false,id);assert.equal(g.run('s.enemy.units[0].acPenalty||0'),0,id);
 assert(json(g,'logQueue.map(e=>e.text)').includes('ゴブリンは呪文をはね返した！'),id);
}
{
 const g=battle();g.run("ENEMIES.find(d=>d.id==='goblin').mageResist=0;ENEMIES.find(d=>d.id==='goblin').priestResist=1;Math.random=()=>.5");
 g.run("castMagic(1,'halito',800)");assert.equal(g.run('s.enemy.units[0].hp'),994,'mage spell uses mage resist');
 g.run('s.enemy.units[0].hp=999');g.run("castMagic(2,'lorto',800)");assert.equal(g.run('s.enemy.units[0].hp'),999,'priest spell uses priest resist');
}
{
 const g=battle(['goblin','goblin','goblin','goblin']);
 g.run(`
  s.enemy.units[0].hp=1;s.enemy.units[3].row=17;
  enemyDefinition('goblin').mageResist=.5;
  var rolls=[.8,0,0,0,0,.99,.99,.2,.8,.5,.5,.5,.5];
  Math.random=()=>rolls.shift()??NaN;
  castMagic(1,'mahalito',800);
 `);
 assert.equal(g.run('rolls.length'),0);
 assert.deepEqual(json(g,'s.enemy.units.map(e=>e.hp)'),[0,999,983,999]);
 assert.deepEqual(json(g,'[s.enemy.pendingXP,s.enemy.pendingGold]'),[17,2]);
 assert.deepEqual(json(g,'logQueue.map(e=>e.text)'),[
  'sim1は大火炎を唱えた。',
  'ゴブリンは呪文をはね返した！',
  'ゴブリンの列に4・16ダメージ！1体のゴブリンを倒した。'
 ]);
 assert.deepEqual(json(g,'logQueue.map(entry=>entry.enemy.units.filter(e=>e.rewarded).map(e=>e.uid))'),[[],[],[800]]);
}
{
 const g=battle(['goblin','goblin','goblin']);
 g.run(`
  Object.assign(s.enemy.units[0],{hp:0,rewarded:true,identified:false});
  Math.random=()=>.5;
  castMagic(1,'mahalito',801);
 `);
 assert.deepEqual(json(g,"spellTargets(magic('mahalito'))"),[[801,'1：小鬼 ×2']]);
 assert.deepEqual(json(g,'logQueue.map(e=>e.text)'),[
  'sim1は大火炎を唱えた。','小鬼の列に16・16ダメージ。'
 ]);
}
{
 // The front row's summon is stored after a unit from the rear row.
 const g=battle(['goblin','wolf','goblin','slime']);
 g.run(`
  Object.assign(s.enemy.units[1],{row:11,hp:1});
  s.enemy.units[2].hp=1;s.enemy.units[3].row=50;
  for(const id of ['goblin','wolf'])enemyDefinition(id).mageResist=0;
  enemyDefinition('slime').mageResist=1;
  var rolls=[
   0,...Array(10).fill(0),
   0,...Array(10).fill(.1),...Array(enemyDefinition('wolf').gold[0]).fill(.99),
   0,...Array(10).fill(.15),.99,.99,
   0
  ];
  Math.random=()=>rolls.shift()??NaN;
  castMagic(1,'tiltowait',null);
 `);
 assert.equal(g.run('rolls.length'),0);
 assert.deepEqual(json(g,'s.enemy.units.map(e=>e.hp)'),[989,0,0,999]);
 assert.deepEqual(json(g,'logQueue.map(e=>e.text)'),[
  'sim1は魔弾を唱えた。',
  'ゴブリンの列に10・30ダメージ！1体のゴブリンを倒した。',
  'ハイウルフの列に20ダメージ！1体のハイウルフを倒した。',
  'スライムは呪文をはね返した！'
 ]);
 assert.deepEqual(json(g,'logQueue.map(entry=>entry.enemy.units.filter(e=>e.rewarded).map(e=>e.uid))'),[
  [],[802],[801,802],[801,802]
 ]);
}
{
 const g=battle();
 g.run("s.enemy.units[0].hp=1;Math.random=()=>.5;castMagic(1,'halito',800)");
 assert.deepEqual(json(g,'logQueue.map(e=>e.text)'),[
  'sim1は火炎を唱えた。','ゴブリンに5ダメージ。','敵を倒した。'
 ]);
}
{
 const g=battle(['goblin','goblin','goblin']);
 g.run(`
  s.members[1].known.push('flagkill2');s.elevatorFloors=[];
  s.cells.forEach(c=>Object.assign(c,{open:true,trap:false,flag:false}));
  Object.assign(s.cells[around(s.pos)[0]],{open:false,trap:true,flag:true});
  resistsEnemySpell=e=>e.uid!==801;Math.random=()=>.5;
  castMagic(1,'flagkill2',800);
 `);
 assert.deepEqual(json(g,'logQueue.map(e=>e.text)'),[
  'sim1は壊滅の旗を唱えた。',
  'ゴブリンは呪文をはね返した！',
  '昇降機が使えるようになった！ 昇降機（E）から解放した階へ移動できます。',
  'ゴブリンは呪文をはね返した！',
  'ゴブリンの列に25ダメージ。'
 ]);
 assert.equal(g.run('s.cells[around(s.pos)[0]].disarmed'),true);
}
{
 const g=battle(['frostgiant']);g.run("ENEMIES.find(d=>d.id==='frostgiant').mageResist=0;Math.random=()=>.999;castMagic(1,'halito',800)");
 assert.equal(g.run('s.enemy.units[0].hp'),991,'resistance roll precedes damage dice; fire damage is halved');
}
{
 const g=battle(['cathuman2']);
 g.run("Math.random=()=>.899999;castMagic(1,'halito',800);castMagic(2,'lorto',800)");
 assert.equal(g.run('s.enemy.units[0].hp'),999);
 assert.equal(json(g,'logQueue.map(e=>e.text)').filter(t=>t==='人間チシャ猫は呪文をはね返した！').length,2);
 g.run("Math.random=()=>.9;castMagic(1,'halito',800)");
 const hp=g.run('s.enemy.units[0].hp');assert(hp<999);
 g.run("castMagic(2,'lorto',800)");assert(g.run('s.enemy.units[0].hp')<hp);
}
{
 const g=battle(['cathuman']);
 g.run("Math.random=()=>.499999;castMagic(1,'halito',800);castMagic(2,'lorto',800)");
 assert.equal(g.run('s.enemy.units[0].hp'),999);
 assert.equal(json(g,'logQueue.map(e=>e.text)').filter(t=>t==='チシャ猫は呪文をはね返した！').length,2);
 g.run("Math.random=()=>.5;castMagic(1,'halito',800)");
 const hp=g.run('s.enemy.units[0].hp');assert(hp<999);
 g.run("castMagic(2,'lorto',800)");assert(g.run('s.enemy.units[0].hp')<hp);
}
{
 const source = fs.readFileSync(path.join(__dirname, '../data/monsters.csv'), 'utf8');
 const [header, firstRow, ...remaining] = source.trimEnd().split('\n');
 const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'spell-resist-'));
 try {
  for (const folder of ['data', 'dist', 'scripts']) fs.mkdirSync(path.join(dir, folder));
  fs.copyFileSync(path.join(__dirname, '../scripts/compile-monsters.py'), path.join(dir, 'scripts/compile-monsters.py'));
  for (const field of ['魔法使い呪文抵抗', '僧侶呪文抵抗']) {
   const column = header.split(',').indexOf(field);
   assert.notEqual(column, -1, field);
   for (const bad of ['101', '-1', '']) {
    const cols = firstRow.split(',');
    cols[column] = bad;
    fs.writeFileSync(path.join(dir, 'data/monsters.csv'), [header, cols.join(','), ...remaining].join('\n') + '\n');
    const result = spawnSync('python3', ['scripts/compile-monsters.py'], {cwd: dir, encoding: 'utf8'});
    assert.notEqual(result.status, 0);
    assert.ok(result.stderr.includes(`Invalid ${field} for slime`), result.stderr);
   }
  }
 } finally {
  fs.rmSync(dir, {recursive: true, force: true});
 }
}
console.log('spell resistance PASS');
