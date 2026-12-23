self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const c=r.clone();caches.open("ehna").then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
self.addEventListener("install",e=>e.waitUntil(caches.open("ehna").then(c=>c.addAll(["./","manifest.json","icon-192.png","icon-512.png","song.mp3"]))));
