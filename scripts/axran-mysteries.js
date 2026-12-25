/* Axran: wonders, archives, artifacts and inherited magical potential.
   The historical notes below quote/paraphrase the realm source, while
   discoveries and resulting objects are explicitly alternate-history play. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranMysteries=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const clamp=(v,l=0,h=100)=>Math.min(h,Math.max(l,Math.round(v||0)));
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const name=(defs,id)=>defs[id]?.name||id;
const byPrefix=(defs,p)=>Object.keys(defs).find(id=>id.startsWith(p));
const actor=(w,id)=>w.actors?.[id];
const personKey=p=>p?.axId||p?.id||null;
const living=p=>!!p&&!p.deceased&&p.alive!==false;
const C=()=>globalThis.AxranCharacter||(typeof module==='object'&&module.exports&&typeof require==='function'?(()=>{try{return require('./character-engine.js')}catch{return null}})():null);
const findPerson=(a,id)=>[a?.ruler,a?.house?.spouse,...(a?.house?.children||[]),...(a?.council||[])].find(p=>living(p)&&personKey(p)===id);
const traits={
 'draconic-season':{name:'Wyrm-witch descent',source:'Haxadruk’s noble lines descend from the marriage alliance of the season witches and dragons of Chamma.',effect:'Affinity improves seasonal and protective research; a manifested ruler recovers more readily when strained.'},
 'cloud-giant':{name:'Cloud-giant descent',source:'Jotnor’s nobility includes humans tracing descent from giants; Thrym Odegaard is specifically described as cloud-giant descended.',effect:'Manifested potential improves training and recovered heirloom study.'},
 'umbral-dragon':{name:'Umbral-dragon descent',source:'Skyming’s ruling houses trace their ancestry to Umbral Dragons.',effect:'Manifested affinity improves shadow-related investigations and concealment.'},
 'sorcerous-potential':{name:'Traced sorcerous potential',source:'Verelin’s genealogical library researches sorcerous bloodlines; a particular bloodline can only be attested after inquiry.',effect:'A manifested affinity improves research involving magical objects and records.'}
};
const CANON_LINES=[
 ['haxadruk','draconic-season','Halveka Iceheart'],['jotnor','cloud-giant','Thrym Odegaard'],['skyming','umbral-dragon',null]
];
const CANON_RELICS=[
 {id:'tarn-banshee-crown',prefix:'the-queendom-of-tarn',title:'The Banshee Crown',status:'Recorded royal regalia; guarded by Tarn',lore:'A powerful banshee imprisoned in the crown; an heir must survive its wail. It belongs to Tarn and its heir must prove worthy of it.'},
 {id:'xadal-legend-deck',prefix:'xadal',title:'The legendary harrow deck',status:'Rumoured; fate and whereabouts unverified',lore:'Xadal is said to have produced a deck capable of altering fate. Lesser decks do not establish that the legendary object has been found.'},
 {id:'iwaar-sacred-crystals',prefix:'iwaar',title:'Sacred crystals of Iwaar',status:'Protected religious relics',lore:'Crystals are associated with the Stone Guard’s divine petrification. Neither generic discovery nor market purchase makes them court property.'},
 {id:'godfall-relics',prefix:'deiros',title:'Godfall’s ancient relics',status:'Reported from a restricted holy site',lore:'Godfall is said to rest on a divine graveyard with relics. Excavation is heavily restricted; no specific divine relic is invented as confirmed history.'},
 {id:'jotnor-treasures',prefix:'jotnor',title:'Manteiah’s treasures',status:'In the Titan’s care',lore:'The Titan Manteiah has shared treasures; requests do not establish a right to steal or automatically possess them.'}
];
const T=[
 {id:'gandra-heirloom',prefix:'gandra',title:'The unclaimed spearhead',lore:'Gandra’s spears and spearheads are frequently heirloom, masterwork or magical, passed through generations.',lead:'A damaged spearhead is offered for examination; several households dispute its ownership.',cost:8,delay:2,chance:.78,skill:'martial',
  evidence:['The estate records and a smith’s tests agree that the spearhead is a working enchanted heirloom.','The smith can attest its workmanship, but an enchantment and ownership remain uncertain.'],
  item:{title:'Reclaimed Gandra spearhead',power:'Martial study',invoke:'study',note:'A family heirloom of Gandra; no claim to Vallo Kallas’s spear.'},
  choices:[{key:'return',label:'Return it to its documented family',prestige:5,relation:5,unrest:-2,custody:'source',follow:'The household remembers the return of the heirloom.',later:{prestige:2}},
   {key:'petition',label:'Negotiate a lawful transfer for the court (10 gold)',cost:10,prestige:2,relation:3,custody:'sponsor',confirmed:true,follow:'The family accepts the settlement and retains its account of the spearhead.',later:{relation:2}},
   {key:'archive',label:'Place the disputed object in protected custody',prestige:1,unrest:-2,custody:'sealed',follow:'The family dispute cools while the object remains safe.',later:{unrest:-1}}]},
 {id:'xadal-harrow',prefix:'xadal',title:'An ordinary deck with extraordinary signs',lore:'Xadal’s diviners are noted for harrow decks, and one legendary deck said to alter fate is attributed to the land.',lead:'A minor diviner offers a deck of uncertain provenance. Nobody can substantiate a connection to the legendary original.',cost:10,delay:3,chance:.58,skill:'intrigue',evidence:['The diviners agree it is a lesser enchanted deck, not the legendary Harrow.','The deck’s unusual omens are not proof of any enchantment.'],
  item:{title:'A lesser deck of Xadal',power:'Divination consultation',invoke:'omen',note:'A lesser deck; the legendary deck remains unverified.'},
  choices:[{key:'consult',label:'Ask the diviners to share the verified readings',prestige:4,relation:5,custody:'source',follow:'The consultation strengthens the court’s reputation with the diviner schools.',later:{relation:2}},
   {key:'keep',label:'Commission custody of the lesser deck (12 gold)',cost:12,custody:'sponsor',confirmed:true,stress:3,follow:'Several readings prove useful, though one cannot be interpreted.',later:{prestige:2}},
   {key:'public',label:'Make the omen public despite the uncertainty',prestige:7,unrest:4,stress:5,follow:'Patrons argue over the prediction and blame the court for treating it as certain.',later:{prestige:-4,unrest:5}}]},
 {id:'verelin-lineage',prefix:'verelin',title:'The unanswered genealogy',lore:'Vosu’s Vault researches sorcerous bloodlines and has exposed tangled family trees.',lead:'An archivist offers to investigate a living ruler’s genealogy. Findings may be ordinary, disputed or reveal potential.',cost:11,delay:3,chance:.55,skill:'intrigue',blood:'sorcerous-potential',
  evidence:['The comparison supports an unusual sorcerous potential for the examined person. Its significance is uncertain until further generations are observed.','The archivists find no conclusive evidence of magical potential in this person.'],
  choices:[{key:'declare',label:'Record any verified result in the public genealogy',blood:'public',prestige:5,relation:5,unrest:1,follow:'The revised genealogy attracts scholarly correspondence and new marriage inquiries.',later:{prestige:2,relation:2}},
   {key:'private',label:'Keep verified findings with the household alone',blood:'private',prestige:1,stress:-4,follow:'The household remembers the court’s protection of its private genealogy.',later:{unrest:-2}},
   {key:'reject',label:'Decline to certify the uncertain claim',prestige:1,unrest:-2,follow:'The archivists retain their evidence without adding an asserted lineage.',later:{relation:1}}]},
 {id:'deiros-fragment',prefix:'deiros',title:'An object in the restricted catalogue',lore:'Godfall’s divine graveyard is reputed to contain ancient bodies and relics; digging is heavily restricted.',lead:'An object appears in an inventory submitted to the temple council. Its origin is contested; the survey does not involve excavation.',cost:12,delay:3,chance:.34,skill:'intrigue',
  evidence:['The temple survey confirms a faint unusual planar resonance, but cannot identify any particular god or Titan.','The claim is inconclusive; no divine provenance can be certified.'],
  choices:[{key:'temple',label:'Return the findings to the custodial temple council',prestige:5,relation:5,unrest:-1,follow:'The council includes the careful account in its restricted archive.',later:{relation:3}},
   {key:'publish',label:'Publish only the witnessed resonance, not a divine attribution',prestige:3,relation:1,follow:'Scholars have corrected overconfident rumours using the report.',later:{prestige:2}},
   {key:'fame',label:'Claim a divine connection that the evidence cannot establish',prestige:8,unrest:5,relation:-5,follow:'Temple representatives condemn the unsupported attribution.',later:{prestige:-5,unrest:5,relation:-4}}]},
 {id:'jekash-prototype',prefix:'jekash',title:'The restoration dilemma',lore:'Unicorn University restores objects and people; sometimes research has restored prototypes intentionally destroyed.',lead:'A broken magical apparatus reaches the university. The commission must decide whether repair is prudent or dangerous.',cost:12,delay:3,chance:.67,skill:'stewardship',
  evidence:['The research team identifies one repeatable benign restorative function. Other original functions remain unknown.','The fragments cannot be assembled safely; additional claims about the apparatus remain unproven.'],
  item:{title:'Restored teaching apparatus',power:'Restorative training',invoke:'restoration',note:'An experimental restorative object, with modest properties observed by its makers.'},
  choices:[{key:'university',label:'Leave the verified prototype with the university',prestige:5,relation:5,custody:'source',follow:'Students are admitted to a supervised demonstration.',later:{prestige:2}},
   {key:'license',label:'Pay for lawful supervised custody (14 gold)',cost:14,custody:'sponsor',confirmed:true,prestige:2,follow:'The licensing faculty requests that instructions remain under supervision.',later:{relation:2}},
   {key:'destroy',label:'Quarantine the fragments and reject the repair',custody:'sealed',prestige:1,unrest:-3,follow:'The faculty records the reasoning and closes the file.',later:{unrest:-1}}]},
 {id:'jotnor-basket',prefix:'jotnor',title:'The beanstalk weaver’s trial',lore:'Jotnor harvests the beanstalk sustainably and makes masterful magical baskets; Manteiah guards her treasures.',lead:'A weaver petitions for a supervised commission, explicitly excluding treasures from the cloud castle.',cost:7,delay:2,chance:.82,skill:'stewardship',
  evidence:['The weaver has made a working, modest enchanted basket from sustainably harvested fibre.','The basket is exceptionally crafted, but proves ordinary in the available tests.'],
  item:{title:'A beanstalk-fibre basket',power:'Safe cargo',invoke:'cargo',note:'Local craftwork, not Manteiah’s private treasure.'},
  choices:[{key:'gift',label:'Offer the craftwork to the local guild',prestige:3,relation:5,custody:'source',follow:'The guild recognizes the commission and invites further trade.',later:{relation:2}},
   {key:'purchase',label:'Purchase the documented craftwork (9 gold)',cost:9,custody:'sponsor',confirmed:true,prestige:1,follow:'The weaver records how the purchased fibres were harvested.',later:{prestige:1}},
   {key:'plain',label:'Thank the weaver without awarding a magical designation',prestige:2,unrest:-1,follow:'The result remains in the guild records.',later:{relation:1}}]},
 {id:'dovaris-records',prefix:'dovaris',title:'An archive that must not become prophecy',lore:'Dovaris suppresses records and artifacts related to the Eternal King’s return and the old war.',lead:'Monastic custodians dispute whether an anonymous fragment should be catalogued or locked away. It offers no proof of a returning sovereign.',cost:8,delay:3,chance:.45,skill:'intrigue',
  evidence:['The fragment appears old, but nothing corroborates the claimed prophecy.','Its date and connection to the old war cannot be confirmed.'],
  choices:[{key:'respect',label:'Honor the custody agreement and close the record',prestige:2,relation:6,unrest:-2,follow:'The monasteries recognize the sponsor’s restraint.',later:{relation:3}},
   {key:'restricted',label:'Seek permission for a restricted scholarly summary',prestige:4,relation:2,follow:'Custodians allow a brief account that does not reproduce the disputed prophecy.',later:{prestige:2}},
   {key:'sensational',label:'Publicize the disputed prophecy as certainty',prestige:7,unrest:6,relation:-8,follow:'Monastic authorities dispute the publication and seek to restrict future access.',later:{unrest:5,relation:-4}}]},
 {id:'alacruth-mask',prefix:'alacruth',title:'A mask of contested authority',lore:'Alacruth’s fey curse was sealed or destroyed; noble masks mark authority and false claims are severely punished.',lead:'A mask bears unfamiliar house symbols. A rumour invokes the old sealed curse, but there is no evidence that the curse has returned.',cost:8,delay:2,chance:.62,skill:'intrigue',
  evidence:['Recognized craftspeople identify the mask as a later imitation, not proof of a surviving curse.','The symbols cannot be attributed reliably; no ancient curse is established.'],
  choices:[{key:'registry',label:'Let the masked houses reconcile their records',prestige:3,relation:4,unrest:-2,follow:'The registry records the disputed mask without granting false authority.',later:{unrest:-2}},
   {key:'disclose',label:'Publicly distinguish imitation from historical evidence',prestige:4,relation:1,follow:'The explanation prevents some claimants from exploiting the rumour.',later:{prestige:2}},
   {key:'conceal',label:'Keep the report private rather than certify authority',prestige:1,unrest:3,follow:'An unrelated mask dispute revives suspicions about the record.',later:{unrest:3}}]},
 {id:'iwaar-guarded',prefix:'iwaar',title:'A petition from the Stone Guard',lore:'Iwaar practices willing petrification to preserve life, and keeps willing subjects safe pending revival or contract conditions.',lead:'The custodian of a willingly petrified petitioner asks for help verifying whether their contract conditions have been met. No sacred statue is offered for sale.',cost:10,delay:4,chance:.63,skill:'diplomacy',
  evidence:['The records identify a lawful path toward revival, subject to the Guard’s consent.','The trigger stipulated in the contract has not yet been demonstrated.'],
  choices:[{key:'aid',label:'Fund the consenting petitioner’s lawful care',cost:6,prestige:5,relation:5,health:4,follow:'The Stone Guard acknowledges the assistance and maintains the petitioner in its care.',later:{relation:2,health:3}},
   {key:'wait',label:'Respect the contract and continue safe preservation',prestige:2,relation:4,unrest:-1,follow:'The guard reaffirms the terms; safe preservation continues.',later:{relation:2}},
   {key:'urge',label:'Press for premature intervention',prestige:4,relation:-6,unrest:3,follow:'The Guard refuses intervention without verified consent and conditions.',later:{relation:-3,prestige:-2}}]},
 {id:'ribenia-signal',prefix:'ribenia',title:'A signal beyond the watched bay',lore:'Ribenia’s Cackling Fleet keeps watch on Banshee Bay; undead ships are said to sail again on moonless nights.',lead:'A watch crew reports an unexpected signal. They seek support to verify it without relinquishing their established watch.',cost:9,delay:2,chance:.57,skill:'martial',
  evidence:['The watch verifies a hostile spectral disturbance and retains control of the bay.','The observers cannot distinguish weather, ordinary traffic and a spectral disturbance.'],
  choices:[{key:'watch',label:'Fund the watch and preserve its records',cost:5,prestige:5,relation:5,follow:'The watch strengthens its standing and shares a careful record with the sponsor.',later:{relation:2}},
   {key:'survey',label:'Commission a safer follow-up survey',prestige:2,relation:3,follow:'The fleet reports that normal patrols have resumed.',later:{unrest:-1}},
   {key:'boast',label:'Advertise an unverified triumph over the disturbance',prestige:8,unrest:2,relation:-3,follow:'The fleet objects to the boast; the threat was not established as defeated.',later:{prestige:-5,relation:-3}}]},
 {id:'alati-dream',prefix:'alati',title:'The dream the poet will not certify',lore:'Alati practices dream magic; its people claim descent from Dream Dragons and tell of Alatimarsusu dreaming beneath Mount Amta.',lead:'A poet brings an unusually vivid dream. The dream schools differ over whether it has significance.',cost:7,delay:2,chance:.40,skill:'intrigue',
  evidence:['Several practitioners independently report similar imagery, without establishing that the great dragon sent it.','The recorded imagery varies too greatly to certify a common omen.'],
  choices:[{key:'art',label:'Patronize a poetic account, labelled as a dream',prestige:5,relation:3,stress:-5,follow:'The poet’s interpretation is appreciated without becoming an asserted prophecy.',later:{prestige:2}},
   {key:'schools',label:'Leave interpretation to the dream schools',prestige:2,relation:4,follow:'The schools thank the sponsor for leaving the question open.',later:{relation:2}},
   {key:'omen',label:'Proclaim the dream a certain political omen',prestige:8,unrest:4,follow:'Differences in interpretation create a fresh dispute over the supposed omen.',later:{unrest:5,prestige:-3}}]},
 {id:'haxadruk-wards',prefix:'haxadruk',title:'Testing the season wards',lore:'The witches of Haxadruk developed magic to blunt harsh seasons, and their noble bloodlines have strong draconic blood.',lead:'A local school seeks a controlled test of a weather ward; the terms of the ancient marriage bargain remain private.',cost:11,delay:3,chance:.71,skill:'stewardship',
  evidence:['A repeatable protective effect is demonstrated, without disclosing the ancient bargain.','The experiment remains too variable to support a repeatable protection.'],
  choices:[{key:'support',label:'Support the protective tradition without claiming new rights',prestige:4,relation:5,health:4,follow:'The school offers further supervised warding guidance.',later:{health:4}},
   {key:'share',label:'Publish practical observations with the school’s consent',prestige:5,relation:3,follow:'Neighboring scholars request correspondence on the reported effect.',later:{prestige:2}},
   {key:'monopoly',label:'Demand exclusive control of the research',prestige:7,unrest:4,relation:-7,follow:'The season witches refuse an exclusive concession.',later:{relation:-4,prestige:-3}}]}
];
const byId=Object.fromEntries(T.map(t=>[t.id,t]));
function lines(p){if(!p)return [];if(!Array.isArray(p.bloodlines))p.bloodlines=[];return p.bloodlines}
function addLine(p,k,origin,confidence,manifested,disclosed=true,extra={}){
 if(!p||!traits[k])return null;
 const old=lines(p).find(x=>x.kind===k);if(old){old.manifested=old.manifested||!!manifested;old.disclosed=old.disclosed||!!disclosed;return old;}
 const line={kind:k,source:origin,confidence,manifested:!!manifested,disclosed:!!disclosed,...extra};lines(p).push(line);return line;
}
function inherit(child,parents,turn=0){
 if(!child)return child;child.bloodlineBirthChecked=true;child.bloodlineBirthTurn=child.bloodlineBirthTurn??turn;
 for(const parent of (parents||[]).filter(Boolean))for(const l of lines(parent)){
  if(!traits[l.kind]||lines(child).some(x=>x.kind===l.kind))continue;
  // Genealogy persists in all descendants. Manifested gift, independently,
  // is a deterministic simulation outcome; ancestry and age are untouched.
  const odds=l.manifested?.55:.26,roll=hash(personKey(child)+'|'+l.kind+'|'+child.bloodlineBirthTurn)%1000/1000;
  addLine(child,l.kind,l.source,'Generated descendant',roll<odds,l.disclosed,{from:personKey(parent)});
 }
 return child;
}
function ensure(w,defs){
 if(!w)return null;
 if(!w.mysteries||w.mysteries.version!==1){
  w.mysteries={version:1,cases:{},relics:{},lastTick:null,canon:[],seed:hash((w.seed??0)+'|wonders')};
  for(const t of T){const site=byPrefix(defs,t.prefix);if(site)w.mysteries.cases[t.id]={id:t.id,site,phase:'dormant',available:Math.max(2,(w.turn||0)+2+hash(t.id+'|'+w.mysteries.seed)%9),sponsor:null,history:[]}}
  for(const r of CANON_RELICS){const site=byPrefix(defs,r.prefix);if(site)w.mysteries.canon.push({...r,site})}
  for(const [prefix,k,expected] of CANON_LINES){const id=byPrefix(defs,prefix),a=actor(w,id),p=a?.ruler;if(!a?.active||!p||a.reigns>0||expected&&!String(p.name).includes(expected))continue;addLine(p,k,id,'Recorded noble descent',true,true);
   for(const ch of a.house?.children||[])if(!lines(ch).length)inherit(ch,[p,a.house.spouse],w.turn||0);
  }
 }
 return w.mysteries;
}
function syncPlayer(w,id,s,defs){
 ensure(w,defs);const a=actor(w,id),p=a?.ruler,l=s?.ruler;if(!p||!l)return;
 const lk=personKey(l);
 if(Array.isArray(l.bloodlines)){p.bloodlines=l.bloodlines;}
 else if(a.reigns===0||lk&&p.mysteryLocalId===lk){l.bloodlines=lines(p);p.bloodlines=l.bloodlines;}
 else {l.bloodlines=[];p.bloodlines=l.bloodlines;}
 if(lk)p.mysteryLocalId=lk;
 // Rebind deserialized duplicates; preserve actual child identity and prior
 // birth records before adding any newly born children.
 for(const child of s.house?.children||[])inherit(child,[l,s.house.spouse],s.turn||w.turn||0);
}
function hasLine(p,k){return !!p?.bloodlines?.find(x=>x.kind===k&&x.manifested)}
function affinity(a,t){
 const p=a?.ruler;
 if(hasLine(p,'sorcerous-potential')&&['intrigue','stewardship'].includes(t.skill))return .13;
 if(hasLine(p,'draconic-season')&&['haxadruk-wards','iwaar-guarded','alati-dream'].includes(t.id))return .18;
 if(hasLine(p,'cloud-giant')&&['gandra-heirloom','jotnor-basket','ribenia-signal'].includes(t.id))return .17;
 if(hasLine(p,'umbral-dragon')&&['alacruth-mask','dovaris-records'].includes(t.id))return .14;
 return 0;
}
function rel(w,a,b){return w.ties?.[[a,b].sort().join('|')]}
function accessible(w,id,c){
 if(id===c.site)return true;const e=rel(w,id,c.site);
 return !!e?.knowledge&&e.rel>=40&&!e.rival;
}
function check(w,id,c,turn,defs,action,api={}){
 const a=actor(w,id),t=byId[c?.id];if(!a?.active||!t)return {ok:false,why:'No active sponsor or known inquiry.'};
 if(c.phase==='dormant'||turn<c.available)return {ok:false,why:'The matter has not arisen.'};
 if(action==='investigate'){
  if(c.phase!=='rumoured')return {ok:false,why:'This inquiry is already in progress or concluded.'};
  if(!actor(w,c.site)?.active)return {ok:false,why:'The custodial court is no longer independent.'};
  if(!accessible(w,id,c))return {ok:false,why:'Establish peaceful diplomatic contact first.'};
  const cost=Math.max(3,t.cost-(affinity(a,t)>0?2:0));return a.gold<cost?{ok:false,why:'Not enough gold.'}:{ok:true,cost};
 }
 const opt=t.choices.find(x=>x.key===action);
 if(!opt||c.phase!=='evidence'||c.sponsor!==id)return {ok:false,why:'No available decision for this sponsor.'};
 if(opt.confirmed&&!c.confirmed)return {ok:false,why:'The object is not verified; lawful custody cannot be negotiated.'};
 if(a.gold<(opt.cost||0))return {ok:false,why:'Not enough gold.'};
 return {ok:true,cost:opt.cost||0,opt};
}
function record(w,c,turn,text,api,kind='mystery'){
 c.history.push({turn,text});if(c.history.length>8)c.history.shift();
 api?.record?.(w,turn,c.sponsor||c.site,kind,c.site,text,true);
}
function effect(w,id,c,e,turn,defs,api){
 const a=actor(w,id);if(!a?.active)return;
 a.gold=Math.max(0,a.gold+(e.gold||0));a.prestige=Math.max(0,a.prestige+(e.prestige||0));
 a.unrest=clamp(a.unrest+(e.unrest||0));a.legitimacy=clamp(a.legitimacy+(e.legitimacy||0));
 const chars=C(),q=chars?.ensure(a.ruler);if(q){q.health=clamp(q.health+(e.health||0));q.stress=clamp(q.stress+(e.stress||0));}
 if(e.relation&&id!==c.site&&actor(w,c.site)?.active){const tie=api.relation?.(w,id,c.site,defs)||rel(w,id,c.site);if(tie)tie.rel=clamp(tie.rel+e.relation);}
 if(e.relation&&id===c.site)a.legitimacy=clamp(a.legitimacy+Math.trunc(e.relation/2));
}
function act(w,id,caseId,choice,turn,defs,api={}){
 const m=ensure(w,defs),c=m.cases[caseId],t=byId[caseId],a=actor(w,id),q=check(w,id,c,turn,defs,choice,api);
 if(!q.ok)return q;
 a.gold-=q.cost;
 if(choice==='investigate'){
  c.phase='researching';c.sponsor=id;c.opened=turn;c.ready=turn+t.delay+(hash(c.id+'|'+id+'|'+turn)%2);c.roll=hash(m.seed+'|'+id+'|'+caseId+'|'+turn)%1000/1000;
  if(t.blood){c.subjectId=personKey(a.ruler);c.subjectName=a.ruler?.name||'the ruler';}
  const detail=name(defs,id)+' sponsored an inquiry into '+t.title.toLowerCase()+' in '+name(defs,c.site)+'.';
  record(w,c,turn,detail,api);return {ok:true,detail,cost:q.cost};
 }
 const e=q.opt;effect(w,id,c,e,turn,defs,api);
 if(t.blood&&e.blood&&c.confirmed){
  const p=findPerson(a,c.subjectId);
  if(p){addLine(p,t.blood,c.site,'Verified potential in generated play',true,e.blood==='public');c.bloodResult={person:c.subjectId,kind:t.blood,disclosed:e.blood==='public'};}
  else c.bloodResult={person:c.subjectId,archived:true};
 }
 if(t.item&&c.confirmed&&e.custody){
  const rid='wonder-'+caseId;
  m.relics[rid]={id:rid,caseId,title:t.item.title,site:c.site,holder:e.custody==='sponsor'?id:c.site,custody:e.custody==='sealed'?'sealed':'documented',power:t.item.power,invoke:t.item.invoke,description:t.item.note,acquired:turn,lastUse:null,uses:0,history:[{turn,holder:e.custody==='sponsor'?id:c.site,reason:e.label}]};
  c.relic=rid;
 }
 c.phase='resolved';c.resolved=turn;c.choice=choice;c.follow={due:turn+3+hash(caseId+'|'+choice+'|'+turn)%4,text:e.follow,effects:e.later||{},done:false};
 const detail=t.title+': '+e.label.replace(/ \(\d+ gold\)$/,'')+'.';
 record(w,c,turn,detail,api);return {ok:true,detail,cost:q.cost,relic:c.relic||null};
}
function invokeQuote(w,id,relicId,turn,defs){
 const m=ensure(w,defs),r=m.relics[relicId],a=actor(w,id);
 if(!r||r.holder!==id||r.custody!=='documented'||!a?.active)return {ok:false,why:'The court has no usable custody of this object.'};
 if(r.lastUse!=null&&turn-r.lastUse<4)return {ok:false,why:'This wonder can be invoked only once a year.'};
 return {ok:true};
}
function invoke(w,id,relicId,turn,defs,api={}){
 const q=invokeQuote(w,id,relicId,turn,defs);if(!q.ok)return q;
 const m=w.mysteries,r=m.relics[relicId],a=actor(w,id),p=a.ruler,chars=C(),cv=chars?.ensure(p);r.lastUse=turn;r.uses++;
 let detail='';
 if(r.invoke==='study'){a.prestige+=3;chars?.gain(p,'martial',hasLine(p,'cloud-giant')?5:3);detail='Studied the recovered heirloom with its documented martial tradition.';}
 else if(r.invoke==='restoration'){if(cv)cv.health=clamp(cv.health+8);chars?.gain(p,'stewardship',2);detail='Used the teaching apparatus under its restorative instructions.';}
 else if(r.invoke==='cargo'){a.gold+=5;detail='The basket supported a small safe-cargo delivery.';}
 else if(r.invoke==='omen'){
  const favourable=hash(r.id+'|'+turn+'|'+id)%100<65;a.prestige=Math.max(0,a.prestige+(favourable?4:-2));if(cv)cv.stress=clamp(cv.stress+(favourable?-4:5));
  detail=favourable?'A modest harrow reading offered reassurance.':'A troubling reading unsettled the court; its meaning is not fixed.';
 }else return {ok:false,why:'The object has no repeatable invocation.'};
 r.history.push({turn,holder:id,reason:detail});if(r.history.length>6)r.history.shift();
 api.record?.(w,turn,id,'relic use',r.site,detail,true);return {ok:true,detail};
}
function tick(w,defs,turn,home,api={}){
 const m=ensure(w,defs);if(!m||m.lastTick===turn)return; m.lastTick=turn;
 for(const c of Object.values(m.cases)){
  const t=byId[c.id];if(!t)continue;
  const a=actor(w,c.sponsor),site=actor(w,c.site);
  if(c.phase==='dormant'&&turn>=c.available&&site?.active)c.phase='rumoured';
  if(c.phase==='researching'&&turn>=c.ready){
   if(!a?.active&&c.sponsor!=='company'){c.phase='abandoned';record(w,c,turn,'The inquiry lapsed with the sponsor’s court.',api);continue}
   const ability=c.sponsor==='company'?0:(C()?.effective(a.ruler,t.skill)??a.ruler?.skills?.[t.skill]??4)-5;
   c.confirmed=c.roll<Math.max(.12,Math.min(.93,t.chance+ability*.025+(c.sponsor==='company'?(c.companyResearchBonus||0):affinity(a,t))));
   c.phase='evidence';c.evidence=t.evidence[c.confirmed?0:1];c.reported=turn;
   record(w,c,turn,t.title+': '+c.evidence,api);
  }
  if(c.phase==='resolved'&&c.sponsor!=='company'&&c.follow&&!c.follow.done&&turn>=c.follow.due){
   c.follow.done=true;if(a?.active)effect(w,c.sponsor,c,c.follow.effects,turn,defs,api);
   record(w,c,turn,c.follow.text,api,'mystery consequence');
  }
  // A real rare decision for the local AI court, spending from the existing
  // budget. No magical travel, duplicate treasures, or guaranteed outcomes.
  if(c.phase==='rumoured'&&site?.active&&c.site!==home&&site.gold>=t.cost+22&&hash(m.seed+'|ai|'+c.id+'|'+turn)%100<12)act(w,c.site,c.id,'investigate',turn,defs,api);
  if(c.phase==='evidence'&&c.sponsor!==home&&a?.active&&turn>c.reported){
    const choices=t.choices.filter(e=>check(w,c.sponsor,c,turn,defs,e.key,api).ok);
    if(choices.length){
     const risky=choices.filter(e=>(e.unrest||0)>2),ambitious=a.ruler?.traits?.includes('Ambitious')||a.ruler?.traits?.includes('Proud');
     const funds=choices.filter(e=>e.custody==='sponsor'&&a.gold>=35+(e.cost||0));
     const pool=ambitious&&risky.length&&hash(c.id+'|ambition|'+turn)%100<25?risky:funds.length&&hash(c.id+'|custody|'+turn)%100<35?funds:choices.filter(e=>(e.unrest||0)<=2);
     const candidates=pool.length?pool:choices;act(w,c.sponsor,c.id,candidates[hash(c.id+'|decision|'+turn)%candidates.length].key,turn,defs,api);
    }
  }
 }
 for(const r of Object.values(m.relics)){
  const holder=actor(w,r.holder);
  if(holder&&!holder.active&&holder.annexedBy&&r.custody==='documented'){
   const winner=api.ownerId?.(w,r.holder)||holder.annexedBy;if(actor(w,winner)?.active){r.holder=winner;r.history.push({turn,holder:winner,reason:'Court absorbed and recorded relic custody transferred.'});if(r.history.length>6)r.history.shift();}
  }
 }
 if(turn%4===0)for(const a of Object.values(w.actors||{}))if(a.active&&a.ruler){
  const p=a.ruler;for(const kid of a.house?.children||[])inherit(kid,[p,a.house.spouse],turn);
  if(a.id!==home&&hasLine(p,'draconic-season')){const q=C()?.ensure(p);if(q&&q.stress>=50)q.health=clamp(q.health+2);}
 }
}
function companyQuote(w,co,id,choice,defs){
 const m=ensure(w,defs),c=m.cases[id],t=byId[id];if(!co||co.over||co.partyOver||co.storyPhase<4||co.actions<1)return {ok:false,why:'No company action available.'};
 if(!c||!t||co.location!==c.site)return {ok:false,why:'Travel to the custodian’s realm.'};
 if(t.blood)return {ok:false,why:'A ruler’s private genealogy requires their own consent and commission.'};
 if(choice==='investigate'){
  if(c.phase!=='rumoured'||!actor(w,c.site)?.active)return {ok:false,why:'No open lead.'};
  if((co.contacts?.[c.site]??50)<40)return {ok:false,why:'The custodians must trust the company first.'};
  const cost=Math.max(3,t.cost-3);return co.gold>=cost&&co.supplies>=1?{ok:true,cost}:{ok:false,why:'Requires gold and one provision.'};
 }
 const opt=t.choices.find(o=>o.key===choice);
 if(c.sponsor!=='company'||c.phase!=='evidence'||!opt||opt.confirmed&&!c.confirmed)return {ok:false,why:'No available decision.'};
 return co.gold>=(opt.cost||0)?{ok:true,cost:opt.cost||0,opt}:{ok:false,why:'Not enough gold.'};
}
function companyEffect(co,c,e){
 co.gold=Math.max(0,co.gold+(e.gold||0));co.renown=Math.max(0,co.renown+(e.prestige||0));
 co.health=clamp(co.health+(e.health||0));co.morale=clamp(co.morale-(e.stress||0)-Math.max(0,e.unrest||0));
 co.contacts=co.contacts||{};co.contacts[c.site]=clamp((co.contacts[c.site]??50)+(e.relation||0));
}
function companyAct(w,co,id,choice,defs,api={}){
 const q=companyQuote(w,co,id,choice,defs);if(!q.ok)return q;
 const m=w.mysteries,c=m.cases[id],t=byId[id],turn=co.turn;co.gold-=q.cost;co.actions--;
 if(choice==='investigate'){
  co.supplies--;c.phase='researching';c.sponsor='company';c.opened=turn;c.ready=turn+t.delay+(hash(c.id+'|company|'+turn)%2);c.roll=hash(m.seed+'|company|'+id+'|'+turn)%1000/1000;c.companyResearchBonus=co.mode==='third'?.10:.03;
  const detail='Sponsored a local inquiry: '+t.title+'.';record(w,c,turn,detail,api);return {ok:true,detail};
 }
 const e=q.opt;companyEffect(co,c,e);
 if(t.item&&c.confirmed&&e.custody){
  const rid='wonder-'+id,holder=e.custody==='sponsor'?'company':c.site;
  m.relics[rid]={id:rid,caseId:id,title:t.item.title,site:c.site,holder,custody:e.custody==='sealed'?'sealed':'documented',power:t.item.power,invoke:t.item.invoke,description:t.item.note,acquired:turn,lastUse:null,uses:0,history:[{turn,holder,reason:e.label}]};c.relic=rid;
 }
 c.phase='resolved';c.resolved=turn;c.choice=choice;c.follow={due:turn+3+hash(id+'|'+choice+'|'+turn)%4,text:e.follow,effects:e.later||{},done:false};
 const detail=t.title+': '+e.label.replace(/ \(\d+ gold\)$/,'')+'.';record(w,c,turn,detail,api);return {ok:true,detail};
}
function companyInvoke(w,co,id,defs,api={}){
 const m=ensure(w,defs),r=m.relics[id];
 if(!co||co.over||co.partyOver||co.storyPhase<4||!co.actions||!r||r.holder!=='company'||r.custody!=='documented'||r.lastUse!=null&&co.turn-r.lastUse<4)return {ok:false,why:'The company has no available invocation.'};
 co.actions--;r.lastUse=co.turn;r.uses++;
 let detail='Studied '+r.title+'.';
 if(r.invoke==='study')co.renown+=3;
 else if(r.invoke==='restoration'){co.health=clamp(co.health+8);detail='The teaching apparatus supported the company’s recovery.';}
 else if(r.invoke==='cargo'){co.supplies+=3;detail='The beanstalk basket supported a small shipment of provisions.';}
 else if(r.invoke==='omen'){const favourable=hash(r.id+'|'+co.turn+'|company')%100<65;co.morale=clamp(co.morale+(favourable?7:-5));detail=favourable?'The lesser deck offered reassurance.':'A troubling reading unsettled the party.';}
 r.history.push({turn:co.turn,holder:'company',reason:detail});if(r.history.length>6)r.history.shift();return {ok:true,detail};
}
function companyTick(w,co,defs,api={}){
 const m=ensure(w,defs);for(const c of Object.values(m.cases))if(c.sponsor==='company'&&c.phase==='resolved'&&c.follow&&!c.follow.done&&co.turn>=c.follow.due){
  c.follow.done=true;companyEffect(co,c,c.follow.effects);record(w,c,co.turn,c.follow.text,api,'mystery consequence');api.log?.(c.follow.text);
 }
}
function companyPanel(w,co,defs,escape,button){
 const m=ensure(w,defs),esc=escape,here=Object.values(m.cases).filter(c=>c.site===co.location&&c.phase==='rumoured'&&!byId[c.id].blood||c.sponsor==='company');
 const relics=Object.values(m.relics).filter(r=>r.holder==='company');
 const rows=here.map(c=>{const t=byId[c.id],choices=c.phase==='rumoured'?['investigate']:c.phase==='evidence'?t.choices.map(o=>o.key):[];
 return '<details class="realm" '+(c.site===co.location&&c.phase==='evidence'?'open':'')+'><summary>'+esc(t.title)+' · '+esc(c.phase)+'</summary><div class="body"><p>'+esc(t.lead)+'</p><p class="note">'+esc(t.lore)+'</p><p>'+esc(c.phase==='researching'?'Evidence due season '+c.ready:c.evidence||'')+'</p>'+choices.map(k=>{const q=companyQuote(w,co,c.id,k,defs),o=t.choices.find(x=>x.key===k),label=k==='investigate'?'Sponsor local inquiry ('+Math.max(3,t.cost-3)+' gold, 1 provision)':o.label;return button(label,'wonder:'+c.id+':'+k,!q.ok)}).join(' ')+c.history.slice(-2).map(x=>'<p class="note">'+esc(x.text)+'</p>').join('')+'</div></details>'}).join('');
 const objects=relics.map(r=>'<p><b>'+esc(r.title)+'</b><br><small>'+esc(r.description)+'</small><br>'+button('Invoke / study (1 action)','wonder-use:'+r.id,!co.actions||r.lastUse!=null&&co.turn-r.lastUse<4||co.over)+'</p>').join('');
 return rows||objects?'<section class="card"><h2>Local wonders &amp; recovered objects</h2><p class="note">Open a local inquiry to see the commission and its requirements. These commissions offer additional opportunities but do not complete the company’s sacred charge.</p>'+rows+objects+'</section>':'';
}
function personBadge(p,esc,privateView=false){return (p?.bloodlines||[]).filter(x=>privateView||x.disclosed).map(l=>'<small class="note"> · '+esc(traits[l.kind]?.name||l.kind)+' ('+(l.manifested?'manifested':'latent')+')</small>').join('');}
function panel(w,id,defs,turn,allowed,escape){
 const a=actor(w,id),m=ensure(w,defs),esc=escape||((v)=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))),row=(label,body)=>'<div class="row"><span><b>'+esc(label)+'</b><br>'+body+'</span></div>';
 const cases=Object.values(m.cases).filter(c=>c.phase!=='dormant'&&(c.sponsor===id||c.site===id||c.phase==='rumoured'&&accessible(w,id,c))).sort((a,b)=>(a.sponsor===id?0:a.site===id?1:2)-(b.sponsor===id?0:b.site===id?1:2));
 const buttons=(c,t)=>c.phase==='rumoured'?['investigate']:c.phase==='evidence'&&c.sponsor===id?t.choices.map(x=>x.key):[];
 const itemCase=c=>{const t=byId[c.id],btn=buttons(c,t).map(k=>{const q=check(w,id,c,turn,defs,k),opt=t.choices.find(o=>o.key===k),label=k==='investigate'?'Sponsor inquiry ('+Math.max(3,t.cost-(affinity(a,t)>0?2:0))+' gold)':opt.label;return '<button class="small" data-ax-mystery-case="'+esc(c.id)+'" data-ax-mystery-choice="'+esc(k)+'"'+(allowed&&q.ok?'':' disabled')+' title="'+esc(q.why||'')+'">'+esc(label)+'</button>';}).join(' ');
 const state=c.phase==='researching'?'Evidence due season '+c.ready:c.phase==='resolved'?'<span class="note">Decision: '+esc(t.choices.find(x=>x.key===c.choice)?.label||c.choice)+(c.follow?.done?' · Consequence recorded':c.follow?' · Consequence pending':'')+'</span>':c.phase==='evidence'?esc(c.evidence):c.phase==='abandoned'?'Sponsor’s court fell; inquiry lapsed.':'Unexamined lead';
 return '<details class="realm" '+(c.phase==='evidence'&&c.sponsor===id?'open':'')+'><summary>'+esc(t.title)+' · '+esc(name(defs,c.site))+' · '+esc(c.phase)+'</summary><div class="body"><p>'+esc(t.lead)+'</p><p class="note">Chroniclers record: '+esc(t.lore)+'</p><p>'+state+'</p>'+btn+c.history.slice(-3).map(x=>'<p class="note">Season '+x.turn+' · '+esc(x.text)+'</p>').join('')+'</div></details>';
 };
 const relics=Object.values(m.relics).filter(r=>r.holder===id).map(r=>{const q=invokeQuote(w,id,r.id,turn,defs);return row(r.title,esc(r.description)+'<br><span class="note">'+esc(r.custody)+' · '+esc(r.power)+' · '+r.uses+' uses</span><br><button class="small" data-ax-mystery-invoke="'+esc(r.id)+'"'+(allowed&&q.ok?'':' disabled')+' title="'+esc(q.why||'')+'">Invoke / study (1 action)</button>')}).join('');
 const bs=(a?.ruler?.bloodlines||[]).map(x=>row(traits[x.kind]?.name||x.kind,esc(({ 'Generated descendant':'Descent recorded','Verified potential in generated play':'Potential attested' })[x.confidence]||x.confidence)+' · '+(x.manifested?'Manifested potential':'Latent descent')+' · '+(x.disclosed?'Public record':'Private household record')+'<br><span class="note">'+esc(traits[x.kind]?.effect||'')+'</span>')).join('');
 const knownCanon=m.canon.filter(r=>r.site===id||accessible(w,id,{site:r.site})).map(r=>row(r.title,esc(r.status)+'<br><span class="note">'+esc(r.lore)+'</span>')).join('');
 return '<section class="card" id="ax-mysteries-card"><h2>Wonders, relics &amp; bloodlines</h2><p class="note">Rumours are leads, not proof. Open an inquiry to see its sponsor, evidence, cost and available decisions. Investigate to gather evidence before choosing a resolution. Recovered objects remain recorded with their current custodian.</p><h3>Open inquiries &amp; archive</h3>'+(cases.length?cases.map(itemCase).join(''):'<p class="note">No leads at present. Friendly courts may send word of wonders in the coming seasons.</p>')+'<h3>Objects in court custody</h3>'+(relics||'<p class="note">No recovered relics in this court’s custody.</p>')+'<h3>The ruling bloodline</h3>'+(bs||'<p class="note">No unusual hereditary potential recorded.</p>')+(knownCanon?'<details><summary>Recorded and reputed wonders</summary>'+knownCanon+'</details>':'')+'</section>';
}
return {T,traits,CANON_RELICS,ensure,lines,inherit,syncPlayer,hasLine,affinity,accessible,check,act,invokeQuote,invoke,tick,panel,companyQuote,companyAct,companyInvoke,companyTick,companyPanel,personBadge};
});
