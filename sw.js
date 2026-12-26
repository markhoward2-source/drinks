const CACHE='drinks-v40';
const FILES=["special-elite-latin-400-normal.woff2", "cormorant-garamond-latin-700-normal.woff2", "cormorant-garamond-latin-400-italic.woff2", "cormorant-garamond-latin-400-normal.woff2", "im-fell-english-latin-400-italic.woff2", "im-fell-english-latin-400-normal.woff2", "cinzel-latin-700-normal.woff2", "themes.js", "themes.css", "./", "index.html", "motion.css", "flourish.css", "flourish.js", "blueprint.css", "motion.js", "extras.js", "app.js", "quotes.js", "calc.js", "catalog.js", "tasting.js", "deco.css", "manifest.webmanifest", "glow-180.png", "glow-192.png", "glow-512.png", "limelight-latin-400.woff2", "jost-latin-400.woff2", "jost-latin-600.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
