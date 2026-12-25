/* Personal equipment, separate from archival relic custody and mount ownership.
   Item examples are generated gameplay objects, informed by recorded exports. */
(function(root,f){const E=f();if(typeof module==='object'&&module.exports)module.exports=E;else root.AxranEquipment=E})(globalThis,function(){
'use strict';
const SLOTS=['weapon','attire','wondrous'];
const TYPES={
 blade:{name:'Masterwork blade',slot:'weapon',price:22,effect:{martial:1},lore:"A carefully balanced blade, with a well-fitted grip and an edge worthy of its bearer."},
 spear:{name:'Masterwork spear',slot:'weapon',price:22,effect:{martial:1},source:'gandra-the-spearhome',lore:"Gandran smiths fashion finely balanced spearheads intended to outlast the hands that wield them."},
 elemental:{name:'Elemental-forged blade',slot:'weapon',price:36,effect:{martial:2},source:'new-aluzare-the-elemental-revolution',lore:"New Aluzare’s smiths infuse the metal with elemental magic; subtle currents shimmer along the blade."},
 coldiron:{name:'Cold iron weapon',slot:'weapon',price:32,effect:{martial:2},source:'myrfevung-the-coldiron-bog',lore:"Worked in the bogs of Myrfevung, its austere cold-iron edge bears the colours of untouched metal."},
 spectral:{name:'Ghost-hunting blade',slot:'weapon',price:32,effect:{martial:1,intrigue:1},source:'ribenia-the-clanhold-of-the-midnight-sea',lore:"Made for the ghost hunters of Ribenia, with a pale edge and a grip shaped for long nights at sea."},
 duelist:{name:'Duelist’s rapier',slot:'weapon',price:28,effect:{martial:1,diplomacy:1},source:'the-grand-stalemate-livso-soliv-and-vilos',lore:"An elegant weapon in the Grand Stalemate’s tradition of careful swordsmanship and conspicuous skill."},
 armour:{name:'Fitted armour',slot:'attire',price:24,effect:{protection:2},lore:"Artisans have fitted this armour to its wearer, keeping the weight balanced and the movement free."},
 bulette:{name:'Bulette-hide armour',slot:'attire',price:31,effect:{protection:3},source:'bulren-clanholds',lore:"Dense overlapping panels of bulette hide resist damage while retaining the flexibility prized in Bulren."},
 delarr:{name:'Delarr harness',slot:'attire',price:32,effect:{protection:2,martial:1},source:'delarr',lore:"The armourers of Delarr take pride in finely fitted harnesses that combine a soldier’s protection with a knight’s bearing."},
 robes:{name:'Court robes',slot:'attire',price:18,effect:{diplomacy:1},lore:"Layered cloth, careful embroidery and a flattering cut make an impression before the wearer speaks."},
 fur:{name:'Granbaaur winter mantle',slot:'attire',price:26,effect:{diplomacy:1,protection:1},source:'granbaaur-into-the-pale',lore:"Granbaaur’s weavers and furriers have fashioned a warm mantle with the rich textures of its northern garments."},
 adaptive:{name:'Shapeshifter’s attire',slot:'attire',price:30,effect:{intrigue:1,diplomacy:1},source:'alacruth-of-shifting-form',lore:"Alacruth’s tailors make garments for unusual forms; clever fastenings and flexible cloth move with the wearer."},
 charm:{name:'Protective talisman',slot:'wondrous',price:20,effect:{protection:1,stewardship:1},lore:"Hung close to the heart, its small wards help steady the bearer through long and difficult days."},
 maradan:{name:'Enchanted signet',slot:'wondrous',price:35,effect:{diplomacy:2},source:'maradan-the-crown-mountains',lore:"Maradan’s jewellers set a subtle enchantment into the signet, lending each deliberate gesture a little gravitas."},
 restoration:{name:'Restorative amulet',slot:'wondrous',price:36,effect:{protection:3},source:'jekash-the-unicorn-university',lore:"Fashioned by restorers of Jekash, the amulet carries a gentle restorative enchantment at its centre."},
 dream:{name:'Dreaming veil',slot:'wondrous',price:28,effect:{intrigue:1,protection:1},source:'alati-the-dreaming-sands',lore:"Alati’s dream-weavers place delicate sleep enchantments into the folds of this soft, shifting veil."},
 winter:{name:'Frost ward',slot:'wondrous',price:30,effect:{protection:2,stewardship:1},source:'haxadruk-the-wyrm-witches',lore:"An icy design holds the cold magic favoured by the wyrm-witches of Haxadruk."},
 navigation:{name:'Wayfinding charm',slot:'wondrous',price:28,effect:{stewardship:2},source:'nation-of-everchanging-portals',lore:"A curious little charm that helps its bearer keep bearings when doorways and paths lie uncertain."},
 truth:{name:'Truth-scribe seal',slot:'wondrous',price:30,effect:{diplomacy:1,intrigue:1},source:'kingdom-of-irith-the-hosts-of-history',lore:"Irith’s scribes fashioned this engraved seal with truth magic and the exacting care of their legal tradition."},
 bloodiron:{"name":"Blood-iron longsword","slot":"weapon","price":42,"effect":{"martial":2},"source":"xeritalum-the-blood-iron-blades","lore":"Blood-iron smiths work a crimson seam through this blade. It is a new commission, not one of the ruling swords."},
 shadowblade:{"name":"Conjured-shadow dagger","slot":"weapon","price":35,"effect":{"martial":1,"intrigue":1},"source":"cimorith-those-that-live-in-shadow","lore":"Quasi-real shadow is shaped into a dark blade that seems to lose its edge when seen sideways."},
 fungal:{"name":"Fungal war mace","slot":"weapon","price":30,"effect":{"martial":2},"source":"iomeg-the-mushroom-kingdom","lore":"Iomeg’s warcraft turns tough fungal forms into an unusual, weighty mace."},
 sunlance:{"name":"Solar lance","slot":"weapon","price":33,"effect":{"martial":1,"diplomacy":1},"source":"greimat-the-sun-empire","lore":"A white-and-gold lance fashioned by imperial weaponsmiths in the colours of the Sun Empire."},
 bladedscarf:{"name":"Bladed scarf","slot":"weapon","price":33,"effect":{"martial":1,"diplomacy":1},"source":"pazal-the-blade-dancers","lore":"Pazal’s blade-dancers weave sharp edges through flowing cloth, making the weapon graceful as it moves."},
 coldheads:{"name":"Cold-iron spear","slot":"weapon","price":35,"effect":{"martial":2},"source":"myrfevung-the-coldiron-bog","lore":"A durable cold-iron spearhead, worked from Myrfevung’s bog iron in the tradition of fey-resistant weapons."},
 crossbow:{"name":"Clockwork crossbow","slot":"weapon","price":39,"effect":{"martial":2},"source":"kingdom-of-sidwisidis-artisans-extraordinaire","lore":"Sidwisidian precision workshops assemble a carefully fitted crossbow with brass mechanisms."},
 lightblade:{"name":"Luminous warding blade","slot":"weapon","price":35,"effect":{"martial":1,"protection":1},"source":"the-high-temple-of-havenlight","lore":"Havenlight’s light-based alchemy gives the edge a soft, unmistakable radiance."},
 demonbane:{"name":"Demon-slaying weapon","slot":"weapon","price":40,"effect":{"martial":2},"source":"laohcherr-1000-golden-guardians","lore":"A weapon bearing the protective goldwork and demon-slaying enchantments of the Golden Guardians."},
 warhammer:{"name":"Shining Star warhammer","slot":"weapon","price":32,"effect":{"martial":2},"source":"kulvarian-bastion","lore":"A warhammer with gilt stars and ornate heraldry in the Shining Star tradition."},
 ravenbow:{"name":"Raven longbow","slot":"weapon","price":29,"effect":{"martial":1,"intrigue":1},"source":"kulvarian-bastion","lore":"A longbow with feathered ornament, a familiar choice among the Order of the Raven."},
 dragonaxe:{"name":"Dragon-order axe","slot":"weapon","price":34,"effect":{"martial":1,"diplomacy":1},"source":"kulvarian-bastion","lore":"Painted and engraved in the flamboyant manner of the Dragon knights, with an elaborate beast motif."},
 blackplate:{"name":"Black knight plate","slot":"attire","price":38,"effect":{"protection":3,"martial":1},"source":"kulvarian-bastion","lore":"Plain black plate follows the Bastion’s imposing mounted formation tradition."},
 feathercloak:{"name":"Raven feather cloak","slot":"attire","price":27,"effect":{"intrigue":2},"source":"kulvarian-bastion","lore":"The Raven order’s familiar cloak combines dark cloth and feathers with a flexible lining."},
 wallshield:{"name":"Shield-order tower shield","slot":"attire","price":36,"effect":{"protection":4},"source":"kulvarian-bastion","lore":"Heavy construction and a broad, nearly wall-like face follow the Order of the Shield."},
 animalhelm:{"name":"Beast-crested helm","slot":"attire","price":29,"effect":{"protection":2,"diplomacy":1},"source":"kulvarian-bastion","lore":"A sculpted animal crest crowns this flamboyant helmet, echoing the Dragon knights’ ornamental armour."},
 skyharness:{"name":"Griffon rider’s mail","slot":"attire","price":32,"effect":{"protection":2,"stewardship":1},"source":"kulvarian-bastion","lore":"Light mail, leather and warm lining suit the Order of the Griffin’s long flights."},
 shapemask:{"name":"Shifting house mask","slot":"attire","price":35,"effect":{"intrigue":2,"diplomacy":1},"source":"alacruth-of-shifting-form","lore":"A noble mask in Alacruth’s tradition of house heraldry and shapeshifting adornment; the house emblem can be commissioned."},
 blackout:{"name":"Lightproof mantle","slot":"attire","price":26,"effect":{"intrigue":1,"protection":1},"source":"the-high-temple-of-havenlight","lore":"Dense black fabric woven to block the brilliant light of Havenlight’s capital."},
 cataleather:{"name":"Cataviedan leather coat","slot":"attire","price":24,"effect":{"protection":1,"diplomacy":1},"source":"cataviedo-the-golden-plain","lore":"A coat of fine worked leather with bright trim from Cataviedo’s leather and textile artisans."},
 winterplate:{"name":"Cold rider’s armour","slot":"attire","price":39,"effect":{"protection":3,"martial":1},"source":"snowmore-winter-fae-court","lore":"Winter fey armour built in the manner of the Round’s cold riders, with a pale frost-like finish."},
 goldvest:{"name":"Golden Guardian vestment","slot":"attire","price":33,"effect":{"protection":2,"diplomacy":1},"source":"laohcherr-1000-golden-guardians","lore":"Gold-thread textiles and protective workmanship recall the Golden Guardians' hidden mountain keeps."},
 mountainpelt:{"name":"Kahavian mountain pelt","slot":"attire","price":27,"effect":{"protection":2,"stewardship":1},"source":"kahavia-the-blood-dukedom","lore":"A thick pelt cut for mountain travel, fastened with a fine silver clasp."},
 krakenlamp:{"name":"Kraken-oil lantern","slot":"wondrous","price":29,"effect":{"intrigue":1,"protection":1},"source":"ribenia-the-clanhold-of-the-midnight-sea","lore":"A seafarer’s lantern burns oil sold by Ribenia’s whalers and ghost hunters."},
 flailshell:{"name":"Flail-snail shell shield","slot":"attire","price":36,"effect":{"protection":3,"intrigue":1},"source":"iomeg-the-mushroom-kingdom","lore":"A fragment of the prized flail snail shell forms a shield of iridescent, unsettling colours."},
 aethermail:{"name":"Aetherpowder mail","slot":"attire","price":42,"effect":{"protection":3,"stewardship":1},"source":"zwergerkin-free-holds","lore":"The holds’ processed aetherpowder enriches the enchantment of this dwarven mail."},
 skycrystal:{"name":"Sky-crystal pendant","slot":"wondrous","price":35,"effect":{"stewardship":2,"protection":1},"source":"the-kingdom-of-skarr-shee","lore":"A pendant made around one of Skarr-Shee’s famous sky crystals; it gently resists its own weight."},
 fulgurite:{"name":"Fulgurite wand","slot":"wondrous","price":32,"effect":{"martial":1,"intrigue":1},"source":"fulminia-the-lightning-peak","lore":"Branching glass formed by lightning becomes the focus of a small magical wand."},
 bottledlightning:{"name":"Bottled lightning","slot":"wondrous","price":34,"effect":{"martial":1,"protection":1},"source":"fulminia-the-lightning-peak","lore":"A reinforced vessel from Skycastle’s storm country contains a wandering arc of bottled lightning."},
 mirror:{"name":"Arghastian scrying mirror","slot":"wondrous","price":36,"effect":{"intrigue":2},"source":"the-tower-of-arghast","lore":"A small hand mirror made in the Tower’s magical mirror workshops, not the famed Guardian Mirror."},
 stoneblood:{"name":"Petrification antidote","slot":"wondrous","price":34,"effect":{"protection":3},"source":"iwaar-the-stone-guard","lore":"A sealed restorative preparation derived from Iwaar’s preserved basilisk and medusa blood."},
 harrow:{"name":"Xadali harrow deck","slot":"wondrous","price":36,"effect":{"intrigue":2,"stewardship":1},"source":"xadal-the-beloved-augury","lore":"An artisanal magical deck from Xadal’s division of diviners, with hand-painted cards and a fitted case."},
 translator:{"name":"Wordworker’s translation tablet","slot":"wondrous","price":32,"effect":{"diplomacy":2},"source":"taalik-the-wordworkers","lore":"Inscribed with word magic, this portable slab assists communication across languages."},
 egobook:{"name":"Ego-infused folio","slot":"wondrous","price":48,"effect":{"stewardship":2,"intrigue":1},"source":"ukare-land-of-legacy","lore":"A newly commissioned book with an echo of an artisan’s learning. It is neither a famous heirloom nor a living captive."},
 egoblade:{"name":"Ego-infused sword","slot":"weapon","price":48,"effect":{"martial":2,"intrigue":1},"source":"ukare-land-of-legacy","lore":"A freshly made sword houses a copy of a swordmaster’s craft and judgment, following Ukare’s practice of preserved egos."},
 maradanring:{"name":"Goldsmith’s ring","slot":"wondrous","price":37,"effect":{"diplomacy":2,"stewardship":1},"source":"maradan-the-crown-mountains","lore":"A carefully commissioned gold band set with fine stones and small enchantments. Maradan’s celebrated ancient artefacts remain elsewhere."},
 platinumguard:{"name":"Sehlen silver-platinum shield","slot":"attire","price":36,"effect":{"protection":3,"diplomacy":1},"source":"sehlen-fortress-of-the-dragon","lore":"Silver and platinum work embellishes a shield made by Sehlen’s armoursmiths, with a river-road motif."},
 archivebook:{"name":"Dovarian historical folio","slot":"wondrous","price":29,"effect":{"stewardship":1,"intrigue":1},"source":"dovaris-ardents-of-order","lore":"A finely copied history from Dovaris’s book trade, with references to the long war and its records."},
 tactics:{"name":"Phoenix tactics manual","slot":"wondrous","price":33,"effect":{"martial":1,"stewardship":1},"source":"jorvurr-the-phoenix-academy","lore":"A practical copy of the Phoenix Academy’s tactical series, diagrams and marginal notes included."},
 instrument:{"name":"Dianoréan harp","slot":"wondrous","price":31,"effect":{"diplomacy":2},"source":"dianor-city-of-songs","lore":"An elegant portable harp crafted in the city celebrated for instruments and bards."},
 compass:{"name":"Sidwisidian compass","slot":"wondrous","price":27,"effect":{"stewardship":2},"source":"kingdom-of-sidwisidis-artisans-extraordinaire","lore":"A precision compass of brass and glass from Sidwisidis, made to take a traveller’s bearings."},
 watch:{"name":"Sidwisidian pocket watch","slot":"wondrous","price":30,"effect":{"stewardship":1,"intrigue":1},"source":"kingdom-of-sidwisidis-artisans-extraordinaire","lore":"A precise little watch with a hinged case and delicate mechanical works."},
 sealward:{"name":"Archal sealing tablet","slot":"wondrous","price":34,"effect":{"protection":2,"intrigue":1},"source":"archal-the-exiles-lake","lore":"A new tablet fashioned in the Exiles’ Lake tradition of sealing techniques, inlaid with river gold."},
 crystalward:{"name":"Urozul healing crystal","slot":"wondrous","price":38,"effect":{"protection":3},"source":"urozul-the-blessed-wild","lore":"A small crystal purchased from Urozul’s exported crystallised magics, mounted with a botanical pattern."},
 soulsetting:{"name":"Ronem soul-gem setting","slot":"wondrous","price":39,"effect":{"stewardship":2,"protection":1},"source":"ronem-the-ensouled-refuge","lore":"A bronze setting for an unawakened soul gem, prepared by Ronem’s construct fabricators; it contains no bound soul."},
 meteorplate:{"name":"Erifosi meteor-metal bracer","slot":"attire","price":40,"effect":{"protection":3,"stewardship":1},"source":"erifos","lore":"A bracer pieced together from the strange metal recovered in Erifos, its surface luminous and unfamiliar."},
 ceremonial:{"name":"Quivon audit ledger","slot":"wondrous","price":26,"effect":{"stewardship":2},"source":"quivon-the-debtors-princedom","lore":"A carefully ruled account book prepared for Quivon’s exacting tradition of recurring audits."},
 ink:{"name":"Folone scribe kit","slot":"wondrous","price":25,"effect":{"intrigue":1,"stewardship":1},"source":"the-free-city-of-folone","lore":"An ink bottle, quills and small metal type from the printing city of Folone."}
};
const Road=globalThis.AxranRoadLaw||(typeof module==='object'&&module.exports?(()=>{try{return require('./road-law.js')}catch{return null}})():null);
const OUT=new Set(['ashtarai-tribal-lands','dominion-of-elcaria','krajlask-the-ends-of-the-mithral-horde','the-empire-of-oplaria-the-sultan-of-sultans','the-queendom-of-tarn-wielders-of-the-banshee-crown','the-grand-trade-states-of-reshutar','the-lands-of-the-zoris-tribes']);
const alive=p=>p&&p.alive!==false&&!p.deceased&&!p.dynastyMovedTo,valid=(w,id)=>w.actors[id]?.active&&!OUT.has(id);
const label=(defs,id)=>defs[id]?.name||id;
const clamp=(n,l,h)=>Math.max(l,Math.min(h,Math.round(n||0)));
function state(w){return w.equipment||(w.equipment={version:1,serial:0,items:{},orders:[],last:{},gift:{},ledger:{artisan:0,foreignPaid:0,marketPaid:0,sales:0}})}
function people(a,arch=false){const list=[a?.ruler,a?.house?.spouse,...(a?.house?.children||[]),...(a?.house?.siblings||[]),...(a?.house?.kin||[]),...(a?.council||[]),...(arch?a?.former||[]:[])];const seen=new Set();return list.filter(p=>alive(p)&&p.id&&!p.foreign&&!p.collectiveOffice&&!seen.has(p.id)&&seen.add(p.id));}
const equipmentOwner=a=>a?.ruler?.collectiveOffice?people(a)[0]:a?.ruler;
const person=(w,realm,id,arch=false)=>people(w.actors[realm],arch).find(p=>p.id===id);
const inv=(w,id)=>Object.values(state(w).items).filter(x=>x.realm===id&&!x.market);
const market=(w,id)=>Object.values(state(w).items).filter(x=>x.realm===id&&x.market);
const owned=(w,id,pid)=>inv(w,id).filter(x=>x.person===pid);
function sourceAvailable(w,realm,source,defs){
 if(!valid(w,source)||!valid(w,realm))return false;
 if(source===realm)return true;
 const a=w.actors[realm],e=w.ties?.[[source,realm].sort().join('|')];
 if(e?.rival||e?.conflict)return false;
 return !!(e?.knowledge||e?.ally||(a.nearby||[]).includes(source)||(defs[realm]?.friendly||[]).includes(source));
}
function history(i,turn,kind,detail){i.history.push({turn,kind,detail});if(i.history.length>8)i.history.shift();}
function rec(w,api,turn,id,kind,target,detail){api?.record?.(w,turn,id,kind,target,detail,true);}
// Names are newly bestowed epithets, not lists of pre-existing relics.
const NAMES={
 blade:[['Argent','Dawnlit','Ashen','Patient','Ember','Gilded','Quiet','Verdigris'],['Oath','Promise','Edge','Mercy','Vigil','Song','Defiance','Keeper']],
 spear:[['Far','Ivory','Red','Iron','White','Steadfast','Windborne','Waking'],['Thunder','Hunter','Reach','Standard','Witness','Dawn','Lancer','Talon']],
 elemental:[['Cinder','Storm','Glacial','Kindled','Shivering','Thundering','Molten','Heartspark'],['Edge','Breath','Fang','Heart','Rift','Reprisal','Crown','Brand']],
 coldiron:[['Bog','Hollow','Pale','Cold','Reed','Dark','Winter','Moonless'],['Stillness','Thorn','Bite','Silence','Iron','Warden','Vigil','Oath']],
 spectral:[['Salt','Moonlit','Hollow','Midnight','Grave','Luminous','Blackwater','Lantern'],['Watcher','Wake','Harbour','Requiem','Vigil','Beacon','Silence','Call']],
 duelist:[['Silver','Crimson','Velvet','Quick','Merry','Artful','Golden','Polished'],['Retort','Courtesy','Flourish','Salute','Repartee','Measure','Tempo','Wit']],
 armour:[['Iron','Steady','Copper','Ash','Unbroken','Deep','Faithful','Bound'],['Mantle','Bulwark','Haven','Guard','Shell','Ward','Bastion','Promise']],
 bulette:[['Stone','Burrow','Terracotta','Granite','Ochre','Cliff','Earth','Slate'],['Hide','Carapace','Shell','Bulwark','Warden','Mantle','Guard','Refuge']],
 delarr:[['Scarlet','Steel','Sable','Stalwart','Crimson','Ivory','Riven','Honoured'],['Harness','Armour','Guard','Standard','Plate','Aegis','Vow','Bastion']],
 robes:[['Velvet','Silken','Gilt','Pearl','Carmine','Faded','Embroidered','Sapphire'],['Courtesy','Grace','Mantle','Finery','Vestment','Welcome','Raiment','Splendour']],
 fur:[['Snow','Silver','Pale','Hearth','Winter','Twilight','Northern','Frost'],['Mantle','Shelter','Refuge','Warmth','Cloak','Haven','Comfort','Hush']],
 adaptive:[['Shifting','Manyfold','Willow','Dappled','Silken','Malleable','Travelling','Chameleon'],['Mantle','Shape','Silhouette','Finery','Raiment','Veil','Vestment','Thread']],
 charm:[['Quiet','Amber','Hearth','Little','Steady','Copper','Silver','Faithful'],['Ward','Heart','Promise','Solace','Beacon','Watch','Keepsake','Shelter']],
 maradan:[['Golden','Sapphire','Ruby','Argent','Amethyst','Pearl','Crowned','Radiant'],['Signet','Grace','Seal','Accord','Word','Concord','Ring','Promise']],
 restoration:[['Merciful','Verdant','Mended','Gentle','Clear','Renewed','Living','Patient'],['Heart','Breath','Solace','Spring','Touch','Comfort','Hope','Balm']],
 dream:[['Sleeping','Starry','Dusk','Violet','Dreaming','Moonlit','Silken','Mist'],['Veil','Reverie','Lullaby','Whisper','Curtain','Vision','Hush','Mirage']],
 winter:[['Frostbound','Icy','Winter','Snowlit','Crystal','Rime','White','Glacial'],['Ward','Heart','Star','Breath','Rune','Shield','Haven','Slumber']],
 navigation:[['Far','Wandering','North','Waking','Bright','Open','Turning','Hidden'],['Needle','Compass','Door','Road','Star','Guide','Way','Beacon']],
 truth:[['Clear','Witness','Honest','Written','Certain','Gilded','Measured','Solemn'],['Seal','Word','Pledge','Record','Oath','Testament','Accord','Witness']],
 bloodiron:[["Blood","Crimson","Sanguine","Red","Iron","Russet","Scarlet","Ember"],["Oath","Fang","Blade","Judgment","Edge","Sunder","Claw","Resolve"]],
 shadowblade:[["Umbral","Hollow","Evening","Black","Veiled","Shade","Soft","Obscure"],["Whisper","Shade","Needle","Silence","Shiv","Stillness","Edge","Veil"]],
 fungal:[["Spore","Amber","Mycelial","Green","Capped","Umber","Moss","Rooted"],["Thumper","Mace","Spire","Crush","Knocker","Maul","Club","Branch"]],
 sunlance:[["Solar","White","Gilded","Noonday","Radiant","Golden","Aureate","Bright"],["Ray","Lance","Standard","Pledge","Spear","Glory","Reach","Flare"]],
 bladedscarf:[["Flowing","Crimson","Scarlet","Silken","Dancing","Quick","Azure","Spun"],["Scarf","Flourish","Measure","Waltz","Whirl","Ribbon","Step","Turn"]],
 coldheads:[["Bog","Pale","Gray","Cold","Iron","Dusky","Reed","Slate"],["Point","Reach","Spear","Ward","Thorn","Spine","Lancer","Watch"]],
 crossbow:[["Brass","Ticking","Clockwork","Precision","Tempered","Measured","Spring","Golden"],["Bolt","Clock","Crank","Notch","Snap","Reach","Spring","Twang"]],
 lightblade:[["Dawnlit","Lucent","Day","White","Kindled","Light","Sunlit","Auroral"],["Beacon","Edge","Radiance","Vigil","Ray","Guard","Pledge","Glow"]],
 demonbane:[["Golden","Bound","Hallowed","Steady","Sanctified","Consecrated","Solemn","Ringed"],["Bane","Guard","Edge","Vow","Brand","Promise","Watch","Vigil"]],
 warhammer:[["Gilded","Starlit","Argent","Honoured","Bright","Steadfast","Radiant","Silver"],["Hammer","Justice","Star","Maul","Admonition","Blow","Oath","Judgment"]],
 ravenbow:[["Raven","Feather","Dusk","Black","Fletched","Quiet","Sable","Midnight"],["Bow","Flight","Arrow","Silence","Reach","Whisper","Shot","Feather"]],
 dragonaxe:[["Dragon","Azure","Painted","Fiery","Storm","Scarlet","Wild","Ornate"],["Axe","Fang","Claw","Roar","Flare","Scale","Chop","Strike"]],
 blackplate:[["Black","Onyx","Sable","Shadow","Midnight","Unbroken","Dark","Iron"],["Harness","Line","Plate","Wall","Host","Guard","Aegis","Shell"]],
 feathercloak:[["Feather","Raven","Ashen","Dusky","Black","Quiet","Hidden","Windborne"],["Mantle","Cloak","Flight","Veil","Shade","Wing","Watch","Shawl"]],
 wallshield:[["Stone","Massive","Bound","Iron","Fortified","Strong","Stalwart","Unshaken"],["Wall","Rampart","Bulwark","Bastion","Shield","Door","Aegis","Fort"]],
 animalhelm:[["Wild","Beast","Painted","Gold","Crimson","Engraved","Roaring","Vivid"],["Crest","Jaws","Visor","Helm","Crown","Roar","Mask","Horns"]],
 skyharness:[["Wind","Winged","Cloud","High","Feather","Airborne","Silver","Sky"],["Harness","Mail","Flight","Coat","Guard","Saddle","Mantle","Shell"]],
 shapemask:[["Manyfold","Veiled","Shifting","Painted","Silken","Moonlit","Secret","Changing"],["Mask","Face","Visage","Glass","Reflection","Veil","Persona","Shape"]],
 blackout:[["Lightless","Dusk","Blackout","Deep","Ink","Shadow","Dark","Night"],["Mantle","Curtain","Refuge","Shade","Veil","Canopy","Cloak","Hood"]],
 cataleather:[["Crimson","Golden","Soft","Embossed","Honey","Warm","Russet","Burnished"],["Coat","Leather","Robe","Mantle","Jack","Grace","Raiment","Finery"]],
 winterplate:[["Frost","Glacial","Icebound","Winter","White","Cold","Silver","Crystal"],["Plate","Harness","Guard","Shell","Winterwall","Aegis","Hauberk","Armour"]],
 goldvest:[["Golden","Ringed","Sunlit","Consecrated","Silken","Hallowed","Gilded","Amber"],["Vestment","Cloak","Raiment","Mantle","Ward","Grace","Robe","Vow"]],
 mountainpelt:[["Mountain","Silver","Frost","Warm","Tawny","Wind","Umber","Stone"],["Pelt","Mantle","Refuge","Coat","Fur","Hide","Shelter","Cloak"]],
 krakenlamp:[["Brine","Kraken","Seafoam","Midnight","Tide","Moon","Blue","Deep"],["Lamp","Lantern","Watch","Beacon","Light","Glow","Harbour","Wake"]],
 flailshell:[["Iridescent","Spiral","Prismatic","Snail","Spectral","Opal","Rainbow","Pearl"],["Shell","Shield","Carapace","Guard","Swirl","Aegis","Vortex","Ward"]],
 aethermail:[["Aether","Azure","Runed","Deep","Ore","Glowing","Blue","Steel"],["Mail","Harness","Weave","Guard","Aegis","Mesh","Chain","Shell"]],
 skycrystal:[["Sky","Floating","Azure","Cloud","High","Airborne","Clear","Wind"],["Pendant","Star","Shard","Crystal","Drift","Feather","Lift","Point"]],
 fulgurite:[["Storm","Glass","Scorched","Branch","Lightning","Blue","Clear","Thunder"],["Wand","Branch","Spire","Fork","Rod","Spark","Prism","Flash"]],
 bottledlightning:[["Thundering","Caged","Blue","Charged","Sparking","Storm","Static","Glowing"],["Flask","Vial","Thunder","Spark","Cage","Light","Arc","Vessel"]],
 mirror:[["Silver","Reflecting","Curved","Mirror","Glass","Polished","Shining","Still"],["Mirror","Eye","Reflection","Window","Glance","Lens","Surface","Pool"]],
 stoneblood:[["Stone","Green","Sealed","Vitreous","Restoring","Merciful","Clear","Amber"],["Vial","Antidote","Balm","Solace","Renewal","Release","Essence","Remedy"]],
 harrow:[["Harrow","Painted","Fated","Silver","Divining","Gilded","Turning","Starry"],["Deck","Augury","Fate","Spread","Vision","Draw","Pattern","Oracle"]],
 translator:[["Written","Speaking","Clear","True","Carved","Resonant","Manytongued","Inscribed"],["Tablet","Word","Voice","Phrase","Script","Utterance","Accord","Speech"]],
 egobook:[["Remembered","Ancient","Learned","Quiet","Sapient","Bound","Patient","Speaking"],["Folio","Memory","Ego","Testament","Voice","Lesson","Record","Counsel"]],
 egoblade:[["Knowing","Remembered","Whispering","Bound","Learned","Quiet","Old","Speaking"],["Blade","Fang","Lesson","Will","Memory","Master","Voice","Edge"]],
 maradanring:[["Gold","Diamond","Ruby","Silver","Emerald","Gilded","Bejewelled","Argent"],["Ring","Band","Promise","Accord","Loop","Signet","Seal","Grace"]],
 platinumguard:[["Silver","Platinum","Argent","Dragon","Wayward","Road","Lustrous","Pale"],["Shield","Guard","Aegis","Way","Gate","Rampart","Watch","Promise"]],
 archivebook:[["Illuminated","Tall","Bound","Chronicle","Gilt","Written","Old","Patched"],["Folio","History","Record","Annals","Chronicle","Index","Account","Ledger"]],
 tactics:[["Phoenix","Flame","Measured","Revised","Field","Annotated","Martial","Crimson"],["Manual","Formation","Lesson","Treatise","Map","Order","Doctrine","Guide"]],
 instrument:[["Songful","Golden","Silver","Maple","Singing","Resonant","Rose","Gilt"],["Harp","Serenade","Song","Chord","Verse","Refrain","Air","Note"]],
 compass:[["Brass","True","Measured","North","Far","Calibrated","Clear","Steady"],["Compass","Needle","Guide","Bearing","Way","Point","Path","Navigator"]],
 watch:[["Ticking","Brass","Measured","Silver","Golden","Exact","Quiet","Round"],["Watch","Clock","Hour","Minute","Beat","Time","Pulse","Tempo"]],
 sealward:[["Bound","Sealed","River","Ancient","Still","Golden","Carved","Quiet"],["Tablet","Seal","Lock","Ward","Closure","Anchor","Vigil","Binding"]],
 crystalward:[["Verdant","Lifegiving","Prismatic","Green","Clear","Living","Rooted","Gentle"],["Crystal","Heart","Spring","Balm","Solace","Seed","Remedy","Breath"]],
 soulsetting:[["Bronze","Empty","Luminous","Patient","Crafted","Quiet","Golden","Hollow"],["Setting","Frame","Socket","Heart","Core","Facet","Gem","Cradle"]],
 meteorplate:[["Meteor","Starfall","Strange","Iridized","Ancient","Alien","Glowing","Metal"],["Bracer","Guard","Plate","Cuff","Brace","Aegis","Armlet","Clasp"]],
 ceremonial:[["Measured","Red","Black","Exact","Golden","Double","Balanced","Ordered"],["Ledger","Account","Audit","Record","Balance","Register","Book","Tally"]],
 ink:[["Ink","Printed","Written","Black","Scarlet","Fresh","Clear","Type"],["Kit","Quill","Script","Letter","Imprint","Press","Page","Record"]]
};
function nameHash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function itemName(type,defs,origin,serial,w){
 const pool=NAMES[type]||NAMES.charm,region=String(label(defs,origin)).split(',')[0].replace(/^The /i,'').trim(),used=new Set(Object.values(state(w).items).map(i=>i.name));
 const seek=nameHash(type+'|'+origin+'|'+serial),count=pool[0].length*pool[1].length;
 for(let j=0;j<count;j++){const n=(seek+j)%count,base=pool[0][n%pool[0].length]+' '+pool[1][Math.floor(n/pool[0].length)];if(!used.has(base))return base;if(!used.has(base+' of '+region))return base+' of '+region;}
 // Preserve a distinct evocative display even for exceptionally large workshops.
 const first=pool[0][seek%pool[0].length],last=pool[1][Math.floor(seek/pool[0].length)%pool[1].length],middle=NAMES.charm[0][Math.floor(seek/64)%NAMES.charm[0].length];return first+' '+middle+' '+last+' of '+region;
}
function prepareNames(w,defs){
 const s=state(w);if(s.namesVersion===1)return false;let changed=false;
 for(const i of Object.values(s.items)){
  const t=TYPES[i.type],n=Number(String(i.id).replace(/^eq-/,''));if(!t||!Number.isFinite(n)||i.history?.some(h=>h.kind==='named'))continue;
  const old=t.name+' · '+label(defs,i.origin)+' #'+n;if(i.name!==old)continue;
  i.legacyDisplayName=i.name;i.name=itemName(i.type,defs,i.origin,n,w);changed=true;
 }
 s.namesVersion=1;return changed;
}
function refresh(w,id){const a=w.actors[id];if(!a)return;if(a.ruler?.collectiveOffice){a.ruler.personalEquipment={};a.ruler.equipmentEffects={};}const local=inv(w,id).filter(i=>i.equipped);for(const p of people(a,true)){const items=local.filter(i=>i.person===p.id),slots={},effects={};for(const i of items){if(!TYPES[i.type])continue;if(slots[i.slot]){i.equipped=false;continue;}slots[i.slot]={id:i.id,name:i.name,effect:{...TYPES[i.type].effect}};for(const [k,v] of Object.entries(TYPES[i.type].effect))effects[k]=Math.min(k==='protection'?4:2,(effects[k]||0)+v);}p.personalEquipment=slots;p.equipmentEffects=effects;}}
function syncLocal(w,id,s){if(!w.actors[id]||!s?.ruler)return;refresh(w,id);const locals=[s.ruler,s.house?.spouse,...(s.house?.children||[]),...(s.house?.siblings||[]),...(s.house?.kin||[]),...(s.courtiers||[]),...(s.wards||[]),...(s.candidates||[]),...Object.values(s.positions||{})];for(const p of locals.filter(Boolean)){const x=person(w,id,p.dynId||p.id,true)||(p===s.ruler?w.actors[id].ruler:null);p.personalEquipment=x?.personalEquipment||{};p.equipmentEffects=x?.equipmentEffects||{};}}
function bonus(p,k){return clamp(p?.equipmentEffects?.[k],0,k==='protection'?4:2);}
function mint(w,id,pid,type,defs,turn,origin,reason){prepareNames(w,defs);const s=state(w),t=TYPES[type],n=++s.serial,i={id:'eq-'+n,type,slot:t.slot,name:itemName(type,defs,origin,n,w),origin,realm:id,person:pid||null,market:false,equipped:false,created:turn,history:[]};history(i,turn,'creation',reason);s.items[i.id]=i;return i;}
function reward(w,id,pid,type,defs,api,turn,source='Seasonal award',origin=id){if(!TYPES[type]||!valid(w,id)||!person(w,id,pid)||inv(w,id).length+state(w).orders.filter(o=>o.realm===id).length>=18)return {ok:false,why:'No eligible recipient or inventory space.'};const i=mint(w,id,pid,type,defs,turn,origin,source);const detail=person(w,id,pid).name+' received '+i.name+' ('+source+').';rec(w,api,turn,id,'equipment award',null,detail);refresh(w,id);return {ok:true,item:i,detail};}
function quote(w,id,kind,opts,defs,turn=w.turn){const a=w.actors[id],s=state(w),pid=opts.person||equipmentOwner(a)?.id,p=person(w,id,pid),i=s.items[opts.item],t=TYPES[opts.type],source=opts.source||id;const fail=why=>({ok:false,why});if(!valid(w,id))return fail('No eligible Axran court.');
 if(['equip','unequip','gift','sell','rename'].includes(kind)){
  if(!i||i.realm!==id||i.market)return fail('This item is not in your court’s personal inventory.');
  if(kind==='equip'){if(!p||i.person&&i.person!==pid)return fail('Choose the owner, or recover an unassigned estate item.');if(i.equipped&&i.person===pid)return fail('This item is already equipped.');return {ok:true,cost:0,item:i,person:p};}
  if(kind==='unequip')return i.equipped?{ok:true,cost:0,item:i}:fail('The item is not equipped.');
  if(kind==='rename')return String(opts.name||'').trim().length>=1&&String(opts.name).length<=64?{ok:true,item:i,cost:0}:fail('Name must be 1–64 characters.');
  if(kind==='sell'){const m=w.trade?.markets?.[id],pay=Math.floor(TYPES[i.type].price*.45);if(!m||m.cash<pay||market(w,id).length>=8)return fail('Local buyers have insufficient funds or no market space.');return {ok:true,cost:-pay,item:i};}
  if(kind==='gift'){const dest=opts.targetRealm||id,target=person(w,dest,opts.targetPerson||equipmentOwner(w.actors[dest])?.id);if(!target||!valid(w,dest)||dest!==id&&!sourceAvailable(w,id,dest,defs)||dest===id&&target.id===i.person)return fail('Choose a distinct reachable living recipient.');if(dest!==id&&inv(w,dest).length+s.orders.filter(o=>o.realm===dest).length>=18)return fail('Recipient inventory is full, including paid commissions.');return {ok:true,cost:0,item:i,dest,target};}
 }
 if(!p)return fail('Choose a living person in this court.');
 if(inv(w,id).length+s.orders.filter(x=>x.realm===id).length>=18)return fail('Personal inventory is full (18 items).');
 if(kind==='buy-used'){if(!i?.market||!sourceAvailable(w,id,i.realm,defs))return fail('This market item is unavailable.');const cost=Math.ceil(TYPES[i.type].price*.75);if(a.gold<cost)return fail('Insufficient gold.');return {ok:true,cost,item:i,person:p,source:i.realm};}
 if(!['buy','commission'].includes(kind)||!t)return fail('Choose a valid item type.');
 if(t.source&&kind!=='commission')return fail('Source-specific items require commissioning.');
 if(t.source&&source!==t.source)return fail('Commission from the documented source realm.');
 if(!sourceAvailable(w,id,source,defs))return fail('The maker’s court is unavailable or unknown.');
 if(t.source&&kind==='commission'&&source!==id&&(Road||globalThis.AxranRoadLaw)?.passage(w,id,source,true).blocked)return fail('Barred roads prevent delivery of this commission.');
 if(turn-(s.last[id]??-99)<2)return fail('A new acquisition is available every two seasons.');
 const cost=t.price+(kind==='commission'?4:0);if(a.gold<cost)return fail('Insufficient gold.');
 return {ok:true,cost,person:p,source};
}
function perform(w,id,kind,opts,defs,api,turn=w.turn){const q=quote(w,id,kind,opts,defs,turn);if(!q.ok)return q;const s=state(w),a=w.actors[id],i=q.item;let detail='';
 if(kind==='equip'){for(const x of owned(w,id,q.person.id))if(x.slot===i.slot)x.equipped=false;i.person=q.person.id;i.equipped=true;detail=q.person.name+' equipped '+i.name+'.';history(i,turn,'equipped',detail);}
 else if(kind==='unequip'){i.equipped=false;detail=i.name+' was put away.';history(i,turn,'unequipped',detail);}
 else if(kind==='rename'){i.name=String(opts.name).trim();detail='The personal item was named '+i.name+'.';history(i,turn,'named',detail);}
 else if(kind==='gift'){const previous=i.person;i.person=q.target.id;i.realm=q.dest;i.equipped=false;detail=q.target.name+' received '+i.name+' as a gift.';history(i,turn,'gift',detail);const key=id+'>'+q.dest,mark=i.id+'>'+q.dest;
  if(q.dest!==id&&turn-(s.gift[key]??-99)>=4&&!i.giftedTo?.includes(q.dest)){const e=api?.relation?.(w,id,q.dest,defs);if(e){e.rel=clamp(e.rel+2,0,100);e.knowledge=true;}s.gift[key]=turn;(i.giftedTo||=[]).push(q.dest);if(i.giftedTo.length>30)i.giftedTo.shift();}refresh(w,q.dest);
 }
 else if(kind==='sell'){const price=-q.cost,m=w.trade.markets[id];m.cash-=price;a.gold+=price;s.ledger.sales+=price;i.person=null;i.market=true;i.equipped=false;detail='The local market paid '+price+' gold for '+i.name+'.';history(i,turn,'sold',detail);}
 else if(kind==='buy-used'){a.gold-=q.cost;const m=w.trade?.markets?.[q.source];if(m){const credited=Math.min(q.cost,Math.max(0,m.cashCap-m.cash));m.cash+=credited;s.ledger.marketPaid+=credited;s.ledger.artisan+=q.cost-credited;}else s.ledger.artisan+=q.cost;i.realm=id;i.person=q.person.id;i.market=false;i.equipped=false;detail=q.person.name+' purchased existing '+i.name+' for '+q.cost+' gold.';history(i,turn,'bought',detail);}
 else if(kind==='buy'||kind==='commission'){a.gold-=q.cost;if(q.source!==id){w.actors[q.source].gold+=q.cost;s.ledger.foreignPaid+=q.cost;}else s.ledger.artisan+=q.cost;s.last[id]=turn;
  if(kind==='commission'){s.orders.push({id:'eq-order-'+(++s.serial),realm:id,person:q.person.id,type:opts.type,source:q.source,due:turn+2,paid:q.cost});detail=q.person.name+' commissioned '+TYPES[opts.type].name+' from '+label(defs,q.source)+' for '+q.cost+' gold; due in two seasons.';}
  else{const x=mint(w,id,q.person.id,opts.type,defs,turn,q.source,'Purchased from local artisans');detail=q.person.name+' purchased '+x.name+' for '+q.cost+' gold.';}
 }
 refresh(w,id);rec(w,api,turn,id,'equipment '+kind,q.dest||q.source||null,detail);return {ok:true,detail,item:i};
}
function tick(w,defs,home,turn,api){prepareNames(w,defs);const s=state(w),registry=new Map();for(const a of Object.values(w.actors))for(const p of people(a))registry.set(p.id,a.id);for(const a of Object.values(w.actors))for(const p of people(a,true))if(!registry.has(p.id))registry.set(p.id,a.id);
 for(const i of Object.values(s.items)){if(i.market||!i.person)continue;const real=registry.get(i.person);if(real&&real!==i.realm){i.realm=real;history(i,turn,'relocation','The owner’s household moved.');}else if(!real){i.person=null;i.equipped=false;history(i,turn,'estate','The former owner is deceased or no longer in a living household.');rec(w,api,turn,i.realm,'equipment estate',null,i.name+' returned to the household estate.');}}
 for(const o of [...s.orders]){if(turn<o.due)continue;if(o.source!==o.realm&&(Road||globalThis.AxranRoadLaw)?.passage(w,o.realm,o.source,true).blocked){o.due=turn+1;o.delay=(o.delay||0)+1;continue;}const a=w.actors[o.realm];if(!a?.active){s.orders=s.orders.filter(x=>x!==o);continue;}const pid=person(w,o.realm,o.person)?o.person:null,x=mint(w,o.realm,pid,o.type,defs,turn,o.source,'Commission delivered');if(!pid)x.person=null;s.orders=s.orders.filter(z=>z!==o);rec(w,api,turn,o.realm,'equipment delivery',o.source,x.name+' was delivered to '+(pid?person(w,o.realm,pid).name:'the household estate')+'.');}
 for(const a of Object.values(w.actors)){if(!a.active)continue;refresh(w,a.id);}
}
function autoEquip(w,a){const p=equipmentOwner(a);if(!p)return;const choices=inv(w,a.id).filter(x=>!x.market&&(!x.person||x.person===p.id)&&!x.equipped);for(const slot of SLOTS){if(owned(w,a.id,p.id).some(i=>i.equipped&&i.slot===slot))continue;const i=choices.filter(x=>x.slot===slot).sort((x,y)=>TYPES[y.type].price-TYPES[x.type].price)[0];if(i){i.equipped=true;i.person=p.id;}}refresh(w,a.id);}
function giftChoice(w,a,defs,turn){const p=equipmentOwner(a),spare=inv(w,a.id).find(i=>!i.equipped&&i.person===p?.id);if(!spare)return null;const s=state(w);for(const e of Object.values(w.ties||{})){if(!e.ally||![e.a,e.b].includes(a.id))continue;const dest=e.a===a.id?e.b:e.a,b=w.actors[dest],recipient=equipmentOwner(b);if(!valid(w,dest)||!recipient||inv(w,dest).length>=12||turn-(s.gift[a.id+'>'+dest]??-99)<8||spare.giftedTo?.includes(dest)||owned(w,dest,recipient.id).some(i=>i.slot===spare.slot))continue;return {item:spare.id,targetRealm:dest,targetPerson:recipient.id};}return null;}
function aiScore(w,a,scores,defs,turn){const p=equipmentOwner(a);if(!valid(w,a.id)||!p)return;autoEquip(w,a);const s=state(w),n=owned(w,a.id,p.id).filter(i=>i.equipped).length;if(n<3&&a.gold>=58&&inv(w,a.id).length<10&&turn-(s.last[a.id]??-99)>=4&&!s.orders.some(o=>o.realm===a.id))scores.equipment=1.1;else if(n>=3&&inv(w,a.id).length>=4&&(p.traits||[]).some(t=>['Generous','Gregarious','Just'].includes(t))&&giftChoice(w,a,defs,turn))scores.equipment=.45;}
function ai(w,a,defs,api,turn,r){const p=equipmentOwner(a);if(!p)return {ok:false};const gift=giftChoice(w,a,defs,turn);if(gift&&owned(w,a.id,p.id).filter(i=>i.equipped).length>=3){const z=perform(w,a.id,'gift',gift,defs,api,turn);if(z.ok){autoEquip(w,w.actors[gift.targetRealm]);return z;}}const slots=SLOTS.filter(k=>!owned(w,a.id,p.id).some(i=>i.equipped&&i.slot===k)),choices=Object.entries(TYPES).filter(([k,t])=>slots.includes(t.slot)&&(!t.source||sourceAvailable(w,a.id,t.source,defs))&&a.gold>=t.price+30);if(!choices.length)return {ok:false};const [type,t]=choices[Math.floor(r()*choices.length)];const z=perform(w,a.id,t.source?'commission':'buy',{type,source:t.source||a.id,person:p.id},defs,api,turn);if(z.ok)autoEquip(w,a);return z;}
function awardActivity(w,a,kind,dest,defs,api,turn,r,win){if(!win||!['tournament','foreign-tournament','court-visit','symposium'].includes(kind)||inv(w,a.id).length>=12)return null;const s=state(w),key='award:'+a.id;if(turn-(s.last[key]??-99)<8||r()>.10)return null;const type=kind.includes('tournament')?'blade':kind==='court-visit'?'robes':'charm';s.last[key]=turn;const z=reward(w,a.id,equipmentOwner(a)?.id,type,defs,api,turn,'Prize or presentation at '+kind.replace('-',' '),dest||a.id);if(z.ok&&a.id!==w.home)autoEquip(w,a);return z;}
function describe(i){const t=TYPES[i.type];return t?Object.entries(t.effect).map(([k,v])=>(k==='protection'?'Health protection':k)+' +'+v).join(', '):'';}
return {SLOTS,TYPES,state,prepareNames,people,person,inv,market,owned,sourceAvailable,refresh,syncLocal,bonus,reward,quote,perform,tick,aiScore,ai,awardActivity,describe};
});
