
/* Reversible compact local saves. Raw v1 saves are still readable; a new key
   keeps the original Christmas build's old save intact for rollback. */
(function(root){
'use strict';
const RESET=65535,PFX='AXL1:';
function pack(raw){
 if(raw.length<80000||typeof TextEncoder==='undefined'||typeof btoa!=='function')return raw;
 const bytes=new TextEncoder().encode(raw),dict=new Map(),codes=[];let next=256,w=String.fromCharCode(bytes[0]);
 for(let i=1;i<bytes.length;i++){
  const c=String.fromCharCode(bytes[i]),k=w+c;
  if(dict.has(k)){w=k;continue}
  codes.push(w.length===1?w.charCodeAt(0):dict.get(w));
  if(next<RESET)dict.set(k,next++);else{codes.push(RESET);dict.clear();next=256}
  w=c;
 }
 if(w)codes.push(w.length===1?w.charCodeAt(0):dict.get(w));
 let bin='',chunk=[];
 for(const n of codes){chunk.push(n>>8,n&255);if(chunk.length>=16384){bin+=String.fromCharCode(...chunk);chunk=[]}}
 if(chunk.length)bin+=String.fromCharCode(...chunk);
 const packed=PFX+btoa(bin);return packed.length<raw.length?packed:raw;
}
function unpack(raw){
 if(!raw||!raw.startsWith(PFX))return raw;
 const data=atob(raw.slice(PFX.length));if(data.length%2)throw Error('Truncated compressed save');
 let dict=[],next=256,prev=null,out=[];
 for(let i=0;i<data.length;i+=2){
  const code=(data.charCodeAt(i)<<8)|data.charCodeAt(i+1);
  if(code===RESET){dict=[];next=256;prev=null;continue}
  let str=code<256?String.fromCharCode(code):dict[code];
  if(str===undefined&&code===next&&prev)str=prev+prev[0];
  if(str===undefined)throw Error('Corrupt compressed save');
  out.push(str);
  if(prev&&next<RESET)dict[next++]=prev+str[0];
  prev=str;
 }
 const bytes=out.join(''),arr=new Uint8Array(bytes.length);for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i);
 return new TextDecoder('utf-8',{fatal:true}).decode(arr);
}
root.AxranSaveCodec={pack,unpack};
root.axSaveError='';
root.axReadSaved=(key,legacy)=>{const x=localStorage.getItem(key)??(legacy?localStorage.getItem(legacy):null);return unpack(x)};
root.axWriteSaved=(key,raw)=>{
 const isSlots=key.includes('slots');
 const write=value=>{localStorage.setItem(key,value);root.axSaveError='';return true;};
 try{return write(isSlots?pack(raw):raw)}catch(e){
  // Keep ordinary autosaves fast; compress losslessly whenever quota is tight.
  try{
   if(!isSlots)return write(pack(raw));
   // An existing raw autosave can occupy nearly the entire browser quota by itself.
   // Compact that same save in place, never delete it or another reign to make room.
   const autoKey=key.replace('-slots-','-save-'),auto=localStorage.getItem(autoKey);
   if(auto&&!auto.startsWith(PFX)){
    const compact=pack(auto);
    if(compact.length<auto.length&&unpack(compact)===auto)localStorage.setItem(autoKey,compact);
   }
   return write(pack(raw));
  }catch(_){}
  root.axSaveError='Browser storage is full or unavailable. Download a save file from the Game menu before closing it.';return false;
 }
};
})(globalThis);

