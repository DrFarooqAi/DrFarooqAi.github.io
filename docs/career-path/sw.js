const PREFIX='career-path-',CACHE=PREFIX+'v1';
const FILES=['./','manifest.webmanifest','icons.css','icon-192.png','icon-512.png','fonts/inter.woff2','fonts/jakarta.woff2','fonts/fa-solid-900.woff2','fonts/fa-regular-400.woff2','fonts/fa-brands-400.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
// Only clear this app's old caches: other apps share the same domain
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const net=()=>fetch(r).then(a=>{if(a.ok){const c=a.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(r,c)).catch(()=>{}))}return a});
  // Page: newest first, saved copy when offline. Fonts and icons: saved copy first.
  e.respondWith(r.mode==='navigate'
    ?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./')))
    :caches.match(r).then(m=>m||net()));
});
