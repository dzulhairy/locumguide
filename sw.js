const CACHE="mcg-v3-2-20261224-nnj";
const ASSETS=["./","./index.html","./styles.css?v=20261212-workspace","./auth.js","./i18n.js","./scores.js","./normals.js","./app.js?v=20261212-labial","./npra-safety.js","./cases-respiratory.js","./cases-paeds-asthma.js","./cases-ent.js?v=20261212-vertigo","./cases-acute.js","./cases-derm1.js","./cases-derm2.js","./cases-msk.js","./cases-locum2.js","./cases-locum3.js?v=20261212-labial","./cases-review2026.js","./cases-pp5.js","./cases-eye.js","./counsel.js","./images.js","./derm-guide.js","./myhajj-engine.js?v=ed11-preview","./myhajj-ui.js?v=ed11-preview","./nnj-engine.js?v=20261224","./nnj-ui.js?v=20261224","./manifest.webmanifest","./icon.svg","./images/paeds-ear/aom.jpg","./images/paeds-ear/cerumen.jpg","./images/paeds-ear/ome.jpg","./images/paeds-ear/neonatal-otorrhoea.jpg","./images/derm/baby-ear-normal.svg","./images/derm/baby-ear-externa.svg","./images/derm/baby-ear-perforation.svg","./images/derm/baby-ear-mastoid.svg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener("activate",e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("mcg-")&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener("fetch",e=>{
  const req=e.request;
  // Only handle same-origin GET; let Google Forms / external guideline links go straight to the network.
  if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin) return;
  e.respondWith(fetch(req,{cache:"no-cache"}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return r}).catch(()=>caches.match(req,{ignoreSearch:false}).then(m=>m||caches.match(req,{ignoreSearch:true}))));
});
