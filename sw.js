// Hält die App offline bereit und holt neue Fassungen im Hintergrund.
const C='arbeitszeit-6',F=['./','index.html','speicher.js','jspdf.umd.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const net=caches.open(C).then(c=>fetch(e.request).then(r=>{if(r.ok&&!r.redirected)c.put(e.request,r.clone());return r}));
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||net));
});
