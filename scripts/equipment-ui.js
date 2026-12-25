/* Personal equipment interface; independent from mounts and court relics. */
(function(){
'use strict';
const E=globalThis.AxranEquipment,W=globalThis.AxranWorld;
if(!E||!W)return;
const h=()=>S.home||KUL,world=()=>globalThis.axranWorldDebug?.ensure(),running=()=>typeof S!=='undefined'&&S?.ruler&&!S.company;
let chosen=null,recipient=null,type='blade';
const localPersons=w=>E.people(w.actors[h()]);
function renderPanel(w){
 const id=h(),a=w.actors[id],people=localPersons(w);if(!people.length)return '';
 if(!people.some(p=>p.id===chosen))chosen=a.ruler.id;
 const person=E.person(w,id,chosen),state=E.state(w),targets=Object.values(w.actors).filter(x=>x.id!==id&&E.sourceAvailable(w,id,x.id,BY_ID)).sort((x,y)=>BY_ID[x.id].name.localeCompare(BY_ID[y.id].name));
 if(!targets.some(x=>x.id===recipient))recipient=targets[0]?.id||null;
 const opts=(rows,selected)=>rows.map(([val,txt])=>'<option value="'+esc(val)+'"'+(val===selected?' selected':'')+'>'+esc(txt)+'</option>').join('');
 const btn=(kind,text,extra={})=>{const q=E.quote(w,id,kind,{person:chosen,...extra,targetRealm:extra.targetrealm,targetPerson:extra.targetperson},BY_ID,S.turn);return '<button class="small" data-eq="'+kind+'"'+Object.entries(extra).map(([k,v])=>' data-eq-'+k+'="'+esc(v)+'"').join('')+((!q.ok||!canAct())?' disabled':'')+' title="'+esc(q.why||'')+'">'+esc(text)+'</button>';};
 const slots=E.SLOTS.map(k=>{const i=person.personalEquipment?.[k];return '<div class="mini"><b>'+esc(k==='attire'?'Armour / attire':k==='wondrous'?'Wondrous item':'Weapon')+'</b><span>'+esc(i?.name||'Empty')+'</span>'+(i?'<small>'+esc(E.describe(state.items[i.id]))+'</small>':'')+'</div>';}).join('');
 const inv=E.inv(w,id).map(i=>{
  const p=E.person(w,id,i.person,true),owner=p?.name||'Household estate';
  return '<div class="row"><span><b>'+esc(i.name)+'</b> '+(i.equipped?' · equipped':'')+'<br><span class="note">'+esc(owner)+' · '+esc(E.TYPES[i.type].name)+' · '+esc(E.describe(i))+'<br>'+esc(E.TYPES[i.type].lore)+'</span></span><div class="btnrow">'+(i.equipped?btn('unequip','Put away',{item:i.id}):btn('equip','Equip selected',{item:i.id}))+btn('gift','Give to selected',{item:i.id,targetrealm:id,targetperson:chosen})+(recipient?btn('gift','Gift abroad',{item:i.id,targetrealm:recipient}):'')+btn('sell','Sell ('+Math.floor(E.TYPES[i.type].price*.45)+'g)',{item:i.id})+'<button class="small" data-eq-rename="'+esc(i.id)+'">Name</button></div></div>';
 }).join('');
 const kinds=Object.entries(E.TYPES).filter(([k,t])=>!t.source||E.sourceAvailable(w,id,t.source,BY_ID));if(!kinds.some(([k])=>k===type))type=kinds[0]?.[0]||'blade';
 const t=E.TYPES[type],source=t.source||id,kind=t.source?'commission':'buy';
 const sale=Object.values(state.items).filter(i=>i.market&&E.sourceAvailable(w,id,i.realm,BY_ID)).slice(0,18).map(i=>'<div class="row"><span>'+esc(i.name)+'<br><small>'+esc(BY_ID[i.realm]?.name)+' · '+esc(E.describe(i))+'</small></span>'+btn('buy-used','Buy used ('+Math.ceil(E.TYPES[i.type].price*.75)+'g)',{item:i.id})+'</div>').join('');
 const orders=state.orders.filter(o=>o.realm===id).map(o=>'<p>'+esc(E.TYPES[o.type].name)+' from '+esc(BY_ID[o.source]?.name)+' · delivery season '+o.due+'</p>').join('');
 return '<section class="card" id="ax-equipment-panel" data-ax-equipment-panel><h2>Personal equipment</h2><p class="note">Equipment travels with its owner. Heirlooms may pass through the household, and rare pieces can be commissioned from skilled artisans abroad.</p><label>Character <select id="ax-eq-person">'+opts(people.map(p=>[p.id,p.name+' · '+p.role]),chosen)+'</select></label><div class="grid3">'+slots+'</div><h3>Workshop &amp; market</h3><label>Equipment <select id="ax-eq-type">'+opts(kinds.map(([k,t])=>[k,t.name+' · '+(t.source?BY_ID[t.source]?.name:'Local artisans')+' · '+(t.price+(t.source?4:0))+'g']),type)+'</select></label><p class="note">'+esc(t.lore)+' · '+esc(E.describe({type}))+'</p>'+btn(kind,(kind==='commission'?'Commission (2 seasons)':'Purchase')+' · '+(t.price+(t.source?4:0))+'g',{type,source})+(orders?'<h4>Pending orders</h4>'+orders:'')+'<h3>Personal inventory</h3>'+(recipient?'<label>Gift abroad to ruler of <select id="ax-eq-recipient">'+opts(targets.map(x=>[x.id,BY_ID[x.id].name]),recipient)+'</select></label>':'')+(inv||'<p class="note">No personal equipment acquired yet.</p>')+'<h3>Second-hand market</h3>'+(sale||'<p class="note">No accessible used items are currently listed.</p>')+'</section>';
}
function bind(w){
 for(const [k,set] of [['person',v=>chosen=v],['type',v=>type=v],['recipient',v=>recipient=v]]){const x=document.querySelector('#ax-eq-'+k);if(x)x.onchange=()=>{set(x.value);render()};}
 document.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{if(!canAct())return;const id=h();W.syncPlayer(w,id,S,BY_ID,S.turn,false);const k=b.dataset.eq,opts={person:chosen,item:b.dataset.eqItem,type:b.dataset.eqType,source:b.dataset.eqSource,targetRealm:b.dataset.eqTargetrealm,targetPerson:b.dataset.eqTargetperson};const res=E.perform(w,id,k,opts,BY_ID,{record:W.record,relation:W.relation},S.turn);if(!res.ok){log(res.why);render();return;}
  if(!['equip','unequip','rename'].includes(k)){spend();S.gold=w.actors[id].gold;W.project(w,id,S,BY_ID);log(res.detail);finishAction();}
  else{E.syncLocal(w,id,S);log(res.detail);save();render();}
 });
 document.querySelectorAll('[data-eq-rename]').forEach(b=>b.onclick=()=>{if(!canAct())return;const i=E.state(w).items[b.dataset.eqRename],n=prompt('Give this item a personal name (64 characters maximum).',i?.name||'');if(n===null)return;const z=E.perform(w,h(),'rename',{item:i.id,name:n},BY_ID,{record:W.record,relation:W.relation},S.turn);if(z.ok){E.syncLocal(w,h(),S);log(z.detail);save();render();}});
}
function addRecords(w){const id=h(),ps=[S.ruler,S.house?.spouse,...(S.house?.children||[]),...(S.house?.siblings||[]),...(S.house?.kin||[]),...(S.courtiers||[]),...(S.wards||[]),...(S.candidates||[]),...Object.values(S.positions||{})].filter(Boolean);for(const card of document.querySelectorAll('[data-ax-person-id]')){const key=card.dataset.axPersonId,local=ps.find(p=>p.axId===key||p.dynId===key||p.id===key),world=E.person(w,id,local?.dynId||key.replace(/^world-/,''));if(!world)continue;const body=card.querySelector('.body');if(!body)continue;const lines=E.SLOTS.map(k=>{const item=world.personalEquipment?.[k];return '<p class="note">'+esc(k==='attire'?'Armour / attire':k==='wondrous'?'Wondrous item':'Weapon')+': '+esc(item?.name||'Empty')+(item?' · '+esc(E.describe(E.state(w).items[item.id])):'')+'</p>';}).join('');body.insertAdjacentHTML('afterbegin','<h3>Personal equipment</h3>'+lines+'<button type="button" class="small secondary" data-eq-person-focus="'+esc(world.id)+'">Manage equipment</button>');}document.querySelectorAll('[data-eq-person-focus]').forEach(button=>button.onclick=()=>{chosen=button.dataset.eqPersonFocus;ui.tab='house';render();const panel=document.querySelector('[data-ax-equipment-panel]'),tab=panel?.dataset.axSection;if(tab)document.querySelector('[data-ax-section-open="'+tab+'"]')?.click();panel?.scrollIntoView({block:'start'});});}
const old=render;render=function(){const result=old.apply(this,arguments);if(!running())return result;const w=world();if(!w)return result;E.prepareNames(w,BY_ID);E.syncLocal(w,h(),S);if(ui.tab==='house')addRecords(w);if(['court','house','world'].includes(ui.tab)){const m=document.getElementById('main');if(m){m.insertAdjacentHTML('beforeend',renderPanel(w));bind(w);}}return result;};
if(running())render();
})();
