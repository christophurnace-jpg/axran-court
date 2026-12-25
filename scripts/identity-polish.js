/* Refinements to existing name generation and named starting-ruler profiles.
   Nothing here rewrites an existing person or declares inferred appearance canonical. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranIdentityPolish=api;})(globalThis,function(){
'use strict';
const vowels='aeiouyàáâäèéêëìíîïòóôöùúûü';
const omitted=new Set(('bastion road ruled glaistag queendom tribes loose band leadership set ruler heads merchant bread arch archwizard archdoge governor ultimate joseph last was industry dusk spire giant turtle forest banshee moor yin chiefs council kingdom king queen prince princess president lord lady high duke count unknown none contested people the of and for first master general judges head chairman').split(' '));
const clean=s=>String(s||'').toLowerCase().replace(/[^a-zà-ÿ'’\-]/g,'');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
function deterministic(seed){let t=seed>>>0;return()=>{t=(t+0x6D2B79F5)>>>0;let z=Math.imul(t^(t>>>15),t|1);z^=z+Math.imul(z^(z>>>7),z|61);return((z^(z>>>14))>>>0)/4294967296}}
function syllables(word){const w=clean(word).replace(/['’\-]/g,'');if(!w)return [];const out=[];let i=0;while(i<w.length){let onset='',vow='',cons='';while(i<w.length&&!vowels.includes(w[i]))onset+=w[i++];while(i<w.length&&vowels.includes(w[i]))vow+=w[i++];let j=i;while(j<w.length&&!vowels.includes(w[j]))cons+=w[j++];let cur=onset+vow;if(j>=w.length){cur+=cons;i=j}else if(cons.length>1){cur+=cons.slice(0,-1);i+=cons.length-1}if(cur)out.push(cur);}return out}
const repeat=s=>/(.{2,5})\1/i.test(s);
const valid=(s,src)=>s.length>=4&&s.length<=12&&/[aeiouyàáâäèéêëìíîïòóôöùúûü]/i.test(s)&&!repeat(s)&&!/(.)\1\1/i.test(s)&&!src.includes(s)&&!/[^aeiouyàáâäèéêëìíîïòóôöùúûü'’\-]{5,}/i.test(s);
function countryName(id,sources,rnd){
 const original=(sources||[]).map(clean).filter(Boolean),src=original.filter(s=>!omitted.has(s));
 if(!src.length)src.push(...(String(id||'axran').split('-').map(clean).filter(s=>s&&!omitted.has(s)).slice(0,2)));
 if(!src.length)src.push('axran');
 const all=[...new Set(src.flatMap(syllables).filter(s=>/[aeiouyàáâäèéêëìíîïòóôöùúûü]/i.test(s)))];
 const pick=a=>a[Math.floor(rnd()*a.length)];
 const starts=all.filter(s=>!vowels.includes(s[0])),tokens=all.length?all:['ax','ran'];
 const roots=starts.length?starts:tokens;
 const tails=[...new Set(src.flatMap(s=>[s.slice(-2),syllables(s).at(-1)]).filter(x=>x&&/[aeiouyàáâäèéêëìíîïòóôöùúûü]/i.test(x)))];
 const originalVowels=[...new Set(src.join('').split('').filter(x=>vowels.includes(x)))];
 const syllableEnds=[...new Set(src.join('').split('').filter(x=>/[a-z]/.test(x)&&!vowels.includes(x)))].slice(0,9);
 const variants=[...new Set((originalVowels.length?originalVowels:['a','e']).flatMap(v=>[v,...(syllableEnds.length?syllableEnds:['n','r','l']).map(c=>v+c)]))];
 for(let tries=0;tries<28;tries++){
  let n=rnd()<.43?2:(rnd()<.83?3:4);const first=pick(roots),parts=[first];
  while(parts.length<n){const candidates=tokens.filter(t=>!parts.includes(t));if(!candidates.length)break;parts.push(pick(candidates))}
  let name=parts.join('');
  if(parts.length<n||rnd()<.28){const tail=tails.filter(t=>!parts.includes(t)&&!name.endsWith(t));if(tail.length)name+=pick(tail)}
  if(rnd()<.38){const end=pick(variants);const derived=name.replace(/[aeiouy]$/,'')+end;if(valid(derived,original))return cap(derived);}
  if(valid(name,original))return cap(name);
 }
 // Tiny source vocabularies: preserve the local root, use same-language vowels
 // with short non-repeated endings instead of mechanically repeating a syllable.
 const v=originalVowels.length?originalVowels:['a','e','i','o'];
 const ending=[...new Set(v.flatMap(x=>[x+'n',x+'r',x+'s',x+'l',x+'m',x+'th']))];
 const rootset=[...new Set([...src,...tokens])];
 const first=pick(rootset),offset=Math.floor(rnd()*ending.length);
 for(let j=0;j<ending.length;j++){const name=first.replace(/[^a-zà-ÿ]/g,'').slice(0,8)+ending[(offset+j)%ending.length];if(valid(name,original))return cap(name);}
 for(const base of rootset)for(const e of ending){const name=e+base.slice(0,8);if(valid(name,original))return cap(name);}
 // Last-resort source-derived variant only; no syllable repetition or generic Human style.
 const fallback=clean(String(id||'axran').split('-')[0]).slice(0,6);
 for(const e of ['en','ar','is','on','el','ia'])if(valid(fallback+e,original))return cap(fallback+e);
 return cap('ax'+pick(['eren','ari','alon','orin','elir','imar']));
}
const profiles={
 'nodivia-the-moon-dukedom':{heritage:'Werebat',basis:'Source explicitly identifies Duke Horgus Sunheart as a werebat. Base ancestry and simulated lifespan stay unchanged.'},
 'new-aluzare-the-elemental-revolution':{ancestry:'Ifrit',age:120,basis:'Game portrait interpretation: fire planetouched; prior simulated age retained. Source names Galad but not exact ancestry or age.'},
 'greimat-the-sun-empire':{ancestry:'Drow',age:180,basis:'Reference ruler portrait and majority Drow culture suggest Drow; exact age is simulated.'},
 'kulvarian-bastion':{ancestry:'Human',age:45,basis:'Existing starting-game identity and reference ruler portrait; age is the established game start.'},
 'tarwell-the-wheat-kingdom':{ancestry:'Human',age:45,basis:'Reference ruler portrait interpretation; age simulated. Regnal title is inherited, not ancestry.'},
 'the-grand-stalemate-livso-soliv-and-vilos':{ancestry:'Human',age:48,basis:'Named ruler artwork interpretation; exact age and ancestry not stated.'},
 'soliv-grand-stalemate':{ancestry:'Human',age:64,basis:'Named older ruler artwork interpretation; exact age and ancestry not stated.'},
 'vilos-grand-stalemate':{ancestry:'Human',age:46,basis:'Named ruler artwork interpretation; exact age and ancestry not stated.'},
 'havurex-the-holy-handle':{ancestry:'Kobold',heritage:'Aasimar',basis:'Source explicitly says Aasimar Kobold; kobold base lifespan.'},
 'jotnor-the-cloud-castle':{ancestry:'Human',heritage:'Cloud giant descent',basis:'Source explicitly says Cloud giant descended human.'},
 'rualed-the-enduring':{ancestry:'Human',heritage:'Half-giant Sovereign Blood',basis:'Source explicitly says half-giant Sovereign Blooded Human male.'},
 'zarde-the-long-goodbye':{ancestry:'Human',heritage:'Vishkanya descent',basis:'Source explicitly says Viskanya descended human.'},
 'traetan-the-freehold':{ancestry:'Ganzi',basis:'Reference portrait interpretation; source says secured kobold vote, not that ruler is a kobold.'},
 'alacruth-of-shifting-form':{ancestry:'Unrecorded',basis:'Source only describes a robed and masked figure; ancestry remains unknown.'},
 'the-tower-of-arghast':{ancestry:'Unrecorded',basis:'Setting does not state mortal ancestry; existing planar ageless rule remains.'},
 'xeritalum-the-blood-iron-blades':{ancestry:'Unrecorded',basis:'Source rules are sentient blades, not a random mortal ancestry.'},
 'yasak-reach-the-hidden-land':{ancestry:'Khaei',basis:'Recorded resident people are the Khaei; named chief ancestry inferred, not specified.'},
 'okyanul-the-sea-elf-land':{ancestry:'Elf',basis:'Sea-elf land; ancestry inferred, not specified.'},
 'dragonrest-the-dragons-graveyard':{ancestry:'Dragon',age:580,basis:'Archkeeper is represented as a dragon following established game interpretation; exact age simulated.'}
};
/* Concrete initial ruler identity refinements */
Object.assign(profiles,{
 "adaral-the-toothy-coast": {
  "ancestry": "Adaro",
  "basis": "Adaro clan rule and shark-headed source ruler portrait."
 },
 "alati-the-dreaming-sands": {
  "ancestry": "Half-elf",
  "basis": "The Raad ruling dynasty is explicitly half-elven."
 },
 "alacruth-of-shifting-form": {
  "ancestry": "Doppelganger",
  "basis": "Masked ruler of a culture of shapeshifters; local doppelganger interpretation, origins concealed."
 },
 "archal-the-exiles-lake": {
  "ancestry": "Elf",
  "basis": "Elven source portrait; Ao’s true origins remain a mystery."
 },
 "the-tower-of-arghast": {
  "ancestry": "Human",
  "basis": "Human source portrait; magical agelessness independent of ancestry."
 },
 "barroburg-the-clay-kiln": {
  "ancestry": "Grippli",
  "basis": "Frog-like source ruler portrait and local grippli population."
 },
 "cindervale-the-burning-testament": {
  "ancestry": "Ifrit",
  "basis": "Fire-touched humanlike source portrait; Ifrit born under the elemental influence described in the history."
 },
 "ewica-the-gourmet-battlefield": {
  "ancestry": "Human",
  "basis": "Human chef source ruler portrait and resident humans."
 },
 "the-free-city-of-folone": {
  "ancestry": "Gnome",
  "basis": "Gnome-like source portrait and local gnome population."
 },
 "gandra-the-spearhome": {
  "ancestry": "Human",
  "basis": "Human source ruler portrait and resident humans."
 },
 "grettany-the-lunar-princedom": {
  "ancestry": "Drow",
  "basis": "Drow ruler per Chris; main line includes half-dragon drow nobility and the existing portrait is Drow."
 },
 "ingeralia-the-celestial-host": {
  "ancestry": "Aasimar",
  "basis": "Main House Adar has a continuous celestial bond; source ruler portrait is celestial and humanlike."
 },
 "jekash-the-unicorn-university": {
  "ancestry": "Aasimar",
  "basis": "Celestial humanlike source ruler portrait and resident aasimar; local ancestry interpretation."
 },
 "maxral-the-derby-state": {
  "ancestry": "Elf",
  "basis": "Source portrait shows unmistakable elven ears; resident elves."
 },
 "merphit-keepers-of-the-blade": {
  "ancestry": "Undine",
  "basis": "Water-touched blue source ruler portrait and local undine."
 },
 "nadavka-the-city-of-curses": {
  "ancestry": "Grippli",
  "basis": "Frog source ruler portrait; local grippli population."
 },
 "nimiv-the-wickermans-bounty": {
  "ancestry": "Halfling",
  "basis": "Humblehollow's elderly humanoid source portrait and local halfling population; not a goblin."
 },
 "nodivia-the-moon-dukedom": {
  "ancestry": "Werebat",
  "basis": "The ruler record explicitly identifies Duke Horgus as a werebat."
 },
 "odanta-the-all-god-abbey": {
  "ancestry": "Human",
  "basis": "Human source ruler portrait and resident humans."
 },
 "ospralia-the-harliment": {
  "ancestry": "Harpy",
  "basis": "Winged harpy source ruler portrait; local harpy society."
 },
 "ukare-land-of-legacy": {
  "ancestry": "Dwarf",
  "basis": "Dwarven source ruler portrait and resident dwarves."
 },
 "urozul-the-blessed-wild": {
  "ancestry": "Ghoran",
  "heritage": "Primordial divine nature",
  "basis": "Plantlike ruler portrait and source describes a primordial divine creature birthed by the gods’ blood; base plant ancestry is an interpretation."
 },
 "verelin-the-sorcerer-city": {
  "ancestry": "Human",
  "basis": "Human source ruler portrait and local humans."
 },
 "virag-the-flowerlands": {
  "ancestry": "Leshy",
  "basis": "Flowering plantlike source portrait and resident leshy; not insectoid thriae."
 },
 "yin-borae-the-unconquered-marquisate": {
  "ancestry": "Orang Pendak",
  "basis": "Orang Pendak source ruler portrait and resident Orang Pendak."
 },
 "black-peaks": {
  "ancestry": "Dwarf",
  "age": 145,
  "basis": "Long-lived hardy mountain people and broad bearded source portrait; Dwarf is a plausible game interpretation."
 },
 "snowmore-winter-fae-court": {
  "ancestry": "Baobhan sith",
  "basis": "Baobhan sith gothic winter court and the queen’s fey appearance; precise subtype interpreted."
 },
 "fall-court": {
  "ancestry": "Giant turtle",
  "age": 92,
  "basis": "Ruler explicitly described as a giant turtle, also depicted in source."
 },
 "yin-boare-summer-fae-court": {
  "ancestry": "Glaistig",
  "basis": "The ruler is explicitly a Glaistag."
 },
 "suvine": {
  "ancestry": "Human",
  "age": 40,
  "basis": "Human source ruler portrait and cosmopolitan merchant city."
 },
 "avarna": {
  "ancestry": "Human",
  "age": 55,
  "basis": "The Arch Druid’s humanlike portrait and source identifies druid community protecting the primal wilds."
 },
 "fulwood": {
  "ancestry": "Human",
  "age": 65,
  "basis": "Human source portrait of the Archwizard; the academy recruits across the continent."
 },
 "rahad-rohad": {
  "ancestry": "Human",
  "basis": "Human knightly order inference from Sabran’s road knights; no specific ancestral record."
 },
 "erifos": {
  "ancestry": "Human",
  "basis": "Named former Lord of Industry of the ancient inhabited industrial realm; human is a plausible interpretation, not a recorded ancestry."
 }
});
function canonicalStart(c,api){
 const local=deterministic(hash('starting-ruler:'+c.id+'|'+String(c.ruler||''))),override=profiles[c.id]||{};
 const explicit=api.explicit(c,local),anc=override.ancestry||explicit.ancestry;
 const ap=api.ageProfile(anc),adult=Math.max(18,ap.adult||18);
 let age=override.age??Math.round(adult+Math.max(5,((ap.middle||adult+20)-adult)*.35)+local()*Math.max(1,((ap.old||adult+40)-adult)*.40));
 if(ap.old!=null&&override.age==null)age=Math.min(Math.max(adult,age),Math.max(adult,ap.old+2));else age=Math.max(adult,age);
 let limit=api.maxAge(local,anc);if(limit!=null&&age>=limit)limit=age+1;
 return {ancestry:anc,age,limit,heritage:override.heritage||null,ancestryBasis:override.basis||explicit.basis,ageBasis:override.age!=null?'stable prior game profile / simulated interpretation':'stable ancestry-relative simulated age'};
}
return {countryName,syllables,repeat,valid,canonicalStart,profiles};
});
