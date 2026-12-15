const cacheName='qianlong-pocket-shell-1';
const entry=new URL('index.html',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 const response=await fetch(entry,{cache:'reload'});
 if(!response.ok||!(await response.clone().text()).includes('pocket-canon-v1')) throw Error('首页未就绪');
 await cache.put(entry,response);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.mode!=='navigate'||url.origin!==location.origin||![new URL('./',entry).pathname,new URL(entry).pathname].includes(url.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  const local=await cache.match(entry);
  return local||fetch(event.request);
 })());
});