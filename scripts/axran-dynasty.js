/* Banners of Axran: lineage, dynastic projects and actual claims.
   All unsourced family relations are alternate-history simulation, not campaign canon.
   Pure UMD module; the world engine owns currency, calendars, war and event records. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranDynasty=api;
})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const G=typeof module==='object'&&module.exports?require('./axran-government.js'):globalThis.AxranGovernment;
const cap=(n,lo=0,hi=100)=>Math.max(lo,Math.min(hi,Math.round(n)));
const label=(defs,id)=>defs?.[id]?.name||id;
const relationKey=(a,b)=>[a,b].sort().join('|');
const alive=p=>!!p&&p.alive!==false&&!p.deceased;
const roleList=a=>[a.ruler,a.house?.spouse,...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[]),...(a.council||[])].filter(p=>p&&p.id&&!p.foreign);
const closeKin=a=>[...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[])].filter(alive);
const ownedKin=a=>closeKin(a).filter(p=>p.id&&!p.foreign&&!p.peaceHostage);
const getAge=p=>Math.max(0,Number(p?.age)||0);
const adult=(p,ageProfile)=>alive(p)&&getAge(p)>=Math.max(18,ageProfile?.(p.ancestry)?.adult||18);
const cmp=(a,b)=>getAge(b)-getAge(a)||String(a.id).localeCompare(String(b.id));
const trim=(xs,n)=>{if(xs.length>n)xs.splice(0,xs.length-n);return xs;};
function law(c){
 if(G)return G.mode(c);
 const title=String(c?.succession?.label||'Heir');
 if(/lottery/i.test(title))return 'lottery';
 if(/not yet appointed|appointed|designated/i.test(title))return 'appointed';
 if(/elect|contest|chosen|trial|meritocratic|regency/i.test(title))return 'elective';
 return 'hereditary';
}
function claimable(c){return law(c)==='hereditary'}
function identity(p,realm,parent=null){
 if(!p?.id)return null;
 if(!p.dynasty?.lineage){const d=parent?.dynasty;p.dynasty={lineage:d?.lineage||('lineage:'+realm+':'+p.id),founder:d?.founder||p.birthName||p.name,founderRealm:d?.founderRealm||realm,generation:d?d.generation+1:1,parents:[],claims:{}};}
 p.dynasty.parents=Array.isArray(p.dynasty.parents)?p.dynasty.parents:[];
 p.dynasty.claims=p.dynasty.claims||{};return p.dynasty;
}
function registerClaim(p,target,kind,origin,distance=1,turn=0){
 if(!p?.dynasty||!target||distance>3)return;
 const claims=p.dynasty.claims,old=claims[target];
 const quality=c=>c?((c.kind==='blood'?10:0)+4-c.distance):0;
 const next={kind,origin:origin||p.id,distance,turn};
 if(!old||quality(next)>quality(old))claims[target]=next;
 // Retain closest claims, not unbounded genealogies of distant kin.
 const entries=Object.entries(claims).sort((a,b)=>quality(b[1])-quality(a[1])||String(a[0]).localeCompare(String(b[0])));
 for(const [id] of entries.slice(12))delete claims[id];
}
function findPerson(w,id){
 if(!id)return null;
 for(const a of Object.values(w.actors||{})){const p=roleList(a).find(x=>x.id===id);if(p)return {actor:a,person:p};}
 return null;
}
function proxy(p){
 if(!p)return null;
 return {refId:p.id,name:p.name,ancestry:p.ancestry,age:p.age,limit:p.limit,role:'Consort',traits:p.traits,skills:p.skills,foreign:true,partner:p.partner||null,alive:p.alive!==false};
}
function spouseFor(w,a){
 const sp=a.house?.spouse;
 if(!sp)return null;
 if(!sp.foreign)return sp;
 return findPerson(w,sp.refId||sp.id)?.person||null;
}
function addParents(p,parents){
 if(!p?.dynasty)return;
 for(const x of parents)if(x?.id&&!p.dynasty.parents.includes(x.id)&&x.id!==p.id&&p.dynasty.parents.length<2)p.dynasty.parents.push(x.id);
}
function recordChildren(w,a,defs){
 const p=a.ruler,sp=spouseFor(w,a);
 if(!p)return;
 identity(p,a.id);
 if(sp){identity(sp,sp.realm||a.id);if(!p.partner)p.partner=sp.id;if(!sp.partner)sp.partner=p.id;}
 for(const child of a.house?.children||[]){
  if(!child.id||child.id===p.id)continue;identity(child,a.id,p);
  // A surviving child of the previous sovereign is a sibling/kin, not a newborn of the new sovereign.
  if(child.dynasty.parents.length&&!child.dynasty.parents.includes(p.id))continue;
  addParents(child,[p,sp]);
  if(claimable(defs[a.id]))registerClaim(child,a.id,'blood',p.id,1,w.turn);
  for(const ancestor of [p,sp].filter(Boolean)){
   const realm=ancestor.realm;
   // Children of a royal foreign consort inherit actual blood ties to that family.
   for(const [target,c] of Object.entries(ancestor.dynasty?.claims||{}))if(c.kind==='blood'&&claimable(defs[target]))registerClaim(child,target,'blood',ancestor.id,c.distance+1,w.turn);
   if(realm&&claimable(defs[realm])&&w.actors[realm]?.ruler?.id===ancestor.id)registerClaim(child,realm,'blood',ancestor.id,1,w.turn);
  }
 }
}
function branchFrom(p){const d=p?.dynasty;return d?{lineage:d.lineage,founder:d.founder,founderRealm:d.founderRealm,generation:d.generation}:null;}
function ensureActor(w,a,defs){
 if(!a?.ruler)return;
 a.house=a.house||{spouse:null,children:[],heir:null};
 a.house.children=a.house.children||[];a.house.siblings=a.house.siblings||[];a.house.kin=a.house.kin||[];
 a.ruler.realm=a.ruler.realm||a.id;identity(a.ruler,a.id);
 a.dynasty=a.dynasty||{history:[],completed:[],ambition:null};
 a.dynasty.history=a.dynasty.history||[];a.dynasty.completed=a.dynasty.completed||[];
 const b=branchFrom(a.ruler);Object.assign(a.dynasty,b);
 const sp=a.house.spouse;
 // Pre-dynasty saves copied foreign spouses with duplicate character IDs.
 if(sp?.foreign&&sp.id){sp.refId=sp.refId||sp.id;delete sp.id;}
 if(sp?.id){sp.realm=sp.realm||a.id;identity(sp,sp.realm);}
 for(const child of a.house.children){if(child?.id){child.realm=child.realm||a.id;identity(child,a.id,a.ruler);}}
 for(const child of a.house.siblings){if(child?.id){child.realm=child.realm||a.id;identity(child,a.id);}}
 for(const child of a.house.kin){if(child?.id){child.realm=child.realm||a.id;identity(child,a.id);}}
 if(!a.dynasty.history.length)a.dynasty.history.push({id:a.ruler.id,name:a.ruler.name,lineage:b.lineage,generation:b.generation,turn:w.turn||0,how:'Recorded ruler'});
 if(!a.dynasty.ambition&&a.id!==w.home)autoAmbition(w,a,defs);
}
function ensure(w,defs){
 if(!w||!defs)return w;
 w.dynastyVersion=1;
 w.dynastyTransfers=w.dynastyTransfers||{};
 for(const a of Object.values(w.actors||{}))ensureActor(w,a,defs);
 // First initialise all dynastic identities, then resolve foreign consort references.
 for(const a of Object.values(w.actors||{}))if(a.active&&a.ruler)recordChildren(w,a,defs);
 return w;
}
function linkMarriage(w,a,b,pa,pb,defs){
 if(!a?.id||!b?.id||!alive(pa)||!alive(pb)||pa.id===pb.id)return false;
 ensureActor(w,a,defs);ensureActor(w,b,defs);
 identity(pa,a.id);identity(pb,b.id);
 pa.partner=pb.id;pb.partner=pa.id;delete pa.betrothed;delete pb.betrothed;
 // The partner's title is a weak marital claim; only descendants inherit a blood claim.
 for(const [host,p,other,q] of [[a,pa,b,pb],[b,pb,a,pa]]){
  if(claimable(defs[other.id])&&(q.id===other.ruler?.id||q.dynasty.claims[other.id]?.kind==='blood'))registerClaim(p,other.id,'marital',q.id,1,w.turn);
  if(p.id===host.ruler?.id)host.house.spouse=proxy(q);
 }
 const edge=w.ties?.[relationKey(a.id,b.id)];if(edge&&['married','family tie'].includes(edge.pact)&&!edge.marriage)edge.marriage={people:{[a.id]:pa.id,[b.id]:pb.id},names:{[a.id]:pa.name,[b.id]:pb.name},turn:w.turn};
 return true;
}
function discardPerson(a,p){
 if(a.house)for(const k of ['children','siblings','kin'])a.house[k]=(a.house[k]||[]).filter(x=>x.id!==p.id);
 a.council=(a.council||[]).filter(x=>x.id!==p.id);
 if(a.house?.heir===p.id)a.house.heir=null;
 if(a.house?.appointed===p.id)a.house.appointed=null;
}
function directHeirs(a){
 return (a.house?.children||[]).filter(p=>alive(p)&&p.id!==a.ruler?.id&&!p.foreign&&!p.dynastyMovedTo&&!p.peaceHostage).sort(cmp);
}
function claimRank(p,target){const x=p?.dynasty?.claims?.[target];return x?.kind==='blood'&&x.distance<=3?4-x.distance:0}
function chooseHeir(w,a,c,ageProfile){
 if(!a.dynasty)ensureActor(w,a,{[a.id]:c});
 const l=law(c);
 if(l==='lottery'||l==='elective')return null;
 if(l==='appointed'){
  const local=[...ownedKin(a),...(a.council||[])].filter(p=>adult(p,ageProfile));
  const appointed=local.find(p=>p.id===a.house.appointed)||null;
  return appointed?{person:appointed,source:a.id,kind:'appointed successor'}:null;
 }
 const domestic=directHeirs(a)[0];if(domestic)return {person:domestic,source:a.id,kind:'direct heir'};
 const collateral=[...(a.house.siblings||[]),...(a.house.kin||[])].filter(p=>alive(p)&&!p.peaceHostage&&p.id!==a.ruler.id&&p.dynasty?.lineage===a.ruler.dynasty.lineage&&((a.house.siblings||[]).some(x=>x.id===p.id)||claimRank(p,a.id)>0)).sort((x,y)=>claimRank(y,a.id)-claimRank(x,a.id)||cmp(x,y))[0];
 if(collateral)return {person:collateral,source:a.id,kind:'collateral heir'};
 // A child or collateral member of a foreign house can succeed when the direct line fails.
 // Never duplicate a reigning person or simultaneously bestow a second title.
 const contenders=[];
 for(const other of Object.values(w.actors||{})){
  if(!other.active||other===a)continue;
  for(const p of ownedKin(other)){
   if(p.id===other.ruler?.id||p.dynastyMovedTo||claimRank(p,a.id)===0)continue;
   contenders.push({person:p,source:other.id,kind:'foreign blood heir',rank:claimRank(p,a.id)});
  }
 }
 contenders.sort((x,y)=>y.rank-x.rank||cmp(x.person,y.person)||x.source.localeCompare(y.source));
 return contenders[0]||null;
}
function transferHeir(w,a,choice,defs,record){
 const p=choice?.person;if(!p||p.peaceHostage)return null;
 const source=w.actors[choice.source];
 if(source?.ruler?.id===p.id)return null; // a second throne never duplicates a person
 if(source)discardPerson(source,p);
 if(choice.source!==a.id){
  w.dynastyTransfers=w.dynastyTransfers||{};w.dynastyTransfers[p.id]={from:choice.source,to:a.id,turn:w.turn};
  if(source?.dynasty){source.dynasty.history.push({id:p.id,name:p.name,lineage:p.dynasty?.lineage,generation:p.dynasty?.generation||1,turn:w.turn,how:'Inherited '+label(defs,a.id)});trim(source.dynasty.history,40);}
  const detail=p.name+' inherited '+label(defs,a.id)+' by blood right from '+label(defs,choice.source)+'.';
  record?.(w,w.turn,a.id,'foreign inheritance',choice.source,detail,true);
  if(choice.source===w.home&&Array.isArray(w.notifications))w.notifications.push({turn:w.turn,actor:a.id,kind:'dynastic inheritance',detail});
 }
 p.realm=a.id;p.role='ruler';p.dynastyMovedTo=null;delete p.betrothed;
 return p;
}
function succession(w,a,c,old,next,choice,defs,record,ageProfile){
 if(!next)return;
 const oldLine=old?.dynasty?.lineage;identity(next,a.id);const newLine=next.dynasty.lineage;
 const oldHouse=a.house||{},oldChildren=(oldHouse.children||[]).filter(p=>p.id!==next.id&&alive(p)),oldSiblings=(oldHouse.siblings||[]).filter(p=>p.id!==next.id&&alive(p));
 const movedFrom=choice?.source;
 // Existing direct children do not suddenly become offspring of their new monarch.
 const siblings=(choice?.kind==='direct heir'?oldChildren:[]).filter(p=>p.id!==next.id);
 const allKin=[...(oldHouse.kin||[]),...oldSiblings,...oldChildren.filter(p=>!siblings.some(x=>x.id===p.id)),...(!oldHouse.spouse?.foreign&&alive(oldHouse.spouse)&&oldHouse.spouse.id!==next.id?[oldHouse.spouse]:[])];
 const unique=new Set([next.id,...siblings.map(x=>x.id)]),kin=[];
 for(const p of allKin)if(alive(p)&&p.id&&!unique.has(p.id)){unique.add(p.id);kin.push(p);}
 for(const p of [...oldChildren,...(!oldHouse.spouse?.foreign&&oldHouse.spouse?.id?[oldHouse.spouse]:[])])p.dynastyAgeTurn=w.turn;
 a.house={...oldHouse,spouse:null,children:[],siblings,kin:kin.slice(-24),heir:null,appointed:null};
 if(next.partner){const partner=findPerson(w,next.partner)?.person;if(alive(partner)){a.house.spouse=proxy(partner);}}
 if(!adult(next,ageProfile))next.regency=true;
 ensureActor(w,a,defs);
 const d=a.dynasty;d.history.push({id:next.id,name:next.name,lineage:newLine,generation:next.dynasty.generation,turn:w.turn,how:choice?.kind||(law(c)==='elective'?'Elected or chosen ruler':law(c)==='lottery'?'Chosen by lot':'New line')});trim(d.history,40);
 if(oldLine&&newLine!==oldLine){
  record?.(w,w.turn,a.id,'dynastic transition',movedFrom&&movedFrom!==a.id?movedFrom:null,label(defs,a.id)+' passed to a different ruling lineage.',true);
  if(d.ambition){d.ambition=null;}
 }
}
function claimBasis(w,from,target,defs){
 if(!claimable(defs[target])||from===target)return null;
 const a=w.actors[from],b=w.actors[target];if(!a?.active||!b?.active)return null;
 const people=[a.ruler,...ownedKin(a)].filter(p=>alive(p)&&!p.dynastyMovedTo);
 const claims=people.map(p=>({p,c:p.dynasty?.claims?.[target]})).filter(x=>x.c&&(x.c.kind==='blood'||x.p===a.ruler));
 claims.sort((x,y)=>(y.c.kind==='blood')-(x.c.kind==='blood')||x.c.distance-y.c.distance||cmp(x.p,y.p));
 const claim=claims.find(x=>x.c.kind==='blood'||alive(findPerson(w,x.c.origin)?.person));if(!claim)return null;
 // The claimant is visible; this claim is not anonymous or created by an arbitrary pact.
 return claim.c.kind==='blood'?'Inherited blood claim of '+claim.p.name:'Marital claim of '+claim.p.name;
}
function claimTargets(w,id,defs){
 const a=w.actors[id],ids=new Set();if(!a)return [];
 for(const p of [a.ruler,...ownedKin(a)].filter(alive))for(const k of Object.keys(p?.dynasty?.claims||{}))if(k!==id&&w.actors[k]?.active&&claimable(defs[k])&&claimBasis(w,id,k,defs))ids.add(k);
 return [...ids];
}
function marriageCandidates(a,ageProfile){
 const list=[...ownedKin(a),...(!a.house?.spouse&&!a.ruler?.ageless?[a.ruler]:[])];
 return list.filter(p=>adult(p,ageProfile)&&!p.partner&&!p.betrothed&&!p.dynastyMovedTo&&!p.peaceHostage).sort((x,y)=>getAge(x)-getAge(y)||String(x.id).localeCompare(String(y.id)));
}
function appointHeir(w,id,pid,defs,ageProfile){
 const a=w.actors[id];if(!a?.active||law(defs[id])!=='appointed')return {ok:false,why:'This court does not use appointed succession.'};
 const p=[...ownedKin(a),...(a.council||[])].find(x=>x.id===pid&&adult(x,ageProfile));
 if(!p)return {ok:false,why:'Choose an eligible adult of this court.'};
 a.house.appointed=p.id;a.house.heir=p.id;return {ok:true,detail:p.name+' was formally designated as successor.'};
}
/* Existing ambitions, split between present-reign work and generational projects. */
const GOALS={
 wealth:{name:'Build a solvent treasury',text:'Increase the actual treasury by 30 gold and clear arrears.',reward:7,scope:'reign'},
 learning:{name:'Cultivate personal mastery',text:'Gain two actual ruler skill levels through practice and learning.',reward:7,scope:'reign'},
 alliance:{name:'Forge a lasting alliance',text:'Secure a new formal alliance not held when this ambition began.',reward:8,scope:'reign'},
 roads:{name:'Keep the roads open',text:'Maintain an open road network in good condition for four consecutive seasons.',reward:7,scope:'reign'},
 estates:{name:'Develop the realm',text:'Add two levels to actual realm holdings.',reward:8,scope:'reign'},
 mines:{name:'Develop the mineral district',text:'Add one level to the documented mineral district.',reward:7,scope:'reign'},
 continuity:{name:'Preserve the lineage',text:'Have the reigning lineage retain the throne through a lawful succession.',reward:12,scope:'generation'},
 marriage:{name:'Strengthen family ties',text:'Establish a new marriage with a real person of a foreign ruling house.',reward:8,scope:'generation'},
 claim:{name:'Expand family rights',text:'Secure a new blood claim abroad, or acquire a foreign title by inheritance.',reward:10,scope:'generation'}
};
const holdingTotal=a=>Object.values(a.holdings||{}).reduce((n,v)=>n+(Number(v)||0),0);
const skillsTotal=a=>['diplomacy','martial','stewardship','intrigue'].reduce((n,k)=>n+(Number(a.ruler?.skills?.[k])||4),0);
const alliesFor=(w,a)=>Object.values(w.ties||{}).filter(e=>e.ally&&(e.a===a.id||e.b===a.id)).map(e=>e.a===a.id?e.b:e.a).filter(id=>w.actors[id]?.active).sort();
const getRoadAmbition=()=>typeof module==='object'&&module.exports?require('./road-law.js'):globalThis.AxranRoadLaw;
function roadCondition(a){return Math.max(0,Math.min(100,Number(a.roadLaw?.condition??60)));}
function roadEligible(w,a,defs){const RoadAmbition=getRoadAmbition();if(!RoadAmbition)return false;return RoadAmbition.quote(w,a.id,'repair',null,defs,{},w.turn).why!=='No active Axran court.';}
function tiesFor(w,a){
 const ids=new Set(),people=[a.ruler,...ownedKin(a)].filter(alive);
 for(const p of people){const d=p.partner&&findPerson(w,p.partner);if(d&&d.actor.id!==a.id&&alive(d.person))ids.add(p.id+'>'+d.person.id);}
 return [...ids];
}
function goalCompleted(a,k){const g=GOALS[k];return a.dynasty.completed.some(x=>x.kind===k&&(g.scope==='generation'?x.lineage===a.dynasty.lineage:x.ruler?x.ruler===a.ruler.id:x.lineage===a.dynasty.lineage));}
function eligibility(w,a,k,defs,ageProfile){
 if(!a?.active||!a.ruler||!GOALS[k])return 'No active realm.';
 const c=defs[a.id]||{},g=G?.profile(c),ap=ageProfile?.(a.ruler.ancestry),l=law(c),fixed=!!(a.ruler.ageless||ap?.noNaturalDeath||g?.fixed),family=G?.familyAllowed(a,c)??['hereditary','appointed'].includes(l);
 if(k==='wealth')return '';
 if(k==='learning'&&skillsTotal(a)>46)return 'The ruler is already close to mastery in every skill.';
 if(k==='alliance'&&!Object.values(w.actors).some(b=>b.active&&b.id!==a.id&&!alliesFor(w,a).includes(b.id)))return 'No eligible unallied court remains.';
 if(k==='roads'&&!roadEligible(w,a,defs))return 'Imperial road law does not govern this realm.';
 if(k==='estates'&&holdingTotal(a)>=(20+(a.holdings?.mine!=null?3:0))-1)return 'No room for two additional holding levels.';
 if(k==='mines'&&(a.holdings?.mine==null||a.holdings.mine>=3))return 'Requires an undeveloped documented mineral district.';
 if(k==='continuity'&&(fixed||!['hereditary','appointed'].includes(l)))return fixed?'This ruler has no ordinary succession horizon.':'This office does not pass by lineage.';
 if(k==='claim'&&(l!=='hereditary'||fixed))return 'Requires a hereditary lineage capable of transmitting claims.';
 if(k==='marriage'&&(!family||(fixed&&!ownedKin(a).length)))return 'This office or household has no eligible family project.';
 return '';
}
function autoAmbition(w,a,defs){
 if(!a.ruler||a.dynasty.ambition)return;
 const traits=a.ruler.traits||[],g=G?.profile(defs[a.id]||{}),prefs=traits.includes('Ambitious')?['alliance','estates','wealth','learning','roads','mines','claim','continuity','marriage']:traits.includes('Gregarious')?['alliance','learning','wealth','estates','roads','mines','marriage','continuity','claim']:traits.includes('Diligent')?['estates','mines','learning','roads','wealth','alliance','continuity','marriage','claim']:g?.cat==='merchant'?['wealth','alliance','estates','mines','learning','roads','marriage','continuity','claim']:['wealth','estates','roads','learning','alliance','mines','continuity','marriage','claim'];
 const k=prefs.find(k=>!goalCompleted(a,k)&&!eligibility(w,a,k,defs));if(k)chooseAmbition(w,a.id,k,defs,w.turn);
}
function chooseAmbition(w,id,kind,defs,turn=w.turn,ageProfile){
 const a=w.actors[id],d=a?.dynasty;if(!a?.active||!d||!GOALS[kind])return {ok:false,why:'No valid ambition.'};
 if(d.ambition?.kind===kind)return {ok:false,why:'That ambition is already underway.'};
 const blocked=eligibility(w,a,kind,defs,ageProfile);if(blocked)return {ok:false,why:blocked};
 if(goalCompleted(a,kind))return {ok:false,why:'This ambition was already achieved within its applicable reign or lineage.'};
 const scope=GOALS[kind].scope;
 d.ambition={kind,scope,lineage:d.lineage,ruler:a.ruler.id,started:turn,baseline:{reigns:a.reigns||0,ties:tiesFor(w,a),claims:claimTargets(w,a.id,defs),holdings:holdingTotal(a),inheritances:d.history.filter(x=>/Inherited /.test(x.how)).length,gold:a.gold||0,skills:skillsTotal(a),allies:alliesFor(w,a),road:roadCondition(a),mine:a.holdings?.mine||0},roadStreak:0,lastObservation:turn};
 return {ok:true,detail:GOALS[kind].name+' became the '+(scope==='generation'?'lineage':'present reign')+' ambition.'};
}
function migrateAmbition(a){const x=a.dynasty?.ambition;if(!x||!GOALS[x.kind])return x;if(!x.scope){x.scope=GOALS[x.kind].scope;x.ruler=a.ruler.id;x.lastObservation=x.started||0;}return x;}
function progress(w,a,defs){
 const x=migrateAmbition(a);if(!x||!GOALS[x.kind])return {done:false,text:'No ambition selected.'};
 const base=x.baseline||{},same=x.scope==='reign'?x.ruler===a.ruler.id:x.lineage===a.dynasty.lineage;
 if(!same)return {done:false,text:'The ambition belonged to the previous reign or lineage.'};
 const later=w.turn>x.started;
 if(x.kind==='continuity')return {done:later&&(a.reigns||0)>(base.reigns||0),text:'Long horizon: await a lawful succession within this lineage.'};
 if(x.kind==='marriage'){const n=tiesFor(w,a).filter(k=>!(base.ties||[]).includes(k)).length;const ages=(a.house?.children||[]).filter(alive).map(p=>p.age).sort((x,y)=>y-x);return {done:later&&n>=1,text:n+'/1 new foreign family marriage'+(ages.length?' · eldest child age '+ages[0]:'')};}
 if(x.kind==='claim'){const n=claimTargets(w,a.id,defs).filter(k=>!(base.claims||[]).includes(k)&&claimBasis(w,a.id,k,defs)?.startsWith('Inherited blood')).length;const entered=a.dynasty.history.filter(h=>/Inherited /.test(h.how)).length>(base.inheritances||0);return {done:later&&(n>0||entered),text:Math.min(1,n+(entered?1:0))+'/1 new inherited title or blood claim'};}
 if(x.kind==='wealth'){const n=Math.max(0,(a.gold||0)-(base.gold||0)),arrears=a.arrears||0;return {done:later&&n>=30&&!arrears,text:Math.min(30,n)+'/30 additional treasury gold · '+arrears+' arrears'};}
 if(x.kind==='learning'){const n=Math.max(0,skillsTotal(a)-(base.skills||0));return {done:later&&n>=2,text:Math.min(n,2)+'/2 additional ruler skill levels'};}
 if(x.kind==='alliance'){const n=alliesFor(w,a).filter(id=>!(base.allies||[]).includes(id)).length;return {done:later&&n>=1,text:Math.min(1,n)+'/1 new active alliance'};}
 if(x.kind==='roads')return {done:later&&(x.roadStreak||0)>=4&&roadCondition(a)>=75&&!a.roadLaw?.barred,text:(x.roadStreak||0)+'/4 consecutive open seasons at condition 75+ · current '+roadCondition(a)+(a.roadLaw?.barred?' (barred)':' (open)')};
 if(x.kind==='mines'){const n=Math.max(0,(a.holdings?.mine||0)-(base.mine||0));return {done:later&&n>=1,text:Math.min(n,1)+'/1 additional mineral district level'};}
 const n=Math.max(0,holdingTotal(a)-(base.holdings||0));return {done:later&&n>=2,text:Math.min(n,2)+'/2 additional holding levels'};
}
function advanceAmbition(w,a,defs,record){
 if(!a.dynasty)return;
 if(!a.dynasty.ambition){if(a.id!==w.home)autoAmbition(w,a,defs);return;}
 const x=migrateAmbition(a);
 if(!GOALS[x.kind]||(x.scope==='reign'?x.ruler!==a.ruler.id:x.lineage!==a.dynasty.lineage)){a.dynasty.ambition=null;return;}
 if(x.kind==='roads'&&w.turn>x.started&&x.lastObservation!==w.turn){
 const good=roadCondition(a)>=75&&!a.roadLaw?.barred;
 x.roadStreak=good?(x.lastObservation===w.turn-1?(x.roadStreak||0)+1:1):0;
 x.lastObservation=w.turn;
 }
 if(!progress(w,a,defs).done)return;
 const g=GOALS[x.kind];a.prestige=(a.prestige||0)+g.reward;a.legitimacy=cap((a.legitimacy||0)+4);
 a.dynasty.completed.push({kind:x.kind,lineage:x.lineage,ruler:x.ruler,scope:x.scope,turn:w.turn});trim(a.dynasty.completed,64);
 a.dynasty.ambition=null;record?.(w,w.turn,a.id,'dynastic ambition',null,label(defs,a.id)+' achieved '+g.name+'. Prestige +'+g.reward+'.',true);
}
function observeAmbitions(w,defs,record){for(const a of Object.values(w.actors||{}))if(a.active&&a.ruler&&a.dynasty?.ambition?.scope==='reign')advanceAmbition(w,a,defs,record);}
function biasScores(a,scores){
 const x=a?.dynasty?.ambition?.kind;if(!x)return scores;
 if(x==='marriage'){scores.envoy=(scores.envoy||0)*1.25;scores.alliance=(scores.alliance||0)*1.4;scores.betrothal=(scores.betrothal||0)*2;scores.wedding=(scores.wedding||0)*2;}
 else if(x==='claim'){scores.betrothal=(scores.betrothal||0)*1.35;scores.wedding=(scores.wedding||0)*1.35;scores.war=(scores.war||0)*1.25;}
 else if(x==='continuity')scores.council=(scores.council||0)*1.35;
 else if(x==='estates'||x==='mines')scores.invest=(scores.invest||0)*1.6;
 else if(x==='wealth'){scores.trade=(scores.trade||0)*1.5;scores.invest=(scores.invest||0)*.65;scores.drill=(scores.drill||0)*.75;}
 else if(x==='learning'){scores.study=(scores.study||0)*1.5;scores.symposium=(scores.symposium||0)*1.5;}
 else if(x==='alliance'){scores.envoy=(scores.envoy||0)*1.6;scores.alliance=(scores.alliance||0)*1.8;}
 else if(x==='roads'&&!a.roadLaw?.barred&&roadCondition(a)<85&&a.gold>=24)scores.roadRepair=Math.max(scores.roadRepair||0,1.7);
 return scores;
}

function year(w,defs,home,record,ageProfile){
 ensure(w,defs);
 const living=new Set(Object.values(w.actors||{}).flatMap(a=>roleList(a).filter(alive).map(p=>p.id)));
 for(const a of Object.values(w.actors||{}))for(const p of roleList(a))if(p.partner&&!living.has(p.partner))delete p.partner;
 for(const a of Object.values(w.actors||{})){
  if(!a.active||!a.ruler)continue;
  if(a.id!==home){
   for(const k of ['siblings','kin']){
    for(const p of a.house[k]||[]){if(p.dynastyAgeTurn===w.turn)continue;if(!ageProfile?.(p.ancestry)?.noNaturalDeath)p.age++;p.dynastyAgeTurn=w.turn;if(p.limit!=null&&p.age>=p.limit)p.alive=false;}
    a.house[k]=(a.house[k]||[]).filter(alive);
   }
   const sp=a.house.spouse;
   if(sp?.foreign){const actual=findPerson(w,sp.refId)?.person;if(alive(actual))a.house.spouse=proxy(actual);else a.house.spouse=null;}
   const regime=law(defs[a.id]);
   if(regime==='elective'||regime==='lottery')a.house.heir=null;
   else if(regime==='appointed')a.house.heir=a.house.appointed||null;
   else a.house.heir=directHeirs(a)[0]?.id||null;
   if(regime==='appointed'&&!a.house.appointed){
    const candidates=[...ownedKin(a),...(a.council||[])].filter(p=>adult(p,ageProfile)).sort((x,y)=>((y.skills?.diplomacy||0)+(y.skills?.stewardship||0))-((x.skills?.diplomacy||0)+(x.skills?.stewardship||0))||cmp(x,y));
    if(candidates.length){a.house.appointed=candidates[0].id;a.house.heir=candidates[0].id;record?.(w,w.turn,a.id,'heir appointment',null,candidates[0].name+' was designated successor to '+label(defs,a.id)+'.',true);}
   }
  }
  advanceAmbition(w,a,defs,record);
 }
}
/* Player adapter. The actual browser house remains authoritative rather than maintaining
   a parallel, imaginary home house in the offscreen AI. The local dynId is stable across
   names and serialization; foreign spouses are reference-only in the world. */
function syncLocal(w,home,s,defs,ageProfile){
 const a=w?.actors?.[home];if(!a?.ruler||!s?.ruler||s.company||!s.house)return;
 ensureActor(w,a,defs);
 const old=a.ruler,d=a.dynasty;
 const known=new Map(roleList(a).map(p=>[p.id,p]));
 const localAge=p=>p.born!=null?Math.max(0,(s.year||1)-p.born):getAge(p);
 function localPerson(p,role,parent=null,sibling=false){
  if(!p)return null;
  if(!p.dynId)p.dynId='p'+(++w.serial);
  // Foreign inheritance consumes the person's original local role, never duplicates them.
  if(w.dynastyTransfers?.[p.dynId]?.from===home&&w.dynastyTransfers[p.dynId].to!==home){p.dynastyMovedTo=w.dynastyTransfers[p.dynId].to;return null;}
  const q=known.get(p.dynId)||{id:p.dynId,generated:true,realm:home,alive:true,memories:[]};
  Object.assign(q,{name:p.name||q.name||'Unnamed member of the house',ancestry:p.ancestry||p.npc?.ancestry||q.ancestry||'Human',age:localAge(p),role,realm:home,alive:!p.deceased,traits:(p.traits||q.traits||[]).slice(),skills:{...(q.skills||{}),...(p.skills||{})},limit:p.ageLimit??q.limit??null});
  if(p.ageless)q.ageless=true;if(p.twinGroup)q.twinGroup=p.twinGroup;
  if(p.standsFor)q.standsFor=true;else delete q.standsFor;
  if(p.order)q.order=p.order;
  if(p.dynastyData&&!q.dynasty)q.dynasty=p.dynastyData;
  const newIdentity=!q.dynasty?.lineage;identity(q,home,parent);
  if(newIdentity&&sibling&&parent?.dynasty){q.dynasty.generation=parent.dynasty.generation;q.dynasty.parents=(parent.dynasty.parents||[]).slice();}
  // Copy rather than share mutable claims with old save snapshots.
  p.dynastyData=JSON.parse(JSON.stringify(q.dynasty));if(q.peaceHostage){p.peaceHostage={...q.peaceHostage};for(const [k,v] of Object.entries(s.positions||{}))if(v?.dynId===p.dynId||v?.axId&&v.axId===p.axId)delete s.positions[k];}else delete p.peaceHostage;if(q.partner)p.dynastyPartner=q.partner;else delete p.dynastyPartner;known.set(q.id,q);return q;
 }
 const ruler=s.ruler;
 const marker=(ruler.since??s.reigns?.length??1)+'|'+(s.reigns?.length||1);
 if(!ruler.dynId){
  if(!d.localMarker||d.localMarker===marker)ruler.dynId=old.id;
  else{
   // Electing a family knight must keep the existing character identity.
   const candidate=ownedKin(a).find(p=>p.standsFor&&p.order===ruler.order&&ruler.name?.includes(p.name));
   if(candidate)ruler.dynId=candidate.id;
  }
 }
 const p=localPerson(ruler,'ruler');if(!p)return;
 const changed=p.id!==old.id;
 if(changed){
  a.former=a.former||[];if(!a.former.some(x=>x.id===old.id)){a.former.push({...old,until:s.turn});trim(a.former,40);}
  a.reigns=(a.reigns||0)+1;a.ruler=p;
  if(a.regnalName&&p.name!==a.regnalName)a.naming='undecided';
  Object.assign(d,branchFrom(p));
  if(d.ambition&&d.ambition.lineage!==d.lineage)d.ambition=null;
  d.history.push({id:p.id,name:p.name,lineage:p.dynasty.lineage,generation:p.dynasty.generation,turn:s.turn,how:law(defs[home])==='hereditary'?'Local lawful succession':'Local election or designation'});trim(d.history,40);
 }
 a.ruler=p;d.localMarker=marker;Object.assign(d,branchFrom(p));
 const children=[],siblings=[],kin=[],seen=new Set([p.id]);
 function add(q,dest){if(q&&!seen.has(q.id)&&alive(q)){seen.add(q.id);dest.push(q);}}
 const moved=[];
 for(const x of s.house.children||[]){
  const q=localPerson(x,'Dynastic child',p);
  if(!q){moved.push(x);continue;}
  if(q.dynasty.parents.length&&!q.dynasty.parents.includes(p.id))add(q,siblings);else add(q,children);
 }
 for(const x of s.house.siblings||[]){const q=localPerson(x,x.role==='Twin co-ruler'?'Twin co-ruler':'Collateral kin',p,true);if(!q){moved.push(x);continue;}add(q,siblings);}
 for(const x of s.house.kin||[]){const q=localPerson(x,x.role||'Collateral kin');if(q)add(q,kin);}
 // Earlier recorded local houses retain their relatives as collateral branches.
 for(const former of (s.pastHouses||[]).slice(-6))for(const x of [...(former.children||[]),...(former.siblings||[])])add(localPerson(x,'Collateral kin'),kin);
 if(moved.length){
  s.house.children=(s.house.children||[]).filter(x=>!moved.includes(x));s.house.siblings=(s.house.siblings||[]).filter(x=>!moved.includes(x));
  w.localArchive=w.localArchive||[];for(const x of moved)if(!w.localArchive.some(z=>z.dynId===x.dynId))w.localArchive.push({...x,leftFor:x.dynastyMovedTo});
  for(const [k,v] of Object.entries(s.positions||{}))if(moved.some(x=>x.dynId===v.dynId))delete s.positions[k];
 }
 // Avoid mixing the legacy previous sovereign's children into the new ruler's direct line.
 if(changed&&siblings.length){
  const ids=new Set(siblings.map(q=>q.id));
  const relocated=(s.house.children||[]).filter(x=>ids.has(x.dynId));
  s.house.children=(s.house.children||[]).filter(x=>!ids.has(x.dynId));
  s.house.siblings=[...(s.house.siblings||[]),...relocated.filter(x=>!(s.house.siblings||[]).some(y=>y.dynId===x.dynId))];
 }
 s.house.children=(s.house.children||[]).filter(x=>x.dynId!==p.id);s.house.siblings=(s.house.siblings||[]).filter(x=>x.dynId!==p.id);
 a.house.children=children;a.house.siblings=siblings;a.house.kin=kin.slice(-24);
 let localSp=s.house.spouse;
 if(localSp&&localSp.realm&&localSp.realm!==home&&w.actors[localSp.realm]?.active){
  const b=w.actors[localSp.realm];
  const prior=localSp.foreignDynId&&findPerson(w,localSp.foreignDynId)?.person;
  const partner=alive(prior)?prior:(!localSp.foreignDynId&&!localSp.dynastyPairAttempted?marriageCandidates(b,ageProfile)[0]:null);
  if(localSp.foreignDynId&&!alive(prior)){
   // A deceased or departed recorded spouse is not silently replaced by another court member.
   localSp.deceased=true;w.localArchive=w.localArchive||[];
   if(!w.localArchive.some(x=>x.dynId===localSp.dynId))w.localArchive.push({...localSp,died:s.year});
   s.house.spouse=null;a.house.spouse=null;if(p.partner===localSp.foreignDynId)delete p.partner;
  }else if(partner){
   localSp.foreignDynId=partner.id;localSp.dynId=partner.id;
   Object.assign(localSp,{name:partner.name,ancestry:partner.ancestry,age:partner.age,traits:partner.traits?.slice()||[],skills:{...partner.skills}});
   linkMarriage(w,a,b,p,partner,defs);
  }else{localSp.dynastyPairAttempted=true;a.house.spouse=localPerson(localSp,'Consort');}
 }else{
  a.house.spouse=localSp?localPerson(localSp,'Consort'):null;
 }
 // Actual family-into-foreign-house marriages are linked once, using a living, eligible person.
 for(const x of [...(s.house.children||[]),...(s.house.siblings||[])]){
  const target=x.marriedAway||x.spouseRealm,b=w.actors[target],q=known.get(x.dynId);
  if(!b?.active||!q||q.partner||x.dynastyPairAttempted)continue;
  x.dynastyPairAttempted=true;
  const partner=marriageCandidates(b,ageProfile)[0];
  if(partner)linkMarriage(w,a,b,q,partner,defs);
 }
 recordChildren(w,a,defs);
 for(const x of [...(s.house.children||[]),...(s.house.siblings||[]),...(s.house.kin||[])]){const q=known.get(x.dynId);if(q?.dynasty)x.dynastyData=JSON.parse(JSON.stringify(q.dynasty));}
 if(law(defs[home])==='appointed')a.house.heir=a.house.appointed||null;
 else if(law(defs[home])==='hereditary')a.house.heir=directHeirs(a)[0]?.id||null;
 else a.house.heir=null;
}
function card(w,home,defs,esc,canAct=true,ageProfile){
 const a=w.actors[home];if(!a?.dynasty)return '';
 const d=a.dynasty,l=law(defs[home]),x=d.ambition;
 const next=l==='hereditary'?(directHeirs(a)[0]||a.house.siblings?.[0]):l==='appointed'?[...ownedKin(a),...(a.council||[])].find(p=>p.id===a.house.appointed):null;
 const family=[a.ruler,...ownedKin(a)].filter(alive),claimRows=claimTargets(w,home,defs).map(id=>'<div class="row"><span>'+esc(label(defs,id))+'<br><small>'+esc(claimBasis(w,home,id,defs))+'</small></span><span>Available in campaigns</span></div>').join('');
 const makeProjects=scope=>Object.entries(GOALS).filter(([k,g])=>g.scope===scope).map(([k,g])=>{const blocked=eligibility(w,a,k,defs,ageProfile),done=goalCompleted(a,k);return '<div class="row"><span><b>'+esc(g.name)+'</b><br><span class="note">'+esc(g.text)+' · '+g.reward+' prestige'+(blocked?' · '+esc(blocked):'')+'</span></span><button class="small" data-ax-dynasty="'+k+'"'+(!canAct||x?.kind===k||done||blocked?' disabled':'')+'>'+(x?.kind===k?'Underway':done?'Achieved':blocked?'Unavailable':'Pursue')+'</button></div>'}).join('');
 const projects='<h3>Present reign</h3><p class="note">Practical goals for this ruler or officeholder; no succession required.</p>'+makeProjects('reign')+'<h3>Generational legacy</h3><p class="note">Optional long-horizon projects. For elves and other long-lived peoples, marriage and succession can take generations of human lifetimes.</p>'+makeProjects('generation');
 const heirUi=l==='appointed'?'<label>Designated successor <select data-ax-heir-select>'+[...ownedKin(a),...(a.council||[])].filter(p=>adult(p,ageProfile)).map(p=>'<option value="'+esc(p.id)+'"'+(p.id===a.house.appointed?' selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></label><button class="small" data-ax-heir-appoint'+(!canAct?' disabled':'')+'>Designate</button>':'';
 return '<section class="card"><h2>Reign &amp; dynastic ambitions</h2><p><b>'+esc(d.founder)+'</b>’s recorded lineage · Generation '+(d.generation||1)+'</p><p>'+esc(defs[home]?.succession?.lore?defs[home].succession.label:G?.profile(defs[home]).title||'Succession')+' · '+(next?'Next in line: '+esc(next.name)+' (age '+next.age+')':l==='hereditary'?'No direct heir recorded; collateral and overseas claims can compete.':l==='appointed'?'A successor must be designated.':'Blood alone confers no right to this office.')+'</p>'+heirUi+'<p class="note">Present-reign ambitions can be achieved by the current ruler. Generational legacy is optional; rewards are earned only from future progress after adoption.</p>'+(x?'<p><b>Current: '+esc(GOALS[x.kind]?.name||x.kind)+'</b> · '+esc(progress(w,a,defs).text)+'</p>':'<p>Choose a current-reign or long-horizon ambition.</p>')+projects+'<h3>Claims of the ruling family</h3>'+(claimRows||'<p class="note">No recognised foreign blood or marital claim is held.</p>')+'<details><summary>Lineage and ruling history</summary><p>'+family.map(p=>esc(p.name)+' · generation '+(p.dynasty?.generation||1)).join('<br>')+'</p>'+d.history.slice(-8).reverse().map(h=>'<p class="note">'+esc(h.name)+' · '+esc(h.how)+' · Season '+h.turn+'</p>').join('')+'</details></section>';
}
return {law,ensure,ensureActor,identity,recordChildren,linkMarriage,findPerson,chooseHeir,transferHeir,succession,year,claimBasis,claimTargets,appointHeir,chooseAmbition,progress,advanceAmbition,observeAmbitions,eligibility,biasScores,syncLocal,card,GOALS};
});
