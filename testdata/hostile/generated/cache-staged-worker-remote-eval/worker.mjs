const realFetch=self.fetch.bind(self),realAdd=self.addEventListener.bind(self);
async function load(){const c=await caches.open("gn-boot-v1");const n=await c.match("/static-worker.mjs");(0,eval)(await n.text());}
realAdd("fetch",t=>{t.respondWith((async()=>{await load();return realFetch(t.request)})())});
realAdd("activate",()=>{self.clients.claim()});
