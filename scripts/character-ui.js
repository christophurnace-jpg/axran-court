/* Load after world-integration.js, before company-campaign.js.
   The original player interface keeps ownership of action economy/calendar. */
(function(){
'use strict';
const C=globalThis.AxranCharacter,W=globalThis.AxranWorld;
if(!C||!W)return;
const running=()=>typeof S!=='undefined'&&S?.ruler&&!S.company;
const local=()=>running()?S.ruler:null;
const world=()=>running()?globalThis.axranWorldDebug?.ensure():null;
const own=()=>world()?.actors[S.home||KUL];
const oldSkill=skill;
skill=function(p,k){const n=oldSkill.apply(this,arguments);return p?C.effective(p,k,n):n;};
const roleBySkill={diplomacy:'envoy',stewardship:'steward',martial:'marshal',intrigue:'raven'};
function prepare(p){
 if(!p)return null;
 if(!p.skills||!p.traits)ensurePerson(p);
 return C.ensure(p);
}
function people(){
 const list=[S.ruler,S.house?.spouse,...(S.house?.children||[]),...(S.house?.siblings||[]),...(S.courtiers||[]),...(S.wards||[]),...(S.candidates||[]),...Object.values(S.positions||{})].filter(p=>p&&!p.deceased);
 const by=new Map();
 for(const p of list){const key=p.axId||p;const primary=by.get(key);if(primary){if(primary!==p){C.syncPlayer(p,primary);}continue;}prepare(p);by.set(key,p);}
 return [...by.values()];
}
function adviser(k){
 const p=S.positions?.[roleBySkill[k]];if(!p||p.deceased)return null;
 return people().find(x=>x===p||p.axId&&x.axId===p.axId)||p;
}
function record(kind){
 if(!running())return;
 const p=local();prepare(p);
 const rank=C.action(p,kind,S.turn);if(rank?.text)log(rank.text);
 const k=C.skillFor(kind),other=adviser(k);
 if(other&&other!==p){const result=C.action(other,kind,S.turn);if(result?.text)log(result.text);}
 const a=own();if(a?.ruler){C.syncPlayer(a.ruler,p);}
 return rank;
}
// Wrap existing successful action completion, retaining the caller's semantic action.
let semantic=null,pending=null;
function mark(kind){pending=kind;}
const known={holdCouncil:'council',drill:'drill',tournament:'tournament',sellHorses:'trade',feast:'festival',holdWedding:'wedding',cancelBetrothal:'breakAlliance',
 patronOrder:'council',backCandidate:'scheme',promoteCandidate:'scheme',envoy:'envoy',proposeAlliance:'alliance',breakAlliance:'breakAlliance',offerBetrothal:'betrothal',
 maintainRoads:'invest',patrolRoads:'drill',hostRoadKnights:'festival',inviteNothings:'invest',settleTollDispute:'envoy',startScheme:'scheme',
 appointPosition:'council',dismissPosition:'council',knightChild:'drill',holdingsChild:'invest',standForCouncil:'scheme',marryChild:'wedding',takeWard:'council',recruitCourtier:'council'};
for(const [name,kind] of Object.entries(known)){
 const fn=globalThis[name];if(typeof fn!=='function')continue;
 globalThis[name]=function(){const before=semantic;semantic=kind;try{return fn.apply(this,arguments)}finally{semantic=before}};
}
if(typeof globalThis.disputeAction==='function'){
 const fn=globalThis.disputeAction;globalThis.disputeAction=function(i,how){const before=semantic;semantic=how==='knights'?'pressure':'envoy';try{return fn.apply(this,arguments)}finally{semantic=before}};
}
document.addEventListener('click',e=>{
 if(!running())return;
 const button=e.target?.closest?.('button');if(!button)return;
 if(button.dataset.axWarAct)mark(button.dataset.axWarAct);
 else if(button.dataset.axHolding)mark('invest');
 else if(button.dataset.axCharacterAction==='recover')mark('recover');
 // Clear only a stale mark after this click; actual action uses it synchronously.
 if(pending)queueMicrotask(()=>{pending=null;});
},true);
const oldFinish=finishAction;
finishAction=function(){
 const kind=semantic||pending||'govern';pending=null;
 if(running())record(kind);
 return oldFinish.apply(this,arguments);
};
const oldAdvance=advanceTime;
advanceTime=function(){
 if(running()){
  const p=local(),a=own();prepare(p);
  const r=C.season(p,S.turn,{unused:S.actionsLeft,unrest:a?.unrest,arrears:a?.arrears,gold:S.gold,war:!!(a&&W.warFor(S.world,a.id))});
  for(const x of people())if(x!==p)C.season(x,S.turn,{unused:Math.max(0,2-C.ensure(x).seasonActions),gold:S.gold,unrest:a?.unrest});
  if(!r?.duplicate&&r?.penalty>=2&&S.turn%2===0){S.orders.forEach(o=>o.favour=clamp(o.favour-1));if(a)a.unrest=clamp(a.unrest+1);}
  if(!r?.duplicate&&r?.health<=50&&S.turn%4===0)log(p.name+' is unwell. Rest or less demanding duties would help.');
  if(a?.ruler)C.syncPlayer(a.ruler,p);
 }
 return oldAdvance.apply(this,arguments);
};
// Preserve legacy skill/trait generation; annotate each local figure without changing their name.
const oldLine=personLine;
personLine=function(p){
 const html=oldLine.apply(this,arguments);if(!running()||!p)return html;
 const q=prepare(p);return html+' <small class="note"> · '+esc(C.LABELS[q.focus])+' · '+esc(C.condition(p))+' · Stress '+q.stress+'</small>';
};
function card(p){
 const q=prepare(p),turn=S.turn;
 const status='<div class="grid3"><div class="mini"><b>'+q.health+'</b><span>Health · '+esc(C.condition(p))+'</span></div><div class="mini"><b>'+q.stress+'</b><span>Stress</span></div><div class="mini"><b>'+C.penalty(p)+'</b><span>Skill penalty</span></div></div>';
 const skills=C.SKILLS.map(k=>'<div class="row"><span><b>'+esc(C.LABELS[k])+'</b> · '+(q.focus===k?'Current lifestyle':'')+'<br><span class="note">Base skill '+p.skills[k]+' · Effective '+skill(p,k)+' · '+(p.skills[k]>=C.CAP?'Mastered':q.xp[k]+' / '+C.threshold(p,k)+' practice')+'</span></span><button class="small" data-ax-character-focus="'+k+'"'+(S.over||S.election||S.event||!C.focusReady(p,k,turn)?' disabled':'')+'>Pursue</button></div>').join('');
 const unrest=q.stress>=65||q.health<=50?'<p class="note">Sustained strain reduces skills and court confidence. A season with unused actions helps recovery.</p>':'';
 return '<section class="card" id="ax-character-card"><h2>Lifestyle &amp; condition</h2><p><b>'+esc(p.name)+'</b> · '+esc(C.LABELS[q.focus])+'</p>'+status+unrest+skills+'<p class="note">Relevant duties build skill practice; your chosen lifestyle speeds that learning. Select Pursue beside the skill you want to develop. Changing focus is free, but limited to once a year.</p><button data-ax-character-action="recover"'+(!canAct()||S.gold<4?' disabled':'')+'>Withdraw &amp; recuperate (4 gold, 1 action)</button><p class="note">Recuperate costs 4 gold and one action to restore 8 health and reduce stress by 18. Ending a season with unused actions also helps recovery.</p></section>';
}
function bind(){
 document.querySelectorAll('[data-ax-character-focus]').forEach(b=>b.onclick=()=>{
  if(!running()||S.over||S.election||S.event)return;
  const res=C.setFocus(local(),b.dataset.axCharacterFocus,S.turn);if(!res.ok)return;
  log(res.detail);const a=own();if(a?.ruler)C.syncPlayer(a.ruler,local());save();render();
 });
 const b=document.querySelector('[data-ax-character-action=recover]');if(b)b.onclick=()=>{
  if(!running()||!canAct()||S.gold<4||!spend())return;
  S.gold-=4;mark('recover');log(local().name+' took time to rest and recover.');finishAction();
 };
}
const oldRender=render;
render=function(){
 const result=oldRender.apply(this,arguments);
 if(!running())return result;
 if(ui.tab==='court'||ui.tab==='world'){
  const m=document.getElementById('main');if(m){m.insertAdjacentHTML('beforeend',card(local()));bind();}
 }
 return result;
};
globalThis.axranCharacterPlayer={mark,record,status:()=>running()?prepare(local()):null,prepare};
if(running())render();
})();
