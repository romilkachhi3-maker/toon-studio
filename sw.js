const C='toon-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json']))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.origin===location.origin&&e.request.method==='GET'&&!/\/(jobs|files)\//.test(u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
