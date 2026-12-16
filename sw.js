const name='daybloom-v2',urls=['./','./index.html','./style.css','./app.js','./foods.js','./DM.ttf','./logo.svg','./flow.webp','./boxing.webp','./meals.webp','./apple.png','./icon192.png','./icon512.png','./moves.js','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(caches.open(name).then(c=>c.addAll(urls.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith('daybloom-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==location.origin||!urls.some(path=>new URL(path,location.href).pathname===url.pathname))return;
 event.respondWith(caches.open(name).then(async c=>(await c.match(event.request,{ignoreSearch:true}))||fetch(event.request)));
});
