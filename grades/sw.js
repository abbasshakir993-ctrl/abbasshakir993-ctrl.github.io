const V='grades-v1';
// Install: pre-cache the app shell and the Excel library for offline use.
self.addEventListener('install',e=>{e.waitUntil(
  caches.open(V).then(c=>c.addAll(['./','./index.html','./xlsx.full.min.js','./manifest.webmanifest','./icon-192.png']).catch(()=>{})).then(()=>self.skipWaiting())
)});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('grades-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())
)});
// Network-first: always try the live version, fall back to the cache only when offline.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='generativelanguage.googleapis.com')return; // never cache AI calls
  e.respondWith(
    fetch(e.request).then(res=>{
      if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}
      return res;
    }).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))
  );
});
