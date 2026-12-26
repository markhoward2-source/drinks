const CACHE='drinks-v25';
const FILES=["./", "index.html", "app.js", "quotes.js", "calc.js", "catalog.js", "tasting.js", "deco.css", "manifest.webmanifest", "glow-180.png", "glow-192.png", "glow-512.png", "limelight-latin-400.woff2", "jost-latin-400.woff2", "jost-latin-600.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
