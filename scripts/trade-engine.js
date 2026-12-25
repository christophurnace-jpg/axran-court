/* Banners of Axran: finite-lot inter-realm commerce. Actual exports are extracted
   from the source Gazetteer; all prices, classes, quantities, route corridors and
   unnamed merchants are simulation abstractions, not newly asserted lore. */
(function(root,factory){
 const cat=typeof module==='object'&&module.exports?require('./trade-catalog.js'):root.AXRAN_TRADE_CATALOG;
 const T=factory(cat||{});if(typeof module==='object'&&module.exports)module.exports=T;else root.AxranTrade=T;
})(globalThis,function(CAT){
'use strict';
const Road=globalThis.AxranRoadLaw||(typeof module==='object'&&module.exports?require('./road-law.js'):null);
const clamp=(v,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(Number(v)||0)));
const GOODS={
 food:{name:'Food and grain',price:6,need:4},sea:{name:'Fish and seafood',price:7,need:3},
 livestock:{name:'Livestock and riding animals',price:9,need:2},creature:{name:'Exotic creature materials',price:10,need:2},
 wood:{name:'Wood and fuel',price:7,need:3},stone:{name:'Stone and minerals',price:7,need:3},metal:{name:'Metal and ore',price:9,need:3},
 arms:{name:'Arms and armour',price:10,need:2},cloth:{name:'Cloth, hide and leather',price:8,need:3},craft:{name:'Crafts and manufactures',price:8,need:3},
 luxury:{name:'Luxury and artistic goods',price:10,need:2},drink:{name:'Wine, beer and spirits',price:8,need:2},medicine:{name:'Medicine and alchemy',price:10,need:2},
 magic:{name:'Magical articles',price:12,need:2},knowledge:{name:'Books, records and information',price:8,need:2},technology:{name:'Machines and equipment',price:10,need:2},
 ships:{name:'Ships and naval supplies',price:10,need:2},commerce:{name:'Re-exported and commercial goods',price:9,need:2},raw:{name:'Other raw materials',price:7,need:3}
};
const CATEGORIES=Object.keys(GOODS);
const REGIONAL_PRODUCTION={"maradan-the-crown-mountains":{"metal":2,"luxury":1},"tarwell-the-wheat-kingdom":{"food":2},"ladurwa-the-crown-of-goats":{"livestock":2,"metal":1},"new-aluzare-the-elemental-revolution":{"technology":2,"arms":1},"fulminia-the-lightning-peak":{"magic":1,"craft":1},"eversummer":{"food":2,"livestock":1},"dorothea-of-holy-yeast":{"drink":2,"food":1},"zarde-the-long-goodbye":{"medicine":2},"kraukr-the-herbalist-healers":{"medicine":2},"jekash-the-unicorn-university":{"magic":2},"kingdom-of-irith-the-hosts-of-history":{"knowledge":1,"magic":1},"kren-the-gnawed-mountains":{"stone":1,"metal":1},"zwergerkin-free-holds":{"magic":2},"darazoi-the-wytchwood":{"wood":2},"myrfevung-the-coldiron-bog":{"arms":1,"craft":1},"yudros-the-painted-wonder":{"craft":1,"magic":1},"jotnor-the-cloud-castle":{"craft":1,"food":1},"nimiv-the-wickermans-bounty":{"food":1},"ewica-the-gourmet-battlefield":{"food":1},"hygriva-the-sky-sanctuary":{"livestock":2},"nadavka-the-city-of-curses":{"magic":1},"barroburg-the-clay-kiln":{"stone":1},"havurex-the-holy-handle":{"drink":1},"merphit-keepers-of-the-blade":{"ships":2},"ribenia-the-clanhold-of-the-midnight-sea":{"ships":2},"baktis-the-arctic-explorers":{"ships":1,"knowledge":1},"dianor-city-of-songs":{"luxury":1},"maxral-the-derby-state":{"livestock":2},"subperro-the-doglands":{"livestock":2},"tuvia-the-unified-chivalric-order-of-the-pegasus":{"livestock":2},"siluren-the-river-passage-of-many-faces":{"knowledge":2},"ronem-the-ensouled-refuge":{"magic":1}};
const POLICY={low:{title:'Open market',tax:.075},balanced:{title:'Ordinary dues',tax:.13},high:{title:'Protected market',tax:.22}};
const idx=(a,b)=>[a,b].sort().join('|');
const prof=(a,k)=>Object.values(a?.profile||{}).some(v=>Array.isArray(v)&&v.includes(k));
const label=(defs,id,api)=>api?.name?.(defs[id])||defs[id]?.name||id;
const rec=(api,w,t,id,kind,target,text,important=false)=>api?.record?.(w,t,id,kind,target,text,important);
const own=(w,id,api)=>api?.ownerId?.(w,id)||w.actors[id]?.controller||id;
const hostile=(w,a,b)=>{const e=w.ties?.[idx(a,b)];return !!e?.rival&&(e.rel??50)<43||!!e?.conflict|| (e?.rel??50)<30};
const war=(w,id,api)=>!!(api?.warFor?.(w,id)||(w.wars||[]).find(x=>x.status==='active'&&(x.attacker===id||x.defender===id)));
const mercantile=a=>prof(a,'mercantile')||prof(a,'corporate')||CAT[a.id]?.house;
const hasMarket=a=>a?.active&&a.ruler;
function get(w){return w.trade||(w.trade={version:1,turn:null,markets:{},routes:[],serial:0,history:[],totals:{lots:0,privateSpent:0,treasurySpent:0,exportIncome:0,tariffs:0,merchantFees:0,transport:0,privateFunding:0,interrupted:0}})}
function houseDefault(id){const source=CAT[id]?.house;return {name:source?.name||'Local merchant factors',source:source?.source||'Simulated local merchants; no named merchant house is asserted.',trust:55,influence:20,level:0,policy:'balanced',lastPolicy:-99,lastPatron:-99}}
function market(a,t){
 const size=Math.max(.55,Math.min(2.25,a.sizeFactor||1));
 return {id:a.id,stock:{},products:{},produced:{},used:{},received:{},incoming:{},soldByKind:{},cash:Math.round(24+size*8),cashCap:Math.round(42+size*12),sold:0,spot:0,dues:false,house:houseDefault(a.id),last:t,history:[],season:{lotsOut:0,lotsIn:0,net:0,tariffs:0,imports:0},previous:null};
}
function groupProducts(w,defs,api){
 const by={};
 for(const [id,c] of Object.entries(CAT)){
  if(!defs[id])continue;
  const owner=own(w,id,api);
  if(!hasMarket(w.actors[owner]))continue;
  // An ungoverned unoccupied territory cannot produce a new market; annexed
  // source exports remain attached to their geography and are produced for the controller.
  if(!w.actors[id]?.active&&owner===id)continue;
  const out=by[owner]||(by[owner]={});
  for(const [k,products] of Object.entries(c.goods||{}))if(GOODS[k]){
   const list=out[k]||(out[k]=[]);
   for(const p of products)list.push({...p,region:id});
  }
 }
 return by;
}
function supply(a,k,source){
 const size=a.sizeFactor||1,market=a.holdings?.market||0,farm=a.holdings?.farm||0;
 const regions=new Set(source.map(p=>p.region));
 const bonus=Math.min(2,[...regions].reduce((n,id)=>n+(REGIONAL_PRODUCTION[id]?.[k]||0),0));
 return clamp(1+size*.6+Math.min(2,regions.size-1)+Math.floor(market/3)+((k==='food'||k==='livestock')?Math.floor(farm/3):0)+bonus,1,bonus?6:5);
}
function upkeepDiscount(a){return Math.min(2,Math.floor(a.tradeSupply||0));}
function consumeUpkeep(a){a.tradeSupply=Math.max(0,(a.tradeSupply||0)-upkeepDiscount(a));}
function holdingDiscount(a,k){return ['farm','market','fort','academy'].includes(k)?Math.min(4,Math.floor(a.tradeMaterials||0)):0}
function consumeHolding(a,k){a.tradeMaterials=Math.max(0,(a.tradeMaterials||0)-holdingDiscount(a,k));}
function init(w,defs,providers,api,turn=w.turn){
 const t=get(w);if(t.turn===turn)return t;
 const first=t.turn==null,changed=t.turn!==turn;
 // No backwards replenishment after save/load or a premature render.
 if(!first&&turn<t.turn)return t;
 const by=groupProducts(w,defs,api);t.index=t.index||{};
 if(changed&&!first){
  for(const k of CATEGORIES){
   let output=0,sales=0;for(const m of Object.values(t.markets)){output+=m.produced?.[k]||0;sales+=m.soldByKind?.[k]||0;}
   const old=t.index[k]||0;t.index[k]=clamp(old+(output&&sales/output>.83?1:output&&sales/output<.4?-1:0),-2,2);
  }
 }
 for(const a of Object.values(w.actors))if(hasMarket(a)){
  const fresh=!t.markets[a.id],m=t.markets[a.id]||(t.markets[a.id]=market(a,turn));
  if(!m.house)m.house=houseDefault(a.id);
  if(changed||fresh){
   m.previous=m.season;m.season={lotsOut:0,lotsIn:0,net:0,tariffs:0,imports:0};
   if(!fresh){
    const volume=(m.previous?.lotsOut||0)+(m.previous?.lotsIn||0);
    m.house.influence=clamp(m.house.influence+(volume>=4?1:volume===0?-1:0));
    if(m.house.policy==='high')m.house.trust=clamp(m.house.trust-2);
    else if(m.house.policy==='low')m.house.trust=clamp(m.house.trust+1);
    if(m.house.influence>=45&&m.house.trust<40)a.unrest=clamp(a.unrest+1);
   }
   m.used={};m.received={};m.soldByKind={};m.sold=0;m.spot=0;m.dues=false;
   const size=Math.max(.55,Math.min(2.25,a.sizeFactor||1));
   m.cashCap=Math.round(42+size*12+(a.holdings?.market||0)*3+m.house.level*4);
   if(!fresh){const domestic=Math.max(6,Math.round(11+size*3.5+(a.holdings?.market||0)+(mercantile(a)?2:0)-(m.house.influence>=45&&m.house.trust<40?3:0)));const add=Math.min(Math.max(0,m.cashCap-m.cash),domestic);m.cash+=add;t.totals.privateFunding+=add;}
   m.products=by[a.id]||{};m.produced={};
   for(const k of Object.keys(m.stock))if(!m.products[k]?.length)delete m.stock[k];
   for(const [k,p] of Object.entries(m.products)){
    const n=supply(a,k,p);m.produced[k]=n;
    m.stock[k]=Math.min(n*2+1,(m.stock[k]||0)+n+(fresh?1:0));
   }
   m.last=turn;
  }
 }
 t.turn=turn;return t;
}
// Geography directly from map label coordinates. The road proximity in the source
// catalog is the nearest drawn road vertex, not a claim of exact historical links.
const distances=new WeakMap();
function distance(providers,a,b){
 const map=providers?.map;if(!map||!map[a]?.length||!map[b]?.length)return Infinity;
 let cache=distances.get(map);if(!cache){cache=new Map();distances.set(map,cache)}
 const key=idx(a,b);if(!cache.has(key))cache.set(key,Math.round(Math.min(...map[a].flatMap(p=>map[b].map(q=>Math.hypot(p.x-q.x,p.y-q.y))))));return cache.get(key);
}
function transport(w,seller,buyer,providers){
 const d=distance(providers,seller,buyer),road=CAT[seller]?.roadDistance<=175&&CAT[buyer]?.roadDistance<=175;
 const s=w.actors[seller],b=w.actors[buyer],a=Math.max(0,(s?.unrest||0)+(b?.unrest||0)-65);
 const law=Road?.passage(w,seller,buyer,road)||{cost:0,risk:0,blocked:false};
 const guardedBy=[seller,buyer].find(id=>id==='suvine'||road&&!law.blocked&&!law.closure&&!law.march&&['rahad-rohad','sehlen-fortress-of-the-dragon'].includes(id)&&(w.actors[id]?.roadLaw?.condition??60)>=45);const maintained=!!guardedBy;
 const cost=Math.max(2,Math.min(13,Math.round(2+d/720+(road?-1:1)+a/70-(maintained?1:0)+law.cost)));
 const risk=Math.max(.015,Math.min(.24,.035+d/26000+(road?-.02:0)+a/900-(maintained?.025:0)+law.risk));
 return {distance:d,road,cost,risk,maintained,guardedBy,blocked:law.blocked,band:d<=750?'Local':d<=2000?'Regional':d<=4200?'Long-haul':'Far expedition'};
}
function demand(a,m,k,w,api){
 let n=GOODS[k].need;
 if(m.products[k]?.length)n=Math.max(1,n-2);
 if((a.sizeFactor||1)>1.45)n++;
 if(k==='arms'&&(prof(a,'militant')||war(w,a.id,api)))n++;
 if((k==='magic'||k==='knowledge')&&prof(a,'arcane'))n++;
 if(k==='food'&&a.unrest>=35)n++;
 if(k==='commerce'&&mercantile(a))n++;
 if(m.house.policy==='high')n--;
 if(m.house.policy==='low')n++;
 return Math.max(1,Math.min(6,n));
}
function unitPrice(a,m,k,w,api){
 const n=demand(a,m,k,w,api),remain=Math.max(0,n-(m.used[k]||0)),local=!!m.products[k]?.length;
 const premium=local?-2:1;
 // Shortages and first buyers are more valuable than a saturated market.
 return clamp(GOODS[k].price+(w.trade?.index?.[k]||0)+premium+(remain>=n?1:remain<=1?-2:0)+(k==='arms'&&war(w,a.id,api)?2:0)+(k==='food'&&a.unrest>=35?2:0),4,17);
}
function specialDues(buyer,kind,products){
 // Source-specific fiscal customs: Adaral charges for passage at the river
 // mouths; Glemes legally tithes colors. These small amounts are gameplay tuning.
 if(buyer==='adaral-the-toothy-coast')return {amount:1,note:'Adaral passage toll'};
 if(buyer==='glemes-the-conglomerate-of-glemish-merchant-kings'&&(kind==='cloth'||products.some(p=>/pigment|dyes?|paints?|colour|color|linens?|silks?|fabric/i.test(p.label))))return {amount:2,note:'Glemish colour tithes'};
 return {amount:0,note:''};
}
function limits(a,m){return 5+Math.min(4,Math.floor((a.holdings?.market||0)/2)+m.house.level)}
function channel(w,seller,buyer,k,defs,providers,api,turn,requested=3,mode='sale'){
 const t=init(w,defs,providers,api,turn),a=w.actors[seller],b=w.actors[buyer],s=t.markets[seller],m=t.markets[buyer],g=GOODS[k],q={ok:false,seller,buyer,kind:k,mode,qty:0,price:0,net:0,why:''};
 if(seller===buyer||!hasMarket(a)||!hasMarket(b)||!s||!m||!g){q.why='Choose an independent trading partner.';return q}
 if(!Number.isFinite(distance(providers,seller,buyer))){q.why='No mapped corridor connects these courts.';return q}
 if(!s.products[k]?.length){q.why='This realm has no recorded export in that class.';return q}
 if(!s.stock[k]){q.why='The warehouse is empty until new production arrives.';return q}
 if(war(w,seller,api)||war(w,buyer,api)){q.why='Open commerce is suspended while either court is at war.';return q}
 if(hostile(w,seller,buyer)){q.why='Hostile relations have closed the commercial corridor.';return q}
 const e=w.ties?.[idx(seller,buyer)];
 if((prof(a,'isolationist')||prof(b,'isolationist'))&&!e?.ally&&(e?.rel??50)<50){q.why='An isolationist court does not admit these merchants.';return q}
 const product=s.products[k].filter(p=>!p.restricted||e?.ally||(e?.rel??50)>=65);
 if(!product.length){q.why='This controlled export requires good relations or an alliance.';return q}
 const road=transport(w,seller,buyer,providers),need=demand(b,m,k,w,api),price=unitPrice(b,m,k,w,api)+(seller==='saskyar-freeholds-the-monster-hunters'&&k==='creature'?1:seller==='principality-of-celoran-pursuers-of-perfection'&&k==='medicine'?1:0),remaining=Math.max(0,need-(m.used[k]||0));
 Object.assign(q,road,{price,need,remaining,products:product});if(road.blocked){q.why='Imperial roads at one endpoint are deliberately barred.';return q;}
 if(!remaining){q.why='The destination has satisfied its demand for this season.';return q}
 const maxLots=limits(a,s)-s.sold;
 if(maxLots<=0){q.why='Merchants have reached this season’s freight capacity.';return q}
 let qty=Math.min(3,Math.max(1,Math.floor(requested)||1),maxLots,s.stock[k],remaining);
 if(mode==='sale'||mode==='route')qty=Math.min(qty,Math.floor(m.cash/price));
 if(mode==='import')qty=Math.min(qty,Math.floor((b.gold-road.cost)/price));
 if(qty<=0){q.why=mode==='import'?'The treasury cannot afford this cargo.':'The destination’s private buying purse is exhausted.';return q}
 if(mode!=='import'&&a.gold<road.cost){q.why='The exporting treasury cannot fund carriage.';return q}
 if(mode==='sale'&&s.spot>=3){q.why='Three spot-sale convoys have already departed this season.';return q}
 const gross=qty*price,special=specialDues(buyer,k,product),tariff=mode==='import'?0:Math.max(1,Math.round(gross*(POLICY[m.house.policy]?.tax||.13)))+special.amount;
 // Taking a sponsor commission into the local private buying purse is distinct
 // from treasury revenue; the price is not created when a trade is clicked.
 const fee=Math.max(1,Math.round(gross*(s.house.trust>=75?.055:.075)));
 const net=mode==='import'?gross-fee:gross-tariff-fee-road.cost;
 Object.assign(q,{qty,gross,tariff,fee,net,totalCost:gross+road.cost,specialNote:mode==='import'?'':special.note});
 if(mode!=='import'&&net<=0){q.why='Freight, tariffs and commissions would consume the proceeds.';return q}
 q.ok=true;return q;
}
function quoteSale(w,seller,buyer,k,defs,providers,api,turn,qty=3){return channel(w,seller,buyer,k,defs,providers,api,turn,qty,'sale')}
function quoteImport(w,buyer,seller,k,defs,providers,api,turn,qty=2){return channel(w,seller,buyer,k,defs,providers,api,turn,qty,'import')}
function append(m,t,entry){m.history.push(entry);if(m.history.length>15)m.history.shift();t.history.push(entry);if(t.history.length>150)t.history.shift();}
function relationship(w,seller,buyer,defs,api,turn,text){
 const e=api?.relation?.(w,seller,buyer,defs);if(!e)return;
 e.knowledge=true;e.rel=clamp((e.rel??50)+1);if(api?.remember)api.remember(w,turn,e,'trade',text);
}
function execute(w,q,defs,providers,api,turn,r){
 if(!q.ok)return q;
 const t=get(w),a=w.actors[q.seller],b=w.actors[q.buyer],s=t.markets[q.seller],m=t.markets[q.buyer],imported=q.mode==='import';
 // Always re-check before touching resources; stale UI quotes cannot mint goods.
 const p=channel(w,q.seller,q.buyer,q.kind,defs,providers,api,turn,q.qty,q.mode);
 if(!p.ok)return p;
 const disruption=typeof r==='function'&&r()<p.risk;
 const sent=p.qty,arrived=sent-(disruption?1:0),gross=arrived*p.price;
 const tariff=imported||!arrived?0:Math.max(1,Math.round(gross*(POLICY[m.house.policy]?.tax||.13)))+specialDues(p.buyer,p.kind,p.products).amount;
 const fee=arrived?Math.max(1,Math.round(gross*(s.house.trust>=75?.055:.075))):0;
 const net=imported?gross-fee:gross-tariff-fee-p.cost;
 s.stock[p.kind]-=sent;s.sold+=sent;s.soldByKind=s.soldByKind||{};s.soldByKind[p.kind]=(s.soldByKind[p.kind]||0)+arrived;if(p.mode==='sale')s.spot++;
 // No phantom cargo: lost lots are removed at origin; only surviving lots enter
 // the destination and are paid for. Fees/transport are explicit private/sink flows.
 if(imported){b.gold=Math.max(0,b.gold-gross-p.cost);a.gold+=gross-fee;t.totals.treasurySpent+=gross+p.cost;m.season.imports+=gross+p.cost;}
 else{m.cash-=gross;a.gold=Math.max(0,a.gold+net);b.gold+=tariff;t.totals.privateSpent+=gross;m.season.tariffs+=tariff;}
 const commission=Math.min(fee,Math.max(0,s.cashCap-s.cash));s.cash+=commission;
 m.used[p.kind]=(m.used[p.kind]||0)+arrived;m.received[p.kind]=(m.received[p.kind]||0)+arrived;
 s.house.trust=clamp(s.house.trust+(disruption?-2:1));s.season.lotsOut+=arrived;m.season.lotsIn+=arrived;s.season.net+=net;
 t.totals.lots+=arrived;t.totals.exportIncome+=net;t.totals.tariffs+=tariff;t.totals.merchantFees+=fee;t.totals.transport+=p.cost;if(disruption)t.totals.interrupted++;
 const products=p.products.map(x=>x.label).slice(0,3).join(', '),detail=label(defs,p.seller,api)+' shipped '+arrived+'/'+sent+' lot(s) of '+GOODS[p.kind].name.toLowerCase()+' ('+products+') to '+label(defs,p.buyer,api)+'. '+(imported?'Import paid '+(gross+p.cost)+' gold.':'Export net '+net+' gold; destination dues '+tariff+'.')+(disruption?' One lot was lost to a disrupted convoy.':'');
 const row={turn,kind:p.kind,mode:p.mode,seller:p.seller,buyer:p.buyer,sent,arrived,gross,net,tariff,fee,transport:p.cost,disruption,detail};
 append(s,t,row);m.history.push(row);if(m.history.length>15)m.history.shift();
 if(arrived)relationship(w,p.seller,p.buyer,defs,api,turn,detail);
 rec(api,w,turn,p.seller,'trade shipment',p.buyer,detail,disruption||p.seller===w.home||p.buyer===w.home);
 return {ok:true,detail,...row,cost:p.cost};
}
function sell(w,id,buyer,k,defs,providers,api,turn,r,qty=3){return execute(w,quoteSale(w,id,buyer,k,defs,providers,api,turn,qty),defs,providers,api,turn,r)}
function purchase(w,id,seller,k,defs,providers,api,turn,r,qty=2){return execute(w,quoteImport(w,id,seller,k,defs,providers,api,turn,qty),defs,providers,api,turn,r)}
function duesQuote(w,id,defs,providers,api,turn){
 const t=init(w,defs,providers,api,turn),a=w.actors[id],m=t.markets[id];
 if(!a?.active||!m)return {ok:false,why:'No active market.'};
 if(m.dues)return {ok:false,why:'Local market dues have already been collected this season.'};
 const amount=Math.min(m.cash,5+Math.min(3,a.holdings?.market||0)+(m.house.policy==='high'?1:0));
 return amount>0?{ok:true,amount}:{ok:false,why:'The private market has no cash.'};
}
function collectDues(w,id,defs,providers,api,turn){
 const q=duesQuote(w,id,defs,providers,api,turn);if(!q.ok)return q;
 const t=get(w),a=w.actors[id],m=t.markets[id];m.cash-=q.amount;a.gold+=q.amount;m.dues=true;m.season.net+=q.amount;t.totals.privateSpent+=q.amount;t.totals.exportIncome+=q.amount;
 if(m.house.policy==='high')m.house.trust=clamp(m.house.trust-2);
 const detail=label(defs,id,api)+' collected '+q.amount+' gold of local market dues from actual private buying funds.';
 rec(api,w,turn,id,'market dues',null,detail,id===w.home);return {ok:true,detail,net:q.amount};
}
function charterCapacity(a,m){return 1+(a.holdings?.market>=3?1:0)+(m.house.level>=1?1:0)}
function routesFrom(t,id){return t.routes.filter(r=>r.seller===id)}
function charterQuote(w,seller,buyer,k,defs,providers,api,turn){
 const q=channel(w,seller,buyer,k,defs,providers,api,turn,1,'route'),t=get(w),a=w.actors[seller],s=t.markets[seller];
 q.charterCost=q.distance===undefined?0:Math.max(6,Math.round(6+q.distance/1200));
 if(!q.ok)return q;
 if(routesFrom(t,seller).length>=charterCapacity(a,s)){q.ok=false;q.why='All merchant route charters are occupied.';}
 else if(t.routes.some(x=>x.seller===seller&&x.buyer===buyer&&x.kind===k)){q.ok=false;q.why='This corridor already has a charter.';}
 else if(a.gold<q.charterCost){q.ok=false;q.why='The treasury cannot fund the charter.';}
 else if(q.net<2){q.ok=false;q.why='A chartered one-lot convoy would yield less than 2 gold.';}
 return q;
}
function charter(w,id,buyer,k,defs,providers,api,turn){
 const q=charterQuote(w,id,buyer,k,defs,providers,api,turn);if(!q.ok)return q;
 const t=get(w),a=w.actors[id],s=t.markets[id];a.gold-=q.charterCost;
 t.routes.push({id:'route-'+(++t.serial),seller:id,buyer,kind:k,created:turn,next:turn+1,status:'active',delivered:0,net:0,missed:0,lastDetail:'Waiting for the first seasonal convoy.'});
 s.house.influence=clamp(s.house.influence+2);
 const detail=label(defs,id,api)+' chartered '+s.house.name+' to ship '+GOODS[k].name.toLowerCase()+' to '+label(defs,buyer,api)+' each season. Charter cost '+q.charterCost+' gold.';
 rec(api,w,turn,id,'trade charter',buyer,detail,true);return {ok:true,detail};
}
function revoke(w,id,rid,defs,api,turn){
 const t=get(w),i=t.routes.findIndex(x=>x.id===rid&&x.seller===id);if(i<0)return {ok:false,why:'No such outgoing charter.'};
 const r=t.routes.splice(i,1)[0],detail=label(defs,id,api)+' revoked its trade charter to '+label(defs,r.buyer,api)+'.';rec(api,w,turn,id,'trade charter revoked',r.buyer,detail,true);return {ok:true,detail};
}
function setPolicy(w,id,mode,defs,providers,api,turn){
 const t=init(w,defs,providers,api,turn),m=t.markets[id];if(!m||!POLICY[mode])return {ok:false,why:'Unknown commercial policy.'};
 if(m.house.policy===mode||turn-m.house.lastPolicy<4)return {ok:false,why:'Commercial policy may only be revised once every four seasons.'};
 m.house.policy=mode;m.house.lastPolicy=turn;m.house.trust=clamp(m.house.trust+(mode==='low'?4:mode==='high'?-5:0));const detail=label(defs,id,api)+' proclaimed '+POLICY[mode].title.toLowerCase()+'.';
 rec(api,w,turn,id,'market policy',null,detail,true);return {ok:true,detail};
}
function patronize(w,id,defs,providers,api,turn){
 const t=init(w,defs,providers,api,turn),m=t.markets[id],a=w.actors[id],cost=8+4*(m?.house.level||0);
 if(!m||!a?.active||m.house.level>=2||turn-m.house.lastPatron<4||a.gold<cost)return {ok:false,why:'A merchant charter requires adequate funds, time and an unfilled patronage level.'};
 a.gold-=cost;m.cash=Math.min(m.cashCap,m.cash+cost);m.house.level++;m.house.trust=clamp(m.house.trust+10);m.house.influence=clamp(m.house.influence+8);m.house.lastPatron=turn;
 const detail=label(defs,id,api)+' invested '+cost+' gold in '+m.house.name+'. Freight capacity increased; merchant influence grew.';
 rec(api,w,turn,id,'merchant patronage',null,detail,true);return {ok:true,detail};
}
const areaCache=new WeakMap();
function areaCandidates(w,id,defs,providers){
 const turn=w.trade?.turn??w.turn;let cset=areaCache.get(w);if(!cset||cset.turn!==turn){cset={turn,by:new Map()};areaCache.set(w,cset)}
 if(cset.by.has(id))return cset.by.get(id);
 const a=w.actors[id],c=defs[id]||{},map=providers.map||{};
 const nearest=(a.nearby||[]).filter(t=>hasMarket(w.actors[t])&&map[t]?.length);
 const source=(c.friendly||[]).filter(t=>hasMarket(w.actors[t])&&map[t]?.length);
 // Actual nearby realms are preferred. Wider contacts are still possible for
 // player-chartered routes; no fictional borders are added.
 const others=Object.keys(w.actors).filter(t=>t!==id&&hasMarket(w.actors[t])&&map[t]?.length&&mercantile(w.actors[t])&&distance(providers,id,t)<2200).sort((p,q)=>distance(providers,id,p)-distance(providers,id,q)).slice(0,4);
 const result=[...new Set([...nearest,...source,...others])];cset.by.set(id,result);return result;
}
function bestSale(w,id,defs,providers,api,turn,forCharter=false){
 const t=init(w,defs,providers,api,turn),m=t.markets[id];if(!m)return null;
 let best=null;
 for(const b of areaCandidates(w,id,defs,providers))for(const k of Object.keys(m.products)){
  const q=forCharter?charterQuote(w,id,b,k,defs,providers,api,turn):quoteSale(w,id,b,k,defs,providers,api,turn,3);
  if(q.ok&&(!best||q.net>best.net||q.net===best.net&&q.risk<best.risk))best=q;
 }
 return best;
}
function aiTrade(w,id,defs,providers,api,turn,r,home){

 const t=init(w,defs,providers,api,turn),a=w.actors[id],m=t.markets[id];
 if(!a||!m)return {ok:false,why:'No current market.'};
 if(m.house.policy!=='low'&&m.house.influence>=45&&m.house.trust<40&&turn-m.house.lastPolicy>=4&&r()<.38){
  const res=setPolicy(w,id,'low',defs,providers,api,turn);if(res.ok)return {...res,kind:'market policy'};
 }
 if(mercantile(a)&&m.house.level<1&&a.gold>90&&turn-m.house.lastPatron>=4&&r()<.025){
  const res=patronize(w,id,defs,providers,api,turn);if(res.ok)return {...res,kind:'merchant patronage'};
 }
 // A prosperous court can direct its own treasury to emergency provisions or
 // construction supplies, rather than every NPC only seeking exports.
 if(a.gold>45&&a.unrest>=35&&r()<.19){
  const qs=areaCandidates(w,id,defs,providers).filter(z=>z!==home).flatMap(seller=>['food','sea'].map(k=>quoteImport(w,id,seller,k,defs,providers,api,turn,2))).filter(q=>q.ok&&a.gold-q.totalCost>=15).sort((a,b)=>a.totalCost-b.totalCost);
  if(qs.length){const res=execute(w,qs[0],defs,providers,api,turn,r);if(res.ok)return {...res,kind:'public imports',target:res.seller};}
 }
 if(a.gold>60&&routesFrom(t,id).length===0&&r()<(mercantile(a)?.11:.045)){
  const c=bestSale(w,id,defs,providers,api,turn,true);if(c?.ok&&c.buyer!==home){const res=charter(w,id,c.buyer,c.kind,defs,providers,api,turn);if(res.ok)return {...res,kind:'trade charter',target:c.buyer};}
 }
 const q=bestSale(w,id,defs,providers,api,turn);
 if(q?.ok&&q.net>=4){const res=execute(w,q,defs,providers,api,turn,r);return {...res,kind:'trade shipment',target:q.buyer};}
 // Poor or unrecorded-export courts still collect modest local dues, not invented goods.
 const d=collectDues(w,id,defs,providers,api,turn);return {...d,kind:'market dues',target:null};
}
function tickRoutes(w,defs,providers,api,turn,r){
 const t=init(w,defs,providers,api,turn);if(t.routesTick===turn)return [];
 t.routesTick=turn;const routes=t.routes.slice().sort((a,b)=>a.id.localeCompare(b.id)),result=[];
 const offset=routes.length?turn%routes.length:0;
 for(const x of [...routes.slice(offset),...routes.slice(0,offset)]){
  if(!hasMarket(w.actors[x.seller])||!hasMarket(w.actors[x.buyer])){x.status='closed';x.lastDetail='The court lost sovereignty.';x.next=-1;continue;}
  if(x.next>turn)continue;
  const q=channel(w,x.seller,x.buyer,x.kind,defs,providers,api,turn,1,'route');
  if(!q.ok){x.status='suspended';x.missed++;x.lastDetail=q.why;x.next=turn+1;if(x.missed===1&&x.seller===w.home)rec(api,w,turn,x.seller,'trade disruption',x.buyer,q.why,true);continue;}
  const res=execute(w,q,defs,providers,api,turn,r);
  x.status=res.ok?(res.disruption?'disrupted':'active'):'suspended';x.lastDetail=res.detail||res.why;x.next=turn+1;
  x.delivered+=res.arrived||0;x.net+=res.net||0;x.missed=res.arrived?0:x.missed+1;result.push(res);
 }
 t.routes=t.routes.filter(x=>x.status!=='closed');
 return result;
}
function settleImports(w,defs,api,turn){
 const t=get(w);if(t.importTick===turn)return;t.importTick=turn;
 for(const [id,m] of Object.entries(t.markets)){
  const a=w.actors[id];if(!hasMarket(a))continue;
  const v=m.received||{},food=(v.food||0)+(v.sea||0),materials=(v.wood||0)+(v.stone||0)+(v.metal||0)+(v.technology||0),army=(v.arms||0)+(v.livestock||0)+(v.ships||0),lux=(v.cloth||0)+(v.luxury||0)+(v.drink||0)+(v.craft||0)+(v.knowledge||0)+(v.magic||0);
  if(food)a.unrest=clamp(a.unrest-Math.min(2,Math.ceil(food/2)));
  if(materials)a.tradeMaterials=clamp((a.tradeMaterials||0)+materials,0,6);
  if(army)a.tradeSupply=clamp((a.tradeSupply||0)+army,0,4);
  if(lux>=2)a.prestige++;
  m.incoming={...v};m.received={};
  if(m.house.influence>=50&&m.house.trust<30)a.unrest=clamp(a.unrest+1);
 }
}
function tick(w,defs,providers,api,turn,r){const rows=tickRoutes(w,defs,providers,api,turn,r);settleImports(w,defs,api,turn);return rows}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function panel(w,id,defs,providers,api,turn,canAct,selection={}){
 const t=init(w,defs,providers,api,turn),a=w.actors[id],m=t.markets[id];if(!a?.active||!m)return '';
 const e=esc,mode=selection.mode==='import'?'import':'export',ownGoods=Object.keys(m.products),classes=mode==='export'?ownGoods:CATEGORIES.filter(k=>Object.values(t.markets).some(n=>n.id!==id&&hasMarket(w.actors[n.id])&&(n.stock[k]||0)>0));
 const good=classes.includes(selection.good)?selection.good:classes[0]||'';
 const candidates=Object.keys(t.markets).filter(z=>z!==id&&hasMarket(w.actors[z])&&Number.isFinite(distance(providers,id,z))&&(mode==='export'||t.markets[z].products[good]?.length)).sort((x,y)=>distance(providers,id,x)-distance(providers,id,y));
 const partner=candidates.includes(selection.partner)?selection.partner:candidates[0]||'',qty=clamp(selection.qty||3,1,3);
 const q=mode==='export'?quoteSale(w,id,partner,good,defs,providers,api,turn,qty):quoteImport(w,id,partner,good,defs,providers,api,turn,qty);
 const ch=mode==='export'?charterQuote(w,id,partner,good,defs,providers,api,turn):{ok:false};
 const dues=duesQuote(w,id,defs,providers,api,turn),pcost=8+4*m.house.level;
 const exports=ownGoods.length?ownGoods.map(k=>'<div class="row"><span><b>'+e(GOODS[k].name)+'</b><br><small>'+e(m.products[k].map(x=>x.label+(x.region!==id?' ('+label(defs,x.region,api)+')':'')).join('; '))+'</small></span><span>'+m.stock[k]+' lot(s) · +'+m.produced[k]+'/season · market '+((t.index[k]||0)>0?'+':'')+(t.index[k]||0)+'</span></div>').join(''):'<p class="note">No material export is recorded. Use Collect local dues when the market can pay, or choose Buy goods from abroad to obtain supplies. Mercenary contracts are handled separately.</p>';
 const routeRows=t.routes.filter(x=>x.seller===id||x.buyer===id).map(x=>'<div class="row"><span><b>'+e(GOODS[x.kind].name)+'</b> · '+e(label(defs,x.seller,api))+' → '+e(label(defs,x.buyer,api))+'<br><small>'+e(x.status+' · '+x.delivered+' lots delivered · '+x.net+' gold export net. '+x.lastDetail)+'</small></span>'+(x.seller===id?'<button class="small secondary" data-ax-trade-revoke="'+e(x.id)+'"'+(!canAct?' disabled':'')+'>Revoke</button>':'')+'</div>').join('');
 const shipment=q.ok?'<p class="note">Offered goods: '+e(q.products.map(x=>x.label).slice(0,6).join('; '))+'</p><p>Proposed route: '+e(q.band)+' · '+(q.road?'both ends near an imperial road':'limited road access')+' · '+Math.round(q.risk*100)+'% convoy disruption risk.'+(q.maintained?' Local maintained roads and guards improve this quote.':'')+(q.specialNote?' '+e(q.specialNote)+'.':'')+'<br>'+q.qty+' × '+q.price+' gold · carriage '+q.cost+' · '+(mode==='export'?'destination dues '+q.tariff+', merchant fee '+q.fee+' · <b>net '+q.net+' gold</b>':'<b>treasury cost '+q.totalCost+' gold</b>')+'</p>':'<p class="note">'+e(q.why)+'</p>';
 const history=m.history.slice(-5).reverse().map(x=>'<p class="note">Season '+x.turn+' · '+e(x.detail)+'</p>').join('');
 return '<section class="card" id="ax-commerce-panel"><h2>Markets, goods and trade routes</h2><p class="note">Warehouses produce finite goods; buyers have limited demand and private purses distinct from your treasury. Choose direction, goods, partner and quantity, then review net revenue or treasury cost before dispatching a convoy. A shipment costs one action.</p><div class="grid3"><div class="mini"><b>'+m.cash+'</b><span>Local merchants’ buying purse</span></div><div class="mini"><b>'+m.season.lotsOut+' / '+m.season.lotsIn+'</b><span>Seasonal lots out/in</span></div><div class="mini"><b>'+m.season.net+'</b><span>Export/dues net this season</span></div></div><h3>Warehouses</h3>'+exports+
 '<h3>Commission a convoy</h3><label>Direction <select id="ax-trade-mode"><option value="export"'+(mode==='export'?' selected':'')+'>Export to a foreign market</option><option value="import"'+(mode==='import'?' selected':'')+'>Buy goods from abroad</option></select></label><label>Goods <select id="ax-trade-good">'+classes.map(k=>'<option value="'+k+'"'+(k===good?' selected':'')+'>'+e(GOODS[k].name+(mode==='export'&&m.products[k]?.length?' · '+m.products[k].map(x=>x.label).slice(0,3).join('; '):''))+'</option>').join('')+'</select></label><label>Partner <select id="ax-trade-partner">'+candidates.map(k=>'<option value="'+e(k)+'"'+(k===partner?' selected':'')+'>'+e(label(defs,k,api))+'</option>').join('')+'</select></label><label>Lots <select id="ax-trade-qty">'+[1,2,3].map(k=>'<option value="'+k+'"'+(k===qty?' selected':'')+'>'+k+'</option>').join('')+'</select></label>'+shipment+'<div class="actions"><button data-ax-trade-act="shipment"'+(!canAct||!q.ok?' disabled':'')+'>'+ (mode==='export'?'Dispatch export':'Buy cargo')+'</button>'+(mode==='export'?'<button data-ax-trade-act="charter"'+(!canAct||!ch.ok?' disabled':'')+'>Charter recurring route'+(ch.charterCost?' ('+ch.charterCost+' gold)':'')+'</button>':'')+'<button data-ax-trade-act="dues"'+(!canAct||!dues.ok?' disabled':'')+'>Collect local dues'+(dues.ok?' ('+dues.amount+' gold)':'')+'</button></div>'+(!ch.ok&&mode==='export'?'<p class="note">'+e(ch.why||'Choose a trade corridor to charter.')+'</p>':'')+
 '<h3>Merchant institution</h3><p><b>'+e(m.house.name)+'</b> · trust '+m.house.trust+' · influence '+m.house.influence+' · charter patronage '+m.house.level+'/2</p><p class="note">'+e(m.house.source==='Simulated local merchants; no named merchant house is asserted.'?'Local factors conduct the trade; no named chartered house is recorded.':m.house.source)+' More powerful merchant factors bring larger consignments but may agitate if neglected or mistreated.</p><div class="actions">'+Object.entries(POLICY).map(([k,v])=>'<button data-ax-trade-policy="'+k+'"'+(!canAct||m.house.policy===k||turn-m.house.lastPolicy<4?' disabled':'')+'>'+e(v.title)+' · '+Math.round(v.tax*100)+'% dues</button>').join('')+'<button data-ax-trade-act="patron"'+(!canAct||a.gold<pcost||m.house.level>=2||turn-m.house.lastPatron<4?' disabled':'')+'>Patronize merchants · '+pcost+' gold</button></div><p>Supply reserve '+(a.tradeSupply||0)+' · construction materials '+(a.tradeMaterials||0)+'. Imported food eases unrest; materials and military supplies reduce costs; luxury and knowledge can increase prestige.</p><h3>Chartered corridors</h3><p class="note">'+routesFrom(t,id).length+'/'+charterCapacity(a,m)+' outgoing charters. A charter attempts to carry one lot each season while there is demand, stock, funding and peace. It may pause during disruption. Choose Charter recurring route to establish one; choose Revoke to cancel it.</p>'+(routeRows||'<p>No standing charter yet.</p>')+(history?'<h3>Recent shipments</h3>'+history:'')+'</section>';
}
function mapSvg(w,id,providers){
 const t=w.trade,map=providers?.map;if(!t||!map)return '';
 const rows=t.routes.filter(x=>(x.seller===id||x.buyer===id)&&map[x.seller]?.[0]&&map[x.buyer]?.[0]);
 if(!rows.length)return '';
 const lines=rows.map(r=>{const a=map[r.seller][0],b=map[r.buyer][0],stroke=r.status==='active'?'#ffe6a4':r.status==='disrupted'?'#d98b52':'#b8a8a2';return '<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+stroke+'" stroke-width="26" stroke-dasharray="65 25" opacity=".9"/><circle cx="'+b.x+'" cy="'+b.y+'" r="36" fill="'+stroke+'"/>'}).join('');
 return '<svg viewBox="0 0 10000 6470" aria-label="Approximate chartered trade corridors" style="position:absolute;inset:0;pointer-events:none;z-index:9">'+lines+'</svg>';
}
return {CAT,GOODS,POLICY,get,init,distance,transport,quoteSale,quoteImport,sell,purchase,duesQuote,collectDues,charterQuote,charter,revoke,setPolicy,patronize,bestSale,aiTrade,tickRoutes,settleImports,tick,panel,mapSvg,holdingDiscount,consumeHolding,upkeepDiscount,consumeUpkeep};
});
