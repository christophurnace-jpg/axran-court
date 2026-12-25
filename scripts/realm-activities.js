/* Banners of Axran: sovereign activities & travel.
   Recorded locations and political character guide available activities.
   The acts, outcomes and numerical costs below are alternate-history game mechanics,
   not invented claims about the authored campaign chronology. */
(function(root,factory){
 const A=factory(); if(typeof module==='object'&&module.exports)module.exports=A;else root.AxranActivities=A;
})(globalThis,function(){
'use strict';
const Social=globalThis.AxranSocialActivities||(typeof module==='object'&&module.exports?require('./axran-social-activities.js'):null);
const PM=globalThis.AxranPersonalMounts||(typeof module==='object'&&module.exports?require('./axran-personal-mounts.js'):null);
const Road=globalThis.AxranRoadLaw||(typeof module==='object'&&module.exports?require('./road-law.js'):null);
const Equip=globalThis.AxranEquipment||(typeof module==='object'&&module.exports?require('./equipment-engine.js'):null);
const clamp=(n,lo=0,hi=100)=>Math.max(lo,Math.min(hi,Math.round(n||0)));
const key=(a,b)=>[a,b].sort().join('|');
const LOCAL_RECOGNITION={"kraukr-the-herbalist-healers":{"symposium":1},"jekash-the-unicorn-university":{"symposium":2},"fulwood":{"symposium":2},"kingdom-of-irith-the-hosts-of-history":{"symposium":1},"ewica-the-gourmet-battlefield":{"festival":2,"tournament":1},"fracal-the-pugnacious-dukedom":{"tournament":2},"kutura-the-curse-slayers":{"tournament":1},"xadal-the-beloved-augury":{"symposium":1},"verelin-the-sorcerer-city":{"symposium":2},"saskyar-freeholds-the-monster-hunters":{"hunt":2},"avalon-spring-fae-court":{"tournament":2,"festival":1},"jaadira-the-heroes-rest":{"festival":1},"snowmore-winter-fae-court":{"festival":1,"tournament":1},"jorvurr-the-phoenix-academy":{"symposium":2},"dianor-city-of-songs":{"festival":2},"maxral-the-derby-state":{"tournament":2},"subperro-the-doglands":{"tournament":1}};
const ACT={
 festival:{title:'Host a feast',cost:12,cooldown:2,skill:'diplomacy',desc:'Build confidence, court fellowship and ties with allies. A quarrel may spoil the gathering.'},
 tournament:{title:'Host a tournament',cost:10,cooldown:2,skill:'martial',desc:'Earn prestige and loyalty through public contests. A mishap may tarnish the occasion.'},
 hunt:{title:'Organize a hunt',cost:5,cooldown:3,skill:'martial',desc:'Spend time with companions and retainers; a successful outing relieves tension.'},
 symposium:{title:'Gather scholars',cost:8,cooldown:3,skill:'stewardship',desc:'Share knowledge, build legitimacy and patronize scholarship.'},
 'court-visit':{title:'Visit a foreign court',cost:8,cooldown:3,skill:'diplomacy',travel:true,desc:'Seek hospitality and improve relations through personal contact.'},
 'sacred-visit':{title:'Embark on a sacred visit',cost:7,cooldown:5,skill:'diplomacy',travel:true,desc:'Visit a court with a recorded religious outlook; earn legitimacy and goodwill through devotion.'},
 'foreign-tournament':{title:'Enter a foreign contest',cost:8,cooldown:4,skill:'martial',travel:true,desc:'Travel to a martial court and enter an emergent public contest for honours.'},
 'study-visit':{title:'Visit scholars abroad',cost:8,cooldown:4,skill:'stewardship',travel:true,desc:'Seek knowledge at an arcane or developed scholarly court.'}
};
const KINDS=Object.keys(ACT),TRAVEL=KINDS.filter(k=>ACT[k].travel),LOCAL=KINDS.filter(k=>!ACT[k].travel);
function has(a,k){return ['form','standing','ambition','temper','outlook','economy'].some(x=>(a?.profile?.[x]||[]).includes(k))}
function trait(a,k){return (a?.ruler?.traits||[]).includes(k)}
function init(a){
 if(!a.activities||typeof a.activities!=='object')a.activities={};
 const x=a.activities;
 if(!x.last||typeof x.last!=='object')x.last={};
 if(!Array.isArray(x.history))x.history=[];
 if(!x.lastDest||typeof x.lastDest!=='object')x.lastDest={};
 if(!Number.isFinite(x.localLegitimacy))x.localLegitimacy=0;
 return x;
}
function titleOf(api,defs,id){return api?.name?.(defs[id])||defs[id]?.name||id;}
function tie(w,id,dest){return w.ties?.[key(id,dest)]}
function atWar(w,id,api){
 if(api?.warFor)return !!api.warFor(w,id);
 return (w.wars||[]).some(x=>x.status==='active'&&(x.attacker===id||x.defender===id));
}
function friendlyEnough(w,id,dest){const e=tie(w,id,dest);return !e?.rival&&(e?.rel??50)>=35;}
function eligibleLocal(a,kind){
 if(kind==='hunt')return has(a,'agrarian')||has(a,'militant')||has(a,'defensive')||trait(a,'Bold')||trait(a,'Gregarious')||trait(a,'Calm');
 if(kind==='symposium')return !!LOCAL_RECOGNITION[a.id]?.symposium||has(a,'arcane')||(a.holdings?.academy||0)>0||trait(a,'Diligent');
 return true;
}
function allowedDestination(w,id,kind,dest,defs,providers,api){
 const a=w.actors[id],b=w.actors[dest],e=tie(w,id,dest);
 if(id===dest||!a?.active||!b?.active)return false;
 if(!providers?.map?.[id]?.length||!providers?.map?.[dest]?.length)return false;
 if(!friendlyEnough(w,id,dest)||atWar(w,dest,api))return false;
 if(has(b,'isolationist')&&!e?.ally&&(e?.rel??50)<65)return false;
 if(kind==='sacred-visit'&&!has(b,'devout'))return false;
 if(kind==='foreign-tournament'&&!has(b,'militant')&&!has(b,'honourable'))return false;
 if(kind==='study-visit'&&!has(b,'arcane')&&!(b.holdings?.academy>0))return false;
 return true;
}
function distance(w,id,dest,providers,api){
 if(typeof api?.mapDistance==='function')return Math.round(api.mapDistance(w,id,dest,providers));
 return Math.round(Math.min(...providers.map[id].flatMap(p=>providers.map[dest].map(q=>Math.hypot(p.x-q.x,p.y-q.y)))));
}
function quote(w,id,kind,dest,mode,defs,providers,api,turn=w.turn){
 const a=w.actors[id],act=ACT[kind],q={ok:false,kind,cost:act?.cost||0,duration:0,risk:0,why:''};
 if(!a?.active||!a.ruler||!act){q.why='No active court or activity.';return q}
 const x=init(a);
 if(x.trip){q.why='The sovereign is already on an expedition; the council administers the realm.';return q}
 if(a.ruler.regency){q.why='The sovereign is still under regency.';return q}
 if(x.last[kind]!=null&&turn-x.last[kind]<act.cooldown){q.why='Available again in '+(act.cooldown-(turn-x.last[kind]))+' season(s).';return q}
 if(!act.travel){
  if(!eligibleLocal(a,kind)){q.why='Not yet suited to this court’s character or facilities.';return q}
  if(a.gold<q.cost){q.why='Not enough gold.';return q}
  q.ok=true;return q;
 }
 if(atWar(w,id,api)){q.why='A sovereign cannot depart during an active war.';return q}
 if(!allowedDestination(w,id,kind,dest,defs,providers,api)){q.why='Choose an accessible foreign court appropriate to the journey.';return q}
 const b=w.actors[dest],d=distance(w,id,dest,providers,api),guard=mode==='guarded';
 q.distance=d;
 q.duration=d<800?1:d<2000?2:d<4200?3:4;
 q.band=q.duration===1?'Nearby':q.duration===2?'Regional':q.duration===3?'Distant':'Far';
 q.cost=act.cost+Math.min(24,Math.round(d/300))+q.duration*2+(guard?6:0);
 const winter=(turn%4===0),e=tie(w,id,dest);
 q.risk=Math.max(.025,Math.min(.46,.04+d/18500+(winter?.05:0)+Math.max(0,(b.unrest||0)-35)/350+Math.max(0,50-(e?.rel??50))/350+(trait(a,'Bold')?.025:0)-(trait(a,'Cautious')?.03:0)-(guard?.11:0)));
 const law=Road?.passage(w,id,dest,true);if(law?.blocked){q.why='Imperial roads at one endpoint are deliberately barred.';return q}if(law){q.cost+=law.cost;q.duration+=law.delay;q.risk=Math.min(.55,q.risk+law.risk);}
 const supported=[id,dest].some(x=>['rahad-rohad','sehlen-fortress-of-the-dragon','tuvia-the-unified-chivalric-order-of-the-pegasus'].includes(x)&&(w.actors[x]?.roadLaw?.condition??60)>=45);q.roadEscort=supported&&!law?.closure&&!law?.march?.02:0;if(q.roadEscort)q.risk=Math.max(.025,q.risk-q.roadEscort);
 PM?.travelQuote(a,q,kind,law,winter);
 if(a.gold<q.cost){q.why='Not enough gold for the round trip.';return q}
 q.ok=true;return q;
}
function memory(p,turn,kind,text){if(!p)return;p.memories=p.memories||[];p.memories.push({turn,kind,text});if(p.memories.length>14)p.memories.shift();}
function addHistory(a,turn,kind,detail,outcome=''){const x=init(a);x.history.push({turn,kind,detail,outcome});if(x.history.length>12)x.history.shift();}
function record(api,w,turn,id,kind,dest,detail,important){if(api?.record)api.record(w,turn,id,kind,dest||null,detail,important);}
function adjust(w,a,e,turn,kind,api){
 if(e.gold)a.gold=Math.max(0,(a.gold||0)+e.gold);
 if(e.prestige)a.prestige=Math.max(0,(a.prestige||0)+e.prestige);
 const previous=a.legitimacy||0;
 a.legitimacy=clamp(previous+(e.legitimacy||0));
 a.unrest=clamp((a.unrest||0)+(e.unrest||0));
 if(a.id===w.home)init(a).localLegitimacy+=a.legitimacy-previous;
 if(e.loyalty)for(const p of a.council||[])p.loyalty=clamp((p.loyalty||0)+e.loyalty);
 // Experience is a common integration hook, rather than adding a second health/stress simulation.
 if(api?.onExperience)api.onExperience(a,kind,{stress:e.stress||0,health:e.health||0},turn);
}
function adjustRelations(w,a,b,defs,api,turn,delta,detail){
 if(!b?.active||a.id===b.id||!delta)return;
 const e=api?.relation?.(w,a.id,b.id,defs);
 if(!e)return;
 e.rel=clamp((e.rel??50)+delta);e.knowledge=true;
 if(e.rel>=55)e.rival=false;
 if(api?.remember)api.remember(w,turn,e,'activity',detail);else e.lastTurn=turn;
}
function outcome(w,a,kind,dest,defs,api,turn,r){
 const act=ACT[kind],b=dest?w.actors[dest]:null,n=titleOf(api,defs,a.id),p=a.ruler;
 const aptitude=(p.skills?.[act.skill]??4)+(Equip?.bonus(p,act.skill)||0);
 let chance=.60+(aptitude-4)*.035;
 if(kind==='festival'&&(trait(a,'Gregarious')||trait(a,'Generous')))chance+=.10;
 if((kind==='tournament'||kind==='hunt'||kind==='foreign-tournament')&&(trait(a,'Bold')||has(a,'militant')))chance+=.08;
 if((kind==='symposium'||kind==='study-visit')&&(trait(a,'Diligent')||has(a,'arcane')))chance+=.1;
 if(kind==='sacred-visit'&&(trait(a,'Zealous')||has(a,'devout')))chance+=.14;
 if((kind==='court-visit'||kind==='festival')&&trait(a,'Deceitful'))chance-=.06;
 if(a.unrest>45)chance-=.1;
 if(b)chance+=((tie(w,a.id,dest)?.rel??50)-50)/330;
 if(kind!=='tournament')chance+=(PM?.activityChance(a,kind)||0);const win=r()<Math.max(.28,Math.min(.92,chance));
 let effects,extra='',rel=0;
 if(kind==='festival'){
  effects=win?{prestige:3,legitimacy:3,unrest:-2,loyalty:3,stress:-8}:{prestige:1,legitimacy:1,unrest:1,stress:3};extra=win?'The court left the feast united.':'An argument spoiled the feast.';
  for(const e of Object.values(w.ties||{}))if(e.ally&&(e.a===a.id||e.b===a.id)){
   const other=w.actors[e.a===a.id?e.b:e.a];if(other?.active)adjustRelations(w,a,other,defs,api,turn,win?2:1,extra);
  }
 }else if(kind==='tournament'){
  effects=win?{prestige:7,legitimacy:1,loyalty:2,stress:-3}:{prestige:2,unrest:1,health:-3,stress:3};extra=win?'The tournament brought acclaim to the court.':'The contest ended in an embarrassing mishap.';
 }else if(kind==='hunt'){
  effects=win?{prestige:2,loyalty:2,stress:-10}:{stress:5,health:-7,unrest:1};extra=win?'The outing brought ruler and retainers closer.':'The outing was cut short after an accident.';
 }else if(kind==='symposium'){
  effects=win?{prestige:3,legitimacy:3,stress:-4}:{prestige:1,legitimacy:1,stress:2};extra=win?'The learned gathering produced a useful exchange of ideas.':'The scholars disagreed, but the court heard their arguments.';
 }else if(kind==='court-visit'){
  effects=win?{prestige:4,legitimacy:1,stress:-3}:{prestige:0,stress:3};rel=win?9:2;extra=win?'The host received the visiting ruler warmly.':'The reception was formal and cool.';
 }else if(kind==='sacred-visit'){
  effects=win?{prestige:5,legitimacy:4,unrest:-2,stress:-10}:{prestige:2,legitimacy:1,stress:1};rel=win?4:1;extra=win?'The journey brought a renewed sense of purpose.':'The rite was completed despite difficulties.';
 }else if(kind==='foreign-tournament'){
  effects=win?{prestige:9,legitimacy:1,stress:-4}:{prestige:-1,stress:4,health:-4};rel=win?5:1;extra=win?'The visitors earned public honours.':'The participants competed without distinction.';
 }else{
  effects=win?{prestige:4,legitimacy:3,stress:-4}:{prestige:1,legitimacy:1,stress:2};rel=win?5:1;extra=win?'The visitors held fruitful scholarly discussions.':'The consultations uncovered little that was new.';
 }
 const renown=win?(LOCAL_RECOGNITION[a.id]?.[kind]||0):0;if(renown){effects.prestige=(effects.prestige||0)+renown;extra+=' Local traditions brought '+renown+' additional prestige.';}
 if(kind==='tournament')extra+=Social.tournament(w,a,defs,api,turn,r,effects);else extra+=Social.social(w,a,kind,defs,api,turn,r,effects,win);
 const mounted=kind==='tournament'?null:PM?.activityEffects(w,a,kind,win,effects,rel,api,turn);if(mounted){rel=mounted.rel;extra+=mounted.note;}
 const detail=n+' — '+(b?ACT[kind].title+' to '+titleOf(api,defs,dest)+'. ':ACT[kind].title+'. ')+extra;
 if(effects.health<0)effects.health=Math.min(0,effects.health+(Equip?.bonus(p,'protection')||0));
 adjust(w,a,effects,turn,kind,api);
 if(b)adjustRelations(w,a,b,defs,api,turn,rel,detail);
 memory(p,turn,'activity',detail);if(b?.ruler)memory(b.ruler,turn,'visit',detail);
 addHistory(a,turn,kind,detail,win?'success':'mixed');
 record(api,w,turn,a.id,kind,dest,detail,!!b||a.id===w.home||(!win&&kind==='hunt'));
 const award=kind==='tournament'?null:Equip?.awardActivity(w,a,kind,dest,defs,api,turn,r,win);
 return {ok:true,detail:detail+(award?.ok?' '+award.detail:''),outcome:win?'success':'mixed',effects};
}
function start(w,id,kind,dest,mode,defs,providers,api,turn=w.turn,r=api?.rng?.(w)){
 const q=quote(w,id,kind,dest,mode,defs,providers,api,turn);
 if(!q.ok)return q;
 if(typeof r!=='function')throw Error('A deterministic world RNG is required for activities.');
 const a=w.actors[id],x=init(a),act=ACT[kind];
 a.gold-=q.cost;x.last[kind]=turn;
 if(!act.travel){return {...outcome(w,a,kind,null,defs,api,turn,r),cost:q.cost};}
 x.lastDest[kind]=dest;
 x.trip={kind,dest,mode:mode==='guarded'?'guarded':'ordinary',rulerId:a.ruler.id,started:turn,duration:q.duration,due:turn+q.duration-1,stage:'outbound',risk:q.risk,spent:q.cost,mountId:q.mountId||null};
 const detail=titleOf(api,defs,id)+' set out for '+titleOf(api,defs,dest)+' ('+ACT[kind].title.toLowerCase()+', '+q.duration+' season(s) each way).';
 addHistory(a,turn,kind,detail,'departed');memory(a.ruler,turn,'travel',detail);record(api,w,turn,id,'travel departure',dest,detail,true);
 return {ok:true,detail,cost:q.cost,trip:x.trip};
}
function notify(w,a,dest,detail,turn){
 if(w.home===a.id){w.notifications=w.notifications||[];w.notifications.push({turn,actor:dest,kind:'activity',detail});}
 else if(w.home===dest){
  // The host hears about visits but travel is never a flood of minor proposals.
  w.notifications=w.notifications||[];if(w.notifications.filter(n=>n.kind==='activity'&&n.actor!==w.home).length<2)w.notifications.push({turn,actor:a.id,kind:'activity',detail});
 }
}
function cancel(w,a,t,defs,api,turn,why){
 const d=titleOf(api,defs,a.id)+' ended the journey to '+titleOf(api,defs,t.dest)+': '+why+'.';
 addHistory(a,turn,t.kind,d,'cancelled');record(api,w,turn,a.id,'travel interruption',t.dest,d,true);notify(w,a,t.dest,d,turn);
 delete init(a).trip;
}
function tickWorld(w,defs,providers,api,turn=w.turn,r=api?.rng?.(w)){
 if(typeof r!=='function')throw Error('A deterministic world RNG is required for travel.');
 const completed=[];
 for(const a of Object.values(w.actors||{})){
  const x=a.activities,t=x?.trip;if(!t)continue;
  if(!a.active||!a.ruler||a.ruler.id!==t.rulerId){cancel(w,a,t,defs,api,turn,'rulership changed');continue;}
  if(t.stage==='outbound'&&(!w.actors[t.dest]?.active||atWar(w,a.id,api)||!friendlyEnough(w,a.id,t.dest)||atWar(w,t.dest,api)||Road?.passage(w,a.id,t.dest,true).blocked)){
   // An interrupted tour heads home; it doesn't teleport or grant the destination prize.
   t.stage='return';t.due=turn+t.duration-1;t.interrupted=true;
   const detail=titleOf(api,defs,a.id)+' turned back from '+titleOf(api,defs,t.dest)+' after circumstances made the visit unsafe.';
   addHistory(a,turn,t.kind,detail,'interrupted');record(api,w,turn,a.id,'travel interruption',t.dest,detail,true);notify(w,a,t.dest,detail,turn);
  }
  if(turn<t.due)continue;
  let delay=false;
  // At most one bounded disruption per leg. Escorted journeys are safer but still not guaranteed.
  if(!t.delayed&&r()<t.risk){
   t.delayed=true;t.due=turn+1;delay=true;
   const loss=Math.min(a.gold,3+Math.floor(t.duration/2));
   const harm={gold:-loss,stress:5,health:-3};PM?.travelTrouble(w,a,t,harm,api,turn);adjust(w,a,harm,turn,t.kind,api);
   const detail=titleOf(api,defs,a.id)+' met trouble on the journey; '+loss+' extra gold and one season were lost.';
   addHistory(a,turn,t.kind,detail,'delayed');record(api,w,turn,a.id,'travel difficulty',t.dest,detail,true);notify(w,a,t.dest,detail,turn);
  }
  if(delay)continue;
  PM?.travelLeg(w,a,t,api,turn);
  if(t.stage==='outbound'){
   const result=outcome(w,a,t.kind,t.dest,defs,api,turn,r);
   notify(w,a,t.dest,result.detail,turn);completed.push({id:a.id,stage:'arrived',result});
   t.stage='return';t.due=turn+t.duration;t.delayed=false;t.risk=Math.max(.025,t.risk*.75);
  }else{
   const detail=titleOf(api,defs,a.id)+' returned from '+titleOf(api,defs,t.dest)+'.';
   addHistory(a,turn,t.kind,detail,'returned');memory(a.ruler,turn,'travel',detail);record(api,w,turn,a.id,'travel return',t.dest,detail,a.id===w.home);notify(w,a,t.dest,detail,turn);
   delete x.trip;completed.push({id:a.id,stage:'returned'});
  }
 }
 return completed;
}
/* AI: same quotes and outcomes as the player. The threshold reserves funds
   for realm obligations; the player may spend more aggressively if desired. */
function amendScores(w,a,scores,defs,providers,api,turn=w.turn){
 const x=init(a);
 for(const k of LOCAL){
  const q=quote(w,a.id,k,null,'ordinary',defs,providers,api,turn);
  if(!q.ok){scores[k]=0;continue}
  const bonus=k==='hunt'?((trait(a,'Bold')||trait(a,'Calm')) ? .6 : .27):k==='symposium'?((has(a,'arcane')||trait(a,'Diligent')) ? .75 : .3):0;
  scores[k]=(scores[k]||0)+bonus;
  if(a.gold-q.cost<14)scores[k]*=.18;
 }
 if(x.trip||atWar(w,a.id,api)||a.gold<32||a.unrest>45){
  for(const k of TRAVEL)scores[k]=0;return scores;
 }
 const near=(a.nearby||[]).some(id=>providers?.map?.[id]?.length&&w.actors[id]?.active);
 if(!near||!providers?.map?.[a.id]?.length)return scores;
 scores['court-visit']=((trait(a,'Gregarious')||has(a,'mercantile')) ? .8 : .24)*(has(a,'isolationist') ? .15 : 1);
 scores['sacred-visit']=(has(a,'devout')||trait(a,'Zealous')) ? .65 : .04;
 scores['foreign-tournament']=(has(a,'militant')||trait(a,'Bold')) ? .44 : .12;
 scores['study-visit']=(has(a,'arcane')||trait(a,'Diligent')) ? .55 : .1;
 for(const k of TRAVEL)if(x.last[k]!=null&&turn-x.last[k]<ACT[k].cooldown)scores[k]=0;
 if(a.gold<50)for(const k of TRAVEL)scores[k]*=.45;
 return scores;
}
function planAI(w,a,kind,defs,providers,api,turn,r,home,noticesLeft=2){
 if(!ACT[kind])return null;
 if(!ACT[kind].travel){const q=quote(w,a.id,kind,null,'ordinary',defs,providers,api,turn);return q.ok?{kind,dest:null,mode:'ordinary'}:null;}
 const src=defs[a.id]||{},x=init(a),ids=[...new Set([...(a.nearby||[]),...(src.friendly||[])])];
 const choices=[];
 for(const dest of ids){
  if(dest===home&&noticesLeft<=0)continue;
  const mode=a.gold>=65&&(trait(a,'Cautious')||a.unrest>25)?'guarded':'ordinary';
  const q=quote(w,a.id,kind,dest,mode,defs,providers,api,turn);
  if(!q.ok||a.gold-q.cost<16)continue;
  const rel=tie(w,a.id,dest)?.rel??50;
  const weight=Math.max(.1,(1+Math.max(0,rel-45)/16)/(q.duration**1.4)*(x.lastDest[kind]===dest ? .32 : 1));
  choices.push({dest,mode,weight});
 }
 if(!choices.length)return null;
 let n=r()*choices.reduce((s,c)=>s+c.weight,0);
 for(const c of choices){n-=c.weight;if(n<=0)return {kind,dest:c.dest,mode:c.mode}}
 const c=choices[choices.length-1];return {kind,dest:c.dest,mode:c.mode};
}
function applyPlayerEffects(a,s){
 if(!a||!s)return;
 const x=init(a),d=x.localLegitimacy||0;
 s.gold=a.gold;s.prestige=a.prestige;s.knights=a.knights;
 if(d){for(const o of s.orders||[])o.favour=clamp((o.favour||0)+d);x.localLegitimacy=0;}
}
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function activityHtml(w,id,defs,providers,api,selected={},canAct=true,turn=w.turn){
 const a=w.actors[id];if(!a?.active)return '';
 const x=init(a),e=escape,kind=TRAVEL.includes(selected.kind)?selected.kind:'court-visit',mode=selected.mode==='guarded'?'guarded':'ordinary';
 const targets=Object.keys(w.actors).filter(t=>allowedDestination(w,id,kind,t,defs,providers,api)).sort((p,q)=>titleOf(api,defs,p).localeCompare(titleOf(api,defs,q)));
 const nearest=(a.nearby||[]).find(t=>targets.includes(t));
 const dest=targets.includes(selected.dest)?selected.dest:nearest||targets[0]||'';
 const q=quote(w,id,kind,dest,mode,defs,providers,api,turn);
 const local=LOCAL.map(k=>{
  const t=ACT[k],v=quote(w,id,k,null,'ordinary',defs,providers,api,turn);
  return '<div class="row"><span><b>'+e(t.title)+'</b><br><small>'+e(t.desc+(v.ok?'':' '+v.why))+'</small></span><button class="small" data-ax-activity="'+k+'"'+(!canAct||!v.ok?' disabled':'')+'>'+v.cost+' gold</button></div>';
 }).join('');
 let trip='';
 if(x.trip){const t=x.trip;trip='<p><b>'+e(a.ruler.name)+'</b> '+(t.stage==='outbound'?'is travelling to ':'is returning from ')+e(titleOf(api,defs,t.dest))+'. '+(t.interrupted?'The visit was interrupted. ':'')+'Expected next stage: end of season '+t.due+'. Your council can administer the realm meanwhile.</p>';}
 else trip='<label>Journey <select id="ax-activity-kind">'+TRAVEL.map(k=>'<option value="'+k+'"'+(k===kind?' selected':'')+'>'+e(ACT[k].title)+'</option>').join('')+'</select></label>'+
 '<label>Destination <select id="ax-activity-destination">'+targets.map(t=>'<option value="'+e(t)+'"'+(t===dest?' selected':'')+'>'+e(titleOf(api,defs,t))+'</option>').join('')+'</select></label>'+
 '<label>Retinue <select id="ax-activity-mode"><option value="ordinary"'+(mode==='ordinary'?' selected':'')+'>Ordinary</option><option value="guarded"'+(mode==='guarded'?' selected':'')+'>Guarded (+6 gold, safer)</option></select></label>'+
 '<p>'+e(ACT[kind].desc)+' '+(q.duration?e(q.band+' · '+q.duration+' season(s) per leg · about '+Math.round(q.risk*100)+'% disruption risk per leg.'+(q.roadEscort?' Local road or relay support reduces journey risk.':'')+' Round trip: '+q.cost+' gold.'):'')+'</p>'+
 (q.mountNote?'<p class="note">'+e(q.mountNote)+'</p>':'')+'<button data-ax-activity-travel="1"'+(!canAct||!q.ok?' disabled':'')+'>Depart</button>'+(!q.ok?'<p class="note">'+e(q.why)+'</p>':'')+'<p class="note">Choose a journey, destination and retinue, then review the travel time, risk and cost before Depart. Guarded travel costs more but reduces risk. Wars or deteriorating relations can interrupt a tour.</p>';
 const history=x.history.slice(-5).reverse().map(h=>'<p class="note">Season '+h.turn+' · '+e(h.detail)+'</p>').join('');
 return '<section class="card"><h2>Activities and journeys</h2><p class="note">Choose a local undertaking or a journey. Each uses one seasonal action and the quoted gold. Local activities resolve here; travel occupies the ruler for the quoted seasons while the council administers the realm.</p>'+local+Social.html(a,e)+'<h3>Travel abroad</h3>'+trip+(history?'<h3>Recent activities</h3>'+history:'')+'</section>';
}
return {ACT,KINDS,LOCAL,TRAVEL,init,quote,start,outcome,tickWorld,amendScores,planAI,applyPlayerEffects,activityHtml,setParticipation:Social.set};
});
