/* Shared government archetypes, with narrow source-backed exceptions.
   A default parser "Heir" is not evidence of hereditary succession.
   Where source leaves selection details open, the rule is explicitly a simulation proxy. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranGovernment=api;})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const archetypes={
 hereditary:{title:'Hereditary crown',mode:'hereditary',selector:'blood line',roles:['Peer of the crown','Estate steward','Envoy'],bias:{betrothal:1.25,wedding:1.25},support:'Continuity of the house, recognised succession and peaceful administration.'},
 elected:{title:'Elective crown',mode:'elective',selector:'council support',roles:['Elector','House representative','Councillor'],bias:{council:1.25,envoy:1.1},support:'Consent of the electors and the support of the court.'},
 civic:{title:'Civic assembly or republic',mode:'elective',selector:'public support',roles:['Assembly representative','Civic administrator','Public delegate'],bias:{council:1.35,trade:1.1,pressure:.75,war:.8},support:'Civic consent and confidence in the governing assembly.'},
 council:{title:'Council government',mode:'elective',selector:'council support',roles:['Council representative','Council representative','Council representative'],bias:{council:1.4,envoy:1.12,war:.8},support:'Agreement between the governing members; weak support reduces legitimacy.'},
 merchant:{title:'Mercantile oligarchy or enterprise',mode:'elective',selector:'economic merit',roles:['Commercial representative','Treasury representative','Trade delegate'],bias:{trade:1.4,invest:1.35,envoy:1.15,betrothal:.52,wedding:.52},support:'Financial performance and commercial confidence; insolvency costs legitimacy.'},
 clerical:{title:'Religious government',mode:'elective',selector:'religious standing',roles:['Religious representative','Temple or order administrator','Religious envoy'],bias:{culture:1.45,festival:1.2,council:1.15,betrothal:.55,wedding:.55},support:'Religious confidence and cohesion; recognised observance strengthens the office.'},
 military:{title:'Military or chivalric government',mode:'elective',selector:'martial merit',roles:['Senior commander','Quartermaster','Military representative'],bias:{drill:1.35,tournament:1.3,betrothal:.6,wedding:.6},support:'Confidence of the commanders, adequate forces and the competence of the leader.'},
 arcane:{title:'Arcane or scholarly government',mode:'elective',selector:'scholarly merit',roles:['Scholar representative','Arcane administrator','Research delegate'],bias:{invest:1.3,culture:1.25,study:1.25,betrothal:.7,wedding:.7},support:'Competence, scholarship and confidence of the institution.'},
 tribal:{title:'Clan or tribal government',mode:'elective',selector:'clan support',roles:['Clan representative','Clan representative','Clan representative'],bias:{council:1.35,festival:1.15,envoy:.9},support:'Recognition of the chief or representatives by constituent clans.'},
 contest:{title:'Title awarded by contest',mode:'elective',selector:'martial merit',roles:['Contender','Contest representative','Councillor'],bias:{tournament:1.5,council:1.1},support:'Competence in the recorded test or contest; the crown is not bestowed automatically by birth.'},
 gerontocracy:{title:'Rule of the elders',mode:'elective',selector:'seniority',roles:['Elder','Elder','Elder'],bias:{council:1.35,war:.75},support:'Seniority and standing of the elders.'},
 regency:{title:'Regency',mode:'elective',selector:'administrative merit',roles:['Regency official','Treasury official','Imperial administrator'],bias:{council:1.25,invest:1.15,betrothal:.35,wedding:.35},support:'Continuity of administration; replacing the regent does not settle the vacant imperial throne.'},
 supernatural:{title:'Extraordinary or enduring sovereignty',mode:'elective',selector:'office continuity',roles:['Attendant','Administrator','Representative'],bias:{betrothal:0,wedding:0,council:1.1},support:'The recorded sovereign or institution persists; ordinary hereditary claims do not apply.'},
 lottery:{title:'Administrative state with figureheads',mode:'lottery',selector:'lot',roles:['Administrator','Administrator','Administrator'],bias:{council:1.15,invest:1.2,betrothal:0,wedding:0},support:'Administration persists while the figureheads change.'},
 appointed:{title:'Designated succession',mode:'appointed',selector:'designated candidate',roles:['Court representative','Steward','Adviser'],bias:{council:1.1},support:'Legitimacy depends on a recognised designation rather than a first-born assumption.'},
 unknown:{title:'Succession uncertain',mode:'elective',selector:'office selection',roles:['Representative','Administrator','Adviser'],bias:{betrothal:.65,wedding:.65},support:'Representatives seek continuity while the customary law remains uncertain.'}
};
const exceptions={
 'kulvarian-bastion':{cat:'elected',rule:'The knightly orders elect a monarch when the ruler dies or reaches election age.',roles:['Order of the Shining Star','Order of the Valkyrie','Order of the Raven','Order of the Dragoons','Bastion Outriders','Order of the Dragon','Order of the Griffin','Order of the Shield','Order of Law']},
 'greimat-the-sun-empire':{cat:'hereditary',rule:'Solar Empire; Council mechanics represent its imperial court. The rites of succession remain a matter for the imperial court.'},
 'the-grand-stalemate-livso-soliv-and-vilos':{cat:'hereditary',rule:'Livso is one of the three separately ruled related monarchies of the Grand Stalemate.'},
 'soliv-grand-stalemate':{cat:'hereditary',rule:'Soliv is one of the three separately ruled related monarchies of the Grand Stalemate.'},
 'vilos-grand-stalemate':{cat:'hereditary',rule:'Vilos is one of the three separately ruled related monarchies of the Grand Stalemate.'},
 'verelin-the-sorcerer-city':{cat:'hereditary',rule:'The magical houses maintain familial succession; the fuller law remains uncertain.',roles:['Sorcerer house representative','Sorcerer house representative','Research representative'],bias:{invest:1.3,culture:1.15}},
 'skyming-land-of-eternal-night':{cat:'hereditary',rule:'The Shadow Council traces its rulers through bloodlines descended from Umbral Dragons. The ruling house governs with a council.',roles:['Shadow Council representative','Shadow Council representative','Shadow Council representative'],bias:{council:1.3}},
 'duzendorf-the-twin-rulers':{cat:'hereditary',rule:'A pair of twins traditionally rules, balancing powers. Succession looks for surviving twin heirs; missing twins leave divided legitimacy.',twins:true,roles:['Representative of the twin crowns','Estate representative','Council mediator']},
 'xeritalum-the-blood-iron-blades':{cat:'supernatural',rule:'Law and Conquest are the ruling Sabrian Swords. Noble scions serve as their vessels; mortal family inheritance does not replace the swords.',fixed:true,roles:['Representative of Law','Representative of Conquest','Blood-iron house representative'],bias:{invest:1.2,drill:1.3}},
 'archal-the-exiles-lake':{cat:'gerontocracy',rule:'The eldest individuals of each race rule; Ao, the eternal exile, is eldest of all and cannot die of ordinary age.',fixed:true,age:3000,magic:'The eternal exile, confined to the lake for over three millennia.'},
 'the-tower-of-arghast':{cat:'arcane',rule:'Arghast is sustained and made ageless by his mirror demiplane; ordinary age does not end his personal rule.',fixed:true,age:550,magic:'Ageless, sustained by the Mirror Dimension.'},
 'chamma-land-of-the-white-death':{cat:'supernatural',rule:'Chammadros is the extraordinarily ancient white dragon whose claimed hoard defines Chamma. His life has outlasted the ordinary years of dragonkind; mere age does not remove him from his hoard.',fixed:true,age:3000,magic:'Over 3,000 years old, the oldest known dragon in Axran.',roles:['Hoard steward','Lair attendant','Territorial envoy'],bias:{war:.7,pressure:.8}},
 'dragonrest-the-dragons-graveyard':{cat:'council',rule:'Fossorarchy: council of gravekeepers. Crypt dragons steward the graveyard, attended by kobolds and guarded by psychopomps; there is no recorded hereditary crown.',roles:['Gravekeeper representative','Gravekeeper representative','Gravekeeper representative'],bias:{council:1.35,pressure:.4,war:.35,alliance:.55}},
 'echans-the-lottery-nobility':{cat:'lottery',rule:'Annual randomly drawn figurehead nobles; the administrative state persists.',term:1,fixed:true},
 'quivon-the-debtors-princedom':{cat:'contest',selector:'economic merit',rule:'Every five years the houses undergo audited competition for the Debtor’s Crown.',term:5,roles:['House representative','Auditing representative','House representative']},
 'snowmore-winter-fae-court':{cat:'contest',selector:'council support',rule:'The Elder Fey choose a ruler every 100 years. The next hundred-year cycle is reckoned from the opening of this reign.',term:100,protectTerm:true,roles:['Elder Fey representative','Elder Fey representative','Court representative']},
 'avalon-spring-fae-court':{cat:'supernatural',rule:'Eternal rule by the whimwyrm Gabriel; ordinary mortal succession is not applied.',fixed:true,magic:'Eternal rule by Gabriel.'},
 'nyama-the-beast-lords':{cat:'supernatural',rule:'The immortal divine griffin Makat holds the pact of beast lords, who rule their own aspects.',fixed:true,roles:['Beast-lord representative','Beast-lord representative','Beast-lord representative']},
 'presaka-of-fleeting-time':{cat:'supernatural',rule:'The age effects and King Aulbenric’s enduring monarchy do not follow an ordinary mortal succession.',fixed:true},
 'ula-home-of-sabrans-sage':{cat:'supernatural',rule:'De’Ula the Deathless returns in a new form; no ordinary hereditary successor.',fixed:true},
 'the-land-of-storms-and-death':{cat:'supernatural',rule:'The Perpetual Storm Diaphthorá haunts this unruled land. No throne or government is recorded.',fixed:true,bias:{war:.4,betrothal:0,wedding:0,alliance:.25}},
 'republic-of-kadrua-the-plain-folk':{cat:'civic',rule:'Five elected judges constitute the Supreme Council of Kadrua.',roles:Array(5).fill('Elected judge')},
 'vrana-the-crow-lords':{cat:'arcane',selector:'council support',rule:'CRAW is led by three elected tower owners.',roles:Array(3).fill('Elected tower owner')},
 'black-peaks':{cat:'civic',rule:'Elected council after the former royal family fled; military and mercenary interests are prominent.',roles:['Elected councillor','Elected councillor','Elected councillor'],bias:{drill:1.25,trade:1.2}},
 'taalik-the-wordworkers':{cat:'council',rule:'Representatives are elected by members of the nobility.',roles:Array(3).fill('Elected noble representative')},
 'the-free-city-of-folone':{cat:'civic',rule:'Free-city republic where noble clans vote; the former royal family distributed power among the clans.',roles:Array(3).fill('Voting noble clan representative')},
 'deiros-the-land-of-living-gods':{cat:'clerical',selector:'quest merit',rule:'Council of Avatars of gods or their representatives; Avatars are selected through trials. Candidates prove their worth in trials, but the title alone confers no immortality.',roles:Array(3).fill('Avatar or divine representative')},
 'kraukr-the-herbalist-healers':{cat:'clerical',rule:'Druidic groves send representatives to the Head Council.',roles:Array(3).fill('Druidic grove representative')},
 'avarna':{cat:'clerical',rule:'Council of Druids overseen by an Arch Druid.',roles:Array(3).fill('Druid representative')},
 'grove-of-the-first-circle':{cat:'hereditary',rule:'Religious matriarchal monarchy with a council of elder Druids. The rites of succession are held close by the court.',roles:Array(3).fill('Elder Druid'),bias:{culture:1.3}},
 'fulwood':{cat:'arcane',rule:'A council of mages represents each school, headed by the strongest magic user. Scholarly aptitude bears on the assessment of magical skill.',roles:['Abjuration school representative','Conjuration school representative','Divination school representative','Enchantment school representative','Evocation school representative','Illusion school representative','Necromancy school representative','Transmutation school representative']},
 'jorvurr-the-phoenix-academy':{cat:'arcane',rule:'Headmaster is also Baron; the record says the title bearer adopts the surname Leafgreen for the duration of rule.',regnalSuffix:'Leafgreen',roles:['Academy representative','Academy representative','Phoenix Corps representative']},
 'jekash-the-unicorn-university':{cat:'arcane',rule:'Council of Technocrats; scholarly or technical merit proxy.',roles:Array(3).fill('Technocrat')},
 'siluren-the-river-passage-of-many-faces':{cat:'gerontocracy',rule:'Nominal kingdom governed by a shapeshifter council; members are generally eldest rather than elected.',roles:Array(3).fill('Elder council member')},
 'saskyar-freeholds-the-monster-hunters':{cat:'tribal',rule:'Clans rotate leadership regularly. The present reckoning allows four years per term.',term:4,termInferred:true,rotate:true},
 'deywek-tewteh-the-elfish-oldlands':{cat:'tribal',rule:'Ancient clans use a formal political system; a trade agreement or alliance can take generations. Formal alliances and betrothals require twenty-five years of negotiation.',roles:['Terrenarren clan representative','Veilroot clan representative','Sunscale clan representative'],slow:true,bias:{envoy:.65,alliance:.6,betrothal:.5}},
 'veth-territories-the-twilight-fleet':{cat:'tribal',selector:'martial merit',rule:'The united Fleet’s founding leader was proven through contests of strength; the present custom of succession is less widely known.',roles:['Fleet representative','Fleet representative','Fleet representative','Fleet representative']},
 'rualed-the-enduring':{cat:'tribal',selector:'martial merit',rule:'Tribal federation mediates conflicts through endurance contests, with a neutral judge; the custom governing succession remains less widely known.'},
 'kren-the-gnawed-mountains':{cat:'contest',selector:'oratory',rule:'The ruler wins a slam-poetry contest by remembering the most titles of the Almighty Rock-Wurm. Learning and persuasion bear on the contest.'},
 'kutura-the-curse-slayers':{cat:'contest',selector:'quest merit',rule:'A successor proves worth through a grand quest and overcoming a curse; martial and scholarly ability help meet these trials.'},
 'the-queendom-of-tarn-wielders-of-the-banshee-crown':{cat:'contest',selector:'quest merit',rule:'The heir who seeks the crown must survive its wail. The trial is represented by a merit contest rather than automatic inheritance.'},
 'bulren-clanholds':{cat:'tribal',selector:'clan support',rule:'A historical leadership contest judged tribes’ skill at raising bulettes. The record does not establish that every modern succession still uses this contest.'},
 'eversummer':{cat:'contest',selector:'council support',rule:'Contest-based kingdom; a rumour mentions winning monarchy at this year’s fair. The historical contest was secret, so specific win conditions are not invented.'},
 'alacruth-of-shifting-form':{cat:'hereditary',rule:'The duchal decree requires nobles to be able to change form before inheriting or heading a noble house. Promising shapeshifters may be ritually adopted into noble lineage.'},
 'fracal-the-pugnacious-dukedom':{cat:'contest',rule:'Frequent tournaments earn qualified fighters a right to challenge the reigning Duke in an official fist fight. The title can change while the incumbent lives.'},
 'zwergerkin-free-holds':{cat:'contest',selector:'house merit',rule:'House heads are voted into the High King position by debating deeds, oaths, failures and successes.'},
 'cataviedo-the-golden-plain':{cat:'appointed',rule:'The king has not appointed an heir among his plentiful children.'},
 'sabral-the-former-capital':{cat:'regency',rule:'Imperial Regent holds the vacant seat until a clear successor appears; none has done so. Only the regency, not the imperial throne, can change hands.'},
 'nyedzviejia-the-reformed-lodge':{cat:'clerical',selector:'religious standing',rule:'Celestially appointed Landgraviate; religious standing carries weight, though the method of appointment is not fully known.'},
 'the-vault-of-ea':{cat:'council',rule:'Celestial Pact governed by the Keymaster Council.',roles:Array(3).fill('Keymaster representative')},
 'glemes-the-conglomerate-of-glemish-merchant-kings':{cat:'merchant',rule:'Corporation headed by the Chief Officer. Commercial competence and the confidence of the board matter more than blood.',roles:['Commercial board representative','Treasury representative','Trade representative']},
 'triana':{cat:'civic',rule:'The Farmer Parliament rests on the confidence of its agricultural representatives.',roles:Array(3).fill('Farmer parliamentary representative')},
 'suvine':{cat:'merchant',rule:'Council of the most powerful merchant lords.',roles:Array(3).fill('Merchant-lord representative')},
 'ospralia-the-harliment':{cat:'council',rule:'Parliamentary Harliment gives clans a voice in government after opposition to central rule.',roles:Array(3).fill('Harliment clan representative')},
 'kaledis-the-enlightened-glorious-kobold-republics':{cat:'council',rule:'Alliance of clanhold city-states, represented in the Council of Metallic Masters; city houses may inherit locally but not the shared council automatically.',roles:Array(3).fill('City-state representative')},
 'the-grand-trade-states-of-reshutar':{cat:'merchant',rule:'Trade League of Merchant Republics led by the Archdoge; commercial support carries weight in the choice of Archdoge.',roles:Array(3).fill('Merchant republic representative')},
 'dominion-of-elcaria':{cat:'civic',selector:'administrative merit',rule:'Parliamentary monarchy, local Governor Supreme under Solar Queen Nadege Brigitte Affré. The playable local office is not itself the crown of the mother country.',roles:['Parliamentary representative','Governor’s official','Colonial official']},
 'yasak-reach-the-hidden-land':{cat:'tribal',rule:'Chiefdom protectorate governed by Dragonrest; the game treats it as a local court under that documented protectorate.',roles:Array(3).fill('Tribal representative')},
 'kotantyr-the-blackguard-mountain':{cat:'military',rule:'Knightly Order/Vassal State; its wider allegiances and customs of succession remain obscure.'},
 'fraez-plary-hillbillys-moving-castle':{cat:'hereditary',rule:'Royal family and ancient royal bloodline tied to the Automoldsmobile Keep are recorded; the full parriarchy succession law is not.'},
 'dianor-city-of-songs':{cat:'civic',rule:'Burgraviate headed by a mayor; the custom of selection is known best within the burgraviate.'},
 'oprana-nation-under-songs':{cat:'elected',title:'Crown by concert acclaim',selector:'popular acclaim',fixed:true,rule:'The Ten Houses govern while the concert tally awards the crown to the most popular House. No crown passes automatically to a child.',support:'Recognition of the ten Houses and public confidence in the concert tally.',roles:['Idol Princess of House Barway','Idol Princess of House Smallhall','Idol Princess of House Lamhope','Idol Princess of House Livingstone','Idol Princess of House Lawwater','Idol Princess of House Sinrough','Idol Princess of House Solomour','Idol Princess of House Bellridge','Idol Princess of House Harringrett','Idol Princess of House Understrong'],bias:{council:1.25,culture:1.3,festival:1.4}},
 'outlands':{cat:'tribal',rule:'No central government: scattered pioneer bands meet twice a year. This entry does not create a sovereign or claim independent central government.'},
 'traetan-the-freehold':{cat:'civic',rule:'County; Count Snad secured the kobold vote; civic consent matters more than automatic inheritance.'},
 'jinget-of-bloodmage-knights':{cat:'arcane',rule:'Magocracy with a ruling clan and blood-magic artisans; the precise title succession is undocumented.'},
 'verin-city-of-thieves':{cat:'council',rule:'Thieves Guild is recorded as the ruler; no formal government/succession law specified.',roles:Array(3).fill('Guild representative')},
 'the-kingdom-of-skarr-shee':{cat:'hereditary',rule:'The royal title and numbered regnal name suggest crown continuity; its customs of succession are less widely known.'},
 'the-ugsr':{cat:'unknown',rule:'The Gobbo Father holds sway; the customs of his court are less widely known.'}
};
function profile(c={}){
 const g=String(c.government||'').trim(),src=String(c.succession?.label||'Heir'),lore=!!c.succession?.lore;
 const x=exceptions[c.id]||{},explicit=lore||src!=='Heir';
 let cat=x.cat;
 if(!cat){
  if(explicit&&/lottery/i.test(src))cat='lottery';
  else if(explicit&&/appoint/i.test(src))cat='appointed';
  else if(explicit&&/regency/i.test(src))cat='regency';
  else if(explicit&&/contest|trial|meritocratic|chosen/i.test(src))cat='contest';
  else if(explicit&&/elect/i.test(src))cat=/council|republic|confederacy/i.test(g)&&!/monarch/i.test(g)?'civic':'elected';
  else if(!g||/^none$|^formerly|^used to be/i.test(g))cat='unknown';
  else if(/council of technocrat|magocra|magiocra|noble magocra/i.test(g))cat='arcane';
  else if(/gerontocra/i.test(g))cat='gerontocracy';
  else if(/theocra|druidic|abbacy|abbocy|religious order/i.test(g)&&!/monarch/i.test(g))cat='clerical';
  else if(/corporat|merchant|plutocra|trade league/i.test(g))cat='merchant';
  else if(/democra|republic|electorate|parliament/i.test(g)&&!/monarch/i.test(g))cat='civic';
  else if(/knight.*order|order of chivalry|chivalric order|commandery|^military$|admirality|admiralty/i.test(g)&&!/monarch/i.test(g))cat='military';
  else if(/clan|tribal|tribe|chief|cheif|chie[f]tain|federation|confederation/i.test(g)&&!/monarch|duchy|kingdom/i.test(g))cat='tribal';
  else if(/council|fossorar|oligarch|commune|alliance of city states/i.test(g)&&!/monarch|duchy|kingdom/i.test(g))cat='council';
  else if(/eternal|divine pact|celestial pact|draconic.*hoard/i.test(g))cat='supernatural';
  else if(/monar[ch]|monarcy|kingdom|queendom|duchy|dukedom|principality|sultanate|empire|barony|county|margraviate|princedom|marquisate|landgraviate|burgraviate/i.test(g))cat='hereditary';
  else cat='unknown';
 }
 const base=archetypes[cat]||archetypes.unknown;
 const rule=x.rule||(lore?c.succession.desc:cat==='hereditary'?'Custom favours heirs of the ruling house.':cat==='unknown'?'Representatives seek a successor to the office rather than presuming a blood heir.':base.title+'. Eligibility is considered through '+base.selector+'.');
 return {...base,...x,cat,government:g||'Rule by local representatives',rule,confidence:lore?'Recorded succession':x.rule?'Institution recorded; full law uncertain':'Customary practice; succession uncertain',bias:{...base.bias,...x.bias}};
}
function mode(c){return profile(c).mode}
function isOffice(c){return ['civic','council','merchant','clerical','military','arcane','gerontocracy','regency','lottery','supernatural','unknown'].includes(profile(c).cat)}
function councilRoles(c){return profile(c).roles}
function applyIdentity(a,c){
 const p=profile(c);if(!a?.ruler)return;
 a.governance=a.governance||{termStarted:0,round:0};
 if(p.fixed){a.ruler.limit=null;if(p.magic&&!a.ruler.magic)a.ruler.magic=p.magic;} // ancestry/age are owned by the independent canon-age module
 if(p.protectTerm){a.ruler.limit=null;} // no premature ordinary mortality during recorded cycle
 a.governance.kind=p.cat;a.governance.mode=p.mode;a.governance.termStarted=a.governance.termStarted??0;
}
function ensureWorld(w,defs,make){
 for(const a of Object.values(w.actors||{})){if(!a.active||!a.ruler)continue;const c=defs[a.id]||{},p=profile(c);applyIdentity(a,c);
  a.council=a.council||[];
  const roles=p.roles;
  for(let i=0;i<roles.length;i++){
   if(!a.council[i]&&make)a.council.push(make(c,roles[i]));
   else if(a.council[i]&&/Council speaker|Treasurer|Envoy|Council adviser|Council representative|Administrator|Adviser/.test(a.council[i].role||''))a.council[i].role=roles[i];
  }
  // No blood successor is automatically generated for an institutional office.
  if(!['hereditary','appointed'].includes(p.mode)&&a.house)a.house.heir=null;
 }
 w.governmentVersion=1;
 return w;
}
function amendScores(a,scores,c){
 const p=profile(c),g=p.bias;
 for(const [k,f] of Object.entries(g))if(k in scores)scores[k]*=f;
 return scores;
}
function scoreCandidate(p,profile){
 const sk=p.skills||{},m=sk.martial||4,d=sk.diplomacy||4,s=sk.stewardship||4,i=sk.intrigue||4;
 const traits=p.traits||[],loyalty=p.loyalty??50,rank=(profile.selector);
 if(rank==='seniority')return p.age||0;
 if(rank==='economic merit')return s*6+i*2+loyalty*.22+(traits.includes('Diligent')?6:0);
 if(rank==='martial merit')return m*6+loyalty*.2+(traits.includes('Bold')?6:0);
 if(rank==='religious standing')return (traits.includes('Zealous')?20:0)+(traits.includes('Just')?5:0)+d*3+s*2+loyalty*.3;
 if(rank==='scholarly merit')return i*4+s*3+loyalty*.25+(traits.includes('Diligent')?7:0);
 if(rank==='oratory')return d*5+i*3+(traits.includes('Gregarious')?7:0)+loyalty*.15;
 if(rank==='quest merit')return m*4+i*3+d*2+(traits.includes('Bold')?5:0)+loyalty*.15;
 if(rank==='house merit')return s*3+d*3+m*2+loyalty*.2;
 if(rank==='administrative merit')return s*4+d*3+loyalty*.28;
 if(rank==='clan support')return loyalty*.6+s*3+m*2;
 if(rank==='public support')return d*5+loyalty*.45;
 return d*3+loyalty*.55;
}
function pickSuccessor(a,c,ageProfile,rng){
 const p=profile(c);if(p.mode==='hereditary'||p.mode==='appointed'||p.mode==='lottery')return null;
 const list=(a.council||[]).filter(x=>x?.alive!==false&&!x.peaceHostage&&x.id!==a.ruler?.id&&(x.age||0)>=Math.max(18,ageProfile?.(x.ancestry)?.adult||18));
 if(!list.length)return null;
 // Rotation interval is a simulation value: choose least recently served clan office.
 if(p.rotate)return list.slice().sort((x,y)=>(x.lastChiefTurn??-1)-(y.lastChiefTurn??-1)||scoreCandidate(y,p)-scoreCandidate(x,p))[0];
 return list.slice().sort((x,y)=>scoreCandidate(y,p)-scoreCandidate(x,p)||String(x.id).localeCompare(String(y.id)))[0];
}
function termDue(a,c,turn){
 const p=profile(c);if(!p.term)return false;
 return turn-(a.governance?.termStarted||0)>=p.term*4;
}
function canOrdinaryAge(a,c){
 const p=profile(c);return !p.fixed&&!p.protectTerm;
}
function familyAllowed(a,c){const p=profile(c),r=a?.ruler;return !!r&&!r.collectiveOffice&&p.mode!=='lottery'&&(!r.ageless||!!(a.house?.children?.length||a.house?.siblings?.length||a.house?.kin?.length)||['hereditary','appointed'].includes(p.mode))}
function twinInfo(c){return !!profile(c).twins}
function afterSuccession(w,a,c,old,next,record){
 const p=profile(c);a.governance=a.governance||{};
 a.governance.termStarted=w.turn;a.governance.round=(a.governance.round||0)+1;
 if(p.rotate)next.lastChiefTurn=w.turn;
 if(p.regnalSuffix){const parts=String(next.name||'').split(' ');next.birthName=next.name;next.name=parts[0]+' '+p.regnalSuffix;}
 if(p.twins){
  const siblings=(a.house?.siblings||[]).filter(x=>x.alive!==false&&x.id!==next.id);
  const mate=siblings.find(x=>next.twinGroup&&x.twinGroup===next.twinGroup)||siblings.find(x=>Math.abs((x.age||0)-(next.age||0))<1);
  if(mate){if(a.id!==w.home){a.house.siblings=a.house.siblings.filter(x=>x.id!==mate.id);mate.role='Co-sovereign twin';mate.loyalty=mate.loyalty??60;mate.resentment=mate.resentment??0;a.council.push(mate);}a.governance.coRulerId=mate.id;record?.(w,w.turn,a.id,'twin succession',null,next.name+' and '+mate.name+' assumed the balanced twin crowns.',true);}
  else{a.governance.coRulerId=null;a.legitimacy=Math.max(0,a.legitimacy-12);a.unrest=Math.min(100,a.unrest+9);record?.(w,w.turn,a.id,'twin succession dispute',null,'No second eligible twin was recorded. The lone crown faces a legitimacy dispute.',true);}
 }
 if(p.fixed)applyIdentity(a,c);
}
function tickSupport(a,c){
 const p=profile(c),council=(a.council||[]).filter(x=>x.alive!==false),loyalty=council.length?council.reduce((n,x)=>n+(x.loyalty??50),0)/council.length:50;
 let delta=0;
 if(p.cat==='merchant')delta=a.gold<18?-3:a.gold>=70?2:0;
 else if(['civic','council','tribal','gerontocracy','elected'].includes(p.cat))delta=loyalty<40?-3:loyalty>=65?2:0;
 else if(p.cat==='clerical')delta=a.culture?.cohesion<42?-2:a.culture?.cohesion>=66?2:0;
 else if(p.cat==='military')delta=a.knights<18?-3:a.knights>=55?1:0;
 else if(p.cat==='arcane')delta=(a.holdings?.academy||0)>1?1:0;
 else if(p.cat==='appointed'&&!a.house?.appointed)delta=-1;
 if(p.twins&&a.reigns>0&&(!a.governance?.coRulerId||![...council,...(a.house?.siblings||[])].some(x=>x.id===a.governance.coRulerId&&x.alive!==false)))delta-=2;
 return Math.max(-4,Math.min(3,delta));
}
function annual(w,a,c,record){
 const delta=tickSupport(a,c);
 if(delta){a.legitimacy=Math.min(100,Math.max(0,a.legitimacy+delta));if(delta<0&&a.unrest>30)a.unrest=Math.min(100,a.unrest+1);}
 if(delta<=-3&&w.turn%8===0)record?.(w,w.turn,a.id,'government confidence',null,(c.name||a.id)+' lost institutional confidence: '+profile(c).support,true);
}
function treatyReview(w,a,b,edge,kind,defs,turn){
 if(!['alliance','betrothal'].includes(kind)||!(profile(defs[a.id]||{}).slow||profile(defs[b.id]||{}).slow))return {ok:true};
 edge.governmentNegotiations=edge.governmentNegotiations||{};
 const e=edge.governmentNegotiations[kind]||(edge.governmentNegotiations[kind]={opened:turn,exchanges:0,last:-1});
 if(e.last!==turn){e.exchanges++;e.last=turn;}
 const remaining=Math.max(0,100-(turn-e.opened));
 if(!remaining&&e.exchanges>=3)return {ok:true};
 return {ok:false,detail:'Deywek!tewteh’s clans are still formalising this '+(kind==='alliance'?'alliance':'marriage agreement')+'. The slow treaty requires '+(remaining?Math.ceil(remaining/4)+' further years':'more formal consultations')+' ('+e.exchanges+' consultations recorded).',remaining};
}
function ruleText(c){const p=profile(c);return p.rule;}
function panel(a,c,esc,turn=0){
 const p=profile(c),g=a?.governance||{},roles=(a?.council||[]);
 return '<section class="card"><h2>Government &amp; succession</h2><p><b>'+esc(p.government)+'</b> · '+esc(p.title)+'</p><p>'+esc(p.rule)+'</p><p><b>Political confidence:</b> '+esc(p.support)+'</p>'+(p.term?'<p>Next regular selection in '+Math.max(0,p.term-Math.floor((turn-(g.termStarted||0))/4))+' years'+(p.termInferred?' (current reckoning)':'')+'.</p>':'')+'<h3>Governing representation</h3><p>'+roles.map(x=>esc(x.role)+(x.name?' — '+esc(x.name):'')+(x.loyalty!=null?' · confidence '+x.loyalty:'')).join('<br>')+'</p><p class="note">Political confidence reflects support for the present ruler; weak support makes the reign vulnerable. Hold court to improve support or patronise individual representatives where your government permits it. Review succession rules above: not every title passes to a child.</p></section>';
}
return {profile,mode,isOffice,councilRoles,applyIdentity,ensureWorld,amendScores,scoreCandidate,pickSuccessor,termDue,canOrdinaryAge,familyAllowed,twinInfo,afterSuccession,tickSupport,annual,treatyReview,ruleText,panel,exceptions};
});
