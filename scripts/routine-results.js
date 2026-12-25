/* Ordinary seasonal actions: turn actual changes into short records.
   The flavour is presentation only; no new RNG, costs, promises or effects. */
(function(root,f){const R=f(root);if(typeof module==='object'&&module.exports)module.exports=R;else{root.AxranRoutineResults=R;R.install();}})(globalThis,function(root){
'use strict';
const labels={holdCouncil:'Hold court',drill:'Train forces',sellHorses:'Collect trade revenue',maintainRoads:'Repair roads',patrolRoads:'Patrol roads',hostRoadKnights:'Host Knights of the Road',inviteNothings:'Hire the Nothings',settleTollDispute:'Settle toll dispute',patronOrder:'Patronage',recruitCourtier:'Invite a courtier',appointPosition:'Appoint to office',dismissPosition:'Dismiss from office',envoy:'Send envoy',proposeAlliance:'Propose alliance',breakAlliance:'End alliance',offerBetrothal:'Offer betrothal',holdWedding:'Hold wedding',cancelBetrothal:'Cancel betrothal',knightChild:'Knight a family member',holdingsChild:'Grant an estate',standForCouncil:'Nominate candidate',startScheme:'Begin inquiry',disputeAction:'Address dispute',buildHolding:'Develop holding',trainSpecial:'Train specialist forces',assignCommander:'Appoint commander',tradeDirect:'Trade',tradePolicy:'Commercial policy',roadLaw:'Road policy',equipment:'Personal equipment',mount:'Mounts',recover:'Recuperate',other:'Court affairs'};
const globalActions=Object.keys(labels).filter(k=>!['buildHolding','trainSpecial','assignCommander','tradeDirect','tradePolicy','roadLaw','equipment','mount','recover','other'].includes(k));
const roads=new Set(['maintainRoads','patrolRoads','hostRoadKnights','inviteNothings','settleTollDispute','roadLaw']);
const num=x=>Number.isFinite(x)?x:0,delta=(b,a,k)=>Number.isFinite(a[k])&&Number.isFinite(b[k])?a[k]-b[k]:0,fmt=n=>(n>0?'+':'')+n;
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function vary(b,k,arr){return arr[hash([b.home,b.turn,b.actions,b.logCount,k].join('|'))%arr.length];}
function trim(s){return String(s||'').trim().replace(/[.!?]+$/,'');}
function listChanges(b,a){const d=[];for(const [key,title] of Object.entries({gold:'Gold',prestige:'Prestige',actions:'Actions remaining',forces:'Forces',court:'Court favour',stress:'Stress',health:'Health',roadCondition:'Road condition',roadSafety:'Road safety',patrol:'Patrols',tolls:'Toll disputes'})){const v=delta(b,a,key);if(v)d.push(title+' '+fmt(v));}return d;}
function describe(k,b,a,c={},original=''){
 const realm=c.realm||b.homeName||'the realm',place=c.capital?' in '+c.capital:' at court',member=c.council||[],first=member.length?vary(b,k,member):null,
  fav=Object.entries(a.orders||{}).map(([key,v])=>({key,n:v-(b.orders?.[key]??v),from:b.orders?.[key],to:v})).filter(x=>x.n).sort((x,y)=>y.n-x.n),
  better=fav.filter(x=>x.n>0),lead=better[0],spend=delta(b,a,'gold'),force=delta(b,a,'forces'),stress=delta(b,a,'stress'),health=delta(b,a,'health'),
  canonicalLead=lead&&(b.home==='kulvarian-bastion'||String(c.canonical||'').includes(lead.key))?lead:null,road='Road condition '+b.roadCondition+' → '+a.roadCondition+'; safety '+b.roadSafety+' → '+a.roadSafety+'.',relation=(c.relationTarget&&a.rlist[c.relationTarget]!=null&&b.rlist[c.relationTarget]!=null)?a.rlist[c.relationTarget]-b.rlist[c.relationTarget]:0;
 if(k==='holdCouncil'){
  const opening=vary(b,k,[realm+' held court'+place+'.', 'The court of '+realm+' convened'+(c.capital?' in '+c.capital:'')+'.', 'The representatives assembled'+place+' for the business of '+realm+'.']);
  const attendee=first?' Among the councillors: '+first.name+(first.role?', '+first.role.toLowerCase():'')+(member.length>1?' and '+(member.length-1)+' other '+(member.length===2?'member':'members'):'')+'.':'';
  // Favour belongs to actual representatives/orders, not fabricated individual votes.
  const outcome=better.length?' '+better.length+' '+(better.length===1?'representative gained':'representatives gained')+' favour'+(canonicalLead?'; '+canonicalLead.key+' now stands at '+canonicalLead.to+' (+'+canonicalLead.n+')':'')+'.':' No representative gained further favour.';
  return opening+attendee+outcome+(stress?' '+(c.ruler||'The ruler')+' recorded '+fmt(stress)+' stress.':'');
 }
 if(k==='drill'){
  const who=c.commander?'The muster is under the command of '+c.commander+'. ':'The muster was reviewed. ';
  const tradition=c.armyTitle&&c.armyTitle!=='Local forces'?' Military tradition: '+c.armyTitle+'.':'';
  const opening=vary(b,k,['The muster roll of '+realm+' is updated. ','The training ground of '+realm+' marked another session. ','The forces of '+realm+' assembled for drill. ']);
  return opening+who+(force>0?force+' additional forces joined the readiness rolls ('+b.forces+' → '+a.forces+').':'Force numbers remained at '+a.forces+'.')+tradition+(spend<0?' Training supplies cost '+(-spend)+' gold.':'');
 }
 if(k==='sellHorses'||k==='tradeDirect'){
  const trade=c.shipment,house=c.merchant||'the local merchants',safety=Number.isFinite(a.roadSafety)?' Road safety at home: '+a.roadSafety+'.':'';
  if(trade){
   const opened=vary(b,k,['The convoy accounts were entered by '+house+'.','The cargo ledger of '+realm+' was settled.','The merchants of '+realm+' accounted for the delivered cargo.']);
   return trim(trade.detail||original)+'. '+opened+safety;
  }
  if(c.dues&&spend>0)return vary(b,k,[house+' brought the local market accounts before the treasury.', 'The market toll and dues rolls of '+realm+' were settled.', 'The treasury received the merchants’ seasonal dues.'])+' '+spend+' gold was paid from local buying funds.'+safety;
  return trim(original)+'.'+(original?safety.trim()?' '+safety.trim():'':'');
 }
 if(roads.has(k)){
  const warden=c.warden,supervision=warden?warden+' serves as Road Warden. ':'';
  let s='';
  if(k==='maintainRoads')s=vary(b,k,[realm+' paid for the repair of its roads and bridges.', 'Workers tended the roads of '+realm+'.', 'The roadworks were entered in the accounts of '+realm+'.'])+' '+supervision+road+(spend<0?' Cost: '+(-spend)+' gold.':'');
  if(k==='patrolRoads')s=vary(b,k,['The patrol rolls of '+realm+' were reviewed.', 'Patrols were mustered along the roads of '+realm+'.', 'The roads of '+realm+' received attention from the watch.'])+' '+supervision+(delta(b,a,'patrol')>0?'The active patrol reserve increased to '+a.patrol+'.':'The patrol reserve remains at '+a.patrol+'.')+(canonicalLead?' '+canonicalLead.key+' gained '+canonicalLead.n+' favour.':'')+' '+road;
  if(k==='hostRoadKnights')s='The Knights of the Road were received and supplied in '+realm+'. Their charge is the protection of free passage under Sabran’s law. '+road+(relation?' Relations with '+(c.targetName||'Rahad/Rohad')+' improved by '+relation+'.':'');
  if(k==='inviteNothings')s='The travelling roadbuilders of the Forgotten Principality, the Nothings, were hired in '+realm+'. '+supervision+road+(relation?' Relations with their Principality improved by '+relation+'.':'');
  if(k==='settleTollDispute')s='The court addressed a complaint about tolls under Sabran’s law of free passage. '+b.tolls+' → '+a.tolls+' unresolved toll disputes. '+road;
  if(k==='roadLaw')s=trim(original)+'.'+(delta(b,a,'roadCondition')||delta(b,a,'roadSafety')?' '+road:'');
  return s||original;
 }
 if(k==='recover')return trim(original)+(health||stress?'. '+(health?'Health '+fmt(health)+'. ':'')+(stress?'Stress '+fmt(stress)+'.':''):'.');
 if(k==='trainSpecial'||k==='assignCommander')return trim(original)+'.'+(c.armyTitle&&c.armyTitle!=='Local forces'?' The realm’s military tradition: '+c.armyTitle+'.':'');
 if(k==='recruitCourtier'&&c.newCourtier)return trim(original)+'. '+c.newCourtier.name+' joins the recorded household.';
 if(k==='appointPosition'&&c.positionHolder)return trim(original)+'. '+c.positionHolder+' is entered among the officers of '+realm+'.';
 // Preserve actual result text, and prioritise it over later XP notifications.
 // No illustrative anecdote is promoted to a factual outcome.
 return original||null;
}
let latest=null,depth=0,clicked=null,installed=false;
function install(){
 if(installed||typeof root.finishAction!=='function'||typeof root.render!=='function'||typeof root.S==='undefined'&&typeof S==='undefined')return;
 installed=true;
 const running=()=>typeof S!=='undefined'&&S?.ruler&&!S.company;
 const home=()=>S.home||KUL;
 const actor=()=>S.world?.actors?.[home()];
 const safe=()=>{try{return typeof roadSafety==='function'?roadSafety():0}catch{return 0}};
 function snap(){if(!running())return null;const a=actor(),p=S.ruler,rd=S.roads||{},orders=Object.fromEntries((S.orders||[]).map(o=>[o.name,o.favour])),values=Object.values(orders);
  return {state:S,home:home(),turn:S.turn,logRef:S.log?.[0],logCount:S.log?.length||0,actions:S.actionsLeft,gold:S.gold,prestige:S.prestige,forces:S.knights,court:values.length?Math.round(values.reduce((n,v)=>n+v,0)/values.length):0,orders,stress:p.character?.stress,health:p.character?.health,roadCondition:num(rd.condition),roadSafety:safe(),patrol:num(rd.patrol),tolls:num(rd.tollDispute),rlist:Object.fromEntries(Object.entries(S.realms||{}).map(([id,x])=>[id,x.rel])),shipment:S.world?.trade?.history?.at(-1),dues:S.world?.trade?.markets?.[home()]?.dues,positions:Object.fromEntries(Object.entries(S.positions||{}).map(([k,p])=>[k,p?.name])),courtiers:(S.courtiers||[]).map(p=>p.name),holder:a?.army?.commander};
 }
 function context(b,a,k,args){
  const id=home(),w=S.world,realm=BY_ID[id],act=actor(),C=root.AxranWorld,market=w?.trade?.markets?.[id],entry=a.shipment;
  let profile=null;try{profile=C?.armyProfile?.(realm)}catch{}
  const commander=[act?.ruler,...(act?.council||[])].find(p=>p?.id===act?.army?.commander&&p?.alive!==false);
  const capital=String(realm?.capital||'').trim(),c={realm:realm?.name||id,canonical:(realm?.notes||'')+' '+(realm?.history||''),capital:/^(unknown|unrecorded|none|n\/a|\?)$/i.test(capital)?'':capital,ruler:S.ruler.name,council:(act?.council||[]).filter(p=>p?.name&&p.alive!==false).map(p=>({name:p.name,role:p.role||'Councillor'})),commander:commander?.name||S.ruler.name,armyTitle:profile?.title,merchant:market?.house?.name,shipment:entry!==b.shipment&&entry?.turn===S.turn&&[entry.seller,entry.buyer].includes(id)?entry:null,dues:!!a.dues&&!b.dues,warden:S.positions?.roads?.name};
  if(k==='hostRoadKnights')c.relationTarget=Object.keys(BY_ID).find(x=>x==='rahad-rohad');
  if(k==='inviteNothings')c.relationTarget=Object.keys(BY_ID).find(x=>x.startsWith('not-county'));
  if(c.relationTarget)c.targetName=BY_ID[c.relationTarget]?.name;
  if(k==='recruitCourtier'){const p=(S.courtiers||[]).find(x=>!b.courtiers.includes(x.name));if(p)c.newCourtier={name:p.name};}
  if(k==='appointPosition')c.positionHolder=S.positions?.[args[0]]?.name;
  return c;
 }
 const patterns={holdCouncil:/held council|hold court|representatives|council/i,drill:/drilled|training|more knights|forces/i,sellHorses:/shipped|market dues|sold|export/i,maintainRoads:/road.*repair|repair.*road/i,patrolRoads:/patrolled|patrol/i,hostRoadKnights:/knights of the road|road knights/i,inviteNothings:/nothings|roadbuilders/i,settleTollDispute:/toll.*settled|complaint.*toll/i};
 function complete(k,b,args=[]){
  if(!b||!running()||S!==b.state||S.turn!==b.turn)return;
  const a=snap();if(a.actions>=b.actions)return;
  const current=S.log||[],end=b.logRef?current.indexOf(b.logRef):current.length,newEntries=current.slice(0,end>=0?end:Math.min(current.length,4));
  if(!newEntries.length)return;
  const pat=patterns[k],isRank=x=>/developed .* skill|advanced .* skill|learned|reached .* skill/i.test(x?.m||'');
  const original=(pat&&newEntries.find(x=>pat.test(x.m||'')&&!isRank(x)))||[...newEntries].reverse().find(x=>!isRank(x));
  if(!original)return;
  const detail=describe(k,b,a,context(b,a,k,args),original.m);if(!detail)return;
  // Keep the original chronicle entry, replacing only its displayed wording.
  original.m=detail;const index=current.indexOf(original);
  if(index>0){current.splice(index,1);current.unshift(original);}
  latest={state:S,turn:S.turn,kind:k,title:labels[k]||k,detail,changes:listChanges(b,a)};
  // The original action already consumed its one action and saved. This saves
  // the enriched log only, and makes it visible before outer result capture.
  save();render();
 }
 for(const k of globalActions){const fn=root[k];if(typeof fn!=='function')continue;root[k]=function(){const b=depth?null:snap();depth++;let result;try{result=fn.apply(this,arguments);}finally{depth--;}if(b)complete(k,b,[...arguments]);return result;};}
 function buttonKind(btn){if(!btn)return null;const d=btn.dataset||{},act=d.act;if(act&&globalActions.includes(act))return act;if(d.axHolding)return 'buildHolding';if(d.axTrain)return 'trainSpecial';if(d.axCommand!=null)return 'assignCommander';if(d.axTradeAct)return 'tradeDirect';if(d.axTradePolicy)return 'tradePolicy';if(d.roadLaw)return 'roadLaw';if(d.eq||d.eqRename)return 'equipment';if(d.pmReserve||d.pmAssign||d.pmRelease||d.pmReturn||d.pmRetire||btn.id==='pm-reserve'||btn.id==='ax-mount-confirm')return 'mount';if(d.axCharacterAction==='recover')return 'recover';if(d.axActivity||d.axWarAct||d.choice||d.axStalemate||d.socialParticipation||act&&['endSeason','feast','tournament','abdicate','newGame','importSave','exportSave'].includes(act))return null;if(act||Object.keys(d).some(k=>k.startsWith('ax')&&!/Section|PersonFocus|RealmLocate/.test(k)))return 'other';return null;}
 document.addEventListener('click',e=>{if(!running())return;const b=e.target?.closest('button'),k=buttonKind(b);if(!k||b.disabled)return;const token={k,b:snap()};clicked=token;setTimeout(()=>{if(clicked===token)clicked=null;},0);},true);
 const finish=root.finishAction;root.finishAction=function(){const token=depth?null:clicked;const result=finish.apply(this,arguments);if(token){clicked=null;complete(token.k,token.b);}return result;};
}
return {describe,listChanges,install,last:()=>latest};
});
