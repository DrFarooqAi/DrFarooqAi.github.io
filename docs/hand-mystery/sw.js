// Change the number when you update the page, so phones fetch the new version.
const V='hand-mystery-3',SHELL=['./','index.html','palm.js','reading.js','app.js','manifest.webmanifest','icon-192.png','icon-512.png','vendor/serif.woff2','vendor/sans400.woff2','vendor/sans600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hand-mystery-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;const r=await fetch(e.request);if(r.ok&&r.status===200)e.waitUntil(c.put(e.request,r.clone()));return r}))});
