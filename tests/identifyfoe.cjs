const assert=require('node:assert/strict');
const {game}=require('../scripts/sim/harness.cjs');
const {createParty}=require('../scripts/sim/combat.cjs');
const g=game(null,()=>.5);
createParty(g,[0,1,2]);
g.run(`
  s.area='dungeon';s.hp=s.members.map(m=>m.maxHP);s.mp=s.members.map(()=>20);
  const mage=s.members.findIndex((m,i)=>jobOf(i)===1);
  s.members[mage].intelligence=10;s.members[mage].level=1;
  s.enemy={dataVersion:1,initiative:'party',units:[
    {...makeEnemy('slime',0),row:17,hp:99},
    {...makeEnemy('slime',1),row:17,hp:99},
    {...makeEnemy('wolf',2),row:28,hp:99},
    {...makeEnemy('wolf',3),row:28,hp:99},
    {...makeEnemy('slime',4),row:17,hp:0},
    {...makeEnemy('rat',5),row:39,hp:0}
  ]};
  s.enemy.units.forEach(e=>e.identified=false);
`);
const mage=g.run("s.members.findIndex((m,i)=>jobOf(i)===1)");
const casterName=g.run(`NAMES[${mage}]`);
const wolfName=g.run("enemyDefinition('wolf').name"),wolfUnknown=g.run("enemyDefinition('wolf').unknown");
const castingLog=`${casterName}は識別を唱えた。`;
const flags='s.enemy.units.map(e=>[!!e.identified,!!e.identifiedBySpell])';
const read=(expr)=>JSON.parse(g.run(`JSON.stringify(${expr})`));
const clearIdentification="s.enemy.units.forEach(e=>{e.identified=false;delete e.identifiedBySpell})";
function castWithRolls(rolls){
  g.run(`s.logs=[];{
    const rolls=${JSON.stringify(rolls)};
    Math.random=()=>{
      if(!rolls.length)throw Error('unexpected identifyfoe roll');
      return rolls.shift();
    };
    castMagic(${mage},'identifyfoe',null);
    if(rolls.length)throw Error('missing identifyfoe roll');
  }`);
  g.drain();
}
assert.equal(g.run("magic('identifyfoe').target"),'all');
// One roll per living row, in order. No roll, flags or log for the dead-only row.
castWithRolls([0,.99]);
assert.equal(g.run(`s.mp[${mage}]`),18);
const firstRowRevealed=[[true,true],[true,true],[false,false],[false,false],[false,false],[false,false]];
assert.deepEqual(read(flags),firstRowRevealed);
assert.deepEqual(read('s.logs'),[
  `${wolfUnknown}の正体は見破れなかった。`,
  'スライムの情報を記録した。',
  '不定形の正体を見破った。（→スライム）',
  castingLog
]);
assert.equal(g.run('s.library.monsters.slime.identified'),true);
assert.equal(g.run('!!s.library.monsters.wolf?.identified'),false);
const saved=g.run("save();localStorage.getItem('ash-v1')");
const resumed=game(saved);
assert.deepEqual(JSON.parse(resumed.run(`JSON.stringify(${flags})`)),firstRowRevealed,'battle save/reload preserves identification');
// Already known consumes MP but does not roll or change spell provenance.
g.run(`s.enemy.units.filter(e=>e.hp>0).forEach(e=>{
  e.identified=true;delete e.identifiedBySpell;s.library.monsters[e.id]={identified:true};
})`);
castWithRolls([]);
assert.equal(g.run(`s.mp[${mage}]`),16);
assert.deepEqual(read('s.logs'),['すでに正体は判明している。','すでに正体は判明している。',castingLog]);
assert.deepEqual(read(flags),[[true,false],[true,false],[true,false],[true,false],[false,false],[false,false]]);

// A partially identified row still rolls, even if its species is in the library.
g.run('s.enemy.units[1].identified=false');
castWithRolls([.99]);
assert.deepEqual(read('s.logs'),['すでに正体は判明している。','不定形の正体は見破れなかった。',castingLog]);
assert.deepEqual(read(flags).slice(0,2),[[true,false],[false,false]]);
castWithRolls([0]);
assert.deepEqual(read('s.logs'),['すでに正体は判明している。','不定形の正体を見破った。（→スライム）',castingLog]);
assert.deepEqual(read(flags).slice(0,2),[[true,true],[true,true]]);

// Boundary of 49+5*(casterLv-enemyLv), clamped to 5..95 (caster Lv1 vs Lv2 => 44%).
for(const [level,roll,success] of [[1,.439,true],[1,.441,false],[99,.949,true],[99,.951,false],[-99,.049,true],[-99,.051,false]]){
  g.run(`${clearIdentification};s.mp[${mage}]=20;s.members[${mage}].level=${level}`);
  castWithRolls([.99,roll]);
  assert.deepEqual(read(flags).slice(2,4),[[success,success],[success,success]],`wolf row at level ${level}, roll ${roll}`);
}
g.run(`s.members[${mage}].level=1`);
// Automatic IQ x 3% remains independent of spell provenance.
g.run(`${clearIdentification};s.members.forEach(m=>m.intelligence=10);Math.random=()=>0;identifyEnemies()`);
assert.deepEqual(read(flags).slice(0,4),[[true,false],[true,false],[true,false],[true,false]]);
// Library registration has its own log, including when automatic identification
// already revealed the name. Keep the cases isolated by using the wolf row.
function wolfCast(identified, registered, roll){
  g.run(`
    s.enemy.units.slice(0,2).forEach(e=>e.hp=0);
    s.enemy.units.filter(e=>e.id==='wolf').forEach(e=>{e.identified=${identified};delete e.identifiedBySpell});
    s.library.monsters.wolf=${registered?'{count:0,identified:true}':'{count:0,seen:true}'};
    s.mp[${mage}]=20;
  `);
  castWithRolls(identified&&registered?[]:[roll]);
  return read(`({logs:s.logs,flags:${flags},library:!!s.library.monsters.wolf.identified,mp:s.mp[${mage}]})`);
}
let result=wolfCast(true,false,0);
assert.deepEqual(result.logs,[`${wolfName}の情報を記録した。`,castingLog]);
assert.deepEqual(result.flags.slice(2,4),[[true,true],[true,true]]);
assert.equal(result.library,true);
assert.equal(result.mp,18);
result=wolfCast(true,false,.99);
assert.deepEqual(result.logs,[`${wolfName}のことは詳しくわからなかった。`,castingLog]);
assert.deepEqual(result.flags.slice(2,4),[[true,false],[true,false]]);
assert.equal(result.library,false);
assert.equal(result.mp,18);
console.log('PASS identifyfoe per-row rolls, logs, MP, provenance, partial identification and automatic identification');
