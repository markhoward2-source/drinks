const CACHE='drinks-v43';
const FILES=["alfa-slab-one-latin-400-normal.woff2", "archivo-black-latin-400-normal.woff2", "righteous-latin-400-normal.woff2", "oswald-latin-700-normal.woff2", "oswald-latin-400-normal.woff2", "zen-old-mincho-latin-700-normal.woff2", "zen-old-mincho-latin-400-normal.woff2", "work-sans-latin-700-normal.woff2", "work-sans-latin-400-normal.woff2", "bodoni-moda-latin-700-normal.woff2", "special-elite-latin-400-normal.woff2", "cormorant-garamond-latin-700-normal.woff2", "cormorant-garamond-latin-400-italic.woff2", "cormorant-garamond-latin-400-normal.woff2", "im-fell-english-latin-400-italic.woff2", "im-fell-english-latin-400-normal.woff2", "cinzel-latin-700-normal.woff2", "themes.js", "themes.css", "./", "index.html", "motion.css", "flourish.css", "flourish.js", "art-more.js", "eggs.js", "blueprint.css", "motion.js", "extras.js", "app.js", "quotes.js", "calc.js", "catalog.js", "tasting.js", "deco.css", "manifest.webmanifest", "glow-180.png", "glow-192.png", "glow-512.png", "limelight-latin-400.woff2", "jost-latin-400.woff2", "jost-latin-600.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
