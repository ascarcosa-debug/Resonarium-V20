/* Morf · service worker. Guarda la app para usarla sin conexión.
   Al cambiar de versión, sube el número de CACHE y se limpian las copias viejas. */
const CACHE='morf-v22';
const ARCHIVOS=['./','index.html','manifest.webmanifest','privacy.html','terminos.html','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('morf-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 /* la página y el manifiesto: primero la red (para recibir actualizaciones), y si no hay red, la copia guardada */
 if(r.mode==='navigate'||u.pathname.endsWith('index.html')||u.pathname.endsWith('manifest.webmanifest')){
  e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(CACHE).then(ca=>ca.put(r,c));return x}).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{const c=y.clone();caches.open(CACHE).then(ca=>ca.put(r,c));return y})))});
