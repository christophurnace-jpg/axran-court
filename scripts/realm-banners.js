/* Axran realm banners. Presentation only: no world state, geography, portraits,
 * political polygons or source data are edited. Country symbol/colour strings
 * are read from the existing country records, not copied or reinterpreted. */
(function(root){
'use strict';
const PREFIX='assets/realm-banners/';
const sceneNames=Object.freeze({council:'Council',house:'House and succession',roads:'Roads and travel',intrigue:'Intrigue',diplomacy:'Diplomacy',faith:'Faith'});
const sceneAliases=Object.freeze({court:'council',succession:'house',travel:'roads',orders:'council'});
const local=Object.freeze({
 "oprana-nation-under-songs":{setting:"oprana",title:{"council": "The court of the Ten Houses", "house": "Houses and disputed crown", "roads": "Roads beneath the songs", "intrigue": "Intrigue among the Ten Houses", "diplomacy": "Envoys of Oprana"}},
 "zwergerkin-free-holds":{setting:"zwergerkin",title:{"council": "Council of the Free Holds", "house": "Houses and elected crown", "roads": "Roads of the Free Holds", "intrigue": "Debates and intrigues", "diplomacy": "Envoys of the Free Holds"}},
 "the-ugsr":{setting:"ugsr",title:{"council": "The Gobbo Father’s court", "house": "The ruling household", "roads": "Roads of the UGSR", "intrigue": "Intrigue in Gobopaloozagrad", "diplomacy": "Envoys of the UGSR"}},
 "veth-territories-the-twilight-fleet":{setting:"veth",title:{"council": "The Chief’s fleet", "house": "Household and chiefship", "roads": "Routes of the Twilight Fleet", "intrigue": "Whispers among the fleet", "diplomacy": "Envoys of the Veth Territories"}},
 "the-kingdom-of-skarr-shee":{setting:"skarr-shee",title:{"council": "The court of King Gribbit", "house": "Royal household and succession", "roads": "Ways of Skarr-Shee", "intrigue": "Court intrigues of Skarr-Shee", "diplomacy": "Envoys of Skarr-Shee"}},
 "sabrans-end":{setting:"sabrans-end",title:{"council": "The Ascension Council", "house": "Orders and succession", "roads": "Roads of Sabran’s End", "intrigue": "Intrigues of the orders", "diplomacy": "Envoys to the Ascension Council"}},
 "tarwell-the-wheat-kingdom":{setting:"tarwell",title:{"council": "The court of Tarkalar", "house": "The inherited name", "roads": "Roads through the Wheat Kingdom", "intrigue": "Whispers among the bakers", "diplomacy": "Envoys of the Wheat Kingdom"}},
 "snowmore-winter-fae-court":{setting:"snowmore",title:{"council": "The Crimson Queen’s court", "house": "The household of Castle Norn", "roads": "Roads of Snowmore", "intrigue": "Intrigue at Castle Norn", "diplomacy": "Winter court envoys"}},
 "vrana-the-crow-lords":{setting:"vrana",title:{"council": "Council of the Murder Lords", "house": "Towers and charter", "roads": "Roads and crossings of Vrana", "intrigue": "Arcane intrigues", "diplomacy": "Envoys of the Crow Lords"}},
 "fall-court":{setting:"fall-court",title:{"council": "The court of Lord British", "house": "The White Castle household", "roads": "Roads of the autumn court", "intrigue": "Autumn court intrigues", "diplomacy": "Envoys to the White Castle"}},
 "yin-boare-summer-fae-court":{setting:"yin-boare",title:{"council": "The summer court", "house": "The house of the Glaistag", "roads": "Sacred roads of Arveng", "intrigue": "Whispers in the sacred grove", "diplomacy": "Summer court envoys"}},
 "avalon-spring-fae-court":{setting:"avalon",title:{"council": "Gabriel’s spring court", "house": "Gabriel’s household", "roads": "Ways of Avalon", "intrigue": "Spring court intrigues", "diplomacy": "Envoys to Gabriel"}},
 'sehlen-fortress-of-the-dragon':{setting:'sehlen',title:{council:'Council of the Waywalkers',house:'The order and its succession',roads:'Roads and crossings of Sehlen',intrigue:'Whispers at Fortress Sehlen',diplomacy:'Envoys of the Waywalkers'}},
 'new-aluzare-the-elemental-revolution':{setting:'aluzare',title:{council:'Court of New Aluzare',house:'Office and succession',roads:'Roads of New Aluzare',intrigue:'Intrigue among the industrialists',diplomacy:'Commerce and diplomacy'}},
 'kulvarian-bastion':{setting:'bastion',title:{council:'Council of the knightly orders',house:'House and elected succession',roads:'Roads of the Bastion',intrigue:'Whispers among the orders',diplomacy:'Envoys and alliances'}},
 'chamma-land-of-the-white-death':{setting:'chamma',title:{council:'The court of the White Death',house:'The dragon and his hoard',roads:'Roads of Chamma',intrigue:'Whispers in the lair',diplomacy:'Petitions and envoys'}},
 'greimat-the-sun-empire':{setting:'griemat',title:{council:'The solar court',house:'Imperial house and succession',roads:'Roads of Griemat',intrigue:'Intrigue in the Sun Empire',diplomacy:'Imperial envoys and alliances'}}
});
const completeScenes=['council','house','roads','intrigue','diplomacy'];
const directScenes={"oprana":completeScenes,"zwergerkin":completeScenes,"ugsr":completeScenes,"veth":completeScenes,"skarr-shee":completeScenes,"sabrans-end":completeScenes,"tarwell":completeScenes,"snowmore":completeScenes,"vrana":completeScenes,"fall-court":completeScenes,"yin-boare":completeScenes,"avalon":completeScenes,aluzare:completeScenes,sehlen:completeScenes,bastion:completeScenes,chamma:completeScenes,griemat:completeScenes};
const colorTable=Object.freeze({
 'sky blue':'#72a4c5','light blue':'#87afc7','ice blue':'#9cc0d1','navy blue':'#253c69','dark blue':'#30436f','midnight blue':'#292d4e',
 'off white':'#e8ddc3','snow white':'#f6f3e9','forest green':'#395642','bright green':'#548e48','dark green':'#31523d',
 'burning gold':'#b98331','golden yellow':'#cba543','dark red':'#712a32','crimson red':'#9f3440','coal black':'#333136','dark grey':'#53565a','dark gray':'#53565a','light yellow':'#e5d185',
 'black':'#343238','white':'#f0e9d8','red':'#9e3e45','blue':'#3c669b','green':'#487a50','purple':'#76538a','violet':'#78549b','gold':'#c5a04c','silver':'#bcc5c8',
 'yellow':'#d8b64d','orange':'#c87840','brown':'#76523f','grey':'#85878a','gray':'#85878a','pink':'#c47d9f','bronze':'#a8764e','copper':'#b77050','teal':'#377e78','crimson':'#a03949'
});
const esc=x=>String(x??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function parseColors(text){
 text=String(text??'').toLowerCase().replace(/[-–—]/g,' ');
 if(!text.trim()||/^none\b|^unknown\b|^formerly\b|^no set\b/.test(text.trim()))return [];
 const re=new RegExp('\\b('+Object.keys(colorTable).sort((a,b)=>b.length-a.length).join('|')+')\\b','g');
 let colors=[],m;while((m=re.exec(text))){const c=colorTable[m[1]];if(!colors.includes(c))colors.push(c);}
 return colors.slice(0,4);
}
function luminance(hex){
 const n=hex.substring(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4));
 return .2126*n[0]+.7152*n[1]+.0722*n[2];
}
function readableAccent(palette){
 const base=palette[0]||'#5e5143', L=luminance(base);
 const dark='#17171b',light='#fff3d6', ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
 return ratio(L,luminance(dark))>=ratio(L,luminance(light))?dark:light;
}
function ground(id,symbol){
 const s=String(symbol||'').toLowerCase();
 if(id==='sehlen-fortress-of-the-dragon'&&s.includes('24-point')&&s.includes('compass'))return 'sehlen-compass';
 if(id==='new-aluzare-the-elemental-revolution'&&s.includes('cog'))return 'aluzare-cog';
 if(id==='kulvarian-bastion'&&s.includes('sword'))return 'bastion-sword';
 if(id==='chamma-land-of-the-white-death'&&s.includes('eye'))return 'chamma-eye';
 if(id==='greimat-the-sun-empire'&&s.includes('sun'))return 'griemat-sun';
 return null;
}
function choose(realm,tab){
 realm=realm||{}; const id=String(realm.id||'');const scene=sceneAliases[tab]||tab;
 if(!Object.hasOwn(sceneNames,scene))return null;
 const info=local[id],palette=parseColors(realm.colours),flag=root.AXRAN_ART?.flag?.(id)||null;
 const direct=!!(info&&directScenes[info.setting]?.includes(scene));
 const legacySetting=info&&['aluzare','bastion','chamma','griemat','sehlen'].includes(info.setting);
 const family=(!direct&&!legacySetting)?root.AXRAN_BANNER_FAMILIES?.choose(realm,scene):null;
 const emblem=!flag?ground(id,realm.symbol):null;
 // Country list text is surfaced as written; do not generate invented crests.
 return {id,name:String(realm.name||'Unknown realm'),scene,title:family?.sceneryOnly?'Landscape':info?.title?.[scene]||sceneNames[scene],art:direct?PREFIX+info.setting+'-'+scene+'.jpg':family?.art||PREFIX+'scene-'+scene+'.jpg',direct,setting:legacySetting?PREFIX+'setting-'+info.setting+'.jpg':family?.setting||PREFIX+'setting-general.jpg',family,palette,accent:palette[0]||'#5e5143',ink:readableAccent(palette),flag,emblem,heraldry:String(realm.symbol||'').trim(),colors:String(realm.colours||'').trim(),government:String(realm.government||'').trim(),specific:!!info};
}
function bannerHtml(realm,tab){
 const d=choose(realm,tab);if(!d)return '';
 // Asset names are fixed manifest paths. Reject unexpected external or HTML
 // content from flag registry before interpolating URL into markup.
 const safeFlag=d.flag&&/^assets\/[a-zA-Z0-9._/-]+$/.test(d.flag)?d.flag:null;
 const emblem=safeFlag?'<img class="rb-emblem" src="'+esc(safeFlag)+'" alt="'+esc(d.name+' flag')+'">':d.emblem?'<img class="rb-emblem rb-symbol" src="'+PREFIX+'symbol-'+d.emblem+'.svg" alt="'+esc(d.heraldry)+' (stylized illustration)">' :'';
 const bars=d.palette.map(c=>'<i class="rb-swatch" style="background:'+c+'" aria-hidden="true"></i>').join('');
 const label=d.name+' · '+d.title;
 const meta=d.heraldry?(' title="'+esc(d.heraldry)+'"'):'';
 return '<figure class="axran-realm-banner'+(d.specific?' rb-specific':'')+(d.direct?' rb-direct':'')+(d.family?' rb-family rb-family-'+d.family.family+(d.family.manuscript?' rb-manuscript':'')+(d.family.sceneryOnly?' rb-scenery-only':''):'')+'" style="--rb-accent:'+d.accent+';--rb-ink:'+d.ink+';" aria-label="'+esc(label)+'">'+
 (d.direct||d.family?.sceneryOnly?'':'<div class="rb-setting'+(d.family?.exact?' rb-source-setting':'')+'"'+(d.family?' title="'+esc(d.family.description)+'"':'')+' style="background-image:url(&quot;'+d.setting+'&quot;)" aria-hidden="true"></div>')+
 '<div class="rb-scene" style="background-image:url(&quot;'+d.art+'&quot;)" aria-hidden="true"></div>'+
 '<div class="rb-titleband"><div class="rb-identity"'+meta+'>'+emblem+
 '<div class="rb-copy"><strong>'+esc(d.name)+'</strong><small>'+esc(d.title)+'</small></div></div><div class="rb-colorbars" title="'+esc(d.colors||'No documented national colours')+'">'+bars+'</div></div></figure>';
}
root.AXRAN_REALM_BANNERS=Object.freeze({choose,bannerHtml,parseColors});
})(typeof window!=='undefined'?window:globalThis);
