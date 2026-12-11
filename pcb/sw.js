// PCB-Werkstatt Service Worker – Version 202612110839
const CACHE='pcbw-202612110839';
const SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('pcbw-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin){if(u.pathname.endsWith('version.json'))return;
  if(e.request.mode==='navigate'||u.pathname.endsWith('/index.html')){e.respondWith(Promise.race([fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put('index.html',c));}return r;}),new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>caches.open(CACHE).then(c=>c.match('index.html'))));return;}
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match('index.html')))));return;}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('pcbw-fonts').then(c=>c.match(e.request).then(r=>{const f=fetch(e.request).then(res=>{c.put(e.request,res.clone());return res;}).catch(()=>r);return r||f;})));}});
