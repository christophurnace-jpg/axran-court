/* Societies of Axran. Canonical names/roles are from Countries of Axran and
   Chris's explicit Luminous Court / Heralds descriptions; all affiliation,
   influence, ranks and future political incidents are simulated gameplay. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranSocieties=api;})(typeof globalThis==='object'?globalThis:this,function(){
 'use strict';
 const LIMIT=100,clamp=(n,min=0,max=LIMIT)=>Math.round(Math.max(min,Math.min(max,n)));
 const SOCIETIES={
  bastion:{name:'Kulvarian knight orders',home:'kulvarian-bastion',reach:'allied',theme:'chivalry',oath:'Continue Sabran’s ideals, defend and help unite Axran.',source:'Several knightly orders were founded in the Bastion; their individual names are not recorded here.'},
  luminous:{name:'Luminous Court',home:'greimat-the-sun-empire',reach:'allied',theme:'guard',ancestry:'Drow',oath:'Protect the Griematian royal family.',source:'A drow order charged with defending the Griematian royal family.'},
  heralds:{name:'Heralds of Sabran',home:'sabral-the-former-capital',reach:'continental',theme:'herald',oath:'Serve Sabran and accept commissions, including safeguarding his sacred relics.',source:'The chapel at Sabral is a seat of the Heralds.'},
  wardens:{name:'Star Wardens',home:'crumona-the-star-warden-hold',reach:'continental',theme:'chivalry',oath:'Emulate Sabran through word and deed, protect just rulers.',source:'Reformation of the Crimson Sentinels in Crumona’s history.'},
  waywalkers:{name:'Order of Waywalkers',home:'sehlen-fortress-of-the-dragon',reach:'continental',theme:'road',oath:'Travel in Apsu’s service, protect travellers and defend those met.',source:'The Order was founded by Sehrexandre at Fortress Sehlen.'},
  blackoath:{name:'Knights of the Black Oath (Kohlschwarz Riders)',home:'darazoi-the-wytchwood',reach:'allied',theme:'guard',oath:'Spread law and tyranny; rival the Waywalkers.',source:'Darazoi notes.'},
  onyx:{name:'Order of Onyx',home:'kotantyr-the-blackguard-mountain',reach:'allied',theme:'guard',oath:'Supply formidable knights and guard the passes of Griemat.',source:'Kotantyr notes and history.'},
  wheat:{name:'Wheat Guild',home:'tarwell-the-wheat-kingdom',reach:'continental',theme:'trade',oath:'Maintain irrigation and grain supplies; stabilise wheat prices.',source:'Tarwell notes; a guild, not a chivalric order.'},
  pegasus:{name:'Unified Chivalric Order of the Pegasus',home:'tuvia-the-unified-chivalric-order-of-the-pegasus',reach:'continental',theme:'road',oath:'Maintain communications and carry people and goods across the empire.',source:'Tuvia notes and founding by Sabran.'},
  compact:{name:'Order of Compact',home:'kingdom-of-irith-the-hosts-of-history',reach:'continental',theme:'legal',oath:'Uphold contracts across Axran.',source:'Irith notes; continent-wide organisation headquartered there.'},
  chartophi:{note:'Affiliation through service and patronage does not grant the guardians’ offices or immortality.',name:'The Chartophi',home:'the-vault-of-ea',reach:'continental',theme:'knowledge',oath:'Take up questions that threaten the Empire and safeguard its knowledge.',source:'The Vault of Ea. Patronage and affiliation do not themselves confer the rank or immortality of its guardians.'},
  coin:{retired:true,name:'Knights of the Coin',home:'the-grand-trade-states-of-reshutar',reach:'continental',theme:'trade',oath:'Defend civilisation and trade against destructive forces.',source:'A paladin order among the Golden Men of Reshutar.'},
  watchful:{name:'Order of the Watchful Sun',home:'xavik-hunters-of-the-dark',reach:'allied',theme:'guard',oath:'Find and close routes from the Underdark; protect against aberrations.',source:'Xavik history.'},
  forgiving:{name:'Order of Forgiving Light',home:'ostrovo-the-guardians-of-the-isle',reach:'allied',theme:'healing',oath:'Maintain the protection of the river and help contain Obsgrave.',source:'Ostrovo notes; the order’s fortress-temple still stands.'},
  redmists:{name:'Order of Red Mists',home:'tasivi-heirs-of-the-crimson-peaks',reach:'allied',theme:'knowledge',oath:'Research and reclaim the magical secrets of the Crimson Peaks.',source:'Tasivi history.'},
  truth:{name:'Order of Absolute Truth',home:'cimorith-those-that-live-in-shadow',reach:'allied',theme:'knowledge',oath:'Study truth, reality and the spiritual dangers posed by illusion.',source:'Cimorith history; explicit order name and founding tenets.'},
  ranger:{name:'Ranger’s Guild',home:'saskyar-freeholds-the-monster-hunters',reach:'continental',theme:'healing',oath:'Stabilise monster populations and handle dangerous beasts.',source:'Saskyar notes.'},
  road:{name:'Knights of the Road',home:'rahad-rohad',reach:'continental',theme:'road',oath:'Protect free travel along the imperial roads.',source:'Rahad-Rohad history and Sabran’s blessing.'},
  ringed:{name:'Order of Ringed Gold',home:'maradan-the-crown-mountains',reach:'allied',theme:'trade',oath:'Protect jewellery shipments and Maradan’s national secrets.',source:'Maradan historical account.'},
  paw:{name:'Order of the Paw',home:'subperro-the-doglands',reach:'allied',theme:'legal',oath:'Protect Subperro’s dogs and enforce breeding agreements.',source:'Subperro account.'},
  jinget:{name:'Jinget’s Vital Wishing practitioners',home:'jinget-of-bloodmage-knights',reach:'allied',theme:'knowledge',oath:'Protect the secret knowledge of the rite of Vital Wishing.',visibility:'secret',source:'Jinget’s chronicles refer to secretive practitioners whose formal name remains unknown.'},
  wahia:{name:'Wahian cult branches',home:'wahia-the-conclave-of-cultists',reach:'continental',theme:'influence',oath:'Maintain the mutual protection and interests of the cult communes.',visibility:'discreet',source:'Demonic cults in loose alliance, with branches abroad; their names and allegiances are not always known.'},
  verin:{name:'Verin’s Thieves Guild',home:'verin-city-of-thieves',reach:'continental',theme:'influence',oath:'Maintain contacts and uphold the guild’s internal protections and rules.',visibility:'discreet',source:'Verin’s ruling thieves guild governs publicly at home; its foreign contacts may be discreet.'},
  exilelodge:{"name":"Exile’s Lodge","home":"archal-the-exiles-lake","reach":"continental","theme":"knowledge","oath":"Explore ancient ruins and recover knowledge of Axran’s earliest histories.","provenance":"documented","source":"Archal: foundation of the Exile’s Lodge for ruin exploration and research."},
  yewcroft:{"name":"Yewcroft Academy","home":"echans-the-lottery-nobility","reach":"continental","theme":"legal","oath":"Train capable administrators and support reliable public administration.","provenance":"documented","source":"Echans: renowned school for administrators and bureaucrats."},
  burningsun:{"name":"Order of the Burning Sun","home":"fallen-margia","reach":"allied","theme":"guard","oath":"Protect reclaimed settlements and aid the struggle against Margia’s undead.","provenance":"documented","source":"Fallen Margia: ogre order devoted to reclaiming the homeland."},
  fleetfoot:{"name":"Fleetfoot Academy","home":"the-free-city-of-folone","reach":"continental","theme":"knowledge","oath":"Train scholars and messengers to gather, verify and distribute information.","provenance":"documented","source":"Folone: combined magical and journalistic academy."},
  rhino:{"name":"Rhino Society","home":"fracal-the-pugnacious-dukedom","reach":"allied","theme":"chivalry","oath":"Sponsor fighters, uphold fair contests and defend the reputation of the school.","provenance":"documented","source":"Fracal: Rhino Society involved in inter-school dispute."},
  spiderschool:{"name":"Spider Fighting School","home":"fracal-the-pugnacious-dukedom","reach":"allied","theme":"chivalry","oath":"Cultivate skilled fighters and prove their school’s standing in competition.","provenance":"documented","source":"Fracal: Spider fighting school, historical rival of Rhino Society."},
  thunderbird:{"name":"Thunderbird Academy","home":"fulminia-the-lightning-peak","reach":"continental","theme":"knowledge","oath":"Advance magical engineering and the careful study of lightning.","provenance":"documented","source":"Fulminia: magical-engineering school and captured lightning experiments."},
  holyhandle:{"name":"Temple of the Holy Handle","home":"havurex-the-holy-handle","reach":"allied","theme":"herald","oath":"Guard and honour the sacred handle believed to belong to Star Slayer.","provenance":"documented","source":"Havurex: temple constructed to protect claimed relic."},
  stoneguard:{"name":"The Stone Guard","home":"iwaar-the-stone-guard","reach":"allied","theme":"healing","oath":"Support the preservation of afflicted life and the Stone Guard’s custodial duties.","provenance":"documented","source":"Iwaar: spiritual mystery order dedicated to preserving life through petrification.","note":"Affiliation supports the custodians; it does not confer initiation into their rites."},
  unicorn:{"name":"Unicorn University","home":"jekash-the-unicorn-university","reach":"continental","theme":"healing","oath":"Further the study of restorative magic and the repair of people and objects.","provenance":"documented","source":"Jekash: arcane university of understanding, building and healing."},
  phoenixacademy:{"name":"Phoenix Academy","home":"jorvurr-the-phoenix-academy","reach":"continental","theme":"knowledge","oath":"Study magic, strategy and the disciplined organisation of war.","provenance":"documented","source":"Jorvurr: magic and tactics academy."},
  goldenguardians:{"name":"Golden Guardians","home":"laohcherr-1000-golden-guardians","reach":"allied","theme":"guard","oath":"Support the defenders of La’Ohcherr and the containment of its ancient demonic threat.","provenance":"documented","source":"La’Ohcherr: thousand Golden Guardians and demon-suppressing duties.","note":"Affiliation signifies patronage, not membership in the Shabti guard itself."},
  cursebreaker:{"name":"Cursebreaker Academy","home":"nadavka-the-city-of-curses","reach":"continental","theme":"healing","oath":"Study curses, help their victims and seek safe uses for afflicted places.","provenance":"documented","source":"Nadavka: academy founded to study and break curses."},
  goldenway:{"name":"Golden Way","home":"presaka-of-fleeting-time","reach":"allied","theme":"legal","oath":"Maintain a refuge for wandering Shabti and support the communities of Presaka.","provenance":"documented","source":"Presaka: community founded by the Golden Way."},
  graniteway:{"name":"Granite Way","home":"rualed-the-enduring","reach":"allied","theme":"healing","oath":"Travel between communities to heal the afflicted and mediate disputes.","provenance":"documented","source":"Rualed: wandering clergy and arbitrators."},
  wheatguard:{"name":"Wheat Guard","home":"tarwell-the-wheat-kingdom","reach":"allied","theme":"guard","oath":"Defend crops, farming communities and grain supplies against natural and unnatural threats.","provenance":"documented","source":"Tarwell: professional protective force distinct from Wheat Guild."},
  cackling:{"name":"Cackling Fleet","home":"ribenia-the-clanhold-of-the-midnight-sea","reach":"allied","theme":"guard","oath":"Support the fleet against undead sailors and other dangers of the Midnight Sea.","provenance":"documented","source":"Ribenia: gnoll fleet redirected by Sabran toward defending the seas."},
  grandlodge:{"name":"Grand Lodge of Nyedzviejia","home":"nyedzviejia-the-reformed-lodge","reach":"continental","theme":"legal","oath":"Protect pilgrims of Erastil and uphold the duties of sworn oaths.","provenance":"documented","source":"Nyedzviejia: Grand Lodge, oathbreakers and pilgrimage traditions."},
  twilight:{"name":"Twilight Fleet","home":"veth-territories-the-twilight-fleet","reach":"allied","theme":"guard","oath":"Support the maritime communities and fleet of Veth through loyal service.","provenance":"documented","source":"Veth: service to the Twilight Fleet is considered the highest honour."},
  kadalavish:{"name":"Kadalavish Academy","home":"dianor-city-of-songs","reach":"continental","theme":"knowledge","oath":"Patronise accomplished bards, musical scholarship and the transmission of artistic knowledge.","provenance":"documented","source":"Dianoré: academy of bards and arts."},
  catonius:{"name":"Catonius’ Legion","home":"drucinea-soldiers-rest","reach":"allied","theme":"guard","oath":"Support the redeemed legion’s defence and the survival of its independent community.","provenance":"documented","source":"Drucinea: undead legion that turned against the Eternal King."},
  mountaineers:{"name":"Mountaineering Guild","home":"tojiko-the-fangs-of-kadou","reach":"continental","theme":"road","oath":"Support mountain expeditions and the discovery of demanding new routes.","provenance":"documented","source":"Tojiko: guild of Nagaji climbers and explorers."},
  remeria:{"name":"Remeria Academy","home":"fulwood","reach":"continental","theme":"knowledge","oath":"Support scholarship across the schools of magic and the education of promising mages.","provenance":"documented","source":"Fulwood: Remeria Academy is the most prestigious magical school."},
  silversouls:{"name":"Silver Souls","home":"ronem-the-ensouled-refuge","reach":"allied","theme":"guard","oath":"Aid the construct defenders of Ronem against the threats surrounding their refuge.","provenance":"documented","source":"Ronem: enchanted construct force protects against werecreatures and vampires.","note":"Affiliation is support for these defenders, not transformation into a construct."},
  tabraluniversity:{"name":"University of Tabral","home":"tabral-the-chroniclers-of-worlds","reach":"continental","theme":"knowledge","oath":"Study the planes, circulate reliable scholarship and support the containment of the Forest of Eyes.","provenance":"documented","source":"Tabral: university of planar magic, charged by Sabran to contain Forest of Eyes."},
  delarrknights:{"name":"Knight Orders of Delarr","home":"delarr","reach":"allied","theme":"chivalry","oath":"Uphold military service, discipline and the martial reputation of Delarr.","provenance":"documented","source":"Delarr: military orders and returning knights."},
  hexmasters:{"name":"Hexmasters","home":"kutura-the-curse-slayers","reach":"allied","theme":"knowledge","oath":"Study hexes and uphold the trials through which Kutura judges strength and determination.","provenance":"documented","source":"Kutura: founding of the Hexmasters and curse trials."},
  ammaemand:{"name":"The Ammaemand","home":"verelin-the-sorcerer-city","reach":"continental","theme":"healing","oath":"Support midwifery, safe births and the training of healers concerned with early life.","provenance":"documented","source":"Verelin: the Ammaemand midwifery school."},
  vosuvault:{"name":"Vosu’s Vault","home":"verelin-the-sorcerer-city","reach":"continental","theme":"knowledge","oath":"Preserve genealogies and research the inheritance of magical ability.","provenance":"documented","source":"Verelin: most complete genealogical library and bloodline research centre."},
  firstcircle:{"name":"First Circle","home":"grove-of-the-first-circle","reach":"allied","theme":"healing","oath":"Guard natural places and defend the communities of the Grove against encroachment.","provenance":"extrapolated","source":"Grove of the First Circle: documented druid council and nature-protection mandate; affiliation name shortened for gameplay."},
  riverlanterns:{"name":"River Lantern Fellowship","home":"adaral-the-toothy-coast","reach":"continental","theme":"road","oath":"Fund river rescue patrols and support safe passage at the mouths of the northern rivers.","provenance":"invented","source":"Axran-appropriate extrapolation from Adaral tollkeeping, floods and training in rescue of non-aquatic people."},
  marblecutters:{"name":"Marblecutters’ Fellowship","home":"ladurwa-the-crown-of-goats","reach":"continental","theme":"trade","oath":"Connect quarries and craftsmen and maintain fair shipments of Ladurban stone.","provenance":"invented","source":"Axran-appropriate extrapolation from Ladurwa's documented marble mines and merchant partnerships."},
  liftwrights:{"name":"Twinsteps Liftwrights","home":"raatza","reach":"continental","theme":"knowledge","oath":"Share practical engineering knowledge and maintain machinery fit for both tunnel and tower communities.","provenance":"invented","source":"Axran-appropriate extrapolation from Raatza liftworks and ratfolk-giant engineering."},
 };
 const A={
  join:{name:'Seek affiliation',cost:10},
  service:{name:'Fulfil society service',cost:9},
  patron:{name:'Sponsor the institution',cost:16},
  network:{name:'Meet a fellow affiliate',cost:10},
  leave:{name:'Withdraw affiliation',cost:0},
  investigate:{name:'Investigate private affiliations',cost:8},
  expose:{name:'Reveal a substantiated affiliation',cost:4},
 };
 const MOTIVES={duty:'Duty and conviction',status:'Status and patronage',learning:'Knowledge or craft',security:'Security and connections',ambition:'Personal influence'};
 const RANKS=['Affiliate','Established affiliate','Trusted affiliate','Senior affiliate'];
 const key=(a,b)=>[a,b].sort().join('|');
 const person=a=>a?.ruler?.id||a?.ruler?.axId||null;
 function ensure(w){
  let s=w.societies;
  if(!s||typeof s!=='object')s=w.societies={v:1,members:{},evidence:{},past:[],archive:[],lastTick:-1};
  if(!s.members||typeof s.members!=='object')s.members={};
  if(!s.evidence||typeof s.evidence!=='object')s.evidence={};
  if(!s.privateHistory||typeof s.privateHistory!=='object')s.privateHistory={};if(!Array.isArray(s.archive))s.archive=[];
  if(!Number.isFinite(s.lastTick))s.lastTick=-1;
  if(s.catalogVersion!==2){for(const [pid,m] of Object.entries(s.members)){if(SOCIETIES[m.society]?.retired){s.archive.push({...m,ended:w.turn||0,reason:'Sponsoring court lies beyond Axran'});delete s.members[pid];}}s.catalogVersion=2;}
  return s;
 }
 const current=(w,a)=>ensure(w).members[person(a)]||null;
 function status(m){return m?RANKS[Math.min(3,Math.floor(clamp(m.standing)/25))]:'Unaffiliated';}
 function isSecret(d,realm){return d?.visibility==='secret'||d?.visibility==='discreet'&&d.home!==realm;}
 function knownRelation(w,a,b){if(a===b)return {knowledge:true,rel:100,ally:true};return w.ties?.[key(a,b)]||null;}
 function available(w,id,society,defs){
  const a=w.actors[id],d=SOCIETIES[society],hq=d&&w.actors[d.home],e=d&&knownRelation(w,id,d.home);
  if(!a?.active||!person(a)||!d||d.retired||!defs[d.home]||!hq?.active)return {ok:false,why:'The institution has no active sponsoring court.'};
  if(d.ancestry&&String(a.ruler.ancestry||'').toLowerCase()!==d.ancestry.toLowerCase())return {ok:false,why:'This order reserves core affiliations for '+d.ancestry+' rulers.'};
  if(id===d.home)return {ok:true};
  if(!e?.knowledge||e.rel<35)return {ok:false,why:'Send an Envoy to '+safeName(defs,d.home)+' in Diplomacy; affiliation requires known relations of at least 35.'};
  if(d.reach==='allied'&&!e.ally&&e.rel<65)return {ok:false,why:'Improve relations with '+safeName(defs,d.home)+' to 65 or form an alliance.'};
  if(d.visibility==='secret'&&e.rel<70)return {ok:false,why:'A private introduction requires relations of at least 70.'};
  return {ok:true};
 }
 function rankBonus(m){return Math.floor(clamp(m.standing)/25);}
 function activeMembers(w,society,includeSecret=false,observer=null){
  const my=observer&&current(w,w.actors[observer]);return Object.values(ensure(w).members).filter(m=>m.society===society&&w.actors[m.realm]?.active&&person(w.actors[m.realm])===m.person&&(!m.secret||m.exposed||includeSecret&&(observer===m.realm||my?.society===society)));
 }
 function partners(w,a,m){
  if(!m)return [];
  return activeMembers(w,m.society,true,a.id).filter(n=>n.realm!==a.id&&knownRelation(w,a.id,n.realm)?.knowledge).map(n=>n.realm);
 }
 function defensiveConflict(a,m){return m.secret&&m.society==='wahia'&&['ingeralia-the-celestial-host','laohcherr-1000-golden-guardians'].includes(a.id);}
 function conflictPenalty(a,m){return defensiveConflict(a,m)?8:2;}
 const opp=(a,b)=>a===b?false:[['waywalkers','blackoath'],['onyx','watchful'],['luminous','watchful'],['rhino','spiderschool']].some(x=>x.includes(a)&&x.includes(b));
 function motive(a,theme,r){
  const tr=a.ruler?.traits||[];
  if(tr.includes('Zealous')||tr.includes('Just')||tr.includes('Honest'))return 'duty';
  if(tr.includes('Ambitious')||tr.includes('Deceitful'))return r()<.7?'ambition':'status';
  if(tr.includes('Diligent')||theme==='knowledge')return 'learning';
  if(tr.includes('Cautious')||tr.includes('Calm'))return 'security';
  return ['duty','status','learning','security','ambition'][Math.floor(r()*5)];
 }
 function visible(w,observer,member){if(!member)return false;if(member.realm===observer||!member.secret||member.exposed)return true;return !!ensure(w).evidence[observer]?.[member.person]?.confirmed;}
 function investigateTargets(w,id,defs){
  return Object.values(w.actors).filter(a=>a.active&&person(a)&&defs[a.id]&&a.id!==id&&knownRelation(w,id,a.id)?.knowledge).map(a=>a.id);
 }
 function quote(w,id,kind,defs,turn=w.turn,opts={}){
  const a=w.actors[id],d=A[kind],m=current(w,a),s=ensure(w);let why='';
  if(!a?.active||!person(a)||!d)why='No active ruler or action.';
  else if(a.gold<d.cost)why='Insufficient treasury funds.';
  else if(kind==='join'&&m)why='Withdraw from your present affiliation first.';
  else if(kind==='join'&&!available(w,id,opts.society,defs).ok)why=available(w,id,opts.society,defs).why;
  else if(kind==='join'&&(a.societyLastJoin??-99)+4>turn)why='Court cannot seek another affiliation for four seasons.';
  else if(['service','patron','network','leave'].includes(kind)&&!m)why='Seek affiliation first.';
  else if(['service','patron','network'].includes(kind)&&(m.lastAction??-99)+2>turn)why='The next society service is available in two seasons.';
  else if(kind==='network'&&!partners(w,a,m).includes(opts.target))why='Select a known affiliate of the same institution.';
  else if(kind==='investigate'&&!investigateTargets(w,id,defs).includes(opts.target))why='Select a known active court.';
  else if(kind==='investigate'&&(a.societyLastInvestigation??-99)+3>turn)why='Allow three seasons between investigations.';
  else if(kind==='expose'){
   const subject=w.actors[opts.target],n=current(w,subject),e=n&&s.evidence[id]?.[n.person];
   if(!n?.secret||n.exposed||!e?.confirmed)why='A substantiated concealed affiliation is required.';
  }
  return {ok:!why,why,cost:d?.cost||0};
 }
 function publicRecord(W,w,turn,id,kind,target,detail,secret,record){
  if(record&&!secret)record(w,turn,id,kind,target,detail,true);
 }
 function logPast(s,turn,id,text){const l=s.privateHistory[id]||(s.privateHistory[id]=[]);l.push({turn,realm:id,text});if(l.length>6)l.shift();}
 function safeName(defs,id){return defs[id]?.name||id;}
 function promote(m,amount){const old=rankBonus(m);m.standing=clamp(m.standing+amount);m.deeds++;return rankBonus(m)>old;}
 function relationDelta(a,e,delta){if(e)e.rel=clamp(e.rel+delta);}
 function action(w,id,kind,defs,turn=w.turn,opts={},api={}){
  const q=quote(w,id,kind,defs,turn,opts);if(!q.ok)return q;
  const a=w.actors[id],s=ensure(w),m=current(w,a),r=api.rng||(()=>.5),record=api.record,realm=safeName(defs,id),oldLegit=a.legitimacy,oldUnrest=a.unrest;
  let detail='',hidden=false,target=opts.target||null;
  a.gold-=q.cost;
  if(kind==='join'){
   const d=SOCIETIES[opts.society],secret=isSecret(d,id);hidden=secret;
   const n={person:person(a),realm:id,society:opts.society,secret,exposed:false,motive:MOTIVES[opts.motive]?opts.motive:motive(a,d.theme,r),standing:12,deeds:0,since:turn,lastAction:turn,cover:secret?55:100,grievance:0};
   s.members[n.person]=n;a.societyLastJoin=turn;
   detail=a.ruler.name+' sought affiliation with '+d.name+'.';
   if(!secret){a.prestige++;a.legitimacy=clamp(a.legitimacy+1);}
  }else if(kind==='leave'){
   const d=SOCIETIES[m.society];hidden=m.secret&&!m.exposed;a.societyLastJoin=turn;
   s.archive.push({...m,ended:turn,reason:'withdrew'});if(s.archive.length>40)s.archive.shift();delete s.members[m.person];
   detail=a.ruler.name+' withdrew from '+d.name+'.';
   if(!hidden&&m.standing>=50)a.prestige=Math.max(0,a.prestige-2);
  }else if(kind==='investigate'){
   a.societyLastInvestigation=turn;hidden=true;
   const b=w.actors[target],n=current(w,b);
   if(n?.secret&&!n.exposed&&r()<Math.max(.23,Math.min(.9,.45+((a.ruler.skills?.intrigue||4)-(b.ruler.skills?.intrigue||4))*.05+(65-n.cover)*.005))){
    let evidence=s.evidence[id]||(s.evidence[id]={});evidence[n.person]={realm:target,society:n.society,confirmed:true,turn};const keys=Object.keys(evidence).sort((x,y)=>evidence[y].turn-evidence[x].turn).slice(12);keys.forEach(k=>delete evidence[k]);
    detail='Your investigators substantiated '+b.ruler.name+'’s private connection to '+SOCIETIES[n.society].name+'.';
   }else{detail='The investigators returned without substantiated concealed affiliations.';}
  }else if(kind==='expose'){
   const b=w.actors[target],n=current(w,b);n.exposed=true;const loss=conflictPenalty(b,n);b.legitimacy=clamp(b.legitimacy-loss);b.unrest=clamp(b.unrest+loss);b.prestige=Math.max(0,b.prestige-loss);
   relationDelta(a,knownRelation(w,id,target),-5);n.grievance=clamp(n.grievance+10);detail=realm+' revealed '+b.ruler.name+'’s previously concealed affiliation with '+SOCIETIES[n.society].name+'.';
  }else{
   const d=SOCIETIES[m.society],rank=rankBonus(m);hidden=m.secret&&!m.exposed;m.lastAction=turn;
   if(kind==='service'){
    const promoted=promote(m,11);
    if(d.theme==='chivalry'||d.theme==='guard'){a.prestige+=2+rank;if(d.home===id)a.unrest=clamp(a.unrest-2);}
    else if(d.theme==='healing'){a.unrest=clamp(a.unrest-3-rank);a.legitimacy=clamp(a.legitimacy+1);}
    else if(d.theme==='knowledge'){if(a.ruler.skills&&Number.isFinite(a.ruler.skills.stewardship)&&a.ruler.skills.stewardship<15&&m.deeds%3===0)a.ruler.skills.stewardship++;a.prestige+=2;}
    else if(d.theme==='trade'){a.gold+=4+rank;a.legitimacy=clamp(a.legitimacy+1);}
    else if(d.theme==='legal'){a.unrest=clamp(a.unrest-2);a.legitimacy=clamp(a.legitimacy+2);}
    else if(d.theme==='road'||d.theme==='herald'){a.prestige+=2;a.unrest=clamp(a.unrest-1);}
    else if(d.theme==='influence'){a.prestige+=1;if(a.ruler.skills&&Number.isFinite(a.ruler.skills.intrigue)&&a.ruler.skills.intrigue<15&&m.deeds%3===0)a.ruler.skills.intrigue++;if(hidden)m.cover=clamp(m.cover-6);}
    if(hidden)m.cover=clamp(m.cover-3);detail=a.ruler.name+' fulfilled society service: '+d.oath+(promoted?' Standing rose to '+status(m)+'.':'');
   }else if(kind==='patron'){
    const promoted=promote(m,15);a.prestige+=hidden?1:3+rank;
    if(!hidden)a.legitimacy=clamp(a.legitimacy+1);else m.cover=clamp(m.cover-4);
    detail=realm+' sponsored '+d.name+(promoted?', earning '+status(m)+' standing.':'.');
   }else if(kind==='network'){
    const b=w.actors[target],other=current(w,b),e=knownRelation(w,id,target);hidden=hidden||other.secret&&!other.exposed;promote(m,7);promote(other,3);
    relationDelta(a,e,4+rank);if(hidden)m.cover=clamp(m.cover-4);
    // Service can produce goodwill, never an automatic alliance or control.
    detail=realm+' and '+safeName(defs,target)+' strengthened ties through '+d.name+'.';
   }
  }
  if(!hidden&&record)record(w,turn,id,'society '+kind,target,detail,true);
  // Never log the true identity of another ruler's private affiliation into
  // public world dispatches; private history is displayed only to its owner.
  if(hidden)logPast(s,turn,id,detail);
  return {ok:true,detail,hidden,cost:q.cost,legitimacyDelta:a.legitimacy-oldLegit,unrestDelta:a.unrest-oldUnrest,target};
 }
 function choices(w,id,defs,turn=w.turn){return Object.keys(SOCIETIES).filter(k=>available(w,id,k,defs).ok);}
 function catalogue(w,id,defs){return Object.entries(SOCIETIES).filter(([k,d])=>!d.retired&&Object.prototype.propertyIsEnumerable.call(defs,d.home)&&!isSecret(d,id)).map(([k,d])=>({id:k,definition:d,...available(w,id,k,defs)})).sort((a,b)=>Number(b.ok)-Number(a.ok)||a.definition.name.localeCompare(b.definition.name));}
 function score(w,a,defs,turn){
  if(!a?.active||a.gold<10)return 0;const m=current(w,a);if(m){if((m.lastAction??-99)+2>turn)return 0;return .18+(m.motive==='duty'||m.motive==='ambition'?.3:.1)+Math.max(0,60-m.standing)/80;}
  if((a.societyLastJoin??-99)+4>turn)return 0;
  const tr=a.ruler?.traits||[],candidate=choices(w,a.id,defs,turn);if(!candidate.length)return 0;
  return Math.min(.7,.12+(candidate.some(k=>SOCIETIES[k].home===a.id)?.14:0)+(tr.includes('Zealous')||tr.includes('Ambitious')?.12:0));
 }
 function choose(w,a,defs,r,turn=w.turn){
  const m=current(w,a),tr=a.ruler?.traits||[];
  if(!m){const available=choices(w,a.id,defs,turn);if(!available.length)return null;
   const weighted=available.map(id=>{const d=SOCIETIES[id],local=d.home===a.id?2.2+Math.max(0,(available.length-12)/8):1;const match=(tr.includes('Zealous')&&['chivalry','herald','healing'].includes(d.theme)?2:tr.includes('Diligent')&&['knowledge','trade','legal'].includes(d.theme)?1.7:tr.includes('Ambitious')&&['guard','influence'].includes(d.theme)?1.5:1);return {id,v:local*match};});
   let v=r()*weighted.reduce((n,x)=>n+x.v,0),pick=weighted.at(-1).id;for(const x of weighted)if((v-=x.v)<=0){pick=x.id;break}
   return {kind:'join',society:pick,motive:motive(a,SOCIETIES[pick].theme,r)};
  }
  if(m.grievance>40&&r()<.4)return {kind:'leave'};
  const p=partners(w,a,m),networkWeight=m.motive==='security'||m.motive==='ambition'?.62:m.motive==='duty'?.16:.3,patronWeight=m.motive==='status'?.68:m.motive==='ambition'?.37:m.motive==='learning'?.12:.24;if(p.length&&r()<networkWeight)return {kind:'network',target:p[Math.floor(r()*p.length)]};
  if(a.gold>=A.patron.cost&&r()<patronWeight)return {kind:'patron'};
  return {kind:'service'};
 }
 function tick(w,defs,turn=w.turn,api={}){
  const s=ensure(w);if(s.lastTick===turn)return;s.lastTick=turn;
  const r=api.rng||(()=>.5),record=api.record;
  for(const m of Object.values(s.members)){
   const a=w.actors[m.realm];if(!a?.active||person(a)!==m.person){s.archive.push({...m,ended:turn,reason:'reign ended'});if(s.archive.length>40)s.archive.shift();delete s.members[m.person];continue;}
   if(turn%4!==0)continue;
   if(turn-m.lastAction>=8){m.standing=clamp(m.standing-2);m.grievance=clamp(m.grievance+2);}
   if(m.secret&&!m.exposed){m.cover=clamp(m.cover+2);if(m.cover<30&&r()<.12){m.exposed=true;const loss=conflictPenalty(a,m);a.unrest=clamp(a.unrest+loss);a.legitimacy=clamp(a.legitimacy-loss);if(record)record(w,turn,a.id,'society exposed',null,a.ruler.name+'’s concealed affiliation with '+SOCIETIES[m.society].name+' became public.',true);}}
  }
  // Private evidence only persists while relevant and is bounded per observer.
  for(const [id,list] of Object.entries(s.evidence)){for(const pid of Object.keys(list))if(!s.members[pid]||turn-list[pid].turn>40)delete list[pid];if(!Object.keys(list).length)delete s.evidence[id];}
 }
 function diplomacyBonus(w,a,b){const m=current(w,a),n=current(w,b);if(!m||!n)return 0;if(m.society===n.society&&(!m.secret||m.exposed)&&(!n.secret||n.exposed))return 1+Math.min(1,rankBonus(m));if(!m.secret&&!n.secret&&opp(m.society,n.society))return -1;return 0;}
 function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
 function brief(w,a,observer){const m=current(w,a);if(!m||!visible(w,observer,m))return '';const d=SOCIETIES[m.society];return '<p class="note"><b>Affiliation:</b> '+esc(d.name)+' · '+esc(status(m))+(m.secret&&!m.exposed?' (privately known)':m.exposed?' (revealed)':'')+'</p>';}
 function panel(w,id,defs,turn=w.turn,allowed=true){
  const a=w.actors[id];if(!a?.active)return '';const s=ensure(w),m=current(w,a),d=m&&SOCIETIES[m.society],opts=choices(w,id,defs,turn),targets=investigateTargets(w,id,defs).sort((x,y)=>safeName(defs,x).localeCompare(safeName(defs,y))),evidence=targets.filter(t=>{const n=current(w,w.actors[t]);return n?.secret&&!n.exposed&&s.evidence[id]?.[n.person]?.confirmed;});
  const disabled=(kind,x={})=>!allowed||!quote(w,id,kind,defs,turn,x).ok?' disabled':'';
  const btn=(kind,x={})=>'<button class="small" data-society-act="'+kind+'"'+disabled(kind,x)+'>'+esc(A[kind].name)+(A[kind].cost?' ('+A[kind].cost+'g)':'')+'</button>';
  let body='';
  if(!m){
   body='<p>Choose a society with an accessible sponsoring court. The ruler’s affiliation is personal, and does not pass automatically to an heir.</p><label>Institution <select id="society-choice"'+(!opts.length?' disabled':'')+'>'+(!opts.length?'<option value="">No court presently accessible</option>':opts.map(sid=>'<option value="'+sid+'">'+esc(SOCIETIES[sid].name)+(isSecret(SOCIETIES[sid],id)?' (private affiliation)':'')+'</option>').join(''))+'</select></label><label>Motivation <select id="society-motive">'+Object.entries(MOTIVES).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('')+'</select></label>'+btn('join',{society:opts[0]})+'<div class="note">'+opts.map(k=>'<details><summary>'+esc(SOCIETIES[k].name)+'</summary><p>'+esc(SOCIETIES[k].oath)+'</p><p>'+esc(SOCIETIES[k].note||'Affiliation is a relationship of service and patronage. It does not automatically grant institutional rank, authority or supernatural status.')+'</p></details>').join('')+'</div>';
  }else{
   const members=activeMembers(w,m.society,true,id).filter(n=>n.person!==m.person&&(!n.secret||n.exposed||knownRelation(w,id,n.realm)?.knowledge)),p=partners(w,a,m);
   body='<h3>'+esc(d.name)+'</h3><p>'+esc(status(m))+' · '+m.standing+'/100 standing · '+m.deeds+' services · '+esc(MOTIVES[m.motive]||'Unspecified')+' · '+(m.secret?(m.exposed?'Previously private; now revealed':'Private affiliation'):'Public affiliation')+'</p><p>'+esc(d.oath)+'</p><p class="note">'+esc(d.note||'Service and patronage improve standing; meeting another affiliate can strengthen relations.')+(m.secret&&!m.exposed?' Cover: '+m.cover+'/100. Repeated discreet services may put secrecy at risk.':'')+'</p><div class="row">'+btn('service')+' '+btn('patron')+' '+btn('leave')+'</div><label>Known fellow affiliate <select id="society-partner"'+(!p.length?' disabled':'')+'>'+(!p.length?'<option value="">None known</option>':p.map(k=>'<option value="'+k+'">'+esc(safeName(defs,k))+'</option>').join(''))+'</select></label>'+btn('network',{target:p[0]})+'<p class="note">Other public or personally known affiliates: '+(members.length?members.map(n=>esc(safeName(defs,n.realm))+' ('+esc(status(n))+')').join(' · '):'None known')+'</p>';
  }
  const publicList=catalogue(w,id,defs),publicHtml='<details class="realm ax-society-catalogue"'+(!opts.length&&!m?' open':'')+'><summary>Public institutions ('+publicList.filter(x=>x.ok).length+' accessible, '+publicList.length+' recorded)</summary><div class="body">'+publicList.map(x=>'<div class="row"><span><b>'+esc(x.definition.name)+'</b><br><small>'+esc(safeName(defs,x.definition.home))+' · '+esc(x.definition.oath)+'</small></span><span>'+esc(x.ok?(m?.society===x.id?'Current affiliation':m?'Accessible after leaving current affiliation':'Eligible; choose in the selector'):x.why)+'</span></div>').join('')+'</div></details>';
  const ownPast=(s.privateHistory[id]||[]).slice(-3).reverse();
  return '<section class="card"><h2>Societies &amp; orders</h2>'+body+publicHtml+'<h3>Private connections</h3><label>Investigate a known court <select id="society-investigate"'+(!targets.length?' disabled':'')+'>'+(!targets.length?'<option value="">No known courts</option>':targets.map(t=>'<option value="'+t+'">'+esc(safeName(defs,t))+'</option>').join(''))+'</select></label>'+btn('investigate',{target:targets[0]})+'<p class="note">A rumour alone is not proof. Exposing confirmed affiliations can lower legitimacy and strain relations; affiliation is not automatically wrongdoing.</p><label>Confirmed evidence <select id="society-expose"'+(!evidence.length?' disabled':'')+'>'+(!evidence.length?'<option value="">No substantiated evidence</option>':evidence.map(t=>'<option value="'+t+'">'+esc(safeName(defs,t))+' — '+esc(SOCIETIES[current(w,w.actors[t]).society].name)+'</option>').join(''))+'</select></label>'+btn('expose',{target:evidence[0]})+ownPast.map(e=>'<p class="note">Private: '+esc(e.text)+'</p>').join('')+'</section>';
 }
 return {SOCIETIES,ACTIONS:A,MOTIVES,ensure,current,status,available,choices,quote,action,score,choose,tick,visible,brief,panel,diplomacyBonus,activeMembers,partners,catalogue};
});
