/* Banners of Axran travelling company companions.
   Owner identity and creature kind follow verified campaign sheets / Chris.
   Numbers and utility are strategy-game adaptations, never PF1 spell claims. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranCompanions=api;})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const clamp=(n,min=0,max=100)=>Math.round(Math.max(min,Math.min(max,n)));
 const C={
  construct:{name:'Animated Object',owner:'squeaks',ownerName:'Skiqsmeeks Thinksertinkser',party:'first',kind:'Construct mount',effect:'Carries heavy stores on long journeys: saves 1 provision on routes originally costing 3 or more; cushions 2 hazard health loss and supplies protective extraction support in a rescue.',effort:34},
  ram:{name:'Ram Schwein',owner:'madicri',ownerName:'Madicri Understrong',party:'first',kind:'Pig',effect:'Forages near camp: recovers the provision spent on one rest and adds 2 morale.',effort:24},
  hex:{name:'Hex Pistol',owner:'madicri',ownerName:'Madicri Understrong',party:'first',kind:'Bulette cohort',effect:'Clears a safer passage through dangerous territory (4 health and 1 morale hazard loss avoided), or protects difficult commissions and rescue attempts.',effort:38},
  justice:{name:'JUSTICE',owner:'norhm',ownerName:'Sir Norhm el Mann',party:'first',kind:'Horse (charger)',effect:'A reliable mount keeps a travelling company’s resolve (avoids up to 2 morale loss on ordinary travel); improves an escort/protection commission by 8 percentage points or supports the return route in a rescue (+6).',effort:26},
  herja:{name:'Herja',owner:'duvalie',ownerName:'Duvalie',party:'first',kind:'Griffin mount',effect:'Aerial scouting finds a quicker route (saves 1 provision on routes costing 2 or more) and avoids up to 2 additional morale loss in hazardous lands; scouts a family rescue (+8 percentage points chance).',effort:38},
  theo:{name:'Theo',owner:'duvalie',ownerName:'Duvalie',party:'first',kind:'Former horse mount',effect:'Historical companion only; does not travel with the current fellowship or provide bonuses.',former:true},
  asmodyne:{name:'Asmodyne',owner:'jean',ownerName:'Jean-Nuit de Sarue',party:'second',kind:'Griffhound companion',effect:'Tracks leads during investigations (+1 prepared clue and +2 local standing) or improves a tracking commission / relic recovery by 10 percentage points.',effort:30},
  percival:{name:'Percival',owner:'varen',ownerName:'Veren Silverbreeze',party:'second',kind:'Devil monkey familiar',effect:'Searches difficult-to-reach evidence (+1 prepared clue and +1 renown) or improves a research commission by 11 / relic recovery by 8 percentage points.',effort:26},
  ertragen:{name:'Ertragen',owner:'ilja',ownerName:"Elja vi’ Lucienne",party:'second',kind:'Phantom manifesting as a spirit bear',effect:'Provides protective support: improves escort/protection commission or relic recovery chances by 6 percentage points; avoids up to 5 health and 2 morale loss if it fails.',effort:36}
 };
 function ensure(c){
  if(!c.companionState||typeof c.companionState!=='object')c.companionState={};
  const s=c.companionState;
  if(!s.members||typeof s.members!=='object')s.members={};if(!Number.isFinite(s.clues))s.clues=0;if(!Array.isArray(s.history))s.history=[];
  s.clues=clamp(s.clues,0,2);
  if(s.selected!=='auto'&&s.selected!=='none'&&!C[s.selected])s.selected='auto';
  for(const [id,comp] of Object.entries(C)){
   if(comp.former)continue;let m=s.members[id];if(!m||typeof m!=='object')m=s.members[id]={fatigue:0,usedTurn:-1,uses:0};
   if(!Number.isFinite(m.fatigue))m.fatigue=0;if(!Number.isFinite(m.usedTurn))m.usedTurn=-1;if(!Number.isFinite(m.uses))m.uses=0;
   m.fatigue=clamp(m.fatigue);m.uses=Math.max(0,Math.floor(m.uses));
  }
  return s;
 }
 function activeParty(c){return c.mode==='third'?'second':'first';}
 function active(c,id){
  const a=C[id];if(!a||a.former||a.party!==activeParty(c)||c.over||c.partyOver||c.storyPhase<4)return false;
  // Avoid using a future mount or other party before Duvalie's opening escort
  // reaches Oprana and the fellowship is assembled.
  if((c.mode==='cavalry'||c.mode==='duvalie')&&!c.metParty)return false;
  return true;
 }
 function available(c,id){const s=ensure(c),m=s.members[id];return active(c,id)&&m&&m.usedTurn!==c.turn&&m.fatigue<=70;}
 function find(owner,name){return Object.keys(C).find(k=>C[k].owner===owner&&C[k].name===name)||null;}
 function choice(c,id){const s=ensure(c);if(id==='auto'||id==='none'||active(c,id)){s.selected=id;return true;}return false;}
 function effects(id,act,x={}){
  const cost=Number(x.baseCost||0),danger=Number(x.danger||0),escort=x.task==='escort'||x.task==='protection'||(!x.task&&/escort|protect|delegation|travellers/i.test(String(x.name||''))),research=x.task==='research',tracking=x.task==='tracking';
  if(act==='travel'){
   if(id==='construct'&&cost>=3)return {provisionSave:1,hazardHealthSave:danger>=3?2:0};
   if(id==='justice'&&cost>=1)return {moraleSave:Math.min(2,cost)};
   if(id==='herja'&&(cost>=2||danger>=3))return {provisionSave:cost>=2?1:0,hazardMoraleSave:danger>=3?2:0};
   if(id==='hex'&&danger>=3)return {hazardHealthSave:4,hazardMoraleSave:1};
  }else if(act==='camp'&&id==='ram'){return {provisionRefund:1,moraleGain:2};}
  else if(act==='contract'){
   if(id==='justice'&&escort)return {chance:0.08};
   if(id==='hex'&&(x.difficulty>=2||escort))return {chance:x.task==='protection'?.08:.06,healthSave:2};
   if(id==='asmodyne'&&tracking)return {chance:.10,healthSave:1};
   if(id==='percival'&&research)return {chance:.11};
   if(id==='ertragen')return {chance:escort?.06:0,healthSave:5,moraleSave:2};
  }else if(act==='rescue'){
   if(id==='herja')return {chance:0.08};
   if(id==='justice')return {chance:0.06,moraleSave:1};
   if(id==='hex')return {chance:0.04,healthSave:4};
   if(id==='construct')return {healthSave:3,moraleSave:1};
  }else if(act==='investigate'){
   if(id==='asmodyne')return {evidence:1,standing:2};
   if(id==='percival')return {evidence:1,renown:1};
  }else if(act==='recover'){
   if(id==='asmodyne')return {chance:0.10};
   if(id==='percival')return {chance:0.08};
   if(id==='ertragen')return {chance:0.06,healthSave:5,moraleSave:2};
   if(id==='hex')return {healthSave:3};
  }
  return null;
 }
 function score(x){
  return (x.provisionSave||0)*4+(x.provisionRefund||0)*4+(x.moraleSave||0)*1.0+(x.moraleGain||0)*.5+(x.hazardHealthSave||0)*1.2+(x.hazardMoraleSave||0)*.8+(x.healthSave||0)*.35+(x.chance||0)*62+(x.evidence||0)*3+(x.standing||0)*.8+(x.renown||0);
 }
 const empty=()=>({companion:null,owner:null,effects:{},act:null});
 function plan(c,act,x={}){
  const s=ensure(c);if(s.selected==='none')return empty();
  let choices=Object.keys(C).filter(id=>available(c,id)&&(s.selected==='auto'||id===s.selected)).map(id=>({companion:id,owner:C[id].owner,act,effects:effects(id,act,x)})).filter(p=>p.effects);
  choices.sort((a,b)=>score(b.effects)-score(a.effects)||s.members[a.companion].fatigue-s.members[b.companion].fatigue||a.companion.localeCompare(b.companion));
  return choices[0]||empty();
 }
 function describe(p){
  if(!p?.companion)return '';
  const a=C[p.companion],f=p.effects;
  const parts=[];
  if(f.provisionSave)parts.push('saved '+f.provisionSave+' provision');
  if(f.provisionRefund)parts.push('foraged '+f.provisionRefund+' provision');
  if(f.moraleSave)parts.push('reduced morale loss by up to '+f.moraleSave);
  if(f.hazardHealthSave)parts.push('prevented up to '+f.hazardHealthSave+' hazard health loss');
  if(f.hazardMoraleSave)parts.push('prevented up to '+f.hazardMoraleSave+' hazard morale loss');
  if(f.healthSave)parts.push('can prevent up to '+f.healthSave+' health loss on failure');
  if(f.moraleGain)parts.push('+'+f.moraleGain+' camp morale');
  if(f.chance)parts.push('up to +'+Math.round(f.chance*100)+' percentage points success');
  if(f.evidence)parts.push('prepared a clue');
  if(f.standing)parts.push('+'+f.standing+' local standing');
  if(f.renown)parts.push('+'+f.renown+' renown');
  return a.name+' ('+a.ownerName+'): '+parts.join(' · ')+'.';
 }
 function consume(c,p){
  if(!p?.companion||!available(c,p.companion)||p.owner!==C[p.companion].owner||!p.effects)return false;
  const s=ensure(c),m=s.members[p.companion];m.fatigue=clamp(m.fatigue+C[p.companion].effort);m.usedTurn=c.turn;m.uses++;
  if(p.effects.evidence)s.clues=clamp(s.clues+p.effects.evidence,0,2);
  s.history.push({turn:c.turn,id:p.companion,act:p.act,text:describe(p)});if(s.history.length>20)s.history.shift();
  return true;
 }
 function clueBonus(c,consumeOne=false){const s=ensure(c);if(!s.clues)return 0;if(consumeOne)s.clues--;return 0.05;}
 function rest(c){const s=ensure(c);for(const id of Object.keys(C))if(active(c,id))s.members[id].fatigue=clamp(s.members[id].fatigue-24);}
 function endSeason(c){const s=ensure(c);for(const id of Object.keys(s.members))if(C[id]?.party===activeParty(c))s.members[id].fatigue=clamp(s.members[id].fatigue-20);}
 function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
 function short(c,owner,name){
  const id=find(owner,name);if(!id)return '';const a=C[id],s=ensure(c),m=s.members[id];
  const state=a.former?'Retired from service':!active(c,id)?'Not travelling with this company':m.usedTurn===c.turn?'Used this season':m.fatigue>70?'Fatigued':'Ready';
  return '<small class="note">'+esc(state)+(m?' · fatigue '+m.fatigue+'/100':'')+'</small><small class="note">'+esc(a.effect)+'</small>';
 }
 function panel(c){
  const s=ensure(c),opts=Object.keys(C).filter(id=>active(c,id));if(!opts.length)return '';
  return '<div class="cc-support"><h3>Companion support</h3><p class="note">Choose a companion to lend their talents to an undertaking. They can assist once each season; assistance uses no extra action, but they tire and need rest.</p><label for="cc-companion-support">Next applicable action</label><select id="cc-companion-support">'+['auto','none',...opts].map(k=>'<option value="'+k+'"'+(s.selected===k?' selected':'')+'>'+esc(k==='auto'?'Let the fellowship choose':k==='none'?'No companion support':C[k].name+' · '+C[k].ownerName+(available(c,k)?'':' (not ready)'))+'</option>').join('')+'</select><p id="cc-support-preview" class="note">Select a destination for a travel-support forecast.</p><p class="note">Prepared investigation clues: '+s.clues+'/2. A clue adds +5 percentage points to the next relic expedition and is consumed by the attempt.</p>'+s.history.slice(-2).reverse().map(h=>'<p class="note">Season '+h.turn+' · '+esc(h.text)+'</p>').join('')+'</div>';
 }
 function travelForecast(c,base,danger){
  const p=plan(c,'travel',{baseCost:base,danger});const f=p.effects;const provisions=Math.max(1,base-(f.provisionSave||0)),morale=Math.max(0,provisions-(f.moraleSave||0))+(danger>=3?Math.max(0,danger-(f.hazardMoraleSave||0)):0),health=danger>=3?Math.max(0,danger*2-(f.hazardHealthSave||0)):0;
  return {p,provisions,morale,health,description:'Travel: '+provisions+' provision'+(provisions===1?'':'s')+', '+morale+' morale'+(health?' and '+health+' health loss':'')+'.'+(p.companion?' '+describe(p):' No ready companion support for this route.')};
 }
 return {C,ensure,active,available,choice,find,plan,consume,describe,clueBonus,rest,endSeason,short,panel,travelForecast};
});
