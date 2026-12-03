const assert=require('node:assert/strict');
const {game}=require('../scripts/sim/harness.cjs');
const {createParty}=require('../scripts/sim/combat.cjs');
for(const [id,element,type,chance,label] of [
 ['dynamotuboro','麻痺','paralysis',.1,'麻痺のブレス'],
 ['bluedragon','雷','paralysis',.1,'雷のブレス（麻痺）'],
 ['poisongiant','毒','poison',.3,'毒のブレス']
]){
 const g=game(null,()=>.5);
 createParty(g,[0,2,1,0,2,1]);
 const data=JSON.parse(g.run(`JSON.stringify(enemyDefinition('${id}').breath)`));
 assert.deepEqual(data.statuses,[{type,chance}]);
 assert.equal(data.element,element,id);
 g.run(`s.area='dungeon';var foe=makeEnemy('${id}',1);s.enemy={units:[foe],flagEffect:{}};
 s.members.forEach(m=>m.status='ok');s.hp=[100,1,100,100,100,100];
 s.members[5].status='stone';s.ailments=s.members.map(()=>freshAilments());
 dice=()=>({value:2});var rolls=[0,${chance-.001},${chance},0,.99];Math.random=()=>{if(!rolls.length)throw Error('unexpected roll');return rolls.shift()};
 monsterAction(foe,[]);`);
 assert.equal(g.run('rolls.length'),0,'one separate roll per surviving victim; dead/stone skipped');
 assert.equal(g.run('s.hp.join()'),'98,0,98,98,98,100');
 assert.deepEqual(JSON.parse(g.run(`JSON.stringify(s.ailments.map(a=>!!a.${type}))`)),[true,false,false,true,false,false]);
 const logs=g.run('JSON.stringify(logQueue.map(x=>x.text))');
 assert.ok(logs.includes(`${element}のブレスを吐いた。`));
 assert.ok(logs.includes(type==='poison'?'毒に侵された':'麻痺に侵された'));
 assert.ok(!logs.includes('命中時'),'internal probability text stays out of combat logs');
 const tag=JSON.parse(g.run(`JSON.stringify(libraryMonsterAbilities(enemyDefinition('${id}'))[0])`));
 assert.deepEqual(tag,{label,kind:type},id);
}
{
 // ダメージ0でも、ブレスを受けた生存者には付随効果を判定する
 const g=game(null,()=>.5);createParty(g,[0,2]);
 g.run(`s.area='dungeon';var foe=makeEnemy('dynamotuboro',1);s.enemy={units:[foe],flagEffect:{}};
 s.members.forEach(m=>m.status='ok');s.hp=[100,100];s.ailments=s.members.map(()=>freshAilments());
 dice=()=>({value:0});var rolls=[0,0,0,0];Math.random=()=>rolls.shift();monsterAction(foe,[]);`);
 assert.equal(g.run('s.hp.join()'),'100,100');
 assert.deepEqual(JSON.parse(g.run('JSON.stringify(s.ailments.map(a=>!!a.paralysis))')),[true,true]);
}
{
 const g=game(null,()=>.1);createParty(g,[0,2]);g.drain();
 assert.equal(g.run("enemyDefinition('fiendhound').breath"),null);
 g.run(`s.area='dungeon';
  s.enemy={units:[{...makeEnemy('fiendhound',0),identified:true}],flagEffect:{}};
  s.hp=[100,100];hits=()=>true;
  enemyTurn(s.commands);`);
 assert.equal(g.run('s.hp.join()'),'98,100');
 assert.equal(g.run('s.ailments[0].fear'),3);
 assert.equal(g.run("logQueue.some(entry=>entry.text.includes('ブレス'))"),false);
}
console.log('PASS breath statuses and fiendhound physical attack: probability boundaries, normal logs and library display');
