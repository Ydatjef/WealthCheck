const CACHE='wealthcheck-7de9ae4bc4';
const SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','logo-seal.png','table.jpg','env-back.webp','env-pocket.webp','env-flap.webp','env-flapin.webp','seal.webp','seal-T.webp','seal-B.webp','letter.webp','grain.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
  // network first for the app page, cache first for everything else
  if(e.request.mode==='navigate'){e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&(u.origin===location.origin||/jsdelivr|gstatic|googleapis/.test(u.hostname))){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})));
});
self.addEventListener('push',e=>{
  let d={title:'WealthCheck',body:''};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'WealthCheck',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'wealthcheck'}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(ws=>ws.length?ws[0].focus():clients.openWindow('./')))});
