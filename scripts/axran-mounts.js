(function(root,factory){const x=factory();if(typeof module==='object'&&module.exports)module.exports=x;else root.AxranMounts=x;})(globalThis,function(){
'use strict';
const TYPES={
 horse:['Horses','cavalry',2,3],hardy:['Hardy horses','cavalry',3,4],celestial:['Celestial-influenced horses','cavalry',5,5],riding:['Great elk (megaloceros)','cavalry',3,4],blackguard:['Fleshwarped warhorses','beast',5,5],griffin:['Griffins','aerial',7,6],pegasus:['Pegasi','aerial',7,6],hippogriff:['Hippogriffs','aerial',6,5],dog:['Riding dogs','cavalry',3,3],wolf:['Giant riding dogs','beast',4,4],ceratops:['Sunscale ceratopsians','beast',6,6],thunder:['Terrenarren Thunderstriders','beast',5,6],centipede:['Jergma giant centipedes','beast',4,4],termite:['Saacon giant termites','beast',4,4],locust:['Candice giant locusts','beast',4,4],remoraz:['Remoraz','beast',6,6],local:['Riding ponies','cavalry',3,4],special:['Riding rhinoceroses','beast',5,5],winged:['Dire bats','aerial',6,5],
 bulette:["Tamed bulettes","beast",10,8],
 bull:["Riding bulls","beast",4,4],
 triceratops:["Triceratops","beast",8,7],
 ankylosaurus:["Ankylosaurs","beast",9,8],
 pachycephalosaurus:["Pachycephalosaurs","beast",6,5],
 pteranodon:["Pteranodons","aerial",8,6],
 iguanodon:["Iguanodons","beast",7,6],
 giantwasp:["Giant wasps","aerial",8,4],
 stagbeetle:["Giant stag beetles","beast",6,4],
 giantmantis:["Giant mantises","beast",7,5],
 direboar:["Dire boars (daeodons)","beast",6,5],
 bison:["Riding bison","beast",5,4],
 mastodon:["Mastodons","beast",10,9],
 axebeak:["Axe beaks","cavalry",5,4],
 direwolf:["Dire wolves","beast",6,5],
 coldhorse:["Cold-resistant horses","cavalry",7,6],
 giantdragonfly:["Giant dragonflies","aerial",7,4],
 warhorse:["Darazoine heavy warhorses","cavalry",4,5],courser:["Maxrallian tournament coursers","cavalry",5,4]};
const MOUNT_SPECIES_EXPANSION={"bulette":10,"bull":6,"triceratops":3,"ankylosaurus":2,"pachycephalosaurus":2,"pteranodon":2,"iguanodon":2,"giantwasp":2,"stagbeetle":3,"giantmantis":2,"direboar":3,"bison":3,"mastodon":2,"axebeak":3,"direwolf":3,"coldhorse":6,"giantdragonfly":2,"warhorse":12,"courser":6};
const SOURCE=[
 [/^bulren-clanholds/,["bulette"],"Bulren’s hills sustain many tamed bulettes and the clans compete to raise impressive specimens."],
 [/^snowmore/,["coldhorse"],"Snowmore’s cold riders range through winter on supernatural steeds. Cold-resistant horses stand among the stablemaster’s stock."],
 [/^avarna$/,["ankylosaurus","iguanodon","pteranodon","mastodon","axebeak"],"Avarna exports exotic animals from its primordial wilderness. Handlers keep small stocks of powerful beasts and flying reptiles."],
 [/^deywek-tewteh/,['ceratops','thunder','triceratops','ankylosaurus','pachycephalosaurus','iguanodon'],'Sunscale ceratopsian war mounts; Terrenarren breed Thunderstriders (large hadrosaurs). Though best known as great riding beasts, Thunderstriders may also be trained for war. The stock includes triceratops alongside small herds of ankylosaurs, pachycephalosaurs and iguanodons. Veilroot’s tiny microraptors and scansoriopterygids are scouts, not mounts.'],
 [/^suganda/,['centipede','termite','locust','giantwasp','stagbeetle','giantmantis','giantdragonfly'],'Jergma centipedes, Saacon termites and Candice locusts are clan war mounts. Other insect handlers tend smaller stocks of giant wasps, beetles, mantises and dragonflies.'],
 [/^hygriva/,['hippogriff'],'Sky Fang hosts the largest hippogriff roost in Axran.'],
 [/^tuvia/,['pegasus'],'The Unified Chivalric Order has the largest population of pegasi in Axran.'],
 [/^kotantyr/,['blackguard','griffin','pegasus'],'Kotantyr’s stables hold griffins, created pegasi and fleshwarped warhorses.'],
 [/^subperro/,['dog','wolf','direwolf'],'Halfling-sized riding dogs are bred alongside giant riding dogs and dire wolves.'],
 [/^maxral/,['horse','courser','riding','bull','direboar','bison','axebeak'],'Grand Stables and Derby; robust horses and tournament coursers, as well as other riding animals. The Derby features bull riding, while handlers tend great elk, dire boars, bison and axe beaks in smaller numbers.'],
 [/^southwall/,['hardy'],'Hardy horses are exported from the borderlands.'],
 [/^ingeralia/,['celestial'],'Horses with evident celestial influence are documented.'],
 [/^darazoi/,['warhorse'],'The Kohlschwarz Riders use enormous heavy warhorses; Darazoi has formidable cavalry and exports mounts.'],
 [/^kulvarian-bastion|^krajlask/,['horse'],'Horses are a documented export.'],
 [/^kurvia/,['remoraz','bison','mastodon'],'Remoraz are known in these lands; their suitability as mounts is still uncertain. Riding bison and mastodons are kept in small numbers among the great herd animals.']];
const CATS=['cavalry','beast','aerial'];
function profile(c){let p=SOURCE.find(x=>x[0].test(c?.id||''));return p?{species:p[1],source:p[2],documented:true}:{species:[],source:'No distinct breeding tradition is recorded; the stablemaster keeps a tally of the existing stock.',documented:false};}
function ensure(a,c,units=a?.army?.units||{}){if(!a?.active)return null;if(a.mounts){if(!a.mounts.courserMigration){if(/^maxral/.test(a.id)){const stock=a.mounts.stock||(a.mounts.stock={});if(stock.courser==null)stock.courser=6;}a.mounts.courserMigration=true;}if(/^hygriva/.test(a.id)&&!a.mounts.hippogriffMigration){const stock=a.mounts.stock||(a.mounts.stock={});if(stock.winged){stock.hippogriff=(stock.hippogriff||0)+stock.winged;delete stock.winged;}if(stock.hippogriff==null)stock.hippogriff=8;a.mounts.hippogriffMigration=true;}if(!a.mounts.speciesExpansionMigration){const stock=a.mounts.stock||(a.mounts.stock={});for(const k of profile(c||a).species)if(MOUNT_SPECIES_EXPANSION[k]!=null&&stock[k]==null)stock[k]=MOUNT_SPECIES_EXPANSION[k];a.mounts.speciesExpansionMigration=true;}return a.mounts;}const p=profile(c||a),stocks={};for(const k of p.species)stocks[k]=MOUNT_SPECIES_EXPANSION[k]??12;for(const cat of CATS){const n=units[cat]||0;if(!n)continue;const kind=p.species.find(k=>TYPES[k][1]===cat)||({cavalry:'horse',beast:'special',aerial:'winged'}[cat]);stocks[kind]=(stocks[kind]||0)+n;}return a.mounts={stock:stocks,broods:[],history:[],lastTick:0,lastAction:-1,hippogriffMigration:/^hygriva/.test(a.id),speciesExpansionMigration:true,courserMigration:true};}
function qty(a,k){return a?.mounts?.stock?.[k]||0}
function total(a,cat){return Object.entries(a?.mounts?.stock||{}).filter(([k])=>TYPES[k]?.[1]===cat).reduce((n,[k,v])=>n+v,0)}
function free(a,k){const cat=TYPES[k][1],other=total(a,cat)-qty(a,k),used=a.army?.units?.[cat]||0;return Math.min(qty(a,k),Math.max(0,other+qty(a,k)-used));}
function factor(a,c,units,cat){if(!CATS.includes(cat))return 1;ensure(a,c,units);const n=units[cat]||0;if(!n)return 1;return .65+.35*Math.min(1,total(a,cat)/n);}
function canTrain(a,c,units,k,n){if(!CATS.includes(k))return true;ensure(a,c,units);return total(a,k)>=(units[k]||0)+n;}
function loss(a,c,units,n){ensure(a,c,units);for(const cat of CATS){const used=units[cat]||0;let deaths=Math.min(total(a,cat),Math.floor(n*used/Math.max(1,a.knights||1)));for(const k of Object.keys(a.mounts?.stock||{}).filter(k=>TYPES[k][1]===cat)){const d=Math.min(qty(a,k),deaths);a.mounts.stock[k]-=d;deaths-=d;}}}
function eligible(w,id,target,api,defs){return id!==target&&w.actors[id]?.active&&w.actors[target]?.active&&!(w.wars||[]).some(q=>q.status==='active'&&[q.attacker,q.defender].includes(id)&&[q.attacker,q.defender].includes(target));}
function quote(w,id,mode,k,target,n,defs,api,turn=w.turn){let a=w.actors[id],b=w.actors[target],t=TYPES[k];n=Number(n);if(!a?.active||!t||!Number.isInteger(n)||n<1||n>8)return {ok:false,why:'Choose one to eight mounts.'};const s=ensure(a,defs[id]);if(mode==='breed'){const cap=profile(defs[id]).species.includes(k)?48:24;if(qty(a,k)<2||s.broods.length>=4||qty(a,k)+s.broods.filter(x=>x.kind===k).reduce((z,x)=>z+x.qty,0)+n>cap)return {ok:false,why:'Two breeding stock are needed; pens or current breeding capacity are full.'};const cost=n*Math.max(1,t[2]-1);return a.gold>=cost?{ok:true,cost,due:turn+t[3]}:{ok:false,why:'Insufficient gold for breeding.'};}
 if(!['buy','sell','gift'].includes(mode)||!eligible(w,id,target,api,defs))return {ok:false,why:'The other active court is unavailable or at war with you.'};
 ensure(b,defs[target]);const seller=mode==='buy'?b:a,buyer=mode==='buy'?a:b;
 if(free(seller,k)<n)return {ok:false,why:'Not enough spare stock; mounts assigned to forces cannot be transferred.'};
 if(qty(buyer,k)+n>64)return {ok:false,why:'Recipient stock capacity reached.'};
 const cost=n*t[2];if(mode!=='gift'&&buyer.gold<cost)return {ok:false,why:'Purchaser lacks the gold.'};
 return {ok:true,cost:mode==='gift'?0:cost};
}
function action(w,id,mode,k,target,n,defs,api,turn=w.turn){let q=quote(w,id,mode,k,target,n,defs,api,turn);if(!q.ok)return q;n=Number(n);const a=w.actors[id],b=w.actors[target],s=a.mounts;let detail,kind='mount '+mode;const title=TYPES[k][0],name=x=>defs[x]?.name||x;
 if(mode==='breed'){a.gold-=q.cost;s.broods.push({kind:k,qty:n,due:q.due,started:turn});detail=name(id)+' started a '+n+'-head breeding cohort of '+title+' (due in '+(q.due-turn)+' seasons).';}
 else {const seller=mode==='buy'?b:a,buyer=mode==='buy'?a:b;seller.mounts.stock[k]-=n;buyer.mounts.stock[k]=qty(buyer,k)+n;if(mode!=='gift'){buyer.gold-=q.cost;seller.gold+=q.cost;}
 detail=name(seller.id)+(mode==='gift'?' gifted ':' sold ')+n+' '+title+' to '+name(buyer.id)+(mode==='gift'?'.':' for '+q.cost+' gold.');
 if(mode==='gift'){const e=api.relation(w,id,target,defs);e.rel=Math.min(100,e.rel+Math.min(8,n+2));e.knowledge=true;api.remember?.(w,turn,e,kind,detail);a.prestige=(a.prestige||0)+1;}}
 s.lastAction=turn;s.history.push({turn,kind,detail});if(s.history.length>12)s.history.shift();api.record(w,turn,id,kind,target||null,detail,true);return {ok:true,detail,kind,target};
}
function tick(w,defs,api,turn){for(const a of Object.values(w.actors)){if(!a.active)continue;const s=ensure(a,defs[a.id]);if(s.lastTick>=turn)continue;s.lastTick=turn;for(const brood of s.broods.filter(x=>x.due<=turn)){s.stock[brood.kind]=qty(a,brood.kind)+brood.qty;const detail=(defs[a.id]?.name||a.id)+' welcomed '+brood.qty+' '+TYPES[brood.kind][0]+' from a breeding cohort.';api.record(w,turn,a.id,'mount cohort mature',null,detail,false);s.history.push({turn,kind:'cohort',detail});}s.broods=s.broods.filter(x=>x.due>turn);if(s.history.length>12)s.history.splice(0,s.history.length-12);}}
function score(w,a,c){const s=ensure(a,c);if(!s||s.lastAction===w.turn)return 0;const need=CATS.some(k=>(a.army?.units?.[k]||0)>total(a,k));return need?8:profile(c).documented&&a.gold>=12?3:0;}
function ai(w,a,defs,api,r,home,turn){if(!score(w,a,defs[a.id]))return {ok:false};const s=a.mounts,p=profile(defs[a.id]),neighbors=Object.values(w.actors).filter(b=>b.id!==home&&eligible(w,a.id,b.id,api,defs));const needs=CATS.filter(k=>(a.army?.units?.[k]||0)>total(a,k));
 for(const cat of needs){for(const b of neighbors){ensure(b,defs[b.id]);const k=Object.keys(b.mounts.stock).find(k=>TYPES[k]?.[1]===cat&&free(b,k)>=2);if(k&&quote(w,a.id,'buy',k,b.id,2,defs,api,turn).ok)return action(w,a.id,'buy',k,b.id,2,defs,api,turn);}}
 const kinds=Object.keys(s.stock).filter(k=>p.species.includes(k)||needs.includes(TYPES[k][1]));for(const k of kinds){if(free(a,k)>=8&&r()<.55){const buyers=neighbors.filter(b=>(b.army?.units?.[TYPES[k][1]]||0)>total(b,TYPES[k][1])&&quote(w,a.id,'sell',k,b.id,4,defs,api,turn).ok);if(buyers.length)return action(w,a.id,'sell',k,buyers[0].id,4,defs,api,turn);
 if(r()<.35){const b=neighbors.find(b=>w.ties?.[[a.id,b.id].sort().join('|')]?.ally&&quote(w,a.id,'gift',k,b.id,2,defs,api,turn).ok);if(b)return action(w,a.id,'gift',k,b.id,2,defs,api,turn);}}
 if(free(a,k)<12&&quote(w,a.id,'breed',k,null,4,defs,api,turn).ok)return action(w,a.id,'breed',k,null,4,defs,api,turn);}
 return {ok:false};}
function panel(w,id,defs,api,esc,canAct,sel={}){const a=w.actors[id],s=ensure(a,defs[id]);if(!s)return '';const hasPair=Object.keys(TYPES).some(k=>qty(a,k)>=2),mode=sel.mode||(hasPair?'breed':'buy'),courts=Object.values(w.actors).filter(b=>eligible(w,id,b.id,api,defs)),market=Object.keys(TYPES).filter(k=>courts.some(b=>(ensure(b,defs[b.id]),free(b,k)>0))),ks=Object.keys(TYPES).filter(k=>mode==='buy'?(market.length?market.includes(k):true):qty(a,k)>0),k=ks.includes(sel.kind)?sel.kind:ks[0],partners=courts.filter(b=>mode!=='buy'||(k&&free(b,k)>0)),target=partners.some(b=>b.id===sel.target)?sel.target:partners[0]?.id,n=sel.qty||2,q=k?(mode==='buy'&&!target?{ok:false,why:'No available seller has spare stock of this breed.'}:quote(w,id,mode,k,target,n,defs,api,w.turn)):{ok:false,why:'No stock available; purchase mounts first.'};const opts=(xs,value,fn)=>xs.map(x=>'<option value="'+esc(x)+'"'+(x===value?' selected':'')+'>'+esc(fn(x))+'</option>').join('');
 const card=(key,detail='')=>'<div class="ax-mount-card"><img src="assets/axran-art/mount-'+esc(key)+'.jpg" alt="'+esc(TYPES[key][0])+'" loading="lazy"><div><b>'+esc(TYPES[key][0])+'</b><small>'+esc(({cavalry:'Cavalry',beast:'War beasts',aerial:'Aerial companies'})[TYPES[key][1]])+' • '+TYPES[key][2]+' gold each • '+TYPES[key][3]+' seasons to breed</small>'+detail+'</div></div>';
 return '<section class="card"><h2>Stables & mount stock</h2><p class="note">'+esc(profile(defs[id]).documented?profile(defs[id]).source:'Your stablemaster keeps a tally of your mounts.')+' '+(!hasPair?'No breeding pair yet. Purchase at least two of a breed to start breeding. ':'')+'Available stock equips mounted units; mounts already assigned to companies cannot be transferred. Select breed, purchase, sale or gift, choose the stock and quantity, then Confirm for one action at the quoted cost or payment. Breeding takes the displayed number of seasons.</p>'+'<div class="ax-mount-stock">'+Object.entries(s.stock).filter(([k,n])=>n>0&&TYPES[k]).map(([k,n])=>card(k,'<small>'+n+' owned • '+free(a,k)+' spare for transfer</small>')).join('')+'</div>'+CATS.map(cat=>'<small>'+esc(({cavalry:'Cavalry',beast:'War beasts',aerial:'Aerial'})[cat])+': '+Math.min(total(a,cat),a.army?.units?.[cat]||0)+' / '+(a.army?.units?.[cat]||0)+' fielded companies equipped</small> ').join('')+s.broods.map(b=>'<p>'+esc(TYPES[b.kind][0])+' · '+b.qty+' due in '+Math.max(0,b.due-w.turn)+' seasons</p>').join('')+'<div class="row"><select id="ax-mount-mode">'+opts(['breed','buy','sell','gift'],mode,x=>({breed:'Breed a cohort',buy:'Purchase',sell:'Sell stock',gift:'Diplomatic gift'}[x]))+'</select><select id="ax-mount-kind">'+opts(ks,k,x=>TYPES[x][0])+'</select><input id="ax-mount-qty" type="number" min="1" max="8" value="'+n+'" style="width:4em"></div>'+(mode!=='breed'?'<select id="ax-mount-target">'+opts(partners.map(b=>b.id),target,x=>defs[x]?.name||x)+'</select>':'')+'<p class="note">'+esc(q.ok?(mode==='gift'?'Improves diplomatic relations.':q.cost+' gold'+(q.due?' · '+(q.due-w.turn)+' seasons':'')):q.why)+'</p><button id="ax-mount-confirm" '+(!canAct||!q.ok?'disabled':'')+'>Confirm · one action</button>'+(k&&!qty(a,k)?card(k):'')+'<details class="ax-mount-bestiary"><summary>Illustrated mount bestiary ('+Object.keys(TYPES).length+' breeds)</summary><div class="ax-mount-stock">'+Object.keys(TYPES).map(key=>card(key)).join('')+'</div></details></section>';}
return {TYPES,profile,ensure,qty,total,free,factor,canTrain,loss,quote,action,tick,score,ai,panel};
});
