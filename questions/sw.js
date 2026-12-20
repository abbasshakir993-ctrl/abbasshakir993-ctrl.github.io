const V='questions-v30';
// Install: pre-cache the shell for offline use, then take over immediately.
self.addEventListener('install',e=>{e.waitUntil(
  caches.open(V).then(c=>c.addAll(['./','./index.html']).catch(()=>{})).then(()=>self.skipWaiting())
)});
// Activate: drop every old cache, then control all open pages.
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())
)});
// Network-first for EVERYTHING: always try the live version, fall back to cache only when offline.
// This can never serve a stale page while online, so a bad deploy can never brick the app.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='generativelanguage.googleapis.com')return; // never touch AI calls
  e.respondWith(
    fetch(e.request).then(res=>{
      if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}
      return res;
    }).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))
  );
});
