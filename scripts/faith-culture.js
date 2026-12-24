/* Banners of Axran cultural institutions.
   Canon labels are limited to specific assertions in country-data.js.
   Numerical values and policies are game simulation, not setting canon.
   Ancestry is descriptive only; it never modifies cultural compatibility. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranFaith=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const clamp=(n,min=0,max=100)=>Math.round(Math.max(min,Math.min(max,n)));
 const CANON={
  'fallen-margia':{faith:'Order of the Burning Sun; Ogre worshippers of the sun',tradition:'Reclaiming an undead-infested homeland; sacred sunlight artefact Daybreak',tags:['sun worship','anti undead','religious orders']},
  'kren-the-gnawed-mountains':{faith:'Reports suggest local tribes venerate the great rock-wurm; details remain contested',tradition:'Seasonal rock-wurm knowledge and local tribal customs',tags:['rock-wurm tradition','tribal customs']},
  'fracal-the-pugnacious-dukedom':{faith:'Kurgess, patron deity',tradition:'Athletic competition, fighting schools and fair contests',tags:['kurgess','athletic competition']},
  'greimat-the-sun-empire':{faith:'Worship of the Sun',tradition:'Solar rituals and the maintenance of imperial arms',tags:['sun worship','imperial martial tradition']},
  'iwaar-the-stone-guard':{faith:'Stone Guard mystery cult',tradition:'Petrification as preservation, ritual and defence',tags:['stone guard','preservation']},
  'jaadira-the-heroes-rest':{faith:'Psychopomp ushers and legacies',tradition:'Protecting souls and preparing people for death',tags:['psychopomp reverence','care']},
  'jekash-the-unicorn-university':{faith:'Gods of healing and constructs (among university followers)',tradition:'Restoration, study and healing',tags:['restoration','care','scholarship']},
  'odanta-the-all-god-abbey':{faith:'God-speaking tradition; answers from diverse deities',tradition:'God Font adulthood trial',tags:['god speaking','initiation']},
  'pazal-the-blade-dancers':{faith:'Divine traditions expressed through dance',tradition:'Magical blade dance and travelling troupes',tags:['ritual dance','martial performance']},
  'quadon-the-peaceful-bondlands':{faith:'Pacifist healing tradition of Adru',tradition:'Healing regardless of allegiance; ritualised rivalry with Uhica',tags:['healing','pacifism','sabran companions']},
  'uhica-the-sanctuary-land':{faith:'Korada, as honoured by Durada',tradition:'Divinely protected peace; ritualised rivalry with Quadon',tags:['healing','pacifism','sabran companions']},
  'the-league-of-thorns':{faith:'Sabran’s laws and worship',tradition:'Nature magic, shared defence and distinct constituent cultures',tags:['sabran worship','nature tradition','collective defence']},
  'vimmori-the-land-of-long-revenge':{faith:'Sabran worship, emphasising opposition to the undead and the Eternal King',tradition:'Long-held grudges, elaborate revenge and knightly orders',tags:['sabran worship','revenge tradition']},
  'wahia-the-conclave-of-cultists':{faith:'Multiple demon-worshipping cults in loose alliance (Abyssal, not infernal devil worship)',tradition:'Cult strongholds and mutual protection',tags:['demon worship','local autonomy'],fiend:'demon worship'},
  'nyedzviejia-the-reformed-lodge':{faith:'Erastil in bear form: Bearastil, Bear-father, Oath-curser',tradition:'Grand Lodge pilgrimage and sanctuary/exile for oathbreakers',tags:['erastil','pilgrimage']},
  'tojiko-the-fangs-of-kadou':{faith:'Ancestor veneration',tradition:'Monastic physical discipline and mountain survival',tags:['ancestor veneration','monastic discipline']},
  'sabrans-end':{faith:'Ascension, the Temple of Sabran',tradition:'Sacred ruins, sanctuary and a temple-city protected by a magical ban on weapons',tags:['sabran worship','sacred sites']},
  'fall-court':{faith:'Aligned with Ng, the fey god of secrets and the unseen',tradition:'Solitary truth-seeking, invention and esoteric studies',tags:['ng','esoteric study']},
  'dorothea-of-holy-yeast':{faith:'Orders of Cayden Cailean; other monastic orders also documented',tradition:'Brewing and baking with Ushtbia; religious avoidance of dairy',tags:['cayden cailean','religious orders','dietary custom']},
  'tarwell-the-wheat-kingdom':{faith:null,tradition:'Language of flour; the Wheat Guild and Wheat Guard',tags:['flour language','agrarian institutions']},
  'raatza':{faith:null,tradition:'Tunnel and tower delegations must both assent to major laws',tags:['dual council','shared governance']},
  'sabral-the-former-capital':{faith:null,tradition:'Treaty archives, historical study and imperial records',tags:['scholarship','record keeping']},
  'adaral-the-toothy-coast':{faith:null,tradition:'Sabran’s Right of the River; river-mouth tolls and competing clans',tags:['river guardians','clan governance']},
  'deiros-the-land-of-living-gods':{faith:'Multiple sects, represented through divine Avatars under the Lalet Accord',tradition:'Council of Little Divinities; restrictions around Godfall’s divine graveyard',tags:['divine magic','sacred sites','multifaith accord']},
  'urozul-the-blessed-wild':{faith:'Urozul, the Green God and divine protector',tradition:'Divine protector Urozul; protected lands and limited roads',tags:['nature tradition','sacred sites']},
  'sehlen-fortress-of-the-dragon':{faith:'Apsu, in the tradition of the Order of Waywalkers',tradition:'Order of Waywalkers, protecting travellers',tags:['apsu','road protection']},
  'darazoi-the-wytchwood':{faith:'Specific deity not confirmed; the Black Oath opposes the Waywalkers of Apsu',tradition:'Kohlschwarz Riders / Knights of the Black Oath; order and tyranny',tags:['black oath','mounted orders']},
  'havurex-the-holy-handle':{faith:'Veneration of Sabran’s Star Slayer hilt at the Temple of the Holy Handle',tradition:'Relic processions and proxy rivalry with Merphit',tags:['star slayer veneration','sacred sites']},
  'merphit-keepers-of-the-blade':{faith:'Veneration of Sabran’s Star Slayer blade at the Blade Barrow',tradition:'Temple and symbolic tomb of Sabran; bitter rivalry with Havurex',tags:['star slayer veneration','sacred sites']},
  'the-high-temple-of-havenlight':{faith:'Temples of many light-based gods',tradition:'Sunspire’s magical light and the holy Darkvault',tags:['light gods','anti darkness','fiend opposition']},
  'ingeralia-the-celestial-host':{faith:'Celestial devotion and pilgrimage to the Shard of the highest heaven',tradition:'House Adar’s bond with the heavenly planes',tags:['celestial devotion','pilgrimage','fiend opposition']},
  'lodral-the-demonic-masters':{faith:'Theocracy invoking gods hostile to undead; Abyssal demons bound and used as tools',tradition:'Priesthood maintains dangerous demonic bindings',tags:['demon binding','anti undead','religious orders'],fiend:'demon binding'},
  'laohcherr-1000-golden-guardians':{faith:'Current worship not established; the Golden Guardians ritually suppress Xurdalan Deleos, a former demon lord',tradition:'Shabti of first-born nobles sustain the containment tradition',tags:['demon containment','fiend opposition']},
  'tartalia-the-graveyard-of-ambition':{faith:null,tradition:'Imperial prison forts; historical imprisonment of the devil Hiprifexor in Duke Yarrowway',tags:['prison institutions'],fiendHistory:'devil possession (historical, not worship)'},
  'cindervale-the-burning-testament':{faith:'Shrines and pact traditions with local elemental spirits, now chiefly fire spirits',tradition:'Awakening and speaking with spirits',tags:['elemental spirits','spirit pact']},
  'eversummer':{faith:null,tradition:'Pact with Ng concerning access to the Feywild and the price of abundance',tags:['fey pact','nature tradition']},
  'grove-of-the-first-circle':{faith:'Druidic religious tradition',tradition:'Nature protection and ancient pocket-realm magic',tags:['druidic religion','nature tradition']},
  'nimiv-the-wickermans-bounty':{faith:null,tradition:'Crown-authorised druidic sacrifice rites for agricultural bounty',tags:['druidic rites','agrarian institutions']},
  'quivon-the-debtors-princedom':{faith:'Clergy of an unnamed tax god act as auditors',tradition:'Debtor’s Crown contests audited by clergy and other referees',tags:['tax god clergy','civic audits']},
  'rualed-the-enduring':{faith:'Granite Way wandering clergy and the High Temple',tradition:'Contests of endurance, ritual inter-tribal dispute resolution',tags:['granite way','tribal contests']},
  'yoral-the-phoenix-home':{faith:'Spiritual connection to the positive-energy plane and phoenixes',tradition:'Phoenix rebirth sanctuaries and contemplation',tags:['positive energy','phoenix custodians']},
  'ostrovo-the-guardians-of-the-isle':{faith:null,tradition:'Fortress-temple guardians oppose the cult of Ob, a historically recorded sect',tags:['sacred site guardians']},
  'cimorith-those-that-live-in-shadow':{faith:'Religious and martial orders exploring belief, disbelief and shadow magic; named deity not confirmed',tradition:'Experimentation with conjured shadow',tags:['shadow practices','religious orders']},
  'nyama-the-beast-lords':{faith:null,tradition:'Major and lesser beast lords under Sabran’s divine griffin Makat',tags:['beast lord governance']},
 };
 const ACTIONS={
  observe:{name:'Support local observances',cost:12,desc:'Sponsor known traditions and local institutions. Strengthens cohesion; may create pressure in a diverse empire.'},
  consult:{name:'Convene local delegations',cost:14,desc:'Give communities a hearing, including distinct customs under your rule. Reduces unrest and eases integration.'},
  exchange:{name:'Sponsor cultural exchange',cost:10,desc:'Exchange scholars, envoys or ceremonial guests with a known court. Builds relations without requiring shared belief.'},
 };
 const POLICIES={
  balanced:'Balanced local governance',
  observe:'Patronage of local traditions',
  consult:'Consultation and local accommodation',
  exchange:'Open cultural exchange',
 };
 function profile(c){
  c=c||{};const p=CANON[c.id];
  return {faith:p?.faith||null,tradition:p?.tradition||null,tags:p?.tags||[],fiend:p?.fiend||null,fiendHistory:p?.fiendHistory||null,ancestries:(c.species&&String(c.species).trim())||'Not recorded',source:p?'Realm notes in Countries of Axran':'No specific cultural institutions confirmed'};
 }
 function ensure(a){
  if(!a)return null;
  let f=a.culture;if(!f||typeof f!=='object')f=a.culture={v:1,cohesion:65,observance:50,policy:'balanced',pressure:0,lastAction:-99,lastExchange:{},customary:[]};
  if(!Number.isFinite(f.cohesion))f.cohesion=65;if(!Number.isFinite(f.observance))f.observance=50;if(!Number.isFinite(f.pressure))f.pressure=0;if(!Number.isFinite(f.lastAction))f.lastAction=-99;if(!POLICIES[f.policy])f.policy='balanced';if(!f.lastExchange||typeof f.lastExchange!=='object')f.lastExchange={};
  return f;
 }
 const key=(a,b)=>[a,b].sort().join('|');
 const RIVAL_PAIRS=[
  ['quadon-the-peaceful-bondlands','uhica-the-sanctuary-land','Long rivalry between two peace traditions'],
  ['havurex-the-holy-handle','merphit-keepers-of-the-blade','Rival claims to Star Slayer; longstanding proxy rivalry'],
  ['sehlen-fortress-of-the-dragon','darazoi-the-wytchwood','Waywalkers of Apsu opposed by the Black Oath'],
  ['darazoi-the-wytchwood','the-high-temple-of-havenlight','Recorded rivalry with Havenlight’s Templars'],
  ['laohcherr-1000-golden-guardians','wahia-the-conclave-of-cultists','Golden Guardians oppose demon worship'],
  ['ingeralia-the-celestial-host','lodral-the-demonic-masters','Celestial Host opposes the use of demons'],
  ['ingeralia-the-celestial-host','wahia-the-conclave-of-cultists','Celestial Host’s documented opposition to all fiend dealings'],
 ];
 function specialRival(a,b){return RIVAL_PAIRS.find(x=>a!==b&&x.slice(0,2).includes(a)&&x.slice(0,2).includes(b))?.[2]||null;}
 function affinity(a,b,defs){
  const A=profile(defs[a]),B=profile(defs[b]);
  const shared=A.tags.filter(t=>B.tags.includes(t));
  // Shared traditions can help negotiations, not impose automatic alliance.
  // Explicitly documented rivalry overrides apparent affinity.
  const reason=specialRival(a,b),rivalry=!!reason;
  return {shared,rivalry,bonus:rivalry?-2:Math.min(2,shared.length),description:rivalry?reason:shared.length?'Shared practices: '+shared.join(', '):'No shared practice documented'};
 }
 function warRestriction(a,b){
  if(specialRival(a,b)==='Long rivalry between two peace traditions')return 'Quadon and Uhica cannot engage in direct war under their mutual divine bond of peace. Use diplomacy or rivalry instead.';
  return '';
 }
 function targetBonus(a,b,defs){
  if(!a||!b)return 0;
  return affinity(a.id,b.id,defs).bonus+(ensure(a).policy==='exchange'?1:0)+(ensure(b).policy==='exchange'?1:0);
 }
 function afterDiplomacy(w,a,b,e,kind,defs){
  if(!a||!b||!e||kind!=='envoy')return 0;
  const mod=targetBonus(a,b,defs); // bounded; no religion-driven hostility by default
  e.rel=clamp(e.rel+mod);return mod;
 }
 function eligibleExchange(w,a,id,defs,turn){
  const b=w.actors[id],f=ensure(a),edge=w.ties?.[key(a.id,id)];
  return !!(a&&b&&a.active&&b.active&&a.id!==id&&edge?.knowledge&&edge.rel>=15&&(f.lastExchange[id]??-99)+4<=turn&&defs[id]);
 }
 function options(w,id,defs,turn=w.turn){
  const a=w.actors[id];if(!a?.active)return [];
  return Object.keys(w.actors).filter(b=>eligibleExchange(w,a,b,defs,turn));
 }
 function quote(w,id,action,defs,turn=w.turn,target=null){
  const a=w.actors[id],f=ensure(a),d=ACTIONS[action];
  let why='';
  if(!a?.active||!d)why='No active court or policy.';
  else if(a.gold<d.cost)why='Not enough gold.';
  else if(f.lastAction+2>turn)why='Cultural institutions can be supported once every two seasons.';
  else if(action==='exchange'&&!eligibleExchange(w,a,target,defs,turn))why='Choose a known active court; exchange with the same realm has a four-season interval.';
  return {ok:!why,why,cost:d?.cost||0};
 }
 function action(w,id,kind,defs,turn=w.turn,target=null,record=null){
  const q=quote(w,id,kind,defs,turn,target);if(!q.ok)return q;
  const a=w.actors[id],f=ensure(a),p=profile(defs[id]),own=defs[id]?.name||id;
  const originalLegit=a.legitimacy,originalUnrest=a.unrest;
  a.gold-=q.cost;f.lastAction=turn;f.policy=kind;
  let detail='';
  if(kind==='observe'){
   f.cohesion=clamp(f.cohesion+(p.tradition?7:4));f.observance=clamp(f.observance+9);
   a.legitimacy=clamp(a.legitimacy+(p.tradition?3:1));a.unrest=clamp(a.unrest-2);
   a.prestige=Math.max(0,a.prestige+(p.tradition?2:1));
   detail=own+' patronised '+(p.tradition||'its local institutions and customs')+'.';
   // Grounded local institutions reward distinct priorities.
   if(id==='fracal-the-pugnacious-dukedom'){a.prestige+=2;detail+=' Fighting-school patrons and champions recognise the favour.';}
   if(id==='greimat-the-sun-empire'||id==='odanta-the-all-god-abbey'){a.legitimacy=clamp(a.legitimacy+1);detail+=' Recognised observance strengthens the court’s standing.';}
   if(id==='tarwell-the-wheat-kingdom'){a.legitimacy=clamp(a.legitimacy+1);detail+=' The Wheat Guild and its customs reinforce local standing.';}
  }else if(kind==='consult'){
   f.cohesion=clamp(f.cohesion+6);f.observance=clamp(f.observance-2);f.pressure=clamp(f.pressure-6);
   a.unrest=clamp(a.unrest-5);a.legitimacy=clamp(a.legitimacy+2);
   detail=own+' convened delegates from its communities and heard their grievances.';
   if(['raatza','deiros-the-land-of-living-gods','rualed-the-enduring','the-league-of-thorns'].includes(id)){a.unrest=clamp(a.unrest-2);f.cohesion=clamp(f.cohesion+2);detail+=' This court’s own consultative traditions give the hearing additional force.';}
  }else{
   const b=w.actors[target],g=ensure(b),e=w.ties[key(id,target)],bonus=affinity(id,target,defs).bonus;
   const gain=6+bonus;e.rel=clamp(e.rel+gain);e.grievance=clamp((e.grievance||0)-1);
   f.cohesion=clamp(f.cohesion+3);g.cohesion=clamp(g.cohesion+1);f.observance=clamp(f.observance+1);a.prestige=Math.max(0,a.prestige+1);
   f.lastExchange[target]=turn;
   // Bound save growth: a maximum of twelve recent individual exchanges.
   const entries=Object.entries(f.lastExchange).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0])).slice(0,12);f.lastExchange=Object.fromEntries(entries);
   detail=own+' sponsored a cultural exchange with '+(defs[target]?.name||target)+'. Relations improved by '+gain+'.';
  }
  if(record)record(w,turn,id,'culture',target,detail,true);
  return {ok:true,detail,cost:q.cost,legitimacyDelta:a.legitimacy-originalLegit,unrestDelta:a.unrest-originalUnrest,target};
 }
 function score(a,turn){
  const f=ensure(a);if(!a?.active||a.gold<14||f.lastAction+2>turn)return 0;
  const traits=a.ruler?.traits||[];
  return Math.min(5,.2+Math.max(0,62-f.cohesion)/15+Math.max(0,a.unrest-20)/22+f.pressure/13+(traits.includes('Zealous')?.3:0));
 }
 function choose(w,a,defs,r,turn=w.turn){
  const f=ensure(a),p=profile(defs[a.id]),targets=options(w,a.id,defs,turn);
  if((f.pressure>=8||a.unrest>=25||f.cohesion<50)&&quote(w,a.id,'consult',defs,turn).ok)return {kind:'consult',target:null};
  if(targets.length&&r()<(f.policy==='exchange'?.5:.28)){
   const scored=targets.map(id=>({id,b:affinity(a.id,id,defs).bonus,rel:w.ties[key(a.id,id)].rel})).sort((x,y)=>y.b-x.b||x.rel-y.rel||x.id.localeCompare(y.id));
   return {kind:'exchange',target:scored[Math.floor(r()*Math.min(4,scored.length))].id};
  }
  if(p.tradition&&a.ruler?.traits?.includes('Zealous'))return {kind:'observe',target:null};
  return {kind:r()<.55?'observe':'consult',target:null};
 }
 // Territories retain their own customs when sovereignty changes. Difference
 // is counted only where both courts have documented practices and none in
 // common. An unknown culture does not count as "hostile" or "foreign".
 function tick(w,defs,turn=w.turn,record=null){
  if(w.cultureTick===turn)return;w.cultureTick=turn;
  const A=w.actors;for(const a of Object.values(A))ensure(a);
  const subjects={};for(const t of Object.values(A)){
   if(!t.annexedBy&&!t.overlord)continue;let owner=t.active?t.overlord:t.annexedBy;const visited=new Set([t.id]);
   while(owner&&A[owner]&&!A[owner].active&&!visited.has(owner)){visited.add(owner);owner=A[owner].annexedBy;}
   if(owner&&A[owner]?.active&&!visited.has(owner))(subjects[owner]||(subjects[owner]=[])).push(t);
  }
  for(const a of Object.values(A)){
   if(!a.active)continue;const f=ensure(a),own=profile(defs[a.id]);const lands=subjects[a.id]||[];
   let differing=0;for(const t of lands){const p=profile(defs[t.id]);if(own.tags.length&&p.tags.length&&!p.tags.some(x=>own.tags.includes(x)))differing+=t.active?.5:1;}
   const desired=Math.min(35,Math.ceil(differing*8*(f.policy==='observe'?1.2:f.policy==='consult'?.45:f.policy==='exchange'?.7:1)));
   f.pressure=clamp(f.pressure+Math.sign(desired-f.pressure)*Math.min(2,Math.abs(desired-f.pressure)),0,35);
   // Seasonal consequences are modest. A diverse court is not doomed: an
   // accommodating policy lowers administrative friction and recovers cohesion.
   if(turn%4===0){
    const before=f.cohesion;
    if(f.pressure>=8){f.cohesion=clamp(f.cohesion-Math.min(4,Math.ceil(f.pressure/9)));a.unrest=clamp(a.unrest+Math.min(4,Math.ceil(f.pressure/10)));}
    else if(f.cohesion<65&&a.unrest<35)f.cohesion=clamp(f.cohesion+1);
    else if(f.cohesion>72&&turn-f.lastAction>=8)f.cohesion=clamp(f.cohesion-1);
    if(f.cohesion<45){a.legitimacy=clamp(a.legitimacy-2);a.unrest=clamp(a.unrest+2);}
    if(f.cohesion>=80&&a.unrest>0)a.unrest=clamp(a.unrest-1);
    if(before>=45&&f.cohesion<45&&record)record(w,turn,a.id,'culture tension',null,(defs[a.id]?.name||a.id)+' faces disputes over its institutions and customs.',true);
   }
  }
 }
 const enc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
 function brief(a,c){
  if(!a)return '';const p=profile(c),f=ensure(a);
  return '<p><b>Faith:</b> '+enc(p.faith||'Specific observance not established')+'<br><b>Customs:</b> '+enc(p.tradition||'Specific customs not established')+'<br><span class="note">Cohesion '+f.cohesion+' · '+enc(POLICIES[f.policy])+'</span></p>';
 }
 function panel(w,id,defs,turn=w.turn,allowed=true){
  const a=w.actors[id];if(!a?.active)return '';const p=profile(defs[id]),f=ensure(a),opts=options(w,id,defs,turn).sort((x,y)=>String(defs[x].name).localeCompare(String(defs[y].name)));
  const target=opts[0],q=(k,t=null)=>quote(w,id,k,defs,turn,t),disabled=(k,t=null)=>!allowed||!q(k,t).ok?' disabled':'',button=(k,t=null)=>'<button class="small" data-culture-act="'+k+'"'+disabled(k,t)+' title="'+enc(!allowed?'No actions available':q(k,t).why||ACTIONS[k].desc)+'">'+enc(ACTIONS[k].name)+' ('+ACTIONS[k].cost+'g)</button>';
  return '<section class="card"><h2>Faith &amp; culture</h2>'+brief(a,defs[id])+
   '<div class="grid3"><div class="mini"><b>'+f.cohesion+'</b><span>Institutional cohesion</span></div><div class="mini"><b>'+f.observance+'</b><span>Local observances</span></div><div class="mini"><b>'+f.pressure+'</b><span>Integration pressure</span></div></div>'+
   '<p class="note">These measures describe the strength of institutions and customs, not the private faith of every subject. Ancestry alone does not determine beliefs.</p>'+
   '<div class="row">'+button('observe')+' '+button('consult')+'</div>'+
   '<p class="note">'+enc(ACTIONS.observe.desc)+' '+enc(ACTIONS.consult.desc)+'</p>'+
   '<label for="culture-target">Known court for cultural exchange</label><select id="culture-target"'+(!opts.length?' disabled':'')+'>'+(!opts.length?'<option value="">None available</option>':opts.map(t=>'<option value="'+enc(t)+'">'+enc(defs[t].name)+' · '+enc(affinity(id,t,defs).description)+'</option>').join(''))+'</select>'+
   button('exchange',target)+'<p class="note">'+enc(ACTIONS.exchange.desc)+' Each institution can receive support once every two seasons.</p></section>';
 }
 return {profile,ensure,affinity,warRestriction,targetBonus,afterDiplomacy,options,quote,action,score,choose,tick,brief,panel,ACTIONS,POLICIES};
});
