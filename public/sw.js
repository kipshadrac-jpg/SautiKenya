const CACHE="sauti-kenya-shell-v1";
const CORE=["/","/index.html","/styles.css","/blocks.css","/app.js","/article-blocks.js","/manifest.json","/icons/icon-192.svg","/icons/icon-512.svg","/icons/icon-maskable.svg"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{const req=event.request,url=new URL(req.url);if(req.method!=="GET"||url.origin!==self.location.origin)return;
if(url.pathname.startsWith("/api/admin/"))return;
if(url.pathname==="/api/stories"||url.pathname==="/api/headlines"){event.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req).then(cached=>cached||new Response("[]",{headers:{"Content-Type":"application/json"}}))));return}
if(req.mode==="navigate"){event.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req).then(cached=>cached||caches.match("/index.html"))));return}
event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res})))});
