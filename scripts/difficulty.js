(function(root){
'use strict';
const presets={
 story:{label:'Story',pressure:.75,initiative:.55,peril:.65},
 standard:{label:'Standard',pressure:1,initiative:1,peril:1},
 perilous:{label:'Perilous',pressure:1.4,initiative:1.5,peril:1.4}
};
const ranges={pressure:[.6,1.6,.05],initiative:[.4,1.8,.05],peril:[.5,1.6,.05]};
const fields={pressure:['Economic pressure','Maintenance and subsistence costs'],initiative:['Foreign court initiative','How frequently other rulers pursue outward politics'],peril:['War and crisis danger','Campaign odds, crisis thresholds and expedition danger']};
const normalize=x=>{const out={preset:Object.keys(presets).includes(x?.preset)?x.preset:'custom'};for(const [k,[min,max]] of Object.entries(ranges)){const n=Number(x?.[k]);out[k]=Number.isFinite(n)?Math.round(Math.max(min,Math.min(max,n))*100)/100:1}return out};
let selected=normalize({...presets.standard,preset:'standard'});
function read(w){const d=normalize(w?.settings?.difficulty||{...presets.standard,preset:'standard'}),i=Number(w?.settings?.initiative);if(Number.isFinite(i)&&i!==d.initiative){d.initiative=i;d.preset='custom'}return normalize(d)}
function apply(w,value){if(!w)return;w.settings=w.settings||{};const d=normalize(value);w.settings.difficulty=d;w.settings.initiative=d.initiative;return d}
function setPreset(k){selected=normalize(presets[k]?{...presets[k],preset:k}:selected);return selected}
function panel(value,compact=false){
 const d=normalize(value);return '<fieldset class="ax-difficulty"><legend>Difficulty</legend><label for="ax-difficulty-preset">Play style</label><select id="ax-difficulty-preset">'+Object.entries(presets).map(([k,v])=>'<option value="'+k+'"'+(d.preset===k?' selected':'')+'>'+v.label+'</option>').join('')+'<option value="custom"'+(d.preset==='custom'?' selected':'')+'>Custom</option></select><details'+(d.preset==='custom'?' open':'')+'><summary>Fine-tune difficulty</summary>'+Object.entries(fields).map(([k,v])=>'<label for="ax-difficulty-'+k+'"><b>'+v[0]+'</b> <output id="ax-difficulty-value-'+k+'">'+Math.round(d[k]*100)+'%</output><small>'+v[1]+'</small></label><input id="ax-difficulty-'+k+'" data-ax-difficulty="'+k+'" type="range" min="'+ranges[k][0]+'" max="'+ranges[k][1]+'" step="'+ranges[k][2]+'" value="'+d[k]+'">').join('')+'</details><p class="note">Story lowers costs and danger; Standard uses the base rules; Perilous increases both. Select a preset or fine-tune the three independent sliders. The world and its history remain the same.</p></fieldset>'
}
function bind(container,value,onChange){
 const root=container.querySelector('.ax-difficulty');if(!root)return;
 let d=normalize(value),preset=root.querySelector('#ax-difficulty-preset');
 function display(){preset.value=d.preset;for(const k of Object.keys(fields)){root.querySelector('#ax-difficulty-'+k).value=d[k];root.querySelector('#ax-difficulty-value-'+k).value=Math.round(d[k]*100)+'%'}}
 function commit(){selected=d;onChange?.(d);}
 preset.onchange=()=>{d=preset.value==='custom'?{...d,preset:'custom'}:normalize({...presets[preset.value],preset:preset.value});display();commit()}
 root.querySelectorAll('[data-ax-difficulty]').forEach(input=>{input.oninput=()=>{const k=input.dataset.axDifficulty;d=normalize({...d,[k]:Number(input.value),preset:'custom'});display()};input.onchange=commit});
}
const api={presets,normalize,read,apply,panel,bind,selection:()=>({...selected}),setPreset};
if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranDifficulty=api;
})(globalThis);
