self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// No offline caching: neither personnel data nor absence records are persisted by the worker.
self.addEventListener('fetch',()=>{});
