// Speichert alle Einträge dauerhaft auf diesem Gerät und gibt Dateien an das Teilen-Menü weiter.
{
const KEY='arbeitszeit-daten';
const read=()=>JSON.parse(localStorage.getItem(KEY)||'{}');
const subs=new Set(),fire=()=>subs.forEach(f=>f());
const write=f=>{const s=read();f(s);localStorage.setItem(KEY,JSON.stringify(s));fire()};
const snap=(s,p)=>({id:p.split('/').pop(),exists:p in s,data:()=>s[p],metadata:{fromCache:false}});
const listen=make=>(next,err)=>{const f=()=>{let v;try{v=make(read())}catch(e){subs.delete(f);err?.(e);return}next(v)};subs.add(f);queueMicrotask(f);return()=>subs.delete(f)};
const db={
  doc:p=>({set:async v=>write(s=>{s[p]=v}),delete:async()=>write(s=>{delete s[p]}),onSnapshot:listen(s=>snap(s,p))}),
  collection:c=>({onSnapshot:listen(s=>({docs:Object.keys(s).filter(k=>k.startsWith(c+'/')).map(k=>snap(s,k)),metadata:{fromCache:false}}))})
};
const TYPE={pdf:'application/pdf',json:'application/json'};
const downloads={async save({filename,data}){
  const file=new File([data],filename,{type:TYPE[filename.split('.').pop()]});
  const touch=navigator.maxTouchPoints>0;
  if(touch&&navigator.canShare?.({files:[file]})){
    try{await navigator.share({files:[file]});return{status:'saved'}}
    catch(e){if(e.name==='AbortError')throw{code:'declined'};if(e.name!=='NotAllowedError')throw e}
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=filename;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  return{status:'saved'};
}};
window.appSpeicher={use:async n=>({db,downloads})[n]??null};
addEventListener('storage',e=>{if(e.key===KEY)fire()});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

// Sicherung: Datei erstellen und wieder einlesen
const T=/^([01]\d|2[0-3]):[0-5]\d$/,D=/^monate\/\d{4}-(0[1-9]|1[0-2])\/tage\/(0[1-9]|[12]\d|3[01])$/;
window.sicherung={
  save:()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return downloads.save({filename:`Arbeitszeit-Sicherung-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}.json`,data:JSON.stringify({app:'arbeitszeit',daten:read()})})},
  load:async file=>{
    const j=JSON.parse(await file.text());if(j?.app!=='arbeitszeit'||!j.daten)throw 0;
    const neu={};let n=0;
    for(const[k,v]of Object.entries(j.daten)){
      if(D.test(k)){const o={};for(const f of['a1','e1','a2','e2'])if(T.test(v?.[f]))o[f]=v[f];if(Object.keys(o).length){neu[k]=o;n++}}
      else if(k==='einstellungen/druck'&&typeof v?.name==='string')neu[k]={name:v.name.slice(0,80)};
      else if(/^unterschriften\/\d{4}-\d\d$/.test(k)&&/^\d{4}-\d\d-\d\d$/.test(v?.datum)&&Array.isArray(v?.striche)&&v.striche.every(l=>/^\d{1,4}( \d{1,4})+$/.test(l)))neu[k]={striche:v.striche,datum:v.datum};
    }
    write(s=>Object.assign(s,neu));return n;
  }
};
}
