/* Archived campaigns are separate from current localStorage autosave.
   IndexedDB transaction completion is the durability boundary, not request success.
   A failed migration leaves original keys untouched. No automatic archive pruning. */
(function(root){
'use strict';
const KEY='axran-court-slots-v11',OLD='axran-court-slots-v1',DB='axran-court-archives-v1',STORE='archive';
let db=null, mode='opening', warning='', cache=[], legacyReadFailed=false;
const order=a=>a.sort((a,b)=>(b.savedAt||0)-(a.savedAt||0));
function readLocal(){
 try {const raw=localStorage.getItem(KEY), old=raw===null?localStorage.getItem(OLD):null;
  const a=JSON.parse(root.AxranSaveCodec.unpack(raw??old)||'[]');
  if(!Array.isArray(a)||a.some(x=>!x||typeof x.id!=='string'||!x.data))throw Error('Invalid archive');
  legacyReadFailed=false;return {raw,old,slots:a};
 } catch(e){legacyReadFailed=true;return {raw:null,old:null,slots:[]};}
}
function open(){
 return new Promise((resolve,reject)=>{
  if(!root.indexedDB)return reject(Error('IndexedDB unavailable'));
  let finished=false;const req=indexedDB.open(DB,1);
  const fail=e=>{if(!finished){finished=true;reject(e)}};
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};
  req.onblocked=()=>fail(Error('Archive storage blocked'));
  req.onerror=()=>fail(req.error);
  req.onsuccess=()=>{if(finished){req.result.close();return}finished=true;resolve(req.result)};
  setTimeout(()=>fail(Error('Archive storage timed out')),4000);
 });
}
function change(fn){
 return new Promise((resolve,reject)=>{
  let tx,out; try{tx=db.transaction(STORE,'readwrite');const store=tx.objectStore(STORE),req=store.get('reigns');
   req.onsuccess=()=>{try{let record=req.result||{slots:[],migratedLegacy:false};out=fn(record);store.put(out,'reigns')}catch(e){try{tx.abort()}catch(_){}reject(e)}};
   tx.oncomplete=()=>resolve(out);
   tx.onerror=()=>reject(tx.error||Error('Archive save failed'));
   tx.onabort=()=>reject(tx.error||Error('Archive save aborted'));
  }catch(e){reject(e)}
 });
}
function merge(existing,incoming){
 const by=new Map(existing.map(x=>[x.id,x]));
 for(const x of incoming){if(!by.has(x.id)){by.set(x.id,x);continue}
  // A conflicting ID from another version must not overwrite either snapshot.
  if(JSON.stringify(by.get(x.id))===JSON.stringify(x))continue;
  let id=x.id+'-recovered',n=1;while(by.has(id)&&JSON.stringify({...x,id})!==JSON.stringify(by.get(id)))id=x.id+'-recovered-'+(++n);
  if(!by.has(id))by.set(id,{...x,id});
 }
 return order([...by.values()]);
}
function localCleanup(raw){
 if(raw===null)return;
 try{if(localStorage.getItem(KEY)===raw)localStorage.removeItem(KEY)}catch(_){}
}
const ready=(async()=>{
 const local=readLocal();cache=local.slots;
 try{
  db=await open();
  db.onversionchange=()=>{db.close();db=null;mode='unavailable';warning='Archived reign storage changed; reload before saving.'};
  const record=await change(r=>({...r,slots:merge(r.slots,local.raw!==null||!r.migratedLegacy?local.slots:[]),migratedLegacy:r.migratedLegacy||local.old!==null}));
  cache=record.slots; mode='indexeddb';localCleanup(local.raw);
  if(legacyReadFailed)warning='An older local archive could not be read; its stored data was retained.';
 }catch(e){if(db){db.close();db=null}mode='local';warning='Extended archive storage is unavailable. Local saves may run out of space; download reigns for safekeeping.';}
})();
let queue=Promise.resolve();
function mutate(fn){
 const work=queue.then(async()=>{
  await ready;
  if(mode==='indexeddb'){
   try{const record=await change(r=>({...r,slots:order(fn(r.slots.slice()))}));cache=record.slots;warning='';return true;}
   catch(e){warning='The archive could not be saved. Your existing reigns are unchanged. Download the current reign before switching.';return false;}
  }
  if(mode!=='local'||legacyReadFailed){warning='Archive storage cannot be read safely; no save was overwritten. Download the current reign.';return false;}
  const local=readLocal();if(legacyReadFailed)return false;
  const next=order(fn(local.slots.slice()));
  if(root.axWriteSaved(KEY,JSON.stringify(next))){cache=next;return true;}
  warning='Browser storage is full. Existing reigns are unchanged; download a reign or explicitly delete an old archive before switching.';return false;
 });
 queue=work.catch(()=>false);return work.catch(()=>false);
}
root.AxranArchive={ready,list:()=>cache.slice(),get mode(){return mode},get warning(){return warning},add:slot=>mutate(a=>merge(a,[slot])),remove:id=>mutate(a=>a.filter(x=>x.id!==id))};
})(globalThis);
