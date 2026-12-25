/* Navigation and readability pass. No gameplay or save state changes. */
(function(){
'use strict';
const short=new Map([
 ['People and their histories','People'],['The ruling house','Family'],['World affairs','Overview'],['Unruled lands','Unruled lands'],['The Grand Stalemate','Stalemate'],['Chammadros’s hoard','Hoard'],['Mercenary companies','Mercenaries'],['Land, claims and campaigns','Wars & lands'],['Forces & command','Forces'],
 ['Realm development','Holdings'],['Faith & culture','Faith & culture'],['Activities & travel','Travel'],
 ['Intrigue & leverage','Intrigue'],['Dynastic ambitions','Dynasty'],['Your realm’s political character','Realm'],
 ['Dispatches from abroad','Dispatches'],['Known courts','Known courts'],['Lifestyle & condition','Lifestyle'],
 ['Company actions','Actions'],['Duvalie’s disputed inheritance','Duvalie'],['Commissions & promises','Commissions'],
 ['Headquarters in the Crimson Peaks','Headquarters'],['Fortress in the Crimson Peaks','Fortress'],
 ['The Star Road','Star Road'],['Company chronicle','Chronicle'],['The world moves','World']
]);
const sectionMemory={};
function makeJump(container,anchor,classname){
 if(!container||!anchor||anchor.querySelector?.('.'+classname))return;
 const sections=[...container.children].filter(e=>e.matches('section.card')&&e.querySelector('h2')&&!e.classList.contains('banner')&&!e.classList.contains('event'));
 if(sections.length<2)return;
 const mode=classname==='cc-jump-nav'?'company':ui.tab,key=mode+':'+(mode==='company'?(S.company?.mode||''):(S.home||KUL));
 const nav=document.createElement('nav');nav.className=classname+' ax-section-tabs';nav.setAttribute('aria-label','Page sections');nav.setAttribute('role','tablist');
 const entries=sections.map((section,i)=>{
 const heading=section.querySelector('h2'),title=heading.textContent.trim();
 const label=section.classList.contains('cc-story')?'Story':short.get(title)||(/roster|travelling companions/i.test(title)?'Roster':/sacred/i.test(title)?'Sacred relics':/activities and journeys/i.test(title)?'Travel':/government/i.test(title)?'Government':/societ|order/i.test(title)?'Societies':/myster|relic|bloodline/i.test(title)?'Mysteries':/trade|market/i.test(title)?'Trade':/treaty|peace/i.test(title)?'Treaties':title);
 const id=mode+'-'+i;section.id='ax-panel-'+id;section.dataset.axSection=id;section.setAttribute('role','tabpanel');
 const button=document.createElement('button');button.type='button';button.className='small secondary';button.dataset.axSectionOpen=id;
 button.textContent=label;button.title=title;button.setAttribute('role','tab');button.setAttribute('aria-controls',section.id);button.id='ax-tab-'+id;section.setAttribute('aria-labelledby',button.id);
 nav.append(button);return {section,button,label};
 });
 const focus=mode==='house'&&globalThis.axPeopleFocus;const preferred=focus?'People':sectionMemory[key],active=entries.find(e=>e.label===preferred)||entries[0];
 function activate(entry,scroll=false){
 for(const row of entries){const selected=row===entry;row.section.hidden=!selected;row.button.classList.toggle('ax-section-active',selected);row.button.setAttribute('aria-selected',String(selected));}
 sectionMemory[key]=entry.label;
 if(scroll)nav.scrollIntoView({block:'nearest',behavior:'instant'});
 }
 for(const row of entries)row.button.onclick=()=>activate(row,true);
 nav.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const current=entries.findIndex(x=>x.button===document.activeElement);if(current<0)return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?entries.length-1:(current+(e.key==='ArrowRight'?1:-1)+entries.length)%entries.length;entries[i].button.focus();activate(entries[i]);});
 anchor.insertBefore(nav,container===anchor?container.firstChild:container);
 container.classList.add('ax-tabbed-content');
 activate(active);
 if(focus){const record=[...container.querySelectorAll('[data-ax-person-id]')].find(x=>x.dataset.axPersonId===focus);if(record){record.open=true;record.scrollIntoView({block:'center',behavior:'instant'});}else nav.scrollIntoView({block:'nearest',behavior:'instant'});globalThis.axPeopleFocus=null;}
}
const navTitles={court:['Court','Season decisions and immediate affairs'],council:['Council','Council, rulers and succession'],house:['House','Family, heirs and relationships'],roads:['Roads','Roads, security and disputes'],intrigue:['Intrigue','Court politics and schemes'],diplomacy:['Diplomacy','Relations, offers and agreements'],realms:['Realms','Explore other countries'],map:['Map','Political geography'],chronicle:['Chronicle','History and saved record']};
function decorateTabs(){
 const tabs=document.querySelector('#tabs');if(!tabs)return;
 for(const b of tabs.querySelectorAll('button[data-tab]')){
  const d=navTitles[b.dataset.tab];if(!d)continue;
  const suffix=b.textContent.match(/(?:\s*\(\d+\)|\s*!)$/)?.[0]||'';
  b.textContent=d[0]+suffix;b.title=d[1];b.setAttribute('aria-label',d[1]+suffix);
  if(b.classList.contains('on'))b.setAttribute('aria-current','page');
 }
 const world=tabs.querySelector('[data-world-tab]');if(world){world.textContent='World affairs';world.title='War, trade, holdings, armies, culture, dynasty and travel.';}
 const menu=tabs.querySelector('.menu10btn');if(menu){menu.textContent='Game menu';menu.title='Save, load, options or return to title';}
}
function visibleRealmIdentity(main){
 if(!S?.ruler||S.company)return;
 const p=S.ruler,line=document.getElementById('rulerLine');const sub=document.querySelector('header .sub');if(sub)sub.textContent=BY_ID[S.home||KUL]?.name||'Kulvarian Bastion';
 if(line){
  if(p.collectiveOffice)line.textContent=axranDisplayCopy(p.name)+' · Governing body · '+dateLabel();
  else if(p.unknownAge)line.textContent=[axranDisplayCopy(p.name),p.ancestry||p.npc?.ancestry||'Ancestry undisclosed','age uncertain',dateLabel()].join(' · ');
  else if(p.ageMinimum)line.textContent=[axranDisplayCopy(p.name),p.ancestry||p.npc?.ancestry||'Ancestry undisclosed','age at least '+p.age,dateLabel()].join(' · ');
 }
 if((S.home||KUL)!==KUL){
  for(const span of document.querySelectorAll('header span,header small'))if(span.textContent.trim()==='Knights')span.textContent='Forces';
 }
 if(ui.tab==='court'&&main){
  const label=(act,title,desc)=>{const b=main.querySelector('[data-act="'+act+'"]');if(b)b.innerHTML=esc(title)+'<small>'+esc(desc)+'</small>'};
  const max=S.orders.every(o=>o.favour>=100);
  label('holdCouncil','Hold court',max?'Free; 1 action. All representatives already have full favour.':'Free; 1 action. Each representative gains up to 3 favour, strengthening confidence in your rule. Council business can increase personal stress.');
  if((S.home||KUL)!==KUL){
   label('drill','Train the forces','15 gold. Muster 6 additional forces.');
   label('tournament','Sponsor a contest','10 gold; 1 action. Success: at least 7 prestige and stronger support. A mishap can injure the ruler and raise unrest. Two-season cooldown.');
   label('feast','Host a gathering',feastHelp());
  }else{
   label('drill','Drill the knights','15 gold. Muster 6 additional knights.');
   label('tournament','Host a tournament','10 gold; 1 action. Success: at least 7 prestige and stronger support. A mishap can injure the ruler and raise unrest. Two-season cooldown.');
   label('feast','Hold a feast',feastHelp());
  }
 }
}
function feastHelp(){const act=globalThis.AxranActivities;const a=S.world?.actors[S.home||KUL];const q=act?.quote(S.world,S.home||KUL,'festival',null,'ordinary',BY_ID,{},globalThis.AxranWorld,S.turn);const disabled=q&&!q.ok;if(disabled){const b=document.querySelector('[data-act=feast]');if(b){b.disabled=true;b.title=q.why;}}return '12 gold; 1 action. Successful feast: at least 3 prestige, +3 court favour, +3 councillor loyalty, less unrest and stress. A quarrel gives +1 prestige and favour but raises unrest; personal stress depends on temperament. Allies gain 1–2 opinion. Two-season cooldown.'+(disabled?' '+q.why:'');}
let lastCourtAction=null;
function courtSnapshot(){return {gold:S.gold,actions:S.actionsLeft,prestige:S.prestige,court:councilUnity(),forces:S.knights,unrest:S.unrest,health:globalThis.AxranCharacter?.ensure(S.ruler)?.health,stress:globalThis.AxranCharacter?.ensure(S.ruler)?.stress};}
const beforeAct=doAct;doAct=function(action){const track=S&&!S.company&&ui.tab==='court'&&['holdCouncil','feast','drill','tournament','sellHorses'].includes(action);const before=track?courtSnapshot():null,st=track?S:null;const result=beforeAct.apply(this,arguments);if(track&&S===st){const after=courtSnapshot();if(after.actions<before.actions){const labels={holdCouncil:'Hold court',feast:'Host a feast',drill:'Train forces',tournament:'Sponsor a contest',sellHorses:'Collect trade revenue'};const names={gold:'Gold',actions:'Actions remaining',prestige:'Prestige',court:'Court favour',forces:'Forces',unrest:'Unrest',health:'Health',stress:'Stress'};const changes=Object.keys(names).filter(k=>Number.isFinite(before[k])&&Number.isFinite(after[k])&&after[k]!==before[k]).map(k=>names[k]+' '+(after[k]>before[k]?'+':'')+(after[k]-before[k]));lastCourtAction={state:S,turn:S.turn,title:labels[action],changes,detail:S.log?.[0]?.m||''};render();}}return result;};
function prioritizeAtGlance(main){
 const glance=[...main.children].find(x=>x.querySelector('h2')?.textContent.trim()==='Realm at a glance');if(!glance)return;
 glance.classList.add('ax-realm-glance');
 const cards=[...main.children];const event=cards.find(x=>x.classList.contains('event'));
 if(event)event.after(glance);else main.prepend(glance);
}
function guideCourt(main){
 if(!main||!S.world||S.over)return;
 const root=document.createElement('section');root.className='card ax-season-guide';
 const W=globalThis.AxranWorld,a=S.world.actors[S.home||KUL];if(!a)return;
 const upkeep=Math.round((W.armyUpkeep(a,BY_ID[a.id])+W.courtUpkeep(a,BY_ID[a.id]))*W.difficulty(S.world,'pressure'));
 const head=document.createElement('div');head.className='ax-season-head';
 const h=document.createElement('h2');h.textContent='Your season';head.append(h);
 const remaining=document.createElement('b');remaining.className='ax-actions-count';remaining.textContent=S.actionsLeft+' action'+(S.actionsLeft===1?'':'s')+' left';head.append(remaining);root.append(head);
 let text=S.event?'Resolve the event before spending your actions.':S.election?'Settle the succession before continuing.':S.actionsLeft<=0?'All actions are spent. End the season when ready.':'Choose how to spend your actions, in any order. The other courts act when you end the season.';
 const intro=document.createElement('details');intro.className='ax-season-intro';const summary=document.createElement('summary');summary.textContent='First seasons: how to play';intro.append(summary);intro.open=S.seasonGuideOpen??S.turn<=2;summary.addEventListener('click',()=>setTimeout(()=>{S.seasonGuideOpen=intro.open;save();},0));const p=document.createElement('p');p.textContent=text;if(S.event||S.election||S.actionsLeft<=0)root.append(p);else intro.append(p);if(lastCourtAction?.state===S&&lastCourtAction.turn===S.turn){const out=document.createElement('p');out.className='ax-court-result note';out.setAttribute('role','status');out.textContent='Last action: '+lastCourtAction.title+' — '+lastCourtAction.changes.join(' · ')+(lastCourtAction.detail?' · '+lastCourtAction.detail:'');root.append(out);}
 const social=globalThis.AxranSocialActivities;if(social){const settings=document.createElement('div');settings.className='ax-social-preferences';settings.innerHTML=social.html(a,esc);for(const input of settings.querySelectorAll('[data-social-participation]')){input.onchange=()=>{social.set(a,input.dataset.socialParticipation,input.checked);save();};}root.append(settings);const latest=Object.entries(a.activities?.socialLast||{}).filter(([k,v])=>v.turn===S.turn).at(-1);if(latest){const [k,v]=latest,existing=root.querySelector('.ax-court-result');if(!existing?.textContent.includes(v.winner?.name||v.detail)){const t=document.createElement('p');t.className='note ax-social-result';t.setAttribute('role','status');t.textContent=(k==='tournament'?'Tournament':k==='festival'?'Feast':'Hunt')+' · '+v.participants.length+' participants. '+v.detail;root.append(t);}}}
 const steps=document.createElement('div');steps.className='ax-season-steps';
 const c=BY_ID[a.id];
 const mini=document.createElement('div');mini.className='ax-season-steps';
 const brief=document.createElement('p');brief.textContent=[c.name,c.capital?'Capital: '+c.capital:null,c.government,c.export?'Exports: '+c.export:null].filter(Boolean).join(' · ');intro.append(brief);const t=W.realmTraditions?.(a.id);if(t){const economic=document.createElement('p');economic.className='note';economic.textContent=t.label+' · '+t.note;intro.append(economic);}const forecast=document.createElement('p');forecast.className='note ax-season-forecast';forecast.textContent='Expected taxes: '+W.taxIncome(S.world,a.id)+' gold per season; upkeep: '+upkeep+' gold.';root.append(forecast);
 const neighbors=(a.nearby||[]).filter(id=>BY_ID[id]).slice(0,5).map(id=>BY_ID[id].name);
 if(neighbors.length){const n=document.createElement('p');n.className='note';n.textContent='Nearby: '+neighbors.join(', ');intro.append(n);}
 for(const [label,fn] of [['Find my realm',()=>globalThis.axranMapDebug.locate(a.id)],['Go to season actions',()=>{const card=document.querySelector('#main [data-act=endSeason]')?.closest('section.card');if(!card)return;if(card.classList.contains('ax-card-collapsed'))card.querySelector('.ax-card-collapse')?.click();(card.querySelector('.ax-court-result,.ax-universal-result')||card).scrollIntoView({block:'start',behavior:'instant'});} ],['Read my realm profile',()=>{ui.tab='realms';ui.realmFocus=a.id;render();window.scrollTo({top:0});}]]){const b=document.createElement('button');b.type='button';b.className='secondary small';b.textContent=label;b.onclick=fn;mini.append(b);}root.append(mini);
 const links=[
  ['1. Look after your court',councilUnity()<50?'Council support is low.':'Review political support, office holders and the succession rule.','council'],
  ['2. Choose what to pursue',S.gold<upkeep*2?'Treasury is tight; upkeep is '+upkeep+' gold/season.':'Open World affairs to choose a holding, train forces, trade goods, travel or pursue a dynastic ambition.','world'],
  ['3. Watch your neighbours',S.offers?.length?S.offers.length+' diplomatic offer'+(S.offers.length===1?'':'s')+' waiting.':'Open Diplomacy to review your relations and respond to foreign offers.','diplomacy']
 ];
 for(const [title,detail,tab] of links){
 const b=document.createElement('button');b.type='button';b.className='ax-season-link secondary';const strong=document.createElement('b');strong.textContent=title;const small=document.createElement('small');small.textContent=detail;b.append(strong,small);b.onclick=()=>{ui.tab=tab;render();window.scrollTo({top:0})};steps.append(b);}
 if(!S.event&&!S.election)intro.append(steps);root.append(intro);
 const target=[...main.children].find(e=>e.matches('section.card')&&e.querySelector('[data-act=endSeason]'));
 if(target){main.insertBefore(root,target);const result=root.querySelector('.ax-court-result'),grid=target.querySelector('.actions');const socialResult=root.querySelector('.ax-social-result');if(grid){const slot=document.createElement('div');slot.className='ax-court-receipt-slot';if(result){slot.append(result);if(socialResult&&!result.textContent.includes(socialResult.textContent))result.textContent+=' · '+socialResult.textContent;}else if(socialResult)slot.append(socialResult);else {const empty=document.createElement('span');empty.className='ax-receipt-empty';empty.textContent='Action results appear here.';slot.append(empty);}grid.before(slot);wireCourtReceipt(slot);}target.classList.add('ax-season-actions');for(const b of target.querySelectorAll('.actions button')){const d=b.querySelector('small');if(d&&!b.title)b.title=d.textContent;}const guideKey='axran-season-guide-visible';let opened=false;try{opened=localStorage.getItem(guideKey)==='1'}catch{}const toggle=document.createElement('button');toggle.type='button';toggle.className='small secondary ax-guide-toggle';const close=document.createElement('button');close.type='button';close.className='small secondary ax-guide-close';close.textContent='Hide season guide';const draw=()=>{root.hidden=!opened;toggle.textContent=opened?'Hide season guide':'Show season guide';toggle.setAttribute('aria-expanded',String(opened));};const set=(v)=>{opened=v;try{localStorage.setItem(guideKey,v?'1':'0')}catch{}draw();};toggle.onclick=()=>set(!opened);close.onclick=()=>set(false);head.append(close);target.querySelector('h2')?.append(toggle);if(forecast&&grid){const fx=forecast.cloneNode(true);fx.classList.add('ax-action-forecast');grid.before(fx);}draw();const end=target.querySelector('[data-act=endSeason]');if(end){end.classList.add('ax-end-season');end.title=S.actionsLeft?'Advance with unused actions':'Advance and let the foreign courts act';}}
}
function ledgerCouncil(main){
 if(!main||main.querySelector('.ax-ledger-grid'))return;
 const cards=[...main.children].filter(e=>e.matches('section.card')&&!e.classList.contains('event')&&!e.classList.contains('banner')&&!e.classList.contains('event'));
 if(cards.length<2)return;
 const grid=document.createElement('div');grid.className='ax-ledger-grid';
 const cols=[0,1,2].map(()=>{const c=document.createElement('div');c.className='ax-ledger-column';grid.append(c);return c;});
 const quick=document.createElement('section');quick.className='card ax-quick-court';
 const h=document.createElement('h2');h.textContent='Actions';quick.append(h);
 const status=document.createElement('p');status.textContent=S.event?'A decision awaits your judgement.':S.election?'The succession awaits settlement.':S.actionsLeft+' actions remain this season.';quick.append(status);
 const actbox=document.createElement('div');actbox.className='ax-quick-actions';quick.append(actbox);
 const add=(label,fn,disabled=false,secondary=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;if(secondary)b.className='secondary';b.addEventListener('click',fn);actbox.append(b);return b;};
 const goto=tab=>{ui.tab=tab;render();window.scrollTo({top:0});};
 add('Hold court',()=>doAct('holdCouncil'),!canAct()||S.over);
 add('Review household',()=>goto('house'),false,true);
 add('Appoint officers',()=>{goto('intrigue');const pos=[...document.querySelectorAll('section.card')].find(x=>x.querySelector('h2')?.textContent.trim()==='Court positions');if(pos){document.querySelector('[data-ax-section-open="'+pos.dataset.axSection+'"]')?.click();if(pos.classList.contains('ax-card-collapsed'))pos.querySelector('.ax-card-collapse')?.click();}},false,true);
 add('People & histories',()=>{globalThis.axPeopleFocus='*';goto('house')},false,true);
 if(S.home==='oprana-nation-under-songs'){const b=add('Ten Chart Toppers',()=>{goto('world');const chart=[...document.querySelectorAll('section.card')].find(x=>x.querySelector('h2')?.textContent.trim()==='Ten Chart Toppers');if(chart)document.querySelector('[data-ax-section-open="'+chart.dataset.axSection+'"]')?.click();},false,true);b.dataset.opranaOpen='1';}else add('Review realm affairs',()=>goto('world'),false,true);
 add(S.event?'Read the decision':S.election?'Review succession':'End season',()=>{ui.tab='court';if(S.event||S.election){render();window.scrollTo({top:0});}else doAct('endSeason');},!!S.over);
 cols[2].append(quick);
 main.append(grid);
 for(const card of cards){
  const title=card.querySelector('h2,h3')?.textContent.trim()||'';
  if(/^Government$/i.test(title)||/council of orders/i.test(title)){cols[0].append(card);const lore=card.querySelector('p.lore');if(lore&&lore.textContent.length>240){
    const full=lore.textContent.trim(),first=full.match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim(),cut=first&&first.length<=340?first:full.slice(0,220).replace(/\s+\S*$/,'')+'…';
    const preview=document.createElement('p');preview.textContent=cut;
    const detail=document.createElement('details');detail.className='ax-lore-detail';const summary=document.createElement('summary');summary.textContent='Read the realm chronicle';detail.append(summary,lore.cloneNode(true));lore.replaceWith(preview,detail);
  }}
  else if(/^Government & succession$/i.test(title))cols[0].append(card);
  else if(/succession/i.test(title))cols[1].append(card);
  else cols[2].append(card);
 }
 if(!cols[0].children.length)cols[0].append(cols[1].firstElementChild||cols[2].lastElementChild);
 const gov=[...cols[0].children].find(c=>c.querySelector('h2')?.textContent.trim()==='Government');
 const detail=[...cols[0].children].find(c=>c.querySelector('h2')?.textContent.trim()==='Government & succession');
 const succession=[...cols[1].children].find(c=>c.querySelector('h2')?.textContent.trim()==='Succession');
 if(gov&&detail&&succession){
   gov.classList.add('ax-ledger-compact');succession.classList.add('ax-ledger-compact');
   const rep=[...detail.children].find(x=>x.tagName==='H3'&&x.textContent.includes('Governing representation'));
   const reps=rep?.nextElementSibling;
   if(rep&&reps){
   const council=S.world?.actors?.[S.home||KUL]?.council||[];
   const roster=document.createElement('div');roster.className='ax-council-people';
   for(const p of council.filter(x=>x.alive!==false)){
    const b=document.createElement('button');b.type='button';b.className='ax-council-person secondary';b.title='Read '+p.name+'’s history';
    const art=globalThis.AXRAN_ART?.portrait(p,{realmId:S.home||KUL,stage:AxranWorld.stagedAge(p)});if(art){const img=document.createElement('img');img.src=art.file;img.alt=p.name;img.loading='lazy';if(art.variantStyle){img.style.cssText=art.variantStyle;img.dataset.axPortraitVariant=art.variantId;}b.append(img);}
    const text=document.createElement('span'),name=document.createElement('b'),role=document.createElement('small');name.textContent=axranDisplayCopy(p.name);role.textContent=axranDisplayCopy(p.role||'Council member')+' · Confidence '+p.loyalty;text.append(name,role);b.append(text);
    b.onclick=()=>{globalThis.axPeopleFocus=p.axId||'world-'+p.id;ui.tab='house';render()};roster.append(b);
   }
   const opinions=document.createElement('section');opinions.className='card ax-council-opinions';const title=document.createElement('h2');title.textContent='Council opinion';const confidence=document.createElement('p');confidence.textContent='Court favour: '+Math.round(councilUnity())+'/100';opinions.append(title,confidence,council.length?roster:reps);rep.remove();cols[0].prepend(opinions);
  }
   const rules=[...detail.children].filter(x=>x.tagName==='P').slice(2);
   for(const x of rules)if(!x.textContent.includes('representatives listed above'))gov.append(x);
   detail.remove();
   const person=document.createElement('div');person.className='ax-ledger-person';
   const portrait=document.createElement('span');portrait.className='ax-ledger-portrait';portrait.setAttribute('role','img');portrait.setAttribute('aria-label',axranDisplayCopy(S.ruler.name));
   portrait.style.backgroundImage=document.querySelector('header .portrait')?.style.backgroundImage||'';
   const entry=document.createElement('div'),title=document.createElement('h3'),name=document.createElement('b');
   title.textContent='Sovereign';name.textContent=axranDisplayCopy(S.ruler.name);const age=document.createElement('p');age.textContent=S.ruler.collectiveOffice?'Governing body':'Age '+S.ruler.age;
   entry.append(title,name,age);person.append(portrait,entry);
   const previous=[...succession.children].find(x=>x.tagName==='P'&&x.textContent.startsWith('Current ruler:'));
   if(previous)previous.replaceWith(person);else succession.querySelector('h2')?.after(person);
 }

}
const chronicleState={};
function organizeChronicle(main){
 const log=main?.querySelector('#log');if(!log)return;
 const key=S.home||KUL,st=chronicleState[key]||(chronicleState[key]={mode:'story',query:'',page:0});
 const section=log.closest('section'),title=section.querySelector('h2');
 const controls=document.createElement('div');controls.className='ax-chronicle-tools';const modes=document.createElement('div');modes.className='ax-chronicle-modes';modes.setAttribute('aria-label','Chronicle filters');
 const search=document.createElement('input');search.type='search';search.placeholder='Search the chronicle';search.setAttribute('aria-label','Search the chronicle');search.value=st.query;
 const nav=document.createElement('div');nav.className='ax-chronicle-pages';
 const names={story:'Notable events',decisions:'Decisions',economy:'Treasury',all:'All records'};
 const routine=m=>/^(The realm.s forces and court cost|A new season begins\. Taxes|Realm size and developed holdings adjusted|Taxes brought in)/i.test(m);
 const economy=m=>/\b(gold|treasury|taxes|upkeep|arrears|trade revenue|maintenance|income)\b/i.test(m);
 const dateFrom=t=>SEASONS[((t-1)%4+4)%4]+', Year '+(Math.floor((t-1)/4)+1);
 function draw(){
  let rows=st.mode==='decisions'?(S.world?.eventMemory||[]).slice().reverse().map(x=>({t:dateFrom(x.turn),m:x.title,choice:x.choice})):S.log.slice();
  if(st.mode==='story')rows=rows.filter(x=>!routine(x.m));if(st.mode==='economy')rows=rows.filter(x=>economy(x.m));
  const q=st.query.trim().toLowerCase();if(q)rows=rows.filter(x=>[x.t,x.m,x.choice].filter(Boolean).join(' ').toLowerCase().includes(q));
  const groups=[];for(const x of rows){let g=groups.at(-1);if(!g||g.t!==x.t){g={t:x.t,rows:[]};groups.push(g)}g.rows.push(x);}
  const pageSize=6,pages=Math.max(1,Math.ceil(groups.length/pageSize));st.page=Math.min(st.page,pages-1);log.textContent='';
  for(const g of groups.slice(st.page*pageSize,(st.page+1)*pageSize)){const a=document.createElement('article');a.className='ax-chronicle-season';const h=document.createElement('h3');h.textContent=g.t;a.append(h);const ul=document.createElement('ul');for(const x of g.rows){const li=document.createElement('li');if(x.choice){const b=document.createElement('b');b.textContent=axranDisplayCopy(x.m);const p=document.createElement('div');p.textContent=axranDisplayCopy(x.choice);li.append(b,p);}else li.textContent=axranDisplayCopy(x.m);ul.append(li)}a.append(ul);log.append(a);}
  if(!groups.length){const p=document.createElement('p');p.className='note';p.textContent='No matching records.';log.append(p);}
  nav.textContent='';const b=(label,fn,disabled)=>{const x=document.createElement('button');x.className='small secondary';x.type='button';x.textContent=label;x.disabled=disabled;x.onclick=fn;nav.append(x)};
  b('Newer',()=>{st.page--;draw()},st.page===0);const p=document.createElement('span');p.textContent='Page '+(st.page+1)+' of '+pages+' · '+rows.length+' records';nav.append(p);b('Older',()=>{st.page++;draw()},st.page>=pages-1);
  for(const b of modes.children){b.classList.toggle('ax-section-active',b.dataset.mode===st.mode);b.setAttribute('aria-pressed',String(b.dataset.mode===st.mode));}
 }
 for(const [k,label] of Object.entries(names)){const b=document.createElement('button');b.type='button';b.className='small secondary';b.textContent=label;b.dataset.mode=k;b.onclick=()=>{st.mode=k;st.page=0;draw()};modes.append(b)}
 search.oninput=()=>{st.query=search.value;st.page=0;draw()};controls.append(modes,search);title.after(controls);log.after(nav);draw();
 const old=[...main.querySelectorAll(':scope > section.card')].find(e=>e.querySelector('h2')?.textContent==='Game options');
 if(old){old.querySelector('h2').textContent='Save and load';const p=old.querySelector('p.note');if(p)p.textContent='Your current reign saves automatically. Use Game menu to archive, download, import or begin another reign.';for(const e of [...old.children].filter(e=>e.tagName!=='H2'&&e!==p))e.remove();const b=document.createElement('button');b.type='button';b.textContent='Open game menu';b.onclick=()=>document.querySelector('.menu10btn')?.click();old.append(b);}
}
function organizeRealmProfile(main){
 const card=main?.querySelector('.ax-focused-realm .realm[data-rid]'),body=card?.querySelector(':scope > .body');if(!body)return;
 const id=card.dataset.rid;if(ui.realmProfileId!==id){ui.realmProfileId=id;ui.realmProfileTab='overview';}
 const groups=['overview','account','politics'];const labels={overview:'Overview',account:'Realm account',politics:'Politics & court'};
 const panels=Object.fromEntries(groups.map(k=>{const el=document.createElement('div');el.className='ax-realm-panel';el.dataset.realmPanel=k;return[k,el]}));
 let group='overview';
 for(const el of [...body.children]){
   const h=el.tagName==='H3'?el.textContent.trim():el.matches('details.ax-lore-detail')?el.querySelector('summary')?.textContent.trim():null;
   if(h){group=/lore|account|history|culture|orders|houses|rumour/i.test(h)?'account':/court|succession|rivalry/i.test(h)?'politics':group;}
   if(el.matches('.kv'))group='overview';
   else if(el.matches('[data-ax-map-locate]'))group='overview';
   else if(el.matches('details')&&el.querySelector('summary')?.textContent==='Council members')group='politics';
   else if(el.matches('.btnrow')||el.matches('p')&&/^(Rivals:|Named as a rival by:|Friendly ties:|Last change of ruler:)/i.test(el.textContent.trim()))group='politics';
   panels[group].append(el);
   if(el.matches('details.ax-lore-detail'))el.open=true;
 }
 for(const k of ['overview','account','politics']){
  if(!panels[k].children.length){const p=document.createElement('p');p.className='note';p.textContent='No further information recorded.';panels[k].append(p);}
 }
 const nav=document.createElement('div');nav.className='ax-realm-tabs';nav.setAttribute('role','tablist');
 const draw=()=>{for(const k of groups){panels[k].hidden=ui.realmProfileTab!==k;const b=nav.querySelector('[data-realm-profile-tab="'+k+'"]');b.classList.toggle('ax-section-active',ui.realmProfileTab===k);b.setAttribute('aria-selected',String(ui.realmProfileTab===k));}};
 for(const k of groups){const b=document.createElement('button');b.className='small secondary';b.type='button';b.dataset.realmProfileTab=k;b.setAttribute('role','tab');b.textContent=labels[k];b.onclick=()=>{ui.realmProfileTab=k;draw()};nav.append(b);}
 body.append(nav,...groups.map(k=>panels[k]));draw();
}
function prioritizeOffers(main){if(!main||!S.offers?.length||!['court','diplomacy'].includes(ui.tab))return;const card=[...main.querySelectorAll('section.card')].find(e=>e.querySelector('h2')&&/^(Offers waiting|Offers from other realms)$/.test(e.querySelector('h2').textContent.trim()));if(!card)return;card.classList.add('ax-pending-offers');const heading=card.querySelector('h2');heading.textContent='Incoming diplomatic offers ('+S.offers.length+')';const event=main.querySelector(':scope>section.event');if(event)event.after(card);else main.prepend(card);if(ui.tab==='court'){const guide=main.querySelector('.ax-season-guide');if(guide&&!guide.querySelector('.ax-offers-shortcut')){const b=document.createElement('button');b.type='button';b.className='small secondary ax-offers-shortcut';b.textContent='Review '+S.offers.length+' diplomatic offer'+(S.offers.length!==1?'s':'');b.onclick=()=>{ui.tab='diplomacy';render();window.scrollTo({top:0});};guide.prepend(b);}}
}
function explainRoadActions(main){
 if(!main||ui.tab!=='roads')return;const card=[...main.querySelectorAll('section.card')].find(x=>x.querySelector('h2')?.textContent.trim()==='The roads');if(!card)return;
 const rd=S.roads,warden=S.positions.roads,repair=10+(warden?Math.round(skill(warden,'stewardship')/3):0),maxed=rd.condition>=100;
 const set=(action,description)=>{const small=card.querySelector('[data-road="'+action+'"] small');if(small)small.textContent=description};
 set('maintain','12 gold · condition +'+Math.min(repair,100-rd.condition)+(maxed?' (already at 100)':'')+'.');
 set('patrol','No gold · patrol activity +'+(rd.patrol<4?1:0)+' season; safer travel.');
 set('knights','8 gold · patrol activity +'+(rd.patrol<4?1:0)+' season, condition +'+Math.min(3,100-rd.condition)+', 2 prestige and goodwill with the Road Knights.');
 set('nothings','10 gold · condition +'+Math.min(12,100-rd.condition)+', goodwill with the Forgotten Principality. Travelling roadbuilders.');
 set('toll','6 gold · resolve the complaint and preserve free passage.');
 const help=[...card.querySelectorAll('p.note')].find(x=>x.textContent.startsWith('Roads wear down'));if(help){
  help.textContent='Road condition falls by '+(warden?2:3)+' each season. Safe roads improve trade and travel; a safety score of 65 or more brings 4 gold at year’s end. Poor roads can cost gold and prestige. A Road Warden reduces wear and improves safety and repairs.';
  const b=document.createElement('button');b.className='small secondary';b.type='button';b.textContent=warden?'Review Road Warden: '+warden.name:'Appoint a Road Warden';b.onclick=()=>{ui.tab='intrigue';render();const pos=[...document.querySelectorAll('section.card')].find(x=>x.querySelector('h2')?.textContent.trim()==='Court positions');if(pos){const tab=document.querySelector('[data-ax-section-open="'+pos.dataset.axSection+'"]');tab?.click();if(pos.classList.contains('ax-card-collapsed'))pos.querySelector('.ax-card-collapse')?.click();pos.querySelector('[data-appoint=roads]')?.scrollIntoView({block:'center',behavior:'instant'})}};help.after(b);
 }
}
function organizeSocieties(main){
 const body=main?.querySelector('.ax-society-catalogue>.body');if(!body)return;
 const rows=[...body.querySelectorAll(':scope>.row')];if(!rows.length)return;
 const controls=document.createElement('div');controls.className='ax-society-controls';const search=document.createElement('input');search.type='search';search.placeholder='Find an institution, realm or purpose';search.setAttribute('aria-label','Search public institutions');controls.append(search);
 const nav=document.createElement('div');nav.className='ax-society-pages';let page=0;const prev=document.createElement('button'),next=document.createElement('button'),count=document.createElement('span');prev.className=next.className='small secondary';prev.textContent='Previous';next.textContent='Next';nav.append(prev,count,next);body.prepend(controls);body.append(nav);
 const draw=()=>{const q=search.value.trim().toLowerCase(),matches=rows.filter(x=>x.textContent.toLowerCase().includes(q)),max=Math.max(0,Math.ceil(matches.length/8)-1);page=Math.min(max,page);for(const x of rows)x.hidden=!matches.slice(page*8,page*8+8).includes(x);prev.disabled=page===0;next.disabled=page===max;count.textContent=matches.length?'Page '+(page+1)+' of '+(max+1)+' · '+matches.length+' institutions':'No matching public institutions.'};
 search.oninput=()=>{page=0;draw()};prev.onclick=()=>{page--;draw()};next.onclick=()=>{page++;draw()};draw();
}
function explainWorldPanels(main){
 if(ui.tab!=='world'||!main)return;
 const nav=(tab)=>{ui.tab=tab;render();window.scrollTo({top:0})};
 const card=(title)=>[...main.querySelectorAll('section.card')].find(e=>e.querySelector('h2')?.textContent.trim()===title);
 const help=(title,desc,links,condition=()=>true)=>{const c=card(title);if(!c||!condition(c.textContent))return;const p=document.createElement('p');p.className='note';p.textContent=desc;const row=document.createElement('div');row.className='btnrow';for(const [label,fn] of links){const b=document.createElement('button');b.type='button';b.className='small secondary';b.textContent=label;b.onclick=fn;row.append(b);}c.append(p,row);};
 help('World affairs','Other rulers make their own choices at the end of each season. Review your location and neighbours, or approach a foreign court.',[['Locate my realm',()=>globalThis.axranMapDebug.locate(S.home)],['Open diplomacy',()=>nav('diplomacy')]]);
 help('Government & succession','Review council confidence and family prospects before changing political arrangements.',[['Review council',()=>nav('council')],['Review ruling house',()=>nav('house')]]);
 help('Known courts','Send an envoy to establish contact with an unfamiliar court. A known court can become a trading partner, rival or ally.',[['Open diplomacy',()=>nav('diplomacy')],['Explore the map',()=>nav('map')]],t=>/No foreign court is known yet/.test(t));
 help('Known courts','Review foreign courts in Diplomacy or open their realm accounts on the map.',[['Open diplomacy',()=>nav('diplomacy')],['Explore the map',()=>nav('map')]],t=>!/No foreign court is known yet/.test(t));
 help('Personal mounts','Purchase or breed stock before reserving a personal mount. Your forces keep the mounts already assigned to them.',[['Open stable market',()=>{const sec=card('Stables & mount stock');const tab=sec&&document.querySelector('[data-ax-section-open="'+sec.dataset.axSection+'"]');tab?.click();}]],t=>/No compatible spare mount/.test(t));
 help('Dispatches from abroad','When you end this season, foreign courts act and their recorded decisions appear here.',[['Return to your court',()=>nav('court')]],t=>/not completed their first season/.test(t));
 help('Wonders, relics & bloodlines','Build friendly relations to learn about distant mysteries. Not every reign will encounter a relic or unusual bloodline.',[['Open diplomacy',()=>nav('diplomacy')]],t=>/No leads at present/.test(t));
}
function organizeBestiaries(main){
 if(!main)return;for(const cat of main.querySelectorAll('.ax-mount-bestiary,.ax-equipment-catalogue')){if(cat.querySelector('.ax-catalogue-nav'))continue;const grid=cat.querySelector('.ax-mount-stock');if(!grid)continue;const rows=[...grid.children];if(!rows.length)continue;let page=0;const nav=document.createElement('div');nav.className='ax-catalogue-nav';const search=document.createElement('input');search.type='search';search.placeholder='Find a breed or item';search.setAttribute('aria-label','Search catalogue');const previous=document.createElement('button'),next=document.createElement('button'),count=document.createElement('span');previous.className=next.className='small secondary';previous.type=next.type='button';previous.textContent='Previous';next.textContent='Next';nav.append(search,previous,count,next);grid.before(nav);
 const draw=()=>{const q=search.value.toLowerCase().trim(),matches=rows.filter(r=>r.textContent.toLowerCase().includes(q)),n=8,max=Math.max(0,Math.ceil(matches.length/n)-1);page=Math.min(page,max);rows.forEach(r=>r.hidden=!matches.slice(page*n,page*n+n).includes(r));count.textContent=matches.length?'Page '+(page+1)+' of '+(max+1)+' · '+matches.length+' entries':'No matching entries.';previous.disabled=page===0;next.disabled=page===max;};search.oninput=()=>{page=0;draw()};previous.onclick=()=>{page--;draw()};next.onclick=()=>{page++;draw()};draw();}
}
function collapsibleInformation(main){
 if(!main||!['court','council','house','roads','intrigue','diplomacy','world','chronicle'].includes(ui.tab))return;
 ui.collapsedSections=ui.collapsedSections||{};const home=S.home||KUL;
 for(const card of main.querySelectorAll('section.card')){
  if(card.closest('.event,.banner')||card.querySelector(':scope > .ax-card-collapse'))continue;
  const title=card.querySelector(':scope > h2,:scope > h3');if(!title)continue;
  if(/^(This season|Your season$|Actions$|The reign has ended$)/i.test(title.textContent.trim())||card.classList.contains('ax-season-actions'))continue;
  const key=home+'|'+ui.tab+'|'+title.textContent.trim();const b=document.createElement('button');b.type='button';b.className='ax-card-collapse small secondary';b.setAttribute('aria-label','Collapse '+title.textContent.trim());card.classList.add('ax-collapsible-card');
  const draw=()=>{const hidden=!!ui.collapsedSections[key];card.classList.toggle('ax-card-collapsed',hidden);b.textContent=hidden?'Expand ▾':'Collapse ▴';b.setAttribute('aria-expanded',String(!hidden));b.setAttribute('aria-label',(hidden?'Expand ':'Collapse ')+title.textContent.trim());};
  b.onclick=()=>{ui.collapsedSections[key]=!ui.collapsedSections[key];draw()};card.append(b);draw();
 }
}
let universalResult=null,universalInFlight=false;
function resultSnapshot(){const a=S.world?.actors[S.home||KUL];const rd=S.roads||{};return {gold:S.gold,actions:S.actionsLeft,prestige:S.prestige,court:councilUnity(),forces:S.knights,unrest:a?.unrest,roads:rd.condition,patrol:rd.patrol,safety:typeof roadSafety==='function'?roadSafety():undefined,health:globalThis.AxranCharacter?.ensure(S.ruler)?.health,stress:globalThis.AxranCharacter?.ensure(S.ruler)?.stress};}
function displayUniversalResult(){if(universalInFlight||!universalResult||universalResult.state!==S||universalResult.turn!==S.turn||S.company)return;const main=document.getElementById('main');if(!main)return;main.querySelector('.ax-universal-result')?.remove();const existing=main.querySelector('.ax-court-result');if(ui.tab==='court'&&existing){if(universalResult.lines.some(line=>existing.textContent.includes(line))||existing.textContent.startsWith('Last action: '+universalResult.label+' '))return;existing.remove();}const p=document.createElement('aside');p.className='ax-universal-result card';p.setAttribute('role','status');const title=document.createElement('b');title.textContent='Last action: '+universalResult.label;const text=document.createElement('p');text.textContent=[universalResult.changes.join(' · '),...universalResult.lines].filter(Boolean).join(' · ');p.append(title,text);const grid=ui.tab==='court'?main.querySelector('[data-act=endSeason]')?.closest('.actions'):null;const anchor=ui.tab===universalResult.tab&&universalResult.anchor?.length?Array.from(main.querySelectorAll('button')).find(b=>b.getClientRects().length&&universalResult.anchor.every(([k,v])=>b.getAttribute(k)===v)):null;const local=anchor?.closest('.row,.btnrow,.actions');if(!grid&&local&&local.closest('section.card')){local.after(p);}else if(grid){p.className='ax-universal-result note';const slot=main.querySelector('.ax-court-receipt-slot');if(slot){slot.replaceChildren(p);wireCourtReceipt(slot);}else grid.before(p);}else{const nav=main.querySelector(':scope>.ax-section-tabs');if(nav)nav.after(p);else {const banner=main.querySelector(':scope>figure.axran-realm-banner');if(banner)banner.after(p);else main.prepend(p);}}}
document.addEventListener('click',event=>{const button=event.target?.closest?.('button');if(!button||button.disabled||typeof S==='undefined'||!S?.ruler||S.company||!button.closest('#main'))return;const tab=ui.tab,anchor=Array.from(button.attributes).filter(a=>a.name.startsWith('data-')).map(a=>[a.name,a.value]),state=S,turn=S.turn,before=resultSnapshot(),logBefore=S.log?.[0],label=(button.firstChild?.textContent||button.textContent||'Court action').trim().replace(/ /g,'').slice(0,100);universalInFlight=true;setTimeout(()=>{universalInFlight=false;if(S!==state||S.turn!==turn||S.company)return;const after=resultSnapshot(),logs=S.log||[],newCount=logBefore?logs.indexOf(logBefore):logs.length,spent=after.actions<before.actions;const changes=Object.keys(before).filter(k=>Number.isFinite(before[k])&&Number.isFinite(after[k])&&before[k]!==after[k]);if(!spent&&!changes.length&&newCount<=0)return;if(!label)return;const titles={gold:'Gold',actions:'Actions remaining',prestige:'Prestige',court:'Court favour',forces:'Forces',unrest:'Unrest',roads:'Road condition',patrol:'Patrols',safety:'Road safety',health:'Health',stress:'Stress'};const lines=newCount>0?logs.slice(0,Math.min(3,newCount)).map(x=>x.m).filter(Boolean):[];universalResult={state,turn,label,tab,anchor,changes:changes.map(k=>titles[k]+' '+(after[k]>before[k]?'+':'')+(after[k]-before[k])),lines};displayUniversalResult();},0);},true);

function wireCourtReceipt(slot){
 const result=slot.querySelector('.ax-court-result,.ax-universal-result,.ax-social-result');if(!result){slot.removeAttribute('tabindex');slot.removeAttribute('title');slot.onclick=null;return;}const full=result.innerText.split(String.fromCharCode(10)).map(x=>x.trim()).join(' · ').trim();slot.title=full;slot.tabIndex=0;slot.setAttribute('aria-label',full+'; activate for full receipt');
 const show=()=>{slot.querySelector('.ax-receipt-popover')?.remove();const detail=document.createElement('div');detail.className='ax-receipt-popover';detail.setAttribute('popover','auto');const close=document.createElement('button');close.type='button';close.className='small secondary';close.textContent='Close';close.style.cssText='display:block;margin:10px 0 0 auto';close.onclick=()=>detail.hidePopover?.();detail.append(document.createTextNode(full),close);detail.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();detail.hidePopover?.();}});slot.append(detail);detail.showPopover?.();close.focus({preventScroll:true});};
 slot.onclick=ev=>{if(ev.target.closest('.ax-receipt-popover'))return;show();};slot.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();show();}};
}
function compactLedger(main){
 if(!main)return;main.classList.remove('ax-compact-tabs');
 if(main.querySelector('.ax-compact-ledger'))return;
 if(['world','house','intrigue'].includes(ui.tab)&&main.querySelector(':scope>.ax-section-tabs')&&!main.querySelector(':scope>.event')){main.classList.add('ax-compact-tabs');return;}
 if(!['court','roads'].includes(ui.tab))return;
 const cards=[...main.children].filter(x=>x.matches('section.card')&&!x.matches('.event,.banner'));if(!cards.length)return;
 const ledger=document.createElement('div');ledger.className='ax-compact-ledger ax-compact-'+ui.tab;
 const left=document.createElement('div'),right=document.createElement('div');left.className=right.className='ax-compact-column';ledger.append(left,right);main.append(ledger);
 if(ui.tab==='roads'){const primary=cards.find(x=>x.querySelector('[data-road]'));if(primary)left.append(primary);for(const c of cards)if(c!==primary)right.append(c);return;}
 const action=cards.find(x=>x.classList.contains('ax-season-actions')),glance=cards.find(x=>x.classList.contains('ax-realm-glance')),guide=cards.find(x=>x.classList.contains('ax-season-guide')),offers=cards.find(x=>x.classList.contains('ax-pending-offers'));
 if(action)left.append(action);if(offers)right.append(offers);if(glance)right.append(glance);if(guide)right.append(guide);const event=main.querySelector(':scope>.event');if(event){const height=action?.getBoundingClientRect().height||0;if(height)event.style.setProperty('--ax-tray-height',Math.min(580,height)+'px');event.classList.add('ax-season-event-tray');left.prepend(event);if(action)action.hidden=true;}
 const secondary=cards.filter(c=>![action,glance,guide,offers].includes(c));if(!secondary.length)return;
 const detail=document.createElement('section');detail.className='card ax-court-details';const h=document.createElement('h2');h.textContent='Court records';detail.append(h);const nav=document.createElement('div');nav.className='ax-court-record-tabs';nav.setAttribute('aria-label','Court records');detail.append(nav);right.append(detail);let selected=ui.compactCourtDetail??null;
 const draw=()=>{for(const [i,c] of secondary.entries()){const on=selected===i;c.hidden=!on;nav.children[i].setAttribute('aria-expanded',String(on));nav.children[i].classList.toggle('ax-section-active',on);}};
 for(const [i,c] of secondary.entries()){const title=c.querySelector('h2,h3')?.textContent.trim()||'Court record';const b=document.createElement('button');b.type='button';b.className='small secondary';b.textContent=title;b.onclick=()=>{selected=selected===i?null:i;ui.compactCourtDetail=selected;draw();};nav.append(b);right.append(c);}draw();
}
function persistentRealmArt(){
 const tabs=document.getElementById('tabs'),main=document.getElementById('main');if(!tabs||!main)return;
 let strip=document.getElementById('ax-persistent-banner');if(!strip){strip=document.createElement('div');strip.id='ax-persistent-banner';strip.hidden=true;tabs.after(strip);}
 if(typeof S==='undefined'||!S?.ruler||S.company){strip.hidden=true;return;}
 const realm=BY_ID[S.home||KUL],api=globalThis.AXRAN_REALM_BANNERS;if(!realm||!api){strip.hidden=true;return;}
 // All illustrated realm screens use the header's own permanent art slot.
 const scenes={court:'council',council:'council',house:'house',roads:'roads',intrigue:'intrigue',diplomacy:'diplomacy',world:'council',realms:'diplomacy',map:'roads',chronicle:'house'};
 const scene=scenes[ui.tab]||'council',key=realm.id+'|'+scene;
 for(const old of main.querySelectorAll(':scope>figure.axran-realm-banner,:scope>.tabart'))old.remove();
 if(strip.dataset.artKey!==key||!strip.firstElementChild){strip.innerHTML=api.bannerHtml(realm,scene);strip.dataset.artKey=key;}
 if(ui.tab==='court'){for(const button of main.querySelectorAll('.ax-season-actions .actions button')){const detail=button.querySelector('small');if(detail)button.title=detail.textContent.trim();}}
 strip.hidden=!strip.firstElementChild;
}
const previous=render;render=function(){
 const result=previous.apply(this,arguments);
 if(typeof S==='undefined'||!S){persistentRealmArt();return result;}
 if(S.company){
 persistentRealmArt();
 const app=document.getElementById('ax-company-app'),body=app?.querySelector('.cc-content');
 if(body)makeJump(body,app,'cc-jump-nav');
 }else {
 decorateTabs();visibleRealmIdentity(document.getElementById('main'));
 document.getElementById('main')?.classList.remove('ax-tabbed-content');
 if(typeof ui!=='undefined'&&ui.tab==='court'){guideCourt(document.getElementById('main'));prioritizeAtGlance(document.getElementById('main'));}
 if(typeof ui!=='undefined'&&ui.tab==='realms')organizeRealmProfile(document.getElementById('main'));
 if(typeof ui!=='undefined'&&ui.tab==='chronicle')organizeChronicle(document.getElementById('main'));
 if(typeof ui!=='undefined'&&ui.tab==='council')ledgerCouncil(document.getElementById('main'));
 if(typeof ui!=='undefined'&&['world','house','intrigue'].includes(ui.tab)){
 const main=document.getElementById('main');if(main)makeJump(main,main,'ax-jump-nav');
 }
 prioritizeOffers(document.getElementById('main'));explainRoadActions(document.getElementById('main'));explainWorldPanels(document.getElementById('main'));organizeSocieties(document.getElementById('main'));organizeBestiaries(document.getElementById('main'));
 collapsibleInformation(document.getElementById('main'));compactLedger(document.getElementById('main'));displayUniversalResult();persistentRealmArt();
 }
 return result;
};
const touchNav=document.createElement('button');touchNav.type='button';touchNav.className='ax-touch-nav secondary';touchNav.textContent='↑ Navigation';touchNav.hidden=true;touchNav.setAttribute('aria-label','Return to game navigation');touchNav.onclick=()=>{document.querySelector('#tabs,.tabs')?.scrollIntoView({block:'start',behavior:'instant'});};document.body.append(touchNav);const navStyle=document.createElement('style');navStyle.textContent='@media(max-width:600px){body:has(.ax-touch-nav:not([hidden])){padding-bottom:64px}.ax-touch-nav:focus-visible{outline:3px solid #fff0bd;outline-offset:3px}.ax-touch-nav:not([hidden]){position:fixed;right:12px;bottom:12px;z-index:15;min-height:44px;box-shadow:0 2px 8px #0008;background:#ede1be;color:#421e26;border:1px solid #a37a40;font-weight:bold}#tabs button,.tabs button{min-height:40px}.ax-section-tabs button,.ax-card-collapse{min-height:36px}#main button.small:not(.ax-card-collapse){min-height:36px}#main select{min-height:40px}}';document.head.append(navStyle);const updateTouchNav=()=>{const nav=document.querySelector('#tabs,.tabs');const visible=nav&&nav.getClientRects().length&&nav.getBoundingClientRect().bottom<0&&window.innerWidth<=600&&document.querySelector('#menu10')?.hidden;touchNav.hidden=!visible;};addEventListener('scroll',updateTouchNav,{passive:true});addEventListener('resize',updateTouchNav);const observed=new MutationObserver(updateTouchNav);const main=document.getElementById('main');if(main)observed.observe(main,{childList:true});
// Canon-source nouns are presentation-only; state and mechanical ancestry remain untouched.
for(const [from,to] of [["Verin (City-state)","Verin"],["Great elk (megaloceros)","Great elk"],["Horse (charger)","Charger"],["Knights of the Black Oath (Kohlschwarz Riders)","Knights of the Black Oath"],["Noble Council (Ruled by council elected by members of nobility)","Noble council elected by the nobility"],["Shark products (skins, meat)","Shark skins and meat"],["Clothing (often for unusual shapes)","Clothing for unusual shapes"],["Mirrors (magical and non-magical alike)","Magical and ordinary mirrors"],["Arghastian cheese (in wheel and non-wheel forms)","Arghastian cheese in wheels and other forms"],["Meat (in both traditional and untraditional forms)","Traditional and unconventional meats"],["Hippogriffs (and related products)","Hippogriffs and related products"],["Goat related products (cheeses, fur)","Goat cheese and fur"],["Whales (and whale products)","Whales and whale products"],["puppets (magical and non-magical)","Magical and ordinary puppets"],["Honey (mundane, magical, hallucinogenic)","Ordinary, magical and hallucinogenic honey"],["Artisanal Tarot Decks (mundane and magical)","Ordinary and magical artisanal tarot decks"],["Acids (industrial, magical and alchemical uses)","Acids for industry, magic and alchemy"],["Crocodile (and parts)","Crocodiles and crocodile products"],["Aetherpowder (working name)","Aetherpowder"],["Exotic creature materials (pelts, scales, claws/teeth, venoms, etc.)","Exotic creature materials including pelts, scales, claws, teeth and venoms"],["anti-magic ore (highly controlled)","Strictly regulated anti-magic ore"],["Anti-magic ore (highly controlled)","Strictly regulated anti-magic ore"],["Awakened Animals (magic mirror in town awakens any animal that passes the ‘mirror test’)","Awakened animals; the town’s magical mirror awakens any animal that passes the mirror test"],["Cecaelias (in the river)","River-dwelling cecaelias"],["other races (trade quarter)","Other peoples in the trade quarter"],["Leshy’s (servant class)","Leshys of the servant class"],["Stylized Dragon outline holding a Crown (in white) on a black Flag","White stylized dragon outline holding a crown on a black flag"],["Xavik (nation of royal shapeshifters)","Xavik, the nation of royal shapeshifters"],["Halfling Food soup (actually a kind of magical mushroom pretending to scream)","Halfling food soup, featuring a magical mushroom that pretends to scream"],["Breaded fish within a pastry (Cod in a Cot)","Cod in a Cot, breaded fish within a pastry"],["Gnome Pie (Traditional and non-traditional)","Traditional and non-traditional gnome pie"],["Purple (Ula’s favourite colour)","Purple, Ula’s favourite colour"],["Hervana Yorem (winterhag changeling)","Hervana Yorem, winterhag changeling"],["Marifor the Meatful (transparent skinned human)","Marifor the Meatful, transparent-skinned"],["Helekan the Swift (Aasimar Kobold)","Helekan the Swift, aasimar kobold"],["Helga Gleamgander (Gnome)","Helga Gleamgander"],["Grimwald The Sangine (vampire)","Grimwald The Sangine"],["Mortimus Blackguard (drow)","Mortimus Blackguard"],["Greengut Mothflame (Ogre Ironcaster)","Greengut Mothflame, ironcaster"],["Yorrik of Rusted Blade (Dwarf bloodrager)","Yorrik of Rusted Blade, bloodrager"],["Arslan Galiev (dwarf, male)","Arslan Galiev"],["Riel Blade (Shabti)","Riel Blade"],["Elis Wogan (Elf)","Elis Wogan"],["Horgus Sunheart (werebat)","Horgus Sunheart"],["Carmen Boroi (Kitsune bladed scarf master)","Carmen Boroi, master of the bladed scarf"],["Gor of Gold (ensouled construct)","Gor of Gold"],["Gorgur of Sovereign Blood (Half-giant Sovereign Blooded Human male)","Gorgur of Sovereign Blood"],["Aelia Palama (Shabti)","Aelia Palama"],["Nevary Pawfoot (halfling)","Nevary Pawfoot"],["Tabris of Golden Gates (Shabti)","Tabris of Golden Gates"],["Duren Heartsworn (Vishkanya)","Duren Heartsworn"],["Jarmul Pureflame (human male)","Jarmul Pureflame"],["Doros Duhaven (human)","Doros Duhaven"],["Vivec Visek (Viskanya descended human)","Vivec Visek, of vishkanya descent"],["Kulrick Vergarten (Oread)","Kulrick Vergarten"],["Rodbertus el Solitario (Catfolk)","Rodbertus el Solitario"],["Carius Lucan (Hobgoblin)","Carius Lucan"],["Throst the Blue [Elf]","Throst the Blue"],["Drazan Kulak [Shabti]","Drazan Kulak"],["Albriede of House Matilde [Human]","Albriede of House Matilde"],["Ervig Stormbreath [Orc]","Ervig Stormbreath"],["Lann Catonius (Undead)","Lann Catonius"],["Snad (secured the Kobold vote)","Snad"],["Alessio Petrucci (Human)","Alessio Petrucci"],["Sava of the Unfixed Door (Fetchling)","Sava of the Unfixed Door"],["Sylvie of the Silver Register (Half-Elf)","Sylvie of the Silver Register"],["Nym Brassstep (Ratfolk)","Nym Brassstep"],["Horgus Sunheart (Werebat)","Horgus Sunheart"]])if(!AXRAN_DISPLAY_COPY.some(x=>x[0]===from))AXRAN_DISPLAY_COPY.push([from,to]);
function polishNamedCopy(node){
 if(!node)return;const clean=v=>{if(typeof v!=='string'||(!v.includes('(')&&!v.includes('[')))return v;return axranDisplayCopy(v);};
 const scan=(el)=>{if(el.nodeType===Node.TEXT_NODE){const v=clean(el.nodeValue);if(v!==el.nodeValue)el.nodeValue=v;return;}if(el.nodeType!==Node.ELEMENT_NODE||el.matches('script,style,textarea,input'))return;for(const a of ['title','alt','aria-label']){const v=el.getAttribute(a),n=clean(v);if(n!==v&&n!=null)el.setAttribute(a,n);}for(const n of el.childNodes)scan(n);};
 scan(node);
}
let namedCopyQueued=false;const repaintNamedCopy=()=>{if(namedCopyQueued)return;namedCopyQueued=true;requestAnimationFrame(()=>{namedCopyQueued=false;for(const x of document.querySelectorAll('#main,header.hero,#menu10,nav.tabs'))polishNamedCopy(x);});};
for(const x of document.querySelectorAll('#main,header.hero,#menu10,nav.tabs')){new MutationObserver(repaintNamedCopy).observe(x,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','alt','aria-label']});}
repaintNamedCopy();

if(typeof S!=='undefined'&&S?.ruler)render();
})();
