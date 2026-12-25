/* Banners of Axran: learning, temper, pressure and recovery.
   Rules for simulated characters; no changes to the setting's established lore. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.AxranCharacter=api;
})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const SKILLS=['diplomacy','martial','stewardship','intrigue'];
const LABELS={diplomacy:'Courtcraft',martial:'Command',stewardship:'Stewardship',intrigue:'Intrigue'};
const CAP=12;
const clamp=(n,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(Number.isFinite(n)?n:min)));
const has=(p,t)=>(p?.traits||[]).includes(t);
const roleMap={
 'council speaker':'diplomacy','council adviser':'diplomacy',treasurer:'stewardship',envoy:'diplomacy',
 steward:'stewardship',roads:'stewardship',marshal:'martial',raven:'intrigue'
};
const normalize={
 holdCouncil:'council',sellHorses:'trade',feast:'festival',holdWedding:'wedding',
 cancelBetrothal:'breakAlliance',proposeAlliance:'alliance',offerBetrothal:'betrothal',
 startScheme:'scheme',maintainRoads:'invest',patrolRoads:'drill',hostRoadKnights:'festival',
 inviteNothings:'invest',settleTollDispute:'envoy',patronOrder:'council',backCandidate:'scheme',
 promoteCandidate:'scheme',appointPosition:'council',dismissPosition:'council',recruitCourtier:'council',
 takeWard:'council',knightChild:'drill',holdingsChild:'invest',standForCouncil:'scheme',marryChild:'wedding',
 'holding development':'invest','war declaration':'war','claim':'scheme','conquest':'war','vassalize':'war',
 'tribute':'war','independence':'war','march':'campaign','peace':'envoy','concede':'envoy'
};
const actions={
 council:['diplomacy',2],trade:['stewardship',2],drill:['martial',3],festival:['diplomacy',-5],
 tournament:['martial',-2],invest:['stewardship',3],envoy:['diplomacy',3],pressure:['martial',6],
 alliance:['diplomacy',3],betrothal:['diplomacy',3],wedding:['diplomacy',-3],breakAlliance:['intrigue',5],
 war:['martial',7],campaign:['martial',9],scheme:['intrigue',5],govern:['stewardship',2],
 pilgrimage:['diplomacy',-4],study:['intrigue',2],hunt:['martial',-4],travel:['diplomacy',2],recover:[null,0]
};
function actionName(x){return normalize[x]||x}
function skillFor(kind){return (actions[actionName(kind)]||actions.govern)[0]}
function affinity(p,k){
 let n=0;
 const affinities={diplomacy:['Gregarious','Just','Honest','Generous'],martial:['Bold','Wrathful','Proud'],
 stewardship:['Diligent','Cautious','Generous','Calm'],intrigue:['Deceitful','Ambitious','Cautious','Stubborn']};
 for(const trait of affinities[k]||[])if(has(p,trait))n+=1;
 return n;
}
function preferred(p){
 const mapped=roleMap[String(p?.role||'').toLowerCase()];if(mapped)return mapped;
 return SKILLS.slice().sort((a,b)=>((p?.skills?.[b]??4)+2*affinity(p,b))-((p?.skills?.[a]??4)+2*affinity(p,a)))[0];
}
function ensure(p){
 if(!p)return null;
 p.skills=p.skills||{};
 for(const k of SKILLS)if(!Number.isFinite(p.skills[k]))p.skills[k]=4;
 if(!p.character||typeof p.character!=='object'){
   p.character={v:1,focus:preferred(p),health:100,stress:0,xp:{},learned:{},seasonActions:0,lastSeason:null,conditions:[]};
 }
 const q=p.character;q.v=1;
 q.health=clamp(Number.isFinite(q.health)?q.health:100);
 q.stress=clamp(Number.isFinite(q.stress)?q.stress:0);
 if(!SKILLS.includes(q.focus))q.focus=preferred(p);
 q.xp=q.xp||{};q.learned=q.learned||{};q.seasonActions=clamp(q.seasonActions,0,30);
 q.conditions=Array.isArray(q.conditions)?q.conditions.slice(-4):[];
 for(const k of SKILLS){q.xp[k]=clamp(q.xp[k],0,100);q.learned[k]=clamp(q.learned[k],0,100)}
 return q;
}
function threshold(p,k){return 14+3*clamp(p.skills[k],0,CAP)}
function gain(p,k,n){
 const q=ensure(p);if(!q||!SKILLS.includes(k)||p.skills[k]>=CAP||n<=0)return null;
 q.xp[k]+=n;
 if(q.xp[k]>=threshold(p,k)){q.xp[k]-=threshold(p,k);p.skills[k]++;q.learned[k]++;return {skill:k,level:p.skills[k],text:p.name+' developed '+k+' skill ('+p.skills[k]+').'};}
 return null;
}
function logMemory(p,turn,kind,text){
 p.memories=p.memories||[];
 p.memories.push({turn,kind,text});
 if(p.memories.length>12)p.memories.splice(0,p.memories.length-12);
}
function stressFor(p,kind){
 kind=actionName(kind);
 let stress=(actions[kind]||actions.govern)[1];
 if(['war','campaign','pressure','drill'].includes(kind)){
  if(has(p,'Cautious')&&kind!=='drill')stress+=3;
  if(has(p,'Bold')||has(p,'Wrathful'))stress-=2;
 }
 if(['scheme','breakAlliance'].includes(kind)){
  if(has(p,'Honest')||has(p,'Just'))stress+=3;
  if(has(p,'Deceitful'))stress-=2;
 }
 if(['council','festival','wedding','envoy','alliance'].includes(kind)&&has(p,'Gregarious'))stress-=2;
 if(has(p,'Calm')&&stress>0)stress-=1;
 if(has(p,'Diligent')&&kind==='invest')stress-=1;
 return stress;
}
function recover(p,turn){
 const q=ensure(p);if(!q)return null;
 const before=q.stress;q.stress=clamp(q.stress-18);q.health=clamp(q.health+8);q.seasonActions++;
 if(before>=55&&q.stress<55)logMemory(p,turn,'recovery',p.name+' found relief by setting the demands of rule aside.');
 return {stress:q.stress,health:q.health};
}
function action(p,kind,turn){
 if(!p||p.alive===false||p.deceased)return null;
 kind=actionName(kind);if(kind==='recover')return recover(p,turn);
 const q=ensure(p),k=skillFor(kind);q.seasonActions++;
 q.stress=clamp(q.stress+stressFor(p,kind));
 const n=k?1+(q.focus===k?1:0)+(has(p,'Diligent')&&q.focus===k?1:0):0;
 const rank=gain(p,k,n);
 if(rank)logMemory(p,turn,'skill development',rank.text);
 // Campaign pressure can wear down injured commanders, but ageless does not
 // imply invulnerable and recovery is always possible.
 if(kind==='campaign'&&q.stress>=70)q.health=clamp(q.health-2);
 return rank;
}
function setFocus(p,k,turn){
 const q=ensure(p);if(!q||!SKILLS.includes(k))return {ok:false,why:'Unknown lifestyle.'};
 if(q.focus===k)return {ok:false,why:'Already pursuing this lifestyle.'};
 if(q.focusTurn!=null&&turn-q.focusTurn<4)return {ok:false,why:'A lifestyle may change once a year.'};
 q.focus=k;q.focusTurn=turn;
 return {ok:true,detail:p.name+' now pursues '+LABELS[k]+' as a lifestyle.'};
}
function focusReady(p,k,turn){const q=ensure(p);return q&&SKILLS.includes(k)&&q.focus!==k&&(q.focusTurn==null||turn-q.focusTurn>=4)}
function penalty(p){
 const q=ensure(p);if(!q)return 0;
 return (q.stress>=90?2:q.stress>=65?1:0)+(q.health<=25?2:q.health<=50?1:0);
}
function effective(p,k,base){const q=ensure(p);return q?Math.max(1,(Number.isFinite(base)?base:p.skills[k]??4)-penalty(p)+Math.max(0,Math.min(2,Number(p.equipmentEffects?.[k])||0))):4}
function mortality(p){
 const q=ensure(p);
 if(!q||p.ageless||p.limit===null&&p.ageLimit===null)return 0;
 return q.health<=10?.035:q.health<=25?.012:q.health<=50?.003:0;
}
function condition(p){const q=ensure(p);return q.health<=25?'Gravely unwell':q.health<=50?'Unwell':q.health<=75?'Weary':'Robust'}
function season(p,turn,context={}){
 if(!p||p.deceased||p.alive===false)return null;
 const q=ensure(p);if(q.lastSeason===turn)return {duplicate:true};
 q.lastSeason=turn;
 const before=q.stress,health0=q.health;
 const free=Math.max(0,Math.min(3,context.unused??(3-q.seasonActions)));
 const strain=(context.unrest>=50?3:0)+(context.arrears>=15||context.gold<=7?3:0)+(context.war?2:0);
 q.stress=clamp(q.stress-5-free*7+strain);
 // A severe sustained stress load diminishes health and skill, requiring time away.
 if(q.stress>=90)q.health=clamp(q.health-Math.max(2,7-(Number(p.equipmentEffects?.protection)||0)));
 else if(q.stress>=65)q.health=clamp(q.health-Math.max(1,3-(Number(p.equipmentEffects?.protection)||0)));
 else q.health=clamp(q.health+(q.stress<=30?3:1)+free);
 if(before<65&&q.stress>=65)logMemory(p,turn,'strain',p.name+' became strained by their responsibilities.');
 if(health0>50&&q.health<=50)logMemory(p,turn,'illness',p.name+' became unwell under sustained pressure.');
 if(health0<=50&&q.health>50)logMemory(p,turn,'recovery',p.name+' recovered much of their health.');
 q.seasonActions=0;
 return {stress:q.stress,health:q.health,penalty:penalty(p),condition:condition(p)};
}
function courtAction(a,kind,turn){
 if(!a?.ruler)return null;const rank=action(a.ruler,kind,turn),k=skillFor(kind);
 const members=(a.council||[]).filter(p=>p?.alive!==false&&roleMap[String(p.role||'').toLowerCase()]===k);
 // Only the responsible office gains practical experience, not every courtier.
 if(members.length){const p=members[(turn+(a.ruler.character.seasonActions||0))%members.length];action(p,kind,turn);}
 return rank;
}
function courtSeason(a,turn,context={}){
 if(!a?.ruler)return {};
 const ret=season(a.ruler,turn,{unrest:a.unrest,arrears:a.arrears,gold:a.gold,...context});
 for(const p of a.council||[])season(p,turn,{unused:Math.max(0,2-(ensure(p).seasonActions||0)),unrest:a.unrest,gold:a.gold});
 if(ret?.duplicate)return ret;
 if(ret?.penalty>=2&&turn%2===0){
  a.legitimacy=clamp(a.legitimacy-1);a.unrest=clamp(a.unrest+1);
  return {...ret,politicalPressure:true};
 }
 return ret||{};
}
function weight(a,weights){
 const p=a?.ruler,q=ensure(p);if(!q)return weights;
 for(const k of Object.keys(weights))if(weights[k]>0){
  const sk=skillFor(k);if(sk===q.focus)weights[k]*=1.30;
  if(sk)weights[k]*=1+Math.max(-.15,Math.min(.24,(effective(p,sk)-5)*.035));
  if(q.stress>=65&&stressFor(p,k)>4)weights[k]*=.55;
  if(q.health<=50&&['war','pressure','drill','campaign'].includes(k))weights[k]*=.55;
 }
 if(a.gold>=4&&q.seasonActions<3)weights.recover=q.health<45||q.stress>=85?12:q.health<65||q.stress>=65?5:q.stress>=44?1.2:0;
 return weights;
}
function syncPlayer(worldPerson,localPerson){
 if(!worldPerson||!localPerson)return;
 // The playable ruler is authoritative. The world mirror references the same
 // skills and progression during play; loading will rebind the JSON copies.
 if(!localPerson.skills)localPerson.skills={...(worldPerson.skills||{})};
 ensure(localPerson);worldPerson.skills=localPerson.skills;worldPerson.character=localPerson.character;
}
return {SKILLS,LABELS,CAP,ensure,preferred,skillFor,stressFor,gain,action,recover,threshold,setFocus,focusReady,penalty,effective,mortality,condition,season,courtAction,courtSeason,weight,syncPlayer};
});
