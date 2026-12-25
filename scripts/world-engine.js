
/* Banners of Axran: deterministic off-screen realm turns (v11).
   Canonical realm text is input. Numeric resource values and unconfirmed
   archetypes are simulation assumptions, not additions to campaign canon. */
(function(root,factory){
  const world=factory(); if(typeof module==='object'&&module.exports) module.exports=world; else root.AxranWorld=world;
})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const T=globalThis.AxranTreaties||(typeof module==='object'&&module.exports?require('./axran-treaties.js'):null);
const PM=globalThis.AxranPersonalMounts||(typeof module==='object'&&module.exports?require('./axran-personal-mounts.js'):null);
const Mount=globalThis.AxranMounts||(typeof module==='object'&&module.exports?require('./axran-mounts.js'):null);
const OP=globalThis.AxranOprana||(typeof module==='object'&&module.exports?require('./axran-oprana.js'):null);
const Special=globalThis.AxranSpecialSuccession||(typeof module==='object'&&module.exports?require('./axran-special-succession.js'):null);
const Land=globalThis.AxranLanded||(typeof module==='object'&&module.exports?require('./axran-landed.js'):null);
const G=globalThis.AxranGovernment||(typeof module==='object'&&module.exports?require('./axran-government.js'):null);
const D=typeof module==='object'&&module.exports?require('./axran-dynasty.js'):globalThis.AxranDynasty;
const IP=typeof module==='object'&&module.exports?require('./identity-polish.js'):globalThis.AxranIdentityPolish;
const SF=typeof module==='object'&&module.exports?require('./starting-families.js'):globalThis.AxranStartingFamilies;
const Soc=globalThis.AxranSocieties||(typeof module==='object'&&module.exports?require('./societies.js'):null);
const Faith=globalThis.AxranFaith||(typeof module==='object'&&module.exports?require('./faith-culture.js'):null);
const A=globalThis.AxranActivities||(typeof module==='object'&&module.exports?require('./realm-activities.js'):null);
const Trade=globalThis.AxranTrade||(typeof module==='object'&&module.exports?require('./trade-engine.js'):null);
const Road=globalThis.AxranRoadLaw||(typeof module==='object'&&module.exports?require('./road-law.js'):null);
const Budget=globalThis.AxranBudget||(typeof module==='object'&&module.exports?require('./budget-engine.js'):null);
const Equip=globalThis.AxranEquipment||(typeof module==='object'&&module.exports?require('./equipment-engine.js'):null);
const C=globalThis.AxranCharacter||(typeof module==='object'&&module.exports?require('./character-engine.js'):null);
const M=globalThis.AxranMysteries||(typeof module==='object'&&module.exports?require('./axran-mysteries.js'):null);
const REALM_TRADITIONS={"maradan-the-crown-mountains":{"label":"Precious-metal mines and jewellers","note":"Gold and silver mining and skilled metal craft make Maradan wealthy; extraction is deliberately limited.","tax":3,"supply":{"metal":2,"luxury":1},"holding":{"fort":2}},"tarwell-the-wheat-kingdom":{"label":"Wheat Guild and Wheat Guard","note":"Axran’s breadbasket maintains irrigation, grain prices and a prestigious professional guard.","tax":2,"supply":{"food":2},"holding":{"farm":3}},"ladurwa-the-crown-of-goats":{"label":"Goat herds and mountain mines","note":"The empire’s largest mountain goat herds and impressive ore and marble mines support exports.","tax":1,"supply":{"livestock":2,"metal":1}},"new-aluzare-the-elemental-revolution":{"label":"Elemental industry","note":"Engineering and elemental-powered industry attract skilled workers and industrial manufacturers.","tax":2,"supply":{"technology":2,"arms":1},"holding":{"market":2}},"fulminia-the-lightning-peak":{"label":"Skycastle storm collection","note":"Skycastle collects lightning and produces fulgurite glass from the persistent mountain storm.","tax":1,"supply":{"magic":1,"craft":1}},"eversummer":{"label":"Temperate fey harvest","note":"The valley is always temperate and produces giant crops and creatures.","tax":1,"supply":{"food":2,"livestock":1},"holding":{"farm":2}},"dorothea-of-holy-yeast":{"label":"Holy yeast breweries","note":"Local yeast survives exposure to anti-magic ore; brewing is a longstanding cultural industry.","supply":{"drink":2,"food":1}},"zarde-the-long-goodbye":{"label":"Vivisactum horticulture","note":"The advanced magical greenhouse supports exotic plants and medical supplies.","tax":1,"supply":{"medicine":2},"holding":{"academy":2}},"kraukr-the-herbalist-healers":{"label":"Druidic medicine","note":"Potent plants, healing traditions and medicinal teas are integral to the country.","supply":{"medicine":2},"holding":{"academy":2},"activity":{"symposium":1}},"jekash-the-unicorn-university":{"label":"Unicorn University","note":"The leading restoration and healing university supports repaired magical articles and scholarship.","supply":{"magic":2},"holding":{"academy":3},"activity":{"symposium":2}},"fulwood":{"label":"Remeria Academy","note":"Prominent academies and the foremost specialists in several schools of magic","holding":{"academy":3},"activity":{"symposium":2}},"kingdom-of-irith-the-hosts-of-history":{"label":"Truthspells and the Order of Compact","note":"Legal scholarship, magical contracts and unusually capable inks support trade and archives.","supply":{"knowledge":1,"magic":1},"holding":{"academy":2},"activity":{"symposium":1}},"kren-the-gnawed-mountains":{"label":"Quarried ores and stone","note":"Valuable ores and the use of local guides near Rock-Wurms support a distinctive quarry economy.","supply":{"stone":1,"metal":1},"holding":{"fort":2}},"zwergerkin-free-holds":{"label":"Aetherpowder craft","note":"Zwerger artisans alone know how to process their unusual ore into a useful magical product.","supply":{"magic":2}},"darazoi-the-wytchwood":{"label":"Wytchwood and coal","note":"Locally grown gravity-reversing timber and coal support distinctive material exports.","supply":{"wood":2}},"myrfevung-the-coldiron-bog":{"label":"Bog iron and coldiron craftsmanship","note":"Local people extract bog iron and fashion coldiron into weapons, tools and art.","supply":{"arms":1,"craft":1}},"yudros-the-painted-wonder":{"label":"Magical paints and painting","note":"Renowned artists and magical painters sustain a distinctive craft economy.","supply":{"craft":1,"magic":1}},"jotnor-the-cloud-castle":{"label":"Beanstalk bounty","note":"The residents sustainably harvest beanstalk fibres for magical baskets and grow unusual produce.","supply":{"craft":1,"food":1}},"nimiv-the-wickermans-bounty":{"label":"Pastoral plant-growth traditions","note":"Local druidic traditions support plant growth and a trade in preserved food.","supply":{"food":1},"holding":{"farm":2}},"ewica-the-gourmet-battlefield":{"label":"Mithral Chef and noble culinary patronage","note":"Prestige depends on skilled chefs, cooking contests and patronage of extraordinary meals.","supply":{"food":1},"activity":{"festival":2,"tournament":1}},"fracal-the-pugnacious-dukedom":{"label":"The fighting schools","note":"Regular voluntary contests, martial training and noble patronage of fighters define local prestige.","activity":{"tournament":2}},"kutura-the-curse-slayers":{"label":"Rites of Curse Slaying","note":"Martial mastery and overcoming curses confer unusual social prestige.","activity":{"tournament":1}},"xadal-the-beloved-augury":{"label":"Divination schools","note":"Local diviners advise on major decisions; masters and apprentices maintain schools.","holding":{"academy":2},"activity":{"symposium":1}},"verelin-the-sorcerer-city":{"label":"Vosu’s Vault and Ammaemand","note":"Genealogists, sorcerous bloodline researchers and the midwifery school support learned institutions.","holding":{"academy":3},"activity":{"symposium":2}},"saskyar-freeholds-the-monster-hunters":{"label":"The Ranger’s Guild","note":"Tribes and the Guild manage extraordinary fauna in the diverse local environments.","activity":{"hunt":2}},"avalon-spring-fae-court":{"label":"The court of contests","note":"Daily contests and games sustain the spring court’s culture of entertainment.","activity":{"tournament":2,"festival":1}},"hygriva-the-sky-sanctuary":{"label":"Sky Fang hippogriff roost","note":"Axran’s largest hippogriff roost supports the aerial scouts and skilled handlers.","supply":{"livestock":2},"holding":{"fort":2}},"nadavka-the-city-of-curses":{"label":"Cursebreaking and salt","note":"The Cursebreaker Academy and beneficial uses of local curses sustain specialist exports.","supply":{"magic":1},"holding":{"academy":2}},"jaadira-the-heroes-rest":{"label":"Care of the great retiree","note":"Psychopomp worshippers help people prepare for the afterlife and protect their valuable souls.","activity":{"festival":1}},"snowmore-winter-fae-court":{"label":"Winter resort and chivalric tales","note":"Visitors enjoy the hot springs, winter scenery and knightly entertainment.","activity":{"festival":1,"tournament":1}},"barroburg-the-clay-kiln":{"label":"River crossroads and durable bricks","note":"Barroburg is a trading intersection in Dreadmire and the home of Schlammen's mud-magic brickmaking.","tax":1,"supply":{"stone":1},"holding":{"fort":3,"academy":2}},"havurex-the-holy-handle":{"label":"Downstream trade wealth","note":"Havurex is explicitly wealthy from Tarwell's downstream trade and its own natural resources.","tax":2,"supply":{"drink":1},"holding":{"market":2}},"merphit-keepers-of-the-blade":{"label":"Premier shipyards","note":"Merphit has some of Axran’s best ocean and river shipyards.","supply":{"ships":2},"holding":{"market":2}},"ribenia-the-clanhold-of-the-midnight-sea":{"label":"Cackling Fleet and master carpenters","note":"The Cackling Fleet possesses many of Axran's finest ships; Fellheart Forest houses renowned carpenters.","supply":{"ships":2}},"baktis-the-arctic-explorers":{"label":"Arctic naval exploration","note":"Baktis sustains seafaring expeditions and exports ships, naval supplies and sea maps.","supply":{"ships":1,"knowledge":1}},"kaledis-the-enlightened-glorious-kobold-republics":{"label":"Siegecraft and fortified clanholds","note":"The kobold clanholds reclaimed defended strongholds and are described as experts in siege warfare.","holding":{"fort":3},"defence":0.05},"traetan-the-freehold":{"label":"Shelter of Kûl-Farun","note":"Most refugees make their home in the vast protected Mountainhome.","defence":0.06},"jorvurr-the-phoenix-academy":{"label":"Phoenix Academy tactics","note":"The Phoenix Academy specialises in tactics and magical instruction for the battlefield.","holding":{"academy":3},"activity":{"symposium":2}},"dianor-city-of-songs":{"label":"Kadalavish Academy and the arts","note":"Dianore is home to Axran's most distinguished bardic academy and renowned finished arts.","supply":{"luxury":1},"holding":{"academy":2},"activity":{"festival":2}},"maxral-the-derby-state":{"label":"Grand Stables and Maxrallian Derby","note":"Renowned breeders and the profitable Derby support national prosperity and prestigious animal contests.","tax":1,"supply":{"livestock":2},"activity":{"tournament":2}},"subperro-the-doglands":{"label":"Dog breeders and racing","note":"Subperro has established dog racing and exports trained working and riding breeds.","supply":{"livestock":2},"activity":{"tournament":1}},"tuvia-the-unified-chivalric-order-of-the-pegasus":{"label":"Pegasus relay stations","note":"The Order maintains a large pegasus population and relays packages, personnel and communications.","supply":{"livestock":2},"journey":0.02},"rahad-rohad":{"label":"Knights of the Road","note":"The road knights were founded to protect supply routes and charged by Sabran to protect free travel.","road":true,"journey":0.02},"sehlen-fortress-of-the-dragon":{"label":"Waywalker protection","note":"The Waywalkers travel roads in Apsu’s service to protect travellers and the people they meet.","road":true,"journey":0.02},"siluren-the-river-passage-of-many-faces":{"label":"River records and informants","note":"Siluren controls much river travel and trade and records merchants and travellers for its information networks.","supply":{"knowledge":2}},"ronem-the-ensouled-refuge":{"label":"Restored land and construct manufactories","note":"Ensouled constructs helped reclaim blasted land and established a productive refuge with soul-gem craftsmanship.","supply":{"magic":1},"holding":{"farm":2}}};
function realmTraditions(id){return REALM_TRADITIONS[id]||null}
function traditionalIncome(w,id){const own=realmTraditions(id)?.tax||0;const occupied=Object.values(w.actors).filter(a=>a.id!==id&&a.annexedBy&&ownerId(w,a.id)===id).reduce((n,a)=>n+(realmTraditions(a.id)?.tax||0),0);return own+Math.min(3,occupied)}
const bounded=(n,a=0,b=100)=>Math.min(b,Math.max(a,Math.round(n)));
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const choose=(r,items)=>items[Math.floor(r()*items.length)];
const rng=(w)=>()=>{w.seed=(w.seed+0x6D2B79F5)>>>0;let t=w.seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296};
const key=(a,b)=>[a,b].sort().join('|');
const label=(c)=>String(c?.name||'').split(',')[0].replace(/^The /,'').replace(/Greimat/g,'Griemat');
const name=(c)=>c?.id==='not-county-the-forgotten-principality'?'Forgotten Principality':label(c);
const tarwell=c=>/^tarwell/i.test(c?.id||'');
const deity=c=>/^ula-home/i.test(c?.id||'');
const presaka=c=>/^presaka/i.test(c?.id||'');
const validRuler=c=>!!c&&(!/^(none|unknown|contested|scattered|no set ruler)\b/i.test(String(c.ruler||'').trim()))&&!/^formerly\.?$/i.test(String(c.ruler||'').trim())&&(!!String(c.ruler||'').trim()||/lottery/i.test(c.succession?.label||''));
const traits=['Bold','Cautious','Just','Ambitious','Proud','Gregarious','Deceitful','Honest','Stubborn','Generous','Diligent','Zealous','Calm','Wrathful'];
const pf=(a,m,o,v,d,s)=>({adult:a,middle:m,old:o,venerable:v,dice:d,sides:s});
// Pathfinder 1e Advanced Race Guide legacy SRD, numeric age thresholds/dice only.
const ages={human:pf(15,35,53,70,2,20),dwarf:pf(40,125,188,250,2,100),elf:pf(110,175,263,350,4,100),gnome:pf(40,100,150,200,3,100),halfling:pf(20,50,75,100,5,20),'half-elf':pf(20,62,93,125,3,20),'half-orc':pf(14,30,45,60,2,10),aasimar:pf(20,35,53,70,2,20),catfolk:pf(15,35,53,70,2,20),dhampir:pf(20,35,53,70,2,20),drow:pf(110,175,263,350,4,100),fetchling:pf(20,62,93,125,3,20),goblin:pf(12,20,30,40,1,20),hobgoblin:pf(14,30,45,60,2,10),ifrit:pf(60,150,200,250,6,100),kobold:pf(12,20,30,40,1,20),orc:pf(12,20,30,40,1,20),oread:pf(60,150,200,250,6,100),ratfolk:pf(12,20,30,40,1,20),sylph:pf(60,150,200,250,6,100),tengu:pf(15,35,53,70,2,20),tiefling:pf(20,35,53,70,2,20),undine:pf(60,150,200,250,6,100),changeling:pf(15,35,53,70,2,20),duergar:pf(40,125,188,250,2,100),gillman:pf(20,62,93,125,3,20),grippli:pf(12,20,30,40,1,20),kitsune:pf(15,32,50,65,3,12),merfolk:pf(15,35,53,70,2,20),nagaji:pf(20,60,90,120,3,20),samsaran:pf(60,150,200,250,6,100),strix:pf(12,20,30,40,1,20),suli:pf(15,35,53,70,2,20),svirfneblin:pf(40,100,150,200,3,100),vanara:pf(14,30,45,60,2,10),vishkanya:pf(15,35,53,70,2,20),wayang:pf(40,100,150,200,1,100)};
// Published PF1 vital statistics are exact where available (Advanced Race Guide).
// For bestiary-only or Axran-specific peoples, numerical stage boundaries are
// estimates and are marked as such; broad "mixed/unknown" categories have no
// invented natural-death deadline. They are never relabelled Human.
const ageEstimates={
 'lizardfolk':{...pf(12,28,45,60,2,10),source:'PF1 Monster Codex: usual lifespan 60–80; stage boundaries estimated'},
 'centaur':{...pf(14,25,40,50,1,10),source:'PF1 Bestiary: typical lifespan around 60; stage boundaries estimated'},
 'stone giant':{...pf(45,200,400,650,1,150),source:'PF1 Bestiary: up to 800 years; stage boundaries estimated'},
 'hill giant':{...pf(25,75,125,170,1,30),source:'PF1 Bestiary: up to 200 years; stage boundaries estimated'},
 'cloud giant':{...pf(35,120,240,350,1,50),source:'PF1 Bestiary: up to 400 years; stage boundaries estimated'},
 'frost giant':{...pf(25,90,150,220,1,30),source:'PF1 Bestiary: up to 250 years; stage boundaries estimated'},
 'storm giant':{...pf(40,180,350,500,1,100),source:'PF1 Bestiary: up to 600 years; stage boundaries estimated'},
 'cliff giant':{...pf(45,200,400,650,1,150),source:'PF1 Bestiary 4: up to 800 years; stage boundaries estimated'},
 'river giant':{...pf(30,100,180,250,1,50),source:'PF1 Bestiary 4: up to 300 years; stage boundaries estimated'},
 'slag giant':{...pf(35,120,240,350,1,50),source:'PF1 Bestiary 4: up to 400 years; stage boundaries estimated'},
 'giant':pf(30,120,225,300,1,100),'ogre':pf(15,45,70,95,1,20),'troll':pf(15,55,90,120,1,30),'yeti':pf(16,55,90,110,1,40),'goliath':pf(20,60,100,150,1,40),
 'gnoll':pf(12,23,36,50,1,15),'monkey goblin':pf(12,20,30,40,1,20),'kuru':pf(14,30,45,60,2,10),'grindylow':pf(10,20,30,40,1,15),'orang pendak':pf(14,28,44,60,1,20),
 'adaro':pf(15,35,55,70,2,15),'cecaelia':pf(15,40,65,90,2,15),'rougarou':pf(15,40,60,80,2,15),'skinwalker':pf(15,40,60,80,2,15),'werebear':pf(15,45,65,90,2,15),'were-creatures':pf(15,35,55,75,2,20),'mongrelfolk':pf(15,35,55,75,2,15),
 'harpy':pf(16,60,100,140,1,40),'medusa':pf(20,85,140,200,1,50),'basilisk':pf(10,45,80,115,1,35),'flail snail':pf(8,20,40,60,1,20),'thriae':pf(16,45,75,105,1,35),'goat centaur':pf(14,30,50,70,1,20),
 'fey':pf(25,150,300,500,2,100),'glaistag':pf(25,150,300,500,2,100),'glaistig':pf(25,150,300,500,2,100),'giant turtle':pf(25,150,300,500,2,100),'gathlain':pf(20,120,230,350,2,100),'satyr':pf(20,120,230,350,2,100),'sylvan':pf(25,150,300,500,2,100),'baobhan sith':pf(25,150,300,500,2,100),'hag':pf(25,150,300,500,2,100),
 'ganzi':pf(20,60,100,150,2,50),'genasi':pf(60,150,200,250,6,100),'planetouched':pf(20,80,140,200,2,50),'elemental planetouched':pf(60,150,200,250,6,100),'dragon-blooded':pf(25,100,180,260,2,50),
 'duskwalker':pf(20,40,75,100,2,20),'wyverian':pf(30,120,200,300,2,50),'doppelganger':pf(20,60,100,150,1,50),'beholder':pf(30,150,250,350,2,100),'khaei':pf(25,90,150,220,2,40),'mushroomfolk':pf(8,25,45,70,1,30),'jyoti':pf(30,180,350,500,1,200),
 'magicbane bandersnatch':pf(20,75,150,250,1,50),'griffin':pf(12,35,65,90,1,30),'long-lived local people':pf(30,100,160,220,2,50)
};
const noFixedDeath=new Set(['shabti','vampire','undead','construct','golem','psychopomp','awakened storm','manasaputra','azer','rakshasa','ghoran','leshy','divine avatar']);
const unresolvedLife=new Set(['awakened animals','cryptids','intelligent plants','magical beasts','monstrosities','monstrous humanoid','unrecorded','mixed ancestry (unrecorded)','primal creature (unrecorded)']);
const sourceRoster={
 'echans':['Halfling','Human','Gnome','Half-orc','Half-elf'],'zwergerkin-free-holds':['Dwarf','Human'],'the-kingdom-of-skarr-shee':['Grippli'],
 'sabrans-end':['Mixed ancestry (unrecorded)'],'black-peaks':['Long-lived local people'],'fall-court':['Kitsune','Fey'],'yin-boare-summer-fae-court':['Fey'],'suvine':['Mixed ancestry (unrecorded)'],
 'avarna':['Primal creature (unrecorded)'],'fulwood':['Unrecorded'],'rahad-rohad':['Unrecorded'],'dominion-of-elcaria':['Human','Gnome','Undine','Elf'],
 'krajlask-the-ends-of-the-mithral-horde':['Human','Halfling','Skinwalker','Centaur'],'the-empire-of-oplaria':['Hobgoblin','Human','Half-elf','Elf','Half-orc','Orc'],
 'the-queendom-of-tarn':['Changeling','Human','Dhampir','Skinwalker'],'the-grand-trade-states-of-reshutar':['Human','Dwarf','Catfolk','Elf','Halfling']
};
function canonicalAncestry(input){
 const n=String(input||'').trim().toLowerCase().replace(/[‐‑–]/g,'-');
 const aliases={'elves':'elf','dwarves':'dwarf','dwarfs':'dwarf','humans':'human','kobolds':'kobold','dragons':'dragon','white dragon':'dragon','white dragons':'dragon','crypt dragon':'dragon','crypt dragons':'dragon','halflings':'halfling','gnomes':'gnome','ratfolk':'ratfolk','half-elves':'half-elf','half-orcs':'half-orc','skin-walkers':'skinwalker','skinwalkers':'skinwalker','skin-walker':'skinwalker','centuars':'centaur','centaurs':'centaur','shabtis':'shabti','stone giants':'stone giant','goblins':'goblin','hobgoblins':'hobgoblin','orcs':'orc','ogres':'ogre','gaths':'gathlain','feys':'fey'};
 return aliases[n]||n||'unrecorded'
}

/* A population category is not an individual identity. Selection retains its
   original demographic weight and does not consume an additional world RNG draw. */
const generatedWereKinds=Object.freeze(['Werebat','Wererat','Werecat','Werewolf','Wereboar']);

/* A source population slot may describe a class of beings, not one race.
   These are deterministic generated interpretations, never claims of named canon.
   Selection uses the existing slot and never consumes another RNG draw. */
const ordinaryPeople=['Human','Dwarf','Elf','Gnome','Halfling','Half-elf'];
const elementalPeople=['Ifrit','Oread','Sylph','Undine','Suli'];
const ancestryPools={
 'dragon-blooded':['Wyvaran'],'wyverian':['Wyvaran'],'elemental planetouched':elementalPeople,'planetouched':elementalPeople,'genasi':elementalPeople,
 'mixed ancestry (unrecorded)':ordinaryPeople,'long-lived local people':['Dwarf','Duergar','Oread','Half-elf'],
 'primal creature (unrecorded)':['Awakened animal','Centaur','Lizardfolk','Satyr'],'unrecorded':ordinaryPeople,
 'intelligent plants':['Leshy','Ghoran'],'intelligent plant':['Leshy','Ghoran'],
 'monstrous humanoid':['Medusa','Harpy','Centaur','Doppelganger','Hag'],
 'magical beasts':['Griffin','Hippogriff','Basilisk','Sphinx'],'magical beast':['Griffin','Hippogriff','Basilisk','Sphinx'],
 'monstrosities':['Mongrelfolk','Doppelganger'],'monstrosity':['Mongrelfolk','Doppelganger'],
 'cryptids':['Yeti','Sasquatch','Mothman'],'cryptid':['Yeti','Sasquatch','Mothman'],
 'fey':['Gathlain','Satyr'],'sylvan':['Gathlain','Satyr'],
 'giant':['Hill giant','Stone giant','Cloud giant'],'construct':['Wyrwood','Clockwork soldier'],
 'golem':['Stone golem','Iron golem'],'undead':['Skeletal champion','Awakened zombie','Wight','Ghoul'],
 'awakened animals':['Awakened animal']
};
const realmAncestryPools={
 'black-peaks':{'long-lived local people':['Dwarf','Duergar','Oread','Half-elf']},
 'sabrans-end':{'mixed ancestry (unrecorded)':['Human','Dwarf','Elf','Halfling','Gnome','Aasimar','Kobold','Half-elf']},
 'suvine':{'mixed ancestry (unrecorded)':['Human','Dwarf','Halfling','Elf','Gnome','Half-elf']},
 'fulwood':{'unrecorded':['Human','Elf','Gnome','Fetchling','Dwarf','Half-elf']},
 'rahad-rohad':{'unrecorded':['Human','Dwarf','Halfling','Elf','Half-elf']},
 'oprana-nation-under-songs':{'unrecorded':['Human','Halfling','Elf','Dwarf','Gnome']},
 'alstad-the-ends-of-the-empire':{'unrecorded':['Human','Elf','Dwarf','Gnome','Halfling']},
 'crimson-peaks-formerly-known-as-dagon':{'unrecorded':['Human','Dwarf','Oread','Hill giant']},
 'fulminia-the-lightning-peak':{'giant':['Cloud giant','Storm giant']},
 'jotnor-the-cloud-castle':{'giant':['Cloud giant']},'lunvert-tribes-of-fire-and-feather':{'giant':['Fire giant']},
 'eversummer':{'giant':['Hill giant','Stone giant','Cloud giant'],'fey':['Gathlain','Satyr']},
 'raatza':{'giant':['Hill giant','Stone giant']},
 'snowmore-winter-fae-court':{'fey':['Baobhan sith','Satyr','Gathlain']},
 'yin-boare-summer-fae-court':{'fey':['Gathlain','Satyr']},
 'avalon-spring-fae-court':{'fey':['Gathlain','Satyr']},
 'fall-court':{'fey':['Gathlain','Satyr']},
 'ronem-the-ensouled-refuge':{'construct':['Ensouled construct']},
 'erifos':{'construct':['Wyrwood','Clockwork soldier'],'golem':['Stone golem','Iron golem'],'monstrosities':['Mongrelfolk','Doppelganger'],'monstrosity':['Mongrelfolk','Doppelganger']},
 'yasak-reach-the-hidden-land':{'golem':['Stone golem','Iron golem']},
 'drucinea-soldiers-rest':{'undead':['Awakened zombie','Skeletal champion']},
 'banshee-moor':{'undead':['Banshee']},'fallen-margia':{'undead':['Awakened zombie','Skeletal champion','Wight']}
};
const extraAgeless=new Set(['ensouled construct','wyrwood','clockwork soldier','stone golem','iron golem','skeletal champion','awakened zombie','wight','ghoul','banshee']);
const animalForms=Object.freeze(['fox','wolf','bear','raven','owl','cat','dog','deer','hare','boar','badger','raccoon']);
function ensureAnimalForm(p,realm){
 if(!p)return p;if(canonicalAncestry(p.ancestry)==='awakened animal'){if(!animalForms.includes(p.animalForm))p.animalForm=animalForms[hash(String(p.home||p.realm||realm||'')+'|'+String(p.name||p.id||p.axId||'')+'|animal-form')%animalForms.length];}else if(p.animalForm)delete p.animalForm;return p;
}
function individualAncestry(value,realm,seed,person=null){
 const a=canonicalAncestry(value);if(a==='collective office')return null;
 let pool=realmAncestryPools[realm]?.[a]||ancestryPools[a];
 if(['were-creatures','werecreatures','were creatures','were-creature','werecreature','were creature'].includes(a)){
  if(String(seed).toLowerCase().includes('horgus sunheart'))return 'Werebat';pool=generatedWereKinds;
 }
 if(!pool)return value||'Human';
 // Migration of existing adults retains their recorded chronological ages and
 // prefers forms compatible with their previous stage, never rerolls lifespans.
 if(person&&Number.isFinite(person.age)&&!person.collectiveOffice){
  const adult=person.age>=Math.max(18,ageProfile(value).adult);
  const compatible=pool.filter(t=>adult?person.age>=Math.max(18,ageProfile(t).adult):person.age<Math.max(18,ageProfile(t).adult));
  if(compatible.length)pool=compatible;
 }
 return pool[hash(String(realm||'')+'|'+String(seed??'')+'|individual-ancestry')%pool.length];
}
function migrateAncestryLabels(w,countries){
 if(!w||w.ancestryLabelsVersion===2)return w;
 const visit=(p,realm)=>{if(!p)return;if(p.collectiveOffice){p.ancestry=null;if(p.npc)delete p.npc.ancestry;delete p.animalForm;return;}const raw=p.ancestry||p.npc?.ancestry;if(!raw)return;const next=individualAncestry(raw,p.home||p.realm||realm,p.name||p.id||p.axId,p);if(next!==raw){p.ancestry=next;if(p.npc)p.npc.ancestry=next;if(p.generated)p.ancestryBasis='Generated individual ancestry inferred from the recorded local population';}ensureAnimalForm(p,realm);};
 for(const c of countries){const a=w.actors[c.id];if(!a||!a.active)continue;for(const p of [a.ruler,...(a.council||[]),a.house?.spouse,...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[]),...(a.former||[])])visit(p,c.id);}
 for(const p of w.localArchive||[])visit(p,w.home);w.ancestryLabelsVersion=2;return w;
}
function rosterFor(c,roster={}){
 const mapped=roster[c.id];if(mapped?.length){
  const sub=(c.species||'').toLowerCase();const matches=['stone giant','hill giant','cloud giant','frost giant','storm giant','cliff giant','river giant','slag giant','fire giant'].filter(x=>sub.includes(x));const specific=matches.length===1&&!realmAncestryPools[c.id]?.giant?matches[0]:null;
  return mapped.map(x=>x==='Giant'&&specific?specific.replace(/^./,c=>c.toUpperCase()):x)
 }
 const exact=sourceRoster[c.id]||Object.entries(sourceRoster).find(([k])=>c.id.startsWith(k))?.[1];if(exact)return exact.slice();
 const parts=String(c.species||'').split(/,|;| and /).map(canonicalAncestry).filter(x=>ages[x]||ageEstimates[x]||noFixedDeath.has(x)||unresolvedLife.has(x)||x==='dragon');
 if(parts.length)return [...new Set(parts.map(x=>x[0].toUpperCase()+x.slice(1)))];
 if(/f[ae]y court/i.test(c.name||''))return ['Fey'];
 return ['Unrecorded'];
}
function ageProfile(ancestry){
 const a=canonicalAncestry(ancestry);
 if(generatedWereKinds.some(x=>x.toLowerCase()===a))return {...ageEstimates['were-creatures'],estimate:true,source:'Lycanthrope subtype; existing were-creature simulation estimate, not a verified ancestry lifespan'};
 if(ages[a])return {...ages[a],source:'Pathfinder 1e Advanced Race Guide'};
 if(a==='wyvaran')return {...ageEstimates.wyverian,estimate:true,source:'Existing wyvaran simulation estimate; precise life expectancy not recorded'};
 if(a==='fire giant')return {...ageEstimates.giant,estimate:true,source:'Existing giant simulation estimate; precise fire giant lifespan not recorded'};
 if(extraAgeless.has(a)||noFixedDeath.has(a))return {adult:18,middle:null,old:null,venerable:null,dice:0,sides:0,noNaturalDeath:true,source:'No fixed natural death; supernatural life cycle'};
 if(a==='dragon')return {...pf(101,201,401,1201,1,400),source:'PF1 dragon age categories; later natural lifespan is a simulation estimate'};
 if(ageEstimates[a])return {...ageEstimates[a],estimate:true,source:ageEstimates[a].source||'Ancestry-specific simulation estimate; exact lifespan not recorded'};
 return {adult:18,middle:null,old:null,venerable:null,dice:0,sides:0,unknown:true,lifespanUnrecorded:true,source:'No verified age range; no assumed natural death'};
}
function stagedAge(p){const x=ageProfile(p.ancestry),a=p.age;return a<x.adult?'young':x.noNaturalDeath?'ageless':x.unknown?'age unrecorded':a>=x.venerable?'venerable':a>=x.old?'old':a>=x.middle?'middle-aged':'adult'}
function maxAge(r,a){const p=ageProfile(a);if(p.noNaturalDeath||p.lifespanUnrecorded)return null;let n=p.venerable;for(let i=0;i<p.dice;i++)n+=1+Math.floor(r()*p.sides);return n}
function archetypes(c){
 const g=String(c.government||'').toLowerCase(),n=String(c.notes||'').toLowerCase(),b=String(c.export||'').toLowerCase(),t=String(c.name||'').toLowerCase(),s=String(c.succession?.label||'').toLowerCase();
 const out={form:[],standing:[],ambition:[],temper:[],outlook:[],economy:[],evidence:{}};
 const add=(axis,v,e)=>{if(!out[axis].includes(v)){out[axis].push(v);out.evidence[v]=e}};
 const match=(axis,v,pattern,txt,field)=>{if(pattern.test(txt))add(axis,v,field)};
 match('form','imperial',/empire|imperial/,g+' '+t,'Government or title');
 match('form','kingdom',/monarchy|kingdom|duchy|archduchy|princedom|margrav|feudal|monarch/,g,'Government');
 match('form','elective',/elect|lottery|contest|meritocratic/,g+' '+s,'Succession');
 match('form','republic',/republic|democra/,g,'Government');
 match('form','oligarchy',/oligarch|council|confedera/,g,'Government');
 match('form','theocracy',/theocra|priest|ecclesi|religious/,g,'Government');
 match('form','tribal',/tribe|chieftain|clan/,g,'Government');
 match('form','corporate',/corporat|plutocra|mercantile/,g,'Government');
 match('standing','overlord',/overlord|vassal states|protectorates/,g+' '+n,'Government or current realm notes');
 match('standing','isolationist',/isolationist|shuns outsiders|closed to outsiders|isolationism/,n,'Current realm notes');
 match('standing','defensive',/defensive|defend(s|ing)? (its|their) (borders|lands|homeland)|neutral and isolationist/,n,'Current realm notes');
 match('ambition','expansionist',/expansionist|wish to expand|seeks? to expand|actively seeks? (to conquer|conquest)|territorial expansion/,n,'Current realm notes');
 match('ambition','mercantile',/trade|merchant|export|commerce/,n+' '+b,'Export or current realm notes');
 match('temper','militant',/martial society|militaristic|militant|warrior culture|aggressively maintained/,n,'Current realm notes');
 match('temper','peaceful',/pacifist|averse to engaging in violence|peaceful society/,n,'Current realm notes');
 match('outlook','devout',/devout|religious|pilgrimage|theocra|worship|temple|priesthood/,g+' '+n,'Government or current realm notes');
 match('outlook','arcane',/arcane|magical research|sorcerer|mage|magical laws/,n+' '+b,'Current realm notes or export');
 match('outlook','demonic',/demonic|demon worship|worship of fiends/,n+' '+t,'Current realm notes or title');
 match('economy','agrarian',/wheat|farming|grain|agriculture|breadbasket|pastoral/,n+' '+b,'Current realm notes or export');
 match('economy','maritime',/sailor|fish|sea trade|seaport|shipping/,b,'Export');
 match('economy','industrial',/industry|industrial|machines|manufactur/,n+' '+b,'Current realm notes or export');
 match('economy','craft',/artisan|craft|smith|textile/,b,'Export');match('economy','mercenary',/mercenar|mercenair|mercenaires|soldiers for hire/,b,'Export');
 // Explicit assignments supplied by Chris from the previous design conversation.
 const exact=(axis,values)=>{out[axis]=values;for(const v of values)out.evidence[v]='Chris / Grok archetype handoff'};
 if(/^greimat|^griemat/i.test(c.id)){exact('form',['imperial']);exact('standing',['overlord']);exact('ambition',['expansionist']);exact('temper',['militant','dishonourable']);exact('outlook',['devout','sun worship']);}
 if(tarwell(c)){exact('form',['kingdom']);exact('standing',['defensive']);exact('ambition',[]);exact('temper',['peaceful','honourable']);}
 if(/^glemes/i.test(c.id)||/^the-conglomerate-of-glem/i.test(c.id)){exact('form',['corporate']);exact('ambition',['mercantile']);exact('temper',['dishonourable']);}
 if(c.stalemateGroup==='grand-stalemate'){exact('form',['kingdom']);exact('standing',['defensive']);exact('ambition',['ceremonial rivalry']);exact('temper',['militant','honourable']);}
 if(c.id==='kulvarian-bastion'){exact('form',['kingdom','elective']);exact('ambition',['reunification']);exact('temper',['militant','honourable']);exact('outlook',['devout']);}
 return out;
}
const has=(a,t)=>['form','standing','ambition','temper','outlook','economy'].some(k=>a.profile[k].includes(t));
const trait=(a,t)=>a.ruler?.traits?.includes(t);
const tradeRevenue=count=>[18,11,5][Math.min(2,Math.max(0,count||0))];
function ancestry(c,r,roster,explicit){
 const basis=String(explicit||'').toLowerCase();
 if(basis){const match=[...new Set([...Object.keys(ages),...Object.keys(ageEstimates),...noFixedDeath,'dragon'])].sort((a,b)=>b.length-a.length).find(k=>new RegExp('\\b'+k+'\\b','i').test(basis));if(match)return match[0].toUpperCase()+match.slice(1);
  const magical=['Vampire','Dragon','Basilisk','Shabti','Construct','Undead','Giant','Beholder','Psychopomp'].find(k=>new RegExp('\\b'+k+'\\b','i').test(basis));if(magical)return magical}
 return choose(r,rosterFor(c,roster));
}
function childAncestry(a,b,r){
 const x=canonicalAncestry(a),y=canonicalAncestry(b);if(x===y)return a;
 const set=new Set([x,y]);if(set.has('human')&&(set.has('elf')||set.has('drow')))return 'Half-elf';if(set.has('human')&&set.has('orc'))return 'Half-orc';
 if(ageProfile(x).unknown&&!ageProfile(y).unknown)return b;if(ageProfile(y).unknown&&!ageProfile(x).unknown)return a;return r()<.5?a:b;
}

/* PF1 source-backed individual generation defaults. Existing saved people and
   established named identities are not reclassified, and no RNG is consumed. */
const generatedFemaleKinds=new Set(['medusa','thriae','hag','baobhan sith']);
function applyNewIndividualGender(p,opts={}){
 if(!p)return p;
 if(p.gender==null&&opts.gender!=null)p.gender=opts.gender;
 if(p.sex==null&&opts.sex!=null)p.sex=opts.sex;
 if(opts.canon||p.generated===false||p.collectiveOffice||p.gender!=null||p.sex!=null||p.npc?.gender!=null)return p;
 if(generatedFemaleKinds.has(canonicalAncestry(p.ancestry||p.npc?.ancestry)))p.gender='female';
 return p;
}
function makePerson(w,c,r,opts,providers){
 const idol=OP?.freshIdol(c,opts,w);if(idol)opts=idol.opts;
 const raw=opts.ancestry||ancestry(c,r,providers.ancestry||{},opts.canon?opts.name:'');const a=individualAncestry(raw,c.id,opts.name||('p'+(w.serial+1)));
 const p=ageProfile(a),start=opts.age!=null?opts.age:bounded(p.adult+((p.middle??(p.adult+25))-p.adult)*0.12+r()*Math.max(8,((p.old??60)-p.adult)*.55),p.adult,p.old??300);
 const t=choose(r,traits),other=choose(r,traits.filter(x=>x!==t));
 return applyNewIndividualGender(ensureAnimalForm({id:'p'+(++w.serial),generated:!opts.canon,ageBasis:opts.age!=null?'specified simulation age':'simulated ancestry-relative age',unknownAge:!!p.lifespanUnrecorded,lifeProfileVersion:2,name:opts.name||providers.name(c.id,Math.floor(r()*4294967296)),ancestry:a,age:start,limit:maxAge(r,a),traits:[t,other],skills:{diplomacy:2+Math.floor(r()*7),stewardship:2+Math.floor(r()*7),martial:2+Math.floor(r()*7),intrigue:2+Math.floor(r()*7)},memories:[],alive:true,role:opts.role||'courtier',realm:c.id,...(idol?{opranaHouse:idol.house,opranaPortrait:idol.portrait,opranaExcludePortrait:idol.exclude}:{})},c.id),opts);
}
function relation(w,a,b,defs,initial){
 const k=key(a,b);if(w.ties[k])return w.ties[k];
 const A=defs[a],B=defs[b],rival=(A.rivals||[]).includes(b)||(B.rivals||[]).includes(a),friendly=(A.friendly||[]).includes(b)||(B.friendly||[]).includes(a);
 return w.ties[k]={a,b,rel:initial??(rival?35:friendly?62:50),rival,historicalRival:rival,ally:false,pact:null,knowledge:rival||friendly,memories:[],lastTurn:0,grievance:0};
}
function record(w,t,actor,kind,target,detail,important=false){
 const e={id:++w.eventSerial,turn:t,actor,kind,target:target||null,detail,important};w.events.push(e);
 if(w.events.length>1600)w.events.splice(0,w.events.length-1600);
 w.counts[kind]=(w.counts[kind]||0)+1;
 return e;
}
function remember(w,t,edge,kind,text){edge.memories.push({turn:t,kind,text});if(edge.memories.length>12)edge.memories.shift();edge.lastTurn=t}
function privateMemory(p,t,kind,text){p.memories.push({turn:t,kind,text});if(p.memories.length>10)p.memories.shift()}
function startingFamilyAPI(providers){return {make:(w,c,r,opts)=>makePerson(w,c,r,opts,providers),ageProfile,childAncestry,mode:c=>G?.mode(c)||D?.law(c)||'hereditary',roster:c=>rosterFor(c,providers.ancestry||{})};}
function sourceRulerIdentity(a,c){
 const p=a.ruler,id=c.id;
 const immortal=(ancestry,age,minimum,magic)=>Object.assign(p,{ancestry,age,ageMinimum:minimum,unknownAge:false,limit:null,ageless:true,immortalButAges:true,ageBasis:minimum?'recorded minimum age':'recorded historical age',ancestryBasis:'Recorded identity',magic});
 if(id==='archal-the-exiles-lake')immortal('Elf',3000,true,'Ao, the eternal exile, has been confined to the lake for over three millennia and cannot die of ordinary age.');
 else if(id.startsWith('the-tower-of-arghast'))immortal('Human',550,true,'Sustained and made ageless by the Mirror Dimension for at least 550 years.');
 else if(id==='urozul-the-blessed-wild')immortal('Ghoran',800,true,'Urozul, the Green God, existed before Sabran and is recorded granting healing herbs at least eight hundred years ago.');
 else if(id.startsWith('nyama-the-beast-lords'))immortal('Griffin',500,true,'Makat, Sabran’s divine mount, lived beyond his ascension.');
 else if(id==='avalon-spring-fae-court')immortal('Whimwyrm',500,true,'Gabriel ruled the Spring Fey Court when Sabran visited; eternal rule by the whimwyrm.');
 else if(id==='xeritalum-the-blood-iron-blades')immortal('Intelligent artifacts',525,false,'Law and Conquest, the blood blades commissioned by Sabran, rule through their chosen vessels.');
 else if(id==='the-land-of-storms-and-death')Object.assign(p,{ancestry:'Awakened storm',ageless:true,limit:null,unknownAge:true,ageBasis:'Age not recorded',ancestryBasis:'Recorded Perpetual Storm'});
 if(['archal-the-exiles-lake','the-tower-of-arghast','urozul-the-blessed-wild'].includes(id))p.ancestryBasis=IP?.profiles?.[id]?.basis||p.ancestryBasis;
 const collective=new Set(['kaledis-the-enlightened-glorious-kobold-republics','lunvert-tribes-of-fire-and-feather','the-vault-of-ea','republic-of-kadrua-the-plain-folk','llevannvell-nature-everlasting-unending','sabrans-end','echans-the-lottery-nobility','vrana-the-crow-lords','verin-city-of-thieves']);
 collective.add('oprana-nation-under-songs');
 if(collective.has(id))Object.assign(p,{collectiveOffice:true,ancestry:null,age:18,unknownAge:true,ageMinimum:false,limit:null,ageless:true,ageBasis:'A governing body rather than an individual',ancestryBasis:'Recorded collective administration'});
}
function create(countries,home,seed,providers,existing=null){
 const w=existing||{v:1,home,seed:seed>>>0,serial:0,eventSerial:0,turn:0,actors:{},ties:{},events:[],counts:{},notifications:[],settings:{initiative:1},personalHistory:[]};
 const r=rng(w),defs=Object.fromEntries(countries.map(c=>[c.id,c]));
 const areas=Object.values(providers.geometry||{}).filter(g=>String(g.kind||'').includes('source')&&!String(g.kind||'').includes('approx')&&g.area>0).map(g=>g.area).sort((a,b)=>a-b),median=areas[Math.floor(areas.length/2)]||1;
 for(const c of countries){
  const active=validRuler(c),p=archetypes(c),title=String(c.ruler||'').split('\n')[0].replace(/\s*\(all rulers take on this name\)/i,'')||(/lottery/i.test(c.succession?.label||'')?'Figurehead nobles':'');
  if(w.actors[c.id]&&(!active||w.actors[c.id].annexedBy||w.actors[c.id].active&&w.actors[c.id].ruler))continue;
  const geo=providers.geometry?.[c.id],sizeFactor=c.id==='kulvarian-bastion'||!geo||String(geo.kind||'').includes('approx')?1:Math.max(.65,Math.min(1.85,Math.sqrt((geo.area||median)/median)*.35+.65));
  const a={id:c.id,active,controller:c.id,overlord:null,sizeFactor,holdings:{farm:0,market:0,fort:0,academy:0},profile:p,house:{spouse:null,children:[],heir:null,history:[]},courtLinks:{},gold:Math.round(80*sizeFactor),knights:Math.round(60*sizeFactor),prestige:40,legitimacy:50,unrest:0,actionsLeft:3,actionsTaken:0,counts:{},lastActions:[],council:[],ruler:null,former:[],reigns:0,received:0,lastPressure:0,regnalName:tarwell(c)?'Tarkalar Tarkalarson':null,naming:null,crisis:0};
  if(!active){a.gold=0;a.knights=0;a.prestige=0;a.legitimacy=0;a.landOnly=true;}
  if(active){
   const initial=IP?.canonicalStart(c,{ageProfile,maxAge,explicit:(c,prng)=>{const race=individualAncestry(ancestry(c,prng,providers.ancestry||{},title),c.id,title);const raw=String(title).toLowerCase(),note=raw.match(/[(\[]([^\])]+)[)\]]/);const explicit=!!note&&note[1].includes(canonicalAncestry(race))&&!/vote|council|rulers take/.test(note[1]);return {ancestry:race,basis:explicit?'Ancestry explicitly stated in ruler record; age simulated.':'Stable source-population inference; precise ancestry and age not recorded.'};}});
   a.ruler=makePerson(w,c,r,{name:title,role:'ruler',canon:true,...(initial?{ancestry:initial.ancestry,age:initial.age}:{})},providers);
   if(initial){Object.assign(a.ruler,{limit:initial.limit,ageBasis:initial.ageBasis,ancestryBasis:initial.ancestryBasis});if(initial.heritage)a.ruler.heritage=initial.heritage;}
   if(c.id==='chamma-land-of-the-white-death'){a.ruler.ancestry='Dragon';a.ruler.age=3000;a.ruler.ageMinimum=true;a.ruler.unknownAge=false;a.ruler.limit=null;a.ruler.ageless=true;a.ruler.immortalButAges=true;a.ruler.magic='Chammadros, the dragon death forgot; rules since at least 3,000 years ago';}
   if(c.id==='deiros-the-land-of-living-gods')a.ruler.magic='Primary Avatar of Sabran; the office is earned through trials';
   if(c.id.startsWith('the-tower-of-arghast')){a.ruler.ageless=true;a.ruler.limit=null;a.ruler.unknownAge=true;a.ruler.magic='Ageless while sustained in his plane';}
   if(deity(c)){a.ruler.ancestry='Grippli';a.ruler.limit=null;a.ruler.ageless=true;a.ruler.age=500;a.ruler.ageMinimum=true;a.ruler.magic='Deathless; returns in a new form';}
   if(presaka(c)){a.ruler.ancestry='Shabti';a.ruler.limit=null;a.ruler.ageless=true;a.ruler.age=614;a.ruler.ageMinimum=true;a.ruler.magic='Aulbenric has ruled for at least 614 years';}
   if(/^nyama/.test(c.id)){a.ruler.ancestry='Griffin';a.ruler.limit=null;a.ruler.ageless=true;a.ruler.unknownAge=true;a.ruler.magic='Sabran’s divine griffin mount';}
   if(/^kutura/.test(c.id)){a.ruler.ancestry='Dwarf';a.ruler.limit=initial?.limit??maxAge(r,'Dwarf');a.ruler.age=Math.max(40,a.ruler.age);}
   if(/^dragonrest/.test(c.id)){a.ruler.ancestry='Dragon';a.ruler.age=initial?.age??580;a.ruler.limit=initial?.limit??maxAge(r,'Dragon');}
   if(a.ruler.ageMinimum)a.ruler.ageBasis='recorded minimum age';else if(a.ruler.ageless&&a.ruler.unknownAge)a.ruler.ageBasis='unrecorded age; supernatural life cycle';
   if(tarwell(c))a.ruler.name='Tarkalar Tarkalarson';
   G?.applyIdentity(a,c);sourceRulerIdentity(a,c);
   for(const role of (G?.councilRoles(c)||['Council speaker','Treasurer','Envoy']))a.council.push({...makePerson(w,c,r,{role},providers),loyalty:50+Math.floor(r()*21),resentment:0});
   if(c.id==='vrana-the-crow-lords'){const names=['Azahl','Shedore','Onnotrix'];a.council.forEach((member,i)=>{if(names[i]){member.name=names[i];member.role='Elected tower owner';member.canonicalName=true;}});}
   SF?.startActor(w,a,c,startingFamilyAPI(providers),r);
  }
  if(active&&/lottery/i.test(c.succession?.label||''))a.figures=Array.from({length:3},()=>makePerson(w,c,r,{role:'Ceremonial noble'},providers));
  if(active&&c.id==='black-peaks'){a.gold=40;a.knights=75;}if(active&&c.id==='chamma-land-of-the-white-death'){a.gold=110;a.knights=28;dragonHoard(a);}
  w.actors[c.id]=a;
 }
 // Refresh geography without resetting existing courts, dynasties, relationships or turn history.
 for(const c of countries){const a=w.actors[c.id];if(!a)continue;Faith?.ensure(a);armyData(a,c);Mount.ensure(a,c);holdingData(a);if(providers.map?.[c.id]?.length){const p=providers.map[c.id][0];a.nearby=Object.entries(providers.map).filter(([id])=>id!==c.id&&defs[id]&&validRuler(defs[id])).map(([id,points])=>[id,Math.min(...points.map(q=>Math.hypot(p.x-q.x,p.y-q.y)))]).sort((a,b)=>a[1]-b[1]).slice(0,5).map(([id])=>id);}else a.nearby=[];}
 for(const c of countries)for(const b of [...(c.rivals||[]),...(c.friendly||[])])if(defs[b]&&b!==c.id)relation(w,c.id,b,defs);
w.startingFamilyVersion=SF?.VERSION||1;
migrateAges(w,countries);G?.ensureWorld(w,defs,(c,role)=>({...makePerson(w,c,r,{role},providers),loyalty:50,resentment:0}));D?.ensure(w,defs);M?.ensure(w,defs);OP?.ensure(w.actors[OP.ID]);for(const a of Object.values(w.actors))Land.ensure(a,defs[a.id],{ageProfile});return w;
}
function migrateAges(w,countries){
 if(!w||w.ageModelVersion===2)return w;
 for(const c of countries){const a=w.actors[c.id];if(!a)continue;if(!a.active&&!a.annexedBy&&!validRuler(c)){a.gold=0;a.knights=0;a.landOnly=true;}
  for(const p of [a.ruler,...(a.council||[]),a.house?.spouse,...(a.house?.children||[])].filter(Boolean)){
   const ap=ageProfile(p.ancestry);if(p.lifeProfileVersion===2)continue;p.lifeProfileVersion=2;
   if(ap.lifespanUnrecorded){p.limit=null;if(!p.ageMinimum&&p.ageBasis!=='recorded historical age'&&p.ageBasis!=='recorded minimum age')p.unknownAge=true}else if(ap.noNaturalDeath)p.limit=null;
   else if(ap.estimate&&p.limit!=null&&p.ageBasis==='simulated ancestry-relative age'){const local={seed:hash(p.id+'-'+p.ancestry)};p.limit=maxAge(rng(local),p.ancestry);if(p.role!=='Dynastic child'&&p.age<ap.adult)p.age=ap.adult;}
  }
  if(a.reigns===0&&a.ruler&&c.id.startsWith('the-tower-of-arghast'))Object.assign(a.ruler,{ageless:true,limit:null,unknownAge:true,magic:'Ageless while sustained in his plane'});
  if(a.reigns===0&&a.ruler&&c.id==='chamma-land-of-the-white-death'){Object.assign(a.ruler,{ancestry:'Dragon',age:Math.max(3000,a.ruler.age||0),ageMinimum:true,limit:null,ageless:true,immortalButAges:true,magic:'Chammadros, the dragon death forgot; rules since at least 3,000 years ago'})}
  if(a.reigns===0&&a.ruler&&c.id==='deiros-the-land-of-living-gods')a.ruler.magic='Primary Avatar of Sabran; the office is earned through trials';
 }
 w.ageModelVersion=2;return w
}
function reconcile(w,countries,providers){
 globalThis.AxranScope?.detachWorld(w);
 if(w&&!w.startingFamilyVersion){const changed=SF?.ensureExisting(w,countries,startingFamilyAPI(providers),rng(w));w.startingFamilyVersion=SF?.VERSION||1;if(changed)D?.ensure(w,Object.fromEntries(countries.map(c=>[c.id,c])));}
 if(w&&!w.governmentVersion){const defs=Object.fromEntries(countries.map(c=>[c.id,c]));G?.ensureWorld(w,defs,(c,role)=>({...makePerson(w,c,rng(w),{role},providers),loyalty:50,resentment:0}));}
 migrateAges(w,countries);migrateAncestryLabels(w,countries);
 if(w&&!w.mysteries)M?.ensure(w,Object.fromEntries(countries.map(c=>[c.id,c])));
 if(w&&!w.dynastyVersion)D?.ensure(w,Object.fromEntries(countries.map(c=>[c.id,c])));
 if(!w||!countries.some(c=>!w.actors[c.id]||validRuler(c)&&!w.actors[c.id].annexedBy&&(!w.actors[c.id].active||!w.actors[c.id].ruler)))return w;
 return create(countries,w.home,w.seed,providers,w);
}
function syncPlayer(w,home,s,defs,turn,recordChanges=false){
 const a=w.actors[home];if(!a)return;
 D?.syncLocal(w,home,s,defs,ageProfile);PM.reconcile(w,a,personalMountAPI,turn);Land.fill(w,a,defs[home],landAPI,turn);
 a.gold=s.gold;a.knights=s.knights;a.prestige=s.prestige;a.actionsLeft=s.actionsLeft;Road?.syncLocal(w,home,s);
 let fav=(s.orders||[]).map(o=>o.favour);if(fav.length)a.legitimacy=Math.round(fav.reduce((x,y)=>x+y,0)/fav.length);
 if(s.ruler){
   const changed=a.ruler&&a.ruler.name!==s.ruler.name;
   if(changed){
     a.former.push({...a.ruler,until:turn});
     a.ruler={...a.ruler,id:'p'+(++w.serial),name:s.ruler.name,age:s.ruler.age,traits:s.ruler.traits?.slice()||[],ancestry:s.ruler.ancestry||s.ruler.npc?.ancestry||a.ruler.ancestry,limit:null,memories:[],role:'ruler'};
     a.reigns++;
     if(tarwell(defs[home])&&s.ruler.name!=='Tarkalar Tarkalarson')a.naming='undecided';
   }else if(a.ruler){a.ruler.name=s.ruler.name;a.ruler.age=s.ruler.age;a.ruler.traits=s.ruler.traits?.slice()||a.ruler.traits;a.ruler.ancestry=s.ruler.ancestry||s.ruler.npc?.ancestry||a.ruler.ancestry;}
   if(a.ruler){if(s.ruler.gender!=null)a.ruler.gender=s.ruler.gender;else if(changed)delete a.ruler.gender;if(s.ruler.sex!=null)a.ruler.sex=s.ruler.sex;else if(changed)delete a.ruler.sex;}
 }
 if(a.ruler&&s.ruler){if(s.ruler.collectiveOffice){a.ruler.ancestry=null;delete a.ruler.animalForm;}else if(s.ruler.animalForm)a.ruler.animalForm=s.ruler.animalForm;else ensureAnimalForm(a.ruler,home);C?.syncPlayer(a.ruler,s.ruler);}M?.syncPlayer(w,home,s,defs);Equip?.syncLocal(w,home,s);
 for(const [id,x] of Object.entries(s.realms||{})){
  if(!defs[id]||id===home)continue;
  const k=key(home,id),old=w.ties[k];
  if(!old&&!x.known&&!x.ally&&!x.rival&&!x.pact)continue;
  const e=relation(w,home,id,defs,x.rel);
  if(recordChanges&&old&&(e.ally!==!!x.ally||e.pact!==(x.pact||null)||Math.abs(e.rel-x.rel)>=5)){
   const kind=x.ally&&!e.ally?'alliance':!x.ally&&e.ally?'broken alliance':x.pact!==e.pact?'marriage policy':x.rel>e.rel?'diplomatic improvement':'diplomatic grievance';
   const desc=kind+' between '+name(defs[home])+' and '+name(defs[id]);
   remember(w,turn,e,kind,desc);record(w,turn,home,kind,id,desc,true);
  }
  e.rel=x.rel;e.ally=!!x.ally;e.rival=!!x.rival;e.pact=x.pact||null;e.knowledge=!!x.known;
 }
}
function project(w,home,s,defs){
 Equip?.syncLocal(w,home,s);
 Road?.projectLocal(w,home,s);
 for(const e of Object.values(w.ties)){
  if(e.a!==home&&e.b!==home)continue;
  const id=e.a===home?e.b:e.a,x=s.realms[id];if(!x)continue;
  x.rel=e.rel;x.ally=e.ally;x.rival=e.rival;x.pact=e.pact;x.known=e.knowledge;
 }
 for(const [id,x] of Object.entries(s.realms||{})){const a=w.actors[id];if(a?.ruler){const next=a.ruler.name;if(x.ruler!==next||x.reigns!==a.reigns){x.ruler=next;x.reigns=a.reigns;x.lastChange=s.year;}}}
}
function eligibleKin(a){
 const list=[...(a.house?.children||[]),...(!a.house?.spouse&&a.ruler&&!a.ruler.ageless?[a.ruler]:[])];
 return list.filter(p=>p?.alive!==false&&!p.peaceHostage&&!p.partner&&!p.betrothed&&p.age>=Math.max(18,ageProfile(p.ancestry).adult));
}
function dynastyKin(a,id){return [a.ruler,a.house?.spouse,...(a.house?.children||[]),...(a.former||[])].find(p=>p?.id===id)}
function councilLink(a,p,q){a.courtLinks=a.courtLinks||{};const k=[p.id,q.id].sort().join('|');return a.courtLinks[k]||(a.courtLinks[k]={a:p.id,b:q.id,bond:0,grievance:0,last:0})}
function preferred(p){return p.traits.includes('Ambitious')?'pressure':p.traits.includes('Diligent')?'invest':p.traits.includes('Gregarious')?'festival':p.traits.includes('Wrathful')?'pressure':'council'}
// Army figures are game abstractions, not canon numerical orders of battle.
const UNIT_TYPES={
 levy:{name:'Infantry levy',cost:0,attack:1,defence:1,supply:0},
 spear:{name:'Disciplined spear companies',cost:8,attack:1.12,defence:1.38,supply:.012},
 knight:{name:'Professional knights',cost:12,attack:1.48,defence:1.22,supply:.032},
 ranged:{name:'Ranged companies',cost:8,attack:1.14,defence:1.37,supply:.016},
 cavalry:{name:'Mounted companies',cost:13,attack:1.52,defence:1.04,supply:.043},
 arcane:{name:'Arcane specialists',cost:18,attack:1.55,defence:1.42,supply:.055},
 beast:{name:'Exceptional war mounts',cost:16,attack:1.70,defence:1.06,supply:.058},
 aerial:{name:'Aerial knights',cost:18,attack:1.67,defence:1.17,supply:.063},
 construct:{name:'Construct companies',cost:17,attack:1.40,defence:1.62,supply:.045}
};
function armyProfile(c){
 const id=c.id,t=(c.notes||'')+' '+(c.export||''),p={title:'Local forces',description:'Chroniclers record no distinct military tradition; these are the forces currently mustered.',weights:{levy:67,spear:15,ranged:10,knight:8},allowed:['spear','knight','ranged','cavalry'],bonus:0};
 function set(title,description,weights,allowed,bonus=0){Object.assign(p,{title,description,weights,allowed,bonus})}
 if(/^darazoi/.test(id))set('Kohlschwarz Riders and standing army','Hobgoblin discipline, formidable cavalry, the Knights of the Black Oath and mercenary companies are documented.',{levy:15,spear:35,knight:20,cavalry:30},['spear','knight','ranged','cavalry'],.12);
 else if(/^sehlen/.test(id))set('Ancient Order of Waywalkers','The documented knightly order serves Apsu.',{levy:4,knight:82,cavalry:14},['knight','cavalry','spear'],.06);
 else if(/^deywek-tewteh/.test(id))set('Ceratopsian war mounts','Ancient elven clans breed dinosaurs, including ceratopsian war mounts.',{levy:22,ranged:25,spear:15,beast:38},['beast','ranged','spear','knight']);
 else if(/^suganda/.test(id))set('Giant insect cavalry','The three documented clans ride giant centipedes, termites and locusts.',{levy:34,spear:20,ranged:10,beast:36},['beast','spear','ranged']);
 else if(/^tuvia/.test(id))set('Aerial pegasus knights','The Unified Chivalric Order of the Pegasus has the largest proportion of aerial knights.',{levy:10,knight:28,aerial:62},['knight','aerial','ranged'],.05);
 else if(/^kotantyr/.test(id))set('Blackguard mounted orders','Griffins, engineered mounts and other magical mounts are documented.',{levy:15,knight:30,beast:32,aerial:23},['beast','aerial','knight','spear']);
 else if(/^gandra/.test(id))set('Spearhome companies','Traditional spear fighters and travelled mercenary companies.',{levy:16,spear:73,ranged:11},['spear','ranged','knight'],.04);
 else if(/^jinget/.test(id))set('Bloodmage knights','Magical knights and expensive spell scrolls are documented.',{levy:15,knight:42,arcane:43},['arcane','knight','spear']);
 else if(/^new-aluzare/.test(id))set('Elemental military industry','A small but mighty military employs elemental-infused equipment and machines.',{levy:15,spear:25,arcane:35,construct:25},['arcane','construct','spear','ranged'],.03);
 else if(/^subperro/.test(id))set('Dogland mounted order','The source describes halfling-scale mounts and giant dog and wolf breeding.',{levy:24,spear:26,cavalry:33,knight:17},['cavalry','knight','spear','ranged']);
 else if(/^kurvia/.test(id))set('Great Tribe companies','Ogre mercenaries and Remoraz are documented.',{levy:35,spear:35,beast:30},['spear','beast','ranged']);
 else if(/^virag/.test(id))set('Knights of the Blossom','Defensive military and powerful knighthoods.',{levy:15,knight:45,spear:30,ranged:10},['knight','spear','ranged','cavalry'],.04);
 else if(/^jorvurr/.test(id))set('Phoenix Corps','An elite mercenary corps associated with the Phoenix Academy.',{levy:15,spear:25,knight:38,arcane:22},['knight','arcane','spear','ranged']);
 else if(/^ingeralia/.test(id))set('Celestial Host','The source identifies knights and celestial-influenced goods.',{levy:20,spear:20,knight:45,arcane:15},['knight','spear','arcane','ranged']);
 else if(/^xeritalum/.test(id))set('Exsanguinary knights','The documented Exsanguinary knights capture magical creatures and harvest their blood.',{levy:25,spear:20,knight:45,arcane:10},['knight','spear','arcane','ranged']);
 else if(/^tarwell/.test(id))set('The Wheat Guard','Tarwell maintains a large prestigious professional force to safeguard its grain and peace.',{levy:25,spear:35,knight:30,ranged:10},['spear','knight','ranged','cavalry'],.04);
 else if(/^hygriva/.test(id))set('Sky Fang aerial scouts','The Skylords maintain the largest hippogriff roost in Axran and export aerial scouting expertise.',{levy:38,spear:24,ranged:18,aerial:20},['spear','ranged','aerial','knight']);
 else if(/^snowmore/.test(id))set('Winter knights of the round table','Winter fey knights and cold riders are documented.',{levy:10,knight:60,cavalry:30},['knight','cavalry','spear']);
 else if(/^southwall/.test(id))set('Hardy horse and knight companies','Hardy horses and knights are documented exports.',{levy:20,knight:42,cavalry:38},['knight','cavalry','spear','ranged']);
 else if(/^ronem/.test(id))set('Ensouled constructs','Constructs and soul gems are documented; military use here is a gameplay interpretation.',{levy:34,construct:40,spear:16,ranged:10},['construct','spear','ranged','knight']);
 else if(/^vrana/.test(id))set('Awakened constructs','The source describes awakened and potent constructs serving the realm.',{levy:34,construct:36,spear:20,ranged:10},['construct','spear','ranged','knight']);
 else if(/^tasivi/.test(id))set('Crimson Peaks defenders','Isolationist, militaristic stone giants are documented.',{levy:20,spear:50,knight:20,ranged:10},['spear','knight','ranged']);
 else if(/^delarr/.test(id))set('Knight Orders of Delarr','The source describes highly skilled, expensive mercenaries and knight orders.',{levy:22,spear:20,knight:45,cavalry:13},['spear','knight','cavalry','ranged'],.06);
 else if(/^oprana/.test(id))set('Ten Houses military','The Empire’s former large and well-trained forces are fractured among the Ten Houses.',{levy:25,spear:25,knight:35,cavalry:15},['spear','knight','cavalry','ranged'],.05);
 else if(/\b(standing arm(?:y|ies)|militari[sz]ed society|formidable cavalry|militaristic|militarist by nature|military prowess)\b/i.test(t))set('Standing military','Source establishes an organised military tradition.',{levy:30,spear:35,knight:25,cavalry:10},['spear','knight','cavalry','ranged'],.03);
 else if(/\b(magical knights|magical mounts|griffins|pegasuses|constructs and golems)\b/i.test(t))set('Specialist companies','Source indicates specialised magical or mounted forces; proportions are gameplay assumptions.',{levy:40,spear:20,knight:20,arcane:20},['spear','knight','arcane','cavalry']);
 else if(/\b(knights|mercenaries|mercenary soldiers)\b/i.test(c.export||''))set('Professional companies','Knights or mercenaries are a documented export.',{levy:34,spear:24,knight:30,ranged:12},['spear','knight','ranged','cavalry']);
 const unitNames={};
 if(/^darazoi/.test(id)){unitNames.cavalry='Kohlschwarz Riders';unitNames.spear='Hobgoblin standing companies';}
 if(/^sehlen/.test(id))unitNames.knight='Waywalker knights';
 if(/^deywek-tewteh/.test(id))unitNames.beast='Ceratopsian dinosaur war mounts';
 if(/^tuvia/.test(id))unitNames.aerial='Pegasus knights';
 if(/^kotantyr/.test(id)){unitNames.aerial='Griffin-mounted knights';unitNames.beast='Magical mounted companies';}
 if(/^gandra/.test(id))unitNames.spear='Spearhome fighters';
 if(/^jinget/.test(id))unitNames.arcane='Bloodmage knights';
 if(/^snowmore/.test(id))unitNames.cavalry='Cold riders';
 if(/^tarwell/.test(id))unitNames.knight='Wheat Guard';
 if(/^hygriva/.test(id))unitNames.aerial='Hippogriff scouts';
 if(/^xeritalum/.test(id))unitNames.knight='Exsanguinary knights';
 p.unitNames=unitNames;return p
}
function distributeArmy(total,weights){
 total=Math.max(0,Math.round(total||0));const sum=Object.values(weights).reduce((n,v)=>n+Math.max(0,v),0)||1;
 const parts=Object.entries(weights).map(([k,v])=>[k,total*Math.max(0,v)/sum]).sort((a,b)=>(b[1]%1)-(a[1]%1));
 const out=Object.fromEntries(Object.keys(UNIT_TYPES).map(k=>[k,0]));let used=0;
 for(const [k,n] of parts){if(k in out){out[k]=Math.floor(n);used+=out[k]}}
 for(let i=0;i<total-used;i++)out[parts[i%parts.length]?.[0]||'levy']++;
 return out
}
function armyData(a,c){
 const p=armyProfile(c||{id:a.id});const total=Math.max(0,Math.round(a.knights||0));if(!a.army||!a.army.units)a.army={units:distributeArmy(total,p.weights),commander:a.ruler?.id||null};
 const old=Object.values(a.army.units).reduce((n,v)=>n+Math.max(0,v||0),0);
 if(old!==total){if(old>total&&old>0)a.army.units=distributeArmy(total,a.army.units);else if(total>old){const extra=distributeArmy(total-old,p.weights);for(const [k,v] of Object.entries(extra))a.army.units[k]=(a.army.units[k]||0)+v}}
 if(![a.ruler,...(a.council||[])].some(x=>x?.id===a.army.commander&&x.alive!==false))a.army.commander=a.ruler?.id||null;
 Mount.ensure(a,c,a.army.units);return a.army
}
function armyCommander(a,c){const id=armyData(a,c).commander;return [a.ruler,...(a.council||[])].find(x=>x?.id===id&&!x.peaceHostage)||a.ruler}
function armyPower(a,c,attacking){const units=armyData(a,c).units,p=armyProfile(c||{id:a.id}),commander=armyCommander(a,c),skill=C&&commander?C.effective(commander,'martial'):commander?.skills?.martial||4;const ready=Math.max(.3,1-(a.mercenaryOut?.units||0)/Math.max(1,a.knights)),auxiliary=(a.mercenaryIn||[]).reduce((n,x)=>n+x.units,0);const guardian=a.id==='chamma-land-of-the-white-death'&&!attacking?130:0;return (Object.entries(units).reduce((n,[k,v])=>n+(UNIT_TYPES[k]?.[attacking?'attack':'defence']||1)*v*Mount.factor(a,c,units,k),0)*ready*Land.forceFactor(a)*PM.commandFactor(a,commander,attacking)+auxiliary+guardian)*(1+p.bonus+(!attacking?(realmTraditions(a.id)?.defence||0):0))*(1+skill*.045)}
function courtUpkeep(a){return PM.upkeep(a)+3+Math.min(4,Math.floor((holdingData(a).farm+holdingData(a).market+holdingData(a).fort+holdingData(a).academy)/5));}
function armyUpkeep(a,c){const u=armyData(a,c).units;return Math.max(0,Math.ceil(a.knights/14+Object.entries(u).reduce((n,[k,v])=>n+v*(UNIT_TYPES[k]?.supply||0),0))-(Trade?.upkeepDiscount(a)||0))}
function armySupply(a,c,base){const u=armyData(a,c).units;return Math.max(1,Math.round(base*(1+Math.min(.35,Object.entries(u).reduce((n,[k,v])=>n+v*(UNIT_TYPES[k]?.supply||0),0)/Math.max(1,a.knights)*5))))}
function armyTrain(w,id,k,defs,turn=w.turn){const a=w.actors[id],p=armyProfile(defs[id]),unit=UNIT_TYPES[k];if(!a?.active||!unit||!(p.allowed.includes(k)||Mount.total(a,k)>0))return {ok:false,why:'That military unit is not available here.'};const army=armyData(a,defs[id]);if(army.units.levy<4||a.gold<unit.cost)return {ok:false,why:'At least four infantry levies and sufficient gold are required.'};const qty=Math.min(8,army.units.levy);if(!Mount.canTrain(a,defs[id],army.units,k,qty))return {ok:false,why:'Spare compatible mounts are required. Breed or purchase stock first.'};army.units.levy-=qty;army.units[k]+=qty;a.gold-=unit.cost;const detail=name(defs[id])+' trained '+qty+' forces as '+(p.unitNames?.[k]||unit.name).toLowerCase()+'.';record(w,turn,id,'military training',null,detail,true);return {ok:true,detail}}
function assignCommander(w,id,pid,defs,turn=w.turn){const a=w.actors[id],p=[a?.ruler,...(a?.council||[])].find(x=>x?.id===pid&&x.alive!==false&&!x.peaceHostage);if(!p)return {ok:false,why:'That commander is unavailable.'};armyData(a,defs[id]).commander=pid;const detail=p.name+' took command of the forces of '+name(defs[id])+'.';record(w,turn,id,'command',null,detail,true);return {ok:true,detail}}
const HOLDINGS={farm:{name:'Agricultural estates',desc:'+2 gold per season at early levels; +1 at mature levels',cost:16},market:{name:'Market town',desc:'+1 gold per season; improves first export sale with diminishing returns',cost:18},fort:{name:'Fortification',desc:'+10% defender strength',cost:20},academy:{name:'Academy and archive',desc:'Improves annual court legitimacy',cost:16},mine:{name:'Mine works',desc:'+1 gold in seasonal mining royalties per level; limited to documented mineral districts',cost:20,max:3}};
function hasMiningDistrict(a){return !!a&&['maradan-the-crown-mountains','ladurwa-the-crown-of-goats','kren-the-gnawed-mountains','myrfevung-the-coldiron-bog','zwergerkin-free-holds','darazoi-the-wytchwood'].includes(a.id);}
function holdingData(a){const h=a.holdings||(a.holdings={farm:0,market:0,fort:0,academy:0});if(hasMiningDistrict(a)&&h.mine==null)h.mine=0;return h;}
function holdingLimit(a,k){return k==='mine'?(hasMiningDistrict(a)?3:0):5;}
function holdingCost(a,k){const h=holdingData(a);return HOLDINGS[k]&&holdingLimit(a,k)>0?Math.max(1,HOLDINGS[k].cost+(h[k]||0)*12-(Trade?.holdingDiscount(a,k)||0)-(realmTraditions(a.id)?.holding?.[k]||0)):Infinity;}
function buildHolding(w,id,k,defs,turn=w.turn,landDistrict=null){const a=w.actors[id],h=a&&holdingData(a),kind=HOLDINGS[k];if(!a?.active||!kind||!h)return {ok:false,why:'No buildable holding.'};if(!holdingLimit(a,k))return {ok:false,why:'No documented mineral district supports this holding.'};if(h[k]>=holdingLimit(a,k))return {ok:false,why:'This holding category is fully developed.'};const cost=holdingCost(a,k);if(a.gold<cost)return {ok:false,why:'Insufficient gold for construction.'};a.gold-=cost;Trade?.consumeHolding(a,k);h[k]++;a.prestige++;Land.onDevelopment(a,k,landDistrict);const detail=name(defs[id])+' developed '+kind.name+' (level '+h[k]+').';record(w,turn,id,'holding development',null,detail,true);return {ok:true,detail,cost};}
function grossTaxIncome(w,id){const a=w.actors[id];if(!a||!a.active)return 0;const h=holdingData(a),lands=Object.values(w.actors).filter(x=>x.id!==id&&x.annexedBy&&ownerId(w,x.id)===id).reduce((n,x)=>n+(x.landOnly?(x.landYield||0):3),0);return Math.round(12*(a.sizeFactor||1)*(id==='black-peaks'?.6:id==='chamma-land-of-the-white-death'?.65:1))+Math.min(3,h.farm)*2+Math.max(0,h.farm-3)+h.market+Math.min(12,lands)+traditionalIncome(w,id)+(hasMiningDistrict(a)?Math.min(3,h.mine||0):0);}
function taxIncome(w,id){const a=w.actors[id];return a?Land.tax(a,grossTaxIncome(w,id)):0;}
function exportRevenue(a,count){return tradeRevenue(count)+(count===0?Math.min(3,holdingData(a).market)*2+Math.max(0,holdingData(a).market-3):0);}
// Court intrigue follows actual political circumstances. It never creates a fictitious
// scandal about a source character; leverage must point to a simulated state or event.
const STALEMATE_CONTESTS={duel:{label:'Formal duel',skill:'martial'},march:{label:'Marching-band display',skill:'diplomacy'},dance:{label:'Ceremonial dance',skill:'diplomacy'},arms:{label:'Arms demonstration',skill:'martial'}};
function stalemateQuote(w,id,target,defs,turn=w.turn){
 const a=w.actors[id],b=w.actors[target],same=defs[id]?.stalemateGroup==='grand-stalemate'&&defs[target]?.stalemateGroup==='grand-stalemate';
 if(!same||id===target||!a?.active||!b?.active)return {ok:false,why:'Choose another independent Stalemate kingdom.'};
 if(a.gold<6||b.gold<3)return {ok:false,why:'Both courts must be able to fund the ceremony.'};
 if(turn-(a.lastStalemateContest??-99)<3||turn-(b.lastStalemateContest??-99)<3)return {ok:false,why:'The kingdoms need time before the next contest.'};
 return {ok:true}
}
function stalemateContest(w,id,target,kind,defs,turn=w.turn){
 const q=stalemateQuote(w,id,target,defs,turn),f=STALEMATE_CONTESTS[kind];if(!q.ok||!f)return {ok:false,why:q.why||'Unknown contest'};
 const a=w.actors[id],b=w.actors[target],edge=relation(w,id,target,defs);a.gold-=6;b.gold-=3;a.lastStalemateContest=b.lastStalemateContest=turn;
 const x=C?C.effective(a.ruler,f.skill):(a.ruler.skills?.[f.skill]||5),y=C?C.effective(b.ruler,f.skill):(b.ruler.skills?.[f.skill]||5),won=rng(w)()<Math.max(.18,Math.min(.82,.5+(x-y)*.045));
 const victor=won?a:b,loser=won?b:a;victor.prestige+=7;loser.prestige+=2;edge.rel=bounded(edge.rel+3);edge.grievance=bounded(edge.grievance-4);edge.rival=true;
 const detail=f.label+' at the contested triple border: '+name(defs[victor.id])+' prevailed over '+name(defs[loser.id])+' without territorial change.';
 record(w,turn,id,'Stalemate contest',target,detail,true);remember(w,turn,edge,'ceremonial rivalry',detail);privateMemory(a.ruler,turn,'Stalemate contest',detail);privateMemory(b.ruler,turn,'Stalemate contest',detail);
 return {ok:true,detail,victor:victor.id}
}
function dragonHoard(a){return a.hoard||(a.hoard={reserve:300,wrath:18,last:-99,history:[]})}
function hoardAction(w,id,kind,defs,turn=w.turn){
 const a=w.actors[id];if(id!=='chamma-land-of-the-white-death'||!a?.active)return {ok:false,why:'This court has no such dragon hoard.'};
 const h=dragonHoard(a);if(h.last===turn)return {ok:false,why:'The caretakers have already attended to the hoard this season.'};
 let detail='';if(kind==='tribute'&&a.gold>=8){a.gold-=8;h.reserve+=8;h.wrath=bounded(h.wrath-9);a.legitimacy=bounded(a.legitimacy+4);detail='The caretakers presented genuine new tribute to Chammadros.';}
 else if(kind==='refurbish'&&a.gold>=4){a.gold-=4;if(rng(w)()<.8){h.wrath=bounded(h.wrath-5);a.legitimacy=bounded(a.legitimacy+5);detail='The caretakers refurbished a forgotten item and presented it anew. Chammadros was pleased.';}else{h.wrath=bounded(h.wrath+12);a.unrest=bounded(a.unrest+6);detail='Chammadros recognized something about the refurbished item and grew suspicious.';}}
 else if(kind==='withdraw'&&h.reserve>=15){h.reserve-=15;a.gold+=15;h.wrath=bounded(h.wrath+12);a.unrest=bounded(a.unrest+(h.wrath>=65?8:2));detail='The caretakers drew 15 gold from the dragon’s existing hoard. His suspicion increased.';}
 else return {ok:false,why:'That hoard action is unaffordable or unavailable.'};
 h.last=turn;h.history.push({turn,detail});if(h.history.length>8)h.history.shift();record(w,turn,id,'dragon hoard',null,detail,true);return {ok:true,detail}
}
function mercenaryQuote(w,id,target,defs,turn=w.turn){
 const a=w.actors[id],b=w.actors[target],e=w.ties[key(id,target)],units=Math.min(20,Math.max(8,Math.floor((a?.knights||0)/4))),price=10+Math.floor(units*.6);
 const why=!a?.active||!b?.active||!has(a,'mercenary')||id===target?'No available mercenary court.':a.mercenaryOut?'A company is already under contract.':a.knights<20?'At least 20 forces are required.':a.overlord?'A subject cannot independently contract out forces.':e?.rival?'Rival relations prohibit this contract.':b.gold<price+5?'The patron cannot afford a retainer.':'';
 return {ok:!why,why,price,units}
}
function hireMercenaries(w,id,target,defs,turn=w.turn){
 const q=mercenaryQuote(w,id,target,defs,turn);if(!q.ok)return q;const a=w.actors[id],b=w.actors[target],e=relation(w,id,target,defs);
 b.gold-=q.price;a.gold+=q.price;a.mercenaryOut={target,units:q.units,until:turn+3};b.mercenaryIn=b.mercenaryIn||[];b.mercenaryIn.push({source:id,units:q.units,until:turn+3});e.rel=bounded(e.rel+4);e.knowledge=true;
 const detail=name(defs[id])+' contracted '+q.units+' mercenaries to '+name(defs[target])+' for three seasons and '+q.price+' gold. They are unavailable to defend their own realm while away.';
 remember(w,turn,e,'mercenary contract',detail);record(w,turn,id,'mercenary contract',target,detail,true);return {ok:true,detail}
}
function contractTick(w,defs,turn){for(const a of Object.values(w.actors)){const c=a.mercenaryOut;if(c&&c.until<=turn){delete a.mercenaryOut;record(w,turn,a.id,'mercenary return',c.target,name(defs[a.id])+'’s contracted companies completed their service and returned.',true)}if(a.mercenaryIn)a.mercenaryIn=a.mercenaryIn.filter(x=>x.until>turn);}}
function intrigueData(a){return a.intrigue||(a.intrigue={scheme:null,leverage:[],history:[],last:-99});}
function vulnerabilities(w,b,defs){
 const options=[];
 if(b.unrest>=30||b.legitimacy<40)options.push({kind:'divided court',detail:'The ruler’s court is divided: unrest '+b.unrest+', legitimacy '+b.legitimacy+'.'});
 if(b.gold<25)options.push({kind:'empty treasury',detail:'The treasury has only '+b.gold+' gold.'});
 const link=Object.values(b.courtLinks||{}).sort((x,y)=>y.grievance-x.grievance)[0];
 if(link?.grievance>=12){const p=b.council.find(x=>x.id===link.a),q=b.council.find(x=>x.id===link.b);if(p&&q)options.push({kind:'adviser quarrel',detail:p.name+' and '+q.name+' have a serious personal quarrel.'})}
 const courtier=b.council.filter(x=>x.loyalty<=33||x.resentment>=25).sort((a,b)=>a.loyalty-b.loyalty)[0];
 if(courtier)options.push({kind:'disaffected adviser',person:courtier.id,detail:courtier.name+' has grown dissatisfied with the ruler.'});
 const claim=D?.claimTargets(w,b.id,defs)||[];if(claim.length)options.push({kind:'foreign dynastic rights',detail:'The ruling house has a claim touching '+name(defs[claim[0]])+'.'});
 if(b.naming==='refused')options.push({kind:'disputed regnal name',detail:'The ruler has refused the expected regnal name.'});
 return options
}
function intrigueQuote(w,id,target,defs,turn=w.turn){
 const a=w.actors[id],b=w.actors[target],x=a&&intrigueData(a),e=w.ties[key(id,target)];
 const why=!a?.active||!b?.active||id===target?'Choose an independent living court.':(!e?.knowledge&&!a.nearby?.includes(target))?'Establish contact first.':x.scheme?'A scheme is already underway.':turn-x.last<4?'Your agents need time to regroup.':a.gold<12?'You need 12 gold.':'';
 return {ok:!why,why,cost:12}
}
function beginIntrigue(w,id,target,defs,turn=w.turn){
 const q=intrigueQuote(w,id,target,defs,turn);if(!q.ok)return q;
 const a=w.actors[id],b=w.actors[target],x=intrigueData(a);a.gold-=q.cost;
 x.scheme={target,ruler:a.ruler.id,targetRuler:b.ruler.id,started:turn,due:turn+2};x.last=turn;
 const detail='Agents of '+name(defs[id])+' began a quiet inquiry into the court of '+name(defs[target])+'.';
 x.history.push({turn,detail});if(x.history.length>10)x.history.shift();record(w,turn,id,'covert inquiry',target,detail,false);return {ok:true,detail}
}
function exploitIntrigue(w,id,index,defs,turn=w.turn){
 const a=w.actors[id],x=a&&intrigueData(a),l=x?.leverage[index],b=l&&w.actors[l.target];
 if(!l||l.used||turn>l.expires||!b?.active||b.ruler?.id!==l.ruler)return {ok:false,why:'That leverage is no longer relevant.'};
 const e=relation(w,id,b.id,defs),still=vulnerabilities(w,b,defs).some(v=>v.kind===l.kind);
 if(!still){l.used=true;return {ok:false,why:'The circumstances have changed; the information is stale.'};}
 l.used=true;const r=rng(w),strength=C?C.effective(a.ruler,'intrigue'):(a.ruler?.skills?.intrigue||5),defense=C?C.effective(b.ruler,'intrigue'):(b.ruler?.skills?.intrigue||5);
 const success=r()<Math.max(.20,Math.min(.85,.57+(strength-defense)*.045+(b.unrest>=40?.14:0)));
 let detail;
 if(success){e.rel=bounded(e.rel+5);e.grievance=bounded(e.grievance+7);e.knowledge=true;e.obligation={owedTo:id,owedBy:b.id,expires:turn+8,source:l.kind};a.prestige+=3;b.prestige=Math.max(0,b.prestige-2);detail=name(defs[id])+' used knowledge of '+l.kind+' to secure a diplomatic concession from '+name(defs[b.id])+'. The court remembers the favour owed.';}
 else{e.rel=bounded(e.rel-15);e.grievance=bounded(e.grievance+14);e.rival=e.rel<40||e.rival;detail=name(defs[b.id])+' rejected the demand and exposed '+name(defs[id])+'’s attempted manipulation. Relations worsened.';}
 remember(w,turn,e,'intrigue',detail);privateMemory(a.ruler,turn,'intrigue',detail);privateMemory(b.ruler,turn,'intrigue',detail);record(w,turn,id,'intrigue concession',b.id,detail,true);x.history.push({turn,detail});if(x.history.length>10)x.history.shift();
 if(b.id===w.home)w.notifications.push({turn,actor:id,kind:'intrigue',detail});if(id===w.home)w.notifications.push({turn,actor:b.id,kind:'intrigue',detail});return {ok:true,detail,success}
}
function callFavor(w,id,target,defs,turn=w.turn){
 const a=w.actors[id],b=w.actors[target],e=w.ties[key(id,target)],o=e?.obligation;
 if(!a?.active||!b?.active||o?.owedTo!==id||o.owedBy!==target||turn>o.expires)return {ok:false,why:'No current obligation owed to this court.'};
 delete e.obligation;
 const transfer=Math.min(12,Math.max(0,b.gold-5));b.gold-=transfer;a.gold+=transfer;e.rel=bounded(e.rel-5);
 const detail=name(defs[id])+' called in the obligation stemming from '+o.source+'. '+name(defs[target])+' provided '+transfer+' gold from its treasury.';
 remember(w,turn,e,'obligation',detail);record(w,turn,id,'favour called',target,detail,true);if(target===w.home)w.notifications.push({turn,actor:id,kind:'intrigue',detail});return {ok:true,detail,transfer}
}
function intrigueTick(w,defs,turn,r){
 for(const a of Object.values(w.actors)){
  if(!a.active||!a.intrigue)continue;const x=intrigueData(a),s=x.scheme;if(!s||turn<s.due)continue;
  x.scheme=null;const b=w.actors[s.target];if(!b?.active||a.ruler.id!==s.ruler||b.ruler.id!==s.targetRuler){const detail='The inquiry was abandoned after a change of ruler or sovereignty.';x.history.push({turn,detail});record(w,turn,a.id,'scheme interrupted',s.target,detail,false);continue}
  const strength=C?C.effective(a.ruler,'intrigue'):5,def=C?C.effective(b.ruler,'intrigue'):5,chance=Math.max(.22,Math.min(.86,.64+(strength-def)*.045)),options=vulnerabilities(w,b,defs);
  let detail;
  if(r()<chance&&options.length){const v=choose(r,options);x.leverage=x.leverage.filter(l=>!l.used&&turn<=l.expires&&!(l.target===b.id&&l.kind===v.kind));x.leverage.push({...v,target:b.id,ruler:b.ruler.id,found:turn,expires:turn+8,used:false});if(x.leverage.length>5)x.leverage.shift();detail='The inquiry found a genuine vulnerability in '+name(defs[b.id])+': '+v.detail;record(w,turn,a.id,'leverage discovered',b.id,detail,false);if(a.id===w.home)w.notifications.push({turn,actor:b.id,kind:'intrigue',detail});}
  else if(options.length&&r()<.30){const e=relation(w,a.id,b.id,defs);e.rel=bounded(e.rel-10);e.grievance=bounded(e.grievance+8);detail='The agents were discovered in '+name(defs[b.id])+'. Their inquiry caused an incident.';record(w,turn,a.id,'espionage exposed',b.id,detail,true);if(b.id===w.home||a.id===w.home)w.notifications.push({turn,actor:b.id===w.home?a.id:b.id,kind:'intrigue',detail});}
  else detail='Agents returned from '+name(defs[b.id])+' without usable leverage.';
  privateMemory(a.ruler,turn,'intrigue',detail);x.history.push({turn,detail});if(x.history.length>10)x.history.shift();
 }
}
function scores(a,r,turn){
 const w={council:2+(100-a.legitimacy)/18+a.unrest/13,trade:2+Math.max(0,65-a.gold)/12,drill:1.1+Math.max(0,60-a.knights)/16,festival:.8,tournament:.6,invest:1.2,envoy:1.4,pressure:.15,alliance:.8,betrothal:.65,wedding:.7};
 if(has(a,'mercantile')){w.trade+=2;w.invest+=2;w.envoy+=1}
 if(has(a,'defensive'))w.drill+=1.6;
 if(has(a,'isolationist')){w.envoy*=.23;w.alliance*=.3;w.betrothal*=.4;w.pressure*=.2;w.council+=1;}
 if(has(a,'militant')){w.drill+=1.7;w.pressure+=1.1;w.tournament+=.7;}
 if(has(a,'expansionist')||has(a,'reunification')){w.pressure+=3;w.envoy+=1;w.drill+=2.5;w.alliance+=.5}
 if(has(a,'overlord'))w.pressure+=2;
 if(has(a,'peaceful')){w.pressure*=.12;w.envoy+=.8;w.council+=.6;}
 if(has(a,'honourable'))w.pressure*=.65;
 if(has(a,'dishonourable'))w.pressure+=1;
 if(has(a,'devout'))w.festival+=1.25;
 if(trait(a,'Ambitious')){w.pressure+=1.2;w.tournament+=.9}
 if(trait(a,'Cautious')){w.pressure*=.45;w.council+=.7}
 if(trait(a,'Gregarious')){w.envoy+=.7;w.festival+=.8;w.betrothal+=.6}
 if(trait(a,'Diligent'))w.invest+=.9;
 if(trait(a,'Wrathful'))w.pressure+=1.1;
 if(trait(a,'Calm')||trait(a,'Just')){w.pressure*=.5;w.council+=.5;}
 if(a.gold>140){w.trade*=.12;w.invest+=4;w.festival+=1;w.drill+=1;}
 const forceCap=aiForceTarget(a);if(a.knights>forceCap)w.drill*=.10;
 if(a.gold<15)w.betrothal*=.5;
 if(a.legitimacy>85)w.council*=.25;
 if(a.gold<35){w.trade+=4;w.pressure*=.5}
 if(a.unrest>=50){w.council+=5;w.pressure*=.35}
 if(a.gold<8){w.envoy=0;w.pressure=0}
 if(a.gold<10){w.invest=0;w.tournament=0}if(!Object.keys(HOLDINGS).some(k=>(holdingData(a)[k]||0)<holdingLimit(a,k)&&a.gold>=holdingCost(a,k)))w.invest=0;
 if(a.gold<12)w.festival=0;
 if(a.gold<15){w.drill=0;w.wedding=0;}
 if(!eligibleKin(a).length)w.betrothal=0;
 const cautious=a.council.filter(p=>p.traits.includes('Cautious')||p.traits.includes('Calm')).length;
 if(cautious>1&&!trait(a,'Stubborn')&&!trait(a,'Ambitious'))w.pressure*=.5;
 if(a.council.some(p=>p.loyalty<25))w.council+=3;
 if(!a.overlord&&a.gold>=32&&a.knights>=35)w.war=has(a,'peaceful')?0:has(a,'expansionist')?5.5:has(a,'militant')?1.3:0;
 const initiative=w.envoy+w.pressure+w.alliance;
 if(a.profile.ambition.includes('ceremonial rivalry')&&a.gold>=6&&turn-(a.lastStalemateContest??-99)>=3)w.stalemateContest=4;
 if(a.id==='chamma-land-of-the-white-death'&&dragonHoard(a).last!==turn)w.hoard=a.gold<20?4:2;if(has(a,'mercenary')&&!a.mercenaryOut&&a.knights>=20)w.mercenary=a.gold<50?5:2;
 if(Faith)w.culture=Faith.score(a,turn);if(a.gold>=12&&!intrigueData(a).scheme&&turn-intrigueData(a).last>=4)w.intrigue=trait(a,'Deceitful')?1.8:trait(a,'Ambitious')?.85:has(a,'dishonourable')?.7:0;return C?C.weight(a,w):w;
}
function weighted(r,items){let x=r()*items.reduce((n,i)=>n+i[1],0);for(const [k,v] of items){x-=v;if(x<=0)return k}return items[items.length-1]?.[0]}
function aiForceTarget(a){const normal=(has(a,'expansionist')?220:has(a,'militant')?165:has(a,'defensive')?140:105)*(a.sizeFactor||1);return normal*(1+Math.min(1.45,Math.max(0,((a.gold||0)-150)/350)));}
function allianceLimit(a){
 const base=has(a,'expansionist')?3:has(a,'mercantile')?5:4;
 return base+((a.sizeFactor||1)>=1.5?1:0)
}
function sourceFriends(defs,a,b){return (defs[a]?.friendly||[]).includes(b)||(defs[b]?.friendly||[]).includes(a)}
function allianceCount(w,id){return Object.values(w.ties).filter(e=>e.ally&&(e.a===id||e.b===id)&&w.actors[e.a===id?e.b:e.a]?.active).length}
function roomForAlliance(w,a,b,defs,counts){
 if(!a?.active||!b?.active)return false;
 const special=sourceFriends(defs,a.id,b.id)?1:0,e=w.ties[key(a.id,b.id)];
 const kin=!!e?.pact&&e.pact!=='betrothed'?1:0;
 return (counts?counts[a.id]||0:allianceCount(w,a.id))<allianceLimit(a)+special+kin&&(counts?counts[b.id]||0:allianceCount(w,b.id))<allianceLimit(b)+special+kin;
}
// Determine whether a currently scored diplomatic move has any real candidate.
// This is a dry eligibility pass: no action, no cost and no random rolls.
function diplomaticAvailability(w,a,defs,home,options){
 const c=defs[a.id],set=new Set([...(c.rivals||[]),...(c.friendly||[]),...(a.nearby||[])]);
 const counts={};for(const e of Object.values(w.ties)){if(e.a===a.id||e.b===a.id)set.add(e.a===a.id?e.b:e.a);if(e.ally&&w.actors[e.a]?.active&&w.actors[e.b]?.active){counts[e.a]=(counts[e.a]||0)+1;counts[e.b]=(counts[e.b]||0)+1;}}
 const avail={envoy:false,pressure:false,alliance:false,betrothal:false,wedding:false};
 const hasKin=eligibleKin(a).length>0,now=w.turn,aWar=!!warFor(w,a.id),relCount=counts[a.id]||0;
 for(const id of set){
  const b=w.actors[id],e=w.ties[key(a.id,id)];if(!b?.active||id===a.id)continue;
  const rel=e?.rel??50,ally=!!e?.ally,rival=!!e?.rival,last=e?.lastTurn??0;
  if(id===home&&options.playerNoticesRemaining<=0)continue;
  const playerContact=id!==home||e?.knowledge;
  if((playerContact||a.nearby?.includes(id))&&rel<92&&now-last>=2&&!(e?.grievance>12&&has(a,'expansionist')&&!trait(a,'Just')&&!trait(a,'Cautious')))avail.envoy=true;
  if(playerContact&&!ally&&!aWar&&!warFor(w,id)&&rel<=60&&a.knights>=15&&(rival||has(a,'expansionist')||has(a,'overlord'))&&(!e||now-last>=4))avail.pressure=true;
  if(playerContact&&!ally&&!rival&&!e?.conflict&&rel>=58&&now-last>=2&&relCount<allianceLimit(a)+(sourceFriends(defs,a.id,id)?1:0)+((e?.pact&&e.pact!=='betrothed')?1:0)&&roomForAlliance(w,a,b,defs,counts))avail.alliance=true;
  if(playerContact&&ally&&!rival&&rel>=65&&!e?.pact&&hasKin&&now-last>=4&&(id===home?options.playerMarriageAvailable:eligibleKin(b).length>0))avail.betrothal=true;
  if(id!==home&&e?.pact==='betrothed'&&now-last>=2&&a.gold>=15&&b.gold>=15)avail.wedding=true;
  if(Object.values(avail).every(Boolean))break;
 }
 // Undiscovered commercial/diplomatic contacts for isolated unmapped courts.
 if(set.size<4&&!avail.envoy&&Object.keys(w.actors).some(id=>id!==a.id&&id!==home&&w.actors[id].active&&!set.has(id)))avail.envoy=true;
 return avail;
}
function targets(w,a,defs,r,kind,home){
 const c=defs[a.id],candidate=new Set([...(c.rivals||[]),...(c.friendly||[]),...(a.nearby||[])]);
 for(const e of Object.values(w.ties))if(e.a===a.id||e.b===a.id)candidate.add(e.a===a.id?e.b:e.a);
 // Potential contacts are commercial/diplomatic contacts, not inferred neighbours.
 const allowed=Object.keys(w.actors).filter(id=>id!==a.id&&w.actors[id].active&&id!==home);
 if(candidate.size<4&&allowed.length){for(let i=0;i<4;i++)candidate.add(choose(r,allowed));}
 const options=[];
 for(const id of candidate){const b=w.actors[id],existing=w.ties[key(a.id,id)];if(!b?.active||id===a.id)continue;
  const rel=existing?.rel??50,ally=existing?.ally??false,rival=existing?.rival??false;
  if(id===home&&!existing?.knowledge&&!(kind==='envoy'&&a.nearby?.includes(id)))continue;
  if(kind==='pressure'){
   if(ally||warFor(w,a.id)||warFor(w,id)||rel>60||a.knights<15||(!existing?.rival&&!has(a,'expansionist')&&!has(a,'overlord')))continue;
   if(existing&&w.turn-existing.lastTurn<4)continue;
   options.push([id,1+(60-rel)/15+(rival?3:0)+(a.knights>b.knights?1:0)]);
  }else if(kind==='wedding'){
   if(id===home||existing?.pact!=='betrothed'||w.turn-existing.lastTurn<2)continue;
   options.push([id,1]);
  }else if(kind==='betrothal'){
   if(!ally||rival||rel<65||existing?.pact||w.turn-(existing?.lastTurn??0)<4||(id!==home&&!eligibleKin(b).length))continue;
   options.push([id,1+(rel-65)/12]);
  }else if(kind==='alliance'){
   if(ally||rival||existing?.conflict||rel<58||w.turn-(existing?.lastTurn??0)<2||!roomForAlliance(w,a,b,defs))continue;
   options.push([id,1+(rel-55)/12]);
  }else{
   if(rel>=92||w.turn-(existing?.lastTurn??0)<2)continue;
   if(existing?.grievance>12&&has(a,'expansionist')&&!trait(a,'Just')&&!trait(a,'Cautious'))continue;
   options.push([id,1+(rival?.2:0)+(rel>=45&&rel<=75?1:0)+(existing?.knowledge?1.8:0)]);
  }
 }
 return options.length?weighted(r,options):null;
}
function act(w,a,kind,defs,r,home,options={}){
 if(a.actionsLeft<=0)return false;
 if(kind==='equipment'){const z=Equip?.ai(w,a,defs,{record,relation},w.turn,r);if(!z?.ok)return false;a.actionsLeft--;a.actionsTaken++;a.counts.equipment=(a.counts.equipment||0)+1;a.lastActions.push({kind:'personal equipment',target:null,detail:z.detail});if(a.lastActions.length>3)a.lastActions.shift();return true;}
 if(kind==='personalMount'){const res=PM.ai(w,a,defs,personalMountAPI,r,w.turn);if(!res.ok)return false;a.actionsLeft--;a.actionsTaken++;a.counts.personalMount=(a.counts.personalMount||0)+1;a.lastActions.push({kind:res.kind,target:null,detail:res.detail});if(a.lastActions.length>3)a.lastActions.shift();C?.courtAction(a,'council',w.turn);return true;}
 if(kind==='districtAffairs'){const res=Land.ai(w,a,defs,landAPI,w.turn);if(!res.ok)return false;a.actionsLeft--;a.actionsTaken++;a.counts.districtAffairs=(a.counts.districtAffairs||0)+1;a.lastActions.push({kind:'district affairs',target:null,detail:res.detail});if(a.lastActions.length>3)a.lastActions.shift();C?.courtAction(a,'council',w.turn);return true;}
 if(['roadRepair','roadJoin','roadBar'].includes(kind)){const z=Road?.aiAction(w,a,kind,defs,roadAPI(options.providers),w.turn);if(!z?.ok)return false;a.actionsLeft--;a.actionsTaken++;a.counts[kind]=(a.counts[kind]||0)+1;a.lastActions.push({kind,target:null,detail:z.detail});if(a.lastActions.length>3)a.lastActions.shift();return true;}
 if(kind==='demobilize'){
   const result=Budget?.demobilize(w,a,defs,budgetAPI,w.turn);
   if(!result?.ok)return false;
   a.actionsLeft--;a.actionsTaken++;a.counts.demobilization=(a.counts.demobilization||0)+1;
   a.lastActions.push({kind:'demobilization',target:null,detail:result.detail});
   if(a.lastActions.length>3)a.lastActions.shift();
   record(w,w.turn,a.id,'demobilization',null,result.detail,true);return true;
 }
 if(kind==='trade'&&Trade){
  const res=Trade.aiTrade(w,a.id,defs,options.providers,tradeAPI,w.turn,r,home);if(!res.ok)return false;
  a.actionsLeft--;a.actionsTaken++;a.counts[res.kind]=(a.counts[res.kind]||0)+1;
  a.lastActions.push({kind:res.kind,target:res.target||null,detail:res.detail});if(a.lastActions.length>3)a.lastActions.shift();
  C?.courtAction(a,'trade',w.turn);return true;
 }
 if(kind==='mounts'){const res=Mount.ai(w,a,defs,mountAPI,r,home,w.turn);if(!res.ok)return false;a.actionsLeft--;a.actionsTaken++;a.counts[res.kind]=(a.counts[res.kind]||0)+1;a.lastActions.push({kind:res.kind,target:res.target||null,detail:res.detail});C?.courtAction(a,'trade',w.turn);return true;}
 if(kind==='society'){
  if(!Soc)return false;const plan=Soc.choose(w,a,defs,r,w.turn);if(!plan)return false;
  const result=Soc.action(w,a.id,plan.kind,defs,w.turn,plan,{rng:r,record});
  if(!result.ok)return false;
  C?.courtAction(a,'council',w.turn);a.actionsLeft--;a.actionsTaken++;
  const summary=result.hidden?'private court affairs':'society '+plan.kind;
  a.counts[summary]=(a.counts[summary]||0)+1;
  if(result.hidden)w.counts[summary]=(w.counts[summary]||0)+1;
  a.lastActions.push({kind:summary,target:result.hidden?null:result.target,detail:result.hidden?'The ruler attended to private affairs.':result.detail});
  if(a.lastActions.length>3)a.lastActions.shift();return true;
 }
 if(A?.ACT[kind]){
  const plan=A.planAI(w,a,kind,defs,options.providers,activityAPI,w.turn,r,home,options.playerNoticesRemaining);if(!plan)return false;
  const res=A.start(w,a.id,kind,plan.dest,plan.mode,defs,options.providers,activityAPI,w.turn,r);if(!res.ok)return false;/* Named activity resolves Fracal qualification in the existing tournament action. */
  a.actionsLeft--;a.actionsTaken++;a.counts[kind]=(a.counts[kind]||0)+1;
  a.lastActions.push({kind,target:plan.dest,detail:res.detail});if(a.lastActions.length>3)a.lastActions.shift();
  if(plan.dest===home)options.playerNoticesRemaining--;return true;
 }
 let target=null,detail='',important=false;
 const c=defs[a.id],n=name(c);
 if(kind==='stalemateContest'){
   const opts=Object.keys(defs).filter(id=>id!==home&&stalemateQuote(w,a.id,id,defs,w.turn).ok);if(!opts.length)return false;target=choose(r,opts);const res=stalemateContest(w,a.id,target,choose(r,Object.keys(STALEMATE_CONTESTS)),defs,w.turn);if(!res.ok)return false;detail=res.detail;kind='Stalemate contest';
 }else if(kind==='hoard'){
   const h=dragonHoard(a),k=a.gold<20&&h.reserve>=15?'withdraw':h.wrath>40&&a.gold>=8?'tribute':'refurbish',res=hoardAction(w,a.id,k,defs,w.turn);if(!res.ok)return false;detail=res.detail;kind='dragon hoard';
 }else if(kind==='mercenary'){
   const nearby=[...(a.nearby||[]),...(c.friendly||[])].filter(id=>id!==home&&mercenaryQuote(w,a.id,id,defs,w.turn).ok);if(!nearby.length)return false;target=choose(r,nearby);const res=hireMercenaries(w,a.id,target,defs,w.turn);if(!res.ok)return false;detail=res.detail;kind='mercenary contract';
 }else if(kind==='intrigue'){
   const obligation=Object.values(w.ties).find(e=>e.obligation?.owedTo===a.id&&e.obligation.owedBy!==home&&e.obligation.expires>=w.turn);if(obligation){const res=callFavor(w,a.id,obligation.obligation.owedBy,defs,w.turn);if(res.ok){a.actionsLeft--;a.actionsTaken++;a.counts['favour called']=(a.counts['favour called']||0)+1;a.lastActions.push({kind:'favour called',detail:res.detail});return true}}
   const x=intrigueData(a),i=x.leverage.findIndex(l=>!l.used&&l.expires>=w.turn&&l.target!==home);
   if(i>=0){const res=exploitIntrigue(w,a.id,i,defs,w.turn);if(!res.ok)return false;detail=res.detail;kind='intrigue concession';}
   else{const options2=[...(a.nearby||[]),...(c.rivals||[])].filter(id=>id!==home&&intrigueQuote(w,a.id,id,defs,w.turn).ok);if(!options2.length)return false;target=choose(r,options2);const res=beginIntrigue(w,a.id,target,defs,w.turn);if(!res.ok)return false;detail=res.detail;kind='covert inquiry';}
 }else if(kind==='war'){
   if(!options.providers||a.overlord||warFor(w,a.id)||a.gold<30)return false;
   const contacts=new Set([...(a.nearby||[]),...(c.rivals||[]),...(D?.claimTargets(w,a.id,defs)||[])]), candidates=[];
   for(const id of contacts){const b=w.actors[id];if(!b?.active||id===a.id||warFor(w,id)||b.overlord||a.knights<b.knights*(has(a,'expansionist')?.92:1.12))continue;const e=w.ties[key(a.id,id)],L=logistics(w,a.id,id,options.providers);if(e?.ally||L.distance>2600||(!has(a,'expansionist')&&!e?.rival&&!D?.claimBasis(w,a.id,id,defs))||id===home&&options.playerNoticesRemaining<=0)continue;const goal=has(a,'expansionist')&&L.distance<2000&&a.knights>b.knights*1.15?'conquest':has(a,'expansionist')?'vassalize':'tribute';const q=warQuote(w,a.id,id,defs,options.providers,goal,w.turn);const basis=claimBasis(w,a.id,id,defs);if((q.ok||!basis&&q.why.startsWith('Establish'))&&a.gold>=q.cost+8)candidates.push({id,goal,L,basis,weight:Math.max(.1,1+(basis?4:0)+(e?.rival?3:0)+(a.knights/(Math.max(1,b.knights))-1)*2)});}
   if(!candidates.length)return false;
   const pickId=weighted(r,candidates.map(z=>[z.id,z.weight]));const pick=candidates.find(z=>z.id===pickId);target=pick.id;
   if(!pick.basis){const res=pressClaim(w,a.id,target,defs,w.turn);if(!res.ok)return false;detail=n+' registered a claim against '+name(defs[target])+'.';kind='claim';}
   else {const res=beginWar(w,a.id,target,defs,options.providers,pick.goal,w.turn);if(!res.ok)return false;detail=res.detail;kind='war declaration';}
   important=true;if(target===home)options.playerNoticesRemaining--;
 }else if(['envoy','pressure','alliance','betrothal','wedding'].includes(kind)){
   target=targets(w,a,defs,r,kind,home);
   if(!target)return false;
   if(target===home&&(options.playerNoticesRemaining<=0||(kind==='betrothal'&&!options.playerMarriageAvailable)))return false;
   const b=w.actors[target],e=relation(w,a.id,target,defs),m=name(defs[target]);
   e.knowledge=true;
   const constitutionalReview=G?.treatyReview(w,a,b,e,kind,defs,w.turn);
   if(constitutionalReview&&!constitutionalReview.ok){a.actionsLeft--;a.actionsTaken++;a.counts['formal negotiation']=(a.counts['formal negotiation']||0)+1;a.lastActions.push({kind:'formal negotiation',target,detail:constitutionalReview.detail});remember(w,w.turn,e,'formal negotiation',constitutionalReview.detail);record(w,w.turn,a.id,'formal negotiation',target,constitutionalReview.detail,target===home);if(target===home&&options.playerNoticesRemaining>0){options.playerNoticesRemaining--;w.notifications.push({turn:w.turn,actor:a.id,kind:'envoy',detail:constitutionalReview.detail});}return true;}
   if(kind==='envoy'){
     if(a.gold<8)return false;a.gold-=8;e.rel=bounded(e.rel+6+Math.floor(r()*5)+(C?Math.max(-2,Math.min(2,Math.trunc((C.effective(a.ruler,'diplomacy')-5)/3))):0));if(e.rel>=55)e.rival=false;detail=n+' sent envoys to '+m+'. Relations improved.';if(e.conflict&&r()<.35){e.conflict=null;e.grievance=bounded(e.grievance-10);detail=n+' and '+m+' negotiated an end to their hostilities.';record(w,w.turn,a.id,'settlement',target,detail,true);}
   }else if(kind==='pressure'){
     const logistical=options.providers?logistics(w,a.id,target,options.providers):{cost:8,efficiency:1};const pressureCost=Math.max(5,Math.round(logistical.cost*.68));
     if(a.gold<pressureCost||a.knights<15)return false;
     a.gold-=pressureCost;a.knights=Math.max(0,a.knights-1);e.rel=bounded(e.rel-9);e.grievance=bounded(e.grievance+8);e.rival=e.rival||e.rel<35;detail=n+' pressed a demand on '+m+'.';important=true;a.lastPressure=w.turn;
     if(target!==home){
      b.unrest=bounded(b.unrest+2);b.legitimacy=bounded(b.legitimacy-1);
      if(!e.conflict&&e.rival&&e.grievance>=24&&(has(a,'expansionist')||has(a,'militant'))){e.conflict={initiator:a.id,target,started:w.turn,score:0};detail=n+' escalated a longstanding rivalry with '+m+' into open hostilities.';record(w,w.turn,a.id,'hostilities',target,detail,true);}
      if(e.conflict){
       const strength=a.knights*logistical.efficiency;const force=strength/(Math.max(1,strength+b.knights)),prob=Math.max(.1,Math.min(.9,force+((C?C.effective(a.ruler,'martial'):a.ruler.skills.martial)-(C?C.effective(b.ruler,'martial'):b.ruler.skills.martial))*.025));
       if(r()<prob){e.conflict.score+=a.id===e.conflict.initiator?1:-1;b.knights=Math.max(0,b.knights-3);b.gold=Math.max(0,b.gold-5);a.prestige+=2;detail=n+' prevailed in a clash with '+m+'.';}
       else{e.conflict.score+=a.id===e.conflict.initiator?-1:1;a.knights=Math.max(0,a.knights-3);a.prestige=Math.max(0,a.prestige-2);detail=n+' was rebuffed by '+m+' during their hostilities.';}
       if(Math.abs(e.conflict.score)>=3||w.turn-e.conflict.started>=12){const winner=e.conflict.score>=0?w.actors[e.conflict.initiator]:w.actors[e.conflict.target],loser=winner===a?b:a;const indemnity=Math.min(10,loser.gold);loser.gold-=indemnity;winner.gold+=indemnity;e.conflict=null;e.grievance=bounded(e.grievance-12);record(w,w.turn,winner.id,'settlement',loser.id,name(defs[winner.id])+' secured a settlement with '+name(defs[loser.id])+'.',true);}
      }
      const ally=Object.values(w.ties).find(x=>x.ally&&(x.a===target||x.b===target)&&(x.a!==a.id&&x.b!==a.id));
      if(ally&&r()<.25){const third=ally.a===target?ally.b:ally.a;if(third!==home){const response=relation(w,third,a.id,defs);response.rel=bounded(response.rel-4);remember(w,w.turn,response,'solidarity',name(defs[third])+' criticised the demand against its ally '+m+'.');}}
     }
     if(options.providers&&e.rival&&e.grievance>=24&&!a.overlord&&!warFor(w,a.id)&&!warFor(w,b.id)&&(has(a,'expansionist')||has(a,'militant'))&&a.knights>=Math.max(22,b.knights*1.12)&&a.gold>=22&&r()<.28){
      const L=logistics(w,a.id,target,options.providers),goal=has(a,'expansionist')&&L.distance<2000&&a.knights>b.knights*1.15?'conquest':has(a,'expansionist')?'vassalize':'tribute';
      const begun=beginWar(w,a.id,target,defs,options.providers,goal,w.turn);if(begun.ok){detail=begun.detail;important=true;}
     }
   }else if(kind==='wedding'){
     if(a.gold<15||b.gold<15)return false;
     const ma=e.marriage?.people?.[a.id],mb=e.marriage?.people?.[b.id],pa=ma?dynastyKin(a,ma):null,pb=mb?dynastyKin(b,mb):null;
     if(!pa||!pb||!pa.alive||!pb.alive){e.pact=null;e.marriage=null;return false}
     a.gold-=15;b.gold-=15;e.pact='married';e.rel=bounded(e.rel+10);a.prestige+=5;b.prestige+=5;
     pa.partner=pb.id;pb.partner=pa.id;delete pa.betrothed;delete pb.betrothed;
     if(pa===a.ruler)a.house.spouse={...pb,foreign:true,partner:pa.id};
     if(pb===b.ruler)b.house.spouse={...pa,foreign:true,partner:pb.id};
     D?.linkMarriage(w,a,b,pa,pb,defs);
     detail=pa.name+' of '+n+' and '+pb.name+' of '+m+' celebrated their marriage.';important=true;
     privateMemory(pa,w.turn,'marriage',detail);privateMemory(pb,w.turn,'marriage',detail);
   }else if(kind==='betrothal'){
     if(target===home){detail=n+' offered a marriage tie to '+m+'.';important=true;}
     else if(r()<.55){const pa=choose(r,eligibleKin(a)),pb=choose(r,eligibleKin(b));if(!pa||!pb)return false;e.marriage={people:{[a.id]:pa.id,[b.id]:pb.id},names:{[a.id]:pa.name,[b.id]:pb.name},turn:w.turn};pa.betrothed=pb.id;pb.betrothed=pa.id;e.pact='betrothed';e.rel=bounded(e.rel+6);detail=pa.name+' of '+n+' and '+pb.name+' of '+m+' agreed a betrothal.';important=true;privateMemory(pa,w.turn,'betrothal',detail);privateMemory(pb,w.turn,'betrothal',detail);}
     else{detail=m+' declined a marriage tie with '+n+'.';e.rel=bounded(e.rel-2);}
   }else{
     const accept=target!==home&&r()<Math.min(.85,.35+(e.rel-55)/50+((has(b,'isolationist'))?-.2:0));
     if(target===home){detail=n+' proposed an alliance to '+m+'.';important=true;}
     else if(accept){e.ally=true;e.rival=false;e.rel=bounded(e.rel+8);a.prestige+=3;b.prestige+=3;detail=n+' and '+m+' entered an alliance.';important=true;}
     else{e.rel=bounded(e.rel-3);detail=m+' declined '+n+'’s alliance proposal.';}
   }
   Faith?.afterDiplomacy(w,a,b,e,kind,defs);if(kind==='envoy'&&Soc)e.rel=bounded(e.rel+Soc.diplomacyBonus(w,a,b));remember(w,w.turn,e,kind,detail);
   if(target===home){options.playerNoticesRemaining--;w.notifications.push({turn:w.turn,actor:a.id,kind,detail});}
 }else if(kind==='culture'){
   if(a.gold<10)return false;const chosen=Faith.choose(w,a,defs,r,w.turn),res=Faith.action(w,a.id,chosen.kind,defs,w.turn,chosen.target);if(!res.ok)return false;target=chosen.target;detail=res.detail;important=!!target;
 }else if(kind==='recover'){
   if(!C||a.gold<4)return false;a.gold-=4;detail=n+' allowed its ruler a period of recuperation.';
 }else if(kind==='council'){
   a.legitimacy=bounded(a.legitimacy+3);a.unrest=bounded(a.unrest-3);for(const p of a.council)p.loyalty=bounded(p.loyalty+2);
   detail=n+' heard its council.';
 }else if(kind==='trade'){
   const sold=a.lastActions.filter(x=>x.kind==='trade').length;a.gold+=exportRevenue(a,sold);detail=n+' sold its exports.';
 }else if(kind==='drill'){
   if(a.gold<15)return false;a.gold-=15;a.knights+=6;armyData(a,c);const commander=[a.ruler,...a.council].filter(Boolean).sort((u,v)=>(v.skills?.martial||0)-(u.skills?.martial||0))[0];if(commander)armyData(a,c).commander=commander.id;detail=n+' mustered its forces.';
 }else if(kind==='festival'){
   if(a.gold<12)return false;a.gold-=12;a.prestige+=2;a.legitimacy=bounded(a.legitimacy+2);detail=n+' held a festival for its court.';
 }else if(kind==='tournament'){
   if(a.gold<10)return false;a.gold-=10;a.prestige+=6;detail=n+' held a public contest.';
 }else if(kind==='invest'){
   const h=holdingData(a),options=Object.keys(HOLDINGS).filter(k=>(h[k]||0)<holdingLimit(a,k)&&holdingCost(a,k)<=a.gold).map(k=>[k,1+(k==='farm'&&has(a,'agrarian')?2:0)+(k==='market'&&has(a,'mercantile')?2:0)+(k==='fort'&&(has(a,'defensive')||has(a,'militant'))?2:0)+(k==='academy'&&has(a,'arcane')?2:0)+(k==='mine'&&hasMiningDistrict(a)?2:0)+(k==='mine'&&a.dynasty?.ambition?.kind==='mines'?4:0)]);if(!options.length)return false;const built=buildHolding(w,a.id,weighted(r,options),defs,w.turn);if(!built.ok)return false;a.legitimacy=bounded(a.legitimacy+1);a.unrest=bounded(a.unrest-1);detail=built.detail;kind='holding development';
 }else return false;
 C?.courtAction(a,kind,w.turn);
 a.actionsLeft--;a.actionsTaken++;a.counts[kind]=(a.counts[kind]||0)+1;a.lastActions.push({kind,target,detail});
 if(a.lastActions.length>3)a.lastActions.shift();
 // Full action totals persist; only outward/meaningful actions enter the chronicle.
 if(!['claim','war declaration','holding development','covert inquiry','intrigue concession','dragon hoard','mercenary contract','Stalemate contest'].includes(kind)){if(target||important)record(w,w.turn,a.id,kind,target,detail,important);else w.counts[kind]=(w.counts[kind]||0)+1;}
 return true;
}
function newRuler(w,a,c,defs,r,providers,reason){
 const choice=Special.handles(c)?Special.choose(w,a,c,{ageProfile,record},r):D?.chooseHeir(w,a,c,ageProfile);
 const old=a.ruler;if(old){old.alive=/retired|lottery|regular selection|rotation|formal challenge|caretaker|conceded the ducal title/.test(reason);a.former.push({...old,until:w.turn});}
 const label=c.succession?.lore?String(c.succession.label):G?.profile(c).title||String(c.succession?.label||'Heir'),mode=G?.mode(c)||D?.law(c);
 // Council/lottery regimes do not inherit by blood. The existing court supplies actual candidates.
 let next=choice?D.transferHeir(w,a,choice,defs,record):null;
 if(!next&&!Special.handles(c)&&mode==='elective'&&a.council.length)next=G?.pickSuccessor(a,c,ageProfile,r)||a.council.slice().sort((x,y)=>y.loyalty-x.loyalty)[0];
 if(next){const councillor=a.council.some(x=>x.id===next.id),seatRole=next.role;a.council=a.council.filter(x=>x.id!==next.id);next={...next,role:'ruler'};if(councillor||a.council.length<(G?.councilRoles(c).length||3))a.council.push({...makePerson(w,c,r,{role:councillor?seatRole:'Council adviser'},providers),loyalty:50,resentment:0});}
 else next=makePerson(w,c,r,{role:'ruler'},providers);
 if(/lottery/i.test(label)){next.name='Figurehead nobles drawn by lot';}
 a.ruler=next;a.reigns++;if(/lottery/i.test(label)){a.figures=Array.from({length:3},()=>makePerson(w,c,r,{role:'Ceremonial noble'},providers));}a.legitimacy=bounded(a.legitimacy-7);a.unrest=bounded(a.unrest+3);
 if(tarwell(c)){a.naming=trait(a,'Proud')&&r()<.45?'refused':'accepted';if(a.naming==='accepted'){a.ruler.birthName=a.ruler.name;a.ruler.name=a.regnalName;}else{a.unrest=bounded(a.unrest+8);}}
 D?.succession(w,a,c,old,next,choice,defs,record,ageProfile);G?.afterSuccession(w,a,c,old,next,record);PM.reconcile(w,a,personalMountAPI,w.turn);Land.fill(w,a,c,landAPI,w.turn);Special.after(w,a,c,next,choice,record);Special.retainFormer(w,a,c,old,reason);Special.prune(w,a,c,role=>({...makePerson(w,c,r,{role},providers),loyalty:50,resentment:0}));
 record(w,w.turn,a.id,'succession',null,name(c)+': '+next.name+' succeeded '+(old?.name||'the previous ruler')+' ('+label+').',true);
}
function reviewDiplomaticTies(w,defs,home){
 for(const e of Object.values(w.ties)){
  const a=w.actors[e.a],b=w.actors[e.b];if(!a?.active||!b?.active)continue;
  // A dead heir must not block a new betrothal forever. The player's local
  // marriage adapter separately controls player family members.
  if(e.pact==='betrothed'&&a.id!==home&&b.id!==home){
   const pa=dynastyKin(a,e.marriage?.people?.[a.id]),pb=dynastyKin(b,e.marriage?.people?.[b.id]);
   if(!pa||!pb||pa.alive===false||pb.alive===false){
    if(pa)delete pa.betrothed;if(pb)delete pb.betrothed;
    e.pact=null;e.marriage=null;
    const detail='A promised marriage between '+name(defs[a.id])+' and '+name(defs[b.id])+' lapsed because its participants are no longer available.';
    remember(w,w.turn,e,'betrothal lapsed',detail);record(w,w.turn,a.id,'betrothal lapsed',b.id,detail,true);
   }
  }
  if(!e.ally||sourceFriends(defs,a.id,b.id)||e.pact==='married'||e.pact==='family tie')continue;
  const idle=w.turn-(e.lastTurn||0);
  // Formal ties can persist for generations through commerce, visits or kin.
  // Inactive ordinary pacts weaken; a real conflicting current claim can
  // further strain an alliance without inventing an enemy or an event.
  const claim=(has(a,'expansionist')&&claimBasis(w,a.id,b.id,defs))||(has(b,'expansionist')&&claimBasis(w,b.id,a.id,defs));
  const old=e.rel;
  if(idle>=12)e.rel=bounded(e.rel-3);
  if(idle>=8&&(claim||e.historicalRival&&e.grievance>=18))e.rel=bounded(e.rel-4);
  if(e.rel<58&&old>=58||e.rel<58&&idle>=12){
   e.ally=false;
   const detail=name(defs[a.id])+' and '+name(defs[b.id])+' allowed an unused or strained ordinary alliance to lapse.';
   remember(w,w.turn,e,'alliance lapsed',detail);record(w,w.turn,a.id,'alliance lapsed',b.id,detail,true);
   if([a.id,b.id].includes(home))w.notifications.push({turn:w.turn,actor:a.id===home?b.id:a.id,kind:'envoy',detail});
  }
 }
}
function year(w,defs,home,r,providers){
 reviewDiplomaticTies(w,defs,home);
 for(const e of Object.values(w.ties)){
  if(e.ally||!e.historicalRival||w.turn-e.lastTurn<4)continue;
  const a=w.actors[e.a],b=w.actors[e.b];if(!a?.active||!b?.active)continue;
  const pressure=(has(a,'expansionist')||has(b,'expansionist')||e.grievance>=12);
  if(pressure&&e.rel>38){e.rel=bounded(e.rel-2-Math.floor(e.grievance/18));if(e.rel<45)e.rival=true;}
 }
 for(const [id,a] of Object.entries(w.actors)){
  if(!a.active||id===home)continue;
  const c=defs[id],p=a.ruler;
  if(p.immortalButAges||!p.ageless&&!ageProfile(p.ancestry).noNaturalDeath)p.age++;
  if(p.regency&&p.age>=Math.max(18,ageProfile(p.ancestry).adult))p.regency=false;
  if(a.house){for(const kin of [a.house.spouse,...a.house.children].filter(Boolean)){if(!kin.foreign&&!ageProfile(kin.ancestry).noNaturalDeath)kin.age++;if(kin.limit!=null&&kin.age>=kin.limit)kin.alive=false;}if(a.house.spouse?.alive===false)a.house.spouse=null;a.house.children=a.house.children.filter(k=>k.alive!==false);a.house.heir=a.house.children.slice().sort((x,y)=>y.age-x.age)[0]?.id||null;const ap=ageProfile(p.ancestry);if(a.house.spouse&&a.house.children.length<4&&!p.ageless&&!ap.noNaturalDeath&&!ap.lifespanUnrecorded&&p.age<ap.old&&r()<Math.max(.025,.25*35/Math.max(35,(ap.middle||35)))){const child=makePerson(w,c,r,{role:'Dynastic child',ancestry:childAncestry(p.ancestry,a.house.spouse.ancestry,r),age:0},providers);M?.inherit(child,[p,a.house.spouse],w.turn);a.house.children.push(child);if(G?.twinInfo(c)&&a.house.children.length<4){child.twinGroup='twins-'+child.id;const twin=makePerson(w,c,r,{role:'Dynastic child',ancestry:child.ancestry,age:0},providers);twin.twinGroup=child.twinGroup;M?.inherit(twin,[p,a.house.spouse],w.turn);a.house.children.push(twin);record(w,w.turn,id,'birth',null,'Twin '+twin.name+' joined '+child.name+' in the ruling house.',true);}if(!a.house.heir)a.house.heir=child.id;record(w,w.turn,id,'birth',null,'A child, '+child.name+', was born to the ruling house of '+name(c)+'.');}}
  D?.recordChildren(w,a,defs);
  for(const m of a.council){if(!ageProfile(m.ancestry).noNaturalDeath)m.age++;if(m.limit!=null&&m.age>=m.limit){m.alive=false;a.former.push({...m,until:w.turn});const i=a.council.indexOf(m);a.council[i]={...makePerson(w,c,r,{role:m.role},providers),loyalty:50,resentment:0};}}
  if(presaka(c)&&r()<.18){const visitor=a.council.find(m=>m.limit!=null);if(visitor){const bonus=1+Math.floor(r()*8);visitor.age+=bonus;privateMemory(visitor,w.turn,'age magic','Exposure to a shifting age-effect added '+bonus+' years.');record(w,w.turn,id,'age magic',null,visitor.name+' aged '+bonus+' extra years during a magical incident in Presaka.',true);}}
  G?.annual(w,a,c,record);const challenge=Special.annual(w,a,c,{ageProfile,record},r);if(challenge){newRuler(w,a,c,defs,r,providers,challenge.reason);continue;}const due=G?.termDue(a,c,w.turn);
  if(!due&&(p.ageless||G&&!G.canOrdinaryAge(a,c)))continue;
  let why='';
  if(due)why=G?.mode(c)==='lottery'?'lottery':'regular selection';
  else if(/lottery/i.test(c.succession?.label||''))why='lottery';
  else if(p.limit!=null&&p.age>=p.limit)why='age';
  else if(id==='kulvarian-bastion'&&p.age>=Math.round((ageProfile(p.ancestry).old??65)*1.2))why='retired';
  else if(!ageProfile(p.ancestry).noNaturalDeath&&r()<.007+(C?C.mortality(p):0))why='illness';
  if(why)newRuler(w,a,c,defs,r,providers,why);
 }
}
function applyRegnalName(w,home,accept,defs,turn){
 const a=w.actors[home];if(!a?.regnalName||a.naming==='accepted')return false;
 a.naming=accept?'accepted':'refused';
 if(accept){a.ruler.birthName=a.ruler.birthName||a.ruler.name;a.ruler.name=a.regnalName;a.legitimacy=bounded(a.legitimacy+8);a.unrest=bounded(a.unrest-10);}
 else{a.unrest=bounded(a.unrest+5);a.legitimacy=bounded(a.legitimacy-5);}
 record(w,turn,home,'regnal name',null,a.ruler.name+(accept?' adopted the traditional regnal name of Tarwell.':' refused the traditional regnal name of Tarwell.'),true);return true;
}
// Realm claims, campaigns and landed obligations. Original map IDs never change;
// legal ownership is recorded separately, so territorial conquest can be reversed.
function political(w){
 w.wars=w.wars||[];w.claims=w.claims||{};w.warSerial=w.warSerial||0;
 return w;
}
function territoryRule(c){
 if(!c||validRuler(c))return null;
 const id=c.id||'';
 if(id.startsWith('mt-cerna'))return {kind:'Monster domain',danger:4,yield:0,note:'Mated Magicbane Bandersnatches occupy the mountain.'};
 if(id.startsWith('lichfall'))return {kind:'Masterless undead territory',danger:4,yield:0,note:'Dead land with wandering undead; no conventional court.'};
 if(id.startsWith('banshee-moor'))return {kind:'Haunted moor',danger:3,yield:0,note:'Former coven homeland; no present central government.'};
 if(id.startsWith('alstad'))return {kind:'Uncertain governing power',danger:4,yield:0,note:'The roads are perilous and the ruling power is unrecorded.'};
 if(id.startsWith('crimson-peaks'))return {kind:'Fortified ruins',danger:3,yield:1,note:'Extensive underground forts and mines, with no known ruler.'};
 if(id.startsWith('oprana'))return {kind:'Contested realm',danger:4,yield:2,note:'Ten Chart Toppers and factional military forces dispute sovereignty.'};
 if(id.startsWith('outlands')||id.startsWith('ashtarai')||id.startsWith('the-lands-of-the-zoris'))return {kind:'Decentralised communities',danger:2,yield:1,note:'Local bands or tribal leaders, no central sovereign.'};
 return {kind:'Unruled territory',danger:1,yield:0,note:'No central ruler is recorded.'};
}
function occupationQuote(w,home,target,defs,providers){
 const a=w.actors[home],b=w.actors[target],tr=territoryRule(defs[target]),L=logistics(w,home,target,providers),cost=Math.round(L.cost+8+(tr?.danger||1)*3),required=18+(tr?.danger||1)*10;
 const why=!a?.active||!b||b.active||b.annexedBy||!tr?'No independently unruled territory available.':a.overlord?'A subject cannot assert new territorial control alone.':L.distance>2300?'Too distant for a sustainable occupation.':a.knights<required?'At least '+required+' forces are required.':a.gold<cost?'Insufficient gold for supplies.':'';
 return {...L,ok:!why,why,cost,required,rule:tr}
}
function occupyTerritory(w,home,target,defs,providers,turn=w.turn){
 const q=occupationQuote(w,home,target,defs,providers);if(!q.ok)return q;const a=w.actors[home],b=w.actors[target];
 a.gold-=q.cost;const chance=Math.max(.22,Math.min(.92,.77+Math.min(.18,(a.knights-q.required)/300)-q.rule.danger*.10));const success=rng(w)()<chance;
 const loss=Math.min(a.knights,Math.max(1,Math.round(q.rule.danger*(success?1:3))));a.knights-=loss;armyData(a,defs[home]);
 let detail;if(success){b.active=false;b.annexedBy=home;b.controller=home;b.landOnly=true;b.landYield=q.rule.yield;b.fallenTurn=turn;a.prestige+=4;a.unrest=bounded(a.unrest+q.rule.danger);detail=name(defs[home])+' asserted control over '+name(defs[target])+'. '+q.rule.kind+' remains distinct; no king or court was created.';record(w,turn,home,'territorial occupation',target,detail,true);}
 else{a.unrest=bounded(a.unrest+q.rule.danger+2);detail='The expedition to '+name(defs[target])+' failed. '+loss+' forces were lost; territorial control did not change.';record(w,turn,home,'failed occupation',target,detail,true)}
 return {ok:true,success,detail,loss}
}
function ownerId(w,id){let cur=id;const seen=new Set();while(w.actors[cur]?.controller&&w.actors[cur].controller!==cur&&!seen.has(cur)){seen.add(cur);cur=w.actors[cur].controller;}return cur;}
function warFor(w,id){political(w);return w.wars.find(e=>e.status==='active'&&(e.attacker===id||e.defender===id))||null;}
function warKey(a,b){return a+'>'+b;}
function mapDistance(w,a,b,providers){
 const map=providers.map||{},coords=id=>Object.entries(map).filter(([k])=>(w.actors[k]?.controller||k)===id||ownerId(w,k)===id).flatMap(([,x])=>x);
 const A=coords(a),B=coords(b);if(!A.length||!B.length)return 2700;
 return Math.min(...A.flatMap(p=>B.map(q=>Math.hypot(p.x-q.x,p.y-q.y))));
}
function logistics(w,a,b,providers){const d=mapDistance(w,a,b,providers);return {distance:Math.round(d),band:d<700?'Adjacent region':d<1700?'Regional expedition':d<3000?'Distant expedition':'Far expedition',cost:Math.min(34,Math.max(7,Math.round(6+d/190))),efficiency:Math.max(.4,1/(1+d/2800))};}
function claimBasis(w,a,b,defs){political(w);const e=w.ties[key(a,b)],x=w.claims[warKey(a,b)];
 if(x)return x.basis;
 if(w.actors[a]?.overlord===b)return 'Claim to independence';
 const dynastic=D?.claimBasis(w,a,b,defs);if(dynastic)return dynastic;
 if(e?.historicalRival||e?.rival||e?.grievance>=18||(defs[a]?.rivals||[]).includes(b))return 'Longstanding rival claim';
 return null;
}
function pressClaim(w,a,b,defs,turn){
 political(w);const x=w.actors[a],y=w.actors[b];if(!x?.active||!y?.active||a===b)return {ok:false,why:'No independent court to claim.'};
 if(x.gold<8)return {ok:false,why:'Preparing a claim costs 8 gold.'};
 if(w.claims[warKey(a,b)])return {ok:false,why:'A claim already exists.'};
 x.gold-=8;w.claims[warKey(a,b)]={basis:'Chartered territorial claim',turn};
 const e=relation(w,a,b,defs);e.knowledge=true;e.rel=bounded(e.rel-5);e.grievance=bounded(e.grievance+5);
 record(w,turn,a,'claim',b,name(defs[a])+' registered a disputed territorial claim against '+name(defs[b])+'.',true);return {ok:true};
}
function warQuote(w,a,b,defs,providers,goal='tribute',turn=w.turn){
 political(w);const x=w.actors[a],y=w.actors[b],L=logistics(w,a,b,providers),basis=claimBasis(w,a,b,defs),e=w.ties[key(a,b)],active=warFor(w,a)||warFor(w,b);
 const actualBasis=goal==='road-crusade'?Road?.basis(w,a,b):basis;
 const cost=Math.round(L.cost*(goal==='conquest'?1.5:goal==='vassalize'?1.2:1));
 let why='';
 if(!['tribute','vassalize','conquest','independence','succession','road-crusade'].includes(goal))why='Unknown war goal.';
 else if(!x?.active||!y?.active||a===b)why='No ruling court to engage.';
 else if(Faith?.warRestriction(a,b))why=Faith.warRestriction(a,b);
 else if(active)why='One of these courts is already at war.';
 else if(x.overlord&&!(goal==='independence'&&x.overlord===b))why='A subject must first secure independence.';
 else if(goal==='independence'&&x.overlord!==b)why='This is not your overlord.';
 else if(goal!=='independence'&&y.overlord&&y.overlord!==a)why='Challenge the defending realm’s overlord first.';
 else if(goal!=='independence'&&y.overlord===a)why='This realm is already your subject.';
 else if(goal!=='independence'&&goal!=='road-crusade'&&e?.ally)why='Break the alliance before going to war.';
 else if(goal!=='independence'&&!actualBasis)why='Establish a claim or a legitimate grievance first.';
 else if(T&&T.truceUntil(w,a,b)>turn)why='A negotiated truce remains in force until season '+T.truceUntil(w,a,b)+'.';
 else if(x.knights<18)why='At least 18 forces are required to begin a campaign.';
 else if(x.gold<cost)why='Not enough gold to gather supplies.';
 return {...L,cost,basis:actualBasis,ok:!why,why};
}
function beginWar(w,a,b,defs,providers,goal,turn=w.turn){
 const q=warQuote(w,a,b,defs,providers,goal,turn);if(!q.ok)return q;
 const x=w.actors[a],y=w.actors[b];x.gold-=q.cost;
 const e=relation(w,a,b,defs);e.knowledge=true;e.rival=true;e.ally=false;e.rel=bounded(e.rel-15);e.grievance=bounded(e.grievance+12);e.conflict=null;
 const war={id:++w.warSerial,attacker:a,defender:b,goal,basis:q.basis,started:turn,score:0,battles:0,lastMoves:{},status:'active',log:[]};w.wars.push(war);if(goal==='road-crusade')war.roadSupport={};
 if(goal!=='road-crusade'&&defs[b]?.stalemateGroup==='grand-stalemate'&&defs[a]?.stalemateGroup!=='grand-stalemate'){
  war.coalition=Object.keys(defs).filter(id=>id!==b&&defs[id].stalemateGroup==='grand-stalemate'&&w.actors[id]?.active);
  if(war.coalition.length)record(w,turn,b,'Stalemate defensive pact',a,war.coalition.map(id=>name(defs[id])).join(' and ')+' temporarily joined '+name(defs[b])+' against external aggression.',true)
 }
 const detail=name(defs[a])+' declared war on '+name(defs[b])+' to '+({tribute:'exact tribute',vassalize:'impose vassalage',conquest:'enforce a territorial claim',independence:'gain independence',succession:'enforce demands over a disputed royal succession','road-crusade':'restore free passage under Sabranian road law'}[goal]||goal)+'. '+q.band+'; '+q.cost+' gold in opening supplies.';
 record(w,turn,a,'war declaration',b,detail,true);if([a,b].includes(w.home))w.notifications.push({turn,actor:a===w.home?b:a,kind:'campaign',detail});return {ok:true,war,detail};
}
const treatyAPI={D,G,ageProfile,name,record,remember,relation,ownerId,taxIncome,armyData};
function settleWar(w,war,winner,defs,turn,why='terms enforced'){
 return T.automatic(w,war,winner,defs,turn,why,treatyAPI);
}
function treatyQuote(w,war,id,terms,defs,turn=w.turn){return T.quote(w,war,id,terms,defs,treatyAPI,turn);}
function treatySubmit(w,war,id,terms,defs,turn=w.turn){return T.submit(w,war,id,terms,defs,treatyAPI,turn);}
function treatyStandard(w,war,id,defs,turn=w.turn){return T.standard(w,war,id,defs,treatyAPI,turn);}

function difficulty(w,key){const n=Number(w.settings?.difficulty?.[key]);return Number.isFinite(n)?Math.max(.5,Math.min(1.8,n)):1}
const CAMPAIGN_OPERATION_LABELS={march:'Engage the enemy',siege:'Besiege a holding',relief:'Relieve a holding',raid:'Disrupt supplies',prepare:'Prepare a defensive position'};
function campaignState(war,create=false){return war.operations||(create?(war.operations={v:1,sieges:{},prepared:{},disrupted:{}}):{v:1,sieges:{},prepared:{},disrupted:{}})}
function operationMod(war,id,turn){const s=campaignState(war);return (s.prepared[id]>=turn?1.18:1)*(s.disrupted[id]>=turn?.80:1)}
function campaignTargets(w,war,id,kind='siege'){if(!war||![war.attacker,war.defender].includes(id))return [];const other=war.attacker===id?war.defender:war.attacker,owner=kind==='relief'?id:other,a=w.actors[owner],s=campaignState(war);return (a?.landed?.districts||[]).map(d=>{const key=owner+'|'+d.id,x=s.sieges[key],threshold=2+(d.id==='seat'||d.kind==='fort'?1:0)+Math.min(1,Math.floor((a.holdings?.fort||0)/3));return {id:d.id,key,name:d.name,kind:d.kind,owner,threshold,progress:Math.min(threshold,x?.progress||0),occupied:!!x?.occupied};}).filter(d=>kind==='relief'?d.progress>0||d.occupied:!d.occupied);}
function campaignPower(w,id,war,defs,providers,turn=w.turn,invadingOverride){const other=war.attacker===id?war.defender:war.attacker,a=w.actors[id],b=w.actors[other],invading=typeof invadingOverride==="boolean"?invadingOverride:war.attacker===id,L=logistics(w,id,other,providers);const allies=who=>Object.values(w.actors).filter(z=>z.active&&z.overlord===who).reduce((n,z)=>n+Math.min(14,z.knights*.13),0)+(who===war.defender?(war.coalition||[]).filter(k=>w.actors[k]?.active).reduce((n,k)=>n+Math.min(35,w.actors[k].knights*.4),0):0);const ap=(armyPower(a,defs[id],invading)+allies(id)+(Road?.bonus(w,war,id)||0))*(invading?L.efficiency:(1+holdingData(a).fort*.1)*(Road?.defence(w,id)||1))*operationMod(war,id,turn),bp=(armyPower(b,defs[other],!invading)+allies(other)+(Road?.bonus(w,war,other)||0))*(invading?(1+holdingData(b).fort*.1)*(Road?.defence(w,other)||1):logistics(w,other,id,providers).efficiency)*operationMod(war,other,turn);const risk=difficulty(w,'peril'),aa=id===w.home?ap/risk:ap,bb=other===w.home?bp/risk:bp;return {ap,bp,chance:Math.max(.12,Math.min(.88,aa/Math.max(1,aa+bb))),other,invading,L};}
function campaignQuote(w,id,war,defs,providers,kind='march',target=null,turn=w.turn){if(!war||war.status!=='active'||![war.attacker,war.defender].includes(id))return {ok:false,why:'No active campaign.'};const other=war.attacker===id?war.defender:war.attacker,a=w.actors[id],b=w.actors[other];if(!a?.active||!b?.active)return {ok:false,why:'A court no longer holds its land.'};const p=campaignPower(w,id,war,defs,providers,turn,kind==="siege"?true:kind==="relief"?false:undefined),base=armySupply(a,defs[id],p.invading?p.L.cost:Math.max(4,Math.round(p.L.cost*.45))),s=campaignState(war);let cost=base,chance=p.chance,progress=0,d=null,why='',effect='A field victory gains 1–2 war score; a defeat loses 1.';if(kind==='siege'){d=campaignTargets(w,war,id,'siege').find(x=>x.id===target);cost=Math.max(5,Math.round(base*.85));if(!d)why='Choose an unoccupied enemy holding.';else{const garrison=Land.ledger(b,0).rows.find(x=>x.id===d.id)?.ready||4,units=armyData(a,defs[id]).units,special=(units.construct||0)+(units.arcane||0)+(units.ranged||0),ratio=p.ap*(1+Math.min(.22,special/Math.max(1,a.knights)*.35))/Math.max(10,garrison*1.45+(d.id==='seat'?14:d.kind==='fort'?12:4)+holdingData(b).fort*4);progress=ratio<.7?0:ratio>=1.65?2:1;if(!progress)why='The garrison is too strong to make progress. Weaken the enemy or train forces.';effect='+'+progress+' siege progress. Completing the siege gives 2 war score and occupies the holding until peace or relief.';}}else if(kind==='relief'){d=campaignTargets(w,war,id,'relief').find(x=>x.id===target);cost=Math.max(4,Math.round(base*.85));chance=Math.min(.88,p.chance+.08);if(!d)why='None of your holdings are under siege or occupied.';else effect=d.occupied?'A victory retakes this holding and removes the enemy’s 2 occupation score.':'A victory breaks up to two points of siege progress.';}else if(kind==='raid'){cost=Math.max(3,Math.round(base*.65));const u=armyData(a,defs[id]).units;chance=Math.max(.12,Math.min(.88,p.chance+.06+Math.min(.08,((u.cavalry||0)+(u.aerial||0)+(u.beast||0))/Math.max(1,a.knights)*.14)));effect='On success, enemy supply losses cost up to 8 gold and weaken its army by 20% through the next season. No direct war score.';if(s.disrupted[other]>=turn)why='Enemy supplies are already disrupted.';}else if(kind==='prepare'){cost=Math.max(3,Math.round(base*.35));effect='Strengthens your forces by 18% through the next season. No battle or war score.';if(s.prepared[id]>=turn)why='Your defensive preparations are still in effect.';}else if(kind!=='march')why='Unknown campaign operation.';if((war.campaignStory==='luminous-court'||war.goal==='road-crusade')&&['siege','relief'].includes(kind))why='This campaign does not involve territorial occupation.';if(war.pendingPeace)why='The campaign awaits a peace settlement.';else if(war.lastMoves[id]===turn)why='Your forces have already campaigned this season.';else if(a.knights<6)why='At least six forces are needed to campaign.';else if(a.gold<cost)why='Insufficient supply gold.';return {ok:!why,why,cost,chance,progress,target:d,effect,other,ap:p.ap,bp:p.bp,prepared:s.prepared[id]>=turn,disrupted:s.disrupted[id]>=turn};}
function campaignRecord(w,id,war,defs,turn,detail){war.log.push({turn,detail,score:war.score});if(war.log.length>18)war.log.shift();record(w,turn,id,'war operation',war.attacker===id?war.defender:war.attacker,detail,true);}
function campaignCasualties(a,b,aloss,bloss,defs){const x=Math.min(a.knights,aloss),y=Math.min(b.knights,bloss);Mount.loss(a,defs[a.id],armyData(a,defs[a.id]).units,x);Mount.loss(b,defs[b.id],armyData(b,defs[b.id]).units,y);a.knights=Math.max(0,a.knights-x);b.knights=Math.max(0,b.knights-y);armyData(a,defs[a.id]);armyData(b,defs[b.id]);return [x,y];}
function campaignFinish(w,id,war,defs,turn,detail,success){campaignRecord(w,id,war,defs,turn,detail);const a=w.actors[id],other=war.attacker===id?war.defender:war.attacker,b=w.actors[other];if(war.campaignStory==='luminous-court'&&b.knights>=4&&a.knights>=4&&turn-war.started<16){war.score=bounded(war.score,-3,3);return {ok:true,detail,success,war};}if(war.score>=4||war.score<=-4||a.knights<4||b.knights<4){const winner=war.score>=4?war.attacker:war.score<=-4?war.defender:b.knights<4?id:other;const res=T.open(w,war,winner,defs,treatyAPI,turn,'military result');return {...res,detail:detail+' '+res.detail,battle:detail,success};}return {ok:true,detail,success,war};}
function campaignOperate(w,id,war,defs,providers,kind,target,turn=w.turn){if(kind==='march')return campaignMove(w,id,war,defs,providers,turn);const q=campaignQuote(w,id,war,defs,providers,kind,target,turn);if(!q.ok)return q;const a=w.actors[id],b=w.actors[q.other],s=campaignState(war,true),sign=war.attacker===id?1:-1,an=name(defs[id]),bn=name(defs[q.other]);war.lastMoves[id]=turn;a.gold-=q.cost;let detail='',success=true,al=0,bl=0;if(kind==='prepare'){s.prepared[id]=turn+1;detail=an+' prepared defensive positions. Its forces gain 18% effectiveness through next season; '+q.cost+' gold spent.';}else if(kind==='siege'){const d=q.target;let x=s.sieges[d.key]||(s.sieges[d.key]={name:d.name,owner:d.owner,progress:0,occupied:false});x.progress=Math.min(d.threshold,x.progress+q.progress);const captured=x.progress>=d.threshold;if(captured&&!x.occupied){x.occupied=true;war.score=bounded(war.score+sign*2,-5,5);a.prestige+=2;b.unrest=bounded(b.unrest+3);} [al,bl]=campaignCasualties(a,b,Math.max(1,Math.round(a.knights*.015)),captured?Math.min(2,Math.max(1,Math.round(b.knights*.025))):0,defs);detail=an+(captured?' occupied ':' tightened the siege of ')+d.name+' ('+x.progress+'/'+d.threshold+'). '+(captured?'War score changed by 2. ':'')+al+' forces lost; '+bl+' enemy forces lost; '+q.cost+' gold spent.';}else if(kind==='raid'){success=rng(w)()<q.chance;const damaged=success?Math.min(b.gold,8):0;if(success){b.gold-=damaged;s.disrupted[q.other]=turn+1;a.prestige++;}[al,bl]=campaignCasualties(a,b,Math.max(1,Math.round(a.knights*(success?.012:.035))),success?Math.max(1,Math.round(b.knights*.015)):0,defs);detail=an+(success?' disrupted '+bn+'’s supplies ('+damaged+' gold lost; 20% weaker through next season).':' failed to disrupt '+bn+'’s supplies.')+' '+al+' forces lost; '+bl+' enemy forces lost; '+q.cost+' gold spent.';}else if(kind==='relief'){const d=q.target,x=s.sieges[d.key];success=rng(w)()<q.chance;if(success){if(x.occupied){x.occupied=false;x.progress=0;war.score=bounded(war.score+sign*2,-5,5);}else x.progress=Math.max(0,x.progress-2);}[al,bl]=campaignCasualties(a,b,Math.max(1,Math.round(a.knights*(success?.025:.06))),Math.max(1,Math.round(b.knights*(success?.04:.015))),defs);detail=an+(success?' relieved ':' failed to relieve ')+d.name+'. '+al+' forces lost; '+bl+' enemy forces lost; '+q.cost+' gold spent.';}return campaignFinish(w,id,war,defs,turn,detail,success);}
function campaignAI(w,id,war,defs,providers,turn){if(war.campaignStory==='luminous-court'||war.goal==='road-crusade'||war.pendingPeace)return campaignMove(w,id,war,defs,providers,turn);const a=w.actors[id],q=campaignQuote(w,id,war,defs,providers,'march',null,turn);if(!q.ok)return campaignMove(w,id,war,defs,providers,turn);const relief=campaignTargets(w,war,id,'relief').sort((a,b)=>Number(b.occupied)-Number(a.occupied)||b.progress-a.progress)[0];if(relief){const r=campaignQuote(w,id,war,defs,providers,'relief',relief.id,turn);if(r.ok&&(r.chance>=.40||relief.occupied))return campaignOperate(w,id,war,defs,providers,'relief',relief.id,turn);}const target=campaignTargets(w,war,id,'siege').sort((a,b)=>b.progress-a.progress||a.threshold-b.threshold)[0];if(target&&war.attacker===id&&war.score<3&&(target.progress>0||(war.battles>=1&&(turn+hash(id))%3===0))){const r=campaignQuote(w,id,war,defs,providers,'siege',target.id,turn);if(r.ok&&a.gold>=r.cost+4)return campaignOperate(w,id,war,defs,providers,'siege',target.id,turn);}if(war.battles>1&&q.chance<.45&&(turn+hash(id))%5===0){const r=campaignQuote(w,id,war,defs,providers,'raid',null,turn);if(r.ok)return campaignOperate(w,id,war,defs,providers,'raid',null,turn);}if(q.chance<.30&&Math.abs(war.score)<3&&(turn+hash(id))%6===0){const r=campaignQuote(w,id,war,defs,providers,'prepare',null,turn);if(r.ok)return campaignOperate(w,id,war,defs,providers,'prepare',null,turn);}return campaignMove(w,id,war,defs,providers,turn);}
function campaignMove(w,id,war,defs,providers,turn=w.turn){
 if(!war||war.status!=='active'||![war.attacker,war.defender].includes(id))return {ok:false,why:'No active campaign.'};
 if(war.pendingPeace)return {ok:false,why:'The campaign is awaiting a peace settlement.'};
 if(war.lastMoves[id]===turn)return {ok:false,why:'Your forces have already campaigned this season.'};
 const a=w.actors[id],other=war.attacker===id?war.defender:war.attacker,b=w.actors[other],invading=war.attacker===id,L=logistics(w,id,other,providers);
 if(!a?.active||!b?.active)return {ok:false,why:'A court no longer holds its land.'};
 const cost=armySupply(a,defs[id],invading?L.cost:Math.max(4,Math.round(L.cost*.45)));if(a.gold<cost||a.knights<6)return {ok:false,why:'Too few forces or insufficient supply gold.'};
 war.lastMoves[id]=turn;a.gold-=cost;
 const {chance}=campaignPower(w,id,war,defs,providers,turn);
 const success=rng(w)()<chance;const sign=invading?1:-1;const gain=success?(chance>.73?2:1):-1;war.score=bounded(war.score+sign*gain,-5,5);war.battles++;
 const loss=success?Math.max(1,Math.min(a.knights,Math.round(a.knights*.025))):Math.max(2,Math.min(a.knights,Math.round(a.knights*.07)));const opposing=success?Math.max(2,Math.min(b.knights,Math.round(b.knights*.07))):Math.max(1,Math.min(b.knights,Math.round(b.knights*.025)));
 PM.campaignWear(w,a,armyCommander(a,defs[id]),success,personalMountAPI,turn);PM.campaignWear(w,b,armyCommander(b,defs[other]),!success,personalMountAPI,turn);Mount.loss(a,defs[id],armyData(a,defs[id]).units,loss);Mount.loss(b,defs[other],armyData(b,defs[other]).units,opposing);a.knights=Math.max(0,a.knights-loss);b.knights=Math.max(0,b.knights-opposing);armyData(a,defs[id]);armyData(b,defs[other]);a.prestige=Math.max(0,a.prestige+(success?3:-2));b.unrest=bounded(b.unrest+(success?3:1));a.unrest=bounded(a.unrest+(success?1:3));
 let detail=name(defs[id])+(success?' prevailed in a field battle against ':' was repelled by ')+name(defs[other])+'. '+loss+' forces lost; '+opposing+' enemy forces lost. Supply cost '+cost+' gold; war score '+war.score+'.';if(success){const relief=campaignTargets(w,war,id,'relief').find(x=>!x.occupied);if(relief){const p=campaignState(war,true).sieges[relief.key];p.progress=Math.max(0,p.progress-1);detail+=' The enemy siege of '+relief.name+' lost one point of progress.';}}
 war.log.push({turn,detail,score:war.score});if(war.log.length>18)war.log.shift();record(w,turn,id,'war battle',other,detail,true);
 if(war.campaignStory==='luminous-court'&&b.knights>=4&&a.knights>=4&&turn-war.started<16){war.score=bounded(war.score,-3,3);return {ok:true,detail,success,war};}
 if(war.score>=4||war.score<=-4||b.knights<4||a.knights<4){const winner=war.score>=4?war.attacker:war.score<=-4?war.defender:b.knights<4?id:other;const res=T.open(w,war,winner,defs,treatyAPI,turn,'military result');return {...res,detail:detail+' '+res.detail,battle:detail,success};}
 return {ok:true,detail,success,war};
}
function campaignPeace(w,id,war,defs,turn=w.turn,concede=false){
 if(!war||war.status!=='active'||![war.attacker,war.defender].includes(id))return {ok:false,why:'No active campaign.'};
 const other=war.attacker===id?war.defender:war.attacker;
 if(war.pendingPeace)return {ok:false,why:'Use the peace conference to settle the campaign.'};
 if(concede)return T.open(w,war,other,defs,treatyAPI,turn,'surrender');
 if(Math.abs(war.score)<=1||turn-war.started>=6||w.actors[other].gold<12)return settleWar(w,war,null,defs,turn,'white peace');
 return {ok:false,why:'The opponent rejects a white peace while it has the advantage or is still well supplied.'};
}
function tributeTick(w,defs,turn){
 political(w);
 for(const a of Object.values(w.actors))if(a.active&&a.overlord){const lord=w.actors[ownerId(w,a.overlord)];if(!lord?.active||lord.id===a.id){a.overlord=null;continue;}const due=4+Math.min(4,Math.floor(a.knights/40)),paid=Math.min(due,a.gold);a.gold-=paid;lord.gold+=paid;if(paid<due)a.unrest=bounded(a.unrest+3);if(a.id===w.home||lord.id===w.home){record(w,turn,a.id,'tribute',lord.id,name(defs[a.id])+' paid '+paid+' gold in tribute to '+name(defs[lord.id])+'.',false);}}
}

const roadAPI=providers=>({providers,record,relation,warQuote,beginWar,settleWar});
const activityAPI={name,record,remember,rng,relation,warFor,mapDistance,onExperience(a,k,e,t){if(!C||!a.ruler)return;const cv=C.ensure(a.ruler);cv.stress=bounded(cv.stress+(e.stress||0));cv.health=bounded(cv.health+(e.health||0));const practice=A.ACT[k]?.skill;if(practice)C.gain(a.ruler,practice,1)}};
const tradeAPI={name,record,remember,rng,relation,warFor,ownerId,mapDistance};
const mountAPI={record,relation,remember};
const budgetAPI={taxIncome,armyUpkeep,courtUpkeep,armyData,warFor,record,name};
const landAPI={record,ageProfile,holdingLimit,holdingCost,buildHolding,grossTaxIncome,HOLDINGS};
const personalMountAPI={record,ageProfile};
function step(w,defs,home,turn,providers,options={}){
 if(globalThis.AxranScope?.outside(home))return {blocked:true,notifications:[]};
 globalThis.AxranScope?.detachWorld(w);
 if(turn<=w.turn)return {duplicate:true,notifications:[]};
 if(!w.governmentVersion)G?.ensureWorld(w,defs,(c,role)=>({...makePerson(w,c,rng(w),{role},providers),loyalty:50,resentment:0}));if(!w.dynastyVersion)D?.ensure(w,defs);
 w.turn=turn;political(w);const r=rng(w);w.notifications=[];Land.tick(w,defs,landAPI,turn);Road?.tick(w,defs,home,turn,roadAPI(providers),r);Mount.tick(w,defs,mountAPI,turn);PM.tick(w,defs,personalMountAPI,turn);Trade?.init(w,defs,providers,tradeAPI,turn);Trade?.tickRoutes(w,defs,providers,tradeAPI,turn,r);
 const limits={playerNoticesRemaining:Math.max(0,options.noticeLimit??2),playerMarriageAvailable:options.playerMarriageAvailable!==false,providers};
 // Rotate who acts first, rather than rewarding alphabetic order.
 const ids=Object.keys(w.actors).filter(k=>k!==home&&w.actors[k].active);
 const start=ids.length?Math.floor(r()*ids.length):0;
 const order=[...ids.slice(start),...ids.slice(0,start)];
 for(const id of order){
  const a=w.actors[id];if(!a.active)continue;a.actionsLeft=3;a.lastActions=[];
  const local=new Set();
  for(let i=0;i<3&&a.active;i++){
   const campaign=warFor(w,id);
   if(i===0&&campaign){
    const move=campaignAI(w,id,campaign,defs,providers,turn);
    if(move.ok){C?.courtAction(a,'campaign',turn);a.actionsLeft--;a.actionsTaken++;a.counts.campaign=(a.counts.campaign||0)+1;a.lastActions.push({kind:'campaign',target:campaign.attacker===id?campaign.defender:campaign.attacker,detail:move.detail});w.counts.campaign=(w.counts.campaign||0)+1;local.add('campaign');continue}
    else if(!campaign.pendingPeace&&a.gold<5&&a.knights<10){campaignPeace(w,id,campaign,defs,turn,true);C?.courtAction(a,'envoy',turn);a.actionsLeft--;a.actionsTaken++;a.counts.campaign=(a.counts.campaign||0)+1;local.add('campaign');continue}
   }
   const scores0=scores(a,r,turn);scores0.personalMount=PM.score(w,a,defs,personalMountAPI);scores0.districtAffairs=Land.score(a,w.turn);scores0.mounts=Mount.score(w,a,defs[id]);if(Soc)scores0.society=Soc.score(w,a,defs,turn);A?.amendScores(w,a,scores0,defs,providers,activityAPI,turn);D?.biasScores(a,scores0);G?.amendScores(a,scores0,defs[id]);if(a.dynasty?.ambition?.kind==='claim'&&!has(a,'peaceful')&&a.gold>=32&&a.knights>=35&&D?.claimTargets(w,id,defs).length)scores0.war=Math.max(scores0.war||0,.9);Budget?.amendScores(w,a,scores0,defs,budgetAPI);
   Road?.aiScores(w,a,scores0,defs,roadAPI(providers),turn,home);Equip?.aiScore(w,a,scores0,defs,turn);
   const ready=diplomaticAvailability(w,a,defs,home,limits);for(const [k,ok] of Object.entries(ready))if(!ok)scores0[k]=0;
   const forceTarget=aiForceTarget(a);
   if(!campaign&&a.knights>=forceTarget)scores0.drill=0;
   if(a.legitimacy>=97&&a.unrest<=3&&a.council.every(p=>p.loyalty>=96))scores0.council*=.08;
   if(a.legitimacy>=100&&a.unrest===0&&a.council.every(p=>p.loyalty>=100))scores0.council=0;
   for(const k of local)scores0[k]*=.3;
   const initiative=w.settings.initiative;
   for(const k of ['envoy','pressure','alliance','betrothal','wedding','war'])if(k in scores0)scores0[k]*=initiative;
   let done=false;
   for(let attempt=0;attempt<5;attempt++){
    const pool=Object.entries(scores0).filter(([,x])=>x>0);if(!pool.length)break;
    const pick=weighted(r,pool);if(act(w,a,pick,defs,r,home,limits)){local.add(pick);done=true;break;}scores0[pick]=0;
   }
   if(!done)act(w,a,'council',defs,r,home,limits);
  }
  if(!a.active)continue;
  // The same base taxes as the player, with a modest AI maintenance obligation.
  const allies=Object.values(w.ties).filter(e=>e.ally&&(e.a===id||e.b===id)).length;
  if(Budget)Budget.settle(w,a,defs,budgetAPI,turn,allies);else a.gold=Math.max(0,a.gold+taxIncome(w,id)+Math.min(6,allies*2)-armyUpkeep(a,defs[id])-courtUpkeep(a));Trade?.consumeUpkeep(a);
  C?.courtSeason(a,turn,{war:!!warFor(w,id)});
  if(!local.has('council')&&a.legitimacy>70)a.legitimacy=bounded(a.legitimacy-(a.legitimacy>90?2:1));
  if(a.gold<7)a.unrest=bounded(a.unrest+2);if(turn%4===0&&holdingData(a).academy)a.legitimacy=bounded(a.legitimacy+Math.min(3,holdingData(a).academy));
  if(a.overlord&&a.unrest>=55&&!warFor(w,id)&&!warFor(w,a.overlord)&&a.gold>=20&&a.knights>=Math.max(18,(w.actors[a.overlord]?.knights||90)*.65)&&r()<.18)beginWar(w,id,a.overlord,defs,providers,'independence',turn);
  if(tarwell(defs[id])&&a.naming==='refused'){a.unrest=bounded(a.unrest+5);a.legitimacy=bounded(a.legitimacy-3);if(a.unrest>=50&&r()<.3)applyRegnalName(w,id,true,defs,turn);}
  if(a.unrest>=70&&a.legitimacy<30){a.crisis++;a.gold=Math.max(0,a.gold-12);a.prestige=Math.max(0,a.prestige-4);if(a.crisis>=3&&!(G?.profile(defs[id]).fixed)&&(!a.ruler?.ageless||G?.isOffice(defs[id]))){record(w,turn,id,'deposition',null,a.ruler.name+' lost the confidence of the court.',true);newRuler(w,a,defs[id],defs,r,providers,'deposed after a crisis');a.crisis=0;a.unrest=bounded(a.unrest-20);a.legitimacy=35;}}else a.crisis=Math.max(0,a.crisis-1);
  // Two advisers can support or resent how their own court spends the season.
  for(const p of a.council){
   const wish=preferred(p);
   if(!local.has(wish)&&!local.has('council')&&p.loyalty>75)p.loyalty=bounded(p.loyalty-1);
   if(local.has(wish)){p.loyalty=bounded(p.loyalty+1);p.resentment=bounded(p.resentment-1);}
   else if(local.has('pressure')&&p.traits.includes('Cautious')){const before=p.resentment;p.loyalty=bounded(p.loyalty-2);p.resentment=bounded(p.resentment+2);privateMemory(p,turn,'against counsel','The ruler pursued a demand despite my caution.');if(before<30&&p.resentment>=30){a.unrest=bounded(a.unrest+4);record(w,turn,id,'council grievance',null,p.name+' publicly criticised the repeated demands of '+a.ruler.name+'.',true);}}

  }
  if(a.council.length>1){const p=a.council[Math.floor(r()*a.council.length)],q=choose(r,a.council.filter(x=>x.id!==p.id));const link=councilLink(a,p,q),agreement=preferred(p)===preferred(q)||local.has(preferred(p))&&local.has(preferred(q));const old=link.bond,delta=agreement?2:-1;link.bond=bounded(old+delta,-30,40);link.grievance=bounded(link.grievance+(agreement?-1:1),0,40);link.last=turn;if(old<12&&link.bond>=12){privateMemory(p,turn,'friendship','Found a durable ally in '+q.name);privateMemory(q,turn,'friendship','Found a durable ally in '+p.name);}if(old>-12&&link.bond<=-12){a.unrest=bounded(a.unrest+2);record(w,turn,id,'council feud',null,p.name+' and '+q.name+' have developed a lasting quarrel in the council of '+name(defs[id])+'.',true);}}
 }
 for(const war of w.wars.filter(x=>x.status==='active')){
  if(war.pendingPeace){T.pendingExpired(w,war,defs,treatyAPI,turn);continue;}
  if(turn-war.started>=(war.campaignStory==='luminous-court'?16:10))T.open(w,war,Math.abs(war.score)>=2?(war.score>0?war.attacker:war.defender):null,defs,treatyAPI,turn,Math.abs(war.score)>=2?'negotiated settlement under military pressure':'prolonged stalemate');
 }
 Trade?.settleImports(w,defs,tradeAPI,turn);
 A?.tickWorld(w,defs,providers,activityAPI,turn,r);contractTick(w,defs,turn);intrigueTick(w,defs,turn,r);
 const beforeMystery=w.actors[home]?.legitimacy||0;M?.tick(w,defs,turn,home,{record,relation,ownerId});w.mysteryPlayerFavour=(w.actors[home]?.legitimacy||0)-beforeMystery;
 const beforeFaith=w.actors[home]?.legitimacy||0;Faith?.tick(w,defs,turn,record);w.culturePlayerFavour=(w.actors[home]?.legitimacy||0)-beforeFaith;
 tributeTick(w,defs,turn);T.tick(w,defs,treatyAPI,turn);
 const a=w.actors[home];if(a?.naming==='refused'){a.unrest=bounded(a.unrest+5);a.legitimacy=bounded(a.legitimacy-3);}
 D?.observeAmbitions(w,defs,record);
 if(turn%4===0){year(w,defs,home,r,providers);D?.year(w,defs,home,record,ageProfile);Land.reconcileWorld(w,defs,landAPI,turn);if(w.actors[home]?.active)w.governmentPlayerFavour=G?.tickSupport(w.actors[home],defs[home])||0;}
 OP?.tick(w,home,turn,{hash,record});
 const societyStart=w.actors[home]?.legitimacy||0;Soc?.tick(w,defs,turn,{rng:r,record});w.culturePlayerFavour=(w.culturePlayerFavour||0)+(w.actors[home]?.legitimacy||0)-societyStart;
 Equip?.tick(w,defs,home,turn,{record,relation});
 // Annual deaths, household transfers and special succession can invalidate a rider after the first seasonal mount tick.
 for(const a of Object.values(w.actors))if(a.active&&a.mounts?.personal?.animals?.some(m=>m.status==='active'&&m.rider))PM.reconcile(w,a,personalMountAPI,turn);
 return {notifications:w.notifications.slice(),counts:{...w.counts}};
}
return {realmTraditions,traditionalIncome,create,reconcile,step,roadAPI,mountAPI,personalMountAPI,difficulty,syncPlayer,project,relation,political,territoryRule,occupationQuote,occupyTerritory,ownerId,warFor,mapDistance,logistics,claimBasis,pressClaim,warQuote,beginWar,campaignQuote,campaignTargets,campaignOperate,campaignMove,campaignPeace,settleWar,treatyAPI,treatyQuote,treatySubmit,treatyStandard,STALEMATE_CONTESTS,stalemateQuote,stalemateContest,dragonHoard,hoardAction,mercenaryQuote,hireMercenaries,contractTick,intrigueData,vulnerabilities,intrigueQuote,beginIntrigue,exploitIntrigue,callFavor,intrigueTick,UNIT_TYPES,armyProfile,armyData,armyPower,armyUpkeep,courtUpkeep,armySupply,armyTrain,assignCommander,armyCommander,HOLDINGS,holdingData,holdingLimit,holdingCost,buildHolding,grossTaxIncome,taxIncome,landAPI,exportRevenue,archetypes,rosterFor,individualAncestry,ensureAnimalForm,applyNewIndividualGender,migrateAncestryLabels,childAncestry,canonicalAncestry,migrateAges,ageProfile,stagedAge,applyRegnalName,validRuler,makePerson,maxAge,hash,rng,name,record,remember,ages,tradeRevenue};
});

