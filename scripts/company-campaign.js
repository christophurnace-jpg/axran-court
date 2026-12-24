
/* Play a travelling company rather than a sovereign. The world calendar runs
   all 153 ruled realms; the company's resources and promises are separate. */
(function(){
'use strict';
const W=globalThis.AxranWorld, M=globalThis.AxranMysteries, MAP=globalThis.AXRAN_MAP_INDEX||{};
if(!W)return;
const CC=globalThis.AxranCompanions;
const find=(prefix)=>COUNTRIES.find(c=>c.id.startsWith(prefix))?.id||null;
const BASTION=KUL, GRIEMAT=find('greimat-the-sun-empire'), CRIMSON=find('crimson-peaks'), SEHLEN=find('sehlen'), OPRANA=find('oprana'), SABRAL=find('sabral-the-former'), SABRANS=find('sabrans-end'), VRANA=find('vrana'), ROBANIA=find('robania');
const providers={ancestry:NPC_DATA.ancestry,map:globalThis.AXRAN_MAP_INDEX,geometry:globalThis.AXRAN_POLITICAL_GEOMETRY,name(id,seed){const old=rngState;try{rngState=seed;return countryName(id)}finally{rngState=old}}};
// Coordinates taken from the four gold star polygons in the existing map.
const STATIONS={
 [CRIMSON]:{id:CRIMSON,x:3955,y:3885,label:'Fortress in the Crimson Peaks'},
 'star-road-south':{id:'star-road-south',x:6755,y:4655,label:'Southern Star Road station'},
 'star-road-east':{id:'star-road-east',x:8468,y:2148,label:'Eastern Star Road station'},
 'star-road-north':{id:'star-road-north',x:6615,y:385,label:'Northern Star Road station'}
};
const roster=[
 {id:'ryll',party:'first',name:'Ryll',title:'Gathlain · Kineticist',description:'A woodland-born kineticist, small of stature but formidable in spirit.'},
 {id:'squeaks',party:'first',name:'Skiqsmeeks Thinksertinkser',title:'Chief Engineer · Ratfolk Wizard',description:'The fellowship’s master of arcane machinery, carrying his workshop’s ingenuity onto the road.',companions:[{name:'Animated Object',kind:'Arcane transport',art:'construct'}]},
 {id:'madicri',party:'first',name:'Madicri Understrong',title:'Princess Commander · Half-Orc Skald',description:'Princess of House Understrong, whose songs and commands rally the company.',companions:[{name:'Ram Schwein',kind:'Pig'},{name:'Hex Pistol',kind:'Bulette cohort'}]},
 {id:'norhm',party:'first',name:'Sir Norhm el Mann',title:'Knight Questor · Sehlen Paladin of Apsu',description:'A knight of Sehlen and sworn champion of Apsu, marked by eyes of red and silver.',companions:[{name:'JUSTICE',kind:'White-and-grey charger'}]},
 {id:'duvalie',party:'first',name:'Duvalie the Oathkeeper',title:'Knight Captain · Human Cavalier / Sohei Monk',description:'An oathbound knight of the Bastion, steadfast in defence of her companions.',portrait:'assets/axran-art/duvalie.jpg',companions:[{name:'Herja',kind:'Griffin steed'},{name:'Theo',kind:'Retired charger'}]},
 {id:'jean',party:'second',name:'Jean-Nuit de Sarue',title:'Griematian albino drow · Sacred Hunt Inquisitor',description:'A pale hunter of Griemat, bearing golden markings; as skilled over a cooking fire as on the trail.',companions:[{name:'Asmodyne',kind:'Griffhound',art:'griffhound'}]},
 {id:'varen',party:'second',name:'Veren Silverbreeze',title:'Half-Elf · Sorcerer / Wizard',description:'A white-haired scholar of the arcane arts and a faithful servant of Sabran.',companions:[{name:'Percival',kind:'Devil monkey familiar'}]},
 {id:'barry',party:'second',name:'Barrycyrrus Goldenscale',title:'Kobold · Occultist / Evangelist of Mammon',description:'A black-and-gold-scaled occultist of Chamma, adept in sorcery and the persuasive arts of Mammon, soliciting bargains across great distances.'},
 {id:'ruby',party:'second',name:'Ruby',title:'Tiefling · Alchemist / Evangelist',description:'An engineer of New Aluzare whose alchemy follows the teachings of Haagenti.'},
 {id:'ilja',party:'second',name:"Elja vi' Lucienne",title:'Aasimar · Spiritualist / Antipaladin / Rogue',description:'A yellow-eyed wanderer of Granbaaur, sworn to Sabran and accompanied by a restless spirit.',companions:[{name:'Ertragen',kind:'Spirit-bear phantom',art:'spirit-bear'}]}
];
const CHALICES=[
 ['First chalice','Any edible liquid, one cup at will.'],
 ['Second chalice','Set of two: neutralize poison and disease, once per day per cup (CL 20).'],
 ['Third chalice','Set of three: break enchantment once per day per cup (CL 20); level 2 potions.'],
 ['Fourth chalice','Set of four: level 3 potions; a willing, divinely enforced Geas once daily, empowering the faithful and penalizing deviation.'],
 ['Fifth chalice','Set of five: level 4 potions; Binding once weekly (CL 20, base DC 30), including integration of land into divinely Axran. Teamwork feat.']
];
const STAR_SEAL=[
 ['Amethyst','See invisibility for one hour daily in ten-minute intervals; constant endure elements.'],
 ['Ruby','Undeath Ward once daily; +1d6 damage to undead.'],
 ['Jade','Break Enchantment once daily; constant protection against the alignment opposite the wearer.'],
 ['Emerald','Freedom of Movement for one hour daily in ten-minute intervals; Greater Dispel Magic once daily.'],
 ['Petrified Eye','Disintegrate and Antimagic Field, each once daily.']
];
function relicList(c){return c.mode==='third'?CHALICES:STAR_SEAL}
function relicInventory(c){const m=c.sacredMission;if(!m)return [];if(!Array.isArray(m.pieces))m.pieces=m.recovered||m.complete?relicList(c).map(x=>x[0]):[];m.recovered=m.pieces.length===5;return m.pieces}
function relicEffect(kind){
 const c=state(),m=c.sacredMission;if(!m||c.over||c.partyOver||c.storyPhase<4||!c.actions)return;
 const pieces=relicInventory(c);m.used=m.used||{};if(m.used[kind]===c.turn)return;
 const third=c.mode==='third',region=world().actors[c.location];
 let detail='';
 if(kind==='sustenance'&&third&&pieces.length>=1){c.supplies+=2;detail='A chalice supplied nourishing liquid.'}
 else if(kind==='purify'&&third&&pieces.length>=2){c.health=cClamp(c.health+12);detail='The gathered chalices neutralized poison and illness.'}
 else if(kind==='enchantment'&&(third?pieces.length>=3:pieces.includes('Jade'))){c.morale=cClamp(c.morale+10);detail='Relic magic broke an enchantment and restored resolve.'}
 else if(kind==='geas'&&third&&pieces.length>=4&&!m.geas&&currentContract()){m.geas=currentContract().id;c.morale=cClamp(c.morale+8);detail='The fellowship willingly accepted a sacred Geas for its current commission.'}
 else if(kind==='binding'&&third&&pieces.length===5&&region?.active){m.boundRealms=m.boundRealms||[];if(m.boundRealms.includes(c.location)||standing(c.location)<70)return;m.boundRealms.push(c.location);region.divineAxran=true;region.legitimacy=cClamp(region.legitimacy+4);c.renown+=6;detail='The five chalices bound '+named(c.location)+' into what is considered divinely Axran. Its political sovereignty is unchanged.'}
 else if(kind==='amethyst'&&!third&&pieces.includes('Amethyst')){c.health=cClamp(c.health+7);detail='Amethyst guarded the fellowship against exposure and revealed hidden traces.'}
 else if(kind==='ruby'&&!third&&pieces.includes('Ruby')){c.health=cClamp(c.health+8);detail='Ruby invoked its protection against the undead.'}
 else if(kind==='emerald'&&!third&&pieces.includes('Emerald')){c.morale=cClamp(c.morale+8);detail='Emerald granted freedom of movement and protection from hindering magic.'}
 else if(kind==='freedom'&&!third&&pieces.length===5){c.health=cClamp(c.health+15);c.morale=cClamp(c.morale+10);detail='The completed Star Seal invoked Freedom.'}
 else return;
 if(!spendC())return;m.used[kind]=c.turn;record(detail,'sacred power');commit()
}
function relicPanel(c){
 const m=c.sacredMission,pieces=relicInventory(c),third=c.mode==='third',used=m.used||{};
 const choices=third?[['sustenance','Draw nourishing liquid',pieces.length>=1],['purify','Cleanse poison and disease',pieces.length>=2],['enchantment','Break enchantment',pieces.length>=3],['geas','Willing Geas for this commission',pieces.length>=4&&!m.geas&&!!currentContract()],['binding','Bind this land into divinely Axran',pieces.length===5&&standing(c.location)>=70&&!m.boundRealms?.includes(c.location)&&world().actors[c.location]?.active]]:[['amethyst','Invoke Amethyst',pieces.includes('Amethyst')],['ruby','Invoke Ruby',pieces.includes('Ruby')],['enchantment','Invoke Jade',pieces.includes('Jade')],['emerald','Invoke Emerald',pieces.includes('Emerald')],['freedom','Invoke Freedom',pieces.length===5]];
 return '<h3>'+ (third?'The five sacred chalices':'The Star Seal')+'</h3><p>'+pieces.length+' / 5 recovered</p>'+(!third?'<p class="note">The Star Seal grants +4 sacred or profane on saves versus teleportation and conjuration effects; Dimensional Anchor once daily. The complete set raises powers to CL 20, grants Freedom once daily and a teamwork feat (Lastwall Phalanx).</p>':'')+relicList(c).map(([n,d])=>'<div class="row"><span><b>'+esc(n)+'</b><br>'+esc(d)+'</span><span>'+ (pieces.includes(n)?'Recovered':'Missing')+'</span></div>').join('')+'<p class="note">Seasonal actions interpret the campaign’s exact relic powers at strategy-game scale; not every tabletop combat spell has a separate action.</p>'+choices.filter(x=>x[2]).map(x=>button(x[1],'relic:'+x[0],!c.actions||used[x[0]]===c.turn)).join('')
}
const partyFields=['location','actions','supplies','morale','health','partyOver'];
function ensureParties(c){
 const id=c.mode==='third'?'second':'first';
 if(c.mode==='duvalie')return;
 if(!c.parties||!c.parties[id]||Object.keys(c.parties).length!==1){
  const old=c.parties?.[id];
  c.activeParty=id;
  c.parties={[id]:old||{id,label:id==='first'?'Constellation Cavalry':'Third Party',location:c.location,actions:c.actions,supplies:c.supplies,morale:c.morale,health:c.health,partyOver:false}};
 }
 c.activeParty=id;
 for(const p of c.contracts)p.party=p.party||id;
}
function capture(c){if(!c.parties)return;const p=c.parties[c.activeParty];for(const k of partyFields)p[k]=c[k];}
function loadParty(c,id){const p=c.parties[id];if(!p)return;c.activeParty=id;for(const k of partyFields)c[k]=p[k];}
function switchParty(id){const c=state();ensureParties(c);if(!c.parties?.[id])return;capture(c);loadParty(c,id);commit()}
function named(id){return STATIONS[id]?.label||BY_ID[id]?.name||'The road'}
function state(){return S?.company}
function logC(text){const c=state();c.history.unshift({turn:c.turn,text});if(c.history.length>200)c.history.length=200;}
function cClamp(n){return Math.max(0,Math.min(100,Math.round(n)))}
function location(id){return STATIONS[id]||MAP[id]?.[0]}
function world(){return W.reconcile(S.world,COUNTRIES,providers)}
function standing(id){const c=state();return c.contacts[id]??50}
function contact(id,d){const c=state();c.contacts[id]=cClamp(standing(id)+d);}
function commit(){const c=state();ensureParties(c);capture(c);save();render()}
function record(text,kind='choice'){state().memories.push({turn:state().turn,kind,text});logC(text)}
function spendC(){const c=state();if(!c||c.actions<=0||c.over||c.partyOver||c.storyPhase<4)return false;c.actions--;return true;}
function applyCompanion(c,p){
 if(CC?.consume(c,p)){record(CC.describe(p)+' Support for '+p.act+' in '+named(c.location)+'.','companion support');return p.effects;}
 return {};
}
function currentContract(){const c=state();return c.contracts.find(x=>!x.done&&!x.failed&&(!c.parties||(x.party||'first')===c.activeParty))}
function createCompany(mode){
 const early=mode==='duvalie'||mode==='origin'||mode==='third'||mode==='cavalry',story=mode==='duvalie'||mode==='cavalry',hasFortress=mode==='company'||mode==='origin';
 const loc=story?BASTION:mode==='origin'?(OPRANA||BASTION):mode==='third'?(SABRAL||BASTION):(CRIMSON||BASTION);
 S.company={version:3,mode,chapter:mode==='cavalry'?'duvalie':null,storyPhase:early?0:4,metParty:mode==='company'||mode==='third',location:loc,base:hasFortress?CRIMSON:null,fortress:hasFortress?{level:1,stock:8}:null,turn:1,actions:3,gold:story?12:48,supplies:story?2:12,morale:story?45:70,renown:0,health:story?55:100,contacts:{},contracts:[],history:[],memories:[],completedBeats:[],over:false,selected:null,heralds:mode==='company'};
 ensureParties(S.company);S.world=W.create(COUNTRIES,'company',(S.rng||rngState||1)>>>0,providers);
 if(story)logC('A wounded knight wakes alone, with a dented helmet and no clear memory of the end of the battle.');
 else if(mode==='origin')logC('The companions meet in Oprana, homeland of Madicri Understrong.');
 else if(mode==='third')logC('The freelance historical, theological and arcane investigators gather in Sabral.');
 else logC('The Constellation Cavalry assembles at its fortress in the Crimson Peaks beneath the seven-star griffin standard.');
 return S.company;
}
globalThis.startAxranCompany=createCompany;
const phases=[
 {title:'A knight alone',text:'You wake among the trees. Your armour is battered, your helmet dented, and the last moments of the skirmish are lost to you. The road is somewhere beyond the forest. For the first time in a long while, nobody is here to give you orders.',choices:[['Check the injuries and look for the road.',{health:10,morale:3}],['Push through the undergrowth before anyone returns.',{health:-8,morale:5}],['Search for a safe place to collect yourself.',{health:15,supplies:-1}]]},
 {title:'A decision on the road',text:'A life of duty lies behind you. You can return to the life expected of you or leave the way open for another life to begin. The name you choose is Duvalie. Farther down the road, the smell of a warm meal carries from a settlement.',choices:[['Approach as a harmless wandering knight.',{morale:12}],['Keep the old life close, but travel under the new name.',{morale:2,renown:1}],['Help a traveller in trouble before looking for shelter.',{health:-5,renown:3}]]},
 {title:'A roof for the night',text:'The road has taken its toll. There is a chance to eat, rest and obtain a horse before venturing farther. How much of your little reserve will you spend on recovery?',choices:[['Find a warm meal and a bed (4 gold).',{gold:-4,health:18,morale:7,supplies:2}],['Earn lodging by helping the household.',{health:8,morale:5,supplies:1,renown:2}],['Sleep cheaply and keep the coin for the road.',{health:5,morale:-3,supplies:1}]]},
 {title:'The pilgrim’s escort',text:'House Brakka needs help with Ethem’s escort. The assignment will take Duvalie to Oprana. It offers a chance to travel, earn her own livelihood, and put her oaths into practice before she meets the fellowship.',choices:[['Take the escort and offer your protection.',{morale:9,renown:2,escort:true}],['Accept the journey, but ask for supplies first.',{supplies:4,renown:1,escort:true}],['Volunteer for a place on the road without asking for anything.',{morale:12,escort:true}]]}
];
const origins=[
 {title:'Meeting in Oprana',text:'Duvalie’s escort has brought her to Oprana, homeland of Madicri Understrong. Here she meets Sir Norhm el Mann, Ryll, Skiqsmeeks Thinksertinkser and Madicri. House Understrong is one of the Ten Houses. The fellowship that will become the Constellation Cavalry is assembled for the first time.',choices:[['Travel as a fellowship bound by shared purpose.',{morale:10,meetParty:true}],['Agree on duties and responsibility before leaving.',{renown:2,morale:3,meetParty:true}],['Buy provisions for the road (6 gold).',{gold:-6,supplies:6,meetParty:true}]]},
 {title:'The road to Sabral',text:'The fellowship sets out for the chapel in Sabral, the former capital. The journey will bring the companions to the place where they take on a more significant obligation.',choices:[['Share the journey’s costs equally.',{supplies:-3,move:SABRAL,morale:5}],['Pay for supplies along the route (8 gold).',{gold:-8,move:SABRAL,supplies:2}],['Offer aid to travellers along the road.',{supplies:-4,move:SABRAL,renown:3}]]},
 {title:'Heralds of Sabran',text:'At the chapel in Sabral, the Constellation Cavalry become Heralds of Sabran. The title places their journeys in the service of something older than their own fortunes.',choices:[['Accept the charge together.',{heralds:true,morale:10,renown:4}],['Emphasise the duty and oaths of the fellowship.',{heralds:true,morale:5,renown:5}],['Accept the charge and request the chapel’s blessing.',{heralds:true,morale:9,renown:3}]]},
 {title:'The sacred commission',text:'The Heralds are entrusted with recovering sacred objects associated with Sabran. Their inquiries can lead across the Fractured Empire. They must decide how to begin the search.',choices:[['Consult witnesses before travelling.',{mission:true,renown:2}],['Make ready for a long journey.',{mission:true,supplies:5}],['Approach the commission as a duty to be fulfilled.',{mission:true,morale:6}]]}
];
const thirdPhases=[
 {title:'The Third Party',text:'A freelance historical, theological and arcane investigative group assembles in Sabral. Unlike the Cavalry, their work is inquiry: documents, magical traces, testimony and sacred history.',choices:[['Establish the terms of your investigation.',{morale:6,renown:2}],['Secure research provisions first (6 gold).',{gold:-6,supplies:6}],['Meet with the chapel’s representatives.',{renown:3}]]},
 {title:'At the chapel in Sabral',text:'The investigators become Heralds of Sabran, as the Cavalry did. Their knowledge and unusual talents will be tested by a mission for sacred relics.',choices:[['Accept the charge as Heralds.',{heralds:true,renown:4}],['Ask for the available historical records.',{heralds:true,morale:5,renown:3}],['Prepare your own independent inquiries.',{heralds:true,morale:8}]]},
 {title:'A sacred object’s trail',text:'The group is entrusted with a search for sacred objects associated with Sabran. They will need to decide when to trust testimony and when to follow arcane evidence.',choices:[['Begin with written evidence.',{renown:2}],['Prepare a wider field investigation.',{supplies:3}],['Consult local scholars.',{morale:5}]]},
 {title:'The inquiry begins',text:'The investigators are free to travel between courts, find sources and work on commissions. What they uncover will be determined by the roads they take and the witnesses they trust.',choices:[['Begin the mission.',{mission:true,morale:5}],['Prepare more provisions for the inquiry.',{mission:true,supplies:4}],['Put the duty before payment.',{mission:true,renown:3}]]}
];
function storyPhases(c){return c.mode==='origin'||c.mode==='cavalry'&&c.chapter==='formation'?origins:c.mode==='third'?thirdPhases:phases}
const consequenceKeys={gold:'gold',supplies:'provisions',health:'health',morale:'morale',renown:'renown'};
function snapshotConsequences(c){return Object.fromEntries(Object.keys(consequenceKeys).map(k=>[k,c[k]]));}
function choiceAffordable(c,fx){return c.gold>=Math.max(0,-(fx.gold||0))&&c.supplies>=Math.max(0,-(fx.supplies||0));}
function rescueChance(c,arc,fx){const helper=CC?.plan(c,'rescue')||{};return Math.max(.2,Math.min(.95,(.53+c.health/500+c.morale/600+(arc.intel||0)*.04-(fx.risk||0))/W.difficulty(world(),'peril')+(helper.effects?.chance||0)));}
function effectPreview(c,fx,arc=null){
 const pieces=Object.entries(consequenceKeys).filter(([k])=>fx[k]).map(([k,label])=>{const n=['health','morale'].includes(k)?cClamp(c[k]+fx[k])-c[k]:fx[k];return (n>0?'+':'')+n+' '+label});
 if(fx.move)pieces.push('travel to '+named(fx.move));if(fx.meetParty)pieces.push('meet the fellowship');if(fx.heralds)pieces.push('become Heralds');if(fx.mission)pieces.push('accept sacred commission');if(fx.escort)pieces.push('undertake Ethem’s escort: additional +10 gold and +6 provisions');
 if(fx.intel)pieces.push('+'+fx.intel+' rescue intelligence');if(fx.battle)pieces.push(arcWar(c,arc)?.status==='active'?'war aid: '+fx.battle+' strength, both sides suffer losses':'local frontier relief; no interstate troop losses without an actual campaign');
 if(fx.rescue){pieces.push(Math.round(rescueChance(c,arc,fx)*100)+'% rescue chance; failure delays retry and costs health and morale');const help=CC?.plan(c,'rescue');if(help?.companion)pieces.push(CC.describe(help));}
 if(fx.settle)pieces.push('secure family settlement; enter Griematian nobility');if(fx.alternate)pieces.push('keep claim unresolved; diverge from history');
 if(arc)pieces.push('1 seasonal action');return pieces.join(' · ')||'Advance the story';
}
function choiceButton(c,x,act,arc=null){
 const disabled=!choiceAffordable(c,x[1])||(arc&&(!c.actions||c.over));
 return '<button class="cc-story-choice" data-company-act="'+act+'" '+(disabled?'disabled':'')+'>'+esc(x[0])+'<small>'+esc(effectPreview(c,x[1],arc))+(disabled?' · Unavailable':'')+'</small></button>';
}
function finishConsequence(c,before,title,choice,extra=''){
 const delta=Object.entries(consequenceKeys).map(([k,label])=>{const n=c[k]-before[k];return n?((n>0?'+':'')+n+' '+label):null}).filter(Boolean);
 if(extra)delta.push(extra);
 c.lastDecision={turn:c.turn,title,choice,changes:delta};c.decisionHistory=c.decisionHistory||[];c.decisionHistory.push(c.lastDecision);
 record(title+' — '+choice+'. '+(delta.length?delta.join(' · '):'No immediate change to resources or standing.'),'choice consequences');
}
function consequenceHtml(c){const d=c.lastDecision;return d?'<aside class="cc-consequence"><b>Last decision · '+esc(d.title)+'</b><p>'+esc(d.choice)+'</p><small>'+esc(d.changes.join(' · ')||'No immediate change to resources or standing.')+'</small></aside>':'';}

function storyChoose(i,chapterToken=null,phaseToken=null){
 const c=state(),chapter=c.chapter||c.mode;
 if(chapterToken!==null&&(chapterToken!==chapter||Number(phaseToken)!==c.storyPhase))return;
 c.completedBeats=c.completedBeats||[];const beatKey=chapter+':'+c.storyPhase;if(c.completedBeats.includes(beatKey))return;
 const p=storyPhases(c)[c.storyPhase],pick=p?.choices[i];if(!pick||!choiceAffordable(c,pick[1]))return;const before=snapshotConsequences(c);
 c.completedBeats.push(beatKey);
 const fx=pick[1];for(const k of ['gold','supplies','health','morale','renown'])if(fx[k])c[k]=Math.max(0,(['health','morale'].includes(k)?cClamp(c[k]+fx[k]):c[k]+fx[k]));
 if(fx.meetParty)c.metParty=true;if(fx.move)c.location=fx.move;if(fx.heralds)c.heralds=true;if(fx.mission&&!c.sacredMission)c.sacredMission={title:c.mode==='third'?'Recover the sacred chalices of Sabran':'Recover the sacred gems and rings of Sabran',progress:0,leads:[],recovered:false,complete:false};
 c.storyPhase++;
 if(c.storyPhase===4){
  c.actions=3;if(c.mode==='duvalie'||c.mode==='cavalry'&&c.chapter==='duvalie'){
   if(c.mode==='cavalry')c.chapter='pilgrimage';
   if(OPRANA)c.contracts.push({id:'pilgrim',name:'Ethem’s escort to Oprana',location:OPRANA,deadline:c.turn+7,reward:30,difficulty:2,patron:'House Brakka',done:false,failed:false});
   c.supplies+=6;c.gold+=10;record('Duvalie undertakes Ethem’s escort to Oprana. The fellowship awaits there.','opening');
  }else {if(c.mode==='cavalry'){c.chapter='heralds';c.successionArc={phase:0,available:c.turn,history:[],failedRescues:0};c.fortressEligible=false;}record('The Heralds begin their sacred commission. Their travels and discoveries now form their own chronicle.','opening');}
 }
 finishConsequence(c,before,p.title,pick[0],fx.escort?'Escort arranged; includes 10 gold and 6 provisions from House Brakka':fx.meetParty?'Fellowship met':fx.move?'Arrived in '+named(c.location):fx.heralds?'Herald status acquired':fx.mission?'Sacred commission accepted':'');
 commit();
}
// Duvalie's documented campaign arc. Named characters and chronology come from
// Chris; decisions, costs, and alternate outcomes are game adaptations.
const ARC_SCENES=['duvalie-pursuit','duvalie-pursuit','duvalie-marcille','duvalie-family','duvalie-war','duvalie-war','duvalie-rescue','duvalie-rescue','duvalie-settlement'];
const SUCCESSION_ARC=[
 {title:'The pursuers of the Luminous Court',text:'On the Heralds’ travels, Griematian drow assassins of the Order of the Luminous Court pursue Duvalie. The order protects the royal family. Her pursuers seem certain she has stolen something of great dynastic value.',choices:[['Face the pursuers and protect the fellowship',{health:-8,morale:4,renown:3}],['Avoid the ambush and search for clues',{supplies:-2,health:-3,renown:1}],['Draw the pursuers away from the others',{health:-6,morale:6}]]},
 {title:'A hunt carried in the blood',text:'Duvalie learns why the Order is following her. Her twin sister Herja has fallen in love with a Griematian drow and is pregnant. The Luminous Court believes the family jewels have been stolen. Blood magic has confused the twins, leading the Order to Duvalie.',choices:[['Confront the hunter and end the pursuit',{health:-10,renown:5}],['Use the fellowship to defeat the hunter together',{supplies:-2,health:-4,renown:3}],['Set a trap for the hunter before confronting him',{supplies:-1,health:-6,renown:4}]]},
 {title:'Marcille',text:'The hunter has been killed, but the danger has not ended. Duvalie adopts the name Marcille and passes as an elf, masking her origins and her identity from the Griematian pursuers.',choices:[['Keep the new identity closely guarded',{morale:-2,renown:1}],['Confide in the fellowship and ask them to protect the secret',{morale:7}],['Prepare a new travelling identity with the help of the fellowship',{gold:-5,morale:4}]]},
 {title:'The family and the line of succession',text:'The fellowship learns that Herja and the drow royal heir genuinely love each other. They have two children. Their father was near the line of succession, and his family with a princess of the Bastion has become a political crisis for Griemat.',choices:[['Protect the family’s privacy and rights',{morale:8,renown:2}],['Obtain accounts of the claims and the family’s circumstances',{supplies:-1,renown:3}],['Seek counsel from the Heralds',{gold:-4,morale:5}]]},
 {title:'The demand',text:'Griemat demands that the heir, Herja and the two children be surrendered. The Kulvarian Bastion refuses. The dispute threatens to bring both realms to war. The travelling fellowship formally rallies under the banner of the Constellation Cavalry.',choices:[['Swear to fight at the Bastion’s side',{renown:5,morale:9}],['Organise the fellowship and gather supplies for the Bastion',{supplies:4,renown:2}],['Prepare to protect the family before offering aid',{health:4,renown:2}]]},
 {title:'The war of the disputed family',text:'The Constellation Cavalry throws its strength into the conflict. The Bastion’s successes are dearly bought: Griematian forces have inflicted heavy damage. The company’s choice of duties can help the realm but cannot erase every loss.',choices:[['Fight alongside the Bastion’s forces',{health:-13,supplies:-2,renown:9,morale:3,battle:3}],['Protect civilians and secure routes',{health:-5,supplies:-2,renown:5,morale:6,battle:1}],['Recover the wounded and resupply the field companies',{supplies:-4,renown:4,morale:8,battle:2}]]},
 {title:'The missing family',text:'The company discovers that Griemat has secretly kidnapped Herja’s husband and the two children. Their captivity is a bargaining chip, and recovering them could change the terms of the war.',choices:[['Gather reliable information before the rescue',{gold:-5,supplies:-1,morale:3,intel:2}],['Rally the fellowship for a swift rescue',{supplies:-2,renown:2,intel:1}],['Prepare healing and supplies for the captives',{supplies:-2,health:5,intel:1}]]},
 {title:'Bring them home',text:'The Cavalry must rescue the husband and two children. Their lives, the strength of the company, and the leverage held by Griemat are at stake.',choices:[['Undertake the rescue with the full fellowship',{supplies:-3,rescue:true,risk:0}],['Prioritise stealth and speed',{supplies:-2,rescue:true,risk:.05}],['Secure a safer return route before attempting the rescue',{gold:-5,supplies:-2,rescue:true,risk:-.07}]]},
 {title:'A peace too strange to imagine',text:'With the family rescued, Griemat has lost the bargaining chip. The protagonists have reached the point of negotiations. Griemat must save face and demands that the drow heir and all who could assert claims through him — Herja, the children and Duvalie — enter a Griematian vassal house. Duvalie, who fought Griemat and hates its persecution, would thereby become a noble of Griemat.',choices:[['Accept the house arrangement to secure the family and peace',{renown:12,morale:-6,settle:true}],['Accept the settlement but insist on the family’s protection',{renown:8,morale:6,settle:true}],['Refuse this condition and take an alternate path',{renown:3,morale:-8,settle:false,alternate:true}]]}
];
function arcState(c){if(c.mode!=='cavalry'||!c.heralds||c.storyPhase<4)return null;if(!c.successionArc)c.successionArc={phase:0,available:c.turn,history:[],failedRescues:0};return c.successionArc}
function canonicalWar(c,arc){
 const w=world(),g=w.actors[GRIEMAT],k=w.actors[BASTION];if(!g?.active||!k?.active){arc.divergence='One of the realms has already fallen to another crown.';return}
 const existing=W.warFor(w,GRIEMAT);if(existing&&[existing.attacker,existing.defender].includes(BASTION)){arc.warId=existing.id;existing.campaignStory='luminous-court';return}
 const edge=W.relation(w,GRIEMAT,BASTION,BY_ID);edge.ally=false;edge.rival=true;edge.knowledge=true;edge.grievance=Math.max(edge.grievance||0,50);edge.rel=Math.min(edge.rel,25);
 W.political(w);w.claims[GRIEMAT+'>'+BASTION]={basis:'Disputed royal succession and demands over Herja’s family',turn:c.turn};
 const res=W.beginWar(w,GRIEMAT,BASTION,BY_ID,providers,'succession',c.turn);if(res.ok){arc.warId=res.war.id;res.war.campaignStory='luminous-court';record('Griemat and the Kulvarian Bastion entered open war over the disputed royal family.','succession war')}
 else{arc.divergence='The march to war has been stayed: '+res.why+' The Cavalry may still defend the family through its own encounters.';record(arc.divergence,'alternate history')}
}
function arcWar(c,arc){return (world().wars||[]).find(x=>x.id===arc.warId)}
function currentArcBeat(c,arc){
 const original=SUCCESSION_ARC[arc.phase];if(!original||arc.phase!==5||arcWar(c,arc)?.status==='active')return original;
 return {...original,title:'The threatened family and the frontier',text:'The succession dispute is still unresolved, but the two realms are not presently engaged in the Cavalry’s interstate war. The fellowship can protect vulnerable people and assist Bastion companies without claiming an open campaign.',choices:[
  ['Protect Bastion field companies on the unsettled frontier',original.choices[0][1]],
  ['Protect civilians and secure refuge routes',original.choices[1][1]],
  ['Recover the wounded and resupply local companies',original.choices[2][1]]
 ]};
}
function arcChoose(i,token){
 const c=state(),arc=arcState(c);if(!arc||arc.complete||arc.phase!==token||c.turn<arc.available||!c.actions||c.over)return;
 const phase=arc.phase,beat=currentArcBeat(c,arc),pick=beat?.choices[i];if(!pick)return;const fx=pick[1],before=snapshotConsequences(c);
 if((fx.gold||0)<0&&c.gold<-(fx.gold||0)||(fx.supplies||0)<0&&c.supplies<-(fx.supplies||0)||!spendC())return;
 for(const k of ['gold','supplies','health','morale','renown'])if(fx[k])c[k]=['health','morale'].includes(k)?cClamp(c[k]+fx[k]):Math.max(0,c[k]+fx[k]);
 if(phase===1){arc.hunterDefeated=true;record('The Luminous Court’s hunter was killed; the blood magic pursuit revealed the mistaken twin identity.','succession arc')}
 if(phase===2){arc.alias='Marcille';record('Duvalie took the identity of Marcille, passing as an elf.','succession arc')}
 if(phase===3){arc.family={twin:'Herja',husband:'Griematian royal heir',children:2,captive:false,claimStatus:'disputed'};record('The two children of Herja and the Griematian heir became a point of dynastic dispute.','succession arc')}
 if(phase===4){arc.formed=true;c.fortressEligible=true;canonicalWar(c,arc)}
 if(fx.battle){const w=world(),war=arcWar(c,arc),k=w.actors[BASTION],g=w.actors[GRIEMAT];if(k?.active&&g?.active&&war?.status==='active'){const losses=Math.min(k.knights,2+fx.battle),enemy=Math.min(g.knights,2+fx.battle*2);k.knights-=losses;g.knights-=enemy;k.prestige+=fx.battle;g.unrest=cClamp(g.unrest+fx.battle);if(war?.status==='active')war.score=Math.max(-3,Math.min(3,war.score+(war.attacker===BASTION?1:-1)));W.record(w,c.turn,BASTION,'Cavalry war aid',GRIEMAT,'The Constellation Cavalry aided the Bastion; both realms suffered losses.',true)}else{record('The Cavalry rendered local frontier relief. There is no active succession campaign, so neither sovereign army suffered losses from this intervention.','alternate history')}}
 if(phase===6){arc.family.captive=true;arc.intel=fx.intel||1;record('The company discovered the secret abduction of the Griematian heir and his children.','succession arc')}
 if(fx.rescue){const chance=rescueChance(c,arc,fx),helper=CC?.plan(c,'rescue')||{},support=applyCompanion(c,helper);if(W.rng(world())()>=chance){arc.failedRescues++;c.health=cClamp(c.health-Math.max(0,7-(support.healthSave||0)));c.morale=cClamp(c.morale-Math.max(0,5-(support.moraleSave||0)));arc.available=c.turn+1;record('The rescue attempt failed. The captives remain held; the fellowship must regroup.','succession arc');finishConsequence(c,before,beat.title,pick[0],'Rescue failed; retry next season');commit();return}arc.family.captive=false;arc.family.rescued=true;record('The husband and both children were rescued. Griemat lost its secret bargaining chip.','succession arc')}
 if(phase===8){const w=world(),war=arcWar(c,arc);if(fx.settle){if(war?.status==='active')W.settleWar(w,war,null,BY_ID,c.turn,'negotiated family settlement');else if(war?.status==='settled')record('The wider war had already ended; the later family settlement confirms the separate dynastic terms.','alternate history');arc.family.claimStatus='settled by vassal arrangement';arc.noble=true;w.storyHouses=w.storyHouses||{};w.storyHouses.luminousCourtFamily={status:'vassal house',overlord:GRIEMAT,nobleMembers:['Griematian royal heir','Herja','Two children','Duvalie (Marcille)'],established:c.turn};if(GRIEMAT)contact(GRIEMAT,10);record('The terms established a vassal house of Griemat. Duvalie, now Marcille, became a Griematian noble despite her wartime service against it.','succession settlement')}else{arc.family.claimStatus='unresolved';arc.divergence='The fellowship refused the demanded settlement; the family’s claims remain unresolved.';record(arc.divergence,'alternate history')}arc.complete=true}
 arc.history.push({turn:c.turn,title:beat.title,choice:pick[0]});finishConsequence(c,before,beat.title,pick[0],fx.rescue?'Family rescued':fx.settle?'Griematian vassal house established':fx.alternate?'Proposed settlement refused':fx.intel?'Rescue intelligence +'+fx.intel:fx.battle?(arcWar(c,arc)?.status==='active'?'War intervention recorded':'Local frontier relief recorded'):phase===2?'New identity: Marcille':phase===4?'Constellation Cavalry formed; war begins': '');arc.phase++;arc.available=c.turn+(phase===2||phase===4||phase===7?1:0);commit()
}
function successionArcHtml(c){
 const arc=arcState(c);if(!arc)return '';const beat=currentArcBeat(c,arc),war=arcWar(c,arc);
 if(arc.complete)return '<section class="card">'+sceneImage(arc.noble?'duvalie-settlement':'duvalie-rescue',arc.noble?'The negotiated vassal house':'The rescued family')+'<h2>Duvalie’s disputed inheritance</h2><p>'+esc(arc.noble?'Marcille is a noble of a Griematian vassal house. The family is rescued.':'The family is rescued, but the proposed peace was refused.')+'</p>'+arc.history.slice(-4).map(x=>'<p class="note">'+esc(x.title+' — '+x.choice)+'</p>').join('')+'</section>';
 return '<section class="card">'+sceneImage(ARC_SCENES[arc.phase],beat.title)+'<h2>Duvalie’s disputed inheritance</h2><p class="note">Chapter '+(arc.phase+1)+' / '+SUCCESSION_ARC.length+' · The family’s fate lies with the fellowship.</p><h3>'+esc(beat.title)+'</h3><p>'+esc(beat.text)+'</p>'+(war?'<p>World conflict: '+esc(war.status)+' · score '+war.score+'</p>':'')+(arc.divergence?'<p class="note">'+esc(arc.divergence)+'</p>':'')+(c.turn<arc.available?'<p>Continue the Heralds’ ordinary journeys or end the season before the next development.</p>':beat.choices.map((x,i)=>choiceButton(c,x,'arc:'+arc.phase+':'+i,arc)).join(''))+'</section>'
}
function investigate(){
 const c=state(),m=c.sacredMission;if(!m||m.complete||m.recovered||m.progress>=4||m.leads.includes(c.location)||!BY_ID[c.location]||!spendC())return;
 const region=BY_ID[c.location],court=world().actors[c.location],r=W.rng(world());
 let method=c.mode==='third'?'consulted historians and learned traditions':'consulted local witnesses and offered the Heralds’ credentials';
 if(court?.profile.outlook.includes('arcane'))method=c.mode==='third'?'compared arcane testimony and historic records':'sought the counsel of local practitioners';
 if(court?.profile.outlook.includes('devout'))method='consulted the religious authorities and sacred histories';
 if(court?.profile.ambition.includes('mercantile'))method='investigated reports from merchants and travellers';
 m.leads.push(c.location);m.progress++;
 const helper=CC?.plan(c,'investigate')||{},support=applyCompanion(c,helper);
 if(support.standing)contact(c.location,support.standing);if(support.renown)c.renown+=support.renown;
 record('In '+named(c.location)+', the Heralds '+method+'. Their inquiry advanced.','relic inquiry');
 if(m.progress>=4)record('The collected clues give the Heralds a trail worth following.','relic inquiry');
 commit();
}
function recoverRelics(){
 const c=state(),m=c.sacredMission;if(!m||m.complete||m.recovered||m.progress<4||!BY_ID[c.location]||c.supplies<2||!spendC())return;
 c.supplies-=2;const pieces=relicInventory(c),helper=CC?.plan(c,'recover')||{},support=applyCompanion(c,helper),clue=CC?.clueBonus(c,true)||0;
 if(clue)record('A prepared companion clue added five percentage points to the recovery attempt.','companion support');
 const chance=Math.max(.25,Math.min(.98,(.55+c.morale/500+c.health/500)/W.difficulty(world(),'peril')+(support.chance||0)+clue));
 if(W.rng(world())()<chance){const next=relicList(c).find(x=>!pieces.includes(x[0]));if(next){pieces.push(next[0]);c.renown+=2;record('Recovered '+next[0]+' during an expedition at '+named(c.location)+'.','relic recovery');}m.recovered=pieces.length===5;if(m.recovered){m.recoveredAt=c.location;record('The sacred set is complete. Return to the chapel in Sabral.','relic recovery');}}
 else{c.health=cClamp(c.health-Math.max(0,8-(support.healthSave||0)));c.morale=cClamp(c.morale-Math.max(0,5-(support.moraleSave||0)));record('The recovery attempt failed; the Heralds must regroup and try again.','relic recovery');}
 commit();
}
function presentRelics(){
 const c=state(),m=c.sacredMission;if(!m||!m.recovered||m.complete||c.location!==SABRAL||!spendC())return;
 m.complete=true;if(c.mode==='cavalry'&&c.base)c.chapter='established';c.renown+=15;c.gold+=20;c.morale=cClamp(c.morale+15);contact(SABRAL,10);record('Presented the recovered '+(c.mode==='third'?'chalices':'gems and rings')+' at the chapel in Sabral. The Heralds’ commission is complete.','relic recovery');commit();
}
function travel(dest){
 const c=state();if(!BY_ID[dest]||dest===c.location)return;
 const from=location(c.location),to=location(dest);if(!from||!to)return;
 const base=Math.max(1,Math.ceil(Math.hypot(from.x-to.x,from.y-to.y)/2100)),domain=W.territoryRule(BY_ID[dest]),danger=domain?.danger||0;
 const forecast=CC?.travelForecast(c,base,danger)||{p:{},provisions:base,morale:base+(danger>=3?danger:0),health:danger>=3?danger*2:0};
 if(c.supplies<forecast.provisions||!spendC())return;
 applyCompanion(c,forecast.p);
 c.supplies-=forecast.provisions;c.location=dest;c.morale=cClamp(c.morale-forecast.morale);c.health=cClamp(c.health-forecast.health);if(domain&&domain.danger>=3){record('The company encountered hazards in '+named(dest)+': '+domain.note,'travel hazard')}record('The company travelled to '+named(dest)+' and used '+forecast.provisions+' supplies.','travel');
 
 commit();
}
function starTravel(dest){
 const c=state();if(!STATIONS[dest]||dest===c.location||!c.base||c.storyPhase<4||!c.base)return;
 if(c.location!==c.base)return;
 if(!spendC())return;
 c.location=dest;record('The company followed the Star Road from its fortress to '+named(dest)+'. No provisions were spent.','star road');commit();
}
function establishFortress(){
 const c=state();if(c.mode!=='cavalry'||!c.fortressEligible||c.base||c.location!==CRIMSON||!c.heralds||!spendC())return;
 c.base=CRIMSON;c.fortress={level:1,stock:8};if(c.sacredMission?.complete)c.chapter='established';record('The Cavalry has established its headquarters in the Crimson Peaks. The Star Road is available from the fortress.','fortress');commit();
}
function fortressAction(kind){
 const c=state();if(c.location!==c.base||!c.fortress)return;
 if(kind==='restock'){if(c.fortress.stock<1||!spendC())return;const n=Math.min(5,c.fortress.stock);c.fortress.stock-=n;c.supplies+=n;record('The company drew '+n+' provisions from the fortress stores.','fortress');}
 else if(kind==='upgrade'){if(c.gold<18||!spendC())return;c.gold-=18;c.fortress.level++;c.fortress.stock+=5;record('Improved the fortress storerooms and household quarters.','fortress');}
 commit();
}
function chooseContract(){
 const c=state();if(currentContract()||!spendC())return;
 if(c.mode==='cavalry'&&c.chapter==='pilgrimage'){
   const escort=c.contracts.find(p=>p.id==='pilgrim'&&p.failed&&!p.done);
   if(escort){escort.failed=false;escort.retries=(escort.retries||0)+1;escort.deadline=c.turn+5;escort.reward=Math.max(18,30-5*escort.retries);
    record('House Brakka reluctantly renews Ethem’s escort to Oprana. Earlier failure still stands in the chronicle and the reward is reduced to '+escort.reward+' gold; renewed deadline season '+escort.deadline+'.','contract renegotiation');commit();return;}
 }
 const a=world().actors[c.location],profile=a?.profile||{ambition:[],temper:[],outlook:[]},rng=W.rng(world()),from=location(c.location);
 // These are the same generated contract actions, with demands appropriate
 // to each party and patron rather than interchangeable escort labels.
 const offers=c.mode==='third'?
   profile.outlook.includes('arcane')?[['Examine a disputed magical record',2,'research'],['Compare an enchanted archive with testimony',2,'research']]:
   profile.outlook.includes('devout')?[['Verify a reported relic’s provenance',2,'research'],['Compare competing sacred chronicles',1,'research']]:
   profile.ambition.includes('mercantile')?[['Investigate a disputed trade account',1,'research'],['Trace reports about a merchant’s missing shipment',2,'tracking']]:
   profile.temper.includes('militant')?[['Trace reports of border activity',2,'tracking'],['Interview witnesses of a frontier dispute',2,'tracking']]:
   [['Compare chronicles for a local archive',1,'research'],['Trace a traveller’s conflicting account',1,'tracking'],['Investigate records for a patron',1,'research']]:
   profile.ambition.includes('mercantile')?[['Escort a merchant caravan',1,'escort'],['Safeguard a merchant’s delegation',1,'escort']]:
   profile.temper.includes('militant')?[['Protect a delegation',2,'protection'],['Escort a wary envoy',2,'protection']]:
   [['Guide travellers safely',1,'escort'],['Escort a local delegation',1,'escort'],['Protect travellers on a remote road',2,'protection']];
 const [kind,difficulty,task]=offers[Math.floor(rng()*offers.length)];
 const available=Object.keys(MAP).filter(k=>k!==c.location&&world().actors[k]?.active&&standing(k)>=40);
 const nearest=available.sort((u,v)=>Math.hypot(location(u).x-from.x,location(u).y-from.y)-Math.hypot(location(v).x-from.x,location(v).y-from.y)).slice(0,14);
 const recent=new Set(c.contracts.slice(-4).map(x=>x.location)),distinct=nearest.filter(id=>!recent.has(id));let pool=distinct.length>=4?distinct:nearest;
 // Most commissions stay nearby; occasional longer work offers more pay.
 if(pool.length>=9&&rng()<.20)pool=pool.slice(6,12);else pool=pool.slice(0,8);
 const dest=pool[Math.floor(rng()*pool.length)]||c.location,to=location(dest),route=Math.max(1,Math.ceil(Math.hypot(from.x-to.x,from.y-to.y)/2100));
 const reward=(difficulty===2?20:15)+Math.floor(rng()*9)+Math.min(5,Math.max(0,route-1)*2),deadline=c.turn+(route>=3?5:4);
 c.contracts.push({id:'p'+c.turn+'-'+c.contracts.length,name:kind,task,location:dest,origin:c.location,deadline,reward,difficulty,patron:named(c.location),party:c.activeParty||'first',done:false,failed:false});
 record('Accepted commission: '+kind+' from '+named(c.location)+' to '+named(dest)+'; '+reward+' gold, deadline season '+deadline+'.','contract');commit();
}
function finishContract(){
 const c=state(),p=currentContract();if(!p||p.location!==c.location||!spendC())return;
 const helper=CC?.plan(c,'contract',{name:p.name,difficulty:p.difficulty,task:p.task})||{},support=applyCompanion(c,helper);
 const probability=Math.max(.25,Math.min(.95,(.65+c.morale/400+c.health/500-p.difficulty*.07)/W.difficulty(world(),'peril')));
 if(W.rng(world())()<Math.min(.97,probability+(c.sacredMission?.geas===p.id? .05:0)+(support.chance||0))){
  p.done=true;if(c.sacredMission?.geas===p.id){delete c.sacredMission.geas;c.renown+=3;}c.gold+=p.reward;c.renown+=p.id==='pilgrim'?10:4;c.morale=cClamp(c.morale+5);contact(p.location,7);
  const a=world().actors[p.location];if(a?.active)a.prestige+=2;
  record('Fulfilled '+p.name+'. The company earned '+p.reward+' gold and standing in '+named(p.location)+'.','contract');
  if(c.mode==='cavalry'&&p.id==='pilgrim'&&c.chapter==='pilgrimage'){c.chapter='formation';c.storyPhase=0;record('Ethem’s escort has arrived in Oprana. The fellowship’s first meeting is now available.','opening');}

 }else{c.health=cClamp(c.health-Math.max(0,10-(support.healthSave||0)));c.morale=cClamp(c.morale-Math.max(0,6-(support.moraleSave||0)));record('The party encountered difficulty fulfilling '+p.name+' in '+named(c.location)+'. Health '+c.health+', morale '+c.morale+'; the promise remains open until season '+p.deadline+'.','contract');}
 commit();
}
function otherAction(kind){
 const c=state();if(kind==='supplies'&&c.gold<6)return;if(kind==='camp'&&c.supplies<1)return;if(kind==='aid'&&c.gold<2)return;if(!spendC())return;
 if(kind==='supplies'){c.gold-=6;c.supplies+=5;record('Bought five provisions for six gold in '+named(c.location)+'; now '+c.supplies+' in stores.','provisions')}
 if(kind==='camp'){const helper=CC?.plan(c,'camp')||{},support=applyCompanion(c,helper);c.supplies--;c.supplies+=support.provisionRefund||0;c.health=cClamp(c.health+14);c.morale=cClamp(c.morale+7+(support.moraleGain||0));CC?.rest(c);record('The company rested in '+named(c.location)+': health '+c.health+', morale '+c.morale+'.','camp')}
 if(kind==='aid'){c.gold=Math.max(0,c.gold-2);c.renown+=2;contact(c.location,3);c.morale=cClamp(c.morale+3);record('The companions lent their time to travellers and households in '+named(c.location)+'.','aid')}
 commit();
}
function advanceCompany(){
 const c=state();if(c.over||c.storyPhase<4)return;ensureParties(c);capture(c);
 W.step(world(),BY_ID,'company',c.turn,providers,{noticeLimit:0});
 const upkeepParty=(p)=>{if(p.partyOver)return;const needed=W.difficulty(world(),'pressure')<=.8?1:W.difficulty(world(),'pressure')>=1.2?3:2,shortage=Math.max(0,needed-p.supplies);p.supplies=Math.max(0,p.supplies-needed);if(shortage>0){const harm=Math.ceil(10*shortage/needed),strain=Math.ceil(7*shortage/needed);p.health=cClamp(p.health-harm);p.morale=cClamp(p.morale-strain);record((p.label||'The company')+' lacked '+shortage+' of '+needed+' seasonal provisions: −'+harm+' health, −'+strain+' morale.','hardship')}p.actions=3;if(p.health<=0||p.morale<=0){p.partyOver=true;p.actions=0;record((p.label||'The company')+' can no longer continue.','failure');}};
 if(c.parties){for(const p of Object.values(c.parties))upkeepParty(p);loadParty(c,c.activeParty);}else upkeepParty(c);
 for(const p of c.contracts)if(!p.done&&!p.failed&&c.turn>=p.deadline){p.failed=true;if(c.sacredMission?.geas===p.id){delete c.sacredMission.geas;c.morale=cClamp(c.morale-12);record('The company failed its willingly accepted sacred Geas.','sacred power')}c.renown=Math.max(0,c.renown-3);contact(p.location,-5);record('The deadline passed for '+p.name+'. The disappointed patron remembers.','failed contract')}
 if(c.fortress)c.fortress.stock+=c.fortress.level;
 CC?.endSeason(c);c.turn++;M?.companyTick(world(),c,BY_ID,{record:W.record,log:t=>record(t,'mystery consequence')});
 if(c.parties?Object.values(c.parties).every(p=>p.partyOver):c.partyOver){c.over=true;record('The company can no longer continue its expedition. You may begin a new journey from the menu.','failure')}
 commit();
}
function artSlot(p){const entry=globalThis.AXRAN_ART?.manifest?.namedCharacters?.[p.id];const path=entry?.file||p.portrait||'';const kind=entry?.kind||'illustration';return path?'<img src="'+esc(path)+'" alt="'+esc(p.name+' — '+kind)+'" title="'+esc(kind)+'" onerror="this.hidden=true">':'<div class="cc-monogram">'+esc(p.name[0])+'</div>'}
function sceneImage(key,alt){const art=globalThis.AXRAN_ART?.scene(key);const file=typeof art==='string'?art:art?.file;return file?'<img class="cc-scene" src="'+esc(file)+'" alt="'+esc(alt)+'" loading="lazy">':''}
function companionSlot(x,p,c){const id=x.art||x.name.toLowerCase().replace(/ /g,'-'),art=globalThis.AXRAN_ART?.manifest?.companions?.[id];return '<span class="cc-companion" title="'+esc(x.kind)+'">'+(art?.file?'<img src="'+esc(art.file)+'" alt="'+esc(x.name)+'" loading="lazy">':'')+'<span>'+esc(x.name)+'<small>'+esc(x.kind)+'</small>'+(CC?.short(c,p.id,x.name)||'')+'</span></span>'}

function button(label,act,disabled=false){return '<button data-company-act="'+act+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>'}
function title(c){return c.mode==='third'?'The Third Party':c.mode==='duvalie'?'Duvalie’s Road':'The Constellation Cavalry'}
function companyPoliticalMap(){
 const w=world(),geo=globalThis.AXRAN_POLITICAL_GEOMETRY||{};
 return '<div class="cc-map-layer"><svg viewBox="0 0 '+MW+' '+MH+'" xmlns="http://www.w3.org/2000/svg" aria-label="Political control in the current world">'+Object.entries(geo).map(([id,g])=>{const owner=W.ownerId(w,id),a=w.actors[id],color=geo[owner]?.color||g.color;return '<path d="'+g.d+'" fill="'+color+'" fill-rule="evenodd" opacity="'+(a?.overlord?'.45':'.7')+'" stroke="#eee0c1" stroke-width="5"><title>'+esc(BY_ID[id]?.name||id)+(owner!==id?' — governed by '+esc(named(owner)):'')+'</title></path>'}).join('')+'</svg></div>';
}
function companyHtml(){
 const c=state(),isStory=c.storyPhase<4,stage=storyPhases(c)[c.storyPhase],contract=currentContract(),opts=Object.keys(MAP).sort((a,b)=>named(a).localeCompare(named(b)));
 const story=isStory?'<section class="card cc-story">'+sceneImage(c.mode==='third'?(c.storyPhase===1?'sabral-chapel':'third-party-inquiry'):(c.mode==='origin'||c.mode==='cavalry'&&c.chapter==='formation')?(c.storyPhase===2?'sabral-chapel':'cavalry-pilgrimage'):c.storyPhase===3?'cavalry-pilgrimage':'constellation-road','Campaign illustration')+'<h2>'+esc(stage.title)+'</h2><p>'+esc(stage.text)+'</p>'+stage.choices.map((x,i)=>choiceButton(c,x,'story:'+i+':'+(c.chapter||c.mode)+':'+c.storyPhase)).join('')+'</section>':'';
 const stats='<div class="cc-stats">'+[['Turn',c.turn],['Actions',c.actions],['Gold',c.gold],['Provisions',c.supplies],['Health',c.health],['Morale',c.morale],['Renown',c.renown]].map(([k,v])=>'<div><b>'+v+'</b><small>'+k+'</small></div>').join('')+'</div>';
 const picks='<section class="card"><h2>Company actions</h2>'+'<p>Camped in '+esc(named(c.location))+' · local standing '+standing(c.location)+'.</p><div class="cc-actions">'+button('Buy provisions (6 gold)','supplies',c.gold<6||!c.actions)+button('Rest at camp (1 provision)','camp',!c.supplies||!c.actions)+button('Aid local people (2 gold)','aid',!c.actions||c.gold<2)+button(c.mode==='cavalry'&&c.chapter==='pilgrimage'&&c.contracts.some(p=>p.id==='pilgrim'&&p.failed)?'Renegotiate Ethem’s escort':'Negotiate a new commission','commission',!!contract||!c.actions)+button('Fulfil the commission','fulfil',!contract||contract.location!==c.location||!c.actions)+button('End the season','advance',c.over)+'</div>'+(CC?.panel(c)||'')+'<h3>Travel</h3><select id="cc-destination" aria-label="Select destination">'+opts.filter(x=>x!==c.location).map(id=>'<option value="'+esc(id)+'" '+((contract?.location===id)?'selected':'')+'>'+esc(named(id))+'</option>').join('')+'</select><p class="note">Longer journeys demand more provisions.</p>'+button('Travel to selected realm','travel',!c.actions||c.over)+'</section>';
 const party='<section class="card"><h2>'+ (c.parties?esc(c.parties[c.activeParty].label)+' roster':'Known travelling companions')+'</h2><p class="note">The fellowship and its faithful companions.</p><div class="cc-roster">'+roster.filter(x=>c.mode==='cavalry'&&!c.metParty?x.id==='duvalie':c.parties?x.party===c.activeParty:(c.storyPhase>=4?['duvalie','norhm','ryll','squeaks','madicri'].includes(x.id):x.id==='duvalie')).map(p=>'<article>'+artSlot(p)+'<div><b>'+esc(p.id==='duvalie'&&c.successionArc?.alias?'Marcille (Duvalie)':p.name)+'</b><br><span>'+esc(p.id==='norhm'&&(c.mode==='origin'&&c.storyPhase<4||c.mode==='cavalry'&&['duvalie','pilgrimage','formation'].includes(c.chapter)||c.mode==='duvalie')?'Knight Questor · Sehlen paladin of Apsu':p.title)+'</span><p class="note">'+esc(p.description)+'</p>'+(p.companions?.length?'<div class="cc-companions">'+p.companions.map(x=>companionSlot(x,p,c)).join('')+'</div>':'')+'</div></article>').join('')+'</div></section>';
 const atBase=!!c.base&&c.location===c.base;
 const selectors=c.parties&&Object.keys(c.parties).length>1?'<section class="cc-party-selector" aria-label="Select an expedition">'+Object.values(c.parties).map(p=>'<button data-company-act="party:'+esc(p.id)+'" class="'+(c.activeParty===p.id?'active':'secondary')+'">'+esc(p.label)+'<small>'+esc(named(p.location))+' · '+p.actions+' actions</small></button>').join('')+'</section>':'';
 const road=c.base?'<section class="card cc-road"><h2>The Star Road</h2><p>'+(atBase?'The fortress can send the company to the marked stations without using ordinary provisions.':'Star Road departures are available from the fortress in the Crimson Peaks.')+'</p><div class="cc-map"><img src="'+LAYER_TERRAIN+'" alt="Overworld map">'+companyPoliticalMap()+'<div class="cc-map-names">'+LAYER_NAMES+'</div>'+Object.values(STATIONS).map(p=>'<button title="'+esc(p.label)+'" aria-label="'+esc(p.label)+'" class="cc-star" style="left:'+(p.x/MW*100)+'%;top:'+(p.y/MH*100)+'%" data-company-act="star:'+esc(p.id)+'" '+(!atBase||p.id===c.location||!c.actions?'disabled':'')+'>★</button>').join('')+'</div><div class="cc-actions">'+Object.values(STATIONS).filter(p=>p.id!==c.base).map(p=>button(p.label,'star:'+p.id,!atBase||!c.actions)).join('')+'</div></section>':'';
 const foundation=c.mode==='cavalry'&&c.fortressEligible&&!c.base?'<section class="card"><h2>Headquarters in the Crimson Peaks</h2><p>After becoming Heralds, the fellowship can travel to the Crimson Peaks and establish its fortress. The Star Road will become available there.</p>'+button('Establish the fortress','establish',c.location!==CRIMSON||!c.actions)+'</section>':'';
 const base=c.base?'<section class="card"><h2>Fortress in the Crimson Peaks</h2><img class="cc-base-img" src="'+esc(globalThis.AXRAN_ART?.manifest?.company?.headquarters||'assets/axran-art/constellation-road.jpg')+'" alt="Company headquarters illustration"><p>Headquarters · stores '+c.fortress.stock+' · facilities '+c.fortress.level+'.</p>'+button('Draw stored provisions','restock',!atBase||!c.actions||!c.fortress.stock)+button('Improve fortress facilities (18 gold)','upgrade',!atBase||!c.actions||c.gold<18)+'</section>':'';
 const sacred=c.sacredMission?'<section class="card">'+sceneImage(c.mode==='third'?'third-party-chalices':'cavalry-gems-rings','Sacred objects of Sabran')+'<h2>'+esc(c.sacredMission.title)+'</h2><p>'+c.sacredMission.progress+' / 4 distinct inquiries · '+(c.sacredMission.complete?'Commission complete':c.sacredMission.recovered?'Relics recovered; return to Sabral':c.sacredMission.progress>=4?'Recovery expedition available':'In progress')+'</p>'+button('Investigate in this realm','investigate',c.sacredMission.complete||c.sacredMission.progress>=4||c.sacredMission.leads.includes(c.location)||!c.actions||!BY_ID[c.location])+button('Undertake recovery expedition (2 provisions)','recover',c.sacredMission.progress<4||c.sacredMission.recovered||!c.actions||c.supplies<2)+button('Present relics at the chapel in Sabral','present',!c.sacredMission.recovered||c.sacredMission.complete||c.location!==SABRAL||!c.actions)+relicPanel(c)+'<p class="note">Follow the evidence, seek trustworthy witnesses and recover each sacred piece.</p></section>':'';
 const contracts='<section class="card"><h2>Commissions & promises</h2>'+(c.contracts.length?c.contracts.slice().reverse().map(x=>'<div class="row"><span><b>'+esc(x.name)+'</b><br>'+(x.origin?esc(named(x.origin))+' → ':'')+esc(named(x.location))+' · due season '+x.deadline+' · difficulty '+x.difficulty+'</span><span>'+ (x.done?'Fulfilled':x.failed?'Failed':x.reward+' gold')+'</span></div>').join(''):'<p>No active commissions.</p>')+'</section>';
 const news='<section class="card"><h2>The world moves</h2><p>'+Object.values(world().actors).filter(a=>a.active).length+' courts take their own turns.</p>'+world().events.filter(e=>e.important).slice(-5).reverse().map(e=>'<p class="note">'+esc(e.detail)+'</p>').join('')+'</section>';
 const chron='<section class="card"><h2>Company chronicle</h2>'+button('Export current save','export')+c.history.slice(0,15).map(e=>'<p><span class="note">Season '+e.turn+'</span><br>'+esc(e.text)+'</p>').join('')+'</section>';
 return '<div class="cc-header">'+(c.mode==='third'?'<span class="cc-monogram">Ⅲ</span>':'<img src="assets/axran-art/constellation-standard.svg" alt="Seven stars and a griffin" onerror="this.hidden=true">')+'<div><small>BANNERS OF AXRAN</small><h1>'+esc(title(c))+'</h1><p>'+esc(c.mode==='cavalry'&&c.chapter==='duvalie'?'Chapter: Duvalie’s Road':c.mode==='cavalry'&&c.chapter==='formation'?'Chapter: The fellowship at Oprana':named(c.location))+'</p></div><button id="cc-menu">Game menu</button></div>'+selectors+stats+consequenceHtml(c)+(globalThis.axSaveError?'<section class="card banner">'+esc(globalThis.axSaveError)+'</section>':'')+'<div class="cc-content">'+(c.over?'<section class="card banner"><h2>The expedition has ended</h2><p>Your company is unable to continue. The chronicle remains available.</p></section>':'')+(isStory?story:(c.over||c.partyOver?'':picks))+party+(isStory?'':successionArcHtml(c)+sacred+(M?.companyPanel(world(),c,BY_ID,esc,button)||'')+contracts+foundation+base+road+news)+chron+'</div>';
}
function renderCompany(){
 const c=state();if(!c)return;world();if((c.mode==='company'||c.mode==='origin')&&!c.base)c.base=CRIMSON;if(c.base&&!c.fortress)c.fortress={level:1,stock:8};ensureParties(c);capture(c);
 let el=document.getElementById('ax-company-app');
 if(!el){el=document.createElement('div');el.id='ax-company-app';document.body.appendChild(el)}
 el.hidden=false;document.body.classList.add('company-mode');
 el.innerHTML=companyHtml();
 const support=el.querySelector('#cc-companion-support'),destination=el.querySelector('#cc-destination'),preview=el.querySelector('#cc-support-preview');
 const routeForecast=()=>{if(!CC||!destination||!preview)return;const from=location(c.location),to=location(destination.value);if(!from||!to||!BY_ID[destination.value]){preview.textContent='Select a mapped destination to forecast travel.';return}const cost=Math.max(1,Math.ceil(Math.hypot(from.x-to.x,from.y-to.y)/2100)),danger=W.territoryRule(BY_ID[destination.value])?.danger||0;preview.textContent=CC.travelForecast(c,cost,danger).description;};
 if(destination)destination.addEventListener('change',routeForecast);
 if(support)support.onchange=()=>{if(!CC.choice(c,support.value))return;const selected=destination?.value;save();render();const next=document.querySelector('#cc-destination');if(next&&selected){next.value=selected;next.dispatchEvent(new Event('change'));}};
 routeForecast();
 const menu=el.querySelector('#cc-menu');if(menu)menu.onclick=()=>globalThis.openAxranMenu10?.();
 el.querySelectorAll('[data-company-act]').forEach(b=>b.onclick=()=>{const cmd=b.dataset.companyAct;if(cmd.startsWith('party:'))switchParty(cmd.slice(6));else if(cmd.startsWith('story:')){const parts=cmd.split(':');storyChoose(Number(parts[1]),parts[2],parts[3]);}else if(cmd.startsWith('arc:')){const parts=cmd.split(':');arcChoose(Number(parts[2]),Number(parts[1]))}else if(cmd==='travel')travel(el.querySelector('#cc-destination').value);else if(cmd.startsWith('star:'))starTravel(cmd.slice(5));else if(cmd==='establish')establishFortress();else if(cmd==='restock'||cmd==='upgrade')fortressAction(cmd);else if(cmd==='investigate')investigate();else if(cmd==='recover')recoverRelics();else if(cmd==='present')presentRelics();else if(cmd.startsWith('relic:'))relicEffect(cmd.slice(6));else if(cmd.startsWith('wonder:')||cmd.startsWith('wonder-use:')){const parts=cmd.split(':'),co=state(),res=parts[0]==='wonder'?M?.companyAct(world(),co,parts[1],parts[2],BY_ID,{record:W.record}):M?.companyInvoke(world(),co,parts[1],BY_ID,{record:W.record});if(res?.ok){record(res.detail,'mystery');commit()}}else if(cmd==='commission')chooseContract();else if(cmd==='fulfil')finishContract();else if(cmd==='advance')advanceCompany();else if(cmd==='export'){const blob=new Blob([JSON.stringify(S)],{type:'application/json'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='Banners-of-Axran-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}else otherAction(cmd)});
}
const previousRender=render;
render=function(){
 if(state()){renderCompany();return}
 const el=document.getElementById('ax-company-app');if(el)el.hidden=true;
 document.body.classList.remove('company-mode');return previousRender.apply(this,arguments);
};
globalThis.axranCompanyDebug={createCompany,storyChoose,advanceCompany,travel,finishContract,chooseContract,state,starTravel,fortressAction,switchParty,investigate,recoverRelics,presentRelics,establishFortress,arcChoose,arcState,relicEffect,relicInventory,companionSupport:CC,stations:STATIONS};
if(state())render();
})();

