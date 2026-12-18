// Para publicar una versión nueva, cambia el número de V.
const V='patrimonio-7',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return; // los cambios de divisa van siempre a la red
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(key,c)))}return r});
  // página: red primero para recibir mejoras; resto: copia guardada primero
  e.respondWith(e.request.mode==='navigate'?net().catch(()=>caches.match(key)):caches.match(key).then(r=>r||net()));
});
