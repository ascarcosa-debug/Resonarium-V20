/* Morf · service worker. Guarda la app para usarla sin conexión.
   Al cambiar de versión, sube el número de CACHE y se limpian las copias viejas. */
const CACHE='morf-v23';
const ARCHIVOS=['./','index.html','manifest.webmanifest','privacy.html','terminos.html','icon-192.png','icon-512.png','maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('morf-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 /* todo va primero a la red (así llegan las actualizaciones, la portada y sus imágenes) y, sin conexión, se usa la copia guardada */
 e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(CACHE).then(ca=>ca.put(r,c))}return x}).catch(()=>caches.match(r).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
