const C="kirana-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./manifest.webmanifest"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
// Internet dulu, cache saat offline. Permintaan ke situs lain (GitHub API) tidak disimpan.
self.addEventListener("fetch",e=>{let r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;e.respondWith(fetch(r).then(x=>{if(x.ok){let y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
