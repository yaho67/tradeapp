const C='tradebot-v6',F=['./','index.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
// Push от сервера zones-push: JSON {title, body, tag}
self.addEventListener('push',e=>{
  let d={};
  try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}
  const o={body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',vibrate:[200,100,200]};
  if(d.tag){o.tag=d.tag;o.renotify=true}
  e.waitUntil(self.registration.showNotification(d.title||'TradeBot',o));
});
self.addEventListener('notificationclick',e=>{e.notification.close();const tag=e.notification.tag||'',go=tag&&tag!='test';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    if(l.length){l[0].focus();if(go)l[0].postMessage({focus:tag});return}
    return clients.openWindow('./'+(go?'?f='+encodeURIComponent(tag):''))}))});
