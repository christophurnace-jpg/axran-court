/* Starting households: authored kin first; simulated personal histories only where supported. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranStartingFamilies=api;})(globalThis,function(){
'use strict';
const VERSION=2;
const SOURCE='Country List for Axran / The Countries of Axran (draft doc)';
const norm=x=>String(x||'').toLowerCase().trim();
const GRIEMAT='greimat-the-sun-empire',HAX='haxadruk-the-wyrm-witches',DUZEN='duzendorf-the-twin-rulers',CATA='cataviedo-the-golden-plain',KUL='kulvarian-bastion';
const sourceName={ [HAX]:'Princess Halveka Iceheart',[DUZEN]:'Korvos Duzen' };
const familyKeys=['spouse','children','siblings','kin'];
function empty(h){return !h?.spouse&&!h?.children?.length&&!h?.siblings?.length&&!h?.kin?.length}
function alive(p){return p&&p.alive!==false&&!p.deceased}
function initHouse(a){a.house=a.house||{};Object.assign(a.house,{spouse:a.house.spouse||null,children:a.house.children||[],siblings:a.house.siblings||[],kin:a.house.kin||[],heir:a.house.heir||null});return a.house}
function source(p,note,simulated=false){p.familyOrigin=simulated?'simulated from recorded family structure':'recorded setting character';p.familyNote=note;p.generated=!!simulated;return p}
function sim(p,note='Simulated starting household; not a recorded character.'){p.familyOrigin='simulated starting household';p.familyNote=note;p.generated=true;return p}
function adult(api,a){return Math.max(18,api.ageProfile(a).adult||18)}
function finite(api,p){const x=api.ageProfile(p.ancestry);return !p.ageless&&!x.noNaturalDeath&&!x.lifespanUnrecorded&&!p.collectiveOffice}
function matureAge(api,p,anc,r){const ap=api.ageProfile(p.ancestry),bp=api.ageProfile(anc);let fraction=Math.max(0,(p.age-adult(api,p.ancestry))/Math.max(1,(ap.old||p.age+20)-adult(api,p.ancestry)));return Math.round(Math.max(adult(api,anc),adult(api,anc)+fraction*Math.max(1,(bp.old||adult(api,anc)+20)-adult(api,anc))+(r()-.5)*4))}
function safeAge(api,p,age){p.age=Math.max(0,Math.round(age));if(p.limit!=null&&p.age>=p.limit)p.limit=p.age+Math.max(1,Math.round((api.ageProfile(p.ancestry).old||p.age+10)*.12));return p}
// Personal kin are independent of the legal route by which a title passes.
// Do not invent a spouse for a canonically solitary or non-mortal sovereign;
// otherwise a finite-lived ruler may have a household under any regime.
const isEligible=(a,c,api)=>api.mode(c)!=='lottery'&&finite(api,a.ruler)&&!/\b(?:solitary|celibate|unmarried|no consort)\b/i.test(c.ruler||'');
function partnerAncestry(a,c,api,r){const base=a.ruler.ancestry, b=norm(base),pool=api.roster(c)||[];const allowed=pool.filter(x=>{const y=norm(x),pair=new Set([b,y]);return b!==y&&((pair.has('human')&&(pair.has('elf')||pair.has('drow')||pair.has('orc')||pair.has('half-elf')||pair.has('half-orc')))||(pair.has('elf')&&pair.has('half-elf'))||(pair.has('orc')&&pair.has('half-orc')))&&!api.ageProfile(x).lifespanUnrecorded&&!api.ageProfile(x).noNaturalDeath});return allowed.length&&r()<.38?allowed[Math.floor(r()*allowed.length)]:base}
function localName(p,a){return p.name===a.ruler.name?p.name+' of the younger branch':p.name}
function addDistinct(h,p,k,a){const used=new Set([a.ruler.name,...familyKeys.flatMap(k=>k==='spouse'?[h.spouse?.name]:(h[k]||[]).map(x=>x.name))]);if(p.generated&&used.has(p.name)){const stem=p.name;let i=2;while(used.has(p.name))p.name=stem+' '+i++;}h[k].push(p);return p}
function startActor(w,a,c,api,r){
 if(!a?.active||!a.ruler||a.startingFamilyVersion)return;
 const h=initHouse(a),p=a.ruler,create=(opts)=>api.make(w,c,r,opts),has=()=>!empty(h);
 a.startingFamilyVersion=VERSION;
 if(a.reigns||a.annexedBy)return; // established lives never rewritten
 // Canon source corrections apply only to an untouched initial actor, not successors.
 if(c.id===HAX){
   p.name=sourceName[HAX];p.startingCanonicalName=true;
   if(!h.spouse||h.spouse.generated&&h.spouse.familyOrigin!=='recorded setting character')h.spouse=source(create({name:'Durvanathos the White Wyrm',role:'Consort',ancestry:'Dragon',canon:true,age:Math.max(201,Math.round(p.age+170))}),'Recorded white-dragon consort of Princess Halveka; age estimated for simulation.');
   p.familyNote='Recorded marriage alliance; no children are named in the source.';
   h.heir=null;return;
 }
 if(c.id===DUZEN){
   p.name=sourceName[DUZEN];p.startingCanonicalName=true;p.twinGroup='duzen-source-twins';
   if(!h.siblings.some(x=>x.name==='Katurna Duzen')){const sib=source(create({name:'Katurna Duzen',role:'Twin co-ruler',ancestry:p.ancestry,age:p.age,canon:true}),'Recorded twin co-ruler of Duzendorf; ancestry and age not stated, simulated jointly.');sib.twinGroup=p.twinGroup;h.siblings.push(sib);}
   const co=h.siblings.find(x=>x.name==='Katurna Duzen');a.governance=a.governance||{};a.governance.coRulerId=co.id;
   // Common source records twin reproduction, but does not name a spouse or children.
   // A recorded twin is a complete starting house; never invent a consort for either twin.
   return;
 }
 if(c.id===CATA){
   // Current lore explicitly states plentiful illegitimate children; none is named or appointed.
   const ap=api.ageProfile(p.ancestry);safeAge(api,p,Math.max(p.age,ap.old||adult(api,p.ancestry)+20));
   if(!h.children.length&&finite(api,p)){
    const max=Math.max(0,p.age-adult(api,p.ancestry)-2);
    for(let n=0;n<4+Math.floor(r()*2);n++){const age=Math.max(0,max-Math.floor(n*Math.max(1,max/6))-Math.floor(r()*3));let q=source(create({role:'Unacknowledged successor candidate',ancestry:p.ancestry,age}),'Recorded numerous bastard children; individual name, age and appearance simulated; not appointed heir.',true);q.legitimacyStatus='born outside marriage';q.bastard=true;addDistinct(h,q,'children',a);}
   }
   if(!h.appointed)h.heir=null;return;
 }
 if(c.id===GRIEMAT){
   // Third in line is established; the precise relation to Aurelian is NOT.
   if(!h.kin.some(x=>x.name==='Prince Trachalio Soleium')){const q=source(create({name:'Prince Trachalio Soleium',role:'Imperial kin (third in line)',ancestry:'Drow',age:adult(api,'Drow')+20,canon:true}),'Recorded third in line; exact relationship to the emperor and age not recorded.');q.successionRank=3;h.kin.push(q);}
   // No invented spouse, parentage, or nearer named heirs. In particular no hidden campaign relationship.
   return;
 }
 if(c.id==='chamma-land-of-the-white-death'){
  // The source explicitly records several white-dragon descendants. Their
  // individual names and exact relationship are unrecorded, so they are kin,
  // never invented direct heirs or a fabricated spouse.
  for(let i=0;i<3;i++){const age=150+Math.floor(r()*450);addDistinct(h,source(create({role:'White-dragon descendant',ancestry:'Dragon',age}),"Recorded descendants of Chammadros; individual histories generated for the reign.",true),'kin',a);}
  return;
 }
 if(has())return;
 if(c.id===KUL&&finite(api,p)){
   // Match established game-rule personal kin without making them canon or giving hereditary claims.
   const a0=adult(api,p.ancestry);if(p.age>=a0+5){
     addDistinct(h,sim(create({role:'knight',ancestry:p.ancestry,age:Math.max(a0,p.age-4)})),'siblings',a);
     h.siblings[0].order='Order of the Griffin';h.siblings[0].knight=true;
     addDistinct(h,sim(create({role:'holdings',ancestry:p.ancestry,age:Math.max(a0,p.age-7)})),'siblings',a);
   }return;
 }
 if(!isEligible(a,c,api))return;
 const min=adult(api,p.ancestry),ap=api.ageProfile(p.ancestry);
 if(p.age<min){addDistinct(h,sim(create({role:"Collateral sibling",ancestry:p.ancestry,age:Math.max(min,p.age+2)}),"Simulated older sibling of a young ruler; no fictitious spouse or children."),"siblings",a);return;}
 // Young rulers may be unmarried, but an adult sibling is a meaningful collateral relation.
 const mode=api.mode(c),govern=String(c.government||'');const likelihood=['hereditary','appointed'].includes(mode)?.9:/chief|trib|clan/i.test(govern)?.85:/theocr|abbey|monast/i.test(govern)?.62:.75;
 const wantSpouse=p.age>=min+3&&r()<likelihood;
 if(wantSpouse){
  const anc=partnerAncestry(a,c,api,r),age=matureAge(api,p,anc,r);
  h.spouse=sim(create({role:'Consort',ancestry:anc,age}));safeAge(api,h.spouse,age);
  const max=Math.floor(Math.min(p.age-min,h.spouse.age-adult(api,anc))-1);
  if(max>=0){
   const n=max>10?1+Math.floor(r()*3):r()<.55?1:0;
   for(let j=0;j<n;j++){const age=Math.max(0,Math.floor(r()*(max+1))-j);const ca=api.childAncestry(p.ancestry,anc,r);addDistinct(h,sim(create({role:'Dynastic child',ancestry:ca,age})),'children',a);}
   h.children.sort((x,y)=>y.age-x.age);
  }
 }
 if(!h.children.length||!h.spouse||r()<.45){
   const age=Math.max(0,Math.round(p.age+(r()<.5?-1:1)*(2+Math.floor(r()*Math.min(8,Math.max(2,min/5))))));
   addDistinct(h,sim(safeAge(api,create({role:'Collateral sibling',ancestry:p.ancestry,age}),age)),'siblings',a);
 }
 if(api.mode(c)==='hereditary')h.heir=h.children[0]?.id||null;else h.heir=h.appointed||null;
}
function ensureExisting(w,countries,api,r){
 if(!w)return false;
 let updated=false;
 for(const c of countries){const a=w.actors[c.id];if(!a||a.startingFamilyVersion)continue;
   if(w.turn<=1&&a.active&&a.ruler&&!a.reigns&&(empty(a.house)||[HAX,DUZEN,CATA,GRIEMAT].includes(c.id))){startActor(w,a,c,api,r);updated=true;}
   else a.startingFamilyVersion=VERSION;
 }
 return updated;
}
function transfer(q,s,kind){
 if(!q)return null;
 const p={name:q.name,ancestry:q.ancestry,age:q.age,born:(s.year||1)-q.age,dynId:q.id,ageLimit:q.limit??null,unknownAge:q.unknownAge,ageless:q.ageless,generated:q.generated,traits:[...(q.traits||[])],skills:{...(q.skills||{})},role:q.role,realm:q.realm,npc:{ancestry:q.ancestry},familyOrigin:q.familyOrigin||'simulated starting household',familyNote:q.familyNote}; // dynastyData copied below
 p.dynastyData=q.dynasty?JSON.parse(JSON.stringify(q.dynasty)):null;
 for(const k of ['twinGroup','successionRank','legitimacyStatus','bastard','knight','order','gender','partner'])if(q[k]!=null)p[k]=q[k];
 if(kind==='siblings'&&p.role==='Collateral sibling')p.role='holdings';
 return p;
}
function hydrateLocal(w,home,s){
 if(!w||!s||s.company||s.startingFamilyVersion)return false;
 const a=w.actors?.[home],h=s.house;if(!a?.ruler||!h)return false;
 s.startingFamilyVersion=VERSION;
 if(s.turn!==1||s.reigns?.length>1||a.reigns||h.marriages>0||h.betrothal)return false;
 // Preserve actual local family already exists: only fill empty fields.
 if(a.ruler.startingCanonicalName){s.ruler.name=a.ruler.name;if(s.reigns?.[0])s.reigns[0].name=a.ruler.name;}
 s.ruler.dynId=s.ruler.dynId||a.ruler.id;
 if(!h.spouse&&a.house?.spouse&&!a.house.spouse.foreign)h.spouse=transfer(a.house.spouse,s,'spouse');
 if(!h.children?.length)h.children=(a.house?.children||[]).filter(alive).map(q=>transfer(q,s,'children'));
 if(!h.siblings?.length)h.siblings=(a.house?.siblings||[]).filter(alive).map(q=>transfer(q,s,'siblings'));
 if(!h.kin?.length)h.kin=(a.house?.kin||[]).filter(alive).map(q=>transfer(q,s,'kin'));
 return true;
}
return {VERSION,startActor,ensureExisting,hydrateLocal,SOURCE};
});
