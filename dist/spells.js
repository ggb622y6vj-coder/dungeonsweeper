// 呪文の正本。職業: 1=魔法使い、2=僧侶。MP・効果は本作用の調整。
const MAGIC = [
 ["reload","再抽選",1,4,2,false,"field","party","restore",null,"現在地のマス以外をすべて未探索状態にし、罠・階段・昇降機などのイベントマスの位置も全てランダマイズされる"],
 ["flagkill","生贄の旗",1,4,2,true,"battle","enemy","damage",[2,5,2],"周囲8マスに旗が立ててある罠がある場合、そのうち1つの旗とその下にある罠を解除し、探索済みにする。選択した敵1体に魔属性2d5+2。周囲8マスに誤った旗があると成立せず、MPだけを消費する。"],
 ["flagkill2","壊滅の旗",1,8,3,false,"battle","group","damage",[5,8],"周囲8マスに旗が立ててある罠がある場合、全ての旗とその下にある罠を解除し、探索済みにする。選択した列の敵に魔属性5d8。周囲8マスに誤った旗があると成立せず、MPだけを消費する。"],
 ["flagdebuff","減退の旗",1,2,1,true,"battle","group","debuff",1,"周囲8マスに旗が立ててある罠がある場合、そのうち1つの旗とその下にある罠を解除し、探索済みにする。選択した敵の列のAC+1。周囲8マスに誤った旗があると成立せず、MPだけを消費する。"],
 ["flagdebuff2","大減退の旗",1,7,2,false,"battle","group","debuff",null,"周囲8マスに旗が立ててある罠がある場合、全ての旗とその下にある罠を解除し、探索済みにする。選択した敵の列のACを解除した旗の数だけ上げる。周囲8マスに誤った旗があると成立せず、MPだけを消費する。"],
 ["tempt","誘惑",1,5,1,false,"both","party","survey",null,"そのマスで敵とエンカウントする。"],
 ["dumapic","判別",1,1,2,true,"field","front","survey",null,"前方の未探索マスを85%の精度で調査。解除・探索はしない。使用ごとにMP倍増、帰還でリセット"],
 ["floodfill","開放",2,5,4,true,"field","party","floodfill",null,"現在地から周囲に罠のないマスを連鎖的に探索済みにする。使用ごとにMP倍増、帰還でリセット"],
 ["identifyfoe","識別",1,1,2,true,"battle","all","identifyfoe",null,"敵全列の正体を確率で見破る"],
 ["halito","火炎",1,1,2,true,"battle","enemy","damage",[1,8],"敵1体に火炎1d8"],
 ["katino","誘睡",1,1,2,true,"battle","group","sleep",null,"選択した列の敵に睡眠判定。成功率は術者と敵のレベル差で変動。眠った敵は行動ごとに20%×敵Lv（上限50%）で目覚める"],
 ["dilto","減退",1,3,1,true,"battle","group","debuff",2,"選択した列の敵のAC＋2。戦闘終了まで"],
 ["flagview","旗視",1,5,2,false,"field","party","flagcount",null,"町へ戻るまで、探索者の境界左下に周囲8マスの旗の数を表示する。"],
 ["mahalito","大火炎",1,5,3,false,"battle","group","damage",[4,6],"選択した列の敵に火炎4d6"],
 ["mamahalito","超火炎",1,8,5,false,"battle","group","damage",[6,6],"選択した列の敵に火炎6d6"],
 ["morlis","大減退",1,7,3,false,"battle","group","debuff",3,"選択した列の敵のAC＋3。戦闘終了まで"],
 ["dalto","吹雪",1,7,6,false,"battle","group","damage",[6,6,2],"選択した列の敵に冷気6d6+2"],
 ["madalto","大吹雪",1,8,7,false,"battle","group","damage",[7,8],"選択した列の敵に冷気7d8"],
 ["mamorlis","超減退",1,9,4,false,"battle","all","debuff",3,"敵全体のAC＋3。戦闘終了まで"],
 ["nofice","抵抗減少",1,9,5,false,"battle","group","debuff",null,"選択した列の敵の呪文抵抗を下げる"],
 ["makanito","窒息",1,9,5,true,"battle","all","threshold-death",7,"Lv7以下の敵全体を確実に即死させる。不死・構造体・守護者には無効"],
 ["lakanito","大窒息",1,11,10,false,"battle","group","death",null,"選択した列の敵に即死判定（100−敵Lv×6 %）。守護者・不死・構造体・悪魔には無効"],
 ["malor","転移",1,13,10,false,"field","floor","warp",null,"訪問済み階の上り階段へ転移。未訪問階は選択不可"],
 ["mahaman","抵抗無効化",1,13,10,false,"battle","group","debuff",null,"選択した列の敵の呪文抵抗を無くす。代償として使用者のレベルが下がる。"],
 ["tiltowait","魔弾",1,13,12,false,"battle","all","damage",[10,15],"敵全体に10d15"],
 ["dios","回復",2,1,2,true,"both","ally","heal",[1,8],"生存する味方1人のHPを1d8回復"],
 ["kalki","防御",2,1,1,true,"battle","party","buff",1,"味方全員のAC−1。戦闘終了まで"],
 ["flaghp","治癒の旗",2,2,1,false,"both","ally","heal",[2,8],"周囲8マスに旗が立ててある罠がある場合、そのうち1つの旗とその下にある罠を解除し、探索済みにする。生存する味方1人のHPを2d8回復。周囲8マスに誤った旗があると成立せず、MPだけを消費する。"],
 ["montino","沈黙",2,3,4,true,"battle","group","silence",null,"選択した列の敵に沈黙判定。戦闘終了まで呪文を封じる。守護者には無効"],
 ["matu","大防御",2,3,3,false,"battle","party","buff",2,"味方全員のAC−2。戦闘終了まで"],
 ["watchful","警戒結界",2,3,3,true,"field","party","watchful",null,"町へ戻るまで敵の奇襲を防ぐ。味方の先制率は変わらない"],
 ["milwa","透視",2,3,1,true,"field","party","light",null,"しばらくの間左右斜め前のマスを壁越しに表示。未探索の数字は隠したまま"],
 ["calfo","仕掛解除",2,3,2,false,"chest","chest","identify",null,"宝箱の罠を95%の精度で識別。解除はしない"],
 ["lomilwa","大透視",2,7,4,false,"field","party","light",null,"町へ戻るまで左右斜め前のマスを壁越しに表示。未探索の数字は隠したまま"],
 ["dialko","強壮",2,5,3,false,"both","ally","cure",null,"生存する味方1人の麻痺・睡眠・沈黙・恐怖を治す"],
 ["teppeki","鉄壁",2,5,5,false,"both","party","buff",null,"町に戻るまで味方全員のAC-2。"],
 ["dial","大回復",2,7,3,true,"both","ally","heal",[4,4],"生存する味方1人のHPを4d4回復"],
 ["latumofis","解毒",2,7,6,false,"both","ally","antidote",null,"生存する味方1人の毒を治す"],
 ["dialma","超回復",2,9,5,false,"both","ally","heal",[8,3],"生存する味方1人のHPを8d3回復"],
 ["flaghp2","大治癒の旗",2,10,4,false,"both","ally","heal",[8,3],"周囲8マスに旗が立ててある罠がある場合、そのうち1つの旗とその下にある罠を解除し、探索済みにする。生存する味方1人のHPを8d3回復。周囲8マスに誤った旗があると成立せず、MPだけを消費する。"],
 ["lorto","聖化",2,11,6,true,"battle","group","damage",[6,6],"選択した列の敵に6d6"],
 ["madi","真回復",2,11,10,false,"both","ally","restore",null,"生存する味方1人のHP・状態異常を全回復。蘇生不可"],
 ["jigen","示現",2,13,10,false,"field","party","survey",null,"次の階層へ進む階段の位置を象限で示す。"],
 ["malikto","大聖化",2,13,10,false,"battle","all","damage",[12,6],"敵全体に12d6"]
].map(([id,name,job,level,mp,guaranteed,where,target,effect,value,description])=>({id,name,job,level,mp,guaranteed,where,target,effect,value,description}));
function baseSpellCost(x){return x.id==='dumapic'?2**Math.min(50,(s.dumapicUses||0)+1):x.id==='floodfill'?x.mp*2**Math.min(50,s.floodUses||0):x.mp}
function hasBloodSacrifice(i){return i!==undefined&&equippedWeapon(i)?.effect?.kind==='bloodCost'}
function spellCost(x,i){const cost=flagSpellCost(baseSpellCost(x));return hasBloodSacrifice(i)?Math.ceil(cost/2):cost}
function spellCostLabel(x,i){return `MP ${spellCost(x,i)}`+(hasBloodSacrifice(i)?` / HP ${spellCost(x,i)}`:'')}
function magic(id){return MAGIC.find(x=>x.id===id)}
function spellResistance(x){let element=x.description.includes('冷気')?'氷':(['halito','mahalito','mamahalito'].includes(x.id)?'炎':null);return element?`${element}半減`:null}
function spellHalvedBy(x,e){const r=spellResistance(x);return !!r&&enemyDefinition(e.id).resistance.split('・').includes(r)}
// Each entry describes a spell school and its effective learning level.
function magicLearning(job,level){const delayed=Math.max(0,Math.floor((level-2)/2)),dual=Math.floor((level+1)/2);return ({1:[{job:1,level}],2:[{job:2,level}],4:[{job:1,level:delayed}],5:[{job:2,level:delayed}],7:[{job:1,level:dual},{job:2,level:dual}]})[job]||[]}
function learnMagic(i,level){let m=s.members[i],learned=[],schools=magicLearning(jobOf(i),level);for(let x of MAGIC.filter(x=>schools.some(school=>x.job===school.job&&x.level<=school.level)&&!m.known.includes(x.id))){if(x.guaranteed||Math.random()<(x.job===1?m.intelligence:m.piety)/30){m.known.push(x.id);learned.push(x.name)}}if(typeof recordLibrarySpells==='function')recordLibrarySpells(m.known);return learned}
function ensureMakanito(m,job){if(m.classChanged!==true&&!m.careerHistory?.length&&job===1&&m.level>=magic('makanito').level&&Array.isArray(m.known)&&!m.known.includes('makanito'))m.known.push('makanito')}
// Spells deleted from MAGIC can remain in old saves (party, reserve, corpses awaiting rescue, library record).
const REMOVED_SPELLS=['sweep'];
function forgetRemovedSpells(){
 const records=[...(s.reserve||[]),...(s.corpses||[]).flatMap(c=>c.records||[])];
 for(const m of [...s.members,...records.map(r=>r.members)])if(Array.isArray(m?.known)&&m.known.some(id=>REMOVED_SPELLS.includes(id)))m.known=m.known.filter(id=>!REMOVED_SPELLS.includes(id));
 for(const id of REMOVED_SPELLS)delete s.library?.spells?.[id];
}
function ensureMagic(){forgetRemovedSpells();s.magicPlans??=[];while(s.magicPlans.length<s.members.length)s.magicPlans.push(null);s.members.forEach((m,i)=>{m.intelligence??=jobOf(i)===1?15:10;m.piety??=jobOf(i)===2?15:10;if(m.classChanged===true||m.careerHistory?.length||(jobOf(i)>=4&&jobOf(i)<=7)){m.known??=[];return}if(!m.known){m.known=MAGIC.filter(x=>x.job===jobOf(i)&&x.level===1&&x.guaranteed).map(x=>x.id);for(let lv=2;lv<=m.level;lv++)learnMagic(i,lv)}if(jobOf(i)===2&&m.level>=3&&!m.known.includes('watchful'))m.known.push('watchful');if(jobOf(i)===2&&m.level>=5&&!m.known.includes('floodfill'))m.known.push('floodfill');if(jobOf(i)===1&&!m.known.includes('identifyfoe'))m.known.push('identifyfoe');if(jobOf(i)===1&&!m.known.includes('dumapic'))m.known.push('dumapic');ensureMakanito(m,jobOf(i))});for(const r of s.reserve||[])ensureMakanito(r.members,r.members.job);if(typeof recordLibrarySpells==='function')recordLibrarySpells();}
function magicContext(){return s.enemy?'battle':currentChest()?'chest':'field'}
function activeSpellEffects(){
 const effects=[];
 if(isAntimagicZone())effects.push({name:'反呪文の結界',description:'全ての呪文が打ち消された！',remaining:''});
 if(s.milwaSteps>0||s.light)effects.push({name:'透視',description:'左右斜め前のマスを壁越しに表示する。未探索の数字は隠したまま',remaining:s.light?'町へ戻るまで':`あと${s.milwaSteps}歩`});
 if(s.watchful)effects.push({name:'警戒結界',description:'敵の奇襲を防ぐ',remaining:'町へ戻るまで'});
 if(s.flagSight)effects.push({name:'旗視',description:'周囲8マスの旗の数を探索者マスの左下に表示する',remaining:'町へ戻るまで'});
 if(s.teppeki)effects.push({name:'鉄壁',description:'味方全員のAC-2',remaining:'町に戻るまで'});
 return effects;
}
function renderActiveSpells(){
 const effects=activeSpellEffects();
 $('#activespells').hidden=effects.length===0;
 $('#activespellbody').innerHTML=effects.map(effect=>`<div class="statcard"><b>${effect.name}</b><p>${effect.description}</p><p>${effect.remaining}</p></div>`).join('');
}
function spellReason(i,x){if(x.id==='mahaman'&&s.members[i].level<=1)return 'Lv.1では使用不可';if(s.ailments[i].silence>0)return '沈黙している';if(!s.members[i].known.includes(x.id))return s.members[i].level<x.level?`Lv.${x.level}で解禁`:'未習得';if(s.members[i].status==='stone')return '石化';if(!activeMember(i))return '死亡';if(s.ailments[i].paralysis>0)return '麻痺';if(s.area!=='dungeon'||s.done||s.pendingBoss||s.pendingStairs)return '今は使用不可';let ctx=magicContext();if(x.id==='tempt'&&ctx==='battle')return '探索専用';if(x.where!==ctx&&!(x.where==='both'&&(ctx==='battle'||ctx==='field')))return {battle:'戦闘専用',field:'探索専用',chest:'宝箱専用'}[x.where]||'今は使用不可';if((['milwa','lomilwa'].includes(x.id)&&(s.milwaSteps>0||s.light))||(x.id==='watchful'&&s.watchful)||(x.id==='teppeki'&&s.teppeki)||(x.id==='flagview'&&s.flagSight))return '発動中';if(hasBloodSacrifice(i)&&s.hp[i]<=spellCost(x,i))return 'HP不足';if(s.mp[i]<spellCost(x,i))return 'MP不足';return ''}
function validAllyTarget(t){return Number.isInteger(t)&&s.hp[t]>0&&['ok','stone'].includes(s.members[t]?.status)}
function allyTargetCandidates(){return s.members.flatMap((_,i)=>validAllyTarget(i)?[i]:[])}
function validMagicTarget(x,t){if(x.target==='ally')return validAllyTarget(t);if(x.target==='enemy'||x.target==='group')return !!s.enemy?.units.some(e=>e.uid===t&&e.hp>0);if(x.target==='floor')return Number.isInteger(t)&&(t===s.floor||!!s.floors[t]);return true}
// Eligibility is shared with the simulator; only reward rolls consume randomness.
function thresholdDeathApplies(e,value){let d=enemyDefinition(e.id);return !d.boss&&!['不死','構造体'].includes(d.race)&&monsterLevel(e)<=value}
function killByMagic(e){if(e.hp<=0||e.rewarded)return;e.hp=0;log(`${enemyDisplay(e)}は息絶えた。`);killReward(e)}
function lakanitoApplies(e){let d=enemyDefinition(e.id);return !d.boss&&!['不死','構造体','悪魔'].includes(d.race)}
// Individual combat state overrides the definition without mutating the monster catalogue.
function enemySpellResist(e,job){const d=enemyDefinition(e.id),base=job===1?d.mageResist:d.priestResist;if(e.spellResistNullified)return 0;return e.spellResistReduced?Math.floor(Math.round(base*100)/2)/100:base}
function resistsEnemySpell(e,x){return Math.random()<enemySpellResist(e,x.job)}
function disarmSpellFlags(indices){for(const j of indices)Object.assign(s.cells[j],{trap:false,disarmed:true,flag:false,open:true});checkElevatorUnlock()}
function castMagic(i,id,t){
 let x=magic(id);if(!x||spellReason(i,x)||!validMagicTarget(x,t)){log(`${NAMES[i]}は呪文を使えなかった。`);return false}if(x.target==='ally'&&s.members[t].status==='stone'){log(`${x.name}では${NAMES[t]}の石化を治せない。`);return false}
 if(isAntimagicZone()){log('反呪文の結界に打ち消された！');return false}
 const weaponEffect=combatWeaponEffect(i),surveyNumber=weaponEffect?.kind==='surveyor'?weaponEffect.number:0;let cost=baseSpellCost(x);if(surveyNumber%2===1&&Math.random()<.1)cost=Math.ceil(cost/2);if(hasBloodSacrifice(i)){cost=spellCost(x,i);s.mp[i]-=cost;s.hp[i]-=cost}else flagConsumeMP(i,cost);log(`${NAMES[i]}は${x.name}を唱えた。`);if(x.id==='mahaman'){lowerMemberLevel(i);log(`${NAMES[i]}は代償として1レベル下がった。`);}
 // Enemy-targeted spells consume the flags only on their first unresisted target.
 const flagSpell=['flagkill','flagkill2','flagdebuff','flagdebuff2','flaghp','flaghp2'].includes(x.id);
 const flags=flagSpell?around(s.pos).filter(j=>s.cells[j].flag&&s.cells[j].trap).sort((a,b)=>a-b):[];
 if(x.id!=='flagkill2'&&x.id!=='flagdebuff2')flags.splice(1);
 let flagsResolved=false;
 // A flag on a trap-free neighbor voids the whole spell after its cost is paid.
 if(flagSpell&&around(s.pos).some(j=>s.cells[j].flag&&!s.cells[j].trap))log('誤った旗があるため、呪文は成立しなかった。');
 else if(x.id==='reload'){reloadFloor()}
 else if(x.id==='tempt'){encounter(s.pos,false)}
 else if(x.id==='jigen'){
  if(s.floor>=MAX_FLOOR)log('この階に下り階段はない。');
  else{
   const width=size(),row=Math.floor(s.boss/width),column=s.boss%width;
   const north=row<width/2,east=column>=width/2;
   const quadrant=north?(east?1:2):(east?4:3);
   log(`階段は第${quadrant}象限にある。`);
  }
 }
 else if(['damage','sleep','silence','debuff','death','threshold-death'].includes(x.effect)){
  const picked=s.enemy.units.find(e=>e.uid===t);
  const targets=s.enemy.units.filter(e=>e.hp>0&&(x.target==='all'||(x.target==='group'?rowKey(e)===rowKey(picked):e.uid===t)));
  const summarizeDamage=x.effect==='damage'&&['group','all'].includes(x.target);
  const columns=new Map();
  if(summarizeDamage){
   for(const group of enemyGroups()){
    if(x.target==='all'||group.key===rowKey(picked)){
     columns.set(group.key,{name:enemyDisplay(group.units[0]),reflections:[],hits:[],defeated:0});
    }
   }
  }
  // Summoned units can be interleaved with other rows. Keep the original roll order
  // and apply each row's results to the log snapshot only when its summary appears.
  const combat=summarizeDamage?structuredClone(s.enemy):null;
  for(const e of targets){
   const name=enemyDisplay(e),column=summarizeDamage?columns.get(rowKey(e)):null;
   if(x.id==='nofice'||x.id==='mahaman'){
    if(x.id==='mahaman'){e.spellResistNullified=true;log(`${name}の呪文抵抗が無効になった。`)}
    else if(!e.spellResistReduced&&!e.spellResistNullified){e.spellResistReduced=true;log(`${name}の呪文抵抗が下がった。`)}
    else log(`${name}の呪文抵抗は変わらなかった。`);
    continue;
   }
   if(resistsEnemySpell(e,x)){
    const text=`${name}は呪文をはね返した！`;
    if(column)column.reflections.push(text);
    else log(text);
    continue;
   }
   if(flagSpell&&!flagsResolved){
    flagsResolved=true;
    if(flags.length){
     // Disarming flags can log an elevator unlock before the first hit.
     if(column)for(const text of column.reflections.splice(0))log(text);
     disarmSpellFlags(flags);
    }
   }
   if(x.id==='flagdebuff2'&&!flags.length){
    log(`${name}には解除する旗付き罠がなく、効果がなかった。`);
    continue;
   }
   if(x.effect==='damage'){
    let n=dice(...x.value).value;
    if(spellHalvedBy(x,e))n=Math.floor(n/2);
    if(surveyNumber>0&&surveyNumber%2===0)n=Math.floor(n*110/100);
    e.hp=Math.max(0,e.hp-n);
    if(column){
     if(n>0)column.hits.push({unit:e,damage:n});
    }else log(`${name}に${n}ダメージ。`);
   }else if(x.effect==='sleep'||x.effect==='silence'){
    const chance=Math.max(0,Math.min(94,49+5*(s.members[i].level-monsterLevel(e))));
    if(!enemyDefinition(e.id).boss&&Math.random()*100<chance){
     if(x.effect==='silence'){e.silence=true;log(`${name}は沈黙した。`)}
     else{e.sleep=Math.max(e.sleep||0,2);log(`${name}は眠った。`)}
    }else log(`${name}には効かなかった。`);
   }else if(x.effect==='debuff'){
    e.acPenalty=Math.max(e.acPenalty||0,x.id==='flagdebuff2'?flags.length:x.value);
    log(`${name}の守りが弱まった。`);
   }else if(x.effect==='threshold-death'){
    if(thresholdDeathApplies(e,x.value))killByMagic(e);
    else log(`${name}には効かなかった。`);
   }else if(x.effect==='death'){
    if(!lakanitoApplies(e))log(`${name}には効かない！`);
    else if(Math.random()*100<Math.max(0,100-monsterLevel(e)*6))killByMagic(e);
    else log(`${name}は耐えた。`);
   }
   if(e.hp===0&&!e.rewarded){
    killReward(e,!column);
    if(column)column.defeated++;
   }
  }
  for(const {name,reflections,hits,defeated} of columns.values()){
   for(const text of reflections)log(text,{combat});
   if(!hits.length)continue;
   for(const {unit} of hits){
    const shown=combat.units.find(e=>e.uid===unit.uid);
    shown.hp=unit.hp;
    shown.rewarded=unit.rewarded;
   }
   const damage=hits.map(hit=>hit.damage).join('・');
   const ending=defeated>0?`！${defeated}体の${name}を倒した。`:'。';
   log(`${name}の列に${damage}ダメージ${ending}`,{combat});
  }
 }
 else if(x.effect==='identifyfoe'){
  for(const group of enemyGroups()){
   const living=group.units.filter(e=>e.hp>0);
   if(!living.length)continue;
   const known=living.every(e=>e.identified);
   const libraryKnown=!!s.library?.monsters?.[group.id]?.identified;
   if(known&&libraryKnown){log('すでに正体は判明している。');continue}
   const d=enemyDefinition(group.id);
   const unknown=UNKNOWN_NAMES[group.id]||'正体不明';
   const chance=Math.max(5,Math.min(95,49+5*(s.members[i].level-d.level)));
   if(Math.random()*100<chance){
    for(const e of living){
     e.identified=true;
     e.identifiedBySpell=true;
    }
    recordLibraryIdentification({units:[living[0]]});
    if(!known)log(`${unknown}の正体を見破った。（→${d.name}）`);
    if(!libraryKnown)log(`${d.name}の情報を記録した。`);
   }else{
    log(known?`${d.name}のことは詳しくわからなかった。`:`${unknown}の正体は見破れなかった。`);
   }
  }
 }
 else if(x.effect==='buff'){if(x.id==='teppeki')s.teppeki=true;else s.enemy.partyAC=Math.max(s.enemy.partyAC||0,x.value);log('一行の守りが強まった。')}
 else if(x.effect==='heal'||x.effect==='restore'){
  if(flags.length)disarmSpellFlags(flags);
  const before=s.hp[t];
  s.hp[t]=x.effect==='restore'?maxHP(t):Math.min(maxHP(t),before+dice(...x.value).value);
  if(x.effect==='restore')s.ailments[t]=freshAilments();
  log(`${NAMES[t]}のHPが${s.hp[t]-before}回復した。`);
 }
 else if(x.effect==='cure'){s.ailments[t].paralysis=0;s.ailments[t].sleep=0;s.ailments[t].silence=0;s.ailments[t].fear=0;log(`${NAMES[t]}の麻痺・睡眠・沈黙・恐怖が解けた。`)}
 else if(x.effect==='antidote'){s.ailments[t].poison=false;log(`${NAMES[t]}の毒が消えた。`)}
 else if(x.effect==='identify'){let c=currentChest();fixChestTrap(c);let names={none:'罠なし',needle:'針',poison:'毒',paralysis:'麻痺',pitfall:'落とし穴'};let result=c.trap;if(Math.random()>=.95){let other=Object.keys(names).filter(k=>k!==result);result=other[Math.random()*other.length|0]}c.reading=names[result];log(`宝箱の鑑定結果：${c.reading}。`)}
 else if(x.effect==='survey'){s.dumapicUses=(s.dumapicUses||0)+1;let j=target();if(j<0||isWall(s.cells[j])||s.cells[j].open)log('調査に失敗した。');else{let truth=!!s.cells[j].trap,correct=Math.random()<.85;log((correct?truth:!truth)?'前方は罠の可能性あり':'前方にはなにもない')}}
 else if(x.effect==='floodfill'){s.floodUses=(s.floodUses||0)+1;const start=s.pos,opened=new Set(),seen=new Set([start]),queue=[start];s.cells[start].open=true;if(num(start)>0)log('周囲に罠の気配がある。展開できなかった。');else{while(queue.length){const p=queue.shift();if(num(p)!==0)continue;for(const q of around(p)){const c=s.cells[q];if(seen.has(q)||c.flag||!explorable(c))continue;seen.add(q);if(!c.open){c.open=true;opened.add(q)}if(num(q)===0)queue.push(q)}}log(opened.size?`${opened.size}部屋を探索済みにした。`:'新たに探索できる部屋はなかった。')}}
 else if(x.effect==='flagcount'){s.flagSight=true;log('周囲の旗が見えるようになった。')}
 else if(x.effect==='watchful'){s.watchful=true;log('警戒結界が一行を包んだ。')}
 else if(x.effect==='light'){if(x.id==='milwa')s.milwaSteps=30;else s.light=true;log('視界が広がった。')}
 else if(x.effect==='warp'){if(t!==s.floor)travelFloor(t,true);else{setPlayerPosition(s.start);s.pendingStairs=false}log(`地下${t}階の上り階段へ転移した。`)}if(!s.enemy)autoReorderParty('spell');return true}
function fixChestTrap(c){if(c.trap!==undefined)return;let r=Math.random();c.trap=r>=.4?'none':r<.18?'needle':r<.29?'poison':r<.36?'paralysis':'pitfall'}
function magicActions(i){if(!hasSpells(i))return ''; let plan=s.magicPlans[i],x=magic(plan?.id);return `<button data-magic="${i}" ${logBusy()||s.done?'disabled':''}>${s.enemy&&s.commands[i]==='spell'&&x?x.name+' · 変更':'呪文を選ぶ'}</button>${s.enemy&&s.commands[i]==='spell'&&x?`<small class="spellplan">${spellCostLabel(x,i)} · ${spellTargetLabel(x,plan.target)}</small>`:''}`}
function spellTargetLabel(x,t){if(x.target==='ally')return NAMES[t];if(x.target==='group'||x.target==='enemy'){let e=s.enemy.units.find(e=>e.uid===t),g=e&&enemyGroups().find(g=>g.key===rowKey(e));return g?`${g.index+1}：${enemyDisplay(g.units[0])}`:'対象なし'}if(x.target==='enemy')return enemyDefinition(s.enemy.units.find(e=>e.uid===t)?.id||s.enemy.units[0].id).name+(x.target==='group'?'の組':'');return {party:'味方全員',all:'敵全体',chest:'宝箱',floor:`地下${t}階`}[x.target]}
let spellMember=1,spellBrowse=false,spellSelected=null,spellSchool=null;
function initialSpellSchool(i){const schools=[1,2].filter(job=>MAGIC.some(x=>x.job===job&&s.members[i].known.includes(x.id)));const preferred=({1:1,2:2,4:1,5:2,7:1})[jobOf(i)];return schools.includes(preferred)?preferred:schools[0]??null}
function selectSpellSchool(job){spellSchool=job;spellSelected=null;renderMagic();$('#magiclist').scrollTop=0}
function openMagic(i,browse=false){spellMember=i;spellBrowse=browse;spellSelected=null;spellSchool=initialSpellSchool(i);renderMagic();$('#magicdialog').showModal()}
function renderMagic(){
 let i=spellMember,m=s.members[i];
 $('#magictitle').textContent=`${NAMES[i]}の呪文 · MP ${s.mp[i]}/${m.maxMP}`;
 const schools=[1,2].filter(job=>MAGIC.some(x=>x.job===job&&m.known.includes(x.id)));
 $('#magictabs').hidden=schools.length<2;
 for(const job of [1,2]){const b=$('#magictab-'+job);b.setAttribute('aria-selected',String(spellSchool===job));b.tabIndex=spellSchool===job?0:-1}
 $('#magiclist').setAttribute('aria-labelledby',schools.length>1?'magictab-'+spellSchool:'magictitle');
 $('#magiclist').innerHTML=MAGIC.filter(x=>x.job===spellSchool&&m.known.includes(x.id)&&!(s.enemy&&!spellBrowse&&x.id==='tempt')).sort((a,b)=>a.level-b.level).map((x,index)=>{
  let reason=spellReason(i,x),fieldBattleOnly=!s.enemy&&x.where==='battle';
  return `<button ${index===0?'data-key-default':''} title="${reason}" class="spellrow learned" data-spell="${x.id}" ${fieldBattleOnly||(s.enemy&&!spellBrowse&&reason)?'disabled':''} aria-pressed="${spellSelected===x.id}"><b>${x.name} <span>${spellCostLabel(x,i)}</span></b><small>Lv.${x.level}${reason?' · '+reason:''}</small><p>${x.description}</p></button>`
 }).join('')||'<p>習得済みの呪文がありません</p>';
 renderMagicChoice();
}
function renderMagicChoice(){let x=magic(spellSelected),i=spellMember;let box=$('#magictargets');box.innerHTML='';$('#magicpick').hidden=spellBrowse||!x||x.target!=='ally'||!!s.enemy;$('#magicpick').disabled=!x||!!spellReason(i,x)||logBusy();$('#magiccast').hidden=spellBrowse||!x||x.target==='ally';$('#magicnotice').textContent='';if(!x)return;if(s.enemy&&!spellBrowse){$('#magiccast').hidden=true;return}let options=[];if(x.target==='group'||x.target==='enemy')options=s.enemy?enemyGroups().filter(g=>g.units.some(e=>e.hp>0)).map(g=>[g.units.find(e=>e.hp>0).uid,`${g.index+1}：${enemyDisplay(g.units[0])} ×${g.units.filter(e=>e.hp>0).length}`]):[];else if(x.target==='floor')options=[...new Set([s.floor,...Object.keys(s.floors).map(Number)])].sort((a,b)=>a-b).map(f=>[f,`地下${f}階の上り階段`]);if(!spellBrowse&&options.length)box.innerHTML=`<label>対象 <select id="magictarget">${options.map(([v,label])=>`<option value="${v}">${label}</option>`).join('')}</select></label>`;let reason=spellReason(i,x);$('#magicnotice').textContent=spellBrowse?x.description:reason;$('#magiccast').disabled=!!reason||logBusy();$('#magiccast').textContent=s.enemy?'この呪文で行動する':'発動する'}
function commitMagicChoice(i,x,t){
 if(logBusy()||spellReason(i,x)||!validMagicTarget(x,t)){render();return}
 const inBattle=!!s.enemy;
 if(inBattle){s.magicPlans[i]={id:x.id,target:t};s.commands[i]='spell'}
 else{displayVitals=snapshotVitals();castMagic(i,x.id,t)}
 $('#magicdialog').close();
 if(inBattle)confirmCommand(i);
 else{
  $('#statsdialog').close();
  render();
 }
}
function pickFieldSpell(){
 const i=spellMember,x=magic(spellSelected);
 if(!x||spellBrowse||s.enemy||x.target!=='ally'||spellReason(i,x)||logBusy())return;
 const statsDialog=$('#statsdialog'),restoreStats=statsDialog.open;
 beginAllyTargetPick({candidates:allyTargetCandidates,keyboardCandidates:()=>allyTargetCandidates().filter(t=>s.members[t].status!=='stone'),canWork:t=>s.members[t].status!=='stone',prompt:x.name,
  onPick:t=>commitMagicChoice(i,x,t),
  onCancel:()=>{
   if(restoreStats){
    renderStats();
    statsDialog.showModal();
   }
   renderMagic();
   $('#magicdialog').showModal();
   $('#magicpick').focus();
  }});
}
function magicUI(){
 for(const job of [1,2])$('#magictab-'+job).onclick=()=>selectSpellSchool(job);
 $('#magicclose').onclick=()=>$('#magicdialog').close();
 $('#magicpick').onclick=pickFieldSpell;
 $('#magiclist').onclick=e=>{
  let b=e.target.closest('[data-spell]');if(!b)return;
  if(s.enemy&&!spellBrowse){let x=magic(b.dataset.spell);if(x&&!spellReason(spellMember,x))chooseBattleSpell(spellMember,x);return}
  let top=$('#magiclist').scrollTop;spellSelected=b.dataset.spell;renderMagic();$('#magiclist').scrollTop=top;pickFieldSpell();
 };
 $('#magiccast').onclick=()=>{
  let x=magic(spellSelected);if(!x)return;
  let t=['enemy','group','floor'].includes(x.target)?Number($('#magictarget').value):null;
  commitMagicChoice(spellMember,x,t);
 };
 $('#magicdialog').addEventListener('click',e=>{let d=e.currentTarget,r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
}
function calfoCaster(){return currentChest()?s.members.findIndex((m,i)=>!spellReason(i,magic('calfo'))):-1}
function hasLight(){return !!s.light||s.milwaSteps>0}
function diagonalSight(){return hasLight()?forwardDiagonals():[]}
function forwardDiagonals(){let dx=[0,1,0,-1][s.dir],dy=[-1,0,1,0][s.dir];return [-1,1].map(side=>{let x=s.pos%size()+dx-dy*side,y=(s.pos/size()|0)+dy+dx*side;return cellIndex(x,y)})}
function distantSight(hideSymbols=false){
 const cells=diagonalSight();
 if(!cells.some(i=>i>=0))return '';
 const sides=cells.map((i,k)=>{
  if(i<0)return '';
  const v=face(i),symbol=hideSymbols?'':v.symbol;
  const text=symbol?`<text x="${k?411:229}" y="210" text-anchor="middle" fill="${v.color||'#e8d2a2'}" font-family="system-ui,sans-serif" font-size="30" font-weight="700">${symbol}</text>`:'';
  return `<g class="透視" aria-label="${k?'右':'左'}前方：${v.label} ${symbol}"><path d="${k?'M440 100L380 150V250L440 300Z':'M200 100L260 150V250L200 300Z'}" fill="${v.fill}" fill-opacity=".35" stroke="#c6b5ef" stroke-opacity=".3" stroke-width="1.5"/>${text}</g>`;
 }).join('');
 return `<g fill="none" stroke="#c6b5ef" stroke-opacity=".3" stroke-width="1.5"><path d="M200 100L260 150H380L440 100M200 300L260 250H380L440 300M260 150V250M380 150V250"/></g>`+sides;
}
