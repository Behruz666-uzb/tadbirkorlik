/* Fizika darsliklari uchun oflayn rejim (faqat fizika fayllari keshlanadi; Iqtisod sahifalariga tegmaydi).
   Strategiya: avval tarmoq, internet bo‘lmasa — keshdagi nusxa. /api so‘rovlari keshlanmaydi. */
var CACHE="phys-v20";
var CORE=["fizika.html","css/phys.css","js/config.js","js/phys/courses.js","js/f10/nb.js","js/phys/i18n.js","js/phys/ui.js","js/phys/sims.js","js/phys/sims2.js","js/phys/sims3.js","js/phys/sims4.js","js/phys/sims5.js","js/phys/sims6.js","js/phys/sims7.js","js/phys/sims8.js","js/phys/sims9.js","js/phys/sims10.js","js/phys/sims11.js","js/phys/sims12.js","js/phys/sims13.js","js/phys/sims14.js","js/phys/sims15.js","js/phys/sims16.js","js/phys/games.js","js/phys/games2.js","js/phys/films.js","js/phys/films8.js","js/phys/films9.js","js/phys/app.js"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE)}).catch(function(){}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf("phys-")===0&&k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function mine(u){if(u.origin===self.location.origin){var p=u.pathname;return /\/(fizika\.html|css\/phys\.css|js\/config\.js|js\/phys\/|js\/f\d+\/)/.test(p)}
 return /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)}
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(!mine(u))return;
 e.respondWith(fetch(r).then(function(res){if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}return res})
  .catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||new Response("",{status:504})})}))});
