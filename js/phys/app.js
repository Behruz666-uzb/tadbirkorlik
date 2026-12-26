/* =========================================================
   Fizika — interaktiv darslik dvigateli
   Kutubxona → mavzu → bo‘limlar (mavzu turiga qarab har xil):
     Kirish · Nazariya · Simulyator · Multfilm · Video · Masalalar · O‘yinlar · Yakuniy test
   Mavzu fayllari: js/<kurs>/tNN.js (o‘zbekcha), js/<kurs>/ru/tNN.js (ruscha) → PH.add({...})
   ========================================================= */
(function(){
"use strict";
/* Ish stoliga o‘rnatish: brauzer taklifini oldindan ushlab qolamiz (tugma bosilganda ko‘rsatiladi) */
var instEv=null;
function nm(s){return SJ.id==="fizika"?tr(s):s.replace("«Fizika»","«"+SJ.appName+"»")}
function isApp(){try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(e){return false}}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();instEv=e;var b=document.getElementById("instGo");if(b)b.disabled=false});
window.addEventListener("appinstalled",function(){instEv=null;try{U.toast(nm("Ish stolida «Fizika» ikonkasi paydo bo‘ldi"))}catch(e){}var s=document.getElementById("instSt");if(s)s.innerHTML=nm("O‘rnatildi — ish stolidagi «Fizika» ikonkasidan oching")});
var U=PU,$=U.$,$$=U.$$,esc=U.esc,ic=U.ic,tr=PL.tr,L=PL.L,RU=PL.ru;
var C=window.TB_CONFIG||{},API=(C.apiBase||"")+"/api";
var PH=window.PH;
var COURSE=null,cleanup=[];
/* Fan sozlamalari: fizika.html — standart; tarix.html kabi boshqa fan sahifalari window.PH_SUBJ bilan almashtiradi */
var SJ=Object.assign({id:"fizika",name:"Fizika",appName:"Fizika",offText:null,ic:"atom",offline:true,sec:{},lbl:{},blurb:null,hero:null,kindIc:null,langs:["uz","ru"]},window.PH_SUBJ||{});
var CKEY=SJ.id==="fizika"?"ph-course":"ph-course-"+SJ.id;
PH.onCleanup=function(f){cleanup.push(f)};
PH.add=function(t){if(t.bi)t.lang=PL.ru?"ru":"uz";PH.topics[t.lang==="ru"?"ru":"uz"][t.n]=t};
/* ikki tilli mavzu fayllari uchun: L("o‘zbekcha","ruscha") — joriy tildagi matnni qaytaradi */
window.L=PH.L=function(u,r){return PL.ru&&r!==undefined?r:u};

/* ---------- mavzuni yuklash (faqat ochilganda) ---------- */
var loading={};
function loadScript(src){return new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function topic(n){return (RU&&PH.topics.ru[n])||PH.topics.uz[n]||PH.topics.ru[n]||null}
function loadTopic(n){if(topic(n))return Promise.resolve(topic(n));if(loading[n])return loading[n];
 var f=COURSE.dir+"/t"+U.pad(n)+".js",fr=COURSE.dir+"/ru/t"+U.pad(n)+".js";
 loading[n]=Promise.all([loadScript(f),loadScript(COURSE.dir+"/k"+U.pad(n)+".js").catch(function(){})]).then(function(){return RU&&!PH.topics.ru[n]?loadScript(fr).catch(function(){}):null}).then(function(){return topic(n)}).catch(function(e){loading[n]=null;throw e});
 return loading[n]}
function ready(n){return COURSE.ready.indexOf(n)>=0}
function kindOf(n){return COURSE.kinds.charAt(n-1)||"n"}
var KIND={n:{t:"Yangi mavzu",ic:SJ.kindIc||"atom"},p:{t:"Masalalar yechish",ic:"calc"},l:{t:"Laboratoriya",ic:"flask"},a:{t:"Amaliy mashg‘ulot",ic:"hand"}};
function chOf(n){var c=COURSE.ch;for(var i=0;i<c.length;i++)if(n>=c[i].from&&n<=c[i].to)return c[i];return c[0]}
function titleOf(n){var T=COURSE.titles[RU?"ru":"uz"];return T[n-1]||""}

/* =========================================================
   KUTUBXONA
   ========================================================= */
var libQ="";
function hero(){var id=COURSE&&COURSE.id;return id==="f8"?heroF8():id==="f9"?heroF9():heroF10()}
/* 8-sinf: elektr — zaryadlar, maydon chiziqlari, lampochka */
function heroF8(){var Y="#fbbf24",C="#22d3ee",P="#f472b6",lines="",k;
 for(k=0;k<9;k++){var a=(k-4)*0.32;lines+='<path class="h8-fl" style="animation-delay:'+(k*.25)+'s" d="M150 150C'+(190)+' '+(150-Math.sin(a)*150).toFixed(0)+' '+(330)+' '+(150-Math.sin(a)*150).toFixed(0)+' 370 150" fill="none" stroke="'+Y+'" stroke-width="2" opacity=".55" stroke-dasharray="6 8"/>'}
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><radialGradient id="h8p"><stop offset="0" stop-color="'+P+'" stop-opacity=".9"/><stop offset="1" stop-color="'+P+'" stop-opacity="0"/></radialGradient><radialGradient id="h8n"><stop offset="0" stop-color="'+C+'" stop-opacity=".9"/><stop offset="1" stop-color="'+C+'" stop-opacity="0"/></radialGradient><radialGradient id="h8b"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs>'+
 '<g stroke="currentColor" opacity=".1">'+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(function(i){return '<path d="M'+(i*40+20)+' 0V300"/>'}).join("")+'</g>'+lines+
 '<circle cx="150" cy="150" r="54" fill="url(#h8p)"/><circle cx="150" cy="150" r="24" fill="'+P+'"/><path d="M138 150h24M150 138v24" stroke="#1b0a14" stroke-width="5" stroke-linecap="round"/>'+
 '<circle cx="370" cy="150" r="54" fill="url(#h8n)"/><circle cx="370" cy="150" r="24" fill="'+C+'"/><path d="M358 150h24" stroke="#04202a" stroke-width="5" stroke-linecap="round"/>'+
 '<g transform="translate(455 40)"><circle cy="10" r="38" fill="url(#h8b)" class="h8-glow"/><path d="M-16 10a16 16 0 1 1 32 0c0 8-6 12-7 20h-18c-1-8-7-12-7-20z" fill="#fde68a" stroke="'+Y+'" stroke-width="2"/><path d="M-6 10l3 4 3-6 3 6 3-4" fill="none" stroke="#b45309" stroke-width="1.8"/><rect x="-9" y="31" width="18" height="10" rx="2" fill="#94a3b8"/></g>'+
 '<path class="h8-zap" d="M44 40l18 0-10 22 16 0-30 38 8-28-14 0z" fill="'+Y+'"/>'+
 '<text x="260" y="270" text-anchor="middle" class="h-f" fill="currentColor" opacity=".6">F = k·q₁q₂ / r²</text><text x="70" y="250" class="h-f" fill="currentColor" opacity=".4">I = U/R</text></svg>'}
/* 9-sinf: molekulyar fizika — idishdagi gaz molekulalari, termometr */
function heroF9(){var R="#fb7185",A="#fbbf24",C="#22d3ee",m="",k;
 for(k=0;k<16;k++){var x=80+(k*53)%190,y=80+(k*37)%150,dx=((k*29)%40)-20,dy=((k*17)%40)-20;m+='<circle r="'+(k%4?7:9)+'" fill="'+[R,A,C,"#a78bfa"][k%4]+'" cx="'+x+'" cy="'+y+'"><animate attributeName="cx" values="'+x+';'+(x+dx)+';'+x+'" dur="'+(1.6+k%5*.4)+'s" repeatCount="indefinite"/><animate attributeName="cy" values="'+y+';'+(y+dy)+';'+y+'" dur="'+(1.9+k%4*.5)+'s" repeatCount="indefinite"/></circle>'}
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><g stroke="currentColor" opacity=".1">'+[0,1,2,3,4,5,6,7].map(function(i){return '<path d="M0 '+(i*40+10)+'H520"/>'}).join("")+'</g>'+
 '<rect x="56" y="56" width="240" height="200" rx="16" fill="none" stroke="currentColor" stroke-width="4" opacity=".55"/><rect x="56" y="40" width="240" height="22" rx="6" fill="'+R+'" opacity=".7" class="h9-pis"/>'+m+
 '<g transform="translate(360 40)"><rect x="-12" y="0" width="24" height="190" rx="12" fill="none" stroke="currentColor" stroke-width="3" opacity=".6"/><rect x="-5" y="60" width="10" height="132" rx="5" fill="'+R+'" class="h9-mer"/><circle cy="206" r="22" fill="'+R+'"/>'+[0,1,2,3,4,5].map(function(i){return '<path d="M16 '+(20+i*28)+'h12" stroke="currentColor" opacity=".5" stroke-width="2"/>'}).join("")+'</g>'+
 '<path d="M420 230q14-26 0-52t0-52" fill="none" stroke="'+A+'" stroke-width="4" stroke-linecap="round" opacity=".8" class="h9-heat"/><path d="M450 230q14-26 0-52t0-52" fill="none" stroke="'+R+'" stroke-width="4" stroke-linecap="round" opacity=".6" class="h9-heat"/>'+
 '<text x="420" y="285" text-anchor="middle" class="h-f" fill="currentColor" opacity=".6">pV = νRT</text><text x="176" y="290" text-anchor="middle" class="h-f" fill="currentColor" opacity=".4">Q = cmΔt</text></svg>'}
function heroF10(){return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><radialGradient id="hgl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fbbf24" stop-opacity=".9"/><stop offset="1" stop-color="#fbbf24" stop-opacity="0"/></radialGradient></defs>'+
 '<g class="h-grid" stroke="currentColor" opacity=".12">'+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(function(i){return '<path d="M'+(i*40+20)+' 0V300"/>'}).join("")+[0,1,2,3,4,5,6,7].map(function(i){return '<path d="M0 '+(i*40+10)+'H520"/>'}).join("")+'</g>'+
 /* atom */'<g transform="translate(150 150)"><circle r="46" fill="url(#hgl)"/><circle r="11" fill="#fbbf24"/>'+[0,60,120].map(function(a,i){return '<g transform="rotate('+a+')"><ellipse rx="92" ry="30" fill="none" stroke="'+["#22d3ee","#a78bfa","#f472b6"][i]+'" stroke-width="3" opacity=".9"/><circle r="6" fill="'+["#22d3ee","#a78bfa","#f472b6"][i]+'" class="h-e e'+i+'"><animateMotion dur="'+(3+i)+'s" repeatCount="indefinite" path="M92 0A92 30 0 1 1 -92 0A92 30 0 1 1 92 0"/></circle></g>'}).join("")+'</g>'+
 /* mayatnik */'<g transform="translate(400 40)"><path d="M-40 0H40" stroke="currentColor" stroke-width="4" opacity=".5"/><g class="h-pend"><path d="M0 0V150" stroke="currentColor" stroke-width="2.5" opacity=".7"/><circle cy="160" r="16" fill="#22d3ee"/></g></g>'+
 /* to‘lqin */'<path class="h-wave" d="M250 260q20-30 40 0t40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#a78bfa" stroke-width="3.5" stroke-linecap="round"/>'+
 /* formula */'<text x="300" y="70" class="h-f" fill="currentColor" opacity=".55">F = ma</text><text x="270" y="215" class="h-f" fill="currentColor" opacity=".4">T = 2π√(l/g)</text></svg>'}
/* barcha ochilgan kurslar ko‘rinadi; boshqa tildagi kursda til belgisi (RU/UZ) bor */
function courseSw(){var m=myCourses(),lm=langMode();if(m.length<2)return "";return '<div class="csw" role="tablist">'+m.map(function(id){var c=PH_COURSES[id],ol=lm&&cLang(c)!==cLang(COURSE);return '<button class="csw-b'+(id===COURSE.id?" on":"")+'" data-course="'+id+'">'+ic(SJ.ic||"atom")+esc(L(c.label))+(ol?'<small class="csw-l">'+cLang(c).toUpperCase()+'</small>':"")+'</button>'}).join("")+'</div>'}
function subjectBtn(){var s=subjects();return s.length>1?'<button class="pbtn ghost" id="subjBtn">'+ic("grid")+'<span>'+tr("Fanlar")+'</span></button>':""}
function renderLib(){var m=$("#pmain"),c=COURSE,seen=seenList();
 var h='<section class="lib"><div class="lhero"><div class="lh-t"><div class="eyebrow">'+esc(L(c.label))+' · '+esc(L(c.authors))+'</div><h1>'+esc(L(c.book))+'<em>'+esc(L(c.label))+'</em></h1>'+
 '<p>'+(SJ.blurb?tr(SJ.blurb):(RU?"Симуляторы, задачи с пошаговым решением, игры и тесты для интерактивной доски.":"Simulyatorlar, qadam-baqadam yechiladigan masalalar, o‘yinlar va testlar — elektron doska uchun."))+'</p>'+
 courseSw()+'<div class="lh-tools"><label class="lsearch">'+ic("search")+'<input id="libQ" type="search" placeholder="'+tr("Mavzu qidirish…")+'" value="'+esc(libQ)+'"></label>'+subjectBtn()+offBtn()+'</div>'+
 '<div class="legend">'+["n","p","l","a"].filter(function(k){return COURSE.kinds.indexOf(k)>=0}).map(function(k){return '<span class="lg k-'+k+'">'+ic(KIND[k].ic)+tr(KIND[k].t)+'</span>'}).join("")+'</div></div>'+(SJ.hero?SJ.hero():hero())+'</div>';
 c.ch.forEach(function(ch){var items=[];for(var n=ch.from;n<=ch.to;n++){var t=titleOf(n);if(libQ&&(n+" "+t).toLowerCase().indexOf(libQ.toLowerCase())<0)continue;items.push(n)}
  if(!items.length)return;
  h+='<div class="lch" style="--c:'+ch.c+'"><div class="lch-h"><span class="lch-n">'+ch.n+'</span>'+ic(ch.ic,"lch-ic")+'<h2>'+esc(L(ch))+'</h2><small>'+chRange(ch)+'</small></div><div class="ltiles">'+
  items.map(function(n){var k=kindOf(n),r=ready(n),s=seen.indexOf(n)>=0,d=String(dn(n));return '<button class="lt k-'+k+(r?"":" soon")+(s?" seen":"")+'" data-open="'+n+'"><span class="lt-n'+(d.indexOf("–")>0?" two":"")+'">'+d+'</span><span class="lt-k">'+ic(KIND[k].ic)+'</span><b>'+esc(titleOf(n)).replace(/(сложно)(?=сочин|подчин)|(сочинён|подчинён|обстоя|тельствен|изъясни|определи|публици|художе|синтак|объясни)(?=[а-яё]{4})/gi,"$&\u00ad")+'</b><span class="lt-bk">'+ic("book")+'<span>'+bookRef(n)+'</span></span>'+(r?(s?'<span class="lt-s">'+ic("check")+'</span>':''):'<span class="lt-soon">'+ic("lock")+tr("tez kunda")+'</span>')+'</button>'}).join("")+'</div></div>'});
 m.innerHTML=h+'</section>';
 var q=$("#libQ");q.oninput=function(){libQ=q.value;var p=q.selectionStart;renderLib();var q2=$("#libQ");q2.focus();try{q2.setSelectionRange(p,p)}catch(e){}};
 $$("[data-open]",m).forEach(function(b){b.onclick=function(){var n=+b.dataset.open;if(!ready(n)){soon(n);return}nav("t"+U.pad(n))}});
 var sb=$("#subjBtn");if(sb)sb.onclick=pickSubject;
 var ob=$("#offBtn");if(ob){ob.onclick=offlineM;offStatus(function(st){ob.classList.toggle("ok",!!(st&&st.have>=st.total&&st.total))})}
 $$("[data-course]",m).forEach(function(b){b.onclick=function(){switchCourse(b.dataset.course)}});
 topbar(null)}
function soon(n){U.modal(tr("Mavzu")+" "+dn(n),'<div class="soon-m">'+ic("flask","big")+'<h3>'+esc(titleOf(n))+'</h3><p><b>'+tr("Bu mavzu tayyorlanmoqda")+'</b></p><p>'+tr("Tez orada shu yerda simulyator, masalalar va o‘yinlar paydo bo‘ladi.")+'</p></div>')}
function seenList(){try{return JSON.parse(U.store("ph-seen-"+COURSE.id)||"[]")}catch(e){return []}}
function markSeen(n){var s=seenList();if(s.indexOf(n)<0){s.push(n);U.store("ph-seen-"+COURSE.id,JSON.stringify(s))}}

/* ---------- tepa panel ---------- */
function topbar(t,secs,cur){var el=$("#ptop");
 if(!t){el.className="ptop lib-top";el.innerHTML='<div class="pt-brand">'+ic(SJ.ic)+'<b>'+(COURSE&&COURSE.book?esc(L(COURSE.book)):tr(SJ.name))+'</b><span>'+tr("Interaktiv darslik")+'</span></div>';dock(null);return}
 var ch=chOf(t.n),k=kindOf(t.n);
 el.className="ptop";el.style.setProperty("--c",ch.c);
 el.innerHTML='<button class="pbtn ghost icon" id="toLib" aria-label="'+tr("Kutubxona")+'">'+ic("back")+'</button><div class="pt-t"><small>'+ic(KIND[k].ic)+tr("Mavzu")+' '+dn(t.n)+' · '+tr(KIND[k].t)+'</small><b>'+esc(t.title)+'</b></div>';
 $("#toLib").onclick=function(){nav("")};dock(t,secs,cur)}
/* ----- Pastki dok va bo‘limlar varag‘i (iqtisod darsligidagidek) ----- */
function dock(t,secs,cur){var d=$("#pdock");if(!t){d.hidden=true;sheetP(false);return}
 var ids=secs.map(function(s){return s.id}),i=ids.indexOf(cur),S=secs[i],tk="t"+U.pad(t.n)+"-",ch=chOf(t.n);d.hidden=false;d.style.setProperty("--c",ch.c);
 d.innerHTML='<button class="dk-menu" id="dkMenu" aria-label="'+tr("Menyu")+'"><span class="burger"><i></i><i></i><i></i></span></button>'+
  '<button class="dk-arrow" id="dkPrev" aria-label="'+tr("Oldingi")+'"'+(i>0?'':' disabled')+'>'+ic("back")+'</button>'+
  '<button class="dk-cur" id="dkCur"><span class="dk-ic">'+ic(S.ic)+'</span><span class="dk-tx"><small>'+tr("Mavzu")+' '+dn(t.n)+' · '+(i+1)+'/'+secs.length+'</small><b>'+tr(S.t)+'</b></span></button>'+
  '<button class="dk-arrow" id="dkNext" aria-label="'+tr("Keyingi")+'">'+ic("next")+'</button>';
 $("#dkPrev").onclick=function(){if(i>0)nav(tk+secs[i-1].id)};
 $("#dkNext").onclick=function(){if(i<secs.length-1)nav(tk+secs[i+1].id);else{var nx=nextReady(t.n);nav(nx?"t"+U.pad(nx):"")}};
 var open=function(){fillSheet(t,secs,cur);sheetP(true)};$("#dkMenu").onclick=function(){sheetP($("#psheet").hidden);if(!$("#psheet").hidden)fillSheet(t,secs,cur)};$("#dkCur").onclick=open}
function nextReady(n){for(var k=n+1;k<=COURSE.titles.uz.length;k++)if(ready(k))return k;return 0}
function prevReady(n){for(var k=n-1;k>=1;k--)if(ready(k))return k;return 0}
function sheetP(v){var sh=$("#psheet");sh.hidden=!v;$("#pdock").classList.toggle("sheet-open",v)}
function fillSheet(t,secs,cur){var sh=$("#psheet"),ch=chOf(t.n),pv=prevReady(t.n),nx=nextReady(t.n);
 sh.innerHTML='<div class="sheet" style="--c:'+ch.c+'"><div class="sheet-h"><div><small>'+tr("Mavzu")+' '+dn(t.n)+'</small><b>'+esc(t.title)+'</b></div><button class="pbtn ghost icon" id="shX" aria-label="'+tr("Yopish")+'">'+ic("close")+'</button></div><div class="sheet-grid">'+
  secs.map(function(s,k){return '<button class="sg'+(s.id===cur?" on":"")+'" data-go="t'+U.pad(t.n)+'-'+s.id+'" style="animation-delay:'+(k*.03)+'s"><span class="ic">'+ic(s.ic)+'</span><span class="t"><small>'+(k+1)+'-'+tr("qism")+'</small><b>'+tr(s.t)+'</b></span></button>'}).join("")+
  (pv?'<button class="sg alt" data-go="t'+U.pad(pv)+'"><span class="ic">'+ic("back")+'</span><span class="t"><small>'+tr("Oldingi mavzu")+'</small><b>'+esc(titleOf(pv))+'</b></span></button>':'')+
  (nx?'<button class="sg alt" data-go="t'+U.pad(nx)+'"><span class="ic">'+ic("next")+'</span><span class="t"><small>'+tr("Keyingi mavzu")+'</small><b>'+esc(titleOf(nx))+'</b></span></button>':'')+
  '<button class="sg alt" data-go=""><span class="ic">'+ic("lib")+'</span><span class="t"><small>'+tr("Barcha mavzular")+'</small><b>'+tr("Kutubxona")+'</b></span></button></div></div>';
 $$("[data-go]",sh).forEach(function(b){b.onclick=function(){sheetP(false);nav(b.dataset.go)}});$("#shX").onclick=function(){sheetP(false)};
 sh.onclick=function(e){if(e.target===sh)sheetP(false)}}


/* =========================================================
   MAVZU (DARS)
   ========================================================= */
var SECDEF=[
 {id:"intro",t:"Kirish",ic:"intro",has:function(t){return t.hook||t.goals}},
 {id:"theory",t:"Nazariya",ic:"theory",has:function(t){return t.theory&&t.theory.length}},
 {id:"sim",t:SJ.sec.sim||"Simulyator",ic:SJ.sec.simIc||"sim",has:function(t){return t.sims&&t.sims.length}},
 {id:"film",t:"Multfilm",ic:"film",has:function(t){return t.film&&PH.FILMS[t.film.art]}},
 {id:"video",t:"Video dars",ic:"video",has:function(t){return (SJ.id!=="ozbek"&&SJ.id!=="rus"&&SJ.id!=="lit")||!!t.video}},
 {id:"problems",t:SJ.sec.problems||"Masalalar",ic:SJ.sec.probIc||"calc",has:function(t){return t.problems&&t.problems.length}},
 {id:"games",t:"O‘yinlar",ic:"game",has:function(t){return t.games&&t.games.length}},
 {id:"test",t:"Yakuniy test",ic:"test",has:function(t){return t.test&&t.test.length}}
];
function dn(n){return (COURSE&&COURSE.les&&COURSE.les[n-1])||n}
/* darslikdagi mavzu raqami va sahifasi: kutubxona kartalari uchun */
function pgOf(n){return (COURSE&&COURSE.pg&&COURSE.pg[n-1])||0}
function bookRef(n){var d=String(dn(n)),p=pgOf(n),two=d.indexOf("–")>0;
 if(RU)return tr("Darslik")+": "+(two?"темы ":"тема ")+d+(p?" · с. "+p:"");
 return tr("Darslik")+": "+d+(two?"-mavzular":"-mavzu")+(p?" · "+p+"-bet":"")}
function chRange(ch){var a=String(dn(ch.from)).split("–")[0],b=String(dn(ch.to)).split("–").pop();return RU?"темы "+a+"–"+b:a+"–"+b+"-mavzular"}
function secsOf(t){return SECDEF.filter(function(s){return s.has(t)})}
function renderLesson(n,sec){var m=$("#pmain");m.innerHTML='<div class="lesson-load"><div class="spin"></div></div>';
 loadTopic(n).then(function(t){if(!t)throw 0;var secs=secsOf(t);if(!secs.some(function(s){return s.id===sec}))sec=secs[0].id;
  topbar(t,secs,sec);markSeen(n);document.title=t.title+" · "+tr(SJ.name);
  var ch=chOf(n);m.innerHTML='<section class="lesson" style="--c:'+ch.c+'"><div class="sec sec-'+sec+'" id="sec"></div></section>';
  var b=$("#sec");({intro:secIntro,theory:secTheory,sim:secSim,film:secFilm,video:secVideo,problems:secProblems,games:secGames,test:secTest})[sec](t,b);
  $$("[data-go]",m).forEach(function(x){x.onclick=function(){nav(x.dataset.go)}})})
 .catch(function(e){if(e)console.error(e);m.innerHTML='<div class="perr">'+ic("close","big")+'<h3>'+tr("Mavzuni yuklab bo‘lmadi")+'</h3><p>'+tr("Internetni tekshirib, qayta urining.")+'</p><button class="pbtn" onclick="location.reload()">'+tr("Qayta")+'</button></div>'})}
function navBtns(t,secs,sec){var ids=secs.map(function(s){return s.id}),i=ids.indexOf(sec),p=secs[i-1],nx=secs[i+1],tk="t"+U.pad(t.n)+"-";
 return (p?'<button class="pbtn ghost" data-go="'+tk+p.id+'">'+ic("back")+tr(p.t)+'</button>':'<span></span>')+
 '<span class="ln-dots">'+secs.map(function(s,k){return '<i class="'+(k===i?"on":"")+'"></i>'}).join("")+'</span>'+
 (nx?'<button class="pbtn" data-go="'+tk+nx.id+'">'+tr(nx.t)+ic("next")+'</button>':'<button class="pbtn" data-go="">'+ic("lib")+tr("Kutubxona")+'</button>')}

/* ----- 45 daqiqalik dars rejasi va taymer ----- */
var PLANW={theory:13,sim:6,film:3,video:4,problems:6,games:5,test:5},PLAN_INTRO=5,PLAN_END=2,LESSON=45;
var PLANLBL={intro:"Tashkiliy qism va kirish",theory:"Yangi mavzu bayoni",sim:"Interaktiv mashg‘ulot",film:"Multfilm",video:"Video dars",problems:"Mustahkamlash: savollar",games:"O‘yin orqali mustahkamlash",test:"Baholash: yakuniy test",end:"Yakun va uyga vazifa"};
function planScale(items,avail){var w=items.map(function(r){return r.w}),sum=w.reduce(function(a,b){return a+b},0)||1,
 m=w.map(function(x){return Math.max(2,Math.round(x*avail/sum))}),d=avail-m.reduce(function(a,b){return a+b},0),i=0;
 while(d!==0&&m.length&&i<200){var k=m.indexOf(Math.max.apply(null,m));if(d>0){m[i%m.length]++;d--}else{if(m[k]>2){m[k]--;d++}else break}i++}
 items.forEach(function(r,j){r.m=m[j]});return items}
function lessonPlan(t){var NL=t.lessons||1,secs=secsOf(t).filter(function(s){if(s.id==="intro")return false;if(s.id==="video"){var key="g"+COURSE.id+"-t"+U.pad(t.n);return !!ytId(PH.videos[key]||t.video||"")}return true});
 function row(s,x){return Object.assign({id:s.id,t:PLANLBL[s.id]||s.t,sec:s.t,ic:s.ic,w:PLANW[s.id]||4},x||{})}
 var seq=[];
 if(NL<2){seq=[{id:"intro",t:PLANLBL.intro,m:PLAN_INTRO,ic:"intro",les:1}].concat(planScale(secs.map(function(s){return row(s,{les:1})}),LESSON-PLAN_INTRO-PLAN_END));
  seq.push({id:"end",t:PLANLBL.end,m:PLAN_END,ic:"flag",les:1})}
 else{/* 2 dars: nazariya ikki qismga bo‘linadi; 1-darsda — yangi bilim, 2-darsda — davomi va mustahkamlash */
  var nt=(t.theory||[]).length,h=Math.ceil(nt/2),L1=[],L2=[];
  secs.forEach(function(s){if(s.id==="theory"){L1.push(row(s,{les:1,part:"1–"+h,w:PLANW.theory}));L2.push(row(s,{les:2,part:(h+1)+"–"+nt,cont:1,w:PLANW.theory/2}))}
   else if(s.id==="sim"||s.id==="film"||s.id==="video")L1.push(row(s,{les:1}));else L2.push(row(s,{les:2}))});
  seq=[{id:"intro",t:PLANLBL.intro,m:PLAN_INTRO,ic:"intro",les:1}].concat(planScale(L1,LESSON-PLAN_INTRO-PLAN_END));
  seq.push({id:"end1",t:"1-dars yakuni",m:PLAN_END,ic:"flag",les:1});
  seq=seq.concat(planScale(L2,LESSON-PLAN_END));seq.push({id:"end",t:PLANLBL.end,m:PLAN_END,ic:"flag",les:2})}
 var a2=0;seq.forEach(function(r){r.from=a2;a2+=r.m;r.to=a2});return seq}
var TKEY="ph-timer-"+SJ.id;
function timerGet(){try{return JSON.parse(localStorage.getItem(TKEY)||"null")}catch(e){return null}}
function timerSet(v){try{v?localStorage.setItem(TKEY,JSON.stringify(v)):localStorage.removeItem(TKEY)}catch(e){}}
function fmtMS(sec){sec=Math.max(0,Math.round(sec));return Math.floor(sec/60)+":"+("0"+sec%60).slice(-2)}
var timerIv=null;
function timerTick(){var v=timerGet(),el=$("#lsnTimer");if(!v){if(el)el.remove();if(timerIv){clearInterval(timerIv);timerIv=null}return}
 if(!el){el=document.createElement("button");el.id="lsnTimer";el.className="lsn-timer";document.body.appendChild(el);
  el.onclick=function(){if(confirmStop())return};}
 var el2=el,el_s=(Date.now()-v.start)/1000,left=LESSON*60-el_s,cur=null;
 (v.rows||[]).forEach(function(r){if(el_s>=r.from*60&&el_s<r.to*60)cur=r});
 el2.classList.toggle("over",left<=0);el2.classList.toggle("warn",left>0&&left<=300);
 el2.innerHTML=ic("clock")+'<span><b>'+(left>0?fmtMS(left):"+"+fmtMS(-left))+'</b><small>'+tr("Mavzu")+' '+(v.dn||v.n)+(v.les>1?' · '+(v.part)+'-'+tr("dars"):'')+(cur?' · '+tr(cur.t):(left<=0?' · '+tr("Dars vaqti tugadi"):''))+'</small></span><i>'+ic("close")+'</i>';
 $$(".pl-row").forEach(function(r){var L=r.closest(".pl-les"),pi=L?[].indexOf.call(r.closest(".in-plan").querySelectorAll(".pl-les"),L)+1:1;r.classList.toggle("now",!!(cur&&+r.dataset.n===v.n&&r.dataset.id===cur.id&&pi===(v.part||1)))})}
function confirmStop(){var b=$("#lsnTimer");if(!b)return;if(b.dataset.ask){timerSet(null);timerTick();$$(".pl-start").forEach(function(x){x.classList.remove("on");x.classList.add("gold");x.innerHTML=plBtnTxt(x)});return true}
 b.dataset.ask=1;b.classList.add("ask");var sm=b.querySelector("small");if(sm)sm.textContent=tr("To‘xtatish uchun yana bosing");setTimeout(function(){if(b){delete b.dataset.ask;b.classList.remove("ask")}},2500)}
function timerStart(t,rows,part){part=part||1;var off=(part-1)*LESSON;timerSet({n:t.n,dn:dn(t.n),les:t.lessons||1,part:part,start:Date.now(),rows:rows.filter(function(r){return r.les===part}).map(function(r){return {id:r.id,t:r.t,from:r.from-off,to:r.to-off}})});timerTick();if(!timerIv)timerIv=setInterval(timerTick,1000)}
if(timerGet()){setTimeout(function(){timerTick();if(!timerIv)timerIv=setInterval(timerTick,1000)},300)}
/* «1-darsni boshlash» / «Начать урок 1» */
function nthLesson(p){return PL.ru?"Начать урок "+p:p+"-"+tr("darsni boshlash")}
function plBtnTxt(x){var many=$$(".pl-start").length>1;return ic("clock")+(many?nthLesson(x.dataset.part):tr("Darsni boshlash (45 daqiqa)"))}
function planHTML(t){var rows=lessonPlan(t),NL=t.lessons||1,tk="t"+U.pad(t.n)+"-",v=timerGet(),on=v&&v.n===t.n;
 function btn(p){var act=on&&(v.part||1)===p;return '<button class="pbtn '+(act?"":"gold")+' pl-start'+(act?" on":"")+'" data-part="'+p+'">'+ic("clock")+(act?tr("Taymer ishlamoqda"):(NL>1?nthLesson(p):tr("Darsni boshlash (45 daqiqa)")))+'</button>'}
 var btns='';for(var p=1;p<=NL;p++)btns+=btn(p);
 var KIND={intro:"k-st",end:"k-st",end1:"k-st",theory:"k-learn",sim:"k-learn",film:"k-learn",video:"k-learn",problems:"k-prac",games:"k-prac",test:"k-test"};
 function list(rs){return '<ol class="pl-list" style="--n:'+rs.length+'">'+rs.map(function(r){var i=rows.indexOf(r),go=(r.id==="intro"||/^end/.test(r.id))?"":' data-go="'+tk+r.id+'"',off=(r.les-1)*LESSON;
  return '<li class="pl-row '+(KIND[r.id]||"k-learn")+'" style="--i:'+i+'" data-n="'+t.n+'" data-id="'+r.id+'"'+go+'><span class="pl-time">'+(r.from-off)+(r===rs[rs.length-1]?'–'+(r.to-off):'')+'′</span><span class="pl-dot">'+ic(r.ic)+'</span>'+
   '<b>'+tr(r.t)+'</b><small>'+(r.part?r.part+'-'+tr("slaydlar"):(r.cont?tr("davomi"):(r.sec&&tr(r.sec)!==tr(r.t)?tr(r.sec):"&nbsp;")))+'</small><em>'+r.m+' '+tr("daq.")+'</em></li>'}).join("")+'</ol>'}
 function bar(rs){return '<div class="pl-bar">'+rs.map(function(r){return '<span class="'+(KIND[r.id]||"k-learn")+'" style="flex:'+r.m+'" title="'+esc(tr(r.t))+' · '+r.m+' '+tr("daq.")+'"></span>'}).join("")+'</div>'}
 var body='';for(var q=1;q<=NL;q++){var rq=rows.filter(function(r){return r.les===q});body+='<div class="pl-les">'+(NL>1?'<span class="pl-lh">'+q+'-'+tr("dars")+'</span>':'')+bar(rq)+list(rq)+'</div>'}
 return '<div class="in-plan"><div class="pl-head"><div class="pl-ttl"><span class="pl-ic">'+ic("clock")+'</span><div><div class="eyebrow">'+tr("Dars rejasi")+'</div><h3>'+(NL>1?NL+' '+tr("dars")+' × 45 '+tr("daqiqa"):tr("45 daqiqalik dars"))+'</h3></div></div><div class="pl-btns">'+btns+'</div></div>'+body+
 '<div class="pl-key"><span class="k-learn">'+tr("Yangi bilim")+'</span><span class="k-prac">'+tr("Mustahkamlash")+'</span><span class="k-test">'+tr("Baholash")+'</span></div></div>'}
/* ----- Kirish ----- */
function secIntro(t,b){var ch=chOf(t.n);
 b.innerHTML='<div class="intro"><div class="in-q"><div class="eyebrow">'+tr("Savol")+'</div><h2>'+(t.hook?t.hook.q:"")+'</h2>'+(t.hook&&t.hook.art?'<div class="in-art">'+t.hook.art+'</div>':'')+
 (t.hook&&t.hook.a?'<button class="pbtn gold big" id="inA">'+ic("eye")+tr("Javobni ko‘rish")+'</button><div class="in-a" id="inAns" hidden>'+t.hook.a+'</div>':'')+'</div>'+
 (t.goals?'<div class="in-g"><div class="eyebrow">'+tr("Bu darsda")+'</div><ol>'+t.goals.map(function(g){return '<li>'+g+'</li>'}).join("")+'</ol>'+
 (t.page?'<small class="in-p">'+ic("theory")+(RU?"Учебник, "+(COURSE.les&&String(dn(t.n)).indexOf("–")>0?"темы "+dn(t.n)+", ":"")+"с. ":"Darslik, "+(COURSE.les&&String(dn(t.n)).indexOf("–")>0?dn(t.n)+"-mavzular, ":""))+t.page+(RU?"":"-bet")+'</small>':'')+'</div>':'')+planHTML(t)+'</div>';
 var a=$("#inA");if(a)a.onclick=function(){$("#inAns").hidden=false;a.hidden=true;U.ok()};
 $$(".pl-start",b).forEach(function(ps){ps.onclick=function(){var v=timerGet(),pt=+ps.dataset.part||1;if(v&&v.n===t.n&&(v.part||1)===pt){confirmStop();return}timerStart(t,lessonPlan(t),pt);$$(".pl-start",b).forEach(function(x){var a=x===ps;x.classList.toggle("on",a);x.classList.toggle("gold",!a);x.innerHTML=a?ic("clock")+tr("Taymer ishlamoqda"):plBtnTxt(x)});U.ok()}});
 timerTick()}

/* ----- Nazariya (slaydlar) ----- */
function block(s){var h='<div class="sl-in">'+(s.tag?'<div class="tag">'+s.tag+'</div>':'')+(s.h?'<h2>'+s.h+'</h2>':'');
 switch(s.k){
 case "def":h+='<div class="def"><b>'+s.term+'</b> — '+s.d+'</div>'+(s.p?'<p>'+s.p+'</p>':'');break;
 case "law":h+='<blockquote class="law">'+s.q+(s.src?'<cite>'+s.src+'</cite>':'')+'</blockquote>'+(s.p?'<p>'+s.p+'</p>':'');break;
 case "formula":h+='<div class="fx big">'+s.f+'</div>'+(s.vars?'<table class="vars">'+s.vars.map(function(v){return '<tr><td class="fx">'+v[0]+'</td><td>'+v[1]+'</td><td class="u">'+(v[2]||"")+'</td></tr>'}).join("")+'</table>':'')+(s.p?'<p>'+s.p+'</p>':'');break;
 case "cases":h+='<div class="cases">'+s.items.map(function(c,i){return '<div class="case" style="--i:'+i+'">'+(c[2]||"")+'<small>'+c[0]+'</small><div class="fx">'+c[1]+'</div></div>'}).join("")+'</div>'+(s.p?'<p>'+s.p+'</p>':'');break;
 case "list":h+='<ul class="blist">'+s.items.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>'+(s.p?'<p>'+s.p+'</p>':'');break;
 case "fact":h+='<div class="fact">'+ic("bulb")+'<div>'+s.p+'</div></div>';break;
 case "nb":h+='<div class="nb-list">'+s.items.map(function(x){var k=nbKind(x.t);return '<div class="nb-card nb-'+k+'"><span class="nb-num">'+x.i+'</span><div><span class="nb-tag">'+tr(NBK[k])+'</span><p>'+x.t+'</p></div></div>'}).join("")+'</div>';break;
 case "kon":h+='<div class="kon">'+s.items.map(function(it){var x=it.x;return '<div class="kon-s"><h3><span>'+it.i+'</span>'+x[0]+'</h3><div class="kon-p">'+x[1]+'</div>'+(x[2]?'<div class="kon-f fx">'+x[2]+'</div>':'')+'</div>'}).join("")+'</div>';break;
 case "nbf":h+='<div class="nb-fx">'+s.items.map(function(f){return '<div class="fx">'+f+'</div>'}).join("")+'</div>';break;
 case "reveal":h+='<div class="rv">'+s.items.map(function(x,i){return '<button class="rv-q" data-rv="'+i+'"><span>'+x[0]+'</span><em hidden>'+x[1]+'</em></button>'}).join("")+'</div>';break;
 default:h+=(s.p?'<p>'+s.p+'</p>':'');}
 if(s.svg)h+='<div class="sl-art">'+s.svg+'</div>';
 return h+'</div>'}
function isP(t){try{return COURSE.kinds[t.n-1]==="p"}catch(e){return false}}
var NBK={def:"Ta’rif",law:"Qonun",rule:"Eslab qoling"};
function nbKind(x){x=x.toLowerCase();if(/qonun|закон|принцип|prinsip/.test(x))return "law";if(/deyiladi|deb ataladi|ataladi|называ/.test(x))return "def";return "rule"}
function nbSlides(t){var D=PH.NB&&PH.NB[t.n],out=[];if(!D)return out;var L=(RU?D.ru:D.uz)||[];
 var cur=[],len=0,num=0;L.forEach(function(x){num++;var it={i:num,t:x};if(cur.length&&(cur.length>=2||len+x.length>300)){out.push(cur);cur=[];len=0}cur.push(it);len+=x.length});if(cur.length)out.push(cur);
 var tot=out.length;out=out.map(function(g,k){return {k:"nb",tag:ic("theory")+" "+tr("Daftarga yozing")+(tot>1?" · "+(k+1)+"/"+tot:""),h:k?"":tr("Asosiy qoidalarni daftarga yozib oling"),items:g,nb:1}});
 var F=[];(t.theory||[]).forEach(function(b){if(b.k==="formula"&&b.f)F.push(b.f);if(b.k==="cases"&&(isP(t)||/Eslatma|Памятка/.test(b.tag||"")))b.items.forEach(function(c){F.push(c[1])})});
 if(D.f)F=F.concat(RU&&D.fr?D.fr:D.f);
 if(F.length)out.push({k:"nbf",tag:ic("theory")+" "+tr("Daftarga yozing"),h:tr("Asosiy formulalar"),items:F.slice(0,12),nb:1});return out}
function konSlides(t){var D=PH.KON&&PH.KON[t.n];if(!D)return [];var A=(RU?D.ru:D.uz)||[],G=[],cur=[],len=0;
 A.forEach(function(x,k){var l=x[1].replace(/<[^>]+>/g,"").length+(x[2]?90:0)+Math.max(0,(x[1].match(/<p>/g)||[]).length-1)*60;if(cur.length&&(cur.length>=2||len+l>520)){G.push(cur);cur=[];len=0}cur.push({i:k+1,x:x});len+=l});if(cur.length)G.push(cur);
 return G.map(function(g,k){return {k:"kon",tag:ic("edit")+" "+tr("Konspekt")+" · "+(k+1)+"/"+G.length,h:k?"":tr("Konspekt: daftarga yozing"),items:g,nb:1}})}
function secTheory(t,b){var S=(t.theory||[]).concat(konSlides(t),nbSlides(t)),i=0;
 b.innerHTML='<div class="slides">'+S.map(function(s,k){return '<article class="slide'+(s.svg?" with-art":"")+'" data-k="'+k+'"><div class="sl-z">'+block(s)+'</div></article>'}).join("")+'</div><div class="sl-nav"><button class="pbtn ghost icon" id="slP" aria-label="'+tr("Oldingi")+'">'+ic("back")+'</button><span id="slN"></span><button class="pbtn icon" id="slX" aria-label="'+tr("Keyingi")+'">'+ic("next")+'</button></div>';
 function show(k){i=Math.max(0,Math.min(S.length-1,k));$$(".slide",b).forEach(function(s,j){s.classList.toggle("on",j===i);s.classList.toggle("past",j<i)});$("#slN").innerHTML='<b>'+(i+1)+'</b> / '+S.length;$("#slP").disabled=i===0;$("#slX").disabled=i===S.length-1;zfit()}
 /* sig‘masa — slayd mazmuni ekranga moslab kichraytiriladi (scrollsiz) */
 function zfit(){var sl=$$(".slide",b)[i];if(!sl)return;var z=$(".sl-z",sl);if(!z)return;z.style.zoom=1;var cs=getComputedStyle(sl),av=sl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  if(z.getBoundingClientRect().height<=av+2)return;var lo=.55,hi=1;for(var t=0;t<7;t++){var m=(lo+hi)/2;z.style.zoom=m;if(z.getBoundingClientRect().height<=av+2)lo=m;else hi=m}z.style.zoom=lo}
 $("#slP").onclick=function(){show(i-1)};$("#slX").onclick=function(){show(i+1)};
 $$("[data-rv]",b).forEach(function(x){x.onclick=function(){var e=$("em",x);if(e.hidden){e.hidden=false;x.classList.add("open");U.flip()}}});
 var nbi=-1;S.forEach(function(x,k){if(x.nb&&nbi<0)nbi=k});if(nbi>=0){var jb=document.createElement("button");jb.className="pbtn gold nb-jump";jb.innerHTML=ic("theory")+'<span>'+tr("Daftarga yozing")+'</span>';$(".sl-nav",b).appendChild(jb);jb.onclick=function(){show(nbi)}}
 keys(function(d){show(i+d)});show(0);
 /* slaydlar maydoni ekranga sig‘sin: pastki dok va tugmalar uchun joy qoldiriladi */
 function fit(){var sl=$(".slides",b);if(!sl||!document.body.contains(sl))return;var top=sl.getBoundingClientRect().top+window.scrollY,nav=$(".sl-nav",b),nh=nav?nav.offsetHeight+16:70,dk=$("#pdock"),dh=dk&&!dk.hidden?dk.offsetHeight+28:24;
  var h=Math.max(380,window.innerHeight-top-nh-dh);sl.style.height=h+"px";zfit()}
 fit();setTimeout(fit,60);window.addEventListener("resize",fit);cleanup.push(function(){window.removeEventListener("resize",fit)})}
var keyH=null;function keys(f){keyH=f}
document.addEventListener("keydown",function(e){if(!keyH||/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||"")))return;if(e.key==="ArrowRight"||e.key==="PageDown"){keyH(1);e.preventDefault()}else if(e.key==="ArrowLeft"||e.key==="PageUp"){keyH(-1);e.preventDefault()}});

/* ----- Simulyator ----- */
function secSim(t,b){var S=t.sims,cur=0;
 b.innerHTML=(S.length>1?'<div class="tabs">'+S.map(function(s,i){return '<button data-sim="'+i+'">'+ic(SJ.sec.simIc||"sim")+s.title+'</button>'}).join("")+'</div>':'')+'<div class="simtask" id="simTask"></div><div class="simhost" id="simHost"></div>';
 function open(i){cur=i;$$("[data-sim]",b).forEach(function(x){x.classList.toggle("on",+x.dataset.sim===i)});cleanRun();var s=S[i],f=PH.SIMS[s.type];
  $("#simTask").innerHTML=s.task?'<b>'+ic("bulb")+'</b><span>'+s.task+'</span>':'';$("#simTask").hidden=!s.task;
  if(f){var stop=f($("#simHost"),s,t);if(stop)cleanup.push(stop)}}
 $$("[data-sim]",b).forEach(function(x){x.onclick=function(){open(+x.dataset.sim)}});open(0)}

/* ----- Multfilm ----- */
function secFilm(t,b){var stop=PH.FILMS[t.film.art](b,t.film,t);if(stop)cleanup.push(stop)}

/* ----- Video ----- */
function ytId(u){if(!u)return null;var m=/(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(String(u));return m?m[1]:null}
function secVideo(t,b){if(!navigator.onLine){b.innerHTML='<div class="perr">'+ic("cloudoff","big")+'<h3>'+tr("Videoni ko‘rish uchun internet kerak")+'</h3><p>'+tr("Darsning qolgan qismlari internetsiz ham ishlaydi.")+'</p></div>';return}
 var key="g"+COURSE.id+"-t"+U.pad(t.n),raw=PH.videos[key]||t.video||"",id=ytId(raw);
 if(!id){b.innerHTML='<div class="perr">'+ic("video","big")+'<h3>'+tr("Video hali qo‘shilmagan")+'</h3><p>'+tr("Administrator admin panelda havola qo‘sha oladi.")+'</p></div>';return}
 b.innerHTML='<div class="vwrap"><div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?rel=0&modestbranding=1" title="'+esc(t.title)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>'+
 (t.videoNote?'<p class="vnote">'+t.videoNote+'</p>':'')+'<a class="pbtn ghost" target="_blank" rel="noopener" href="https://youtu.be/'+id+'">'+ic("video")+tr("YouTube’da ochish")+'</a></div>'}

/* ----- Masala ustaxonasi ----- */
function fill(s,v){return String(s).replace(/\{(\w+)\}/g,function(_,k){return v[k]===undefined?"{"+k+"}":(typeof v[k]==="number"?U.num(v[k]):v[k])})}
function genVals(p){var v={},r=p.rnd;for(var k in r){var a=r[k],n=Math.round((a[1]-a[0])/a[2]);v[k]=+(a[0]+a[2]*Math.floor(Math.random()*(n+1))).toFixed(6)}return v}
function secProblems(t,b){var P=t.problems,cur=0,st={};
 b.innerHTML='<div class="tabs pr-tabs">'+P.map(function(p,i){return '<button data-pr="'+i+'">'+(p.tag?'<small>'+p.tag+'</small>':'')+(i+1)+'</button>'}).join("")+'</div><div id="prHost"></div>';
 function vals(i){var p=P[i];if(!st[i]){var v=Object.assign({},p.v||{});if(p.calc)p.calc(v);st[i]={v:v,step:0,orig:true}}return st[i]}
 function draw(){var p=P[cur],s=vals(cur),v=s.v,n=p.steps.length;
  $$("[data-pr]",b).forEach(function(x){x.classList.toggle("on",+x.dataset.pr===cur)});
  $("#prHost").innerHTML='<div class="prob"><div class="pr-text">'+(p.tag?'<span class="pr-tag">'+p.tag+'</span>':'')+(s.orig?'':'<span class="pr-tag var">'+tr("Yangi variant")+'</span>')+'<p>'+fill(p.text,v)+'</p>'+(p.art?'<div class="pr-art">'+fill(p.art,v)+'</div>':'')+'</div>'+
  '<div class="pr-grid'+(p.given.length?'':' nogiven')+'"><div class="pr-given"><h4>'+tr("Berilgan")+'</h4>'+p.given.map(function(g){return '<div class="gv"><span class="fx">'+g[0]+'</span><span>= '+fill(g[1],v)+' '+(g[2]||"")+'</span></div>'}).join("")+'<div class="gv find"><span class="fx">'+p.find+'</span><span>— ?</span></div></div>'+
  '<div class="pr-sol"><h4>'+tr(SJ.lbl.sol||"Yechish")+'</h4><ol class="steps">'+p.steps.map(function(x,k){return '<li class="'+(k<s.step?"on":"")+'"><span class="sn">'+(k+1)+'</span><div>'+fill(x,v)+'</div></li>'}).join("")+'</ol>'+
  '<div class="pr-ans'+(s.step>=n?" on":"")+'">'+ic("check")+'<b>'+tr("Javob")+':</b> <span class="fx">'+fill(p.answer,v)+'</span></div>'+
  '<div class="pr-ctl"><button class="pbtn gold" id="prStep"'+(s.step>=n?" disabled":"")+'>'+ic("next")+tr("Keyingi qadam")+'</button><button class="pbtn ghost" id="prAll">'+tr("Hammasini ochish")+'</button>'+
  (s.step?'<button class="pbtn ghost" id="prHide">'+tr("Yechimni yashirish")+'</button>':'')+
  (p.rnd?'<button class="pbtn violet" id="prNew">'+ic("reset")+tr("Yangi variant")+'</button>'+(s.orig?'':'<button class="pbtn ghost" id="prOrig">'+tr("Asl masala")+'</button>'):'')+'</div></div></div></div>';
  $("#prStep").onclick=function(){s.step=Math.min(n,s.step+1);U.flip();if(s.step>=n)U.ok();draw()};
  $("#prAll").onclick=function(){s.step=n;draw()};
  var hd=$("#prHide");if(hd)hd.onclick=function(){s.step=0;draw()};
  var nw=$("#prNew");if(nw)nw.onclick=function(){var v2;for(var tries=0;tries<40;tries++){v2=genVals(p);if(p.calc)p.calc(v2);if(!p.ok||p.ok(v2))break}s.v=v2;s.step=0;s.orig=false;U.tone(660,.1,"sine");draw()};
  var og=$("#prOrig");if(og)og.onclick=function(){delete st[cur];draw()}}
 $$("[data-pr]",b).forEach(function(x){x.onclick=function(){cur=+x.dataset.pr;draw()}});
 keys(function(d){if(d>0){var s=vals(cur);if(s.step<P[cur].steps.length){s.step++;U.flip();draw()}}});draw()}

/* ----- O‘yinlar ----- */
function secGames(t,b){var G=t.games;
 b.innerHTML='<div class="ghub">'+G.map(function(g,i){var d=PH.GAMES[g.type]||{};return '<button class="gcard" data-g="'+i+'" style="--gc:'+(d.c||"#22d3ee")+'"><span class="gc-ic">'+ic(d.ic||"game")+'</span><b>'+g.title+'</b><small>'+(g.sub||tr(d.t||""))+'</small></button>'}).join("")+'</div><div id="gHost"></div>'+
 '<label class="team-sw"><input type="checkbox" id="teamSw"'+(U.teams.on()?" checked":"")+'><span></span>'+tr("Jamoa rejimi")+'</label>';
 $("#teamSw").onchange=function(){U.teams.toggle(this.checked)};
 function open(i){cleanRun();$$("[data-g]",b).forEach(function(x){x.classList.toggle("on",+x.dataset.g===i)});var g=G[i],d=PH.GAMES[g.type];if(!d)return;var stop=d.run($("#gHost"),g,t);if(stop)cleanup.push(stop);try{$("#gHost").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}}
 $$("[data-g]",b).forEach(function(x){x.onclick=function(){open(+x.dataset.g)}});open(0)}

/* ----- Yakuniy test ----- */
function secTest(t,b){var Q,i,ans;
 function start(){Q=U.shuffle(t.test).map(function(q){var o=q[1].map(function(x,k){return {t:x,ok:k===0}});return {q:q[0],o:U.shuffle(o),e:q[2]||""}});i=0;ans=[];show()}
 function show(){if(i>=Q.length)return end();var q=Q[i];
  b.innerHTML='<div class="test"><div class="t-top"><span class="t-n">'+tr("Savol")+' <b>'+(i+1)+'</b> / '+Q.length+'</span><div class="t-bar"><i style="width:'+(i/Q.length*100)+'%"></i></div></div><h2 class="t-q">'+q.q+'</h2>'+
  '<div class="t-opts">'+q.o.map(function(o,k){return '<button class="t-o" data-o="'+k+'"><span class="t-l">'+"ABCD".charAt(k)+'</span><span>'+o.t+'</span></button>'}).join("")+'</div><div class="t-fb" id="tFb"></div></div>';
  $$("[data-o]",b).forEach(function(x){x.onclick=function(){if(ans[i]!==undefined)return;var k=+x.dataset.o,ok=q.o[k].ok;ans[i]=k;
   $$("[data-o]",b).forEach(function(y,j){y.disabled=true;if(q.o[j].ok)y.classList.add("ok");else if(j===k)y.classList.add("no")});
   if(ok)U.ok();else U.no();U.teams.add(undefined,ok?1:0);
   $("#tFb").innerHTML='<div class="'+(ok?"ok":"no")+'">'+ic(ok?"check":"close")+'<b>'+tr(ok?"To‘g‘ri!":"Noto‘g‘ri")+'</b>'+(q.e?'<span>'+q.e+'</span>':'')+'</div><button class="pbtn" id="tNx">'+tr("Keyingi")+ic("next")+'</button>';
   $("#tNx").onclick=function(){i++;U.teams.next();show()}}})}
 function end(){var ok=0;Q.forEach(function(q,k){if(q.o[ans[k]]&&q.o[ans[k]].ok)ok++});var pc=Math.round(ok/Q.length*100),msg=pc>=85?"Barakalla!":pc>=60?"Yaxshi natija!":"Yana mashq qilamiz!";
  if(pc>=85){U.win();U.confetti()}
  var wrong=Q.map(function(q,k){return {q:q,k:k}}).filter(function(x){var a=x.q.o[ans[x.k]];return !(a&&a.ok)});
  b.innerHTML='<div class="test-end"><div class="te-ring" style="--p:'+pc+'"><b>'+pc+'%</b><small>'+ok+' / '+Q.length+' '+tr("to‘g‘ri")+'</small></div><h2>'+tr(msg)+'</h2>'+
  (wrong.length?'<h3>'+tr("Xatolar ustida ishlash")+'</h3><div class="te-list">'+wrong.map(function(x){var q=x.q,a=q.o[ans[x.k]],c=q.o.filter(function(o){return o.ok})[0];return '<div class="te-it"><p>'+q.q+'</p><div class="te-a no">'+ic("close")+tr("Sizning javobingiz")+': '+(a?a.t:"—")+'</div><div class="te-a ok">'+ic("check")+tr("To‘g‘ri javob")+': '+c.t+'</div>'+(q.e?'<small>'+q.e+'</small>':'')+'</div>'}).join("")+'</div>':'<p class="te-all">'+ic("star")+tr("Hammasi to‘g‘ri!")+'</p>')+
  '<button class="pbtn gold big" id="tAgain">'+ic("reset")+tr("Testni qayta boshlash")+'</button></div>';
  $("#tAgain").onclick=start}
 b.innerHTML='<div class="test-start">'+ic("test","big")+'<h2>'+tr("Yakuniy test")+'</h2><p>'+t.test.length+' '+tr("savol")+'</p><button class="pbtn gold big" id="tGo">'+ic("play")+tr("Boshlash")+'</button></div>';$("#tGo").onclick=start}

/* =========================================================
   MARSHRUT
   ========================================================= */
function cleanRun(){cleanup.forEach(function(f){try{f()}catch(e){}});cleanup=[]}
function nav(tok){try{history.replaceState(null,"","#"+tok)}catch(e){location.hash=tok}route()}
PH.nav=nav;
function route(){cleanRun();keyH=null;var h=(location.hash||"").replace("#",""),m=/^t(\d\d)(?:-(\w+))?$/.exec(h);
 window.scrollTo(0,0);
 if(m&&ready(+m[1]))renderLesson(+m[1],m[2]||"");else{document.title=tr(SJ.name)+" · "+L(COURSE.label);renderLib()}}
window.addEventListener("hashchange",route);

/* =========================================================
   ASBOBLAR (o‘ng panel)
   ========================================================= */
var TM={left:180,total:180,run:false,iv:null};
function tools(){var el=$("#ptools");el.hidden=false;el.className="ptools pfab";
 var T=[["lib","lib","Kutubxona"],["pen","pen","Chizish"],["timer","timer","Taymer"],["dice","dice","Kim javob beradi?"],["teams","teams","Jamoalar"],["sound",U.muted()?"mute":"sound","Ovoz"],["full","full","To‘liq ekran"],["lang",null,"Til"],["theme","theme","Rang"]].filter(function(x){return x[0]!=="lang"||(langMode()?!!otherLangCourse():SJ.langs.length>1&&!gLang(COURSE))});
 if(!PH.user.demo)T.push(["out","out","Chiqish"]);
 el.innerHTML='<div class="fab-ring" aria-hidden="true"></div>'+T.map(function(x,k){return '<button class="fab-it" data-tl="'+x[0]+'" style="--i:'+k+'" aria-label="'+tr(x[2])+'">'+(x[1]?ic(x[1]):'<span class="tl-lang">'+(RU?"UZ":"RU")+'</span>')+'<span class="fab-l">'+tr(x[2])+'</span></button>'}).join("")+
  '<button class="fab-ball" id="fabBall" aria-label="'+tr("Asboblar")+'">'+ic("plus")+'<span class="tl-timer" id="miniT" hidden></span></button>';
 $$("[data-tl]",el).forEach(function(b){b.onclick=function(){({lib:function(){nav("")},pen:penToggle,timer:timer,dice:dice,teams:teamsM,sound:function(){U.muted(!U.muted());b.innerHTML=ic(U.muted()?"mute":"sound")+'<span class="fab-l">'+tr("Ovoz")+'</span>'},
  full:function(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}},
  lang:function(){var o=otherLangCourse();if(o){switchCourse(o);return}PL.setLang(RU?"uz":"ru")},theme:function(){var c=document.documentElement.getAttribute("data-theme")==="light"?"dark":"light";document.documentElement.setAttribute("data-theme",c);U.store("ph-theme",c)},
  out:function(){U.store("tb-token",null);U.store("ph-user",null);try{sessionStorage.removeItem("tb-subj")}catch(e){}location.href="index.html"}})[b.dataset.tl]();setTimeout(function(){fabOpen(false)},120)}});
 setupFab()}
var fabOpen=function(){};
/* ---------- Doskaga chizish (qalam) — iqtisod darsligidagidek ---------- */
var PEN=null;
function penInit(){if(PEN)return PEN;
 var cv=document.createElement("canvas");cv.id="ppen";cv.hidden=true;var bar=document.createElement("div");bar.id="ppenbar";bar.className="ppenbar";bar.hidden=true;
 document.body.appendChild(cv);document.body.appendChild(bar);
 var cx=cv.getContext("2d"),P={col:"#f4b73f",w:6,er:false,down:false,lx:0,ly:0,hist:[]},COLS=["#f4b73f","#ff5d70","#2bd47f","#5ec9ff","#ffffff","#111a32"];
 bar.innerHTML=COLS.map(function(c){return '<button data-pc="'+c+'" aria-label="'+tr("Rang")+'"><span class="sw" style="background:'+c+'"></span></button>'}).join("")+
  '<button data-pw="1" aria-label="'+tr("Qalinlik")+'" title="'+tr("Qalinlik")+'"><span class="pw" id="ppW"></span></button>'+
  '<button data-er="1" aria-label="'+tr("O‘chirg‘ich")+'" title="'+tr("O‘chirg‘ich")+'">'+ic("eraser")+'</button>'+
  '<button data-un="1" aria-label="'+tr("Bekor qilish")+'" title="'+tr("Bekor qilish")+'">'+ic("back")+'</button>'+
  '<button data-cl="1" aria-label="'+tr("Tozalash")+'" title="'+tr("Tozalash")+'">'+ic("trash")+'</button>'+
  '<button data-px="1" class="px" aria-label="'+tr("Yopish")+'" title="'+tr("Yopish")+'">'+ic("close")+'</button>';
 function size(){var r=window.devicePixelRatio||1,img=null;try{img=cv.width?cx.getImageData(0,0,cv.width,cv.height):null}catch(e){}cv.width=innerWidth*r;cv.height=innerHeight*r;cv.style.width=innerWidth+"px";cv.style.height=innerHeight+"px";cx.setTransform(r,0,0,r,0,0);if(img)try{cx.putImageData(img,0,0)}catch(e){}}
 function mark(){$$("[data-pc]",bar).forEach(function(b){b.classList.toggle("on",!P.er&&b.dataset.pc===P.col)});$("[data-er]",bar).classList.toggle("on",P.er);var w=$("#ppW",bar);w.style.height=Math.max(3,P.w*.7)+"px"}
 function snap(){try{P.hist.push(cx.getImageData(0,0,cv.width,cv.height));if(P.hist.length>25)P.hist.shift()}catch(e){}}
 function off(){cx.clearRect(0,0,cv.width,cv.height);P.hist=[];cv.hidden=true;bar.hidden=true;document.documentElement.classList.remove("pen-on")}
 function on(){cv.hidden=false;bar.hidden=false;document.documentElement.classList.add("pen-on");size();mark()}
 bar.onclick=function(e){var b=e.target.closest("button");if(!b)return;
  if(b.dataset.pc){P.col=b.dataset.pc;P.er=false}else if(b.dataset.pw){P.w=P.w===6?14:P.w===14?3:6}else if(b.dataset.er){P.er=!P.er}
  else if(b.dataset.un){var h=P.hist.pop();cx.save();cx.setTransform(1,0,0,1,0,0);if(h)cx.putImageData(h,0,0);else cx.clearRect(0,0,cv.width,cv.height);cx.restore()}
  else if(b.dataset.cl){snap();cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore()}else if(b.dataset.px){off();return}mark()};
 cv.addEventListener("pointerdown",function(e){snap();P.down=true;P.lx=e.clientX;P.ly=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(x){}
  cx.globalCompositeOperation=P.er?"destination-out":"source-over";cx.fillStyle=P.col;cx.beginPath();cx.arc(e.clientX,e.clientY,(P.er?P.w*5:P.w)/2,0,Math.PI*2);cx.fill()});
 cv.addEventListener("pointermove",function(e){if(!P.down)return;cx.globalCompositeOperation=P.er?"destination-out":"source-over";cx.strokeStyle=P.col;cx.lineWidth=P.er?P.w*5:P.w;cx.lineCap="round";cx.lineJoin="round";cx.beginPath();cx.moveTo(P.lx,P.ly);cx.lineTo(e.clientX,e.clientY);cx.stroke();P.lx=e.clientX;P.ly=e.clientY});
 ["pointerup","pointercancel","pointerleave"].forEach(function(ev){cv.addEventListener(ev,function(){P.down=false})});
 addEventListener("resize",function(){if(!cv.hidden)size()});
 document.addEventListener("keydown",function(e){if(!cv.hidden&&e.key==="Escape")off()});
 PEN={on:on,off:off,cv:cv};return PEN}
function penToggle(){var p=penInit();if(p.cv.hidden)p.on();else p.off()}
function setupFab(){var fab=$("#ptools"),ball=$("#fabBall"),rem=parseFloat(getComputedStyle(document.documentElement).fontSize)||16,pos=null;
 try{pos=JSON.parse(localStorage.getItem("ph-fab")||"null")}catch(e){}
 function items(){return $$(".fab-it",fab)}
 function clamp(){var m=2.6*rem,W=innerWidth,H=innerHeight;if(!pos)pos={x:W-3*rem,y:H-3*rem};pos.x=Math.max(m,Math.min(W-m,pos.x));pos.y=Math.max(m,Math.min(H-m,pos.y));fab.style.left=pos.x+"px";fab.style.top=pos.y+"px"}
 function layout(){rem=parseFloat(getComputedStyle(document.documentElement).fontSize)||16;var its=items(),W=innerWidth,H=innerHeight,n=its.length,edge=Math.min(pos.x,W-pos.x,pos.y,H-pos.y),full=edge>9*rem,a0=Math.atan2(H/2-pos.y,W/2-pos.x),span=full?Math.PI*2:Math.PI*.95,R=full?Math.max(6.2*rem,n*3.9*rem/(Math.PI*2)):Math.max(8*rem,(n-1)*3.9*rem/(Math.PI*.95));
  if(!full){var nX=Math.min(pos.x,W-pos.x),nY=Math.min(pos.y,H-pos.y);if(nX<nY)a0=pos.x<W/2?0:Math.PI;else a0=pos.y<H/2?Math.PI/2:-Math.PI/2;if(nX<9*rem&&nY<9*rem){a0=Math.atan2(pos.y<H/2?1:-1,pos.x<W/2?1:-1);span=Math.PI*.7;R=Math.max(10*rem,(n-1)*3.9*rem/(Math.PI*.7))}}
  its.forEach(function(it,k){var a=full?(-Math.PI/2+k*span/n):(a0-span/2+k*span/(n-1)),cx=Math.cos(a),cy=Math.sin(a);it.style.setProperty("--tx",(R*cx).toFixed(1)+"px");it.style.setProperty("--ty",(R*cy).toFixed(1)+"px");
   var l=$(".fab-l",it);l.style.setProperty("--lx",(cx*(2.7*rem)+cx*Math.abs(cx)*1.6*rem).toFixed(1)+"px");l.style.setProperty("--ly",(cy*2.6*rem).toFixed(1)+"px")});
  fab.style.setProperty("--rd",(2*R+4.6*rem)+"px")}
 function open(v){if(v)layout();fab.classList.toggle("open",v)}fabOpen=open;
 clamp();layout();
 var st=null;ball.addEventListener("pointerdown",function(e){st={x:e.clientX,y:e.clientY,px:pos.x,py:pos.y,drag:false};try{ball.setPointerCapture(e.pointerId)}catch(x){}});
 ball.addEventListener("pointermove",function(e){if(!st)return;var dx=e.clientX-st.x,dy=e.clientY-st.y;if(!st.drag&&Math.abs(dx)+Math.abs(dy)>8){st.drag=true;open(false)}if(st.drag){pos.x=st.px+dx;pos.y=st.py+dy;clamp()}});
 ball.addEventListener("pointerup",function(){if(!st)return;if(st.drag){U.store("ph-fab",JSON.stringify(pos))}else{open(!fab.classList.contains("open"));U.tick()}st=null});
 document.addEventListener("pointerdown",function(e){if(fab.classList.contains("open")&&!fab.contains(e.target))open(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")open(false)});
 addEventListener("resize",function(){clamp();layout()})}
function tmFmt(s){return U.pad(Math.floor(s/60))+":"+U.pad(s%60)}
function tmTick(){if(!TM.run)return;TM.left--;if(TM.left<=5&&TM.left>0)U.tick();if(TM.left<=0){TM.left=0;TM.run=false;clearInterval(TM.iv);U.win();U.toast(tr("Vaqt tugadi!"))}tmUI()}
function tmUI(){var d=$("#tmD");if(d){d.textContent=tmFmt(TM.left);d.classList.toggle("low",TM.run&&TM.left<=10);$("#tmGo").innerHTML=ic(TM.run?"pause":"play")+tr(TM.run?"Pauza":"Start");var r=$("#tmR");if(r)r.style.setProperty("--p",TM.total?TM.left/TM.total:0)}
 var mt=$("#miniT");if(mt){mt.hidden=!TM.run;mt.textContent=tmFmt(TM.left);mt.classList.toggle("low",TM.left<=10)}}
function timer(){var M=U.modal(tr("Taymer"),'<div class="tm"><div class="tm-ring" id="tmR"><b id="tmD"></b></div><div class="tm-pre">'+[30,60,120,180,300,600].map(function(s){return '<button class="pbtn ghost" data-tp="'+s+'">'+(s<60?s+"s":s/60+(RU?" мин":" daq"))+'</button>'}).join("")+'</div>'+
 '<div class="tm-ctl"><button class="pbtn ghost icon" id="tmM">'+ic("minus")+'</button><button class="pbtn gold big" id="tmGo"></button><button class="pbtn ghost icon" id="tmP">'+ic("plus")+'</button><button class="pbtn ghost icon" id="tmX">'+ic("reset")+'</button></div></div>');
 $$("[data-tp]",M.el).forEach(function(x){x.onclick=function(){TM.left=TM.total=+x.dataset.tp;tmUI()}});
 $("#tmM").onclick=function(){TM.left=Math.max(10,TM.left-30);TM.total=Math.max(TM.total,TM.left);tmUI()};$("#tmP").onclick=function(){TM.left+=30;TM.total=Math.max(TM.total,TM.left);tmUI()};
 $("#tmX").onclick=function(){TM.run=false;clearInterval(TM.iv);TM.left=TM.total;tmUI()};
 $("#tmGo").onclick=function(){if(TM.run){TM.run=false;clearInterval(TM.iv)}else{if(TM.left<=0)TM.left=TM.total;TM.run=true;clearInterval(TM.iv);TM.iv=setInterval(tmTick,1000)}tmUI()};tmUI()}
function dice(){var list=(U.store("ph-class")||"").split("\n").map(function(s){return s.trim()}).filter(Boolean),used=[];
 var M=U.modal(tr("Kim javob beradi?"),'<div class="dc"><div class="dc-out" id="dcO">?</div><div class="dc-ctl"><button class="pbtn gold big" id="dcGo">'+ic("dice")+tr("Tanlash")+'</button><button class="pbtn ghost" id="dcEd">'+ic("edit")+tr("Sinf ro‘yxati")+'</button></div><p class="note" id="dcN"></p>'+
 '<div class="dc-ed" id="dcE" hidden><textarea id="dcT" rows="8" placeholder="'+tr("Har qatorga bitta ism")+'"></textarea><label>'+tr("O‘quvchilar soni")+' <input type="number" id="dcC" min="2" max="60" value="'+(U.store("ph-class-n")||30)+'"></label><button class="pbtn" id="dcS">'+tr("Saqlash")+'</button></div></div>');
 function note(){$("#dcN").textContent=list.length?list.length+" · "+(list.length-used.length):tr("Ro‘yxat bo‘sh — raqam tanlanadi")}
 $("#dcT").value=list.join("\n");note();
 $("#dcEd").onclick=function(){$("#dcE").hidden=!$("#dcE").hidden};
 $("#dcS").onclick=function(){list=$("#dcT").value.split("\n").map(function(s){return s.trim()}).filter(Boolean);used=[];U.store("ph-class",list.join("\n"));U.store("ph-class-n",$("#dcC").value);$("#dcE").hidden=true;note()};
 $("#dcGo").onclick=function(){var pool=list.length?list.filter(function(x){return used.indexOf(x)<0}):null,n=+(U.store("ph-class-n")||30);if(pool&&!pool.length){used=[];pool=list.slice()}
  var o=$("#dcO"),k=0,steps=18,go=$("#dcGo");go.disabled=true;
  (function spin(){var v=pool?pool[Math.floor(Math.random()*pool.length)]:String(1+Math.floor(Math.random()*n));o.textContent=v;o.classList.remove("hit");U.tone(300+k*35,.04,"square",0,.05);k++;
   if(k<steps)setTimeout(spin,40+k*k*.9);else{if(pool)used.push(v);o.classList.add("hit");U.ok();go.disabled=false;note()}})()}}
function teamsM(){var M=U.modal(tr("Jamoalar"),'<div class="tmm"><label class="team-sw big"><input type="checkbox" id="tmOn"'+(U.teams.on()?" checked":"")+'><span></span>'+tr("Jamoa rejimi")+'</label>'+
 '<div class="tmm-n"><input id="tnA" value="'+esc(U.teams.name(0))+'"><input id="tnB" value="'+esc(U.teams.name(1))+'"></div><button class="pbtn ghost" id="tmZ">'+ic("reset")+tr("Nolga")+'</button></div>');
 $("#tmOn").onchange=function(){U.teams.toggle(this.checked)};$("#tnA").oninput=function(){U.teams.rename(0,this.value)};$("#tnB").oninput=function(){U.teams.rename(1,this.value)};$("#tmZ").onclick=function(){U.teams.reset()}}

/* ---------- fan tanlash ---------- */
var SUBJ=[{id:"iqtisod",t:"Iqtisodiyot",grades:["8","9","11"],href:"index.html",ic:"lib",c:"#f4b73f"},{id:"fizika",t:"Fizika",grades:["f8","f9","f10"],href:"fizika.html",ic:"atom",c:"#22d3ee"},{id:"tarix",t:"O‘zbekiston tarixi",grades:["t5r","t6","t7","t7r","t8","t10","t11"],href:"tarix.html",ic:"scroll",c:"#e8794a"},{id:"jahon",t:"Jahon tarixi",grades:["j7","j8","j10","j11"],href:"jahon.html",ic:"globe",c:"#38c3d3"},{id:"ozbek",t:"O‘zbek tili",grades:["o8"],href:"ozbek.html",ic:"book",c:"#e0559a"},{id:"rus",t:"Rus tili",grades:["r5","r6","r7","r8","r9","r10","r11"],href:"rus.html",ic:"pen",c:"#5fcf8e"},{id:"lit",t:"Literatura",grades:["l5","l6","l7","l8","l9","l10","l11"],href:"lit.html",ic:"book",c:"#d9698a"}];
function subjects(){var u=PH.user||{},g=u.grades||[];if(window.PH_PAKET)return [];return SUBJ.filter(function(s){return u.demo||u.admin||s.grades.some(function(x){return g.indexOf(x)>=0})})}
function pickSubject(){var M=U.modal(tr("Fan tanlang"),'<div class="subj">'+subjects().map(function(s){return '<a class="subj-c" href="'+s.href+'" style="--c:'+s.c+'">'+ic(s.ic,"big")+'<b>'+tr(s.t)+'</b></a>'}).join("")+'</div>');
 $$(".subj-c",M.el).forEach(function(a){a.addEventListener("click",function(){try{sessionStorage.setItem("tb-subj",{"fizika.html":"fizika","tarix.html":"tarix","jahon.html":"jahon","ozbek.html":"ozbek","rus.html":"rus","lit.html":"lit"}[a.getAttribute("href")]||"iqtisod")}catch(e){}})})}

/* =========================================================
   OFLAYN REJIM (internetsiz ishlash) — sw.js bilan MessageChannel orqali
   ========================================================= */
function swAsk(msg,onMsg){msg.pack=SJ.id;if(!("serviceWorker" in navigator)||!navigator.serviceWorker.controller&&!navigator.serviceWorker.getRegistration){onMsg({type:"error",msg:"nosw"});return}
 navigator.serviceWorker.getRegistration().then(function(reg){var w=reg&&(reg.active||reg.waiting||reg.installing);if(!w){onMsg({type:"error",msg:"nosw"});return}
  var ch=new MessageChannel();ch.port1.onmessage=function(e){onMsg(e.data||{})};w.postMessage(msg,[ch.port2])}).catch(function(){onMsg({type:"error",msg:"nosw"})})}
function offStatus(cb){swAsk({cmd:"status"},function(d){cb(d.type==="status"?d:null)})}
function offBtn(){return location.protocol!=="file:"&&SJ.offline&&"serviceWorker" in navigator?'<button class="pbtn ghost offb" id="offBtn">'+ic("down")+'<span>'+tr("Internetsiz ishlash")+'</span><i class="offdot"></i></button>':""}
/* Ish stoliga o‘rnatish tugmasi faol bo‘lmasa — brauzerga qarab aniq yo‘l-yo‘riq */
function brw(){var u=navigator.userAgent||"";return /YaBrowser/.test(u)?"yandex":/OPR\//.test(u)?"opera":/Firefox\//.test(u)?"firefox":/Edg\//.test(u)?"edge":/Chrome\//.test(u)?"chrome":"other"}
function instHelp(){var b=brw(),a=SJ.appName||"Fizika";
 if(b==="chrome")return '<b>'+tr("Tugma faol bo‘lmasa")+':</b><ol><li>'+tr("Manzil qatorining o‘ng chetidagi «O‘rnatish» belgisini (⊕ yoki monitor belgisi) bosing.")+'</li><li>'+tr("Belgi bo‘lmasa — ilova bu kompyuterda allaqachon o‘rnatilgan (Google akkaunti orqali sinxronlangan bo‘lishi ham mumkin). Manzil qatoriga")+' <code>chrome://apps</code> '+tr("yozing → «")+esc(a)+tr("» ikonkasiga o‘ng tugma → «Создать ярлыки» → «Рабочий стол» belgisini qo‘ying.")+'</li><li>'+tr("Ilgari «Bekor qilish» bosilgan bo‘lsa, Chrome taklifni bir muddat ko‘rsatmaydi — ⋮ → «Saqlash va ulashish» → «Sahifani ilova sifatida o‘rnatish».")+'</li></ol>';
 if(b==="edge")return '<b>'+tr("Tugma faol bo‘lmasa")+':</b><ol><li>'+tr("Manzil qatoridagi «Ilova mavjud — o‘rnatish» belgisini bosing yoki … → «Ilovalar» → «Bu saytni ilova sifatida o‘rnatish».")+'</li><li>'+tr("O‘rnatgandan keyin chiqadigan oynada «Ish stolida yorliq yaratish» belgisini qo‘ying.")+'</li><li>'+tr("Ilova allaqachon o‘rnatilgan bo‘lsa: manzil qatoriga")+' <code>edge://apps</code> '+tr("yozing → «")+esc(a)+tr("» → o‘ng tugma → «Ярлык на рабочем столе».")+'</li></ol>';
 return '<b>'+tr("Bu brauzerda ish stoliga o‘rnatish ishlamaydi")+' ('+({yandex:"Yandex",opera:"Opera",firefox:"Firefox"}[b]||tr("noma’lum brauzer"))+').</b> '+tr("Saytni Google Chrome yoki Microsoft Edge’da oching (shu akkaunt bilan kiring), «Yuklab olish»ni bosing, so‘ng «Ish stoliga o‘rnatish»ni bosing. Yoki pastdagi yorliq faylidan foydalaning.")}
function offlineM(){var M=U.modal(tr("Internetsiz ishlash"),'<div class="offm"><p>'+(SJ.offText&&tr(SJ.offText)||tr("Darslikni kompyuterga bir marta yuklab oling — keyin 8, 9, 10-sinf fizika mavzulari, simulyatorlar, multfilmlar va testlar internetsiz ham ochiladi."))+'</p>'+
  '<div class="offbar"><i id="offFill"></i></div><p class="offst" id="offSt">'+tr("Tekshirilmoqda…")+'</p>'+
  '<button class="pbtn" id="offGo" disabled>'+ic("down")+'<span>'+tr("Yuklab olish")+'</span></button>'+
  '<div class="offinst"><b>'+tr("Ish stoliga o‘rnatish")+'</b><p id="instSt">'+(isApp()?tr("Darslik ilova sifatida ochilgan — ikonka ish stolida bor"):nm("Bitta tugma — ish stolida «Fizika» ikonkasi paydo bo‘ladi. Istalgan brauzerda ishlaydi, xohlagancha qayta o‘rnatish mumkin."))+'</p>'+
  '<button class="pbtn ghost" id="instGo">'+ic("full")+'<span>'+tr("Ish stoliga o‘rnatish")+'</span></button>'+
  '<div class="offhint pakhelp" id="pakHelp" hidden><b>'+tr("O‘rnatish paketi yuklanmoqda. Keyin:")+'</b><ol><li>'+tr("«Yuklanmalar» papkasidagi ZIP fayl ustida o‘ng tugma → «Извлечь все» (Extract all).")+'</li><li>'+tr("Chiqqan papkadagi «ORNATISH» faylini ikki marta bosing.")+'</li><li>'+tr("Windows «Компьютер защищен» desa: «Подробнее» → «Выполнить в любом случае».")+'</li><li>'+nm("Tayyor — ish stolida «Fizika» ikonkasi paydo bo‘ladi va darslik internetsiz ochiladi.")+'</li></ol><a href="#" id="pakAgain">'+tr("Yuklanmadimi? Qayta yuklab olish")+'</a></div>'+
  (brw()==="chrome"||brw()==="edge"?'<details class="offhint" id="instHint"><summary>'+tr("Brauzerning o‘zi orqali o‘rnatish (Chrome/Edge)")+'</summary>'+instHelp()+'</details>':'')+'</div>'+
'<ul class="offnote"><li>'+tr("Videolar internetsiz ko‘rinmaydi (ular YouTube’da).")+'</li><li>'+tr("Brauzer tarixini tozalashda «Sayt ma’lumotlari»ni o‘chirmang.")+'</li><li>'+tr("Internet chiqqanda yangilanishlar o‘zi yuklanadi.")+'</li></ul></div>');
 var fill=$("#offFill",M.el),st=$("#offSt",M.el),go=$("#offGo",M.el);
 function show(have,total){var p=total?Math.round(have/total*100):0;fill.style.width=p+"%";return p}
 function refresh(){offStatus(function(d){if(!d){st.textContent=tr("Bu brauzerda oflayn rejim ishlamaydi. Chrome yoki Edge’dan foydalaning.");return}
  var p=show(d.have,d.total);go.disabled=!navigator.onLine;
  if(d.have>=d.total&&d.on){st.innerHTML='<b class="ok">'+ic("check")+tr("Tayyor — internetsiz ishlaydi")+'</b> · '+d.total+' '+tr("fayl");go.querySelector("span").textContent=tr("Qayta tekshirish")}
  else st.textContent=(navigator.onLine?"":tr("Internet yo‘q. ")+"")+tr("Saqlangan")+": "+p+"% ("+d.have+"/"+d.total+")"})}
 go.onclick=function(){go.disabled=true;st.textContent=tr("Yuklanmoqda…");
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  swAsk({cmd:"download"},function(d){if(d.type==="progress"){var p=show(d.done,d.total);st.textContent=tr("Yuklanmoqda")+": "+p+"%"}
   else if(d.type==="done"){if(d.errors){st.textContent=tr("Ba’zi fayllar yuklanmadi")+" ("+d.errors+"). "+tr("Internetni tekshirib, qayta bosing.");go.disabled=false}else{refresh();U.toast(tr("Tayyor — internetsiz ishlaydi"));var ob=$("#offBtn");if(ob)ob.classList.add("ok")}}
   else if(d.type==="error"){st.textContent=tr("Xatolik. Sahifani yangilab, qayta urinib ko‘ring.");go.disabled=false}})};
 function paket(){var h=$("#pakHelp",M.el);if(h)h.hidden=false;var a=document.createElement("a");a.href="paket/"+SJ.id+".zip";a.download=(SJ.appName||"Darslik").replace(/[‘’']/g,"")+" - ornatish.zip";document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},1000);
  if(h)h.scrollIntoView({block:"nearest",behavior:"smooth"})}
 var pa=$("#pakAgain",M.el);if(pa)pa.onclick=function(e){e.preventDefault();paket()};
 var ig=$("#instGo",M.el);if(ig)ig.onclick=function(){
  /* brauzer o‘zi taklif qila olsa (Chrome/Edge, hali o‘rnatilmagan) — oddiy oyna; aks holda — har qanday brauzerda ishlaydigan paket */
  if(!instEv){paket();return}
  var ev=instEv;instEv=null;ev.prompt();
  (ev.userChoice||Promise.resolve({})).then(function(r){if(r&&r.outcome==="accepted"){$("#instSt",M.el).innerHTML='<b class="ok">'+ic("check")+nm("O‘rnatildi — ish stolidagi «Fizika» ikonkasidan oching")+'</b>';
    offStatus(function(d){if(d&&!(d.have>=d.total&&d.on)&&navigator.onLine&&!go.disabled)go.click()})}
   else paket()})};
 refresh()}

/* =========================================================
   ISHGA TUSHIRISH
   ========================================================= */
function api(path){var h={},tok=U.store("tb-token");if(tok)h.authorization="Bearer "+tok;
 return fetch(API+path,{headers:h,cache:"no-store"}).then(function(r){return r.json().catch(function(){return {}}).then(function(d){if(!r.ok){var e=new Error(d.message||r.status);e.status=r.status;throw e}return d})})}
function myCourses(){var g=(PH.user&&PH.user.grades)||[];return PH_ORDER.filter(function(id){return g.indexOf(id)>=0})}
/* ruscha va o‘zbekcha darsliklar alohida kurs: til tugmasi faqat ikkala tilga ruxsat bo‘lsa ko‘rinadi */
function cLang(c){return (c&&c.lang)||"uz"}
/* admin ikki tilli kursga (fizika) faqat bitta tilni ochgan bo‘lsa — shu til majburiy */
function gLang(c){var m=(PH.user&&PH.user.glang)||{};return c&&!c.lang&&(m[c.id]==="uz"||m[c.id]==="ru")?m[c.id]:null}
function langMode(){return PH_ORDER.some(function(id){return PH_COURSES[id]&&PH_COURSES[id].lang})}
function langCourses(){if(!langMode()||!COURSE)return myCourses();var L=cLang(COURSE);return myCourses().filter(function(id){return cLang(PH_COURSES[id])===L})}
function otherLangCourse(){if(!langMode()||!COURSE)return null;var L=cLang(COURSE),m=myCourses().filter(function(id){return cLang(PH_COURSES[id])!==L});if(!m.length)return null;var s=m.filter(function(id){return PH_COURSES[id].grade===COURSE.grade});return s[0]||m[0]}
function pickCourse(){var mine=myCourses(),st=U.store(CKEY);if(st&&mine.indexOf(st)>=0)return PH_COURSES[st];
 return PH_COURSES[mine.indexOf("f10")>=0?"f10":(mine[0]||PH_ORDER[0])]}
function switchCourse(id){if(COURSE&&COURSE.id===id)return;U.store(CKEY,id);location.hash="";location.reload()}
function start(user){PH.user=user;COURSE=pickCourse();
 var wl=COURSE.lang||gLang(COURSE)||(SJ.langs.indexOf(PL.lang)>=0?PL.lang:SJ.langs[0]),lf=0;try{lf=+sessionStorage.getItem("ph-lfix")||0}catch(e){}
 if(wl!==PL.lang&&lf<2){try{sessionStorage.setItem("ph-lfix",lf+1)}catch(e){}U.store(CKEY,COURSE.id);location.reload();return}
 try{sessionStorage.removeItem("ph-lfix")}catch(e){}
 document.documentElement.setAttribute("data-course",COURSE.id);
 var th=U.store("ph-theme");if(th)document.documentElement.setAttribute("data-theme",th);
 $("#pLoading").hidden=true;$("#papp").hidden=false;tools();U.teams.draw();
 loadScript(COURSE.dir+"/nb.js").catch(function(){}).then(route);
 if(!user.demo)api("/videos").then(function(v){PH.videos=v||{};if(/-video$/.test(location.hash))route()}).catch(function(){});
 if("serviceWorker" in navigator&&(location.protocol==="https:"||LOCAL)){var had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").catch(function(){});
  navigator.serviceWorker.addEventListener("controllerchange",function(){if(had){var rl=0;try{rl=+sessionStorage.getItem("ph-swrl")||0}catch(e){}
   /* yangi versiya: kutubxonada bo‘lsa bir marta avtomatik yangilanadi (yangi sinflar darhol ko‘rinadi) */
   if(!location.hash&&!rl){try{sessionStorage.setItem("ph-swrl","1")}catch(e){}location.reload();return}U.toast(tr("Yangilanish o‘rnatildi"))}had=true})}}
function demo(){start({email:"demo@local",demo:true,grades:PH_ORDER.slice()})}
var ss=function(k){try{return sessionStorage.getItem(k)}catch(e){return null}};
if(location.protocol==="file:"||ss("tb-demo")==="1"){demo();return}
var LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
function savedUser(){try{var u=JSON.parse(U.store("ph-user")||"null");return u&&U.store("tb-token")?u:null}catch(e){return null}}
function offlineStart(){var u=savedUser();
 if(u){u.offline=true;start(u);U.toast(tr("Internet yo‘q — oflayn rejimda ishlayapti"));return}
 if(LOCAL){demo();return}
 $("#pLoading").innerHTML='<div class="perr" style="--c:var(--cyan)">'+ic("cloudoff","big")+'<h3>'+tr("Internetga ulaning")+'</h3><p>'+tr("Birinchi marta kirish uchun internet kerak. Keyin darslik internetsiz ham ochiladi.")+'</p><button class="pbtn" onclick="location.reload()">'+tr("Qayta urinish")+'</button></div>'}
fetch(API+"/health",{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;
 if(!U.store("tb-token")){location.replace("index.html");return}
 api("/me").then(function(me){var g=me.grades||[],admin=me.role==="admin";
  if(!admin&&!g.some(function(x){return PH_COURSES[x]})){U.store("ph-user",null);location.replace("index.html");return}
  var u={email:me.email,admin:admin,grades:admin?Object.keys(PH_COURSES).concat(["8","9","11"]):g,glang:admin?{}:(me.glang||{})};
  U.store("ph-user",JSON.stringify(u));start(u)})
 .catch(function(e){if(e.status===401||e.status===403){U.store("tb-token",null);U.store("ph-user",null);location.replace("index.html")}else offlineStart()})
}).catch(offlineStart);
})();
