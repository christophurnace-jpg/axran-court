(function(root,factory){const x=factory();if(typeof module==='object'&&module.exports)module.exports=x;else root.AxranSpecialSuccession=x;})(globalThis,function(){
'use strict';
const RULES={
 'fracal-the-pugnacious-dukedom':{kind:'pugilism',title:'Right of challenge',rule:'Repeated tournament victories earn a right to challenge the reigning duke for the title in an official fist fight. A defeated incumbent can survive the loss of office.',need:3},
 'kutura-the-curse-slayers':{kind:'curse',title:'Grand curse-slaying quest',rule:'Only an aspirant who has overcome a truly epic curse may claim the crown. The ordinary rite of adulthood is insufficient.',need:1},
 'deiros-the-land-of-living-gods':{kind:'avatar',title:'Divine avatar trials',rule:'Candidates demonstrate resemblance to their deity in a series of trials; mere membership of the council is insufficient for the primary avatar.',need:2},
 'the-queendom-of-tarn-wielders-of-the-banshee-crown':{kind:'wail',title:'Trial of the Banshee Crown',rule:'An heir seeking the crown must survive its wail. The crown is never bestowed merely because of a blood claim or council score.',need:1},
 'alacruth-of-shifting-form':{kind:'shape',title:'Inheritance by shapeshifters',rule:'Nobles must be able to change shape (through items, magic or skill) to inherit or head a noble house. Qualified shapeshifters can be ritually adopted into noble bloodlines.',need:1},
 'kren-the-gnawed-mountains':{kind:'poetry',title:'Rock-Wurm title contest',rule:'The contestant who remembers and recites the most titles of the Almighty Rock-Wurm in a slam-poetry contest becomes ruler.',need:1},
 'quivon-the-debtors-princedom':{kind:'economic',title:'Audit of the Debtor’s Crown',rule:'Every five years the noble houses compete to show which lands were best managed; referees audit the accounts before selecting the ruler.',need:5},
 'zwergerkin-free-holds':{kind:'deeds',title:'Debate of the house heads',rule:'House heads debate their deeds, oaths, failures and successes before voting for the High King.',need:1}
};
const profile=c=>RULES[c?.id]||null;
const handles=c=>!!profile(c);
const age=(p,ap)=>p?.age>=Math.max(18,ap(p.ancestry)?.adult||18);
const good=(p,ap)=>p?.id&&p.alive!==false&&!p.foreign&&!p.peaceHostage&&age(p,ap);
function people(a,c,ap){const p=profile(c),list=[...(a.council||[]),...(['wail','shape','pugilism'].includes(p?.kind)?[...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[])]:[])];return [...new Map(list.filter(x=>good(x,ap)&&x.id!==a.ruler?.id).map(x=>[x.id,x])).values()];}
function state(a,c){if(!handles(c))return null;const s=a.specialSuccession||(a.specialSuccession={credentials:{},lastAnnual:-1,pending:null,caretaker:false,history:[]});if(profile(c).kind==='pugilism'&&s.pending&&s.pending.resolved==null&&s.pending.deadline==null)s.pending.resolved=true;return s;}
function sk(p,k){return Math.max(1,Math.min(12,Number(p.skills?.[k])||4));}
function merit(p,k){const m=sk(p,'martial'),i=sk(p,'intrigue'),d=sk(p,'diplomacy'),s=sk(p,'stewardship'),t=p.traits||[];if(k==='pugilism')return m*2+(t.includes('Bold')?2:0)+(t.includes('Diligent')?1:0);if(k==='curse')return m+i+(t.includes('Bold')?2:0);if(k==='avatar')return d+i+(t.includes('Zealous')?4:0);if(k==='wail')return i+m+(t.includes('Cautious')?2:0);if(k==='shape')return i+s+(t.includes('Diligent')?2:0);if(k==='poetry')return d*2+i+(t.includes('Gregarious')?2:0);return d+s+m+(t.includes('Just')?2:0);}
function cred(s,id){return s.credentials[id]||(s.credentials[id]={progress:0,attempts:0,failed:0,completed:false,last:-1});}
function note(w,a,s,kind,detail,record){s.history.push({turn:w.turn,kind,detail});if(s.history.length>10)s.history.shift();record?.(w,w.turn,a.id,kind,null,detail,true);}
function trial(w,a,c,p,r,api){const rule=profile(c),s=state(a,c),v=cred(s,p.id),k=rule.kind;if(v.completed||v.last===w.turn)return false;v.last=w.turn;v.attempts++;let chance=.30+merit(p,k)*.025;if(k==='curse')chance-=.10;if(k==='wail')chance-=.16;if(k==='shape'&&/doppelganger|kitsune/i.test(p.ancestry||''))chance+=.22;chance=Math.max(.2,Math.min(.9,chance));const passed=r()<chance;
 if(passed){v.progress++;if(v.progress>=rule.need){v.completed=true;v.completedAt=w.turn;const msg={pugilism:'earned the right to challenge the duke after three tournament victories',curse:'overcame a grand curse on a quest',avatar:'passed the final divine avatar trial',wail:'survived the wail of the Banshee Crown',shape:'demonstrated a means of changing shape'}[k];note(w,a,s,'succession qualification',p.name+' '+(msg||'demonstrated the required merit')+'.',api.record);}}
 else{v.failed++;if(k==='wail'){// The lore describes lethal wails; injury or death is a simulation result.
  if(r()<.25){p.alive=false;note(w,a,s,'succession trial death',p.name+' did not survive the wail of the Banshee Crown.',api.record);}
  else{v.lastFailed=w.turn;p.trialInjuryUntil=w.turn+4;note(w,a,s,'succession trial failure',p.name+' withdrew before enduring the full wail and did not qualify for the Banshee Crown.',api.record);}
 }else if(k==='curse'){v.lastFailed=w.turn;note(w,a,s,'succession trial failure',p.name+' returned from a great curse-slaying quest without breaking the curse.',api.record);}}
 return passed;}
function contenders(a,c,api){return people(a,c,api.ageProfile).filter(p=>p.id!==a.ruler.id);}
function tournament(w,a,c,api,r,turn=w.turn,hosted=false){
 if(profile(c)?.kind!=='pugilism')return {ok:false};const s=state(a,c);if(s.lastTournament===turn)return {ok:false,why:'This season’s qualifying tournament is already recorded.'};s.lastTournament=turn;
 const pool=contenders(a,c,api).filter(p=>!cred(s,p.id).completed);
 if(!pool.length)return {ok:false,why:'All available contenders have qualified.'};
 const p=pool.map(x=>[x,merit(x,'pugilism')+r()*10]).sort((x,y)=>y[1]-x[1])[0][0],v=cred(s,p.id);v.progress++;v.attempts++;v.last=turn;
 if(v.progress>=profile(c).need){v.completed=true;v.completedAt=turn;}
 const detail=p.name+' won '+(hosted?'the crown-sponsored':'a public')+' qualifying tournament ('+v.progress+'/'+profile(c).need+' victories).'+(v.completed?' Earned a right to challenge the Duke.':'');
 note(w,a,s,v.completed?'succession qualification':'qualifying tournament',detail,api.record);
 if(hosted&&a.id===w.home&&v.completed)offerChallenge(w,a,c,api,r,turn);
 return {ok:true,person:p.id,detail,qualified:v.completed};
}
function challengeQuote(a,c,api){if(profile(c)?.kind!=='pugilism')return null;const s=state(a,c),q=s?.pending;if(!q||q.resolved)return null;const p=contenders(a,c,api).find(x=>x.id===q.person);if(!p)return null;
 const duke=merit(a.ruler,'pugilism'),rival=merit(p,'pugilism'),diff=duke-rival;
 const chance=diff>=12?1:diff<=-12?0:diff>=0?1-Math.pow(12-diff,2)/288:Math.pow(12+diff,2)/288;
 return {person:p,deadline:q.deadline,dukeChance:Math.round(chance*100),duke:duke,rival:rival};
}
function resolveChallenge(w,a,c,api,r,mode='fight'){const s=state(a,c),q=challengeQuote(a,c,api);if(!q)return {ok:false,why:'No unresolved eligible challenge.'};if(!['fight','concede'].includes(mode))return {ok:false,why:'Choose whether to fight or concede.'};
 const opponent=q.person,dukeWins=mode==='fight'&&!s.caretaker&&(q.duke+r()*12>=q.rival+r()*12);let detail;
 if(dukeWins){detail=a.ruler.name+' defended the title against '+opponent.name+' in an official fist fight.';const v=cred(s,opponent.id);v.completed=false;v.progress=0;s.pending=null;a.prestige=Math.min(100,(a.prestige||0)+3);}
 else {detail=opponent.name+(mode==='concede'?' accepted '+a.ruler.name+'’s concession and took the ducal title.':' defeated '+a.ruler.name+' in the official fist fight and won the title.');s.pending={...s.pending,resolved:true,reason:mode==='concede'?'conceded the ducal title to a qualified challenger':'lost the ducal title in a formal challenge'};a.prestige=Math.max(0,(a.prestige||0)-(mode==='concede'?2:3));}
 note(w,a,s,'ducal challenge',detail,api.record);
 return {ok:true,detail,lost:!dukeWins,pending:s.pending};
}
function offerChallenge(w,a,c,api,r,turn=w.turn){const s=state(a,c);if(s.pending){if(s.pending.resolved)return s.pending;const q=challengeQuote(a,c,api);if(!q){s.pending=null;return null;}if(turn>=q.deadline){const res=resolveChallenge(w,a,c,api,r,'fight');return res.lost?s.pending:null;}return null;}
 const contender=contenders(a,c,api).filter(p=>cred(s,p.id).completed).sort((x,y)=>merit(y,'pugilism')-merit(x,'pugilism'))[0];if(!contender||turn-(s.lastChallenge??-40)<4)return null;
 s.lastChallenge=turn;s.pending={person:contender.id,offered:turn,deadline:turn+4,resolved:false,reason:'lost the ducal title in a formal challenge'};
 if(a.id===w.home){note(w,a,s,'ducal challenge issued',contender.name+' formally challenged '+a.ruler.name+'. The Duke has until next year to defend the title or concede.',api.record);return null;}
 const res=resolveChallenge(w,a,c,api,r,'fight');return res.lost?s.pending:null;
}
function auditManagement(a){
 // A small stewardship proxy for the incumbent house's actual realm accounts.
 // Rival house ledgers remain simulated private accounts; no treasury gold is minted or transferred.
 const h=a.holdings||{},developed=(h.farm||0)+(h.market||0)+(h.fort||0)+(h.academy||0),gold=Math.max(0,a.gold||0),arrears=Math.max(0,a.arrears||0);
 return {receipts:Math.min(4,Math.floor(developed/2)+(gold>=65?2:gold>=35?1:0)),expenses:Math.min(7,(gold<12?4:gold<25?2:0)+Math.ceil(arrears/10))};
}
function annual(w,a,c,api,r){if(!handles(c)||!a?.active||!a.ruler)return null;const s=state(a,c),rule=profile(c),k=rule.kind;if(s.lastAnnual===w.turn)return k==='pugilism'&&!s.pending?.resolved?null:s.pending;s.lastAnnual=w.turn;const all=people(a,c,api.ageProfile);
 // Drop obsolete records rather than retaining extinct council members forever.
 const ids=new Set(all.map(p=>p.id));ids.add(a.ruler.id);for(const id of Object.keys(s.credentials))if(!ids.has(id))delete s.credentials[id];
 if(k==='economic'){for(const p of [a.ruler,...all]){const v=cred(s,p.id);const m=p===a.ruler?auditManagement(a):{receipts:0,expenses:0};v.income=(v.income||0)+14+sk(p,'stewardship')*2+Math.floor(r()*8)+m.receipts;v.expense=(v.expense||0)+15+Math.max(0,7-sk(p,'stewardship'))*2+Math.floor(r()*8)+m.expenses;v.progress++;if(p===a.ruler){v.managementReceipts=(v.managementReceipts||0)+m.receipts;v.managementExpenses=(v.managementExpenses||0)+m.expenses;}}if(w.turn-(a.governance?.termStarted||0)>=20){const rate=p=>{const v=cred(s,p.id);return ((v.income||0)-(v.expense||0))/Math.max(1,v.progress)};const rank=[a.ruler,...all].sort((x,y)=>rate(y)-rate(x)||sk(y,'stewardship')-sk(x,'stewardship'));if(rank[0]===a.ruler){note(w,a,s,'Debtor’s Crown audit',rank.map(p=>p.name+' house: '+cred(s,p.id).income+' receipts, '+cred(s,p.id).expense+' expenses').join('; ')+'. The incumbent house retained the Debtor’s Crown.',api.record);s.credentials={};a.governance.termStarted=w.turn;}}return s.pending;}
 if(k==='poetry'||k==='deeds')return s.pending;
 // Tournament contenders face one another; the winner gains a qualification point.
 if(k==='pugilism'){tournament(w,a,c,api,r,w.turn,false);return offerChallenge(w,a,c,api,r);}
 if(k==='wail'&&!s.caretaker)return null; // the test is taken when an heir actually seeks the vacant crown.
 const eligible=all.filter(p=>!cred(s,p.id).completed&&(!p.trialInjuryUntil||p.trialInjuryUntil<=w.turn));
 if(eligible.length){const p=eligible.sort((x,y)=>merit(y,k)-merit(x,k))[0];trial(w,a,c,p,r,api);}
 if(s.caretaker){const p=people(a,c,api.ageProfile).filter(p=>cred(s,p.id).completed).sort((x,y)=>merit(y,k)-merit(x,k))[0];if(p)s.pending={person:p.id,reason:'qualified aspirant replaces the temporary caretaker'};}
 return s.pending;}
function choose(w,a,c,api,r){const rule=profile(c);if(!rule)return null;const s=state(a,c),k=rule.kind;let all=people(a,c,api.ageProfile);const pending=s.pending&&(k!=='pugilism'||s.pending.resolved)&&all.find(p=>p.id===s.pending.person);if(pending)return {person:pending,source:a.id,kind:'qualified '+rule.title};
 if(k==='economic'&&all.length){const rows=all.map(p=>({p,v:cred(s,p.id)})).sort((x,y)=>(((y.v.income||0)-(y.v.expense||0))/Math.max(1,y.v.progress))-(((x.v.income||0)-(x.v.expense||0))/Math.max(1,x.v.progress))||sk(y.p,'stewardship')-sk(x.p,'stewardship'));const winner=rows[0];note(w,a,s,'Debtor’s Crown audit',rows.map(x=>x.p.name+' house: '+(x.v.income||0)+' receipts, '+(x.v.expense||0)+' expenses').join('; ')+'. The referees chose '+winner.p.name+'. These are abstract house accounts, not realm treasury transfers.',api.record);return {person:winner.p,source:a.id,kind:'winner of the house audit'};}
 if(k==='poetry'||k==='deeds'){const results=all.map(p=>({p,score:Math.round(merit(p,k)+r()*8)})).sort((x,y)=>y.score-x.score);if(results.length){const winner=results[0];const detail=k==='poetry'?results.map(x=>x.p.name+' recited '+x.score+' titles').join('; ')+'. '+winner.p.name+' wins the Rock-Wurm title contest.':results.map(x=>x.p.name+' earned '+x.score+' debate support').join('; ')+'. '+winner.p.name+' was voted High King.';note(w,a,s,k==='poetry'?'Rock-Wurm contest':'house-head debate',detail,api.record);return {person:winner.p,source:a.id,kind:'winner of '+rule.title};}}
 if(k==='wail'||k==='shape'){const family=new Set([...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[])].map(x=>x.id));all=all.sort((x,y)=>Number(family.has(y.id))-Number(family.has(x.id))||merit(y,k)-merit(x,k));}
 else all.sort((x,y)=>merit(y,k)-merit(x,k));
 let candidate=all.find(p=>cred(s,p.id).completed);
 if(!candidate&&k!=='pugilism'){for(const p of all.slice(0,3)){if((p.trialInjuryUntil||0)>w.turn)continue;trial(w,a,c,p,r,api);if(p.alive!==false&&cred(s,p.id).completed){candidate=p;break;}}}
 if(candidate){if(k==='shape'&&!a.house?.children?.some(p=>p.id===candidate.id)&&!a.house?.siblings?.some(p=>p.id===candidate.id)){if(candidate.dynasty&&a.ruler?.dynasty){candidate.dynasty.lineage=a.ruler.dynasty.lineage;candidate.dynasty.adoptiveParents=[a.ruler.id];candidate.dynasty.adoptedAt=w.turn;}note(w,a,s,'ritual adoption',candidate.name+' was ritually adopted into the noble bloodline after demonstrating shapeshifting.',api.record);}return {person:candidate,source:a.id,kind:'qualified '+rule.title};}
 const regent=people(a,c,api.ageProfile).sort((x,y)=>sk(y,'stewardship')-sk(x,'stewardship'))[0];return regent?{person:regent,source:a.id,kind:'temporary caretaker',caretaker:true}:null;
}
function after(w,a,c,next,selection,record){if(!handles(c))return;const s=state(a,c);s.pending=null;if(profile(c).kind==='economic')s.credentials={};s.caretaker=!selection||!!selection.caretaker;if(s.caretaker){next.trialCaretaker=true;note(w,a,s,'succession caretaker',next.name+' holds temporary administration only; no candidate has completed the required '+profile(c).title+'.',record);}else{delete next.trialCaretaker;delete s.credentials[next.id];note(w,a,s,'qualified succession',next.name+' assumes the office by '+profile(c).title+'.',record);}}
function prune(w,a,c,make){if(!handles(c))return;for(const p of a.council.slice()){if(p.alive!==false)continue;if(!a.former.some(x=>x.id===p.id))a.former.push({...p,until:w.turn});const i=a.council.findIndex(x=>x.id===p.id);a.council[i]=make(p.role);}for(const k of ['children','siblings','kin'])if(a.house?.[k])a.house[k]=a.house[k].filter(p=>p.alive!==false);}
function formerLiving(reason){return /formal challenge|conceded the ducal title|retired|stepped down|regular constitutional selection|lottery/i.test(reason||'');}
function preserveLocalHouse(s,old,next,reason,home){if(!s?.house||!old||!next)return;const h=s.house,uid=x=>x?.dynId||x?.id||x?.axId,oldId=uid(old),newId=uid(next),parentIds=x=>x?.dynastyData?.parents||x?.dynasty?.parents||[];const rows=[...(h.kin||[]),...(h.children||[]),...(h.siblings||[])];
 if(h.spouse&&(!h.spouse.realm||h.spouse.realm===home)&&!h.spouse.foreignDynId)rows.push(h.spouse);
 if(formerLiving(reason)){old.role='Former ruler';old.deceased=false;rows.push(old);}
 const byId=new Map(rows.filter(x=>x&&!x.deceased&&uid(x)&&uid(x)!==newId).map(x=>[uid(x),x]));
 const children=[],siblings=[],kin=[];let spouse=null;
 const partner=next.dynastyPartner||next.partner;
 for(const [id,x] of byId){if(id===partner){spouse=x;continue;}if(parentIds(x).includes(newId)){children.push(x);continue;}if(parentIds(next).length&&parentIds(x).some(z=>parentIds(next).includes(z))){siblings.push(x);continue;}x.role=x===old?'Former ruler':'Collateral household';kin.push(x);}
 h.children=children;h.siblings=siblings;h.kin=kin.slice(-24);h.spouse=spouse;h.betrothal=null;
 for(const k of ['wards','courtiers','candidates'])s[k]=(s[k]||[]).filter(x=>uid(x)!==newId&&!byId.has(uid(x)));
 return {oldId,newId,retained:[...byId.keys()]};}
function retainFormer(w,a,c,old,reason){if(profile(c)?.kind!=='pugilism'||!old||!formerLiving(reason))return;old.alive=true;old.role='Former Duke';a.house.kin=a.house.kin||[];if(!a.house.kin.some(p=>p.id===old.id))a.house.kin.push(old);if(a.house.kin.length>24)a.house.kin.shift();delete state(a,c).credentials[old.id];}
function panel(a,c,esc,api,canAct=true){const p=profile(c),s=state(a,c);if(!p||!s)return '';const q=api&&p.kind==='pugilism'?challengeQuote(a,c,api):null;const challenge=q?'<p><b>Title challenge from '+esc(q.person.name)+'</b> · Duke’s estimated win chance '+q.dukeChance+'% · answer by season '+q.deadline+'. Losing transfers the title, not your realm or life. Training may improve the odds.</p><button data-ax-ducal-answer="fight" '+(!canAct?'disabled':'')+'>Defend the title (one action)</button> <button data-ax-ducal-answer="concede" '+(!canAct?'disabled':'')+'>Concede the title (one action)</button>':'';const names=Object.fromEntries([a.ruler,...(a.council||[]),...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[])].map(x=>[x.id,x.name]));return '<section class="card"><h2>'+esc(p.title)+'</h2><p>'+esc(p.rule)+'</p><p class="note">'+(s.caretaker?'The realm currently has a temporary caretaker, not a qualified sovereign.':'')+'</p>'+(p.kind==='pugilism'?'<p class="note">Hosting a tournament allows contenders to earn victories. Your martial training improves the odds of retaining the title.</p>':'')+challenge+Object.entries(s.credentials).filter(([id,v])=>names[id]).map(([id,v])=>'<p>'+esc(names[id])+' · '+v.progress+'/'+p.need+' · '+(p.kind==='economic'?'receipts '+(v.income||0)+', expenditure '+(v.expense||0)+(id===a.ruler.id?' (realm accounts: +'+(v.managementReceipts||0)+' receipts, +'+(v.managementExpenses||0)+' expenses)':''):v.completed?'qualified':v.failed?v.failed+' failed attempts':'aspirant')+'</p>').join('')+s.history.slice(-4).map(x=>'<p>'+esc(x.detail)+'</p>').join('')+'</section>';}
return {profile,handles,state,people,merit,trial,auditManagement,tournament,challengeQuote,resolveChallenge,offerChallenge,annual,choose,after,prune,preserveLocalHouse,retainFormer,formerLiving,panel};
});
