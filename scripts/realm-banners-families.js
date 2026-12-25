/* Visual motif families, not new world canon. Existing country-list evidence grouped by terrain, economy, magic, and institutions. Source setting images from the user's Images of the Empire document; shared fallback landscapes explicitly illustrative. */
(function(root){
'use strict';
const FAMILIES=Object.freeze({
  "new-aluzare-the-elemental-revolution": "bespoke",
  "chamma-land-of-the-white-death": "bespoke",
  "greimat-the-sun-empire": "bespoke",
  "sehlen-fortress-of-the-dragon": "bespoke",
  "kulvarian-bastion": "bespoke",
  "banshee-moor": "gloaming",
  "cimorith-those-that-live-in-shadow": "gloaming",
  "dragonrest-the-dragons-graveyard": "gloaming",
  "duzendorf-the-twin-rulers": "gloaming",
  "fallen-margia": "gloaming",
  "grettany-the-lunar-princedom": "gloaming",
  "kahavia-the-blood-dukedom": "gloaming",
  "kotantyr-the-blackguard-mountain": "gloaming",
  "lodral-the-demonic-masters": "gloaming",
  "nadavka-the-city-of-curses": "gloaming",
  "nodivia-the-moon-dukedom": "gloaming",
  "tartalia-the-graveyard-of-ambition": "gloaming",
  "vimmori-the-land-of-long-revenge": "gloaming",
  "wahia-the-conclave-of-cultists": "gloaming",
  "xavik-hunters-of-the-dark": "gloaming",
  "drucinea-soldiers-rest": "gloaming",
  "the-land-of-storms-and-death": "gloaming",
  "sabrans-end": "gloaming",
  "lichfall": "gloaming",
  "fall-court": "gloaming",
  "skyming-land-of-eternal-night": "gloaming",
  "alstad-the-ends-of-the-empire": "pastoral",
  "bulren-clanholds": "pastoral",
  "isuquo-the-bountiful-feast": "pastoral",
  "ewica-the-gourmet-battlefield": "pastoral",
  "fracal-the-pugnacious-dukedom": "pastoral",
  "maxral-the-derby-state": "pastoral",
  "nimiv-the-wickermans-bounty": "pastoral",
  "quadon-the-peaceful-bondlands": "pastoral",
  "subperro-the-doglands": "pastoral",
  "tarwell-the-wheat-kingdom": "pastoral",
  "the-league-of-thorns": "pastoral",
  "cataviedo-the-golden-plain": "pastoral",
  "traetan-the-freehold": "pastoral",
  "republic-of-kadrua-the-plain-folk": "pastoral",
  "dovaris-ardents-of-order": "pastoral",
  "fraez-plary-hillbillys-moving-castle": "pastoral",
  "triana": "pastoral",
  "eversummer": "woodland",
  "iomeg-the-mushroom-kingdom": "woodland",
  "kraukr-the-herbalist-healers": "woodland",
  "lobolar-the-exploring-wolves": "woodland",
  "myrfevung-the-coldiron-bog": "woodland",
  "nyama-the-beast-lords": "woodland",
  "urozul-the-blessed-wild": "woodland",
  "virag-the-flowerlands": "woodland",
  "grove-of-the-first-circle": "woodland",
  "darazoi-the-wytchwood": "woodland",
  "yin-borae-the-unconquered-marquisate": "woodland",
  "nyedzviejia-the-reformed-lodge": "woodland",
  "deywek-tewteh-the-elfish-oldlands": "woodland",
  "saskyar-freeholds-the-monster-hunters": "woodland",
  "llevannvell-nature-everlasting-unending": "woodland",
  "avalon-spring-fae-court": "woodland",
  "yin-boare-summer-fae-court": "woodland",
  "avarna": "woodland",
  "amipalu-the-welcoming-fen": "wetland",
  "zuuralia-melinars-mire": "wetland",
  "adaral-the-toothy-coast": "maritime",
  "archal-the-exiles-lake": "maritime",
  "baktis-the-arctic-explorers": "maritime",
  "okyanul-the-sea-elf-land": "maritime",
  "ospralia-the-harliment": "maritime",
  "ostrovo-the-guardians-of-the-isle": "maritime",
  "sabral-the-former-capital": "maritime",
  "ribenia-the-clanhold-of-the-midnight-sea": "maritime",
  "veth-territories-the-twilight-fleet": "maritime",
  "siluren-the-river-passage-of-many-faces": "maritime",
  "suprington-palm-peaks": "maritime",
  "ladurwa-the-crown-of-goats": "mountain",
  "maradan-the-crown-mountains": "mountain",
  "mt-cerna-the-hunting-ground": "mountain",
  "rualed-the-enduring": "mountain",
  "tasivi-heirs-of-the-crimson-peaks": "mountain",
  "tojiko-the-fangs-of-kadou": "mountain",
  "swoedan-the-silent-mountains": "mountain",
  "black-peaks": "mountain",
  "fulminia-the-lightning-peak": "aerial",
  "hygriva-the-sky-sanctuary": "aerial",
  "jotnor-the-cloud-castle": "aerial",
  "tuvia-the-unified-chivalric-order-of-the-pegasus": "aerial",
  "the-kingdom-of-skarr-shee": "aerial",
  "iwaar-the-stone-guard": "subterranean",
  "kaledis-the-enlightened-glorious-kobold-republics": "subterranean",
  "zwergerkin-free-holds": "subterranean",
  "kren-the-gnawed-mountains": "subterranean",
  "suganda-pest-cavalry": "subterranean",
  "crimson-peaks-formerly-known-as-dagon": "subterranean",
  "raatza": "subterranean",
  "alati-the-dreaming-sands": "desert",
  "cindervale-the-burning-testament": "volcanic",
  "lunvert-tribes-of-fire-and-feather": "volcanic",
  "deiros-the-land-of-living-gods": "sacred",
  "dorothea-of-holy-yeast": "sacred",
  "havurex-the-holy-handle": "sacred",
  "the-high-temple-of-havenlight": "sacred",
  "jaadira-the-heroes-rest": "sacred",
  "laohcherr-1000-golden-guardians": "sacred",
  "merphit-keepers-of-the-blade": "sacred",
  "odanta-the-all-god-abbey": "sacred",
  "uhica-the-sanctuary-land": "sacred",
  "ula-home-of-sabrans-sage": "sacred",
  "yoral-the-phoenix-home": "sacred",
  "alacruth-of-shifting-form": "arcane",
  "the-tower-of-arghast": "arcane",
  "forest-of-eyes": "arcane",
  "haxadruk-the-wyrm-witches": "arcane",
  "jekash-the-unicorn-university": "arcane",
  "jinget-of-bloodmage-knights": "arcane",
  "jorvurr-the-phoenix-academy": "arcane",
  "presaka-of-fleeting-time": "arcane",
  "taalik-the-wordworkers": "arcane",
  "tabral-the-chroniclers-of-worlds": "arcane",
  "ukare-land-of-legacy": "arcane",
  "verelin-the-sorcerer-city": "arcane",
  "vrana-the-crow-lords": "arcane",
  "xadal-the-beloved-augury": "arcane",
  "yasak-reach-the-hidden-land": "arcane",
  "the-vault-of-ea": "arcane",
  "principality-of-celoran-pursuers-of-perfection": "arcane",
  "kingdom-of-irith-the-hosts-of-history": "arcane",
  "nation-of-everchanging-portals": "arcane",
  "fulwood": "arcane",
  "barroburg-the-clay-kiln": "civic",
  "echans-the-lottery-nobility": "civic",
  "the-free-city-of-folone": "civic",
  "pazal-the-blade-dancers": "civic",
  "quivon-the-debtors-princedom": "civic",
  "ronem-the-ensouled-refuge": "civic",
  "yudros-the-painted-wonder": "civic",
  "zarde-the-long-goodbye": "civic",
  "the-ugsr": "civic",
  "glemes-the-conglomerate-of-glemish-merchant-kings": "civic",
  "dianor-city-of-songs": "civic",
  "kingdom-of-sidwisidis-artisans-extraordinaire": "civic",
  "verin-city-of-thieves": "civic",
  "oprana-nation-under-songs": "civic",
  "paparazzi-spy-nation": "civic",
  "suvine": "civic",
  "erifos": "civic",
  "crumona-the-star-warden-hold": "martial",
  "gandra-the-spearhome": "martial",
  "the-grand-stalemate-livso-soliv-and-vilos": "martial",
  "soliv-grand-stalemate": "martial",
  "vilos-grand-stalemate": "martial",
  "ingeralia-the-celestial-host": "martial",
  "kurvia-of-the-great-tribe": "martial",
  "kutura-the-curse-slayers": "martial",
  "southwall": "martial",
  "xeritalum-the-blood-iron-blades": "martial",
  "not-county-the-forgotten-principality": "martial",
  "delarr": "martial",
  "granbaaur-into-the-pale": "winter",
  "snowmore-winter-fae-court": "winter",
  "outlands": "neutral",
  "rahad-rohad": "neutral"
});
const SETTINGS=new Set(["adaral-the-toothy-coast","amipalu-the-welcoming-fen","archal-the-exiles-lake","the-tower-of-arghast","banshee-moor","barroburg-the-clay-kiln","bulren-clanholds","cindervale-the-burning-testament","crumona-the-star-warden-hold","deiros-the-land-of-living-gods","dragonrest-the-dragons-graveyard","dorothea-of-holy-yeast","echans-the-lottery-nobility","eversummer","ewica-the-gourmet-battlefield","fallen-margia","the-free-city-of-folone","fracal-the-pugnacious-dukedom","fulminia-the-lightning-peak","gandra-the-spearhome","havurex-the-holy-handle","the-high-temple-of-havenlight","hygriva-the-sky-sanctuary","ingeralia-the-celestial-host","iomeg-the-mushroom-kingdom","jekash-the-unicorn-university","kahavia-the-blood-dukedom","kurvia-of-the-great-tribe","ladurwa-the-crown-of-goats","laohcherr-1000-golden-guardians","lodral-the-demonic-masters","maradan-the-crown-mountains","maxral-the-derby-state","merphit-keepers-of-the-blade","mt-cerna-the-hunting-ground","myrfevung-the-coldiron-bog","nadavka-the-city-of-curses","nimiv-the-wickermans-bounty","nodivia-the-moon-dukedom","odanta-the-all-god-abbey","okyanul-the-sea-elf-land","ospralia-the-harliment","pazal-the-blade-dancers","presaka-of-fleeting-time","quadon-the-peaceful-bondlands","quivon-the-debtors-princedom","ronem-the-ensouled-refuge","sabral-the-former-capital","southwall","subperro-the-doglands","taalik-the-wordworkers","tabral-the-chroniclers-of-worlds","tartalia-the-graveyard-of-ambition","tarwell-the-wheat-kingdom","tasivi-heirs-of-the-crimson-peaks","tuvia-the-unified-chivalric-order-of-the-pegasus","the-league-of-thorns","uhica-the-sanctuary-land","verelin-the-sorcerer-city","virag-the-flowerlands","vrana-the-crow-lords","wahia-the-conclave-of-cultists","xadal-the-beloved-augury","yasak-reach-the-hidden-land","yoral-the-phoenix-home","yudros-the-painted-wonder","zarde-the-long-goodbye","zuuralia-melinars-mire","zwergerkin-free-holds","grove-of-the-first-circle","the-ugsr","the-kingdom-of-skarr-shee","cataviedo-the-golden-plain","darazoi-the-wytchwood","not-county-the-forgotten-principality","yin-borae-the-unconquered-marquisate","glemes-the-conglomerate-of-glemish-merchant-kings","ribenia-the-clanhold-of-the-midnight-sea","veth-territories-the-twilight-fleet","dianor-city-of-songs","granbaaur-into-the-pale","saskyar-freeholds-the-monster-hunters","drucinea-soldiers-rest","traetan-the-freehold","republic-of-kadrua-the-plain-folk","kren-the-gnawed-mountains","principality-of-celoran-pursuers-of-perfection","kingdom-of-sidwisidis-artisans-extraordinaire","tojiko-the-fangs-of-kadou","kingdom-of-irith-the-hosts-of-history","delarr","suganda-pest-cavalry","oprana-nation-under-songs","suprington-palm-peaks","fraez-plary-hillbillys-moving-castle","sabrans-end","black-peaks","lichfall","crimson-peaks-formerly-known-as-dagon","snowmore-winter-fae-court","yin-boare-summer-fae-court","suvine","fulwood","triana"]);
const THEMES=Object.freeze({
  "gloaming": {
    "fallback": "banshee-moor",
    "art": [
      "family-gloaming-council",
      "family-gloaming-house",
      "family-gloaming-roads",
      "family-gloaming-intrigue",
      "family-gloaming-diplomacy",
      "manuscript-faith"
    ],
    "shade": "night"
  },
  "pastoral": {
    "fallback": "general",
    "art": [
      "family-pastoral-council",
      "family-pastoral-house",
      "family-pastoral-roads",
      "family-pastoral-intrigue",
      "family-pastoral-diplomacy",
      "scene-faith"
    ],
    "shade": "warm"
  },
  "woodland": {
    "fallback": "grove-of-the-first-circle",
    "art": [
      "family-woodland-council",
      "family-woodland-house",
      "family-woodland-roads",
      "family-woodland-intrigue",
      "family-woodland-diplomacy",
      "scene-faith"
    ],
    "shade": "green"
  },
  "wetland": {
    "fallback": "amipalu-the-welcoming-fen",
    "art": [
      "family-wetland-council",
      "family-wetland-house",
      "family-wetland-roads",
      "family-wetland-intrigue",
      "family-wetland-diplomacy",
      "scene-faith"
    ],
    "shade": "fen"
  },
  "maritime": {
    "fallback": "veth-territories-the-twilight-fleet",
    "art": [
      "family-maritime-council",
      "family-maritime-house",
      "family-maritime-roads",
      "family-maritime-intrigue",
      "family-maritime-diplomacy",
      "manuscript-faith"
    ],
    "shade": "sea"
  },
  "mountain": {
    "fallback": "ladurwa-the-crown-of-goats",
    "art": [
      "family-mountain-council",
      "family-mountain-house",
      "family-mountain-roads",
      "family-mountain-intrigue",
      "family-mountain-diplomacy",
      "scene-faith"
    ],
    "shade": "stone"
  },
  "aerial": {
    "fallback": "hygriva-the-sky-sanctuary",
    "art": [
      "family-aerial-council",
      "family-aerial-house",
      "family-aerial-roads",
      "family-aerial-intrigue",
      "family-aerial-diplomacy",
      "manuscript-faith"
    ],
    "shade": "sky"
  },
  "subterranean": {
    "fallback": "kren-the-gnawed-mountains",
    "art": [
      "family-subterranean-council",
      "family-subterranean-house",
      "family-subterranean-roads",
      "family-subterranean-intrigue",
      "family-subterranean-diplomacy",
      "manuscript-faith"
    ],
    "shade": "cavern"
  },
  "desert": {
    "fallback": "suvine",
    "art": [
      "family-desert-council",
      "family-desert-house",
      "family-desert-roads",
      "family-desert-intrigue",
      "family-desert-diplomacy",
      "scene-faith"
    ],
    "shade": "sand"
  },
  "volcanic": {
    "fallback": "cindervale-the-burning-testament",
    "art": [
      "family-volcanic-council",
      "family-volcanic-house",
      "family-volcanic-roads",
      "family-volcanic-intrigue",
      "family-volcanic-diplomacy",
      "manuscript-faith"
    ],
    "shade": "ember"
  },
  "sacred": {
    "fallback": "general",
    "art": [
      "family-sacred-council",
      "family-sacred-house",
      "family-sacred-roads",
      "family-sacred-intrigue",
      "family-sacred-diplomacy",
      "manuscript-faith"
    ],
    "shade": "gold"
  },
  "arcane": {
    "fallback": "xadal-the-beloved-augury",
    "art": [
      "family-arcane-council",
      "family-arcane-house",
      "family-arcane-roads",
      "family-arcane-intrigue",
      "family-arcane-diplomacy",
      "scene-faith"
    ],
    "shade": "violet"
  },
  "civic": {
    "fallback": "the-free-city-of-folone",
    "art": [
      "family-civic-council",
      "family-civic-house",
      "family-civic-roads",
      "family-civic-intrigue",
      "family-civic-diplomacy",
      "scene-faith"
    ],
    "shade": "civic"
  },
  "martial": {
    "fallback": "delarr",
    "art": [
      "family-martial-council",
      "family-martial-house",
      "family-martial-roads",
      "family-martial-intrigue",
      "family-martial-diplomacy",
      "scene-faith"
    ],
    "shade": "steel"
  },
  "winter": {
    "fallback": "snowmore-winter-fae-court",
    "art": [
      "family-winter-council",
      "family-winter-house",
      "family-winter-roads",
      "family-winter-intrigue",
      "family-winter-diplomacy",
      "manuscript-faith"
    ],
    "shade": "frost"
  },
  "neutral": {
    "fallback": "general",
    "art": [
      "family-neutral-council",
      "family-neutral-house",
      "family-neutral-roads",
      "family-neutral-intrigue",
      "family-neutral-diplomacy",
      "scene-faith"
    ],
    "shade": "neutral"
  },
  "bespoke": {
    "fallback": "general",
    "art": [
      "scene-council",
      "scene-house",
      "scene-roads",
      "scene-intrigue",
      "scene-diplomacy",
      "scene-faith"
    ],
    "shade": "neutral"
  }
});
const SCENES=['council','house','roads','intrigue','diplomacy','faith'];
const UNRULED=new Set(['alstad-the-ends-of-the-empire','banshee-moor','mt-cerna-the-hunting-ground','swoedan-the-silent-mountains','the-land-of-storms-and-death','lichfall','crimson-peaks-formerly-known-as-dagon','outlands']);
function settingFor(id){return SETTINGS.has(id)?'assets/realm-banners/setting-ref-'+id+'.jpg':null}
function choose(realm,scene){const id=String(realm?.id||'');const family=FAMILIES[id]||'neutral',theme=THEMES[family]||THEMES.neutral,i=SCENES.indexOf(scene);if(i<0)return null;const exact=settingFor(id);const setting=exact||settingFor(theme.fallback)||'assets/realm-banners/setting-general.jpg';const s=theme.art[i];const art=UNRULED.has(id)?setting:(s.startsWith('manuscript-')?'assets/axran-art/':'assets/realm-banners/')+s+'.jpg';return {family,shade:theme.shade,setting,art,exact:!!exact,manuscript:!UNRULED.has(id)&&(s.startsWith('manuscript-')||s.startsWith('family-')),sceneryOnly:UNRULED.has(id),description:exact?'Existing realm setting illustration':'Shared visual motif; not a specific depiction of this realm'};}
root.AXRAN_BANNER_FAMILIES=Object.freeze({choose,FAMILIES,SETTINGS:Object.freeze([...SETTINGS]),THEMES});
})(typeof window!=='undefined'?window:globalThis);
