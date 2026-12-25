/* Banners of Axran: negotiated settlements. Fantasy strategy mechanics.
   A treaty is applied once, with actual map/treasury/people references.
   Custodial hostages are represented as adult political persons, not a cloned ward. */
(function(root,factory){const t=factory();if(typeof module==='object'&&module.exports)module.exports=t;else root.AxranTreaties=t})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const Road=globalThis.AxranRoadLaw||(typeof module==='object'&&module.exports?require('./road-law.js'):null);
const n=(x,min=0,max=999999)=>Math.min(max,Math.max(min,Math.round(Number(x)||0)));
const clamp=x=>n(x,0,100), label=(defs,id)=>defs[id]?.name||id, live=p=>!!p&&p.alive!==false&&!p.deceased;
const other=(war,id)=>war.attacker===id?war.defender:war.attacker;
const participant=(war,id)=>!!war&&[war.attacker,war.defender].includes(id);
const score=(war,id)=>id===war.attacker?war.score:-war.score;
function ensure(w){w.peaceTributes=w.peaceTributes||[];w.peaceHostages=w.peaceHostages||[];return w}
function actualPeople(a){const seen=new Set();return [a.ruler,...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[]),...(a.council||[])].filter(p=>p?.id&&!p.foreign&&!p.dynastyMovedTo&&!seen.has(p.id)&&seen.add(p.id)&&live(p));}
function adult(p,api){return live(p)&&(p.age||0)>=Math.max(18,api.ageProfile(p.ancestry)?.adult||18)}
function find(w,id){if(!id)return null;for(const a of Object.values(w.actors||{})){const p=actualPeople(a).find(x=>x.id===id);if(p)return {a,p};}return null;}
function hostageCandidates(a,api){return actualPeople(a).filter(p=>p.id!==a.ruler?.id&&adult(p,api)&&!p.peaceHostage&&!p.partner&&!p.betrothed&&!p.ageless);}
function marriageCandidates(a,c,api){
 if(api.G&&!api.G.familyAllowed(a,c))return [];
 const family=[...a.house?.children||[],...a.house?.siblings||[],...a.house?.kin||[],...(!a.house?.spouse&&!a.ruler?.ageless?[a.ruler]:[])],ids=new Set(actualPeople(a).map(x=>x.id));
 return family.filter(p=>p?.id&&ids.has(p.id)&&adult(p,api)&&!p.peaceHostage&&!p.partner&&!p.betrothed&&!p.dynastyMovedTo);
}
const lands=(w,payer,api)=>Object.keys(w.actors).filter(id=>id!==payer&&!w.actors[id]?.active&&api.ownerId(w,id)===payer&&w.actors[id]?.annexedBy);
const vassals=(w,payer)=>Object.values(w.actors).filter(a=>a.active&&a.overlord===payer).map(a=>a.id);
function subjectOf(w,who,target){const seen=new Set();while(who&&!seen.has(who)){if(who===target)return true;seen.add(who);who=w.actors[who]?.overlord;}return false}
function normalize(raw={}){
 return {direction:raw.direction==='offer'?'offer':'demand',gold:n(raw.gold,0,120),tribute:n(raw.tribute,0,10),duration:n(raw.duration||8,4,20),territory:typeof raw.territory==='string'?raw.territory:'',annex:!!raw.annex,vassal:!!raw.vassal,independence:!!raw.independence,release:typeof raw.release==='string'?raw.release:'',hostage:typeof raw.hostage==='string'?raw.hostage:'',hostageDuration:n(raw.hostageDuration||8,4,16),marriagePayer:typeof raw.marriagePayer==='string'?raw.marriagePayer:'',marriageRecipient:typeof raw.marriageRecipient==='string'?raw.marriageRecipient:'',truce:n(raw.truce||8,8,24)};
}
function value(t){return Math.ceil(t.gold/12)+(t.tribute?Math.ceil(t.tribute*t.duration/20):0)+(t.territory?4:0)+(t.annex?9:0)+(t.vassal?7:0)+(t.independence?5:0)+(t.release?4:0)+(t.hostage?2:0)+(t.marriagePayer&&t.marriageRecipient?2:0);}
function leverage(w,war,recipient){
 const payer=other(war,recipient),b=w.actors[payer],adv=score(war,recipient),pending=war.pendingPeace;
 if(pending?.winner===recipient)return Math.max(12,Math.min(16,10+Math.max(0,adv)));
 if(pending)return 0;
 return n(Math.max(0,adv)*3+(adv>0&&b.gold<15?1:0)+(adv>0&&b.knights<12?1:0),0,16);
}
function quote(w,war,proposer,raw,defs,api,turn=w.turn,internal=false){
 if(!war||!participant(war,proposer))return {ok:false,why:'There is no campaign involving this court.'};
 const t=normalize(raw),recipient=t.direction==='offer'?other(war,proposer):proposer,payer=other(war,recipient),a=w.actors[recipient],b=w.actors[payer];
 const adv=score(war,recipient),pending=war.pendingPeace,decisive=pending?.winner===recipient||adv>=4;
 const budget=leverage(w,war,recipient),cost=value(t),minimum=t.direction==='offer'?(pending?.winner===recipient?Math.max(4,Math.min(9,Math.max(0,adv)*2)):Math.max(0,Math.min(9,Math.round(Math.max(0,adv)*2-1)))):0;
 let why='';
 if(!participant(war,proposer)||war.status!=='active'||!a?.active||!b?.active)why='There is no valid active campaign to settle.';
 else if(war.goal==='road-crusade'&&(t.annex||t.vassal||t.territory||t.release||t.independence||t.tribute||t.hostage||t.marriagePayer||t.marriageRecipient))why='A Road Crusade concerns free passage, not land, dynastic or continuing obligations.';
 else if(t.gold>b.gold)why='The paying court cannot provide that much gold.';
 else if(t.tribute>0&&t.tribute>Math.max(2,Math.min(10,(api.taxIncome?.(w,payer)||12)-3)))why='That seasonal tribute exceeds the paying court’s sustainable tax basis.';
 else if(t.territory&&!lands(w,payer,api).includes(t.territory))why='Select a territory currently controlled by the paying court.';
 else if(t.release&&!vassals(w,payer).includes(t.release))why='That court is not the payer’s vassal.';
 else if(t.annex&&(war.goal!=='conquest'||recipient!==war.attacker||payer!==war.defender||(!decisive&&!internal)))why='Full annexation requires a decisive victory in the original conquest campaign.';
 else if(t.vassal&&(a.overlord||b.overlord===recipient||subjectOf(w,recipient,payer)||(!decisive&&adv<3&&!internal)))why='Vassalage requires a decisive advantage and a valid independent overlord.';
 else if(t.independence&&a.overlord!==payer)why='The benefiting court is not a subject of the paying court.';
 else if(t.annex&&(t.vassal||t.independence||t.release||t.territory||t.hostage||t.marriagePayer||t.marriageRecipient||t.tribute))why='Annexation extinguishes the independent court; these additional clauses cannot coexist with it.';
 else if(t.vassal&&t.independence)why='Vassalage and release from that same dependency cannot both apply.';
 else if(t.hostage&&!hostageCandidates(b,api).some(p=>p.id===t.hostage))why='Choose an eligible living adult from the paying court.';
 else if(!!t.marriagePayer!==!!t.marriageRecipient)why='Select both living adults for the marriage.';
 else if(t.marriagePayer&&(!marriageCandidates(b,defs[payer],api).some(p=>p.id===t.marriagePayer)||!marriageCandidates(a,defs[recipient],api).some(p=>p.id===t.marriageRecipient)))why='Both people must be eligible adults of actual ruling families, unwed and free.';
 else if(t.hostage&&t.hostage===t.marriagePayer)why='One person cannot be held hostage and married by the same treaty.';
 else if(!internal&&pending?.winner&&pending.winner!==recipient&&cost>0)why='The defeated court cannot impose demands after the military result.';
 else if(!internal&&t.direction==='demand'&&cost>budget)why='The demands exceed the current negotiating leverage.';
 else if(!internal&&t.direction==='offer'&&cost<minimum)why='The opponent expects more than this offer provides.';
 else if(!internal&&t.direction==='offer'&&cost&&cost>Math.max(budget,minimum+2)&&adv>=0)why='These terms exceed the military basis for a reasonable settlement.';
 else if(!internal&&cost===0&&pending?.winner&&pending.winner!==proposer)why='The victorious opponent refuses an empty settlement.';
 else if(!internal&&cost===0&&!pending&&Math.abs(war.score)>1&&turn-war.started<6&&a.gold>=12&&b.gold>=12)why='The courts are not yet ready for an unconditional peace.';
 return {ok:!why,why,terms:t,recipient,payer,adv,budget,value:cost,minimum};
}
function defaultTerms(w,war,winner,defs,api){
 const base=normalize({});if(!winner||war.goal==='road-crusade')return base;
 const loser=other(war,winner),a=w.actors[winner],b=w.actors[loser];
 let gold=Math.min(b.gold,war.goal==='tribute'?25:14),tribute=0,duration=8,annex=false,vassal=false,independence=false,territory='';
 if(winner===war.attacker){
  if(war.goal==='conquest')annex=true;
  else if(war.goal==='vassalize'&&!a.overlord&&!subjectOf(w,winner,loser))vassal=true;
  else if(war.goal==='independence'&&a.overlord===loser)independence=true;
  else if(war.goal==='tribute'){
   // A rich or commercial court can prefer continuing payments over cash now.
   const commercial=a.profile?.ambition?.includes('mercantile')||a.profile?.economy?.includes('mercantile');
   if(commercial||b.gold<20){gold=Math.min(b.gold,10);tribute=Math.min(4,Math.max(1,Math.floor((api.taxIncome?.(w,loser)||12)/4)));duration=8;}
  }
 }else if(a.profile?.ambition?.includes('expansionist')&&lands(w,loser,api).length&&score(war,winner)>=3){
  territory=lands(w,loser,api)[0];gold=Math.min(b.gold,8);
 }
 // AI-only personal clauses depend on the existing ruling family's ambition and temperament.
 // Player-involved standard settlements remain transparent, with personal clauses only by choice.
 let hostage='',marriagePayer='',marriageRecipient='';
 if(!annex&&![a.id,b.id].includes(w.home)){
  const trait=a.ruler?.traits||[];
  if(a.dynasty?.ambition?.kind==='marriage'||trait.includes('Gregarious')){
   const p=marriageCandidates(b,defs[b.id],api)[0],q=marriageCandidates(a,defs[a.id],api)[0];
   if(p&&q){marriagePayer=p.id;marriageRecipient=q.id;}
  }else if(trait.includes('Cautious')||trait.includes('Proud')){
   const h=hostageCandidates(b,api)[0];if(h)hostage=h.id;
  }
 }
 return normalize({...base,direction:'demand',gold,tribute,duration,annex,vassal,independence,territory,hostage,marriagePayer,marriageRecipient});
}
function describeTerms(t,defs,names={}){
 const out=[];if(t.gold)out.push(t.gold+' gold indemnity');
 if(t.tribute)out.push(t.tribute+' gold/season for '+t.duration+' seasons');
 if(t.territory)out.push('cession of '+label(defs,t.territory));
 if(t.annex)out.push('annexation of the losing crown');
 if(t.vassal)out.push('vassalage');
 if(t.independence)out.push('recognised independence');
 if(t.release)out.push('release of '+label(defs,t.release));
 if(t.hostage)out.push((names.hostage||'a political hostage')+' held for '+t.hostageDuration+' seasons');
 if(t.marriagePayer)out.push('dynastic marriage: '+(names.marriagePayer||'eligible relative')+' and '+(names.marriageRecipient||'eligible relative'));
 if(!out.length)out.push('white peace');
 out.push(t.truce+'-season truce');return out.join('; ');
}
function apply(w,war,q,defs,api,turn,why,winner){
 ensure(w);if(war.status!=='active'||!q.ok)return {ok:false,why:q.why||'Campaign already settled.'};
 const t=q.terms,a=w.actors[q.recipient],b=w.actors[q.payer],ns={};
 // Capture references and names before any political action.
 const host=t.hostage?find(w,t.hostage)?.p:null,pa=t.marriagePayer?find(w,t.marriagePayer)?.p:null,pb=t.marriageRecipient?find(w,t.marriageRecipient)?.p:null;
 if(host)ns.hostage=host.name;if(pa)ns.marriagePayer=pa.name;if(pb)ns.marriageRecipient=pb.name;
 const edge=api.relation(w,war.attacker,war.defender,defs);
 // Mark first so neither callbacks nor replays can apply the same terms twice.
 war.status='settled';war.ended=turn;war.winner=winner||null;war.why=why;war.truceUntil=turn+t.truce;
 war.treaty={version:1,id:'treaty-'+war.id,recipient:q.recipient,payer:q.payer,terms:t,names:ns,signed:turn,value:q.value,truceUntil:war.truceUntil};delete war.pendingPeace;
 Road?.settled(w,war,winner,defs,api,turn);
 edge.conflict=null;edge.grievance=clamp(edge.grievance-14);edge.rel=clamp(edge.rel+4);edge.knowledge=true;
 if(winner){w.actors[winner].prestige+=8;const l=w.actors[other(war,winner)];l.prestige=Math.max(0,l.prestige-8);}
 if(t.gold){b.gold-=t.gold;a.gold+=t.gold;}
 if(t.tribute)w.peaceTributes.push({id:'tribute-'+war.id,warId:war.id,payer:b.id,recipient:a.id,amount:t.tribute,starts:turn+1,until:turn+t.duration,last:turn,paid:0,missed:0,status:'active'});
 if(t.territory){const parcel=w.actors[t.territory];parcel.controller=a.id;parcel.annexedBy=a.id;parcel.peaceCededTurn=turn;api.record(w,turn,a.id,'land cession',parcel.id,label(defs,b.id)+' ceded '+label(defs,parcel.id)+' to '+label(defs,a.id)+' in the peace treaty.',true);}
 if(t.release){w.actors[t.release].overlord=null;api.record(w,turn,b.id,'vassal release',t.release,label(defs,t.release)+' gained independence under the settlement.',true);}
 if(t.independence){a.overlord=null;api.record(w,turn,a.id,'independence',b.id,label(defs,a.id)+' gained recognition of its independence.',true);}
 if(t.vassal){b.overlord=a.id;b.unrest=clamp(b.unrest+14);api.record(w,turn,a.id,'vassalage',b.id,label(defs,b.id)+' swore fealty to '+label(defs,a.id)+'. Its court survives as a vassal.',true);}
 if(t.annex){
  b.active=false;b.annexedBy=a.id;b.controller=a.id;b.overlord=null;b.fallenTurn=turn;
  for(const x of Object.values(w.actors))if(x.overlord===b.id)x.overlord=a.id;
  for(const x of w.wars||[])if(x.status==='active'&&[x.attacker,x.defender].includes(b.id)){x.status='settled';x.ended=turn;x.winner=null;x.why='The realm lost sovereignty.';delete x.pendingPeace;}
  a.knights+=Math.floor(b.knights*.25);b.knights=0;api.armyData?.(a,defs[a.id]);api.armyData?.(b,defs[b.id]);
  api.record(w,turn,a.id,'conquest',b.id,label(defs,a.id)+' conquered '+label(defs,b.id)+'. Its independent court fell and its territory now answers to the victor.',true);
 }
 if(host){
  const h={id:'hostage-'+war.id,warId:war.id,person:host.id,name:host.name,from:b.id,heldBy:a.id,starts:turn,until:turn+t.hostageDuration,status:'active'};
  host.peaceHostage={id:h.id,heldBy:a.id,until:h.until};w.peaceHostages.push(h);b.legitimacy=clamp(b.legitimacy-3);a.prestige++;
  api.record(w,turn,a.id,'political hostage',b.id,host.name+' was given into the protection of '+label(defs,a.id)+' until season '+h.until+' as a guarantee of peace.',true);
 }
 if(pa&&pb){
  edge.pact=pa.id===b.ruler?.id||pb.id===a.ruler?.id?'married':'family tie';edge.marriage={people:{[b.id]:pa.id,[a.id]:pb.id},names:{[b.id]:pa.name,[a.id]:pb.name},turn};
  if(api.D?.linkMarriage(w,b,a,pa,pb,defs)){edge.rel=clamp(edge.rel+8);a.prestige+=2;b.prestige+=2;api.record(w,turn,a.id,'treaty marriage',b.id,pa.name+' and '+pb.name+' married under the settlement.',true);}
 }
 api.remember?.(w,turn,edge,'peace treaty',describeTerms(t,defs,ns));
 const detail=(winner?label(defs[winner])+' secured a peace with '+label(defs[other(war,winner)])+'.':label(defs[war.attacker])+' and '+label(defs[war.defender])+' ended their campaign.')+' Terms: '+describeTerms(t,defs,ns)+'.';
 war.detail=detail;api.record(w,turn,winner||war.attacker,'peace treaty',winner?other(war,winner):war.defender,detail,true);
 if([war.attacker,war.defender].includes(w.home))w.notifications.push({turn,actor:other(war,w.home),kind:'campaign',detail});
 return {ok:true,detail,war,treaty:war.treaty};
}
function automatic(w,war,winner,defs,turn,why,api){
 if(war.status!=='active')return {ok:false,why:'That campaign has already ended.'};
 if(!w.actors[war.attacker]?.active||!w.actors[war.defender]?.active){
  war.status='settled';war.ended=turn;war.winner=null;war.why='One of the original courts lost sovereignty.';delete war.pendingPeace;
  const detail='The campaign ended because an original sovereign court no longer exists.';war.detail=detail;
  api.record(w,turn,war.attacker,'campaign ended',war.defender,detail,true);return {ok:true,detail,war};
 }
 const proposer=winner||war.attacker;let t=defaultTerms(w,war,winner,defs,api);
 let q=quote(w,war,proposer,t,defs,api,turn,true);
 if(!q.ok){ // A changed map/treasury during negotiations cannot produce an impossible treaty.
  t=normalize({gold:winner?Math.min(w.actors[other(war,winner)]?.gold||0,14):0});q=quote(w,war,proposer,t,defs,api,turn,true);
 }
 return apply(w,war,q,defs,api,turn,why,winner);
}
function submit(w,war,proposer,t,defs,api,turn=w.turn){
 const q=quote(w,war,proposer,t,defs,api,turn);if(!q.ok)return q;
 const winner=war.pendingPeace?.winner|| (q.value?q.recipient:Math.abs(war.score)>=3?(war.score>0?war.attacker:war.defender):null);
 return apply(w,war,q,defs,api,turn,'negotiated settlement',winner);
}
function open(w,war,winner,defs,api,turn,why){
 if(war.status!=='active')return {ok:false,why:'The campaign is already settled.'};
 if(!w.settings?.customPeace||!participant(war,w.home)||war.campaignStory==='luminous-court')return automatic(w,war,winner,defs,turn,why,api);
 if(war.pendingPeace)return {ok:true,detail:'Peace negotiations are already underway.',war};
 war.pendingPeace={winner: winner||null,opened:turn,deadline:turn+3,reason:why};
 const detail=winner?label(defs[winner])+' prevailed in the campaign. Peace terms may now be negotiated.': 'The exhausted courts have opened terms for peace.';
 api.record(w,turn,winner||war.attacker,'peace negotiations',winner?other(war,winner):war.defender,detail,true);
 w.notifications.push({turn,actor:other(war,w.home),kind:'campaign',detail});
 return {ok:true,detail,war,pending:true};
}
function standard(w,war,id,defs,api,turn=w.turn){
 if(!participant(war,id)||!war.pendingPeace)return {ok:false,why:'No settlement is awaiting confirmation.'};
 return automatic(w,war,war.pendingPeace.winner,defs,turn,war.pendingPeace.reason||'standard settlement',api);
}
function tick(w,defs,api,turn){
 ensure(w);
 for(const tr of w.peaceTributes){
  if(tr.status!=='active'||turn<tr.starts||turn<=tr.last)continue;
  const a=w.actors[tr.recipient],b=w.actors[tr.payer];tr.last=turn;
  if(!a?.active||!b?.active){tr.status='ended';tr.ended=turn;continue;}
  if(turn>tr.until){tr.status='fulfilled';tr.ended=turn;continue;}
  const paid=Math.min(tr.amount,b.gold);b.gold-=paid;a.gold+=paid;tr.paid+=paid;
  if(paid<tr.amount){tr.missed+=tr.amount-paid;b.unrest=clamp(b.unrest+1);const e=api.relation(w,a.id,b.id,defs);e.rel=clamp(e.rel-2);e.grievance=clamp(e.grievance+3);}
  if([a.id,b.id].includes(w.home)||paid<tr.amount)api.record(w,turn,b.id,'peace tribute',a.id,label(defs,b.id)+' paid '+paid+'/'+tr.amount+' gold under its settlement.',paid<tr.amount);
  if(turn>=tr.until){tr.status=tr.missed?'expired with arrears':'fulfilled';tr.ended=turn;api.record(w,turn,a.id,'peace obligation ended',b.id,'Scheduled treaty tribute ended: '+tr.paid+' gold transferred, '+tr.missed+' unpaid.',true);}
 }
 for(const h of w.peaceHostages){
  if(h.status!=='active')continue;
  const found=find(w,h.person),a=w.actors[h.heldBy],b=w.actors[h.from];
  if(turn>=h.until||!found||!a?.active||!b?.active){
   if(found?.p.peaceHostage?.id===h.id)delete found.p.peaceHostage;
   h.status=found?'returned':'deceased or departed';h.ended=turn;
   const detail=found?h.name+' was released from treaty custody.':h.name+' was no longer living or could not be located; the custody clause ended.';
   api.record(w,turn,h.heldBy,'hostage released',h.from,detail,true);
   if([h.heldBy,h.from].includes(w.home))w.notifications.push({turn,actor:h.heldBy===w.home?h.from:h.heldBy,kind:'campaign',detail});
  }
 }
}
function pendingExpired(w,war,defs,api,turn){if(war.status==='active'&&war.pendingPeace&&turn>=war.pendingPeace.deadline)return standard(w,war,w.home,defs,api,turn);return null}
function truceUntil(w,a,b){return (w.wars||[]).filter(z=>z.status!=='active'&&[z.attacker,z.defender].includes(a)&&[z.attacker,z.defender].includes(b)).reduce((n,z)=>Math.max(n,z.truceUntil??((z.ended??0)+8)),0);}
function mirrorPlayer(w,home,S,treaty){
 // Treaty marriage is a world person relation. Project the actual ruler's spouse
 // into the older player representation before the next save synchronizes it.
 if(!treaty?.terms?.marriagePayer||![treaty.payer,treaty.recipient].includes(home)||!S?.ruler)return;
 const localId=home===treaty.payer?treaty.terms.marriagePayer:treaty.terms.marriageRecipient,foreignId=home===treaty.payer?treaty.terms.marriageRecipient:treaty.terms.marriagePayer;
 const a=w.actors[home],fp=find(w,foreignId);
 if(fp&&a.ruler?.id===localId){const p=fp.p;S.house.spouse={name:p.name,realm:fp.a.id,foreignDynId:p.id,dynId:p.id,age:p.age,ancestry:p.ancestry,traits:[...p.traits||[]],skills:{...p.skills||{}},ageLimit:p.limit};S.house.marriages=(S.house.marriages||0)+1;}
 else for(const p of [...S.house?.children||[],...S.house?.siblings||[]])if(p.dynId===localId){p.dynastyPartner=foreignId;p.spouseRealm=fp?.a.id;}
}
function optionsHTML(vals,id,esc,caption='None'){return '<option value="">'+esc(caption)+'</option>'+vals.map(x=>'<option value="'+esc(x[0])+'"'+(x[0]===id?' selected':'')+'>'+esc(x[1])+'</option>').join('')}
function panel(w,war,home,defs,api,esc,turn,raw,enabled){
 if(!war||!participant(war,home))return '';
 const defaultDirection=war.pendingPeace?.winner===other(war,home)||score(war,home)<0?'offer':'demand';
 const t=normalize(raw||{direction:defaultDirection}),q=quote(w,war,home,t,defs,api,turn),a=w.actors[q.recipient],b=w.actors[q.payer];
 const opt=(list,id)=>optionsHTML(list.map(p=>[p.id,p.name]),id,esc);
 const territorial=lands(w,b.id,api).map(id=>[id,label(defs,id)]),releases=vassals(w,b.id).map(id=>[id,label(defs,id)]);
 const num=(id,val,min,max)=>'<input type="number" id="'+id+'" min="'+min+'" max="'+max+'" value="'+val+'" style="width:6em">';
 const check=(id,val,txt,disabled)=>'<label><input type="checkbox" id="'+id+'"'+(val?' checked':'')+(disabled?' disabled':'')+'> '+esc(txt)+'</label>';
 const pending=war.pendingPeace;
 return '<section class="card" id="ax-peace-form"><h3>Peace conference</h3>'+(pending?'<p><b>'+esc(pending.winner?label(defs,pending.winner)+' has prevailed.':'Both courts seek an end to the war.')+'</b> Sign terms by season '+pending.deadline+' or the standard settlement takes effect.</p>':'<p>Offer concessions or demand terms while the campaign continues. Military advantage sets negotiating leverage.</p>')+
 '<label>Direction <select id="ax-peace-direction"><option value="demand"'+(t.direction==='demand'?' selected':'')+'>Demand concessions</option><option value="offer"'+(t.direction==='offer'?' selected':'')+'>Offer concessions</option></select></label>'+
 '<p class="note">Paying court: '+esc(b.name||label(defs,b.id))+' (treasury '+b.gold+') · benefiting court: '+esc(label(defs,a.id))+'</p>'+
 '<div class="row"><label>One-time indemnity '+num('ax-peace-gold',t.gold,0,Math.min(120,b.gold))+' gold</label><label>Tribute '+num('ax-peace-tribute',t.tribute,0,10)+' gold/season for '+num('ax-peace-duration',t.duration,4,20)+' seasons</label></div>'+
 '<label>Cede controlled map territory <select id="ax-peace-territory">'+optionsHTML(territorial,t.territory,esc)+'</select></label>'+
 '<label>Release a vassal <select id="ax-peace-release">'+optionsHTML(releases,t.release,esc)+'</select></label>'+
 '<div class="row">'+check('ax-peace-annex',t.annex,'Annex the losing crown',war.goal!=='conquest'||q.recipient!==war.attacker)+check('ax-peace-vassal',t.vassal,'Impose vassalage',!!a.overlord||b.overlord===a.id)+check('ax-peace-indep',t.independence,'Recognise independence',a.overlord!==b.id)+'</div>'+
 '<label>Adult political hostage <select id="ax-peace-hostage">'+opt(hostageCandidates(b,api),t.hostage)+'</select> for '+num('ax-peace-hostage-duration',t.hostageDuration,4,16)+' seasons</label>'+
 '<p><b>Dynastic marriage</b> · choose actual eligible adults only.</p><div class="row"><label>'+esc(label(defs,b.id))+' <select id="ax-peace-marriage-payer">'+opt(marriageCandidates(b,defs[b.id],api),t.marriagePayer)+'</select></label><label>'+esc(label(defs,a.id))+' <select id="ax-peace-marriage-recipient">'+opt(marriageCandidates(a,defs[a.id],api),t.marriageRecipient)+'</select></label></div>'+
 '<label>Truce '+num('ax-peace-truce',t.truce,8,24)+' seasons</label>'+
 '<p id="ax-peace-preview" class="note">'+esc(preview(q))+'</p>'+(pending?'<p class="note"><b>Standard settlement:</b> '+esc(describeTerms(defaultTerms(w,war,pending.winner,defs,api),defs))+'.</p>':'')+'<div class="row"><button class="small" id="ax-peace-submit"'+(!enabled||!q.ok?' disabled':'')+'>Sign proposed terms</button>'+(pending?'<button class="small secondary" id="ax-peace-standard"'+(!enabled?' disabled':'')+'>Accept standard settlement</button>':'')+'</div></section>';
}
function preview(q){return 'Terms value '+q.value+' · leverage '+q.budget+(q.terms.direction==='offer'?' · opponent seeks at least '+q.minimum:'')+'. '+(q.ok?'Terms are acceptable.':q.why);}
function readDraft(el){const get=id=>el.querySelector('#'+id),val=id=>get(id)?.value,checked=id=>!!get(id)?.checked;return normalize({direction:val('ax-peace-direction'),gold:val('ax-peace-gold'),tribute:val('ax-peace-tribute'),duration:val('ax-peace-duration'),territory:val('ax-peace-territory'),release:val('ax-peace-release'),annex:checked('ax-peace-annex'),vassal:checked('ax-peace-vassal'),independence:checked('ax-peace-indep'),hostage:val('ax-peace-hostage'),hostageDuration:val('ax-peace-hostage-duration'),marriagePayer:val('ax-peace-marriage-payer'),marriageRecipient:val('ax-peace-marriage-recipient'),truce:val('ax-peace-truce')});}
function ledger(w,id,defs,esc){ensure(w);const treaties=(w.wars||[]).filter(x=>x.treaty&&participant(x,id)).slice(-6).reverse(),tributes=w.peaceTributes.filter(x=>[x.payer,x.recipient].includes(id)&&x.status==='active'),hostages=w.peaceHostages.filter(x=>[x.from,x.heldBy].includes(id)&&x.status==='active');
 if(!treaties.length&&!tributes.length&&!hostages.length)return '';
 return '<section class="card"><h2>Peace treaties &amp; obligations</h2>'+tributes.map(t=>'<p><b>Tribute:</b> '+esc(label(defs,t.payer))+' → '+esc(label(defs,t.recipient))+' · '+t.amount+' gold/season until '+t.until+' · paid '+t.paid+', arrears '+t.missed+'</p>').join('')+hostages.map(h=>'<p><b>Custody:</b> '+esc(h.name)+' · '+esc(label(defs,h.from))+' → '+esc(label(defs,h.heldBy))+' until '+h.until+'</p>').join('')+treaties.map(x=>'<p class="note">'+esc(x.detail)+' · Signed season '+x.ended+'</p>').join('')+'</section>';
}
return {owner:other,ensure,normalize,quote,value,leverage,defaultTerms,automatic,submit,open,standard,tick,pendingExpired,truceUntil,mirrorPlayer,panel,preview,readDraft,ledger,hostageCandidates,marriageCandidates,describeTerms};
});
