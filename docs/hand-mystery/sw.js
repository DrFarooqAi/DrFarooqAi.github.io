/*! The Hand Mystery (c) 2026 Dr. Muhammad Farooq. All rights reserved. */
// Change the number when you update the page, so phones fetch the new version.
const V='hand-mystery-13',SHELL=['./','index.html','palm.js','reading.js','app.js','manifest.webmanifest','icon-192.png','hand.webp','icon-512.png','vendor/serif.woff2','vendor/sans400.woff2','vendor/sans600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hand-mystery-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// The page itself: newest first, saved copy when offline. The big hand reader: saved copy first.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{const get=async o=>{const r=await fetch(e.request,o);if(r.status===200)e.waitUntil(c.put(e.request,r.clone()));return r},old=()=>c.match(e.request,{ignoreSearch:true});
  if(u.pathname.includes('/vendor/'))return await old()||get();
  try{return await get({cache:'no-cache'})}catch(x){const h=await old();if(h)return h;throw x}}))});
