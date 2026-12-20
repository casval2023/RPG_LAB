const base=self.registration.scope, prefix='ashbell:'+base+':',version=prefix+'001.1';
const files=['index.html','manifest.webmanifest','icon192.png','icon512.png','maskable.png'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await c.addAll(files.map(x=>new Request(x,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 let url=e.request.url.split('?')[0];if(url===base)url=files[0];
 if(!files.includes(url))return;
 e.respondWith((async()=>{
 const c=await caches.open(version);
 try{
 const r=await fetch(url,{cache:'no-cache'});
 if(r.ok&&!r.redirected){try{await c.put(url,r.clone())}catch{}return r}
 return await c.match(url)||r
 }catch{return await c.match(url)||Response.error()}
 })());
});
