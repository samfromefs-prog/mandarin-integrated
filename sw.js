const CACHE='mandarin-v2.2.1';
const SHELL=['./','./index.html','./manifest.json','./icon.png','./icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('mandarin-integrated')||k.startsWith('mandarin-spiral-')||/^mandarin-v\d/.test(k))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url),scope=new URL(self.registration.scope);if(e.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(CACHE);const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;if(e.request.mode==='navigate'){const home=await c.match('./index.html');if(home)return home;}return new Response('Resource unavailable offline.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}));});
