const realFetch=self.fetch.bind(self),realAdd=self.addEventListener.bind(self);
async function cached(t){const c=await caches.open("app-v1");const n=await c.match(t.request);return n||realFetch(t.request);}
realAdd("fetch",t=>{t.respondWith(cached(t))});
realAdd("activate",()=>{self.clients.claim()});
