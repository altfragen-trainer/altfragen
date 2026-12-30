// Seiten und (verschluesselte) Daten offline bereitstellen. Bei neuem Inhalt CS und CB (auch CB in index.html/Start.html) erhoehen.
const CS='altfragen-seiten-v10',CB='altfragen-daten-v8';
const SHELL=["index.html", "Start.html", "Altfragen_Tag1_Chemie_mit_Kommentaren.html", "Altfragen_Tag2_Biologie_mit_Kommentaren.html", "Altfragen_Tag3_Physik_mit_Kommentaren.html", "Altfragen_Tag4_Analytik_mit_Kommentaren.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CS).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('altfragen-')&&k!==CS&&k!==CB)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET'||u.pathname.endsWith('/sw.js'))return;
  if(u.pathname.endsWith('.bin')){if(e.request.cache==='no-store')return;
    return e.respondWith((async()=>{const c=await caches.open(CB),h=await c.match(u.pathname);if(h)return h;const r=await fetch(e.request);if(r.ok)e.waitUntil(c.put(u.pathname,r.clone()).catch(()=>{}));return r})())}
  e.respondWith((async()=>{const p=u.pathname.endsWith('/')?'index.html':u.pathname;const c=await caches.open(CS);return await c.match(p)||fetch(e.request)})())});
