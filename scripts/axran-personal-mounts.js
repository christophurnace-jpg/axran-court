/* Named personal animals drawn from existing unallocated military stock. The 24 traits
   are bounded simulation parameters; campaign companion animals are managed elsewhere. */
(function(root,factory){const P=factory();if(typeof module==='object'&&module.exports)module.exports=P;else root.AxranPersonalMounts=P;})(globalThis,function(){
'use strict';
const Mount=()=>typeof module==='object'&&module.exports?require('./axran-mounts.js'):globalThis.AxranMounts;
const cap=(v,lo=0,hi=100)=>Math.max(lo,Math.min(hi,v));
const TRAITS={
 surefooted:{name:'Sure-footed',desc:'Reduces journey risk on open roads, especially poor roads.',family:'footing',classes:['ground','beast'],roadRisk:-.035},
 tireless:{name:'Tireless',desc:'Shortens regional or longer journeys by a season; condition loss reduced by 2.',family:'endurance',speed:2,wear:-2},
 fleet:{name:'Fleet',desc:'Shortens distant or far journeys by a season.',family:'speed',classes:['ground','aerial'],speed:3},
 thrifty:{name:'Easy keeper',desc:'Round-trip supplies cost 2 less gold.',family:'appetite',classes:['ground','beast'],cost:-2},
 heavy:{name:'Heavy feeder',desc:'Round-trip supplies cost 2 more gold.',family:'appetite',bad:true,cost:2},
 weatherwise:{name:'Weather-wise',desc:'Winter journeys have a 4 percentage-point lower mishap risk.',family:'weather',winterRisk:-.04},
 skittish:{name:'Skittish',desc:'Journey risk rises by 4 points; hunts and tournaments are less reliable.',family:'temper',bad:true,risk:.04,sport:-.04},
 stubborn:{name:'Stubborn',desc:'Journey risk rises by 3 points; strenuous activities cost 1 extra condition.',family:'temper',bad:true,risk:.03,wear:1},
 gentle:{name:'Gentle seat',desc:'Reduces the rider’s wound severity by 2 on mounted activities.',family:'temper',classes:['ground','aerial'],injury:-2},
 hardy:{name:'Hardy',desc:'Strenuous mounted activity costs 2 less animal condition.',family:'endurance',wear:-2},
 delicate:{name:'Delicate',desc:'Strenuous mounted activity costs 2 more animal condition.',family:'endurance',bad:true,wear:2},
 battle:{name:'Battle-trained',desc:'When ridden by the commander, attacking force effectiveness rises by 4%.',family:'combat',attack:.04},
 steady:{name:'Formation-steady',desc:'When ridden by the commander, defensive force effectiveness rises by 4%.',family:'combat',defence:.04},
 bold:{name:'Bold charge',desc:'Commander attack effectiveness +4%; mounted combat costs 1 extra condition.',family:'combat',attack:.04,wear:1},
 protective:{name:'Protective',desc:'Commander defence +4%; reduces mounted rider wound severity by 1.',family:'combat',defence:.04,injury:-1},
 timid:{name:'Combat-shy',desc:'Commander attack effectiveness falls by 4%.',family:'combat',bad:true,attack:-.04},
 unruly:{name:'Unruly',desc:'Commander defence falls by 4%; tournaments are less reliable.',family:'combat',bad:true,defence:-.04,sport:-.04},
 graceful:{name:'Graceful',desc:'Tournament success chance +6 points and successful tournament prestige +1.',family:'display',sport:.06,sportPrestige:1},
 striking:{name:'Striking',desc:'A successful foreign court visit yields 1 additional prestige.',family:'display',visitPrestige:1},
 companionable:{name:'Companionable',desc:'A successful court visit improves the actual diplomatic relationship by 1 extra point.',family:'social',visitRel:1},
 irritable:{name:'Ill-tempered',desc:'A court visit causes a 1-point diplomatic penalty and 1 extra rider stress.',family:'social',bad:true,visitRel:-1,visitStress:1},
 keen:{name:'Keen-sighted',desc:'Hunt success chance +5 points; journey risk falls by 2 points.',family:'senses',hunt:.05,risk:-.02},
 skywise:{name:'Sky-wise',desc:'Flying mount reduces journey risk by 4 points and shortens distant flights.',family:'speed',classes:['aerial'],risk:-.04,speed:3},
 plated:{name:'Plated hide',desc:'Commander defence +4%; journey supplies cost 1 extra gold.',family:'body',classes:['beast'],kinds:'ceratops|thunder|centipede|termite|locust|remoraz|chitin|armou?r|beetle|crab|reptile|dragon',defence:.04,cost:1}
};
const names={
 ground:['Bracken','Copperfoot','Moonfall','Hazel','Juniper','Ashmane','Merrystep','Tallow','Mossbell','Redwing'],
 aerial:['Windwhistle','Galecrest','Cloudrider','Skyglass','Silverquill','Stormplume','Dawnfeather','Sunshard','Thunderbell'],
 beast:['Stonehorn','Briarhide','Mossback','Coppercrest','Longstride','Duskmaw','Granite','Amberclaw','Thornstep'],
 insect:['Clickclack','Amberjoint','Chitinbell','Skitter','Ironwhisker','Copperleg','Dustwing'],
 dog:['Thistle','Pepper','Mallow','Tansy','Flint','Pippin','Rook','Brindle']
};
function type(k){return Mount()?.TYPES?.[k]||null;}
function cls(k){const t=type(k),category=String(t?.[1]||''),label=String(k)+' '+category;if(/aquatic|swim|water|fish|shark|eel/i.test(label))return 'aquatic';if(/aerial|flying|winged/i.test(category))return 'aerial';if(category==='beast')return 'beast';return 'ground';}
function namePool(k){return /centipede|termite|locust|insect/i.test(k)?names.insect:/dog|wolf/i.test(k)?names.dog:(names[cls(k)]||names.ground);}
function life(k){return /dog|wolf/i.test(k)?14*4:/centipede|termite|locust/i.test(k)?12*4:cls(k)==='aerial'?35*4:cls(k)==='beast'?30*4:22*4;}
function species(k){return type(k)?.[0]||k;}
const singular={"horse":"Horse","hardy":"Hardy horse","celestial":"Celestial-influenced horse","riding":"Great elk","blackguard":"Fleshwarped warhorse","griffin":"Griffin","pegasus":"Pegasus","hippogriff":"Hippogriff","dog":"Riding dog","wolf":"Giant riding dog","ceratops":"Sunscale ceratopsian","thunder":"Terrenarren Thunderstrider","centipede":"Jergma giant centipede","termite":"Saacon giant termite","locust":"Candice giant locust","remoraz":"Remoraz","local":"Riding pony","special":"Riding rhinoceros","winged":"Dire bat","bulette":"Bulette","bull":"Riding bull","triceratops":"Triceratops","ankylosaurus":"Ankylosaurus","pachycephalosaurus":"Pachycephalosaurus","pteranodon":"Pteranodon","iguanodon":"Iguanodon","giantwasp":"Giant wasp","stagbeetle":"Giant stag beetle","giantmantis":"Giant mantis","direboar":"Dire boar","bison":"Bison","mastodon":"Mastodon","axebeak":"Axe beak","direwolf":"Dire wolf","coldhorse":"Frost-resistant horse","giantdragonfly":"Giant dragonfly","warhorse":"Darazoine heavy warhorse","courser":"Maxrallian tournament courser"};
function individualSpecies(k){return singular[k]||species(k).replace(/s$/,'');}
function traitsFor(k,r){const className=cls(k),pool=Object.entries(TRAITS).filter(([id,v])=>(!v.classes||v.classes.includes(className))&&(!v.kinds||new RegExp(v.kinds,'i').test(k))),chosen=[],families=new Set();
 const pick=bad=>{const list=pool.filter(([id,v])=>!!v.bad===bad&&!families.has(v.family)&&!chosen.includes(id));if(!list.length)return;const label=k+" "+species(k),war=/warhorse|war horse|war steed/i.test(label),sport=/courser|tournament|derby|racing horse/i.test(label);const weights=list.map(([id,v])=>war&&["battle","steady","bold","protective"].includes(id)?5:sport&&["graceful","striking"].includes(id)?7:/coldhorse|cold-resistant/i.test(label)&&id==="weatherwise"?5:/hardy/i.test(label)&&["hardy","tireless"].includes(id)?4:1);let remaining=r()*weights.reduce((a,b)=>a+b,0),ix=0;while(ix<weights.length-1&&remaining>=weights[ix])remaining-=weights[ix++];const [id,v]=list[ix];chosen.push(id);families.add(v.family);};
 // Species-specific form has meaning without locking all individuals into a single template.
 pick(false);pick(r()<.35);if(r()<.35)pick(r()<.5);return chosen;
}
function state(a){if(!a?.active||!a.mounts)return null;return a.mounts.personal||(a.mounts.personal={v:1,serial:0,animals:[],history:[],lastTick:-1});}
function active(m){return !!m&&m.status==='active';}
function animals(a){return state(a)?.animals.filter(active)||[];}
function byId(a,id){return state(a)?.animals.find(x=>x.id===id)||null;}
function riderId(p){return p?.dynId||p?.id||null;}
function localPeople(a){return [a?.ruler,a?.house?.spouse,...(a?.house?.children||[]),...(a?.house?.siblings||[]),...(a?.house?.kin||[]),...(a?.council||[])].filter((p,i,z)=>p?.id&&p.alive!==false&&!p.deceased&&!p.foreign&&!p.peaceHostage&&!p.dynastyMovedTo&&(!p.realm||p.realm===a.id)&&z.findIndex(x=>x?.id===p.id)===i);}
function rider(a,pid){if(!pid)return null;return localPeople(a).find(p=>p.id===pid)||null;}
function mounted(a,p){const id=typeof p==='string'?p:riderId(p);return id?animals(a).find(m=>m.rider===id)||null:null;}
function mods(m){const o={};for(const id of m?.traits||[]){const t=TRAITS[id];if(!t)continue;for(const [k,v] of Object.entries(t)){if(Number.isFinite(v)){if(k==='speed')o.speed=Math.min(o.speed??99,v);else o[k]=(o[k]||0)+v;}}}return o;}
function usable(m){return active(m)&&m.condition>=35;}
function compatible(p,k,api){if(!p||p.collectiveOffice||!type(k)||!Number.isFinite(p.age)||p.age<Math.max(18,api?.ageProfile?.(p.ancestry)?.adult||18))return false;
 const x=String(p.ancestry||'').toLowerCase(),large=/dragon|griffin|phoenix|basilisk|psychopomp|titan/.test(x);if(large)return false;
 if(/giant|ogre|troll/.test(x)&&(cls(k)!=='beast'||k==='wolf'))return false;
 if(k==='dog'&&!/halfling|gnome|goblin|ratfolk|kobold|grippli|smallfolk/i.test(x))return false;
 return true;
}
function roster(a,k,api){return localPeople(a).filter(p=>Number.isFinite(p.age)&&p.age>=Math.max(18,api?.ageProfile?.(p.ancestry)?.adult||18)&&(!k||compatible(p,k,api)));}
function tripLocked(a,m){return !!m&&a.activities?.trip?.mountId===m.id;}
function note(w,a,s,kind,text,api,turn,important=false){s.history.push({turn,kind,text});if(s.history.length>12)s.history.shift();api?.record?.(w,turn,a.id,kind,null,text,important);}
function availableName(a,k,r){const pool=namePool(k),base=pool[Math.min(pool.length-1,Math.floor(r()*pool.length))],used=new Set(state(a).animals.map(x=>x.name));let n=base,i=2;while(used.has(n))n=base+' '+i++;return n;}
function quote(w,id,kind,k,mid,pid,defs,api,turn=w.turn){const a=w.actors[id],M=Mount();if(!a?.active||!M)return {ok:false,why:'No active court.'};M.ensure(a,defs[id]);const s=state(a),m=byId(a,mid),p=rider(a,pid);
 const fail=why=>({ok:false,why});
 if(kind==='reserve'){if(!type(k)||M.free(a,k)<1)return fail('No spare animal of that species; military companies retain their allocated animals.');if(animals(a).length>=8)return fail('Eight personal mounts are already stabled.');if(!compatible(p,k,api)||mounted(a,p)||a.activities?.trip?.rulerId===pid)return fail('Select an eligible unmounted adult who is not on a journey.');return {ok:true,p,k};}
 if(!active(m))return fail('That named mount is no longer in the personal stable.');
 if(tripLocked(a,m))return fail('This animal is accompanying an active journey.');
 if(kind==='assign'){if(!compatible(p,m.kind,api)||a.activities?.trip?.rulerId===pid||mounted(a,p)&&mounted(a,p).id!==m.id)return fail('Choose a compatible available rider without another mount.');if(m.rider===pid)return fail('Already assigned to this rider.');return {ok:true,p,m};}
 if(kind==='release'){if(!m.rider)return fail('This animal is already unassigned.');return {ok:true,m};}
 if(kind==='return'){if(m.condition<60||m.age+8>=m.limit)return fail('Too old or injured to return to military stock; retire to pasture instead.');if(M.qty(a,m.kind)+(a.mounts.broods||[]).filter(x=>x.kind===m.kind).reduce((z,x)=>z+x.qty,0)>=64)return fail('Stock pens are full, including expected breeding cohorts.');return {ok:true,m};}
 if(kind==='retire')return {ok:true,m};return fail('Unknown personal stable action.');
}
function bond(a,p,q,delta,turn){if(!p?.id||!q?.id||p.id===q.id)return 0;a.courtLinks=a.courtLinks||{};const key=[p.id,q.id].sort().join('|'),link=a.courtLinks[key]||(a.courtLinks[key]={a:p.id,b:q.id,bond:0,grievance:0,last:0});const old=link.bond||0;link.bond=cap(old+delta,-30,40);link.grievance=cap((link.grievance||0)-(link.bond-old),0,40);link.last=turn;return link.bond-old;}
function gift(a,m,p,turn){if(!p||p.id===a.ruler?.id)return '';m.giftedTo=m.giftedTo||[];if(m.giftedTo.includes(p.id))return '';m.giftedTo.push(p.id);const st=state(a);st.lastGift=st.lastGift||{};if((st.lastGift[p.id]??-99)>turn-4)return ' '+p.name+' has already received a mount recently; no new relationship bonus.';st.lastGift[p.id]=turn;const gain=bond(a,a.ruler,p,m.traits.some(t=>t==='companionable'||t==='gentle'||t==='striking')?3:2,turn);return gain?' '+p.name+' remembers the mount as a gift (relationship +'+gain+').':'';}
function trim(s){const retired=s.animals.filter(m=>!active(m));if(retired.length>24){const old=new Set(retired.slice(0,-24).map(m=>m.id));s.animals=s.animals.filter(m=>!old.has(m.id));}}
function perform(w,id,kind,k,mid,pid,defs,api,turn=w.turn,r){const q=quote(w,id,kind,k,mid,pid,defs,api,turn);if(!q.ok)return q;const a=w.actors[id],s=state(a),M=Mount();let m=q.m,text;
 if(kind==='reserve'){if(typeof r!=='function')throw Error('Deterministic RNG required');M.ensure(a,defs[id]);a.mounts.stock[k]--;m={id:'personal-'+a.id+'-'+(++s.serial),name:availableName(a,k,r),kind:k,status:'active',rider:q.p.id,age:4+Math.floor(r()*12),limit:life(k)+Math.floor(r()*16),condition:100,traits:traitsFor(k,r),reserved:turn,lastUse:-99};s.animals.push(m);text=q.p.name+' received '+m.name+', drawn from the court’s spare '+species(k)+' stock.';}
 else if(kind==='assign'){m.rider=q.p.id;text=m.name+' was assigned to '+q.p.name+'.';}
 else if(kind==='release'){m.rider=null;text=m.name+' was returned to the personal stable, still individually owned.';}
 else if(kind==='return'){m.rider=null;m.status='returned';m.ended=turn;a.mounts.stock[m.kind]=(a.mounts.stock[m.kind]||0)+1;text=m.name+' was returned as one fit animal to the general stable stock.';}
 else if(kind==='retire'){m.rider=null;m.status='retired';m.ended=turn;text=m.name+' was retired to pasture; no military stock was credited.';}
 if(kind==='reserve'||kind==='assign')text+=gift(a,m,q.p,turn);note(w,a,s,'personal mount '+kind,text,api,turn,true);trim(s);return {ok:true,detail:text,kind:'personal mount '+kind,mount:m};
}
function reconcile(w,a,api,turn=w.turn){const s=state(a);if(!s)return;const occupied=new Set();for(const m of s.animals){if(!active(m)||!m.rider)continue;const p=rider(a,m.rider);if(!p||!compatible(p,m.kind,api)||occupied.has(m.rider)){const old=m.rider;m.rider=null;note(w,a,s,'personal mount released',m.name+' returned to the personal stable when its rider ceased to be eligible.',api,turn,false);}else occupied.add(m.rider);}}
function die(w,a,m,api,turn,why){if(!active(m))return false;m.status='dead';m.rider=null;m.ended=turn;note(w,a,state(a),'personal mount death',m.name+' died '+why+'. No stock was credited.',api,turn,true);return true;}
function tick(w,defs,api,turn=w.turn){for(const a of Object.values(w.actors||{})){const s=state(a);if(!s){for(const m of a.mounts?.personal?.animals||[])if(active(m))m.rider=null;continue;}reconcile(w,a,api,turn);if(s.lastTick===turn)continue;s.lastTick=turn;
 for(const m of s.animals.filter(active)){m.age++;if(m.age>=m.limit){die(w,a,m,api,turn,'of old age');continue;}if(!tripLocked(a,m)&&m.lastUse<turn-1)m.condition=cap(m.condition+(m.rider?2:4));}trim(s);}}
function wear(w,a,m,base,api,turn=w.turn,why='after a strenuous outing'){if(!active(m))return false;const cost=Math.max(1,base+cap(mods(m).wear||0,-3,3));m.condition=cap(m.condition-cost);m.lastUse=turn;if(m.condition<=0)return die(w,a,m,api,turn,why);return false;}
function upkeep(a){return Math.min(3,Math.ceil(animals(a).length/3));}
function commandFactor(a,p,attacking){const m=mounted(a,p);if(!usable(m))return 1;const x=mods(m),v=attacking?x.attack:x.defence;return 1+cap(v||0,-.08,.08)*Math.max(.5,m.condition/100);}
function campaignWear(w,a,p,won,api,turn=w.turn){const m=mounted(a,p);if(!usable(m))return false;return wear(w,a,m,won?4:8,api,turn,'after campaign wounds');}
function travelQuote(a,q,kind,law,winter){if(!a||a.id==='the-vault-of-ea'&&['study-visit','sacred-visit'].includes(kind))return q;const m=mounted(a,a.ruler);if(!usable(m))return q;const x=mods(m),d=q.duration,delta=Number.isFinite(x.speed)&&q.duration>=x.speed?1:0,roadRisk=law?.closure?0:(x.roadRisk||0)*(law?.risk>0?1.4:1);
 q.duration=Math.max(1,d-delta);q.cost=Math.max(1,q.cost+cap(x.cost||0,-3,3)-delta);q.risk=cap(q.risk+cap((x.risk||0)+roadRisk+(winter?(x.winterRisk||0):0),-.08,.08),.015,.55);q.mountId=m.id;q.mountNote=m.name+' · '+(delta?'one season faster per leg · ':'')+'mounted supplies and road risk reflected';return q;}
function tournamentGuest(a){const kin=[a.house?.spouse,...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[])];return kin.filter(p=>p?.id&&rider(a,p.id)&&p.id!==a.ruler?.id&&a.activities?.trip?.rulerId!==p.id).map(p=>({p,m:mounted(a,p)})).filter(x=>usable(x.m)&&(mods(x.m).sport||0)>0).sort((x,y)=>(mods(y.m).sport||0)-(mods(x.m).sport||0)||x.p.id.localeCompare(y.p.id))[0]||null;}
function activityChance(a,kind){if(kind==='tournament'){const ruler=mounted(a,a.ruler),guest=tournamentGuest(a),r=usable(ruler)?mods(ruler).sport||0:0,g=guest?mods(guest.m).sport||0:0;return cap(guest?Math.max(r,g):r,-.08,.08);}const m=mounted(a,a.ruler);if(!usable(m))return 0;const x=mods(m);return cap(kind==='hunt'?x.hunt||0:['tournament','foreign-tournament'].includes(kind)?x.sport||0:0,-.08,.08);}
function activityEffects(w,a,kind,win,e,rel,api,turn){if(kind==='festival'){const spouse=rider(a,a.house?.spouse?.id),animal=mounted(a,spouse);if(!win||!usable(animal)||!spouse)return {rel,note:''};let text=[];if(animal.traits.some(t=>t==='striking'||t==='graceful')){e.prestige=(e.prestige||0)+1;text.push('its display earned 1 extra prestige');}if(animal.traits.includes('companionable')&&bond(a,a.ruler,spouse,1,turn))text.push('the shared occasion improved their relationship');return {rel,note:text.length?' '+spouse.name+' brought '+animal.name+'; '+text.join(' and ')+'.':''};}
 if(!['hunt','tournament','foreign-tournament','court-visit','sacred-visit','study-visit'].includes(kind))return {rel,note:''};
 if(a.id==='the-vault-of-ea'&&['study-visit','sacred-visit'].includes(kind))return {rel,note:''};
 const m=mounted(a,a.ruler),guest=kind==='tournament'?tournamentGuest(a):null;const guestWins=guest&&(!usable(m)||(mods(guest.m).sport||0)>(mods(m).sport||0));if(guestWins){const x=mods(guest.m),bonus=win?cap(x.sportPrestige||0,0,2):0;if(bonus)e.prestige=(e.prestige||0)+bonus;const gain=win?bond(a,a.ruler,guest.p,1,turn):0;wear(w,a,guest.m,win?4:7,api,turn,'after tournament injuries');return {rel,note:' '+guest.p.name+' entered the tournament riding '+guest.m.name+(win?' to acclaim':'; the contest went poorly')+(bonus?' (+'+bonus+' prestige)':'')+(gain?' and returned closer to the ruler':'')+'.'};}if(!usable(m))return {rel,note:''};const x=mods(m);let changed=[];
 if((e.health||0)<0&&x.injury){const before=e.health;e.health=Math.min(0,e.health+cap(-(x.injury||0),0,3));if(e.health!==before)changed.push('softened the rider’s injury');}
 const bonus=win?cap(['tournament','foreign-tournament'].includes(kind)?x.sportPrestige||0:kind==='court-visit'?x.visitPrestige||0:0,0,2):0;if(bonus){e.prestige=(e.prestige||0)+bonus;changed.push('earned '+bonus+' extra prestige');}
 if(kind==='court-visit'){const delta=cap(x.visitRel||0,-2,2);if(delta<0||win&&delta>0){rel+=delta;changed.push(delta>0?'improved the reception':'strained the reception');}if(x.visitStress)e.stress=(e.stress||0)+cap(x.visitStress,0,2);}
 if(['tournament','hunt'].includes(kind))wear(w,a,m,win?4:7,api,turn,'after mounted activity injuries');
 return {rel,note:changed.length?' '+m.name+' '+changed.join(' and ')+'.':''};
}
function travelTrouble(w,a,t,e,api,turn){const m=byId(a,t.mountId);if(!usable(m))return e;const x=mods(m);e.health=Math.min(0,e.health+cap(-(x.injury||0),0,3));if(wear(w,a,m,8,api,turn,'after injuries on the road')){t.duration++;t.risk=cap(t.risk+.04,.015,.55);}return e;}
function travelLeg(w,a,t,api,turn){const m=byId(a,t.mountId);if(!active(m))return; if(wear(w,a,m,Math.max(3,t.duration*2),api,turn,'after the journey')){t.duration++;t.risk=cap(t.risk+.04,.015,.55);}}
function aiRider(a,api){const commander=rider(a,a.army?.commander),candidates=[a.ruler,commander].filter((p,i,z)=>p&&z.findIndex(x=>x?.id===p.id)===i&&!mounted(a,p));return candidates.find(p=>animals(a).some(m=>!m.rider&&usable(m)&&compatible(p,m.kind,api))||Object.keys(Mount().TYPES).some(k=>Mount().free(a,k)>0&&compatible(p,k,api)))||null;}
function score(w,a,defs,api){if(!a.active||a.gold<15||!a.ruler)return 0;Mount().ensure(a,defs[a.id]);const p=aiRider(a,api);if(!p)return 0;if(animals(a).some(m=>!m.rider&&usable(m)&&compatible(p,m.kind,api)))return 1.2;if(animals(a).length>=2)return 0;return Mount().profile(defs[a.id]).documented?1.1:.55;}
function ai(w,a,defs,api,r,turn=w.turn){if(!score(w,a,defs,api))return {ok:false};const p=aiRider(a,api);let m=animals(a).find(x=>!x.rider&&usable(x)&&compatible(p,x.kind,api));if(m)return perform(w,a.id,'assign',null,m.id,p.id,defs,api,turn,r);const kinds=Object.keys(Mount().TYPES).filter(k=>Mount().free(a,k)>0&&compatible(p,k,api));if(!kinds.length)return {ok:false};const preferred=Mount().profile(defs[a.id]).species.filter(k=>kinds.includes(k));const pool=preferred.length?preferred:kinds,k=pool[Math.floor(r()*pool.length)];return perform(w,a.id,'reserve',k,null,p.id,defs,api,turn,r);}
function card(a,p,esc){const m=mounted(a,p);if(!m)return '';return '<div class="note ax-person-mount"><img src="assets/axran-art/mount-'+esc(m.kind)+'.jpg" alt="'+esc(individualSpecies(m.kind))+'" loading="lazy"><b>Personal mount:</b> '+esc(m.name)+' · '+esc(individualSpecies(m.kind))+' · condition '+m.condition+' / 100'+(usable(m)?'':' · recovering')+'<br>'+m.traits.map(id=>TRAITS[id]?'<b>'+esc(TRAITS[id].name)+'</b>: '+esc(TRAITS[id].desc):'').join('<br>')+'</div>';}
function panel(w,id,defs,api,esc,canAct=true,turn=w.turn){const a=w.actors[id];if(!a?.active)return '';const M=Mount();M.ensure(a,defs[id]);const s=state(a),riders=roster(a,null,api),kinds=Object.keys(M.TYPES).filter(k=>M.free(a,k)>0&&riders.some(p=>compatible(p,k,api)&&!mounted(a,p)));
 const opts=(xs,name)=>xs.map(x=>'<option value="'+esc(x)+'">'+esc(name(x))+'</option>').join('');
 const rows=s.animals.filter(active).map(m=>{const p=rider(a,m.rider),others=riders.filter(x=>compatible(x,m.kind,api)&&(!mounted(a,x)||mounted(a,x).id===m.id)&&x.id!==m.rider),locked=tripLocked(a,m),q=quote(w,id,'return',null,m.id,null,defs,api,turn);
 return '<details><summary><b>'+esc(m.name)+'</b> · '+esc(individualSpecies(m.kind))+' · '+esc(p?.name||'Unassigned')+' · condition '+m.condition+'/100</summary><img class="ax-person-mount-illustration" src="assets/axran-art/mount-'+esc(m.kind)+'.jpg" alt="'+esc(individualSpecies(m.kind))+'" loading="lazy"><p>Age '+Math.floor(m.age/4)+(Math.floor(m.age/4)===1?' year. ':' years. ')+(locked?'Accompanying an active journey.':'')+'</p><p>'+m.traits.map(t=>TRAITS[t]?'<b>'+esc(TRAITS[t].name)+'</b> — '+esc(TRAITS[t].desc):'').join('<br>')+'</p><div class="btnrow"><select data-pm-rider="'+esc(m.id)+'"'+(!others.length?' disabled':'')+'>'+opts(others.map(x=>x.id),id=>rider(a,id).name)+'</select><button data-pm-assign="'+esc(m.id)+'"'+(!canAct||!others.length||locked?' disabled':'')+'>Assign / reassign</button><button data-pm-release="'+esc(m.id)+'"'+(!canAct||!m.rider||locked?' disabled':'')+'>Unassign</button><button data-pm-return="'+esc(m.id)+'"'+(!canAct||!q.ok?' disabled':'')+'>Return fit animal to stock</button><button data-pm-retire="'+esc(m.id)+'"'+(!canAct||locked?' disabled':'')+'>Retire to pasture</button></div></details>';}).join('');
 const unmounted=riders.filter(p=>!mounted(a,p));
 return '<section class="card"><h2>Personal mounts</h2><p class="note">Draw one spare animal from existing military stock. Individual animals are not available for sale, military companies or breeding until returned fit to stock. Stable upkeep: '+upkeep(a)+' gold/season. Assigning or retiring uses one normal action. Eligible adult local spouses and kin can receive animals as gifts; a given animal can improve its recipient’s relationship with the ruler only once. Death does not restore stock.</p>'+rows+'<div class="row"><select id="pm-kind"'+(!kinds.length?' disabled':'')+'>'+opts(kinds,species)+'</select><select id="pm-rider"'+(!unmounted.length?' disabled':'')+'>'+opts(unmounted.map(x=>x.id),id=>rider(a,id).name+' · '+rider(a,id).role)+'</select><button id="pm-reserve"'+(!canAct||!kinds.length||!unmounted.length||animals(a).length>=8?' disabled':'')+'>Draw &amp; assign one</button></div>'+(!kinds.length?'<p class="note">No compatible spare mount is available. Buy or breed ordinary stock first.</p>':'')+'</section>';
}
return {TRAITS,cls,traitsFor,state,animals,byId,rider,mounted,mods,compatible,roster,quote,perform,reconcile,tick,wear,upkeep,commandFactor,campaignWear,travelQuote,activityChance,activityEffects,travelTrouble,travelLeg,score,ai,card,panel};
});
