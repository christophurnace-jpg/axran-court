/* Sabranian imperial road law. Game effects are approximations, not new lore. */
(function(root,f){const R=f();if(typeof module==='object'&&module.exports)module.exports=R;else root.AxranRoadLaw=R})(globalThis,function(){
'use strict';
const ORDER='rahad-rohad',WAY='sehlen-fortress-of-the-dragon',NOTHING='not-county-the-forgotten-principality';
const OUT=new Set(['ashtarai-tribal-lands','dominion-of-elcaria','krajlask-the-ends-of-the-mithral-horde','the-empire-of-oplaria-the-sultan-of-sultans','the-queendom-of-tarn-wielders-of-the-banshee-crown','the-grand-trade-states-of-reshutar','the-lands-of-the-zoris-tribes']);
const cap=(x,l=0,h=100)=>Math.max(l,Math.min(h,Math.round(Number(x)||0)));
const active=(w,id)=>!!w.actors[id]?.active&&!w.actors[id].landOnly&&!OUT.has(id);
const label=(defs,id)=>defs[id]?.name||id;
function state(a){if(!a)return null;const s=a.roadLaw||(a.roadLaw={condition:60,barred:false,closedTurn:null,neglect:0,warningTurn:null,crusadeSince:null,lastPressure:-99,lastRepair:-99,lastIntent:-99});return s;}
function syncLocal(w,id,local){const a=w.actors[id];if(!a||!local?.roads)return;const s=state(a);s.condition=cap(local.roads.condition);s.toll=cap(local.roads.tollDispute,0,3);}
function projectLocal(w,id,local){if(local?.roads&&w.actors[id]?.roadLaw)local.roads.condition=state(w.actors[id]).condition;}
function warFor(w,id){return (w.wars||[]).find(x=>x.status==='active'&&(x.attacker===id||x.defender===id));}
function activeCrusade(w,target){return (w.wars||[]).find(x=>x.goal==='road-crusade'&&x.defender===target&&x.status==='active');}
function canTarget(w,id){return active(w,id)&&!!state(w.actors[id]).barred;}
function basis(w,a,b){return active(w,a)&&canTarget(w,b)&&a!==b&&state(w.actors[b]).crusadeSince!=null?'Deliberate infringement of Sabranian road freedom':null;}
function passage(w,from,to,road=true){
 const sides=[from,to].filter((x,i,z)=>z.indexOf(x)===i&&active(w,x)),states=sides.map(id=>state(w.actors[id]));
 const closure=states.some(x=>x.barred),march=sides.some(id=>warFor(w,id)&&warFor(w,id).lastMoves?.[id]>=w.turn-1);
 const neglect=states.reduce((n,s)=>Math.max(n,Math.max(0,45-s.condition)),0);
 // Route endpoints only: the historical road image is not a precise route graph.
 return {blocked:!!road&&closure,closure,march,cost:(closure&&!road?4:0)+(march?2:0)+Math.round(neglect/20),risk:(closure&&!road?.09:0)+(march?.04:0)+neglect/400,delay:(march||neglect>=30)?1:0};
}
function log(w,turn,actor,kind,target,detail,api,notice){api.record(w,turn,actor,kind,target,detail,true);if(notice&&w.home&&w.home!=='company'&&[actor,target].includes(w.home)){const who=actor===w.home?target:actor;if(who&&who!==w.home)w.notifications.push({turn,actor:who,kind:'campaign',detail});}}
function authority(w,id){return [ORDER,WAY,NOTHING].find(k=>k!==id&&active(w,k));}
function quote(w,id,kind,target,defs,api,turn=w.turn){
 const a=w.actors[id],s=state(a);if(!active(w,id))return {ok:false,why:'No active Axran court.'};
 const fail=why=>({ok:false,why});
 if(kind==='bar'){if(s.barred)return fail('The roads are already barred.');if(turn-s.lastIntent<4)return fail('Road policy was recently changed.');return {ok:true,cost:0};}
 if(kind==='open'){if(!s.barred)return fail('The roads are already open.');return {ok:true,cost:0};}
 if(kind==='repair'){if(s.condition>=95)return fail('Roads are already well maintained.');if(a.gold<12)return fail('Road repairs require 12 gold.');return {ok:true,cost:12};}
 if(kind==='join'){
  const q=activeCrusade(w,target);if(!q||q.attacker===id||q.defender===id)return fail('Choose another court’s active Road Crusade.');
  if(q.roadSupport?.[id])return fail('Already joined this crusade.');
  if(warFor(w,id))return fail('A court already at war cannot pledge a new expedition.');
  if(a.gold<12||a.knights<18)return fail('Joining requires 12 gold in supplies and at least 18 forces.');
  return {ok:true,cost:12,war:q};
 }
 if(kind==='launch'){
  if(!basis(w,id,target))return fail('No unresolved deliberate road infringement.');
  if(activeCrusade(w,target))return fail('A crusade is already underway; join it instead.');
  return api.warQuote(w,id,target,defs,api.providers,'road-crusade',turn);
 }
 return fail('Unknown road policy.');
}
function perform(w,id,kind,target,defs,api,turn=w.turn){
 const q=quote(w,id,kind,target,defs,api,turn);if(!q.ok)return q;const a=w.actors[id],s=state(a),who=authority(w,id);let detail='';
 if(kind==='bar'){
  s.lastBarWar=warFor(w,id)?.id??null;s.barred=true;s.closedTurn=turn;s.crusadeSince=turn;s.lastIntent=turn;s.warningTurn=turn;a.prestige=Math.max(0,a.prestige-3);
  detail=label(defs,id)+' deliberately barred the imperial roads. A Road Crusade may be called if the closure persists; trade and lawful travel are impeded.';
 }else if(kind==='open'){
  s.barred=false;s.closedTurn=null;s.crusadeSince=null;s.warningTurn=null;s.lastIntent=turn;
  detail=label(defs,id)+' reopened the imperial roads and accepted free passage.';
  const war=activeCrusade(w,id);if(war)api.settleWar(w,war,null,defs,turn,'free passage restored by agreement');
 }else if(kind==='repair'){
  a.gold-=q.cost;s.condition=cap(s.condition+18);s.lastRepair=turn;if(s.condition>=35){s.neglect=0;s.warningTurn=null;}
  detail=label(defs,id)+' spent 12 gold repairing roads and bridges; condition is '+s.condition+'.';
 }else if(kind==='join'){
  a.gold-=q.cost;w.actors[q.war.attacker].gold+=q.cost;q.war.roadSupport=q.war.roadSupport||{};q.war.roadSupport[id]={turn,gold:q.cost};
  detail=label(defs,id)+' joined the Road Crusade by sending a 12-gold supply contribution to '+label(defs,q.war.attacker)+'.';
 }else if(kind==='launch'){
  return api.beginWar(w,id,target,defs,api.providers,'road-crusade',turn);
 }
 log(w,turn,id,'road '+kind,kind==='join'?q.war.attacker:who,detail,api,false);return {ok:true,detail};
}
function pressure(w,a,defs,api,turn,kind){
 const s=state(a),who=authority(w,a.id);if(!who||turn-s.lastPressure<4)return;
 s.lastPressure=turn;const order=who===ORDER?'Knights of the Road':who===WAY?'Waywalkers of Apsu':'roadbuilders of the Nothings';
 const edge=api.relation(w,who,a.id,defs);edge.rel=cap(edge.rel-(kind==='closure'?6:3));/* Road-law grievance stays distinct from a territorial claim. */edge.knowledge=true;
 const detail=order+' demanded '+(kind==='closure'?'the reopening of the imperial roads':'repair of the neglected roads')+' in '+label(defs,a.id)+'.';
 log(w,turn,who,'road summons',a.id,detail,api,true);
}
function tick(w,defs,home,turn,api,r){
 for(const a of Object.values(w.actors)){
  if(!active(w,a.id))continue;const s=state(a),war=warFor(w,a.id);
  if(a.id!==home)s.condition=cap(s.condition-1-(war&&war.lastMoves?.[a.id]>=turn-1?1:0));
  if(s.condition<25)s.neglect++;else if(s.condition>=35)s.neglect=0;
  if(s.neglect>=4){pressure(w,a,defs,api,turn,'neglect');if(turn%4===0)a.prestige=Math.max(0,a.prestige-1);}
  if(s.barred){
   pressure(w,a,defs,api,turn,'closure');
   if(a.id!==home&&turn-s.closedTurn>=2&&(!war||war.goal==='road-crusade')&&(s.neglect>=4||a.gold<45||r()<.13)){
    perform(w,a.id,'open',null,defs,api,turn);continue;
   }
   if(turn-s.closedTurn>=2&&!war){
    const c=[ORDER,WAY,...Object.keys(defs).filter(id=>id!==ORDER&&id!==WAY&&active(w,id)&&((w.actors[id].profile?.temper||[]).includes('honourable')||(w.actors[id].profile?.outlook||[]).includes('devout')))];
    const leader=c.find(id=>id!==home&&basis(w,id,a.id)&&api.warQuote(w,id,a.id,defs,api.providers,'road-crusade',turn).ok);
    if(leader)perform(w,leader,'launch',a.id,defs,api,turn);
   }
  }
 }
}
function aiScores(w,a,scores,defs,api,turn,home){
 if(!active(w,a.id))return;const s=state(a);
 if(s.condition<45&&a.gold>=28)scores.roadRepair=s.condition<25?4:1.2;
 const war=warFor(w,a.id);if(war&&war.goal!=='road-crusade'&&war.defender===a.id&&war.score>=2&&!s.barred&&s.lastBarWar!==war.id&&turn-s.lastIntent>=4&&(a.profile?.temper||[]).includes('dishonourable'))scores.roadBar=.35;
 const target=(w.wars||[]).find(x=>x.goal==='road-crusade'&&x.status==='active'&&x.defender!==a.id&&x.attacker!==a.id&&!x.roadSupport?.[a.id]&&x.attacker!==home&&x.roadSupport&&Object.keys(x.roadSupport).length<8);
 if(target&&a.gold>=60&&a.knights>=35&&!warFor(w,a.id)&&(a.id===ORDER||a.id===WAY||(a.profile?.temper||[]).includes('honourable'))){a.roadJoinTarget=target.defender;scores.roadJoin=1.2;}
}
function aiAction(w,a,k,defs,api,turn){return perform(w,a.id,k==='roadRepair'?'repair':k==='roadBar'?'bar':'join',a.roadJoinTarget,defs,api,turn);}
function bonus(w,war,id){if(war.goal!=='road-crusade'||war.attacker!==id)return 0;return Math.min(24,Object.entries(war.roadSupport||{}).filter(([k])=>active(w,k)).reduce((n)=>n+3,0));}
function defence(w,id){return state(w.actors[id])?.barred?1.12:1;}
function settled(w,war,winner,defs,api,turn){if(war.goal!=='road-crusade'||winner!==war.attacker)return;const s=state(w.actors[war.defender]);if(!s)return;s.barred=false;s.closedTurn=null;s.crusadeSince=null;s.warningTurn=null;s.lastIntent=turn;log(w,turn,war.attacker,'road restored',war.defender,'The Road Crusade restored free passage in '+label(defs,war.defender)+'. No change of sovereignty was demanded.',api,true);}
function panel(w,id,defs,api,esc,canAct,turn){
 const a=w.actors[id],s=state(a);if(!s||!active(w,id))return '';
 const b=(kind,text,target='')=>{const q=quote(w,id,kind,target,defs,api,turn);return '<button data-road-law="'+kind+'" data-road-target="'+esc(target)+'"'+(!q.ok||!canAct?' disabled':'')+' title="'+esc(q.why||'')+'">'+esc(text)+'</button>';};
 const cases=Object.values(w.actors).filter(x=>x.id!==id&&active(w,x.id)&&state(x).barred).map(x=>{const war=activeCrusade(w,x.id);return '<div class="row"><span>'+esc(label(defs,x.id))+' · barred since season '+state(x).closedTurn+(war?' · Crusade led by '+esc(label(defs,war.attacker))+' · '+Object.keys(war.roadSupport||{}).length+' supporters':' · summons outstanding')+'</span>'+b(war?'join':'launch',war?'Join Crusade (12g)':'Lead Road Crusade',x.id)+'</div>';}).join('');
 return '<section class="card"><h2>Imperial road law</h2><p>Sabran guaranteed free travel. Marching armies may delay passage; deliberately barring the roads infringes the law. Knights of the Road and the Waywalkers protect travellers. Persistent neglect draws demands for repair.</p><p>Road condition: '+s.condition+' · '+(s.barred?'Deliberately barred; Road Crusade grounds exist':'Open to travellers')+' · severe neglect: '+s.neglect+' seasons</p><div class="btnrow">'+(s.barred?b('open','Reopen the roads'):b('bar','Bar the roads (violates law)'))+b('repair','Repair roads (12g)')+'</div><p class="note">A deliberate closure gives a modest defensive advantage but harms trade and travel. Reopening averts or ends this crusade. Ordinary movement of armies does not create a claim. Road Crusades cannot annex land.</p><h3>Road disputes abroad</h3>'+(cases||'<p class="note">No outstanding deliberate closures.</p>')+'</section>';
}
return {state,syncLocal,projectLocal,basis,passage,quote,perform,tick,aiScores,aiAction,bonus,defence,settled,panel};
});
