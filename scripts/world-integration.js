
/* Banners v11 adapter. Keep the original game as the player interface, share
   its calendar and diplomatic state with the independent world simulation. */
(function(){
'use strict';
const W=globalThis.AxranWorld,Faith=globalThis.AxranFaith,A=globalThis.AxranActivities,Trade=globalThis.AxranTrade;
const Soc=globalThis.AxranSocieties,Road=globalThis.AxranRoadLaw;
const D=globalThis.AxranDynasty,G=globalThis.AxranGovernment,T=globalThis.AxranTreaties,M=globalThis.AxranMysteries;
const L=globalThis.AxranLocalEvents;
if(!W)return;
const currentHome=()=>S?.home&&BY_ID[S.home]?S.home:KUL;
const providers={ancestry:NPC_DATA.ancestry,map:globalThis.AXRAN_MAP_INDEX,geometry:globalThis.AXRAN_POLITICAL_GEOMETRY,name(id,seed){const old=rngState;try{rngState=seed;return countryName(id)}finally{rngState=old}}};
const desc=id=>W.name(BY_ID[id]);
const ancestryName=p=>p?.collectiveOffice?'':p?.ancestry||p?.npc?.ancestry||'Unrecorded';
const politicalAdult=p=>Math.max(18,W.ageProfile(ancestryName(p)).adult);
globalThis.axAgeAdult=politicalAdult;
const stage=p=>W.stagedAge({ancestry:ancestryName(p),age:personAge(p)});
function localAge(p,generated=false){
 if(!p)return;
 if(!p.axId)p.axId='local-'+(++S.world.localSerial);if(p.collectiveOffice){p.ancestry=null;if(p.npc)delete p.npc.ancestry;delete p.animalForm;p.ageLimit=null;p.unknownAge=true;p.memories=p.memories||[];return p;}
 if(!p.ancestry)p.ancestry=p.npc?.ancestry||'Unrecorded';p.ancestry=W.canonicalAncestry(W.individualAncestry(p.ancestry,p.home||p.realm||currentHome(),p.name||p.id||p.axId,generated?null:p)).replace(/^./,x=>x.toUpperCase());if(p.npc)p.npc.ancestry=p.ancestry;W.ensureAnimalForm(p,p.home||p.realm||currentHome());
 const ap=W.ageProfile(p.ancestry);
 if(p.born==null&&p.age==null)p.age=politicalAdult(p)+3+Math.floor(W.rng(S.world)()*12);
 if(generated&&p.born==null&&p.age!=null&&p.age<politicalAdult(p))p.age=politicalAdult(p)+Math.max(0,p.age-18);
 if(!Object.prototype.hasOwnProperty.call(p,'ageLimit'))p.ageLimit=W.maxAge(W.rng(S.world),p.ancestry);
 if(!p.memories)p.memories=[];
 if(ap.noNaturalDeath||ap.lifespanUnrecorded)p.ageLimit=null;if(ap.lifespanUnrecorded&&!p.ageMinimum&&p.ageBasis!=='recorded historical age'&&p.ageBasis!=='recorded minimum age')p.unknownAge=true;else if(p.ageMinimum||p.ageBasis==='recorded historical age')p.unknownAge=false;
 return p;
}
function localPersons(){
 return [S.ruler,S.house?.spouse,...(S.house?.children||[]),...(S.house?.siblings||[]),...(S.house?.kin||[]),...(S.wards||[]),...(S.courtiers||[]),...(S.candidates||[])].filter(Boolean)
}
function ensure(){
 globalThis.AxranScope?.migrate(S);
 if(!S)return null;if(S.company&&S.world?.home==='company')return W.reconcile(S.world,COUNTRIES,providers);const home=currentHome();
 if(!S.world||S.world.v!==1||S.world.home!==home){
  S.world=W.create(COUNTRIES,home,(S.rng||rngState||1)>>>0,providers);
  S.world.turn=Math.max(0,S.turn-1);
  S.world.localSerial=0;S.world.courtLinks={};S.world.localArchive=[];S.world.eventMemory=[];S.world.worldNotices=[];
  const a=S.world.actors[home];
  // Keep ages in loaded legacy games; in new foreign starts use the generated
  // ancestry-relative age rather than forcing every ruler to be 45.
  const freshIdentity=S.turn===1&&!S.ruler.ancestry&&!S.ruler.dynId;
  if(!S.ruler.ancestry)S.ruler.ancestry=a.ruler?.ancestry||'Unrecorded';
  if(freshIdentity&&a.ruler?.age!=null){S.ruler.age=a.ruler.age;S.ruler.ageLimit=a.ruler.limit;S.ruler.ageBasis=a.ruler.ageBasis;S.ruler.ancestryBasis=a.ruler.ancestryBasis;S.ruler.heritage=a.ruler.heritage;S.ruler.unknownAge=a.ruler.unknownAge;S.gold=a.gold;S.knights=a.knights;S.prestige=a.prestige;}
  if(a.ruler?.ageless){S.ruler.ageless=true;S.ruler.age=a.ruler.age;S.ruler.ancestry=a.ruler.ancestry;S.ruler.ageMinimum=a.ruler.ageMinimum;S.ruler.unknownAge=a.ruler.unknownAge;S.ruler.magic=a.ruler.magic;S.ruler.immortalButAges=a.ruler.immortalButAges;S.ruler.collectiveOffice=a.ruler.collectiveOffice;S.ruler.ageLimit=null}
  globalThis.AxranStartingFamilies?.hydrateLocal(S.world,home,S);
  W.syncPlayer(S.world,home,S,BY_ID,S.turn,false);
 }
 let w=S.world;W.migrateAncestryLabels(w,COUNTRIES);if(!w.startingFamilyVersion)W.reconcile(w,COUNTRIES,providers);globalThis.AxranStartingFamilies?.hydrateLocal(w,home,S);w.settings=w.settings||{};w.settings.customPeace=true;T?.ensure(w);
 const missing=COUNTRIES.some(c=>!w.actors[c.id]||W.validRuler(c)&&!w.actors[c.id].annexedBy&&(!w.actors[c.id].active||!w.actors[c.id].ruler));
 if(missing){W.reconcile(w,COUNTRIES,providers);S.realms=S.realms||{};for(const c of COUNTRIES)if(c.id!==home&&!S.realms[c.id])S.realms[c.id]={rel:50,ally:false,rival:false,pact:null,known:false,ruler:c.ruler,reigns:0,gen:0};W.project(w,home,S,BY_ID);}
 w.localSerial=w.localSerial||0;w.courtLinks=w.courtLinks||{};w.eventMemory=w.eventMemory||[];w.deferredLore=w.deferredLore||[];w.loreSeen=w.loreSeen||{};w.localArchive=w.localArchive||[];w.worldNotices=w.worldNotices||[];w.playerTrade=w.playerTrade||{turn:S.turn,count:0};
 for(const p of localPersons())localAge(p,S.turn===1&&p!==S.ruler);
 D?.syncLocal(w,home,S,BY_ID,W.ageProfile);globalThis.AxranEquipment?.syncLocal(w,home,S);
 if(!w.governmentVersion)W.reconcile(w,COUNTRIES,providers);if(!w.dynastyVersion)D?.ensure(w,BY_ID);
 return w;
}
const oldEnsurePerson=ensurePerson;
ensurePerson=function(p){const result=oldEnsurePerson(p);if(S?.world&&p)localAge(p);return result;};
const oldGenPerson=genPerson;
genPerson=function(age,extra){
 const p=oldGenPerson(age,{...extra,from:extra?.from||currentHome()});
 if(S?.world){
  if(Number.isFinite(age)&&age>0&&age<18&&p.born==null){
   const majority=politicalAdult(p);p.age=Math.min(majority-1,Math.max(1,Math.round(age*majority/18)));p.born=S.year-p.age;localAge(p,false);
  }else localAge(p,true);
 }
 return W.applyNewIndividualGender(p,extra||{});
};
const oldNewGame=newGame;
newGame=function(id){oldNewGame(id);ui.realmFocus=null;ui.realmPage=0;lastMapHome=null;ensure();save();return S};
const oldSave=save;
save=function(){if(S?.world&&S.world.home===currentHome())W.syncPlayer(S.world,currentHome(),S,BY_ID,S.turn,true);return oldSave.apply(this,arguments)};
// Leave the menu's load handling intact; render establishes migrated state before any interaction.
maybeForeignOffer=function(){}; // actual foreign actions now generate offers
startDisputeMaybe=function(){}; // actual pressure from the foreign court generates disputes
foreignSuccession=function(){}; // the world calendar ages its own actual rulers
function addMemory(p,kind,text,t=S.turn){
 if(!p)return;p.memories=p.memories||[];p.memories.push({turn:t,kind,text});if(p.memories.length>18)p.memories.shift()
}
function localPair(a,b){
 const w=ensure(),k=[a.axId,b.axId].sort().join('|');
 return w.courtLinks[k]||(w.courtLinks[k]={a:a.axId,b:b.axId,bond:0,grievance:0,encounters:0,last:0,memory:[]})
}
function courtPersons(){
 const local=localPersons(),council=(S.world?.actors?.[currentHome()]?.council||[]).filter(p=>p.alive!==false);
 for(const p of council){p.axId=p.axId||'world-'+p.id;p.memories=p.memories||[];}
 return [...new Map([...local,...council].map(p=>[p.axId,p])).values()];
}
function activeCourt(){
 return courtPersons().filter(p=>p.alive!==false&&!p.deceased&&!p.marriedAway&&!p.peaceHostage&&personAge(p)>=politicalAdult(p)&&p!==S.ruler);
}
function courtTopic(a,b,e){
 const A=a.traits||[],B=b.traits||[],has=t=>A.includes(t)||B.includes(t);
 const topics=[];
 if(A.includes('Ambitious')&&B.includes('Ambitious'))topics.push('who should speak for the court in an important delegation','the appointment of a new representative');
 if((A.includes('Honest')&&B.includes('Deceitful'))||(B.includes('Honest')&&A.includes('Deceitful')))topics.push('what should be disclosed in a disputed account','whether a sensitive petition should be made public');
 if(has('Diligent'))topics.push('the neglected accounts','the division of administrative duties');
 if(has('Zealous'))topics.push('the proper observance of a local ceremony');
 if(has('Generous'))topics.push('assistance for a household in difficulties');
 if(has('Cautious'))topics.push('the terms of a risky commission');
 if(has('Proud'))topics.push('the precedence of their respective offices');
 if(has('Just'))topics.push('the treatment of a petitioner');
 if(has('Gregarious'))topics.push('reception of travelling visitors');
 topics.push('a difficult request brought before the court','the attention owed to a long-neglected petition','the division of their duties','the preparations for a public hearing');
 return topics[Math.abs((e.encounters||0)+(e.lastEvent||0))%topics.length];
}
function courtTick(){
 const w=ensure(),list=activeCourt();if(list.length<2)return;
 const rand=W.rng(w);const a=list[Math.floor(rand()*list.length)],other=list.filter(x=>x.axId!==a.axId);if(!other.length)return;
 const b=other[Math.floor(rand()*other.length)],e=localPair(a,b);
 const good=(a.traits||[]).filter(t=>(b.traits||[]).includes(t)).length;
 const tension=((a.traits||[]).includes('Ambitious')&&(b.traits||[]).includes('Ambitious')?2:0)+((a.traits||[]).includes('Honest')&&(b.traits||[]).includes('Deceitful')?2:0)+((b.traits||[]).includes('Honest')&&(a.traits||[]).includes('Deceitful')?2:0);
 const delta=rand()<.5+(good-tension)*.1+e.bond*.007?3+good:-(2+tension);
 e.bond=clamp(e.bond+delta,-30,40);e.grievance=clamp(e.grievance+(delta<0?-delta:delta*-0.5),0,40);
 e.encounters++;e.last=S.turn;
 const topic=courtTopic(a,b,e),i=e.encounters%4;
 const goodLines=[a.name+' backed '+b.name+' when the discussion turned to '+topic+'.',a.name+' and '+b.name+' arrived at a shared view on '+topic+'.',b.name+' offered support to '+a.name+' over '+topic+'.',a.name+' and '+b.name+' made progress together on '+topic+'.'];
 const badLines=[a.name+' and '+b.name+' spoke at cross-purposes over '+topic+'.',a.name+' took issue with '+b.name+'’s position on '+topic+'.',b.name+' and '+a.name+' could not come to terms on '+topic+'.',a.name+' and '+b.name+' left their discussion of '+topic+' without agreement.'];
 const text=(delta>0?goodLines:badLines)[i];
 e.memory.push({turn:S.turn,delta,text,topic});if(e.memory.length>10)e.memory.shift();
 if(e.encounters===1||Math.abs(e.bond)>=12||e.grievance>=10){addMemory(a,'court relationship',text);addMemory(b,'court relationship',text);}
}
function namedCourtOutcome(ids,e,title,label){
 const cast=ids.map(id=>activeCourt().find(p=>p.axId===id)),[a,b]=cast;
 if(!a||!b)return; // old or deceased participants must never modify a replacement
 const link=localPair(a,b);link.bond=clamp(link.bond+e.bond,-30,40);link.grievance=clamp(link.grievance+e.grievance,0,40);
 link.encounters++;link.last=S.turn;link.lastNamed=S.turn;
 const remark=e.bond>0?a.name+' and '+b.name+' found some common ground.':e.bond<0?a.name+' and '+b.name+' were further divided.':'The decision left '+a.name+' and '+b.name+' with their disagreement intact.';
 const text=remark+' Your ruling on '+title.toLowerCase()+': '+label+'.';
 link.memory.push({turn:S.turn,delta:e.bond,text,topic:title,ruling:true});if(link.memory.length>10)link.memory.shift();
 addMemory(a,'ruling',text);addMemory(b,'ruling',text);log(remark);
}
const oldResolve=resolveEvent;
function persistentChoice(ev,i){
 const choice=ev.choices[i];if(!choice||choice.cost&&S.gold<choice.cost){log('That choice needs '+(choice?.cost||0)+' gold.');render();return}
 const w=ensure(),x=ev.axMoment,ids=x.people||[], people=courtPersons().filter(p=>ids.includes(p.axId)),a=people[0],b=people[1];
 if(x.type==='local-life'&&L){
  const res=L.resolve(S,w,currentHome(),ev,i,{log,record:W.record,hoard:W.dragonHoard,personal:namedCourtOutcome});if(!res.ok){log(res.why);render();return}
 }else if(x.type==='tarwell'){
  const ac=w.actors[currentHome()];if(i===0){W.applyRegnalName(w,currentHome(),true,BY_ID,S.turn);S.ruler.birthName=S.ruler.birthName||S.ruler.name;S.ruler.name=ac.regnalName;S.prestige+=4;S.orders.forEach(o=>o.favour=clamp(o.favour+3));S.reigns[S.reigns.length-1].name=S.ruler.name;log('The new sovereign took the name Tarkalar Tarkalarson, as prescribed by Tarwell’s tradition.');}
  else {W.applyRegnalName(w,currentHome(),false,BY_ID,S.turn);S.prestige=Math.max(0,S.prestige-4);S.orders.forEach(o=>o.favour=clamp(o.favour-3));log('The sovereign retained their own name. Tarwell’s subjects are displeased.');}
 }else if(x.type==='presaka'){
  if(i===0){S.gold-=8;S.prestige+=3;log('The court commissioned a cautious investigation of the shifting age-effects.');}
  else if(i===1){const subject=localPersons().find(p=>p!==S.ruler&&p.ageLimit!=null&&!p.deceased)||(!S.ruler.ageless?S.ruler:null);if(subject){if(subject.born!=null)subject.born-=x.years;else subject.age+=x.years;addMemory(subject,'magic','Exposure to a magical ageing effect added '+x.years+' years.');log(subject.name+' emerged '+x.years+' years older, although the season had not changed.');}else log('The ageless sovereign observed a shifting age-effect without ageing.');}
  else log('The court avoided the site of the magical age-effect.');
 }else if(x.type==='crisis'){
  const own=w.actors[currentHome()];
  if(i===0){S.gold-=18;S.orders.forEach(o=>o.favour=clamp(o.favour+15));own.unrest=clamp(own.unrest-22);own.arrears=Math.max(0,(own.arrears||0)-18);own.crises=0;log('The ruler made concessions and paid outstanding relief. The court has a chance to recover.');}
  else if(i===1){S.event=null;own.crises=0;own.unrest=clamp(own.unrest-15);startElection('The ruler relinquished authority after a crisis of confidence');if(!S.election&&!S.over)advanceTime();return;}
  else if(own.crises>=1&&own.unrest>=70&&(own.legitimacy<=30||(own.arrears||0)>=30)){S.over=true;S.event=null;log('The court withdrew support. The reign has ended after repeated warnings and unresolved crisis.');save();render();return;}
  else {own.crises=(own.crises||0)+1;own.unrest=clamp(own.unrest+8);S.orders.forEach(o=>o.favour=clamp(o.favour-5));log('The ruler rejected the court’s demands; confidence has collapsed further.');}
 }else if(x.type==='lore'||x.type==='followup'||x.type==='world-response'){
  const effect=x.effects?.[i]||{};const own=w.actors[currentHome()];
  if(effect.gold)S.gold=Math.max(0,S.gold+effect.gold);
  if(effect.prestige)S.prestige=Math.max(0,S.prestige+effect.prestige);
  if(effect.knights)S.knights=Math.max(0,S.knights+effect.knights);
  if(effect.council)S.orders.forEach(o=>o.favour=clamp(o.favour+effect.council));
  if(effect.unrest)own.unrest=clamp(own.unrest+effect.unrest);
  if(effect.relation&&x.realm&&S.realms[x.realm])S.realms[x.realm].rel=clamp(S.realms[x.realm].rel+effect.relation);
  if(effect.foreignGold&&x.realm&&w.actors[x.realm])w.actors[x.realm].gold+=effect.foreignGold;
  if(effect.follow)w.deferredLore.push({id:x.id+'-'+S.turn,after:S.turn+3+Math.floor(W.rng(w)()*4),text:effect.follow,realm:x.realm||null,source:ev.title,done:false});
  log(choice.label+'.');if(effect.follow)log('The matter may return to court later.');
 }else if(a&&b){
  const e=localPair(a,b);const past=e.memory.at(-1)?.text;
  if(i===0){if(choice.cost)S.gold-=choice.cost;e.bond=clamp(e.bond+7,-30,40);e.grievance=clamp(e.grievance-5,0,40);S.prestige+=2;}
  else if(i===1){e.bond=clamp(e.bond-5,-30,40);e.grievance=clamp(e.grievance+5,0,40);S.prestige+=1;}
  else {e.grievance=clamp(e.grievance+2,0,40);}
  const names=a.name+' and '+b.name;
  const text=i===0?names+' left your hearing on better terms.':i===1?names+' were further divided by your ruling.':names+' were left to settle the matter between themselves; their grievance was not resolved.';
  const remembered=text+' Your decision: '+choice.label.replace(/\.$/,'')+'.';
  e.memory.push({turn:S.turn,delta:i===0?7:i===1?-5:0,text:remembered,ruling:true});addMemory(a,'ruling',remembered);addMemory(b,'ruling',remembered);log(text);
 }
 w.eventMemory.push({turn:S.turn,title:ev.title,choice:choice.label,people:ids,type:x.type});
 S.event=null;advanceTime();
}
resolveEvent=function(i){
 const ev=S.event;
 if(ev?.axMoment)return persistentChoice(ev,i);
 if(ev&&ev.choices?.[i]&&(!ev.choices[i].cost||S.gold>=ev.choices[i].cost)){
  const w=ensure();w.eventMemory.push({turn:S.turn,title:ev.title,choice:ev.choices[i].label,type:'legacy'});
 }
 return oldResolve(i);
};
const oldEvent=makeEvent;
function eventCard(title,text,choices,axMoment){return {title,text,choices:choices.map(([label,cost])=>({label,cost,apply:()=>{}})),axMoment}}
makeEvent=function(){
 const w=ensure(),a=w.actors[currentHome()],rand=W.rng(w);
 const peril=W.difficulty(w,'peril');if(a&&a.legitimacy<=Math.round(38+(peril-1)*18)&&a.unrest>=Math.round(65-(peril-1)*25))return eventCard('The court has lost confidence','Repeated failures and unrest have brought your rule into question. The council is prepared to demand a change of leadership. A further refusal may cost the reign.',[['Fund immediate relief and concede (18 gold)',18],['Relinquish the throne to preserve the realm'],['Refuse the demands']],{type:'crisis'});
 if(a?.naming==='refused'&&a.unrest>=25&&!a.regnalPetition&&S.turn>3){a.regnalPetition=true;return eventCard('The name the kingdom expects','Tarwell’s guilds and court delegations object to '+S.ruler.name+' retaining their own name. Their unrest is '+a.unrest+'. Reconciliation is possible without removing the person from the throne.',[['Take the inherited name now'],['Retain the current name and weather the opposition']],{type:'tarwell'});}
 if(a?.naming==='undecided')return eventCard('The inherited name of Tarwell','Tarwell’s sovereigns traditionally assume the name Tarkalar Tarkalarson. The succession is complete, but '+S.ruler.name+' has yet to announce a regnal name. The court waits.',[['Take the name Tarkalar Tarkalarson'],['Retain the sovereign’s own name']],{type:'tarwell'});
 if(/^presaka/.test(currentHome())&&(S.turn%5===0||rand()<.10)){
  return eventCard('Where the years gather','A newly shifting patch of magical ageing has been marked near a travelled road. Scholars ask the court to investigate. It is a change in bodies, not a faster calendar.',[['Commission an investigation (8 gold)',8],['Enter the marked area with the researchers'],['Leave it undisturbed']],{type:'presaka',years:1+Math.floor(rand()*8)});
 }
 const pending=w.deferredLore.find(x=>!x.done&&x.after<=S.turn);
 if(pending&&rand()<.6){pending.done=true;return eventCard('A matter returns: '+pending.source,pending.text, [['Hear the new petition (3 gold)',3],['Stand by the earlier decision'],['Dismiss the matter']],{type:'followup',id:pending.id,realm:pending.realm,effects:[{gold:-3,council:3,relation:2},{prestige:2},{council:-2,unrest:2}]});}
 const kingdom=currentHome(),local=globalThis.AXRAN_REALM_EVENTS?.filter(e=>kingdom.startsWith(e.prefix)&&!w.loreSeen[e.id]&&(!e.requiresOriginal||a.reigns===0))||[];
 if(local.length&&(S.turn===1||rand()<.45)){
  const e=local[Math.floor(rand()*local.length)];w.loreSeen[e.id]=S.turn;
  const foreigns=Object.keys(S.realms).filter(id=>id!==kingdom&&S.realms[id].known&&e.text.toLowerCase().includes(String(BY_ID[id]?.name||'').toLowerCase())),other=foreigns[0]||null;
  return eventCard(e.title,e.text,e.opts.map(x=>[x.label,x.gold<0?-x.gold:undefined]),{type:'lore',id:e.id,realm:other,effects:e.opts});
 }
 const heard=w.events.filter(e=>e.important&&['war declaration','conquest','vassalage','independence','succession','foreign inheritance','wedding','council feud','age magic','dynastic ambition','deposition'].includes(e.kind)&&e.turn>=S.turn-3&&e.actor!==kingdom&&e.target!==kingdom&&(S.realms[e.actor]?.known||S.realms[e.target]?.known)&&!w.loreSeen['event-'+e.id]&&S.turn-(w.loreSeen['dispatch-'+e.actor+'-'+e.kind]||-99)>=12).slice(-8);
 if(heard.length&&rand()<.22){
  const e=heard[Math.floor(rand()*heard.length)];w.loreSeen['event-'+e.id]=S.turn;w.loreSeen['dispatch-'+e.actor+'-'+e.kind]=S.turn;
  const id=S.realms[e.actor]?.known?e.actor:e.target;
  const labels={'war declaration':'War proclaimed by','conquest':'A territorial upheaval in','vassalage':'A court swears fealty in','independence':'Independence won in','succession':'A crown passes in','foreign inheritance':'An inheritance crosses borders in','wedding':'A dynastic wedding in','council feud':'A divided council in','age magic':'Strange magic reported in','dynastic ambition':'A family ambition fulfilled in','deposition':'A ruler displaced in'};return eventCard((labels[e.kind]||'Reports from')+' '+desc(id),e.detail+' Your court has heard the dispatch and must consider its implications.',[['Send support and an envoy (8 gold)',8],['Seek clarification from the envoy'],['Observe without intervening']],{type:'world-response',id:'foreign-'+e.id,realm:id,effects:[{gold:-8,foreignGold:6,relation:6,prestige:2,follow:'The foreign court has acknowledged your support after the earlier dispatch.'},{relation:3,follow:'An envoy has returned with further news about the earlier dispatch.'},{}]});
 }
 const list=activeCourt(),by=Object.fromEntries(list.map(p=>[p.axId,p]));
 const phase=e=>e.bond<=-10||e.grievance>=15?'conflict':e.bond>=12&&e.grievance<10?'friendship':e.bond>=2&&e.grievance>0?'reconciliation':null;
 const eligible=Object.values(w.courtLinks).filter(e=>by[e.a]&&by[e.b]&&e.encounters>=2&&phase(e)&&phase(e)!==e.lastStage&&S.turn-(e.lastEvent||0)>8);
 const choice=eligible.length&&rand()<.38?eligible.sort((a,b)=>Math.abs(b.bond)+b.grievance-Math.abs(a.bond)-a.grievance)[0]:null;
 if(choice){
  const p=by[choice.a],q=by[choice.b];choice.lastEvent=S.turn;choice.lastStage=phase(choice);
  const current=choice.memory.slice().reverse().find(m=>m.topic),earlier=choice.memory.slice().reverse().find(m=>m.ruling);
  const topic=current?.topic||courtTopic(p,q,choice),recent=current?.text||'Their earlier dealings concern '+topic+'.';
  const conflict=choice.bond<0||choice.grievance>12,repair=choice.lastStage==='reconciliation';
  const title=repair?p.name+' and '+q.name+' revisit an old quarrel':conflict?p.name+' and '+q.name+' at odds':p.name+' and '+q.name+' find common cause';
  const text=recent+(earlier?' In an earlier hearing: '+earlier.text:'')+' '+(repair?p.name+' has approached '+q.name+' about their earlier disagreement.':conflict?p.name+' asks you to decide the matter, while '+q.name+' would rather settle it privately.':p.name+' and '+q.name+' ask you to recognise their shared efforts.');
  const choices=repair?[['Give both time for reconciliation (4 gold)',4],['Endorse '+p.name+'’s position alone'],['Let them seek their own settlement']]:conflict?[['Hear both and seek a settlement (4 gold)',4],['Rule for '+p.name],['Decline to intervene']]:[['Recognise their shared efforts (4 gold)',4],['Credit '+p.name+' alone'],['Leave their efforts unrecognised']];
  return eventCard(title,text,choices,{type:'court',people:[p.axId,q.axId]});
 }
 if(L&&currentHome()!==KUL)return L.make(S,w,currentHome(),BY_ID,{G,rand,warFor:W.warFor,court:list});
 if(L&&currentHome()===KUL&&rand()<.62){const local=L.make(S,w,currentHome(),BY_ID,{G,rand,warFor:W.warFor,court:list,varietyOnly:true});if(local)return local;}
 return oldEvent();
};
function notifyWorld(w, notices){
 for(const n of notices){
  const id=n.actor,r=S.realms[id];if(!r)continue;
  if(n.kind==='alliance'||n.kind==='betrothal'){
   if(S.offers.length<3&&!S.offers.some(o=>o.realm===id)&&!(n.kind==='betrothal'&&(S.house.betrothal||S.house.spouse))){S.offers.push({realm:id,kind:n.kind});log(n.detail);}
  }else if(n.kind==='pressure'){
   if(!S.disputes.some(d=>d.realm===id)&&S.disputes.length<1){S.disputes.push({realm:id,started:S.turn,seasons:0,source:'world'});log(n.detail+' The demand is now a diplomatic dispute.');}
   else log(n.detail);
  }else if(n.kind==='envoy'||n.kind==='campaign'||n.kind==='activity'||n.kind==='dynastic inheritance'||n.kind==='intrigue'){log(n.detail);}
  w.worldNotices.push({turn:S.turn,...n});
 }
 if(w.worldNotices.length>80)w.worldNotices.splice(0,w.worldNotices.length-80);
}
const oldSell=sellHorses;
sellHorses=function(){const w=ensure(),id=currentHome();if(!canAct())return;if(!Trade)return oldSell();
 W.syncPlayer(w,id,S,BY_ID,S.turn,false);
 const q=Trade.bestSale(w,id,BY_ID,providers,W,S.turn);
 const res=q?.ok&&q.net>=4?Trade.sell(w,id,q.buyer,q.kind,BY_ID,providers,W,S.turn,W.rng(w),q.qty):Trade.collectDues(w,id,BY_ID,providers,W,S.turn);
 if(!res.ok){log(res.why);render();return}
 spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);log(res.detail);globalThis.axranCharacterPlayer?.mark?.('trade');finishAction();
};
let tradeSelection={};
function tradeHtml(w,id){return Trade?Trade.panel(w,id,BY_ID,providers,W,S.turn,canAct(),tradeSelection):'';}
function bindTrade(){
 const mode=document.querySelector('#ax-trade-mode'),good=document.querySelector('#ax-trade-good'),partner=document.querySelector('#ax-trade-partner'),qty=document.querySelector('#ax-trade-qty');
 const remember=()=>{tradeSelection={mode:mode?.value,good:good?.value,partner:partner?.value,qty:Number(qty?.value)||3};}
 if(mode)mode.onchange=()=>{tradeSelection={mode:mode.value};render()};
 if(good)good.onchange=()=>{remember();tradeSelection.partner=null;render()};
 if(partner)partner.onchange=()=>{remember();render()};
 if(qty)qty.onchange=()=>{remember();render()};
 const perform=(act,extra)=>{if(!Trade||!canAct())return;remember();const w=ensure(),id=currentHome(),t=S.turn;W.syncPlayer(w,id,S,BY_ID,t,false);let res;
  if(act==='shipment')res=tradeSelection.mode==='import'?Trade.purchase(w,id,tradeSelection.partner,tradeSelection.good,BY_ID,providers,W,t,W.rng(w),tradeSelection.qty):Trade.sell(w,id,tradeSelection.partner,tradeSelection.good,BY_ID,providers,W,t,W.rng(w),tradeSelection.qty);
  else if(act==='charter')res=Trade.charter(w,id,tradeSelection.partner,tradeSelection.good,BY_ID,providers,W,t);
  else if(act==='dues')res=Trade.collectDues(w,id,BY_ID,providers,W,t);
  else if(act==='patron')res=Trade.patronize(w,id,BY_ID,providers,W,t);
  else if(act==='policy')res=Trade.setPolicy(w,id,extra,BY_ID,providers,W,t);
  else if(act==='revoke')res=Trade.revoke(w,id,extra,BY_ID,W,t);
  if(!res?.ok){log(res?.why||'The market action is unavailable.');render();return}
  spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);log(res.detail);globalThis.axranCharacterPlayer?.mark?.('trade');finishAction();
 };
 document.querySelectorAll('[data-ax-trade-act]').forEach(b=>b.onclick=()=>perform(b.dataset.axTradeAct));
 document.querySelectorAll('[data-ax-trade-policy]').forEach(b=>b.onclick=()=>perform('policy',b.dataset.axTradePolicy));
 document.querySelectorAll('[data-ax-trade-revoke]').forEach(b=>b.onclick=()=>perform('revoke',b.dataset.axTradeRevoke));
}
// Formal diplomacy toward or from the ancient Deywek clan polity requires generational consultation.
function consultSlowTreaty(id,kind){
 if(!G||!canAct()||!BY_ID[id])return false;
 const w=ensure(),home=currentHome();W.syncPlayer(w,home,S,BY_ID,S.turn,false);
 const a=w.actors[home],b=w.actors[id];if(!a?.active||!b?.active)return false;
 const e=W.relation(w,home,id,BY_ID);const q=G.treatyReview(w,a,b,e,kind,BY_ID,S.turn);
 if(q.ok)return false;
 S.actionsLeft--;e.knowledge=true;S.realms[id].known=true;W.remember(w,S.turn,e,'formal negotiation',q.detail);W.record(w,S.turn,home,'formal negotiation',id,q.detail,true);log(q.detail);finishAction();return true;
}
const oldPeaceFamilyMarriage=marryChild;
marryChild=function(kind,i,id){const p=kind==='ward'?S.wards[i]:houseMembers()[i];if(p?.peaceHostage||p?.dynastyPartner){log('This person is already bound by a political custody or marriage agreement.');render();return;}return oldPeaceFamilyMarriage(kind,i,id)};
const oldPeacePositionCandidates=positionCandidates;
positionCandidates=function(){return oldPeacePositionCandidates().filter(x=>!x.p?.peaceHostage)};
const oldPeaceKnight=knightChild;
knightChild=function(kind,i,order){const p=kind==='ward'?S.wards[i]:houseMembers()[i];if(p?.peaceHostage){log('This member cannot serve while held under a peace treaty.');render();return;}return oldPeaceKnight(kind,i,order)};
const oldPeaceHoldings=holdingsChild;
holdingsChild=function(i){if(houseMembers()[i]?.peaceHostage){log('This member is held under a peace treaty.');render();return;}return oldPeaceHoldings(i)};
const oldPeaceStand=standForCouncil;
standForCouncil=function(i,on){if(houseMembers()[i]?.peaceHostage){log('A hostage cannot stand for office.');render();return;}return oldPeaceStand(i,on)};
const oldAllianceGov=proposeAlliance;
proposeAlliance=function(id){if(consultSlowTreaty(id,'alliance'))return;return oldAllianceGov(id)};
const oldBetrothalGov=offerBetrothal;
offerBetrothal=function(id){const w=ensure(),home=currentHome();if(!BY_ID[id]||id===home||!w.actors[id]?.active||S.ruler.collectiveOffice||w.actors[id]?.ruler?.collectiveOffice){log('Neither a governing body nor an absent sovereign can enter a personal betrothal.');render();return;}if(consultSlowTreaty(id,'betrothal'))return;return oldBetrothalGov(id)};
const oldAdvance=advanceTime;
advanceTime=function(){
 const w=ensure(),home=currentHome();if(L)L.tick(S,w,home,S.turn,{log,record:W.record,hoard:W.dragonHoard});W.syncPlayer(w,home,S,BY_ID,S.turn,true);
 courtTick();
 const result=W.step(w,BY_ID,home,S.turn,providers,{noticeLimit:2,playerMarriageAvailable:!S.house.spouse&&!S.house.betrothal});
 const live=w.actors[home];if(w.opranaNotice&&home==='oprana-nation-under-songs'){log(w.opranaNotice);delete w.opranaNotice;}for(const e of w.events.filter(e=>e.turn===S.turn&&((e.actor===home&&['equipment delivery','equipment estate'].includes(e.kind))||(e.target===home&&e.kind==='equipment gift'))))log(e.detail);S.gold=live.gold;S.knights=live.knights;S.prestige=live.prestige;A?.applyPlayerEffects(live,S);if(w.mysteryPlayerFavour){S.orders.forEach(o=>o.favour=clamp(o.favour+w.mysteryPlayerFavour));w.mysteryPlayerFavour=0;}if(w.culturePlayerFavour){S.orders.forEach(o=>o.favour=clamp(o.favour+w.culturePlayerFavour));w.culturePlayerFavour=0;}if(w.governmentPlayerFavour){S.orders.forEach(o=>o.favour=clamp(o.favour+w.governmentPlayerFavour));log('The realm’s governing institutions assessed the year: court favour '+(w.governmentPlayerFavour>0?'+':'')+w.governmentPlayerFavour+'.');w.governmentPlayerFavour=0;}
 W.project(w,home,S,BY_ID);notifyWorld(w,result.notifications);if(live.annexedBy){S.over=true;log('Your realm has been conquered by '+desc(live.controller)+'. The chronicle remains available.');save();render();return;}
 if(w.actors[home].naming==='refused'){
  S.orders.forEach(o=>o.favour=clamp(o.favour-2));S.prestige=Math.max(0,S.prestige-1);
  if(S.turn%4===0)log('The dispute over Tarwell’s regnal name persists. Legitimacy is falling; unrest is '+w.actors[home].unrest+'.');
 }
 const result0=oldAdvance();
 const holdingBonus=W.taxIncome(w,home)-RULES.income;S.gold=Math.max(0,S.gold+holdingBonus);if(holdingBonus)log('Realm size and developed holdings adjusted the season’s income by '+holdingBonus+' gold.');
 const upkeep=Math.max(1,Math.round((W.armyUpkeep(Object.assign(w.actors[home],{knights:S.knights}),BY_ID[home])+W.courtUpkeep(w.actors[home]))*W.difficulty(w,'pressure')));const shortfall=Math.max(0,upkeep-S.gold);S.gold=Math.max(0,S.gold-upkeep);Trade?.consumeUpkeep(w.actors[home]);log('The realm’s forces and court cost '+upkeep+' gold to maintain this season.');
 if(shortfall>0){const own=w.actors[home];own.arrears=(own.arrears||0)+shortfall;own.unrest=clamp(own.unrest+Math.min(12,shortfall+4));S.orders.forEach(o=>o.favour=clamp(o.favour-4));const loss=Math.max(1,Math.ceil(shortfall/2));S.knights=Math.max(0,S.knights-loss);log('Unpaid upkeep caused desertion and increased unrest.');}else{const own=w.actors[home];const payment=Math.min(own.arrears||0,Math.max(0,S.gold-15),10);if(payment){S.gold-=payment;own.arrears-=payment;log('The court paid '+payment+' gold toward arrears.');}if(councilUnity()>=60&&S.gold>=10)own.unrest=clamp(own.unrest-3);}save();render();return result0;
};
function retireAge(p){const a=W.ageProfile(ancestryName(p));return a.noNaturalDeath?Infinity:Math.round((a.old||65)*1.23)}
// Replaces the fixed human-age mortality roll while preserving the original year's obligations.
yearEnd=function(){
 const w=ensure();const own=w.actors[currentHome()];if(W.holdingData(own).academy)S.orders.forEach(o=>o.favour=clamp(o.favour+Math.min(3,W.holdingData(own).academy)));const p=localAge(S.ruler);if(p.immortalButAges||!p.ageless&&!W.ageProfile(p.ancestry).noNaturalDeath)p.age++;
 for(const o of S.orders)o.headAge++;
 const ap=W.ageProfile(p.ancestry);if(S.house.spouse&&S.house.children.length<4&&!ap.noNaturalDeath&&!ap.lifespanUnrecorded&&p.age<retireAge(p)&&rnd()<Math.max(.035,.45*35/Math.max(35,ap.middle||35))){
  const child=genPerson(0,{from:currentHome(),born:S.year,ancestry:W.childAncestry(p.ancestry,ancestryName(S.house.spouse),rnd)});child.born=S.year;child.age=0;localAge(child);
  M?.inherit(child,[p,S.house.spouse],S.turn);S.house.children.push(child);if(G?.twinInfo(BY_ID[currentHome()])&&S.house.children.length<4){child.twinGroup='twins-'+child.axId;const twin=genPerson(0,{from:currentHome(),born:S.year,ancestry:ancestryName(child)});twin.born=S.year;twin.age=0;twin.twinGroup=child.twinGroup;localAge(twin);M?.inherit(twin,[p,S.house.spouse],S.turn);S.house.children.push(twin);log('Twin '+twin.name+' was born alongside '+child.name+'.');}log('A child, '+child.name+', was born to the ruling house.');
 }
 checkOrderHeads();
 const people=[...houseMembers(),...(S.house.kin||[]),...(S.wards||[]),...(S.courtiers||[]),...(S.candidates||[]),S.house.spouse].filter(Boolean);
 for(const person of [...new Set(people)]){
  localAge(person);
  if(person.born==null&&person.age!=null&&!W.ageProfile(person.ancestry).noNaturalDeath)person.age++;
  if(personAge(person)===politicalAdult(person)&&!person.grownNoted){person.grownNoted=true;log(person.name+' reached the age of majority.');}
  if(person.ageLimit!=null&&personAge(person)>=person.ageLimit)person.deceased=true;
 }
 // The world calendar skips the player actor, so its actual recurring council
 // must age here alongside the ruler and family, once per year.
 for(const m of (own.council||[]).slice()){
  if(m.alive===false)continue;
  m.axId=m.axId||'world-'+m.id;
  if(!W.ageProfile(m.ancestry).noNaturalDeath)m.age++;
  if(m.limit!=null&&m.age>=m.limit){
   m.alive=false;m.deceased=true;
   if(!w.localArchive.some(x=>x.axId===m.axId))w.localArchive.push({...m,died:S.year});
   own.former.push({...m,until:S.turn});
   const i=own.council.indexOf(m);
   own.council[i]={...W.makePerson(w,BY_ID[currentHome()],W.rng(w),{role:m.role},providers),loyalty:50,resentment:0};
   log(m.name+' died of old age. '+own.council[i].name+' took up the vacant office.');
  }
 }
 const archive=people.filter(x=>x.deceased);for(const x of archive)if(!w.localArchive.some(y=>y.axId===x.axId)){w.localArchive.push({...x,died:S.year});log(x.name+' died of old age.');}
 const alive=x=>!x.deceased;
 S.house.children=S.house.children.filter(alive);S.house.siblings=(S.house.siblings||[]).filter(alive);S.house.kin=(S.house.kin||[]).filter(alive);S.wards=(S.wards||[]).filter(alive);S.courtiers=(S.courtiers||[]).filter(alive);S.candidates=S.candidates.filter(alive);
 if(S.house.spouse?.deceased)S.house.spouse=null;
 for(const [k,x] of Object.entries(S.positions||{}))if(x?.deceased||archive.some(z=>z.name===x?.name))delete S.positions[k];
 if(S.positions.steward){const g=Math.round(skill(S.positions.steward,'stewardship')/2);S.gold+=g;log('The Steward improved the year’s accounts by '+g+' gold.');}
 if(roadSafety()>=65){S.gold+=4;log('Safe roads brought traders to the realm: 4 gold.');}
 const country=BY_ID[currentHome()],succ=country.succession?.label||'';
 if(Special.handles(country)){W.syncPlayer(w,currentHome(),S,BY_ID,S.turn,false);const challenge=Special.annual(w,own,country,{ageProfile:W.ageProfile,record:W.record},W.rng(w));if(challenge)return challenge.reason;}
 if(G?.termDue(own,country,w.turn))return G.mode(country)==='lottery'?'The yearly lottery chose new figurehead nobles':'The regular constitutional selection is due';
 if(/lottery/i.test(succ))return 'The yearly lottery chose new figurehead nobles';
 if(p.ageless||W.ageProfile(p.ancestry).noNaturalDeath||G&&!G.canOrdinaryAge(own,country))return false;
 if(p.ageLimit!=null&&p.age>=p.ageLimit||rnd()<.006+(globalThis.AxranCharacter?.mortality(p)||0))return p.name+' has died at '+p.age;
 if(currentHome()===KUL&&p.age>=retireAge(p))return p.name+' has reached the election age';
 if(currentHome()===KUL&&p.age===retireAge(p)-3)log('The council has begun weighing candidates for the coming election.');
 return false;
};
const Special=globalThis.AxranSpecialSuccession;
const oldStartElection=startElection;
startElection=function(reason){
 const home=currentHome(),w=ensure(),c=BY_ID[home];
 if(home===KUL)return oldStartElection(reason);
 const old=S.ruler,law=c.succession?.lore?c.succession.label:G?.profile(c).title||'Succession',mode=G?.mode(c)||D?.law(c);
 if(old.ageless&&!w.actors[home].specialSuccession?.pending&&!G?.termDue(w.actors[home],c,w.turn)){log(old.name+' returned to court in a new form.');return;}
 w.localArchive.push({...old,retiredOrDied:S.year,reason});
 S.reigns[S.reigns.length-1].to=S.year;
 let next=null,specialChoice=null;
 if(Special.handles(c)){const own=w.actors[home];W.syncPlayer(w,home,S,BY_ID,S.turn,false);specialChoice=Special.choose(w,own,c,{ageProfile:W.ageProfile,record:W.record},W.rng(w));if(specialChoice){const person=specialChoice.person,seat=person.role,wasCouncil=own.council.some(x=>x.id===person.id),chosen=D.transferHeir(w,own,specialChoice,BY_ID,W.record);if(chosen){own.house.kin=own.house.kin||[];if(!own.house.kin.some(x=>x.id===chosen.id))own.house.kin.push(chosen);const previous=localPersons().find(x=>x.dynId===chosen.id&&!x.deceased);next=previous||{...chosen,dynId:chosen.id,dynastyData:chosen.dynasty,ageLimit:chosen.limit};if(previous)previous.dynastyData=chosen.dynasty;if(wasCouncil)own.council.push({...W.makePerson(w,c,W.rng(w),{role:seat},providers),loyalty:50,resentment:0});}}for(const x of localPersons()){if([...(own.council||[]),...(own.house?.children||[]),...(own.house?.siblings||[]),...(own.house?.kin||[])].some(y=>y.id===x.dynId&&y.alive===false))x.deceased=true;}S.house.children=S.house.children.filter(x=>!x.deceased);S.house.siblings=(S.house.siblings||[]).filter(x=>!x.deceased);Special.prune(w,own,c,role=>({...W.makePerson(w,c,W.rng(w),{role},providers),loyalty:50,resentment:0}));}
 else if(/lottery/i.test(law)){next=genPerson(25,{from:home});next.name='The figurehead nobles drawn by lot';}
 else if(mode==='elective'){
  const own=w.actors[home],profile=G?.profile(c),options=activeCourt();
  const local=options.slice().sort((a,b)=>G?G.scoreCandidate({...b,age:personAge(b)},profile)-G.scoreCandidate({...a,age:personAge(a)},profile):skill(b,'diplomacy')+skill(b,'martial')-skill(a,'diplomacy')-skill(a,'martial'))[0];
  const worldCandidate=G?.pickSuccessor(own,c,W.ageProfile,W.rng(w));
  if(worldCandidate&&(!local||G.scoreCandidate(worldCandidate,profile)>G.scoreCandidate({...local,age:personAge(local)},profile))){
   const seat=worldCandidate.role,chosen=D?.transferHeir(w,own,{person:worldCandidate,source:home,kind:'selected office successor'},BY_ID,W.record);
   if(chosen){next={...chosen,dynId:chosen.id,dynastyData:chosen.dynasty,ageLimit:chosen.limit};own.council.push({...W.makePerson(w,c,W.rng(w),{role:seat},providers),loyalty:50,resentment:0});}
  }else next=local;
 }else {
  W.syncPlayer(w,home,S,BY_ID,S.turn,false);
  const selection=D?.chooseHeir(w,w.actors[home],c,W.ageProfile);
  if(selection){const p=selection.person;next=localPersons().find(x=>x.dynId===p.id&&!x.deceased)||null;
   if(!next){const inherited=D.transferHeir(w,w.actors[home],selection,BY_ID,W.record);if(inherited)next={...inherited,dynId:inherited.id,dynastyData:inherited.dynasty,age:inherited.age,ageLimit:inherited.limit};}
  }
  if(!next&&D?.law(c)!=='appointed')next=(S.house.children||[]).filter(x=>!x.marriedAway&&!x.deceased&&!x.peaceHostage).sort((a,b)=>personAge(b)-personAge(a))[0];
 }
 if(!next)next=genPerson(29,{from:home});
 const age=personAge(next);S.ruler={...next,age,since:S.year,order:null};delete S.ruler.born;
 if(age<politicalAdult(next))S.ruler.regency=true;
 S.house.children=S.house.children.filter(x=>x!==next);S.house.siblings=(S.house.siblings||[]).filter(x=>x!==next);S.courtiers=(S.courtiers||[]).filter(x=>x!==next);S.wards=S.wards.filter(x=>x!==next);S.candidates=S.candidates.filter(x=>x!==next);
 if(Special.handles(c))Special.preserveLocalHouse(S,old,next,reason,home);else {S.house.spouse=null;S.house.betrothal=null;}S.election=null;
 S.reigns.push({name:S.ruler.name,from:S.year,to:null,how:law+(S.ruler.regency?' · regency':'')});
 W.syncPlayer(w,home,S,BY_ID,S.turn,false);G?.afterSuccession(w,w.actors[home],c,old,w.actors[home].ruler,W.record);Special.after(w,w.actors[home],c,w.actors[home].ruler,specialChoice,W.record);S.ruler.name=w.actors[home].ruler.name;S.reigns[S.reigns.length-1].name=S.ruler.name;
 if(w.actors[home].regnalName){w.actors[home].naming='undecided';w.actors[home].regnalPetition=false;}
 log(reason+'. '+S.ruler.name+' succeeds to '+desc(home)+' ('+law+').');
 save();render();
};
const oldResolveElection=resolveElection;
resolveElection=function(id){const prev=S.ruler,prior=S.candidates.find(x=>x.order===id);oldResolveElection(id);if(S.ruler!==prev){const w=ensure();w.localArchive.push({...prev,retiredOrDied:S.year});S.ruler.ancestry=prior?.ancestry||prior?.npc?.ancestry||'Unrecorded';S.ruler.age=Math.max(politicalAdult(S.ruler)+5,S.ruler.age);delete S.ruler.ageLimit;localAge(S.ruler);save();render();}};
function badge(s){return '<span class="tag">'+esc(s)+'</span>'}
const profileHelp={
 imperial:'A polity styled as an empire. Its exact authority and inheritance depend on its government; the separate Overlord and Expansionist traits determine outward pressure.',
 kingdom:'A crowned realm, including a duchy or principality. Its specific succession law determines who can rule; this broad form does not turn a duchy into a kingdom.',
 elective:'The crown or office is selected by election, contest or another non-hereditary procedure. Review its succession rule before choosing an heir.',
 republic:'Power is exercised through public offices or assemblies rather than automatically inherited through a royal bloodline. See the realm’s specific succession law.',
 oligarchy:'A council, leading families or other limited group shares governing authority. Succession follows the local institution.',
 theocracy:'Religious authority is part of government. The local succession rule identifies who can take office.',
 tribal:'Clans or chiefs organize government; the exact way a leader is chosen varies by realm.',
 corporate:'A commercial corporation or wealthy elite governs the polity; government and succession list its actual governing mechanism.',
 overlord:'Its government or history claims authority over subjects. Foreign courts with this posture apply more pressure to other realms.',
 isolationist:'Usually avoids foreign contact. Its AI sends fewer envoys, marriage offers and alliances, and favours internal court work.',
 defensive:'Prefers protecting its borders; its AI trains forces more often.',
 expansionist:'Seeks more territory or authority; its AI trains forces, pressures neighbours and pursues campaigns more readily.',
 mercantile:'Prioritizes commerce. Its AI favours trade, realm investments and envoys; it is more likely to develop market towns.',
 militant:'Favours forces, tournaments and assertive diplomacy, and is more likely to escalate rivalries.',
 peaceful:'Ordinarily avoids campaigns and applies much less military pressure; its AI favours envoys and court work instead.',
 honourable:'Applies less coercive diplomatic pressure. This does not make a realm incapable of war.',
 dishonourable:'More likely to exert coercive pressure and pursue intrigue, particularly under an ambitious ruler.',
 devout:'Religious observance is important. Its AI favours festivals; specific faith and culture policies can be consulted separately.',
 arcane:'Magic and scholarship are prominent in the realm. Its AI favours academies; magic-related activities depend on its local profile.',
 demonic:'The setting identifies fiendish worship or influence here. Specific faith and culture determine applicable actions.',
 'sun worship':'Griemat venerates the sun. Its exact beliefs and institutions are documented in the realm account and faith panel.',
 agrarian:'Agriculture matters to its economy. Its AI favours developing agricultural estates.',
 maritime:'Sea trade, fishing or seafaring are significant exports. Check goods and routes for current trading opportunities.',
 industrial:'Production and industry are recorded in the realm’s economy. Check actual realm traditions, holdings and exports for benefits.',
 craft:'Artisan goods are important; look at its listed exports for what can be traded.',
 mercenary:'Exports hired forces. A free mercenary court can contract them to a patron when it has enough troops and the patron can pay.',
 'ceremonial rivalry':'The Grand Stalemate is driven by formal contests. Its special contests let competing courts gain standing without necessarily waging war.',
 reunification:'The Bastion aims to reunify Axran. Its AI behaviour favours diplomacy, military preparation and outward pressure.'
};
function profileBadge(label){const description=profileHelp[label]||'See the realm account and active policies for details.';return '<button type="button" class="tag ax-profile-badge" data-profile-help="'+esc(description)+'" title="'+esc(description)+'" aria-expanded="false">'+esc(label)+' <span aria-hidden="true">ⓘ</span></button>';}
function bindProfileHelp(){document.querySelectorAll('[data-profile-help]').forEach(b=>b.onclick=()=>{const line=b.parentElement.querySelector('.ax-profile-explanation');if(!line)return;const open=b.getAttribute('aria-expanded')==='true';b.parentElement.querySelectorAll('[data-profile-help]').forEach(x=>x.setAttribute('aria-expanded','false'));b.setAttribute('aria-expanded',String(!open));line.hidden=open;line.textContent=open?'':b.dataset.profileHelp;})}
function showProfile(a){return (G?'<p><b>Government:</b> '+esc(G.profile(BY_ID[a.id]).government)+' · '+esc(G.profile(BY_ID[a.id]).title)+'</p><p class="note">'+esc(G.ruleText(BY_ID[a.id]))+'</p>':'')+(['form','standing','ambition','temper','outlook','economy'].map(k=>a.profile[k].length?'<div><b>'+esc(({form:'Political form',standing:'Foreign posture',ambition:'Aims',temper:'Disposition',outlook:'Beliefs',economy:'Livelihoods'})[k])+'</b> '+a.profile[k].map(profileBadge).join('')+'<p class="note ax-profile-explanation" hidden></p></div>':'').join('')||'<p class="note">The character of this polity is little known.</p>')}
const newArt=globalThis.AXRAN_ART;
function displayAncestry(value){const s=String(value||'');return /^unrecorded$/i.test(s)?'Ancestry undisclosed':s.replace(/ \(unrecorded\)$/i,'');} function ageText(p){return p.collectiveOffice?'Age not applicable':p.unknownAge?'Age uncertain':(p.ageMinimum?'at least ':'')+p.age+' years'}
function identityBasisHtml(p){return p?.heritage?'<p><b>Heritage:</b> '+esc(p.heritage)+'</p>':'';}
function artFor(p,id,reign=0){if(!newArt||!p)return null;return newArt.namedRuler(id,p,reign)||newArt.portrait(p,{realmId:id,stage:personAge(p)<politicalAdult(p)?'child':W.stagedAge({ancestry:ancestryName(p),age:personAge(p)})})}
function artHtml(p,id,reign=0,cls='ax-person-art'){const a=artFor(p,id,reign);return a?'<img class="'+cls+'" src="'+esc(a.file)+'" alt="'+esc(p.name)+'" loading="lazy"'+(a.variantStyle?' data-ax-portrait-variant="'+a.variantId+'" style="'+a.variantStyle+'"':'')+'>':'<span class="'+cls+' ax-blank-portrait" aria-label="Unillustrated character">'+esc(String(p?.name||'?').slice(0,1))+'</span>'}
const oldLineArt=personLine;
personLine=function(p){const html=oldLineArt(p);if(!p||!S?.world)return html;const id=p.home||currentHome();const reign=p===S.ruler?Math.max(0,S.reigns.length-1):999;let pic=artHtml(p,id,reign,'ax-inline-portrait');return html.replace(/<span class="sqport[^"]*"[^>]*><\/span>/,pic)+(M?.personBadge(p,esc,true)||'')};
const oldEventArt=eventHtml;
eventHtml=function(){const html=oldEventArt();if(!S.event||!newArt)return html;const title=(S.event.title+' '+S.event.text).toLowerCase();let type=/age|magic|curse|rock-wurm|deisom/.test(title)?'magical-oddity':/feast|tournament|bread|loaf|yeast/.test(title)?'feast':/merchant|wheat|industry|mill|trade|caravan/.test(title)?'market':/temple|order|vow|apsu|pilgrim/.test(title)?'monastery':'diplomacy';const scene=newArt.scene(type);const file=typeof scene==='string'?scene:scene?.file;return file?html.replace(/(<div class="eventart" style="background-image:url\()[^)]+/,'$1'+esc(file)):html;};
const priorEventCast=eventHtml;
eventHtml=function(){
 const html=priorEventCast(),ids=S.event?.axMoment?.people||[];
 if(ids.length!==2)return html;
 const cast=ids.map(id=>courtPersons().find(p=>p.axId===id));
 if(cast.some(x=>!x))return html;
 const link=S.world.courtLinks?.[ids.slice().sort().join('|')];
 const tie=link?.grievance>=15||link?.bond<=-10?'Estranged':link?.grievance>=8?'Strained':link?.bond>=12?'Friends':link?.bond>=2?'On good terms':'Acquainted';
 const strip='<div class="ax-event-cast" aria-label="People involved"><div class="ax-event-cast-people">'+cast.map(p=>'<button type="button" class="ax-event-cast-person" data-ax-person-focus="'+esc(p.axId)+'" title="Read this person’s history">'+artHtml(p,currentHome(),999,'ax-event-person-portrait')+'<div><b>'+esc(p.name)+'</b><small>'+esc(courtRoleLabel(p))+'</small><span>'+esc((p.traits||[]).join(' · '))+'</span></div></button>').join('')+'</div><small class="ax-event-tie">Their relationship: '+esc(tie)+'</small></div>';
 return html.replace('class="card event"','class="card event named-event"').replace('</p><button class="choice"','</p>'+strip+'<button class="choice"');
};
function publicBrief(a){const p=a?.ruler;if(!p)return '';return '<div class="ax-actor-header">'+artHtml(p,a.id,a.reigns,'ax-ruler-art')+'</div><p><b>'+esc(p.name)+'</b> · '+esc(p.collectiveOffice?'Governing body':[displayAncestry(p.ancestry),p.animalForm,ageText(p)].filter(Boolean).join(' · '))+'</p>' +identityBasisHtml(p)+showProfile(a)+'<p><b>Military tradition:</b> '+esc(W.armyProfile(BY_ID[a.id]).title)+'</p>'+(Faith?Faith.brief(a,BY_ID[a.id]):'')+(Soc?Soc.brief(ensure(),a,currentHome()):'')+'<p class="note">Send an envoy to learn more of their affairs.</p>'}
function foreignMilitaryBrief(a){const c=BY_ID[a.id],pr=W.armyProfile(c),d=W.armyData(a,c),trad=W.realmTraditions(a.id);return (trad?'<p class="note"><b>'+esc(trad.label)+'</b> · '+esc(trad.note)+'</p>':'')+ '<p><b>'+esc(pr.title)+'</b><br>'+Object.entries(d.units).filter(([k,n])=>n>0).map(([k,n])=>esc(pr.unitNames?.[k]||W.UNIT_TYPES[k].name)+' '+n).join(' · ')+'</p>'}
function actorBrief(a){
 const p=a.ruler;
 if(!a.active)return '<p class="note">'+esc(politicalStatus(ensure(),a.id))+'</p>';
 return '<div class="ax-actor-header">'+artHtml(p,a.id,a.reigns,'ax-ruler-art')+'</div><div class="kv"><div>Current ruler</div><div>'+esc(p.name)+'</div><div>'+esc(p.collectiveOffice?'Administration':'Ancestry')+'</div><div>'+esc(p.collectiveOffice?'Governing body':displayAncestry(p.ancestry))+(p.unknownAge?'':' · '+esc(W.stagedAge(p)))+' · '+esc(ageText(p))+'</div><div>Ruler’s traits</div><div>'+p.traits.map(badge).join('')+'</div><div>Treasury</div><div>'+a.gold+' gold</div>'+(a.arrears?'<div>Unpaid obligations</div><div>'+a.arrears+' gold arrears</div>':'')+(a.budgetLast?.short?'<div>Latest deficit</div><div>'+a.budgetLast.short+' gold unpaid; '+a.budgetLast.deserted+' forces deserted</div>':'')+'<div>Forces</div><div>'+a.knights+'</div><div>Legitimacy / unrest</div><div>'+a.legitimacy+' / '+a.unrest+'</div><div>Last season</div><div>'+(a.lastActions.length?a.lastActions.map(x=>'<p class="note">'+esc(x.detail||x.kind)+'</p>').join(''):'No recent dispatches')+'</div></div>'+identityBasisHtml(p)+PM.card(a,p,esc)+showProfile(a)+foreignMilitaryBrief(a)+(Faith?Faith.brief(a,BY_ID[a.id]):'')+(Soc?Soc.brief(ensure(),a,currentHome()):'')+(globalThis.AxranCharacter?'<p class="note">Lifestyle: '+esc(globalThis.AxranCharacter.LABELS[globalThis.AxranCharacter.ensure(p).focus])+' · Health '+globalThis.AxranCharacter.ensure(p).health+' · Stress '+globalThis.AxranCharacter.ensure(p).stress+'</p>':'');
}
let selectedCampaignTarget=null;
const polityName=id=>BY_ID[id]?.name||id;
function politicalStatus(w,id){const a=w.actors[id];if(!a)return 'Land beyond court authority';const owner=W.ownerId(w,id);if(owner!==id)return 'Conquered territory of '+polityName(owner);if(a.overlord)return 'Vassal of '+polityName(W.ownerId(w,a.overlord));return a.active?'Independent court':(W.territoryRule(BY_ID[id])?.kind||'No recognised sovereign');}
const Land=globalThis.AxranLanded;
function landedHtml(w,id){return Land.panel(w,id,BY_ID,W.landAPI,esc,canAct(),p=>artHtml(p,id,999,'ax-inline-portrait'),S.turn);}
function bindLanded(){document.querySelectorAll('[data-land-invest],[data-land-negotiate],[data-land-appoint]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const kind=b.hasAttribute('data-land-invest')?'invest':b.hasAttribute('data-land-negotiate')?'negotiate':'appoint',did=b.dataset.landInvest||b.dataset.landNegotiate||b.dataset.landAppoint,pid=document.querySelector('[data-land-person="'+did+'"]')?.value;const result=Land.perform(w,id,kind,did,pid,BY_ID,W.landAPI,S.turn);if(!result.ok){log(result.why);render();return;}spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);log(result.detail);finishAction();});}
function developmentHtml(w,home){
 const a=w.actors[home],h=W.holdingData(a),trad=W.realmTraditions(home);const tax=W.traditionalIncome(w,home);
 const bonus=trad?'<p><b>'+esc(trad.label)+'</b> · '+esc(trad.note)+'</p><p class="note">'+[tax?'Regional receipts +'+tax+' gold/season':'',trad.defence?'Defending force +'+Math.round(trad.defence*100)+'%':'',trad.road?'Guarded road corridors reduce commercial carriage and disruption risk':'',trad.journey?'Journeys to or from this court have lower disruption risk':'',...Object.entries(trad.supply||{}).map(([k,n])=>'Additional '+k+' supply +'+n+' lot(s)/season (before cap)'),...Object.entries(trad.holding||{}).map(([k,n])=>W.HOLDINGS[k].name+' construction −'+n+' gold'),...Object.entries(trad.activity||{}).map(([k,n])=>k+' success +'+n+' prestige')].filter(Boolean).map(esc).join(' · ')+'</p>':tax?'<p class="note">Controlled regional receipts +'+tax+' gold/season.</p>':'';
 return '<section class="card"><h2>Realm development</h2><p class="note">Holdings provide lasting benefits to taxes, defence, trade or legitimacy. Select Build beside the holding you want; it uses one action and the displayed cost. Each holding has five levels.</p><p>Expected seasonal taxes: <b>'+W.taxIncome(w,home)+' gold</b> before collections, court and army upkeep.</p>'+bonus+'<div class="ax-holdings">'+Object.entries(W.HOLDINGS).filter(([k])=>W.holdingLimit(a,k)>0).map(([k,v])=>'<div class="row"><span><b>'+esc(v.name)+'</b> · '+(h[k]||0)+'/'+W.holdingLimit(a,k)+'<br><span class="note">'+esc(v.desc)+'</span></span><button class="small" data-ax-holding="'+k+'"'+(!canAct()||(h[k]||0)>=W.holdingLimit(a,k)||S.gold<W.holdingCost(a,k)?' disabled':'')+'>'+ ((h[k]||0)>=W.holdingLimit(a,k)?'Developed':'Build ('+W.holdingCost(a,k)+' gold)')+'</button></div>').join('')+'</div></section>';
}
function bindDynasty(){
 document.querySelectorAll('[data-ax-dynasty]').forEach(b=>b.onclick=()=>{if(!canAct()||!D)return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const result=D.chooseAmbition(w,id,b.dataset.axDynasty,BY_ID,S.turn,W.ageProfile);if(!result.ok){log(result.why);render();return}S.actionsLeft--;log(result.detail);finishAction()});
 const appoint=document.querySelector('[data-ax-heir-appoint]');if(appoint)appoint.onclick=()=>{if(!canAct()||!D)return;const w=ensure(),id=currentHome(),p=document.querySelector('[data-ax-heir-select]');W.syncPlayer(w,id,S,BY_ID,S.turn,false);const result=D.appointHeir(w,id,p?.value,BY_ID,W.ageProfile);if(!result.ok){log(result.why);render();return}S.actionsLeft--;log(result.detail);finishAction()};
}
function bindDevelopment(){document.querySelectorAll('[data-ax-holding]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const res=W.buildHolding(w,id,b.dataset.axHolding,BY_ID,S.turn);if(!res.ok){log(res.why);render();return}S.actionsLeft--;S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;log(res.detail);finishAction()});}
let peaceDraft=null,peaceDraftWar=null,peaceExpanded=false;
let campaignSiege=null,campaignRelief=null,campaignTargetWar=null;
function campaignBrief(w,home,other,active){const a=w.actors[home],b=w.actors[other],known=active||S.realms[other]?.known||a.nearby?.includes(other),ca=W.armyCommander(a,BY_ID[home]),cb=known?W.armyCommander(b,BY_ID[other]):null;return '<div class="ax-war-brief"><span><b>'+a.knights+'</b> your forces</span><span><b>'+(known?b.knights:'?')+'</b> '+esc(polityName(other))+' forces</span><span><b>'+(known?b.gold:'?')+'</b> reported enemy gold</span></div><p class="note ax-war-command"><b>Commanders:</b> '+esc(ca?.name||'Your ruler')+' versus '+esc(cb?.name||'Not known')+'.</p>';}
function campaignOperationsHtml(w,war,home,btn){const other=war.attacker===home?war.defender:war.attacker;if(campaignTargetWar!==war.id){campaignSiege=null;campaignRelief=null;campaignTargetWar=war.id;}const siege=W.campaignTargets(w,war,home,'siege'),relief=W.campaignTargets(w,war,home,'relief');if(!siege.some(x=>x.id===campaignSiege))campaignSiege=[...siege].sort((a,b)=>b.progress-a.progress||a.threshold-b.threshold)[0]?.id||null;if(!relief.some(x=>x.id===campaignRelief))campaignRelief=[...relief].sort((a,b)=>Number(b.occupied)-Number(a.occupied)||b.progress-a.progress)[0]?.id||null;const q=(k,t=null)=>W.campaignQuote(w,home,war,BY_ID,providers,k,t,S.turn),march=q('march'),raid=q('raid'),prep=q('prepare'),s=q('siege',campaignSiege),r=q('relief',campaignRelief),ready=canAct()&&!war.pendingPeace;const pct=v=>Math.round(v*100)+'%';const B=(label,kind,x)=>btn(label+' ('+x.cost+'g)',kind,!ready||!x.ok,x.why);const targetOptions=(list,selected)=>list.map(x=>'<option value="'+esc(x.id)+'"'+(x.id===selected?' selected':'')+'>'+esc(x.name+' · '+(x.occupied?'occupied':x.progress+'/'+x.threshold))+'</option>').join('');const op=(k,x,label,note,select='')=>'<div class="ax-war-op">'+select+B(label,k,x)+'<small>'+esc(x.why||note)+'</small></div>';const holdings=Object.values(war.operations?.sieges||{}).filter(x=>x.progress||x.occupied);const availableSiege=siege.length&&war.goal!=='road-crusade'&&war.campaignStory!=='luminous-court';return '<p class="note ax-war-hint">One operation per season. Battle and occupation build war score. Other court actions remain available.</p><div class="ax-war-ops">'+op('march',march,'Engage enemy',pct(march.chance)+' chance; victory adds 1–2 score, defeat costs 1.')+(availableSiege?op('siege',s,'Besiege',s.progress+' pressure; completing the siege adds 2 score.','<select aria-label="Enemy holding to besiege" id="ax-war-siege-target">'+targetOptions(siege,campaignSiege)+'</select>'):'')+op('raid',raid,'Disrupt supplies',pct(raid.chance)+' chance; enemy loses up to 8g and 20% strength through next season.')+op('prepare',prep,'Prepare defence','+18% force effectiveness through next season. No score.')+(relief.length?op('relief',r,'Relieve holding',pct(r.chance)+' chance; lifts siege pressure or retakes holding.','<select aria-label="Your threatened holding" id="ax-war-relief-target">'+targetOptions(relief,campaignRelief)+'</select>'):'')+'</div>'+((march.prepared||march.disrupted)?'<p class="note">'+(march.prepared?'Your troops are prepared. ':'')+(march.disrupted?'Your supplies are disrupted.':'')+'</p>':'')+(holdings.length?'<div class="ax-war-objectives"><b>Objectives: </b>'+holdings.map(x=>esc(x.name)+' ('+(x.occupied?'occupied':'siege '+x.progress)+')').join(' · ')+'</div>':'')};
function campaignHtml(w,home){
 W.political(w);const own=w.actors[home],war=W.warFor(w,home),targets=Object.values(w.actors).filter(a=>a.active&&a.id!==home).sort((a,b)=>polityName(a.id).localeCompare(polityName(b.id)));
 if(!selectedCampaignTarget||!targets.some(x=>x.id===selectedCampaignTarget))selectedCampaignTarget=(own?.overlord||own?.nearby?.find(id=>targets.some(t=>t.id===id))||targets[0]?.id||null);
 const target=selectedCampaignTarget,quote=target?W.warQuote(w,home,target,BY_ID,providers,'tribute',S.turn):null;
 const realmState='<p><b>'+esc(politicalStatus(w,home))+'</b></p>';
 const vassals=Object.values(w.actors).filter(a=>a.active&&a.overlord===home),lands=Object.keys(w.actors).filter(id=>id!==home&&W.ownerId(w,id)===home);
 const hierarchy='<div class="grid3"><div class="mini"><b>'+lands.length+'</b><span>Conquered realms</span></div><div class="mini"><b>'+vassals.length+'</b><span>Vassal courts</span></div><div class="mini"><b>'+Object.values(w.actors).filter(x=>x.active).length+'</b><span>Living sovereign courts</span></div></div>'+
 (lands.length?'<p><b>Directly controlled territories:</b> '+lands.map(id=>esc(polityName(id))).join(' · ')+'</p>':'')+
 (vassals.length?'<p><b>Vassals:</b> '+vassals.map(a=>esc(polityName(a.id))+' ('+Math.min(a.gold,4+Math.min(4,Math.floor(a.knights/40)))+' gold expected tribute)').join(' · ')+'</p>':'');
 const btn=(label,kind,disabled=false,why='')=>'<button class="small" data-ax-war-act="'+kind+'"'+(disabled?' disabled':'')+(why?' title="'+esc(why)+'"':'')+'>'+esc(label)+'</button>';
 let body='';
 if(war){
  const opponent=war.attacker===home?war.defender:war.attacker,L=W.logistics(w,home,opponent,providers),logisticsCost=W.armySupply(own,BY_ID[home],war.attacker===home?L.cost:Math.max(4,Math.round(L.cost*.45))),score=war.attacker===home?war.score:-war.score;
  if(peaceDraftWar!==war.id){peaceDraft=null;peaceDraftWar=war.id;peaceExpanded=false;}
  body='<div class="ax-war-active"><h3>War with '+esc(polityName(opponent))+'</h3><p>Goal: '+esc(war.goal)+' · Score '+(score>0?'+':'')+score+' (reach +4 to prevail; -4 means defeat) · Season '+(S.turn-war.started+1)+'</p>'+campaignBrief(w,home,opponent,true)+
  '<p>'+esc(L.band)+' · '+logisticsCost+' gold to campaign · '+esc(war.attacker===home?'Attacking efficiency '+Math.round(L.efficiency*100)+'%':'Defending home territory')+'</p>'+
  (war.pendingPeace?'<p><b>Military operations halted: peace conference underway.</b></p>':campaignOperationsHtml(w,war,home,btn))+'<div class="row">'+btn('Offer white peace','peace',!!war.pendingPeace||!canAct())+btn('Concede the war','concede',!!war.pendingPeace||!canAct())+'<button data-ax-war-end class="small" title="Advance to the next season and read the court event">End season</button></div>'+
  (war.log||[]).slice(-4).reverse().map(x=>'<p class="note">'+esc(x.detail)+'</p>').join('')+'</div><details id="ax-war-peace"'+(war.pendingPeace||peaceExpanded||peaceDraft?' open':'')+'><summary><b>'+(war.pendingPeace?'Peace conference — proposed terms await signature':'Negotiate peace terms')+'</b></summary>'+T.panel(w,war,home,BY_ID,W.treatyAPI,esc,S.turn,peaceDraft,!S.over&&!S.event&&!S.election&&(!!war.pendingPeace||canAct()))+'</details>';
 }else if(quote){
  const options=targets.map(t=>'<option value="'+esc(t.id)+'"'+(t.id===target?' selected':'')+'>'+esc(polityName(t.id)+(t.overlord?' (subject)':''))+'</option>').join('');
  const claim=W.claimBasis(w,home,target,BY_ID),qv=W.warQuote(w,home,target,BY_ID,providers,'vassalize',S.turn),qc=W.warQuote(w,home,target,BY_ID,providers,'conquest',S.turn),qi=W.warQuote(w,home,target,BY_ID,providers,'independence',S.turn);
  body='<label for="ax-war-target">Choose a court</label><select id="ax-war-target">'+options+'</select><p>'+esc(quote.band)+' · estimated supply efficiency '+Math.round(quote.efficiency*100)+'% · '+esc(claim||'No recognised claim')+'</p>'+campaignBrief(w,home,target,false)+
  '<div class="row">'+btn('Press claim (8 gold)','claim',!canAct()||!!w.claims[home+'>'+target]||S.gold<8)+btn('Demand tribute ('+quote.cost+' gold)','tribute',!canAct()||!quote.ok,quote.why)+btn('Impose vassalage ('+qv.cost+' gold)','vassalize',!canAct()||!qv.ok,qv.why)+btn('Conquer ('+qc.cost+' gold)','conquest',!canAct()||!qc.ok,qc.why)+(own?.overlord===target?btn('Claim independence ('+qi.cost+' gold)','independence',!canAct()||!qi.ok,qi.why):'')+'</div>'+
  (quote.why?'<p class="note">'+esc(quote.why)+'</p>':'')+'<p class="note">Select a target court. Rivals or dynastic claims can provide grounds for war; otherwise Press claim costs 8 gold. Choose tribute for a financial settlement, vassalage to retain a subordinate court, or conquest to take its territory. Alliances, truces and active wars can prevent a declaration. The quoted cost is paid when declaring.</p>';
 }
 return '<section class="card ax-war-panel"><h2>Land, claims and campaigns</h2>'+(war?'':realmState+hierarchy)+body+'</section>';
}
function bindTreatyUI(){
 const peaceToggle=document.querySelector('#ax-war-peace');if(peaceToggle)peaceToggle.ontoggle=()=>{peaceExpanded=peaceToggle.open};
 const form=document.querySelector('#ax-peace-form');if(!form||!T)return;
 const mode=form.querySelector('#ax-peace-direction'),preview=form.querySelector('#ax-peace-preview'),submit=form.querySelector('#ax-peace-submit'),standard=form.querySelector('#ax-peace-standard');
 const w=ensure(),home=currentHome(),war=W.warFor(w,home);if(!war)return;
 const act=()=>!S.over&&!S.event&&!S.election&&(!!war.pendingPeace||canAct());
 mode.onchange=()=>{peaceDraft={direction:mode.value};render()};
 const recheck=()=>{peaceDraft=T.readDraft(form);const q=W.treatyQuote(w,war,home,peaceDraft,BY_ID,S.turn);preview.textContent=T.preview(q);submit.disabled=!act()||!q.ok;};
 form.querySelectorAll('input,select:not(#ax-peace-direction)').forEach(el=>{el.oninput=recheck;el.onchange=recheck;});
 const sign=(preset)=>{
  if(!act())return;W.syncPlayer(w,home,S,BY_ID,S.turn,false);const pending=!!war.pendingPeace;
  const result=preset?W.treatyStandard(w,war,home,BY_ID,S.turn):W.treatySubmit(w,war,home,T.readDraft(form),BY_ID,S.turn);
  if(!result.ok){log(result.why);recheck();return;}
  if(!pending)S.actionsLeft--;T.mirrorPlayer(w,home,S,result.treaty);peaceDraft=null;peaceDraftWar=null;
  const a=w.actors[home];S.gold=a.gold;S.knights=a.knights;S.prestige=a.prestige;S.orders.forEach(o=>o.favour=clamp(o.favour+(Math.round(a.legitimacy-councilUnity()))));W.project(w,home,S,BY_ID);
  if(a.annexedBy){S.over=true;log('Your realm lost its sovereignty under the signed settlement. The chronicle remains.');}
  log(result.detail);finishAction();
 };
 submit.onclick=()=>sign(false);if(standard)standard.onclick=()=>sign(true);
}
function bindCampaignUI(){bindTreatyUI();const advance=document.querySelector('[data-ax-war-end]');if(advance)advance.onclick=()=>{if(S.over||S.event||S.election)return;ui.tab='court';endSeason();};
 const sel=document.getElementById('ax-war-target');if(sel)sel.onchange=()=>{selectedCampaignTarget=sel.value;render()};const siege=document.getElementById('ax-war-siege-target'),relief=document.getElementById('ax-war-relief-target');if(siege)siege.onchange=()=>{campaignSiege=siege.value;render()};if(relief)relief.onchange=()=>{campaignRelief=relief.value;render()};
 document.querySelectorAll('[data-ax-war-act]').forEach(b=>b.onclick=()=>{
  if(!canAct())return;const w=ensure(),home=currentHome(),kind=b.dataset.axWarAct,war=W.warFor(w,home);W.syncPlayer(w,home,S,BY_ID,S.turn,false);let result;
  if(kind==='claim')result=W.pressClaim(w,home,selectedCampaignTarget,BY_ID,S.turn);
  else if(['march','siege','relief','raid','prepare'].includes(kind))result=W.campaignOperate(w,home,war,BY_ID,providers,kind,kind==='siege'?campaignSiege:kind==='relief'?campaignRelief:null,S.turn);
  else if(kind==='peace'||kind==='concede')result=W.campaignPeace(w,home,war,BY_ID,S.turn,kind==='concede');
  else result=W.beginWar(w,home,selectedCampaignTarget,BY_ID,providers,kind,S.turn);
  if(!result?.ok){log(result?.why||'That campaign action is not available.');render();return}
  S.actionsLeft--;const a=w.actors[home];S.gold=a.gold;S.knights=a.knights;S.prestige=a.prestige;
  W.project(w,home,S,BY_ID);if(a.annexedBy){S.over=true;log('Your realm has lost its sovereignty. The chronicle remains.');}
  log(result.detail||'The court registered its claim.');finishAction();
 });
}

let mercTarget=null;
function stalemateHtml(w,home){
 if(BY_ID[home]?.stalemateGroup!=='grand-stalemate')return '';
 const allies=Object.keys(BY_ID).filter(id=>id!==home&&BY_ID[id].stalemateGroup==='grand-stalemate');
 return '<section class="card">'+(globalThis.AXRAN_ART?.scene('grand-stalemate')?'<img class="cc-scene" style="max-width:100%;height:auto" src="'+esc(AXRAN_ART.scene('grand-stalemate'))+'" alt="The three rulers of the Grand Stalemate">':'')+'<h2>The Grand Stalemate</h2><p>Livso, Soliv and Vilos share an old dynasty and a contested triple border. Ceremonial contests offer prestige without changing territorial ownership. Against an outside attacker, the divided family may defend itself together.</p>'+allies.map(id=>{const q=W.stalemateQuote(w,home,id,BY_ID,S.turn);return '<h3>'+esc(BY_ID[id].name)+' · '+esc(w.actors[id].ruler?.name||'No ruler')+'</h3>'+Object.entries(W.STALEMATE_CONTESTS).map(([k,v])=>'<button class="small" data-ax-contest="'+esc(id)+'|'+k+'"'+(!canAct()||!q.ok?' disabled':'')+'>'+esc(v.label)+' (6 gold)</button>').join('')+'<p class="note">'+esc(q.why||'The rival court is ready to compete.')+'</p>'}).join('')+'</section>'
}
function bindStalemate(){document.querySelectorAll('[data-ax-contest]').forEach(b=>b.onclick=()=>{if(!canAct())return;const [target,kind]=b.dataset.axContest.split('|'),w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const res=W.stalemateContest(w,id,target,kind,BY_ID,S.turn);if(!res.ok){log(res.why);render();return}spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);log(res.detail);globalThis.axranCharacterPlayer?.mark?.('tournament');finishAction()})}
function specialEconomyHtml(w,home){
 const a=w.actors[home],id=home;
 if(id==='chamma-land-of-the-white-death'){const h=W.dragonHoard(a);return '<section class="card"><h2>Chammadros’s hoard</h2><p>Existing hoard '+h.reserve+' gold · dragon’s suspicion '+h.wrath+'/100</p><p class="note">The small population serves the ancient dragon and shares the protected road. Refurbishing a forgotten gift can please him, or arouse his suspicion. Gold taken from the hoard is no longer Chammadros’s to guard.</p>'+[['tribute','Present genuine tribute (8 gold)',a.gold<8],['refurbish','Refurbish a forgotten tribute (4 gold)',a.gold<4],['withdraw','Withdraw 15 gold from the hoard',h.reserve<15]].map(([k,label,disabled])=>'<button class="small" data-ax-hoard="'+k+'"'+(!canAct()||disabled||h.last===S.turn?' disabled':'')+'>'+label+'</button>').join('')+h.history.slice(-3).reverse().map(x=>'<p class="note">'+esc(x.detail)+'</p>').join('')+'</section>'}
 if(!a.profile.economy.includes('mercenary'))return '';
 const targets=Object.keys(w.actors).filter(k=>k!==home&&w.actors[k].active&&(S.realms[k]?.known||a.nearby?.includes(k)));if(!targets.includes(mercTarget))mercTarget=targets[0]||null;
 const q=mercTarget?W.mercenaryQuote(w,home,mercTarget,BY_ID,S.turn):{ok:false,why:'No known patrons',price:0};
 return '<section class="card"><h2>Mercenary companies</h2><p class="note">Contract a share of your forces to another court. The patron pays from its treasury, and those companies are unavailable to your own forces for three seasons.</p>'+(a.mercenaryOut?'<p>'+a.mercenaryOut.units+' serving '+esc(polityName(a.mercenaryOut.target))+' until season '+a.mercenaryOut.until+'.</p>':'<select id="ax-merc-target">'+targets.map(k=>'<option value="'+esc(k)+'"'+(k===mercTarget?' selected':'')+'>'+esc(polityName(k))+'</option>').join('')+'</select><button class="small" data-ax-merc'+(!canAct()||!q.ok?' disabled':'')+'>Sign contract ('+q.price+' gold income)</button><p class="note">'+esc(q.why||('Contract '+q.units+' forces for three seasons.'))+'</p>')+'</section>';
}
function bindSpecialEconomy(){
 const sel=document.querySelector('#ax-merc-target');if(sel)sel.onchange=()=>{mercTarget=sel.value;render()};
 document.querySelectorAll('[data-ax-merc],[data-ax-hoard]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const res=b.hasAttribute('data-ax-merc')?W.hireMercenaries(w,id,mercTarget,BY_ID,S.turn):W.hoardAction(w,id,b.dataset.axHoard,BY_ID,S.turn);if(!res.ok){log(res.why);render();return}spend();const a=w.actors[id];S.gold=a.gold;S.knights=a.knights;S.prestige=a.prestige;S.orders.forEach(o=>o.favour=clamp(o.favour+(Math.round(a.legitimacy-councilUnity()))));W.project(w,id,S,BY_ID);log(res.detail);finishAction()});
}
const Mount=globalThis.AxranMounts;let mountSelection={},mountHome=null;
const PM=globalThis.AxranPersonalMounts;
function mountHtml(w,id){if(mountHome!==id){mountHome=id;mountSelection={};}return Mount.panel(w,id,BY_ID,W.mountAPI,esc,canAct(),mountSelection)+PM.panel(w,id,BY_ID,W.personalMountAPI,esc,canAct(),S.turn);}
function bindPersonalMounts(){const species=document.querySelector('#pm-kind'),people=document.querySelector('#pm-rider'),reserve=document.querySelector('#pm-reserve');const refresh=()=>{if(!species||!people||!reserve)return;const a=ensure().actors[currentHome()],prev=people.value,eligible=PM.roster(a,species.value,W.personalMountAPI).filter(p=>!PM.mounted(a,p)&&a.activities?.trip?.rulerId!==p.id);people.innerHTML=eligible.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' · '+esc(p.role)+'</option>').join('');if(eligible.some(p=>p.id===prev))people.value=prev;people.disabled=!eligible.length;reserve.disabled=!canAct()||!eligible.length||!species.value||PM.animals(a).length>=8;};if(species){species.onchange=refresh;refresh();}document.querySelectorAll('[data-pm-assign],[data-pm-release],[data-pm-return],[data-pm-retire],#pm-reserve').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const mode=b.id==='pm-reserve'?'reserve':b.hasAttribute('data-pm-assign')?'assign':b.hasAttribute('data-pm-release')?'release':b.hasAttribute('data-pm-return')?'return':'retire',mid=b.dataset.pmAssign||b.dataset.pmRelease||b.dataset.pmReturn||b.dataset.pmRetire||null,k=document.querySelector('#pm-kind')?.value,pid=mode==='reserve'?document.querySelector('#pm-rider')?.value:document.querySelector('[data-pm-rider="'+mid+'"]')?.value;const result=PM.perform(w,id,mode,k,mid,pid,BY_ID,W.personalMountAPI,S.turn,W.rng(w));if(!result.ok){log(result.why);render();return;}spend();S.gold=w.actors[id].gold;log(result.detail);finishAction();});}
function bindMounts(){const m=document.querySelector('#ax-mount-mode'),k=document.querySelector('#ax-mount-kind'),t=document.querySelector('#ax-mount-target'),n=document.querySelector('#ax-mount-qty'),b=document.querySelector('#ax-mount-confirm');if(!m)return;const saveSel=()=>{mountSelection={mode:m.value,kind:k.value,target:t?.value,qty:Number(n.value)||1};};for(const e of [m,k,t,n].filter(Boolean))e.onchange=()=>{saveSel();render();};if(b)b.onclick=()=>{if(!canAct())return;saveSel();const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const res=Mount.action(w,id,mountSelection.mode,mountSelection.kind,mountSelection.target,mountSelection.qty,BY_ID,W.mountAPI,S.turn);if(!res.ok){log(res.why);render();return;}spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);log(res.detail);finishAction();};}
function militaryHtml(w,home){
 const a=w.actors[home],c=BY_ID[home],profile=W.armyProfile(c),army=W.armyData(a,c),cmd=W.armyCommander(a,c);
 const rows=Object.entries(W.UNIT_TYPES).filter(([k])=>army.units[k]||profile.allowed.includes(k)||Mount.total(a,k)>0).map(([k,u])=>'<div class="row"><span><b>'+esc(profile.unitNames?.[k]||u.name)+'</b> · '+(army.units[k]||0)+'</span>'+((profile.allowed.includes(k)||Mount.total(a,k)>0)?'<button class="small" data-ax-train="'+k+'"'+(!canAct()||army.units.levy<4||S.gold<u.cost?' disabled':'')+'>Train ('+u.cost+' gold)</button>':'')+'</div>').join('');
 const opts=[a.ruler,...a.council].filter(p=>p?.alive!==false).map(p=>'<option value="'+esc(p.id)+'"'+(p.id===army.commander?' selected':'')+'>'+esc(p.name)+' · martial '+(p.skills?.martial||4)+'</option>').join('');
 return '<section class="card"><h2>Forces & command</h2><b>'+esc(profile.title)+'</b><p class="note">'+esc(profile.description)+'</p><p>Forces '+a.knights+' · upkeep '+W.armyUpkeep(a,c)+' gold/season · attack '+Math.round(W.armyPower(a,c,true))+' · defence '+Math.round(W.armyPower(a,c,false))+'</p>'+rows+'<h3>Commander</h3><select id="ax-army-commander">'+opts+'</select><button class="small" data-ax-command'+(!canAct()?' disabled':'')+'>Appoint commander</button><p class="note">Train specialist troops using gold, available levies and compatible mount stock when required. They improve particular kinds of combat but raise upkeep. Choose a commander here; fortifications, commanders and distance influence campaign strength.</p></section>';
}
function bindMilitary(){document.querySelectorAll('[data-ax-train],[data-ax-command]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const result=b.hasAttribute('data-ax-command')?W.assignCommander(w,id,document.querySelector('#ax-army-commander').value,BY_ID,S.turn):W.armyTrain(w,id,b.dataset.axTrain,BY_ID,S.turn);if(!result.ok){log(result.why);render();return}S.actionsLeft--;S.gold=w.actors[id].gold;log(result.detail);globalThis.axranCharacterPlayer?.mark?.('drill');finishAction()})}
let activitySelected={};
const actAPI={...W,onExperience(a,k,e,t){const C=globalThis.AxranCharacter;if(!C||!S?.ruler)return;const p=S.ruler,cv=C.ensure(p);cv.stress=clamp(cv.stress+(e.stress||0));cv.health=clamp(cv.health+(e.health||0));const practice=A.ACT[k]?.skill;if(practice)C.gain(p,practice,1)}};
function doRealmActivity(kind,dest=null,mode='ordinary'){
 if(!A||!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);
 const result=A.start(w,id,kind,dest,mode,BY_ID,providers,actAPI,S.turn,W.rng(w));
 if(!result.ok){log(result.why);render();return}
 // Named contest resolution already handles Fracal qualifying victories exactly once.
 spend();A.applyPlayerEffects(w.actors[id],S);W.project(w,id,S,BY_ID);addMemory(S.ruler,'activity',result.detail);log(result.detail);globalThis.axranCharacterPlayer?.mark?.(kind);finishAction();
}
function activitiesHtml(w,home){return A?A.activityHtml(w,home,BY_ID,providers,W,activitySelected,canAct(),S.turn):''}
function bindDucalChallenge(){document.querySelectorAll('[data-ax-ducal-answer]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const result=Special.resolveChallenge(w,w.actors[id],BY_ID[id],{ageProfile:W.ageProfile,record:W.record},W.rng(w),b.dataset.axDucalAnswer);if(!result.ok){log(result.why);render();return;}spend();S.prestige=w.actors[id].prestige;log(result.detail);if(result.lost){startElection(result.pending.reason);return;}finishAction();})}
function bindActivities(){
 document.querySelectorAll('[data-social-participation]').forEach(b=>b.onchange=()=>{A.setParticipation(ensure().actors[currentHome()],b.dataset.socialParticipation,b.checked);save();});
 document.querySelectorAll('[data-ax-activity]').forEach(b=>b.onclick=()=>doRealmActivity(b.dataset.axActivity));
 const kind=document.getElementById('ax-activity-kind'),dest=document.getElementById('ax-activity-destination'),mode=document.getElementById('ax-activity-mode');
 if(kind)kind.onchange=()=>{activitySelected={kind:kind.value,mode:mode?.value};render()};
 if(dest)dest.onchange=()=>{activitySelected={kind:kind.value,dest:dest.value,mode:mode?.value};render()};
 if(mode)mode.onchange=()=>{activitySelected={kind:kind.value,dest:dest?.value,mode:mode.value};render()};
 const go=document.querySelector('[data-ax-activity-travel]');if(go)go.onclick=()=>doRealmActivity(kind.value,dest.value,mode.value);
}
if(A){feast=function(){return doRealmActivity('festival')};tournament=function(){return doRealmActivity('tournament')}}
function bindSocieties(){
 if(!Soc)return;
 document.querySelectorAll('[data-society-act]').forEach(b=>b.onclick=()=>{
  if(!canAct())return;const w=ensure(),home=currentHome(),kind=b.dataset.societyAct;
  W.syncPlayer(w,home,S,BY_ID,S.turn,false);
  const target=kind==='network'?document.getElementById('society-partner')?.value:kind==='investigate'?document.getElementById('society-investigate')?.value:kind==='expose'?document.getElementById('society-expose')?.value:null;
  const opts={society:document.getElementById('society-choice')?.value,motive:document.getElementById('society-motive')?.value,target};
  const result=Soc.action(w,home,kind,BY_ID,S.turn,opts,{rng:W.rng(w),record:W.record});
  if(!result.ok){log(result.why);render();return;}
  S.actionsLeft--;const a=w.actors[home];S.gold=a.gold;S.prestige=a.prestige;
  if(result.legitimacyDelta)S.orders.forEach(o=>o.favour=clamp(o.favour+result.legitimacyDelta));
  W.project(w,home,S,BY_ID);log(result.detail);globalThis.axranCharacterPlayer?.mark?.(kind==='investigate'?'intrigue':'council');finishAction();
 });
}
function bindCultureUI(){
 document.querySelectorAll('[data-culture-act]').forEach(b=>b.onclick=()=>{
 if(!canAct())return;const w=ensure(),home=currentHome(),target=document.getElementById('culture-target')?.value||null;W.syncPlayer(w,home,S,BY_ID,S.turn,false);
 const result=Faith.action(w,home,b.dataset.cultureAct,BY_ID,S.turn,target,W.record);if(!result.ok){log(result.why);render();return}
 S.actionsLeft--;const a=w.actors[home];S.gold=a.gold;S.prestige=a.prestige;if(result.legitimacyDelta)S.orders.forEach(o=>o.favour=clamp(o.favour+result.legitimacyDelta));W.project(w,home,S,BY_ID);log(result.detail);globalThis.axranCharacterPlayer?.mark?.('council');finishAction();
 });
}
let intrigueTarget=null;
function intrigueHtml(w,home){
 const a=w.actors[home],x=W.intrigueData(a),opts=Object.keys(w.actors).filter(id=>id!==home&&w.actors[id].active&&(S.realms[id]?.known||a.nearby?.includes(id))).sort((a,b)=>polityName(a).localeCompare(polityName(b)));
 if(!opts.includes(intrigueTarget))intrigueTarget=opts[0]||null;
 const quote=intrigueTarget?W.intrigueQuote(w,home,intrigueTarget,BY_ID,S.turn):{ok:false,why:'No known courts'},leverage=x.leverage.map((l,i)=>({l,i})).filter(o=>!o.l.used&&o.l.expires>=S.turn&&w.actors[o.l.target]?.active&&w.actors[o.l.target].ruler.id===o.l.ruler);
 const favours=Object.values(w.ties).filter(e=>e.obligation?.owedTo===home&&e.obligation.expires>=S.turn); return '<section class="card"><h2>Intrigue &amp; leverage</h2><p class="note">Begin a quiet inquiry for 12 gold and one action. Agents investigate for two seasons and may uncover genuine weaknesses or be exposed. A successful Demand concession can create a favour owed; Call it in transfers gold. Failed demands damage relations. Information expires or becomes stale when conditions change.</p>'+(x.scheme?'<p>An inquiry is underway in '+esc(polityName(x.scheme.target))+' until season '+x.scheme.due+'.</p>':'<select id="ax-intrigue-target">'+opts.map(id=>'<option value="'+esc(id)+'"'+(id===intrigueTarget?' selected':'')+'>'+esc(polityName(id))+'</option>').join('')+'</select><button class="small" data-ax-intrigue="start"'+(!quote.ok||!canAct()?' disabled':'')+'>Begin quiet inquiry (12 gold)</button><p class="note">'+esc(quote.why)+'</p>')+leverage.map(({l,i})=>'<div class="row"><span><b>'+esc(polityName(l.target))+' — '+esc(l.kind)+'</b><br>'+esc(l.detail)+'</span><button class="small" data-ax-intrigue="'+i+'"'+(!canAct()?' disabled':'')+'>Demand concession</button></div>').join('')+favours.map(e=>'<div class="row"><span>'+esc(polityName(e.obligation.owedBy))+' owes your court a favour.</span><button class="small" data-ax-intrigue="favour:'+esc(e.obligation.owedBy)+'"'+(!canAct()?' disabled':'')+'>Call it in</button></div>').join('')+x.history.slice(-4).reverse().map(h=>'<p class="note">'+esc(h.detail)+'</p>').join('')+'</section>';
}
function bindIntrigue(){
 const sel=document.querySelector('#ax-intrigue-target');if(sel)sel.onchange=()=>{intrigueTarget=sel.value;render()};
 document.querySelectorAll('[data-ax-intrigue]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const res=b.dataset.axIntrigue==='start'?W.beginIntrigue(w,id,intrigueTarget,BY_ID,S.turn):b.dataset.axIntrigue.startsWith('favour:')?W.callFavor(w,id,b.dataset.axIntrigue.slice(7),BY_ID,S.turn):W.exploitIntrigue(w,id,Number(b.dataset.axIntrigue),BY_ID,S.turn);if(!res.ok){log(res.why);render();return}spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);globalThis.axranCharacterPlayer?.mark?.('intrigue');log(res.detail);finishAction()});
}
let occupationTarget=null;
function occupationHtml(w,home){
 const list=Object.keys(w.actors).filter(id=>!w.actors[id].active&&!w.actors[id].annexedBy&&W.territoryRule(BY_ID[id])).sort((a,b)=>W.mapDistance(w,home,a,providers)-W.mapDistance(w,home,b,providers));
 if(!list.length)return '';if(!list.includes(occupationTarget))occupationTarget=list[0];
 const q=W.occupationQuote(w,home,occupationTarget,BY_ID,providers);
 return '<section class="card"><h2>Unruled lands</h2><p class="note">Unruled territories have no sovereign with whom to negotiate. Choose one to review its hazards, minimum forces and expedition cost. Assert territorial control risks losses but can add the land and its yield to your realm.</p><select id="ax-occupation-target">'+list.map(id=>'<option value="'+esc(id)+'"'+(id===occupationTarget?' selected':'')+'>'+esc(BY_ID[id].name)+' · '+esc(W.territoryRule(BY_ID[id]).kind)+'</option>').join('')+'</select><p>'+esc(q.rule?.note||'')+'</p><button class="small" data-ax-occupy'+(!canAct()||!q.ok?' disabled':'')+'>Assert territorial control ('+q.cost+' gold)</button><p class="note">'+esc(q.why||q.band+' · hazard '+q.rule.danger+'/4; minimum '+q.required+' forces')+'</p></section>';
}
function bindOccupation(){const sel=document.getElementById('ax-occupation-target');if(sel)sel.onchange=()=>{occupationTarget=sel.value;render()};const b=document.querySelector('[data-ax-occupy]');if(b)b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const res=W.occupyTerritory(w,id,occupationTarget,BY_ID,providers,S.turn);if(!res.ok){log(res.why);render();return}spend();S.gold=w.actors[id].gold;S.knights=w.actors[id].knights;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);log(res.detail);globalThis.axranCharacterPlayer?.mark?.('march');finishAction()}}
function bindMysteries(){
 if(!M)return;
 const doIt=(kind,id,choice)=>{if(!canAct())return;const w=ensure(),home=currentHome(),a=w.actors[home];
 W.syncPlayer(w,home,S,BY_ID,S.turn,false);const before=a.legitimacy,api={record:W.record,relation:W.relation,ownerId:W.ownerId};
 const res=kind==='invoke'?M.invoke(w,home,id,S.turn,BY_ID,api):M.act(w,home,id,choice,S.turn,BY_ID,api);
 if(!res.ok){log(res.why);render();return}
 S.gold=a.gold;S.prestige=a.prestige;const diff=a.legitimacy-before;if(diff)S.orders.forEach(o=>o.favour=clamp(o.favour+diff));
 W.project(w,home,S,BY_ID);S.actionsLeft--;log(res.detail);globalThis.axranCharacterPlayer?.mark('study');finishAction();
 };
 document.querySelectorAll('[data-ax-mystery-case]').forEach(b=>b.onclick=()=>doIt('case',b.dataset.axMysteryCase,b.dataset.axMysteryChoice));
 document.querySelectorAll('[data-ax-mystery-invoke]').forEach(b=>b.onclick=()=>doIt('invoke',b.dataset.axMysteryInvoke));
}
function worldHtml(){
 const w=ensure(),home=currentHome(),a=w.actors[home],recent=w.events.filter(x=>x.important).slice(-14).reverse();
 const total=Object.values(w.actors).reduce((n,a)=>n+a.actionsTaken,0),groups=Object.values(w.actors).filter(x=>x.active&&x.id!==home);
 const known=groups.filter(a=>S.realms[a.id]?.known);
 const worldSummary='<section class="card"><h2>World affairs</h2><p>'+groups.length+' foreign courts take their own seasonal turns. '+total.toLocaleString()+' foreign decisions have been made in this reign.</p><div class="grid3"><div class="mini"><b>'+Object.values(w.ties).filter(x=>x.ally).length+'</b><span>Alliances</span></div><div class="mini"><b>'+Object.values(w.ties).filter(x=>x.rival).length+'</b><span>Rivalries</span></div><div class="mini"><b>'+(w.counts.succession||0)+'</b><span>Successions</span></div></div><p>'+Object.values(w.ties).filter(e=>e.conflict).length+' active foreign hostilities.</p><label>Foreign court initiative <output id="world-initiative-value">'+Math.round(w.settings.initiative*100)+'%</output><input type="range" min=".4" max="1.8" step=".05" id="world-initiative" style="width:100%;accent-color:#7a293a"></label><p class="note">These contacts reflect diplomatic reach, not necessarily shared borders. Some courts remain little known.</p></section>';
 const realm='<section class="card"><h2>Your realm’s political character</h2>'+showProfile(a)+(a.regnalName?'<p>Regnal tradition: '+esc(a.regnalName)+' · unrest '+a.unrest+'</p>':'')+'</section>';
 const chron='<section class="card"><h2>Dispatches from abroad</h2>'+(recent.length?recent.map(e=>'<div class="row"><span>'+esc(e.detail)+'</span><span class="note">Season '+e.turn+'</span></div>').join(''):'<p class="note">The other courts have not completed their first season.</p>')+'</section>';
 const list='<section class="card"><h2>Known courts</h2>'+(known.length?known.map(a=>'<details class="realm"><summary>'+esc(BY_ID[a.id].name)+'</summary><div class="body">'+actorBrief(a)+'</div></details>').join(''):'<p>No foreign court is known yet.</p>')+'</section>';
 return worldSummary+(G?.panel(a,BY_ID[home],esc,S.turn)||'')+(globalThis.AxranOprana?.panel(a,esc,S.turn,canAct())||'')+Special.panel(a,BY_ID[home],esc,{ageProfile:W.ageProfile},canAct())+campaignHtml(w,home)+T.ledger(w,home,BY_ID,esc)+occupationHtml(w,home)+stalemateHtml(w,home) +militaryHtml(w,home)+mountHtml(w,home)+specialEconomyHtml(w,home)+tradeHtml(w,home)+developmentHtml(w,home)+landedHtml(w,home)+(Faith?Faith.panel(w,home,BY_ID,S.turn,canAct()):'')+(Soc?Soc.panel(w,home,BY_ID,S.turn,canAct()):'')+activitiesHtml(w,home)+(M?.panel(w,home,BY_ID,S.turn,canAct(),esc)||'')+intrigueHtml(w,home)+(D?.card(w,home,BY_ID,esc,canAct(),W.ageProfile)||'')+realm+chron+list;
}
const oldRealmCard=realmCard;
realmCard=function(c,open){let html=oldRealmCard(c,open);const a=ensure().actors[c.id];if(a?.ruler&&newArt)html=html.replace(/<div class="rulerfig">[\s\S]*?<\/div>/,'');html=html.replace('<div class="body">','<div class="body"><button class="small secondary" data-ax-map-locate="'+esc(c.id)+'">Locate on map</button>');if(!a?.active||c.id===currentHome())return html.replace('<div class="body">','<div class="body"><p><b>'+esc(politicalStatus(ensure(),c.id))+'</b></p>');if(!S.realms[c.id]?.known)return html.replace('<div class="body">','<div class="body"><p><b>'+esc(politicalStatus(ensure(),c.id))+'</b></p><h3>Public court</h3>'+publicBrief(a));return html.replace('<div class="body">','<div class="body"><p><b>'+esc(politicalStatus(ensure(),c.id))+'</b></p><h3>Living court</h3>'+actorBrief(a)+'<details><summary>Council members</summary>'+a.council.map(p=>'<p class="ax-actor-row">'+artHtml(p,a.id,999,'ax-inline-portrait')+'<b>'+esc(p.name)+'</b> · '+esc(p.role)+' · '+esc(displayAncestry(p.ancestry))+' · '+p.age+'<br>'+p.traits.map(badge).join('')+' <small>Loyalty '+p.loyalty+'</small></p>').join('')+'</details>');};
function courtRoleLabel(p){return p===S.ruler?(p.collectiveOffice?'Governing body':'Sovereign'):S.wards?.includes(p)?'Ward':S.house?.children?.includes(p)&&!p.role?'Child of the house':S.house?.siblings?.includes(p)&&!p.role?'Sibling of the sovereign':({holdings:'Estate holder',courtier:'Courtier',spouse:'Consort',heir:'Heir',ruler:'Former sovereign'})[p.role]||p.role||p.order||'Household member';}
function localRelationshipHtml(){
 const w=ensure(),list=courtPersons(),by=Object.fromEntries(list.map(p=>[p.axId,p]));
 const links=Object.values(w.courtLinks).filter(e=>by[e.a]&&by[e.b]).sort((a,b)=>b.encounters-a.encounters);
 const memoryLine=m=>'<p class="note">'+(Number.isFinite(m.turn)?'Season '+m.turn+' · ':'')+esc(m.text||'')+'</p>';
 const relation=e=>e.grievance>=15||e.bond<=-10?'Estranged':e.grievance>=8?'Strained':e.bond>8?'Friends':e.bond>=2?'On good terms':'Acquainted';
 const age=p=>p.collectiveOffice?'Age not applicable':p.unknownAge?'Age uncertain':(p.ageMinimum?'At least ':'')+personAge(p)+' years';
 const ordered=[...list].sort((a,b)=>(a===S.ruler?-1:b===S.ruler?1:0)||String(courtRoleLabel(a)).localeCompare(courtRoleLabel(b))||a.name.localeCompare(b.name));
 const entry=(p,archived=false)=>{
  const role=archived&&!p.died?'Former sovereign':courtRoleLabel(p),label=p.deceased?'Deceased':p.marriedAway?'Living abroad':p.alive===false?'Deceased':role;
  const traits=(p.traits||[]).join(' · ');
  const remembered=(p.memories||[]).slice(-8).reverse();
  const personal=links.filter(e=>e.a===p.axId||e.b===p.axId).slice(0,5);
  return '<details class="realm ax-person-record" data-ax-person-id="'+esc(p.axId||p.id||p.name)+'" data-person-search="'+esc([p.name,role,ancestryName(p),traits].join(' ').toLowerCase())+'"><summary>'+artHtml(p,p.home||currentHome(),p===S.ruler?Math.max(0,S.reigns.length-1):999,'ax-people-portrait')+'<div><b>'+esc(p.name)+'</b><small>'+esc([label,ancestryName(p),p.animalForm,age(p)].filter(Boolean).join(' · '))+'</small><span>'+esc(traits)+'</span></div></summary><div class="body">'+(Number.isFinite(p.loyalty)?'<p><b>Loyalty:</b> '+esc(p.loyalty)+' / 100</p>':'')+(p.unknownAge?'':'<p>'+esc(personAge(p)<politicalAdult(p)?'Comes of age at '+politicalAdult(p)+' ('+(politicalAdult(p)-personAge(p))+' years from now)':stage(p))+'</p>')+'<h3>Memories</h3>'+(remembered.length?remembered.map(memoryLine).join(''):'<p class="note">No noteworthy recollections yet.</p>')+(PM.card(w.actors[currentHome()],p,esc)||'')+(personal.length?'<h3>Relationships</h3>'+personal.map(e=>{const other=by[e.a===p.axId?e.b:e.a];return '<button type="button" class="small secondary ax-person-link" data-ax-person-focus="'+esc(other.axId)+'">'+esc(other.name)+' · '+esc(relation(e))+'</button>'}).join(''):'')+'</div></details>';
 };
 const archive=(w.localArchive||[]).filter(p=>p?.name&&!list.some(q=>q.axId&&q.axId===p.axId)).slice(-12).reverse();
 return '<section class="card ax-people-panel"><h2>People and their histories</h2><p class="note">Members of your court, their dispositions and the events they remember.</p><label class="ax-people-search">Find a person <input type="search" id="ax-people-search" placeholder="Name, title, ancestry or trait" autocomplete="off"></label><div class="ax-people-grid">'+ordered.map(p=>entry(p)).join('')+'</div><p class="note ax-people-empty" hidden>No person matches this search.</p>'+(archive.length?'<details class="realm ax-former-records"><summary>Past court members ('+archive.length+')</summary><div class="ax-people-grid">'+archive.map(p=>entry(p,true)).join('')+'</div></details>':'')+'<h3>Relationships</h3>'+(links.length?links.slice(0,10).map(e=>'<details class="realm"><summary>'+esc(by[e.a].name)+' & '+esc(by[e.b].name)+' · '+relation(e)+'</summary><div class="body"><p>'+e.encounters+' shared encounters</p>'+(e.memory||[]).slice(-3).reverse().map(memoryLine).join('')+'</div></details>').join(''):'<p class="note">Relationships take shape as court life unfolds.</p>')+'<h3>Decisions remembered</h3>'+(w.eventMemory.length?w.eventMemory.slice(-8).reverse().map(x=>'<p class="note">Season '+x.turn+' · '+esc(x.title)+' — '+esc(x.choice)+'</p>').join(''):'<p class="note">No decisions entered in the chronicle yet.</p>')+'</section>';
}
function bindPeople(){
 const panel=document.querySelector('.ax-people-panel'),search=panel?.querySelector('#ax-people-search');
 if(search)search.oninput=()=>{const q=search.value.trim().toLowerCase();let found=0;panel.querySelectorAll('[data-person-search]').forEach(e=>{e.hidden=!!q&&!e.dataset.personSearch.includes(q);if(!e.hidden)found++;});panel.querySelector('.ax-people-empty').hidden=!!found;};
 document.querySelectorAll('[data-ax-person-focus]').forEach(b=>b.onclick=()=>{globalThis.axPeopleFocus=b.dataset.axPersonFocus||'*';ui.tab='house';render();});
}
const index=globalThis.AXRAN_MAP_INDEX||{};
let mappedRealm=null,focusMapAfterRender=false,lastMapHome=null;
function locateRealm(id){
 if(!BY_ID[id])return;
 mappedRealm=id;focusMapAfterRender=true;ui.tab='map';render();
}
function mapCenter(id){
 const v=document.getElementById('mapview'),point=index[id]?.[0];if(!v||!point)return;
 const scale=mapFitScale4()*3.2;
 mapState4={scale,x:v.clientWidth/2-point.x*scale,y:v.clientHeight/2-point.y*scale};mapClamp4();mapApply4();
}
function openMappedRealm(id){
 ui.tab='realms';ui.realmFocus=id;ui.realmSearch='';ui.realmGroup='';ui.realmFilter='';ui.openRealms={};ui.openRealms[id]=true;render();window.scrollTo({top:0});
}
function mapPanel(id){
 const c=BY_ID[id];if(!c)return '<p class="note">Select a territory to inspect its current ruler, ownership and relations. Open realm to read the full record.</p>';
 const a=ensure().actors[id],r=S.realms[id],points=index[id];
 return '<div class="row"><span><b>'+esc(c.name)+'</b><br><span class="note">'+(points?esc(points.map(x=>x.label).join(' · ')):'Location not verified on this map')+'</span></span><button class="small" id="ax-map-open">Open realm</button></div>'+
 (a?.active?'<p>'+esc(a.ruler.name)+' · '+esc(c.capital||'')+(r?.known?' · Relations '+r.rel:'')+'</p>':'<p class="note">No independent sovereign holds this land; see Unruled lands to send an expedition.</p>')+'<p><b>'+esc(politicalStatus(ensure(),id))+'</b>'+(globalThis.AXRAN_POLITICAL_GEOMETRY?.[id]?.kind?.includes('approx')?' · <span class="note">Boundary approximate</span>':'')+'</p>';
}
function renderPoliticalGeometry(stage){
 const holder=stage.querySelector('.mlayer[data-layer="political"]'),G=globalThis.AXRAN_POLITICAL_GEOMETRY;if(!holder||!G)return false;
 const w=ensure();
 const paths=Object.entries(G).filter(([id])=>BY_ID[id]).map(([id,g])=>{const a=w.actors[id],owner=W.ownerId(w,id),lord=a?.overlord?W.ownerId(w,a.overlord):null,colour=G[owner!==id?owner:lord||id]?.color||g.color||'#a89877',status=politicalStatus(w,id),selected=mappedRealm===id,war=W.warFor(w,id);
 const occupied=war&&((war.defender===id&&war.score>0)||(war.attacker===id&&war.score<0));
 return '<path data-ax-region="'+esc(id)+'" tabindex="0" role="button" aria-label="'+esc(BY_ID[id].name+' · '+status)+'" d="'+g.d+'" fill="'+colour+'" fill-opacity="'+(lord?'.48':'.78')+'" fill-rule="evenodd" stroke="'+(selected?'#ffe6a4':lord?'#593e2f':'#f5eddb')+'" stroke-width="'+(selected?18:6)+'"'+(lord?' stroke-dasharray="30 15"':'')+'><title>'+esc(BY_ID[id].name+' · '+status+(g.note?' · '+g.note:''))+'</title></path>'+(occupied?'<path d="'+g.d+'" fill="url(#ax-war-hatch)" fill-rule="evenodd" pointer-events="none"/>':'');
 }).join('');
 holder.innerHTML='<svg viewBox="0 0 '+MW+' '+MH+'" xmlns="http://www.w3.org/2000/svg" aria-label="Living political territories"><defs><pattern id="ax-war-hatch" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="80" fill="#711c38" opacity=".45"/></pattern></defs>'+paths+'</svg>';
 return true;
}
function attachMap(){
 const stage=document.getElementById('mapstage'),view=document.getElementById('mapview');if(!stage||!view)return;const home=currentHome();if(lastMapHome!==home){lastMapHome=home;if(!focusMapAfterRender){mappedRealm=home;focusMapAfterRender=true;}}const geo=renderPoliticalGeometry(stage);
 // Keep clicks separate from the original parent pointer-capture used for dragging.
 const layer=document.createElement('div');layer.className='ax-map-hotspots';
 layer.innerHTML='<svg viewBox="0 0 '+MW+' '+MH+'" xmlns="http://www.w3.org/2000/svg" aria-label="Selectable realm labels">'+Object.entries(index).flatMap(([id,locs])=>locs.map(p=>'<g tabindex="0" role="button" aria-label="'+esc(BY_ID[id].name)+'" data-ax-map-id="'+esc(id)+'"><title>'+esc(BY_ID[id].name)+'</title><rect x="'+(p.x-Math.max(125,p.label.length*15))+'" y="'+(p.y-55)+'" width="'+(2*Math.max(125,p.label.length*15))+'" height="110" rx="24" fill="'+(mappedRealm===id?'rgba(255,220,119,.25)':'transparent')+'" stroke="'+(mappedRealm===id?'#ffe6a4':'transparent')+'" stroke-width="15"/></g>')).join('')+'</svg>';
 stage.appendChild(layer);const tradeLines=Trade?.mapSvg(ensure(),currentHome(),providers);if(tradeLines)stage.insertAdjacentHTML('beforeend',tradeLines);
 const panel=document.createElement('section');panel.className='card ax-map-selection';panel.id='ax-map-selection';panel.innerHTML=mapPanel(mappedRealm);
 const frame=view.closest?.('.mapcard');if(frame)frame.appendChild(panel);
 const select=(id,focus=false)=>{mappedRealm=id;layer.querySelectorAll('[data-ax-map-id]').forEach(g=>{const rec=g.querySelector('rect');rec.setAttribute('fill',g.dataset.axMapId===id?'rgba(255,220,119,.25)':'transparent');rec.setAttribute('stroke',g.dataset.axMapId===id?'#ffe6a4':'transparent')});if(geo)stage.querySelectorAll('[data-ax-region]').forEach(p=>{p.setAttribute('stroke-width',p.dataset.axRegion===id?'18':'6');const a=ensure().actors[p.dataset.axRegion];p.setAttribute('stroke',p.dataset.axRegion===id?'#ffe6a4':a?.overlord?'#593e2f':'#f5eddb')});panel.innerHTML=mapPanel(id);const b=panel.querySelector('#ax-map-open');if(b)b.onclick=()=>openMappedRealm(id);if(focus){mapCenter(id);frame?.scrollIntoView({block:'start',behavior:'instant'})}};
 layer.querySelectorAll('[data-ax-map-id]').forEach(g=>{g.addEventListener('pointerdown',e=>e.stopPropagation());g.addEventListener('click',e=>{e.stopPropagation();select(g.dataset.axMapId)});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(g.dataset.axMapId)}})});
 if(geo){let hit=null;view.addEventListener('pointerdown',e=>{const p=e.target.closest?.('[data-ax-region]');hit=p?{id:p.dataset.axRegion,x:e.clientX,y:e.clientY}:null},true);view.addEventListener('pointerup',e=>{if(hit&&Math.hypot(e.clientX-hit.x,e.clientY-hit.y)<7)select(hit.id);hit=null},true);stage.querySelectorAll('[data-ax-region]').forEach(p=>p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(p.dataset.axRegion)}}));}
 document.querySelectorAll('#main [data-goto]').forEach(b=>{b.onclick=()=>select(b.dataset.goto,true)});const own=document.querySelector('[data-map=bastion]');if(own){own.textContent='Locate my realm';own.onclick=()=>select(currentHome(),true);}
 if(mappedRealm){select(mappedRealm,focusMapAfterRender);focusMapAfterRender=false;}
}
function reconcileRealmCards(){
 const w=S.world;
 for(const card of document.querySelectorAll('.realm[data-rid]')){
  const c=BY_ID[card.dataset.rid],a=w.actors[c?.id];if(!c||!a)continue;
  const owner=W.ownerId(w,c.id),occupied=owner&&owner!==c.id,own=c.id===currentHome();
  const title=axranDisplayCopy(occupied?'Controlled by '+desc(owner):a.active?(own?S.ruler.name:a.ruler?.name||'No recognised sovereign'):'No recognised sovereign');
  const line=card.querySelector(':scope > summary .note');
  if(line)line.textContent=[title,c.capital&&!/^(none|n\/?a|tbd)$/i.test(c.capital)?c.capital:null,c.group==='Neighbouring states outside Axran'?'Outside Axran':null].filter(Boolean).join(' · ');
  const body=card.querySelector(':scope > .body'),kv=body?.querySelector(':scope > .kv');
  if(!body)continue;
  if(kv){const vals=[...kv.children];for(let i=0;i<vals.length;i+=2){const k=vals[i],v=vals[i+1];if(!v)continue;if(k.textContent==='Ruler'){k.textContent=occupied?'Territorial control':'Ruler';v.textContent=title;}else if(/^(tbd|tba|n\/?a|\?+)$/i.test(v.textContent.trim()))v.textContent='The archives offer no account';}}
  for(const h of [...body.querySelectorAll(':scope > h3')]){
   const p=h.nextElementSibling,heading=h.textContent.trim();if(!p||p.tagName!=='P')continue;
   if(/^(tbd|tba|unknown|n\/?a|\?+(?:\s*\(do undead eat\?\))?)$/i.test(p.textContent.trim())){h.remove();p.remove();continue;}
   if(heading==='Succession'&&G){p.textContent=G.ruleText(c);continue;}
   if(heading==='Lore'||heading==='History'||heading==='Culture and orders'||heading==='Orders'||heading==='Houses'){
    if(c.id.startsWith('xavik'))p.textContent=p.textContent.replace(/Custom for high ranking hunting squad to lightly hit a newcomer to see if they are indeed, an aberration\)/,'A senior hunting squad traditionally gives newcomers a light tap to check whether they are aberrations.');
    if(p.textContent.length<300)continue;
    const detail=document.createElement('details');detail.className='ax-lore-detail';const summary=document.createElement('summary');summary.textContent=heading==='Lore'?'Read the realm’s account':heading==='History'?'Read the history':heading;detail.append(summary);h.replaceWith(detail);detail.append(p);
   }
  }
 }
}
function attachRealmLocate(){
 reconcileRealmCards();
 document.querySelectorAll('[data-ax-map-locate]').forEach(b=>b.onclick=()=>locateRealm(b.dataset.axMapLocate));
}
globalThis.axranMapDebug={locate:locateRealm,index};

const oldRoadSafety=roadSafety;roadSafety=function(){const w=S?.world,id=currentHome();if(!w||!Road)return oldRoadSafety();const status=Road.passage(w,id,id,true);return status.blocked?0:Math.max(0,oldRoadSafety()-(status.march?15:0));};
function bindRoadLaw(){document.querySelectorAll('[data-road-law]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const z=Road.perform(w,id,b.dataset.roadLaw,b.dataset.roadTarget||null,BY_ID,W.roadAPI(providers),S.turn);if(!z.ok){log(z.why);render();return}spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;W.project(w,id,S,BY_ID);log(z.detail);finishAction()})}
const oldRender=render;
render=function(){
 if(!S)return;ensure();oldRender.apply(this,arguments);
 const m=document.getElementById('main'),tabs=document.getElementById('tabs');
 if(ui.tab==='world'){
  m.innerHTML=worldHtml();
  bindCampaignUI();bindDevelopment();bindLanded();bindDynasty();bindMilitary();bindMounts();bindPersonalMounts();bindCultureUI();bindSocieties();bindActivities();bindDucalChallenge();bindIntrigue();bindOccupation();bindSpecialEconomy();bindStalemate();bindTrade();bindMysteries();document.querySelectorAll('[data-oprana-sponsor]').forEach(b=>b.onclick=()=>{if(!canAct())return;const w=ensure(),id=currentHome();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const z=globalThis.AxranOprana.sponsor(w,w.actors[id],b.dataset.opranaSponsor,S.turn,W.record);if(!z.ok){log(z.why);render();return;}spend();S.gold=w.actors[id].gold;S.prestige=w.actors[id].prestige;log(z.detail);finishAction();});const e=document.getElementById('world-initiative');if(e){e.value=String(S.world.settings.initiative);e.oninput=()=>{const o=document.getElementById('world-initiative-value');if(o)o.value=Math.round(Number(e.value)*100)+'%'};e.onchange=()=>{const d=globalThis.AxranDifficulty?.read(S.world);if(d)globalThis.AxranDifficulty.apply(S.world,{...d,initiative:Number(e.value),preset:'custom'});else S.world.settings.initiative=Number(e.value);save()}}
 }else if(ui.tab==='council'&&currentHome()!==KUL&&G){
  const country=BY_ID[currentHome()],sec=[...m.querySelectorAll('section.card')].find(x=>x.querySelector('h2')?.textContent.trim()==='Succession');
  if(sec){const p=sec.querySelector('p');if(p)p.textContent=G.ruleText(country);}
  m.insertAdjacentHTML('beforeend',G.panel(ensure().actors[currentHome()],country,esc,S.turn));if(currentHome()==='oprana-nation-under-songs'){const gov=[...m.querySelectorAll('section.card')].find(x=>x.querySelector('h2')?.textContent.trim()==='Government & succession');if(gov){gov.insertAdjacentHTML('beforeend',globalThis.AxranOprana.summary(ensure().actors[currentHome()],esc));gov.querySelector('[data-oprana-open]').onclick=()=>{ui.tab='world';render();const sec=[...document.querySelectorAll('section.card')].find(x=>x.querySelector('h2')?.textContent.trim()==='Ten Chart Toppers');if(sec)document.querySelector('[data-ax-section-open="'+sec.dataset.axSection+'"]')?.click();};}}
 }else if(ui.tab==='map'){attachMap();}else if(ui.tab==='realms'){attachRealmLocate();}else if(ui.tab==='intrigue'||ui.tab==='house')m.insertAdjacentHTML('beforeend',localRelationshipHtml());
 if(ui.tab!=='world'&&Special.challengeQuote(ensure().actors[currentHome()],BY_ID[currentHome()],{ageProfile:W.ageProfile})){m.insertAdjacentHTML('afterbegin',Special.panel(ensure().actors[currentHome()],BY_ID[currentHome()],esc,{ageProfile:W.ageProfile},canAct()));bindDucalChallenge();}
 if(S.over)m.insertAdjacentHTML('afterbegin','<section class="card banner"><h2>The reign has ended</h2><p>Your reign has ended through conquest or a prolonged political crisis. Your chronicle remains available; start another reign from Menu.</p></section>');
 if(globalThis.axSaveError)m.insertAdjacentHTML('afterbegin','<section class="card banner">'+esc(globalThis.axSaveError)+'</section>');
 const hero=document.querySelector('header .portrait');if(hero&&newArt){const pic=artFor(S.ruler,currentHome(),Math.max(0,S.reigns.length-1));if(pic){hero.style.backgroundImage='url('+pic.file+')';hero.style.filter=pic.variantFilter||'';hero.style.transform=pic.variantTransform||'';hero.style.backgroundPosition=pic.variantPosition||'';hero.dataset.axPortraitVariant=pic.variantId||'';hero.textContent='';}else if(S.reigns.length>1){hero.style.backgroundImage='none';hero.textContent=String(S.ruler.name||'?').slice(0,1)}else hero.textContent='';}
 if(ui.tab==='court'){const trade=m.querySelector('[data-act=sellHorses]');if(trade&&Trade){const w=ensure(),id=currentHome(),q=Trade.bestSale(w,id,BY_ID,providers,W,S.turn),d=Trade.duesQuote(w,id,BY_ID,providers,W,S.turn);trade.innerHTML='Collect trade revenue<small>'+ (q?.ok&&q.net>=4?'Best current convoy: estimated net '+q.net+' gold. '+esc(Trade.GOODS[q.kind].name)+' to '+esc(BY_ID[q.buyer].name)+'.':d.ok?'Local market dues '+d.amount+' gold.':'Trade funds or demand exhausted for this season.')+'</small>';if((!q?.ok||q.net<4)&&!d.ok)trade.disabled=true;}else if(trade){const n=S.world.playerTrade?.turn===S.turn?S.world.playerTrade.count:0;trade.innerHTML='Sell exports<small>Gain '+W.tradeRevenue(n)+' gold.</small>'}}
 if(ui.tab==='court')m.insertAdjacentHTML('beforeend','<section class="card"><h2>Seasonal upkeep</h2><p class="note">Force maintenance: '+Math.round((W.armyUpkeep(ensure().actors[currentHome()],BY_ID[currentHome()])+W.courtUpkeep(ensure().actors[currentHome()]))*W.difficulty(ensure(),'pressure'))+' gold per season; both your realm and foreign courts pay it. Expected seasonal taxes: '+W.taxIncome(ensure(),currentHome())+' gold, before trade and alliances.</p></section>');
 if(Road&&(ui.tab==='roads'||ui.tab==='world')){const w=ensure(),id=currentHome();Road.syncLocal(w,id,S);m.insertAdjacentHTML('beforeend',Road.panel(w,id,BY_ID,W.roadAPI(providers),esc,canAct(),S.turn));bindRoadLaw();}
 if(ui.tab==='court'&&S.world.actors[currentHome()].naming==='refused'){
  m.insertAdjacentHTML('afterbegin','<section class="card banner"><h2>Disputed regnal name</h2><p>Tarwell’s unrest is '+S.world.actors[currentHome()].unrest+'. You may still adopt the traditional name.</p><button id="restore-regnal">Assume the name Tarkalar Tarkalarson</button></section>');
  document.getElementById('restore-regnal').onclick=()=>{if(!canAct())return;W.applyRegnalName(S.world,currentHome(),true,BY_ID,S.turn);S.ruler.birthName=S.ruler.name;S.ruler.name='Tarkalar Tarkalarson';S.reigns[S.reigns.length-1].name=S.ruler.name;S.orders.forEach(o=>o.favour=clamp(o.favour+3));spend();save();render()};
 }
 bindPeople();bindProfileHelp();
 const b=document.createElement('button');b.textContent='World Affairs';b.className=ui.tab==='world'?'on':'';b.onclick=()=>{ui.tab='world';render();window.scrollTo({top:0})};
 if(tabs&&!tabs.querySelector('[data-world-tab]')){b.dataset.worldTab='1';const menu=tabs.querySelector('.menu10btn');if(menu)tabs.insertBefore(b,menu);else tabs.appendChild(b);}
};
ensure();render();
globalThis.axranWorldDebug={get:()=>S?.world,ensure};
})();

