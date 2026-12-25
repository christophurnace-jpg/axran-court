/* Scope restriction: outside territories remain static historical names only.
   Saved state is preserved in a detached record, never ticked as a court. */
(function(root,factory){const x=factory(root);if(typeof module==='object'&&module.exports)module.exports=x;else root.AxranScope=x})(globalThis,function(root){
'use strict';
const ids=['ashtarai-tribal-lands','dominion-of-elcaria','krajlask-the-ends-of-the-mithral-horde','the-empire-of-oplaria-the-sultan-of-sultans','the-queendom-of-tarn-wielders-of-the-banshee-crown','the-grand-trade-states-of-reshutar','the-lands-of-the-zoris-tribes'];
const ext=new Set(ids),outside=x=>typeof x==='string'&&ext.has(x),blocked=s=>!!s&&(outside(s.home)||outside(s.world?.home));
let protectedAuto=null,guarded=false;
function protect(s,key){if(!blocked(s))return false;protectedAuto=s;
 if(!guarded&&typeof root.axWriteSaved==='function'){const write=root.axWriteSaved;root.axWriteSaved=(k,raw)=>protectedAuto&&k===key?false:write(k,raw);guarded=true;}
 return true;}
function release(){protectedAuto=null;}
function backup(obj){return JSON.parse(JSON.stringify(obj));}
const direct=(x,fields)=>!!x&&fields.some(k=>outside(x[k]));
const table=(obj,k,archive,pred)=>{if(!obj?.[k]||typeof obj[k]!=='object'||Array.isArray(obj[k]))return;for(const [id,x] of Object.entries(obj[k]))if(pred(x,id)){(archive[k]||={})[id]=x;delete obj[k][id];}};
const list=(obj,k,archive,pred)=>{if(!Array.isArray(obj?.[k]))return;const removed=obj[k].filter(pred);if(removed.length){(archive[k]||=[]).push(...removed);obj[k]=obj[k].filter(x=>!pred(x));}};
function detachWorld(w){
 if(!w||outside(w.home)||w.externalScopeVersion===1)return w;
 const arc=w.externalArchive||{},members=arc.members||{};
 // Collect former external people before deleting their actors, so active
 // hostages, spouses and branches in Axran retain their historical identity.
 table(w,'actors',arc,(_,id)=>outside(id));
 table(w,'ties',arc,(x,id)=>direct(x,['a','b'])||id.split('|').some(outside));
 table(w,'claims',arc,(_,id)=>id.split('>').some(outside));
 list(w,'wars',arc,x=>direct(x,['attacker','defender']));
 for(const war of w.wars||[]){for(const field of ['coalition','allies'])if(Array.isArray(war[field]))war[field]=war[field].filter(x=>!outside(x));if(war.pendingPeace?.terms&&direct(war.pendingPeace.terms,['territory','release'])){(arc.pendingPeace||=[]).push({war:war.id,terms:war.pendingPeace.terms});delete war.pendingPeace.terms;}}
 list(w,'peaceTributes',arc,x=>direct(x,['payer','recipient']));
 list(w,'peaceHostages',arc,x=>direct(x,['from','heldBy']));
 list(w,'notifications',arc,x=>direct(x,['actor','target','realm']));
 list(w,'deferredLore',arc,x=>direct(x,['realm']));
 if(w.trade){const t=arc.trade||={};table(w.trade,'markets',t,(_,id)=>outside(id));list(w.trade,'routes',t,x=>direct(x,['seller','buyer']));}
 if(w.mysteries){const m=arc.mysteries||={};table(w.mysteries,'cases',m,x=>direct(x,['site','sponsor']));table(w.mysteries,'relics',m,x=>outside(x.holder));list(w.mysteries,'canon',m,x=>outside(x.site));}
 if(w.societies){const a=arc.societies||={};table(w.societies,'members',a,x=>outside(x.realm)||x.society==='coin');table(w.societies,'evidence',a,(_,id)=>outside(id));}
 for(const a of Object.values(w.actors||{})){
  const b={};if(outside(a.overlord)){b.overlord=a.overlord;a.overlord=null;}
  if(outside(a.controller)||outside(a.annexedBy)){b.controller=a.controller;b.annexedBy=a.annexedBy;b.active=a.active;b.fallenTurn=a.fallenTurn;a.controller=a.id;a.annexedBy=null;delete a.fallenTurn;a.active=!!a.ruler&&!a.landOnly;}
  if(Array.isArray(a.nearby)){b.nearby=a.nearby.filter(outside);a.nearby=a.nearby.filter(x=>!outside(x));if(!b.nearby.length)delete b.nearby;}
  if(a.mercenaryOut&&outside(a.mercenaryOut.target)){b.mercenaryOut=a.mercenaryOut;delete a.mercenaryOut;}
  list(a,'mercenaryIn',b,x=>direct(x,['from','target','source','realm']));
  if(a.intrigue){const i=b.intrigue||={};if(outside(a.intrigue.scheme?.target)){i.scheme=a.intrigue.scheme;a.intrigue.scheme=null;}list(a.intrigue,'leverage',i,x=>outside(x.target));if(!Object.keys(i).length)delete b.intrigue;}
  if(a.activities?.trip&&direct(a.activities.trip,['to','target','realm','destination'])){b.trip=a.activities.trip;a.activities.trip=null;}
  if(a.dynasty?.ambition&&direct(a.dynasty.ambition,['target','realm','targetRealm'])){b.ambition=a.dynasty.ambition;a.dynasty.ambition=null;}
  for(const p of [a.ruler,a.house?.spouse,...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[]),...(a.council||[])].filter(Boolean)){
   if(outside(p.peaceHostage?.heldBy)){(b.releasedHostages||=[]).push({person:p.id,clause:p.peaceHostage});delete p.peaceHostage;}
   if(p.dynasty?.claims){const claims={};for(const id of ids)if(p.dynasty.claims[id]){claims[id]=p.dynasty.claims[id];delete p.dynasty.claims[id];}if(Object.keys(claims).length)(b.historicalClaims||={})[p.id]=claims;}
  }
  if(Object.keys(b).length)members[a.id]=b;
 }
 if(Object.keys(members).length)arc.members=members;
 // Completed chronicle records, actual people with outside origins, past
 // marriages and named artifacts held inside Axran remain historical facts.
 w.externalArchive=arc;w.externalScopeVersion=1;return w;
}
function migrate(s){
 if(!s||blocked(s)||s.externalScopeVersion===1)return s;
 detachWorld(s.world);const a=s.externalArchive||{};
 table(s,'realms',a,(_,id)=>outside(id));
 list(s,'offers',a,x=>outside(x.realm));
 list(s,'disputes',a,x=>outside(x.realm));
 list(s,'schemes',a,x=>outside(x.target));
 if(outside(s.house?.betrothal?.realm)){a.betrothal=s.house.betrothal;s.house.betrothal=null;}
 if(s.event&&(direct(s.event,['realm','target','actor'])||direct(s.event.axMoment,['realm','target','actor'])||['Envoys of the Banshee Crown','A caravan from Oplaria','The Golden Men','Riders of the Mithral Horde'].includes(s.event.title))){a.event=backup(s.event);s.event=null;}
 // A completed marriage or family member born beyond the map is not erased.
 if(s.company){
  const co=s.company,retreat=co.base&&!outside(co.base)?co.base:'kulvarian-bastion';
  if(outside(co.location)){a.companyLocation=co.location;co.location=retreat;}
  for(const p of Object.values(co.parties||{}))if(outside(p.location)){(a.companyPartyLocations||={})[p.id]=p.location;p.location=retreat;}
  for(const x of co.contracts||[])if(outside(x.location)&&!x.done&&!x.failed){(a.companyContracts||=[]).push(backup(x));x.failed=true;x.scopeEnded=true;}
  if(outside(co.selected))co.selected=null;
 }
 s.externalArchive=a;s.externalScopeVersion=1;
 return s;
}
return {ids,outside,blocked,protect,release,get protectedAuto(){return protectedAuto},detachWorld,migrate};
});
