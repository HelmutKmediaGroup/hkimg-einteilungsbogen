/* HKIMG Einteilungsbogen – Offline-Cache. Version 245cd2f3 */
const CACHE="hkimg-einteilung-245cd2f3";
const FILES=["index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon-64.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
// Beim Aufräumen nur eigene Caches löschen: andere HKIMG-Apps (z. B. Vektor-Converter) laufen auf derselben Domain
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("hkimg-einteilung-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  // Seite: erst Netz (für Updates), sonst Cache. Dateien: erst Cache.
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html")));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));
});
