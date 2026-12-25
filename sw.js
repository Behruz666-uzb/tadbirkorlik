/* =========================================================
   Fizika, O‘zbekiston tarixi va Jahon tarixi uchun oflayn rejim (Iqtisod sahifalariga tegmaydi).
   • Fayllar ro‘yxati va xeshlari: js/phys/offline.js (build.mjs yaratadi).
   • Kesh kaliti = fayl yo‘li + "?h=" + xesh. Fayl o‘zgarmasa, yangilanishda qayta yuklanmaydi.
   • «Oflayn uchun yuklab olish» yoqilgan bo‘lsa, yangi versiya o‘rnatilganda barcha fayllar yangilanadi.
   • /api so‘rovlari keshlanmaydi.
   Versiya: __PH_BUILD__
   ========================================================= */
var FILES="phys-files",META="phys-meta",BASE=self.registration.scope;
try{importScripts("js/phys/offline.js")}catch(e){}
var LIST=(self.PH_OFFLINE&&self.PH_OFFLINE.files)||{};
/* fanlar bo‘yicha paketlar: fizika, tarix, jahon, ozbek, rus, lit (Iqtisod kirmaydi) */
var PACKS=(self.PH_OFFLINE&&self.PH_OFFLINE.packs)||{fizika:Object.keys(LIST)};
var PAGES={fizika:"fizika.html",tarix:"tarix.html",jahon:"jahon.html",ozbek:"ozbek.html",rus:"rus.html",lit:"lit.html"};
var CORE=["fizika.html","fizika.webmanifest","tarix.html","tarix.webmanifest","jahon.html","jahon.webmanifest","ozbek.html","ozbek.webmanifest","rus.html","rus.webmanifest","lit.html","lit.webmanifest","css/phys.css","css/fonts.css","js/config.js","js/phys/offline.js"];
function packOf(d){return PACKS[d&&d.pack]?d.pack:"fizika"}
function onKey(pk){return BASE+(pk==="fizika"?"__offline_on":"__offline_on_"+pk)}

function rel(u){return u.origin===self.location.origin&&u.href.indexOf(BASE)===0?decodeURIComponent(u.href.slice(BASE.length).split(/[?#]/)[0]):null}
function keyOf(p){return LIST[p]?BASE+p+"?h="+LIST[p]:BASE+p}
function mine(p){return p!=null&&(!!LIST[p]||p==="js/phys/offline.js"||!!PAGES[p.replace(/\.html$/,"")])}
function fetchPut(c,p){return fetch(BASE+p,{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(p+" "+r.status);return c.put(keyOf(p),r)})}
function offlineOn(pk){return caches.open(META).then(function(m){return m.match(onKey(pk||"fizika"))}).then(function(r){return !!r})}
function onPacks(){return Promise.all(Object.keys(PACKS).map(function(pk){return offlineOn(pk).then(function(on){return on?pk:null})})).then(function(a){return a.filter(Boolean)})}

/* Barcha ro‘yxatdagi fayllarni keshga to‘ldirish (faqat yetishmayotganlari yuklanadi) */
function fill(paths,onStep){return caches.open(FILES).then(function(c){var i=0,err=0;
 function next(){if(i>=paths.length)return Promise.resolve(err);var p=paths[i++];
  return c.match(keyOf(p)).then(function(hit){return hit?null:fetchPut(c,p)}).catch(function(){err++}).then(function(){if(onStep)onStep(i,paths.length);return next()})}
 return Promise.all([next(),next(),next(),next()]).then(function(a){return a.reduce(function(s,x){return s+(x||0)},0)})})}

self.addEventListener("install",function(e){
 e.waitUntil(onPacks().then(function(pks){var set={};CORE.forEach(function(p){if(LIST[p])set[p]=1});pks.forEach(function(pk){PACKS[pk].forEach(function(p){set[p]=1})});return fill(Object.keys(set))}).catch(function(){}).then(function(){return self.skipWaiting()}))});

self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){
  /* eski versiyadagi "phys-vNN" keshlarini o‘chirish */
  return Promise.all(ks.filter(function(k){return /^phys-v\d+$/.test(k)}).map(function(k){return caches.delete(k)}))})
 .then(function(){return caches.open(FILES)}).then(function(c){return c.keys().then(function(ks){
  /* ro‘yxatda yo‘q yoki xeshi eskirgan fayllarni tozalash */
  return Promise.all(ks.filter(function(r){var u=new URL(r.url),p=rel(u),h=u.searchParams.get("h");return !p||!LIST[p]||(h&&h!==LIST[p])}).map(function(r){return c.delete(r)}))})})
 .catch(function(){}).then(function(){return self.clients.claim()}))});

self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;
 var u=new URL(r.url),p=rel(u);
 /* Internetsiz bosh sahifani ochishga urinilsa — fizika sahifasi ko‘rsatiladi */
 if(r.mode==="navigate"&&(p===""||p==="index.html")){
  e.respondWith(fetch(r).catch(function(){return caches.open(FILES).then(function(c){return c.match(keyOf("fizika.html")).then(function(m){return m||c.match(keyOf("tarix.html"))}).then(function(m){return m||c.match(keyOf("jahon.html"))}).then(function(m){return m||c.match(keyOf("ozbek.html"))}).then(function(m){return m||c.match(keyOf("rus.html"))}).then(function(m){return m||c.match(keyOf("lit.html"))})}).then(function(m){return m||Response.error()})}));return}
 if(!mine(p))return;
 if(p==="js/phys/offline.js"||/^(fizika|tarix|jahon|ozbek|rus|lit)\.html$/.test(p)){
  /* ro‘yxat va sahifa: avval tarmoq (tez yangilanishi uchun), internet bo‘lmasa — kesh */
  e.respondWith(caches.open(FILES).then(function(c){
   var net=fetch(BASE+p,{cache:"no-cache"}).then(function(res){if(res.ok)c.put(keyOf(p),res.clone());return res});
   function cached(){return c.match(keyOf(p)).then(function(m){return m||c.match(BASE+p,{ignoreSearch:true})})}
   return timeout(net,4000).catch(function(){return cached().then(function(m){return m||net})}).catch(function(){return cached().then(function(m){return m||Response.error()})})}));return}
 /* qolgan fizika fayllari: avval kesh (xesh to‘g‘ri bo‘lsa), bo‘lmasa tarmoq va keshga yozish */
 e.respondWith(caches.open(FILES).then(function(c){return c.match(keyOf(p)).then(function(hit){if(hit)return hit;
  return fetch(r).then(function(res){if(res.ok)c.put(keyOf(p),res.clone());return res})
   .catch(function(){return c.match(BASE+p,{ignoreSearch:true}).then(function(m){return m||Response.error()})})})}))});
function timeout(pr,ms){return new Promise(function(ok,no){var t=setTimeout(function(){no(new Error("timeout"))},ms);pr.then(function(v){clearTimeout(t);ok(v)},function(x){clearTimeout(t);no(x)})})}

/* Sahifadan buyruqlar: oflayn yuklab olish, holatni so‘rash */
self.addEventListener("message",function(e){var d=e.data||{},port=e.ports&&e.ports[0];if(!port)return;
 if(d.cmd==="status"){var pk=packOf(d);caches.open(FILES).then(function(c){var ps=PACKS[pk],n=0;
   return Promise.all(ps.map(function(p){return c.match(keyOf(p)).then(function(m){if(m)n++})})).then(function(){return offlineOn(pk)}).then(function(on){port.postMessage({type:"status",have:n,total:ps.length,on:on,v:self.PH_OFFLINE&&self.PH_OFFLINE.v})})})
  .catch(function(x){port.postMessage({type:"error",msg:String(x)})})}
 if(d.cmd==="download"){var pk2=packOf(d),ps=PACKS[pk2];
  e.waitUntil(caches.open(META).then(function(m){return m.put(onKey(pk2),new Response("1"))})
   .then(function(){var last=0;return fill(ps,function(i,n){var now=Date.now();if(now-last>150||i===n){last=now;port.postMessage({type:"progress",done:i,total:n})}})})
   .then(function(err){port.postMessage({type:"done",errors:err,total:ps.length})})
   .catch(function(x){port.postMessage({type:"error",msg:String(x)})}))}
 if(d.cmd==="off"){e.waitUntil(caches.open(META).then(function(m){return m.delete(onKey(packOf(d)))}).then(function(){port.postMessage({type:"off"})}))}
});
