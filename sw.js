
const prefix="floor-one-"+self.registration.scope+"-"
const key=prefix+"8b56572531790c6e"
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(key).then(c=>c.addAll(["./Play.html","./game.webmanifest","./keep.svg"])))})
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=="GET"||!url.href.startsWith(self.registration.scope))return
 const page=url.pathname.slice(new URL(self.registration.scope).pathname.length)
 if(["","index.html","Play.html","game.webmanifest","keep.svg"].includes(page)){
  const fallback="./"+(page.endsWith("svg")||page.endsWith("manifest")?page:"Play.html")
  e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match(fallback))))
 }
})
