// UI-only state: never persisted in ash-v1. Party cards commit ally targets.
let allyTargetPick=null;
function beginAllyTargetPick({candidates,onPick,onCancel,prompt,keyboardCandidates=candidates,canWork=()=>true}){
 if(logBusy()||allyTargetPick)return false;
 allyTargetPick={candidates,keyboardCandidates,onPick,onCancel,prompt,canWork};
 for(const id of ['magicdialog','medicinedialog','inventorydialog','statsdialog'])if($('#'+id).open)$('#'+id).close();
 render();
 $('#party').scrollIntoView?.({block:'nearest'});
 ($('#party .targetable')||$('#allytargetcancel')).focus?.();
 return true;
}
function endAllyTargetPick(){
 const pick=allyTargetPick;if(!pick)return null;
 allyTargetPick=null;
 $('#allytargetbar').hidden=true;
 $('#allytargetbattlebar').hidden=true;
 return pick;
}
function pickAllyTarget(target){
 const pick=allyTargetPick;
 if(!pick||logBusy()||!pick.candidates().includes(target)||!pick.canWork(target))return;
 endAllyTargetPick();pick.onPick(target);
}
function allyTargetCanWork(target){return !!allyTargetPick?.canWork?.(target)}
// Selectable = rendered as an active (non-grayed) target card.
function allyTargetSelectable(target){return allyTargetCanWork(target)&&!!document.querySelector('#party .targetable[data-ally-target="'+target+'"]')}
function cancelAllyTargetPick(){
 if(!allyTargetPick||logBusy())return;
 const pick=endAllyTargetPick();pendingSpell=null;choosingRow=false;render();pick.onCancel();
}
function renderAllyTargetPick(focusedTarget){
 const pick=allyTargetPick,party=$('#party');
 $('#allytargetbar').hidden=!pick||!!s.enemy;
 $('#allytargetbattlebar').hidden=!pick||!s.enemy;
 party.setAttribute('role',pick?'group':'button');
 party.setAttribute('tabindex',pick?'-1':'0');
 party.setAttribute('aria-label',pick?'味方の対象選択':'パーティーを開く');
 party.setAttribute('aria-haspopup',pick?'false':'dialog');
 if(!pick)return;
 const candidates=logBusy()?[]:pick.candidates();
 $('#allytargetprompt').textContent='対象を選んでください：'+pick.prompt;
 const fieldCancel=$('#allytargetfieldcancel');
 if(fieldCancel){fieldCancel.disabled=logBusy();fieldCancel.onclick=cancelAllyTargetPick;}
 const battleCancel=$('#commandentry #allytargetcancel');
 if(battleCancel)battleCancel.disabled=logBusy();
 if($('#allytargetbattleprompt'))$('#allytargetbattleprompt').textContent=$('#allytargetprompt').textContent;
 document.querySelectorAll('#party .card').forEach((card,i)=>{
  const available=candidates.includes(i),canWork=available&&pick.canWork(i);
  if(available&&i===candidates[0])card.setAttribute('data-key-default','');
  card.dataset.allyTarget=String(i);
  card.classList.toggle('targetable',canWork);card.classList.toggle('untargetable',!canWork);
  card.setAttribute('role','button');card.setAttribute('tabindex',canWork?'0':'-1');
  card.setAttribute('aria-disabled',String(!canWork));
  card.setAttribute('aria-label',`${NAMES[i]}を対象に選ぶ HP ${(displayVitals?.hp||s.hp)[i]}/${shownMember(i).maxHP}`);
 });
 if(focusedTarget!==undefined)($('#party .targetable[data-ally-target="'+focusedTarget+'"]')||$('#party .targetable'))?.focus();
}
function partyTargetEvent(e){
 if(!allyTargetPick)return false;
 const targets=document.querySelectorAll('#party .targetable');
 if(e.type==='keydown'&&e.key==='Tab'&&!e.shiftKey&&targets.length&&e.target===targets[targets.length-1]){e.preventDefault();($('#allytargetbattlebar:not([hidden]) :is(select,button),#allytargetbar:not([hidden]) :is(select,button)')||$('#commandentry #allytargetcancel'))?.focus();return true;}
 if(e.type==='click'){
  const card=e.target.closest('[data-ally-target]');
  if(card&&!allyTargetSelectable(+card.dataset.allyTarget)){
   // A grayed-out card is not a cursor position. Undo the browser's
   // pointer-induced focus change so keyboard navigation keeps its place.
   e.preventDefault();
   const active=document.activeElement;
   if(active===card)($('#party .targetable')||$('#allytargetcancel'))?.focus({preventScroll:true});
   return true;
  }
 }
 if(e.type==='click'||e.key==='Enter'||e.key===' '){
  const card=e.target.closest('[data-ally-target]');if(card&&!allyTargetCanWork(+card.dataset.allyTarget))return true;
  e.preventDefault();if(card)pickAllyTarget(+card.dataset.allyTarget);
 }
 return true;
}
let commandIndex=0,commandConfirmed=[],choosingRow=false,pendingSpell=null;
function rowChoiceGroups(i,choice=choosingRow){
 if(choice==='dispel')return livingUndeadGroups();
 if(choice==='ambush'&&(!canUseStealth(i)||!isHidden(i)))return [];
 if(choice!=='ambush'&&!canWeaponAttack(i))return [];
 return reachableEnemyGroups(i,s.enemy,choice==='ambush');
}
function commitRowChoice(i,choice,key){
 s.commands[i]=choice;
 if(choice==='dispel')s.dispelRows[i]=key;
 else s.attackRows[i]=key;
 confirmCommand(i);
}
function stealthButton(i){
 if(!canUseStealth(i))return '';
 return isHidden(i)?'<button data-command-choice="ambush">奇襲</button>':'<button data-command-choice="hide">隠れる</button>';
}
function commandMembers(){return s.members.map((m,i)=>i).filter(i=>!partyIncapacitated(i))}
function resetCommandEntry(){endAllyTargetPick();commandIndex=0;commandConfirmed=[];choosingRow=false;pendingSpell=null}
function confirmCommand(i){if(!s.enemy||logBusy())return;commandConfirmed[i]=true;commandIndex=commandMembers().indexOf(i)+1;choosingRow=false;pendingSpell=null;render()}
function commandSummary(i){
 const c=s.commands[i];
 if(c==='dispel'){
  const g=enemyGroups().find(g=>String(g.key)===String(s.dispelRows?.[i]));
  return '呪いを解く'+(g?' → '+(g.index+1)+'列':'');
 }
 if(c==='hide')return '隠れる';
 if(c==='guard')return '守る';
 if(c==='spell'){
  const plan=s.magicPlans[i],spell=magic(plan?.id);
  if(spell?.target!=='group')return spell?.name||'呪文';
  const group=enemyGroups().find(g=>g.units.some(e=>e.uid===plan.target));
  return spell.name+(group?` → ${group.index+1}列`:'');
 }
 if(c==='item')return visibleItem(s.itemPlans[i]?.id)?.name||'アイテム';
 const g=enemyGroups().find(g=>String(g.key)===String(s.attackRows[i]));
 return (c==='ambush'?'奇襲':'戦う')+(g?' → '+(g.index+1)+'列':'');
}
function renderCommandEntry(){let box=$('#commandentry'),members=commandMembers(),i=members[commandIndex],busy=logBusy(),ready=i===undefined,firstMember=!busy&&!ready&&commandIndex===0&&!choosingRow&&!pendingSpell&&!allyTargetPick;box.hidden=!visibleCombat();if(box.hidden)return;box.innerHTML=busy?'<div>戦闘中</div>':ready?`<b class="commandheading">行動確認</b><div class="commandchoices"><button id="attack" data-key-default>この行動で戦う</button></div><button data-key-back data-command-back class="commandback">戻る</button>`:`<div class="commandheading"><b>${NAMES[i]}：${pendingSpell?pendingSpell.name:choosingRow?(choosingRow==='dispel'?'呪いを解く':choosingRow==='ambush'?'奇襲':'戦う'):'行動'} <small>${commandIndex+1} / ${members.length}</small></b>${firstMember?'<button id="quickattack">⚡ クイック攻撃</button>':''}</div><div class="commandchoices">${pendingSpell?spellTargetButtons(pendingSpell):choosingRow?rowChoiceGroups(i).map(g=>`<button data-row-choice="${g.key}">${g.index+1}：${enemyDisplay(g.units[0])} ×${g.units.filter(e=>e.hp>0).length}</button>`).join(''):`${s.ailments[i].fear>0?'<button data-command-choice="fight" disabled title="恐怖で攻撃できない">戦う<small>恐怖で攻撃できない</small></button>':canWeaponAttack(i)?'<button data-command-choice="fight">戦う</button>':''}<button data-command-choice="guard">守る</button>${[2,5].includes(jobOf(i))?`<button data-command-choice="dispel" ${livingUndeadGroups().length?'':'disabled title="不死の敵がいない"'}>呪いを解く</button>`:''}${hasSpells(i)?`<button data-command-choice="spell" ${s.ailments[i].silence>0?'disabled title="沈黙している"':''}>呪文</button>`:''}${medicineSlots(i).length?'<button data-command-choice="item">アイテム</button>':''}${stealthButton(i)}`}</div>${allyTargetPick?'<button id="allytargetcancel" data-key-back class="commandback">キャンセル</button>':`<button data-key-back data-command-back class="commandback" ${commandIndex===0&&!choosingRow&&!pendingSpell?'disabled':''}>戻る</button>`}${firstMember?'<div class="battleextras"><button id="flee">逃げる</button></div>':''}`;
 box.setAttribute('data-key-context',`${i??'review'}:${busy?'busy':pendingSpell?.id|| (choosingRow?'row':'action')}`);
 const first=box.querySelector?.('.commandchoices button');if(first)first.setAttribute('data-key-default','');
 let popup=$('#commandreviewpopup');popup.hidden=!ready||busy||!s.enemy;popup.innerHTML=popup.hidden?'':`<b>行動確認</b><table class="commandreview" aria-label="選択した行動"><tbody>${members.map(j=>`<tr><th scope="row">${NAMES[j]}</th><td>${commandSummary(j)}</td></tr>`).join('')}</tbody></table>`;
 if(ready&&!busy){$('#attack').onclick=attack;$('#attack').hidden=false;$('#attack').disabled=false;}else if($('#attack'))$('#attack').hidden=true;let fleeButton=$('#flee');if(fleeButton){fleeButton.hidden=!firstMember;fleeButton.disabled=busy||!!s.enemy?.boss||!!s.enemy?.flagEffect?.bad;fleeButton.title=s.enemy?.boss?'守護者からは逃げられない':s.enemy?.flagEffect?.bad?'誤った旗のため逃げられない':'';fleeButton.onclick=flee}let quick=$('#quickattack');if(quick){const available=canQuickAttack(members);quick.disabled=busy||!available;quick.title=available?'':'物理攻撃できるメンバーがいない';quick.onclick=quickAttack}
 box.onclick=e=>{if(e.target.closest('#quickattack')){if(!e.target.closest('#quickattack').disabled)quickAttack();return}if(e.target.closest('#flee')){if(!e.target.closest('#flee').disabled)flee();return}if(logBusy()||!s.enemy)return;if(e.target.closest('#allytargetcancel')){cancelAllyTargetPick();return}if(e.target.closest('[data-command-back]')){if(pendingSpell)pendingSpell=null;else if(choosingRow)choosingRow=false;else commandIndex=Math.max(0,commandIndex-1);render();return}let st=e.target.closest('[data-spell-target]');if(st&&pendingSpell){if(!validMagicTarget(pendingSpell,+st.dataset.spellTarget))return;s.commands[i]='spell';s.magicPlans[i]={id:pendingSpell.id,target:+st.dataset.spellTarget};confirmCommand(i);return}if(allyTargetPick)return;let row=e.target.closest('[data-row-choice]');
 if(row){
  if(!choosingRow||!rowChoiceGroups(i).some(g=>String(g.key)===row.dataset.rowChoice))return;
  commitRowChoice(i,choosingRow===true?'fight':choosingRow,row.dataset.rowChoice);
  return;
 }
 let b=e.target.closest('[data-command-choice]');if(!b||b.disabled)return;
 let c=b.dataset.commandChoice;
 if(['fight','dispel','ambush'].includes(c)){
  let groups=rowChoiceGroups(i,c);
  if(groups.length===1)commitRowChoice(i,c,groups[0].key);
  else if(groups.length){choosingRow=c==='fight'?true:c;render()}
 }else if(c==='hide'||c==='guard'){
  if(c==='hide'&&(!canUseStealth(i)||isHidden(i)))return;
  s.commands[i]=c;confirmCommand(i);
 }else if(c==='spell')openMagic(i);else openMedicine(i)};
}

function spellTargets(x){if(x.target==='ally')return allyTargetCandidates().map(i=>[i,`${NAMES[i]} ${s.hp[i]}/${maxHP(i)}`]);if(x.target==='enemy'||x.target==='group')return enemyGroups().filter(g=>g.units.some(e=>e.hp>0)).map(g=>[g.units.find(e=>e.hp>0).uid,`${g.index+1}：${enemyDisplay(g.units[0])} ×${g.units.filter(e=>e.hp>0).length}`]);return []}
function spellTargetButtons(x){if(x.target==='ally')return '';return spellTargets(x).map(([id,name])=>`<button data-spell-target="${id}">${name}</button>`).join('')}
function chooseBattleSpell(i,x){if(!s.enemy||logBusy()||spellReason(i,x))return;$('#magicdialog').close();let options=spellTargets(x);if(x.target==='ally'){pendingSpell=x;choosingRow=false;beginAllyTargetPick({candidates:allyTargetCandidates,keyboardCandidates:()=>allyTargetCandidates().filter(t=>s.members[t].status!=='stone'),canWork:t=>s.members[t].status!=='stone',prompt:x.name,onPick:t=>commitMagicChoice(i,x,t),onCancel:()=>$('#commandentry [data-command-choice="spell"]')?.focus()});return}if(options.length>1){pendingSpell=x;choosingRow=false;render()}else{s.commands[i]='spell';s.magicPlans[i]={id:x.id,target:options.length?options[0][0]:null};confirmCommand(i)}}
// A grayed-out ally card must never take focus from a pointer press, so the
// keyboard cursor stays on the previously selected card.
// The press is remembered so an immediate Space/Enter (meant for the grayed
// card) is swallowed instead of using the item/spell on the kept cursor.
let allyTargetVoidPress=false;
document.addEventListener('mousedown',e=>{const c=allyTargetPick&&e.target.closest?.('[data-ally-target]');allyTargetVoidPress=!!(c&&!allyTargetSelectable(+c.dataset.allyTarget));if(allyTargetVoidPress)e.preventDefault()},true);
document.addEventListener('keydown',e=>{if(!allyTargetVoidPress)return;if(allyTargetPick&&(e.key===' '||e.key==='Enter')){e.preventDefault();e.stopImmediatePropagation();return}allyTargetVoidPress=false},true);
