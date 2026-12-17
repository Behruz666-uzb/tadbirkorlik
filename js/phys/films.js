/* =========================================================
   Fizika multfilmlari. Har bir film — o‘z uslubida:
     tug      — komiks (arqon tortish, kuchlarni qo‘shish)
     pendulum — tarixga sayohat, eski qog‘oz uslubi (Galiley, Gyuygens)
     battery  — «noir» detektiv (ichki qarshilik, Om qonuni)
   Matn (subtitrlar) mavzu faylida: film:{art:"tug",scenes:[{cap:[..]},..]}
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,tr=PL.tr,ic=U.ic,F=PH.FILMS;

/* ---------- umumiy pleer ---------- */
function player(host,scenes,fd,style){var i=0,t=0,on=false,started=false,raf=0,last=0;
 scenes.forEach(function(s,k){s.cap=(fd.scenes[k]||{}).cap||[];s.d=s.d||Math.max(7,s.cap.length*4)});
 host.innerHTML='<div class="film f-'+style+'"><div class="fstage" id="fSt">'+scenes.map(function(s,k){return '<div class="fscene" data-s="'+k+'"></div>'}).join("")+'<div class="fcap" id="fCap"></div><button class="fbig" id="fBig" aria-label="'+tr("Ijro")+'"><span>'+ic("play")+'</span></button></div>'+
 '<div class="fctl"><button class="pbtn icon" id="fPl">'+ic("play")+'</button><div class="fbar">'+scenes.map(function(s,k){return '<span data-j="'+k+'"><i></i></span>'}).join("")+'</div><span class="fn" id="fN"></span></div></div>';
 function render(){$$(".fscene",host).forEach(function(el,k){if(k===i){el.innerHTML=scenes[k].svg;el.classList.add("on")}else{el.classList.remove("on");setTimeout(function(){if(k!==i)el.innerHTML=""},700)}});if(scenes[i].sfx&&started)scenes[i].sfx();$("#fN",host).textContent=(i+1)+" / "+scenes.length}
 function cap(){var s=scenes[i],n=s.cap.length,k=Math.min(n-1,Math.floor(t/(s.d/Math.max(1,n))));$("#fCap",host).innerHTML=n?s.cap[k]:""}
 function bar(){$$(".fbar i",host).forEach(function(e,k){e.style.width=(k<i?100:k>i?0:t/scenes[i].d*100)+"%"})}
 function loop(ts){if(!host.isConnected){on=false;return}var dt=last?(ts-last)/1000:0;last=ts;if(on){t+=dt;if(t>=scenes[i].d){if(i<scenes.length-1){i++;t=0;render()}else{t=scenes[i].d;on=false;btn()}}cap();bar()}raf=requestAnimationFrame(loop)}
 function btn(){$("#fPl",host).innerHTML=ic(on?"pause":"play");$("#fSt",host).classList.toggle("paused",!on)}
 function play(){if(!started){started=true;$("#fBig",host).hidden=true;render()}if(i===scenes.length-1&&t>=scenes[i].d){i=0;t=0;render()}on=true;last=0;btn()}
 $("#fBig",host).onclick=play;$("#fPl",host).onclick=function(){if(on){on=false;btn()}else play()};
 $$("[data-j]",host).forEach(function(b){b.onclick=function(){i=+b.dataset.j;t=0;if(!started){started=true;$("#fBig",host).hidden=true}render();cap();bar()}});
 $$(".fscene",host)[0].innerHTML=scenes[0].svg;$$(".fscene",host)[0].classList.add("on");cap();bar();btn();raf=requestAnimationFrame(loop);
 return function(){cancelAnimationFrame(raf)}}
var VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';

/* =========================================================
   KOMIKS: arqon tortish
   ========================================================= */
var CK='stroke="#111" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
function cDefs(){return '<defs><pattern id="ht" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3" fill="#000" opacity=".13"/></pattern>'+
 '<style>.cb{font-family:Bangers,Impact,sans-serif;letter-spacing:2px}.pull{animation:pull .5s ease-in-out infinite alternate}.wob{animation:wob 1.2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}.pop{animation:pop .6s cubic-bezier(.2,1.6,.4,1) both;transform-box:fill-box;transform-origin:center}.slideR{animation:sr 3s ease-in forwards}.d1{animation-delay:.6s}.d2{animation-delay:1.2s}.d3{animation-delay:1.8s}'+
 '@keyframes pull{to{transform:translateX(-10px)}}@keyframes wob{to{transform:rotate(-4deg) scale(1.05)}}@keyframes pop{from{transform:scale(0)}}@keyframes sr{to{transform:translateX(220px)}}</style></defs>'}
function panel(bg,inner){return '<svg '+VB+'>'+cDefs()+'<rect width="1600" height="900" fill="'+bg+'"/><rect width="1600" height="900" fill="url(#ht)"/>'+inner+'<rect x="18" y="18" width="1564" height="864" fill="none" stroke="#111" stroke-width="16" rx="10"/></svg>'}
function ckid(x,y,girl,dir,s,face){s=s||1;var sh=girl?"#facc15":"#3b82f6",pa=girl?"#16a34a":"#1e3a8a",hair=girl?"#92400e":"#111827";
 return '<g transform="translate('+x+' '+y+') scale('+(s*dir)+' '+s+')"><g transform="rotate(-14)">'+
 '<path d="M-14 0L-40 90M10 0L-10 94" '+CK+' fill="none" stroke-width="18"/><path d="M-14 0L-40 90M10 0L-10 94" stroke="'+(girl?"#64748b":pa)+'" stroke-width="10" stroke-linecap="round"/>'+
 (girl?'<path d="M-34 -6L30 -6L20 -70L-22 -70Z" fill="'+pa+'" '+CK+'/>':'')+'<rect x="-24" y="-100" width="48" height="'+(girl?40:100)+'" rx="16" fill="'+sh+'" '+CK+'/>'+
 '<path d="M0 -84L56 -70" '+CK+' stroke-width="18"/><path d="M0 -84L56 -70" stroke="#f5c6a5" stroke-width="10" stroke-linecap="round"/>'+
 '<circle cx="0" cy="-130" r="30" fill="#f5c6a5" '+CK+'/><path d="M-30 -134a30 30 0 0160 0'+(girl?'l8 30-14-14':'')+'z" fill="'+hair+'" '+CK+' stroke-width="4"/>'+(girl?'<circle cx="-28" cy="-128" r="12" fill="'+hair+'" '+CK+' stroke-width="4"/>':'')+
 '<circle cx="12" cy="-130" r="4" fill="#111"/>'+(face==="win"?'<path d="M2 -116q10 10 20 0" '+CK+' fill="#fff" stroke-width="3"/>':face==="sad"?'<path d="M4 -112q8-8 16 0" '+CK+' fill="none" stroke-width="3"/>':'<path d="M4 -116h16" '+CK+' stroke-width="4"/>')+'</g></g>'}
function bubble(x,y,w,h,txt,tail,fs){return '<g class="pop"><path d="M'+x+' '+y+'h'+w+'v'+h+'h'+(-w*.6)+'l'+(tail||-40)+' 50 10-50H'+x+'Z" fill="#fff" '+CK+'/><text x="'+(x+w/2)+'" y="'+(y+h/2+(fs||40)*.35)+'" text-anchor="middle" class="cb" font-size="'+(fs||40)+'" fill="#111">'+txt+'</text></g>'}
function boom(x,y,txt,col,r){var p="",n=14;for(var k=0;k<n*2;k++){var a=k*Math.PI/n,rr=k%2?r*.62:r;p+=(k?"L":"M")+(x+rr*Math.cos(a))+" "+(y+rr*Math.sin(a))}return '<g class="pop"><path d="'+p+'Z" fill="'+col+'" '+CK+'/><text x="'+x+'" y="'+(y+r*.2)+'" text-anchor="middle" class="cb" font-size="'+(r*.55)+'" fill="#111">'+txt+'</text></g>'}
function carr(x1,y,x2,col,lab){var d=x2>x1?1:-1;return '<g class="pop d1"><path d="M'+x1+' '+y+'H'+(x2-d*40)+'" stroke="#111" stroke-width="26" stroke-linecap="round"/><path d="M'+x1+' '+y+'H'+(x2-d*40)+'" stroke="'+col+'" stroke-width="14" stroke-linecap="round"/><path d="M'+x2+' '+y+'l'+(-d*60)+' -36v72z" fill="'+col+'" '+CK+'/><text x="'+((x1+x2)/2)+'" y="'+(y-30)+'" text-anchor="middle" class="cb" font-size="54" fill="#111">'+lab+'</text></g>'}
function rope(cx,y){return '<path d="M'+(cx-640)+' '+y+'H'+(cx+640)+'" stroke="#111" stroke-width="20" stroke-linecap="round"/><path d="M'+(cx-640)+' '+y+'H'+(cx+640)+'" stroke="#d97706" stroke-width="10" stroke-linecap="round" stroke-dasharray="18 10"/><rect x="'+(cx-12)+'" y="'+(y-50)+'" width="24" height="100" fill="#ef4444" '+CK+'/>'}
function teamsScene(shift,face1,face2,cls){var cx=800+shift,y=560,t='<g class="'+(cls||"")+'">'+rope(cx,y-150);
 [0,1].forEach(function(k){t+=ckid(cx-200-k*150,y,0,-1,1,face1)});[0,1,2].forEach(function(k){t+=ckid(cx+200+k*150,y,1,1,1,face2)});return t+'</g>'}
F.tug=function(host,fd){var g='<rect y="700" width="1600" height="200" fill="#86efac"/><rect y="700" width="1600" height="16" fill="#111"/>';
 var S=[
  {svg:panel("#fde68a",'<rect y="620" width="1600" height="280" fill="#86efac"/><rect y="620" width="1600" height="14" fill="#111"/><rect x="260" y="120" width="1080" height="210" rx="20" fill="#ef4444" '+CK+' class="wob"/><text x="800" y="270" text-anchor="middle" class="cb" font-size="150" fill="#fff" stroke="#111" stroke-width="6">'+(PL.ru?"ПЕРЕТЯГИВАНИЕ!":"ARQON TORTISH!")+'</text>'+boom(1360,520,PL.ru?"ВАУ!":"VAU!","#22d3ee",120)+ckid(430,760,0,1,.9,"win")+ckid(600,760,1,1,.9,"win"))},
  {svg:panel("#bfdbfe",g+teamsScene(0,"","")+bubble(120,90,560,150,PL.ru?"Мы сильнее!":"Biz kuchliroqmiz!",60)+bubble(980,90,560,150,PL.ru?"Ну, посмотрим!":"Ko‘ramiz hali!",-60))},
  {svg:panel("#fecaca",g+teamsScene(0,"","","pull")+carr(640,240,160,"#3b82f6","2 × 300 = 600 N")+carr(960,240,1500,"#eab308","3 × 250 = 750 N")+boom(800,120,PL.ru?"ТЯНИ!":"TORT!","#f97316",100))},
  {svg:panel("#bbf7d0",g+teamsScene(0,"sad","win","slideR")+boom(1250,150,PL.ru?"УРА!":"YUTDIK!","#facc15",130)+carr(700,330,1000,"#f97316","150 N →"))},
  {svg:panel("#e0e7ff",'<rect x="160" y="120" width="1000" height="560" rx="16" fill="#14532d" '+CK+'/><text x="210" y="220" class="cb" font-size="64" fill="#fff">F = F₁ + F₂ + …</text><text x="210" y="320" class="cb" font-size="56" fill="#fde047">750 N − 600 N = 150 N</text>'+
   '<path d="M230 470H530" stroke="#60a5fa" stroke-width="14"/><path d="M230 470l40-24v48z" fill="#60a5fa"/><path d="M640 470H1060" stroke="#facc15" stroke-width="14"/><path d="M1060 470l-40-24v48z" fill="#facc15"/><text x="210" y="610" class="cb" font-size="50" fill="#fff">'+(PL.ru?"РАВНОДЕЙСТВУЮЩАЯ →":"NATIJAVIY KUCH →")+'</text>'+
   '<g transform="translate(1340 760)"><path d="M-30 0L-40 -130M30 0L40 -130" '+CK+' stroke-width="16"/><rect x="-50" y="-300" width="100" height="180" rx="24" fill="#7c3aed" '+CK+'/><circle cx="0" cy="-350" r="52" fill="#f5c6a5" '+CK+'/><path d="M-52 -360a52 52 0 01104 0z" fill="#9ca3af" '+CK+'/><circle cx="-18" cy="-352" r="5"/><circle cx="18" cy="-352" r="5"/><rect x="-36" y="-372" width="72" height="22" rx="10" fill="none" '+CK+' stroke-width="4"/><path d="M-50 -260L-230 -380" '+CK+' stroke-width="16"/></g>'+bubble(1180,90,380,130,PL.ru?"Сложим силы!":"Kuchlarni qo‘shamiz!",-40,40))},
  {svg:panel("#fef9c3",'<rect x="120" y="470" width="560" height="40" fill="#92400e" '+CK+'/><path d="M170 510v240M630 510v240" '+CK+' stroke-width="22"/><rect x="300" y="380" width="200" height="90" fill="#ef4444" '+CK+'/>'+
   '<path d="M400 470v170" stroke="#3b82f6" stroke-width="16"/><path d="M400 660l-24-40h48z" fill="#3b82f6"/><text x="420" y="640" class="cb" font-size="50" fill="#3b82f6">mg</text><path d="M400 380V230" stroke="#16a34a" stroke-width="16"/><path d="M400 200l-24 40h48z" fill="#16a34a"/><text x="420" y="240" class="cb" font-size="50" fill="#16a34a">N</text>'+boom(250,170,"= 0","#4ade80",90)+
   '<g transform="translate(1180 640)"><rect x="-180" y="-120" width="300" height="110" rx="24" fill="#ef4444" '+CK+'/><circle cx="-110" cy="0" r="38" fill="#111"/><circle cx="60" cy="0" r="38" fill="#111"/><rect x="-140" y="-190" width="180" height="80" rx="18" fill="#bae6fd" '+CK+'/></g>'+ckid(1440,700,0,-1,.9,"")+carr(1300,330,980,"#f97316","F")+boom(1060,170,PL.ru?"ПОЕХАЛИ!":"QO‘ZG‘ALDI!","#a78bfa",100))}
 ];
 S[2].sfx=function(){U.tone(180,.3,"sawtooth",0,.06);U.tone(220,.3,"sawtooth",.3,.06)};S[3].sfx=function(){U.win()};S[0].sfx=function(){U.tone(660,.15,"square",0,.06);U.tone(880,.2,"square",.15,.06)};
 return player(host,S,fd,"comic")};

/* =========================================================
   TARIXGA SAYOHAT: mayatnik (eski qog‘oz, sepiya)
   ========================================================= */
function sepia(inner,year,place){return '<svg '+VB+'><defs><radialGradient id="vg" cx=".5" cy=".45" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3b2410" stop-opacity=".7"/></radialGradient>'+
 '<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .12 0 0 0 .16 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>'+
 '<linearGradient id="sgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d27a"/><stop offset="1" stop-color="#a87b1d"/></linearGradient>'+
 '<radialGradient id="sflame"><stop offset="0" stop-color="#fff7d6"/><stop offset=".5" stop-color="#fbbf24"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>'+
 '<style>.tl{font-family:"Special Elite",Georgia,serif}.pv{transform-box:view-box}'+
 '.kb{animation:kb 16s ease-out both}.beat{animation:bt 1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.gear{animation:gr 8s linear infinite;transform-box:fill-box;transform-origin:center}.gearR{animation:gr 8s linear infinite reverse;transform-box:fill-box;transform-origin:center}'+
 '.fade{animation:fd 1.2s ease both}.d1{animation-delay:.8s}.d2{animation-delay:1.8s}.d3{animation-delay:3s}.flk{animation:flk 1.8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}'+
 '@keyframes kb{from{transform:scale(1.04)}to{transform:scale(1)}}@keyframes bt{0%,100%{transform:scale(1)}12%{transform:scale(1.28)}}@keyframes gr{to{transform:rotate(360deg)}}@keyframes fd{from{opacity:0;transform:translateY(16px)}}@keyframes flk{to{transform:scaleY(.86) scaleX(1.06)}}'+
 '@keyframes swg{from{transform:rotate(calc(var(--a) * -1))}to{transform:rotate(var(--a))}}@keyframes spin{to{transform:rotate(360deg)}}</style></defs>'+
 '<rect width="1600" height="900" fill="#ead7b0"/><g class="kb" style="transform-origin:800px 400px">'+inner+'</g><rect width="1600" height="900" fill="#ead7b0" filter="url(#rough)"/><rect width="1600" height="900" fill="url(#vg)"/>'+
 (year?'<g><rect x="60" y="50" width="'+(year.length*34+80)+'" height="86" fill="#3b2410" opacity=".88" transform="rotate(-2 60 50)"/><text x="96" y="112" class="tl" font-size="54" fill="#f5e6c8" transform="rotate(-2 60 50)">'+year+'</text></g>':'')+
 (place?'<g><rect x="'+(1540-place.length*23-50)+'" y="52" width="'+(place.length*23+50)+'" height="66" fill="#f5e6c8" stroke="#3b2410" stroke-width="3" transform="rotate(1.5 1540 52)"/><text x="1515" y="98" text-anchor="end" class="tl" font-size="38" fill="#3b2410" transform="rotate(1.5 1540 52)">'+place+'</text></g>':'')+'</svg>'}
var INK="#3b2410",PAPER="#f5e6c8";
/* tebranuvchi guruh: osilish nuqtasi (x,y), amplituda a (gradus), yarim davr t (s) */
function swing(x,y,a,t,inner){return '<g class="pv" style="transform-origin:'+x+'px '+y+'px;--a:'+a+'deg;animation:swg '+t+'s ease-in-out infinite alternate">'+inner+'</g>'}
function chandelier(x,y,len){var by=y+len;return '<path d="M'+x+' '+y+'V'+by+'" stroke="'+INK+'" stroke-width="4"/><g transform="translate('+x+' '+by+')"><path d="M-110 0h220l-34 34h-152z" fill="url(#sgold)" stroke="'+INK+'" stroke-width="4"/><path d="M-80 34q80 40 160 0" fill="none" stroke="'+INK+'" stroke-width="3"/>'+
 [-85,-42,0,42,85].map(function(d){return '<rect x="'+(d-7)+'" y="-40" width="14" height="40" rx="3" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="3"/><ellipse cx="'+d+'" cy="-52" rx="9" ry="15" fill="url(#sflame)" class="flk"/>'}).join("")+'</g>'}
function chibi(seat){/* arg‘imchoqdagi bola: o‘tirgan holda, sodda va silliq */return '<g transform="translate(0 '+seat+')"><rect x="-26" y="-70" width="52" height="62" rx="20" fill="#9a3412" stroke="'+INK+'" stroke-width="4"/><circle cx="0" cy="-96" r="26" fill="#e8c39e" stroke="'+INK+'" stroke-width="4"/><path d="M-26 -102a26 26 0 0152 0q-10 -10 -26 -8t-26 8z" fill="'+INK+'"/><circle cx="9" cy="-96" r="3.5" fill="'+INK+'"/><path d="M2 -84q7 6 14 0" stroke="'+INK+'" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-20 -8l30 4 6 46" stroke="#1e3a8a" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 -60l-14 -40M22 -60l14 -40" stroke="#e8c39e" stroke-width="10" stroke-linecap="round"/></g>'}
F.pendulum=function(host,fd){var R=PL.ru;
 var arch='<path d="M140 680V330q0-230 230-230t230 230V680" fill="#d8bf8c" stroke="'+INK+'" stroke-width="5"/><path d="M1000 680V330q0-230 230-230t230 230V680" fill="#d8bf8c" stroke="'+INK+'" stroke-width="5"/>';
 var S=[
  /* 1. Piza sobori, 1583: qandil tebranadi, Galiley pulsini sanaydi */
  {svg:sepia('<rect width="1600" height="900" fill="#e2c995"/>'+arch+
    '<rect y="680" width="1600" height="220" fill="#c7aa72"/><path d="M0 680H1600" stroke="'+INK+'" stroke-width="5"/>'+swing(800,40,14,1.6,chandelier(800,40,380))+
    '<g transform="translate(330 680)"><path d="M-120 0q10-150 90-180q40-14 80 0q80 30 90 180z" fill="'+INK+'"/><circle cx="10" cy="-230" r="56" fill="'+INK+'"/><path d="M60 -150q60 10 110 -40" stroke="'+INK+'" stroke-width="30" stroke-linecap="round" fill="none"/></g>'+
    '<g class="fade d1"><rect x="1040" y="430" width="380" height="170" rx="14" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="4"/><g transform="translate(1110 515)"><g class="beat"><path d="M0 30L-40-6a24 24 0 0140-30 24 24 0 0140 30z" fill="#b91c1c"/></g></g><text x="1180" y="500" class="tl" font-size="34" fill="'+INK+'">'+(R?"пульс":"puls")+'</text><text x="1180" y="560" class="tl" font-size="46" fill="#7c2d12">1, 2, 3…</text></g>',"1583",R?"Пиза":"Piza")},
  /* 2. Kichik va katta amplituda — davr bir xil */
  {svg:sepia('<rect width="1600" height="900" fill="#e2c995"/><path d="M120 120H1480" stroke="'+INK+'" stroke-width="12" stroke-linecap="round"/>'+swing(480,120,6,1.6,chandelier(480,120,330))+swing(1120,120,24,1.6,chandelier(1120,120,330))+
    '<g class="fade d1"><text x="480" y="600" text-anchor="middle" class="tl" font-size="44" fill="'+INK+'">A '+(R?"малая":"kichik")+'</text><text x="1120" y="600" text-anchor="middle" class="tl" font-size="44" fill="'+INK+'">A '+(R?"большая":"katta")+'</text></g>'+
    '<g class="fade d2"><rect x="680" y="250" width="240" height="96" rx="12" fill="'+PAPER+'" stroke="#7c2d12" stroke-width="4"/><text x="800" y="316" text-anchor="middle" class="tl" font-size="56" fill="#7c2d12">T₁ = T₂</text></g>',"",R?"Галилео Галилей":"Galileo Galiley")},
  /* 3. Gyuygensning mayatnikli soati, 1656 */
  {svg:sepia('<rect width="1600" height="900" fill="#e2c995"/><rect y="680" width="1600" height="220" fill="#c7aa72"/><path d="M0 680H1600" stroke="'+INK+'" stroke-width="5"/>'+
    '<path d="M630 680V110q0-70 170-80q170 10 170 80V680z" fill="#8a5a2b" stroke="'+INK+'" stroke-width="7"/><circle cx="800" cy="200" r="128" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="7"/>'+
    [0,1,2,3,4,5,6,7,8,9,10,11].map(function(k){var a=k*Math.PI/6,big=k%3===0;return '<line x1="'+(800+(big?96:104)*Math.sin(a))+'" y1="'+(200-(big?96:104)*Math.cos(a))+'" x2="'+(800+116*Math.sin(a))+'" y2="'+(200-116*Math.cos(a))+'" stroke="'+INK+'" stroke-width="'+(big?7:4)+'"/>'}).join("")+
    /* soat millari soat markazi atrofida aylanadi */'<g class="pv" style="transform-origin:800px 200px;animation:spin 120s linear infinite"><path d="M800 200L800 136" stroke="'+INK+'" stroke-width="10" stroke-linecap="round"/></g><g class="pv" style="transform-origin:800px 200px;animation:spin 10s linear infinite"><path d="M800 214L800 108" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/></g><circle cx="800" cy="200" r="11" fill="'+INK+'"/>'+
    '<rect x="680" y="350" width="240" height="310" rx="10" fill="#5a381d" stroke="'+INK+'" stroke-width="5"/>'+swing(800,350,12,1,'<path d="M800 350V590" stroke="#b8860b" stroke-width="7"/><circle cx="800" cy="610" r="34" fill="url(#sgold)" stroke="'+INK+'" stroke-width="4"/>')+
    '<g transform="translate(450 330)"><g class="gear"><circle r="74" fill="none" stroke="'+INK+'" stroke-width="18" stroke-dasharray="16 12"/><circle r="48" fill="none" stroke="'+INK+'" stroke-width="6"/><circle r="14" fill="'+INK+'"/></g></g><g transform="translate(1110 470)"><g class="gearR"><circle r="54" fill="none" stroke="'+INK+'" stroke-width="15" stroke-dasharray="13 10"/><circle r="11" fill="'+INK+'"/></g></g>'+
    '<g class="fade d2"><rect x="1080" y="230" width="380" height="130" rx="10" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="4" transform="rotate(2 1270 295)"/><text x="1270" y="316" text-anchor="middle" font-family="Lora,serif" font-style="italic" font-weight="700" font-size="54" fill="#7c2d12" transform="rotate(2 1270 295)">T = 2π√(l/g)</text></g>',"1656",R?"Христиан Гюйгенс":"Xristian Gyuygens")},
  /* 4. Bugun: uzun va qisqa arg‘imchoq */
  {svg:sepia('<rect width="1600" height="900" fill="#dfe6c8"/><circle cx="1380" cy="190" r="70" fill="#f3d27a" opacity=".8"/><rect y="640" width="1600" height="260" fill="#a7b37a"/><path d="M0 640H1600" stroke="'+INK+'" stroke-width="4"/>'+
    '<path d="M180 80H1420" stroke="'+INK+'" stroke-width="18" stroke-linecap="round"/><path d="M200 80L150 640M1400 80L1450 640M800 80V640" stroke="'+INK+'" stroke-width="12"/>'+
    swing(500,80,16,1.3,'<path d="M455 80V500M545 80V500" stroke="'+INK+'" stroke-width="4"/><rect x="440" y="496" width="120" height="16" rx="4" fill="#8a5a2b" stroke="'+INK+'" stroke-width="3"/><g transform="translate(500 504)">'+chibi(0)+'</g>')+
    swing(1100,80,16,.75,'<path d="M1055 80V300M1145 80V300" stroke="'+INK+'" stroke-width="4"/><rect x="1040" y="296" width="120" height="16" rx="4" fill="#8a5a2b" stroke="'+INK+'" stroke-width="3"/><g transform="translate(1100 304)">'+chibi(0)+'</g>')+
    '<g class="fade d2"><text x="500" y="620" text-anchor="middle" class="tl" font-size="40" fill="'+INK+'">l '+(R?"длинная":"uzun")+' → T '+(R?"больше":"katta")+'</text><text x="1100" y="620" text-anchor="middle" class="tl" font-size="40" fill="'+INK+'">l '+(R?"короткая":"qisqa")+' → T '+(R?"меньше":"kichik")+'</text></g>',"",R?"Сегодня":"Bugun")},
  /* 5. Oyda va Yerda — bir xil mayatnik */
  {svg:'<svg '+VB+'><defs><style>.pv{transform-box:view-box}@keyframes swg{from{transform:rotate(calc(var(--a) * -1))}to{transform:rotate(var(--a))}}.fade{animation:fd 1.2s ease both}.d1{animation-delay:.8s}@keyframes fd{from{opacity:0;transform:translateY(16px)}}</style></defs><rect width="1600" height="900" fill="#0b1026"/>'+
    [[120,80],[300,210],[520,60],[700,150],[980,90],[1200,230],[1460,70],[1530,320],[90,380],[640,300],[1320,420]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#fff" opacity=".8"/>'}).join("")+
    '<path d="M0 560q200-30 400-10t400-10V900H0z" fill="#9ca3af"/><circle cx="180" cy="640" r="34" fill="#6b7280"/><circle cx="560" cy="700" r="22" fill="#6b7280"/>'+
    '<path d="M800 560q200-30 400 0t400-10V900H800z" fill="#4d7c0f"/><path d="M800 560V900" stroke="#1e293b" stroke-width="6"/>'+
    '<path d="M260 120H540" stroke="#e5e7eb" stroke-width="10" stroke-linecap="round"/>'+swing(400,120,18,2.45,'<line x1="400" y1="120" x2="400" y2="440" stroke="#e5e7eb" stroke-width="4"/><circle cx="400" cy="460" r="28" fill="#fbbf24"/>')+
    '<path d="M1060 120H1340" stroke="#e5e7eb" stroke-width="10" stroke-linecap="round"/>'+swing(1200,120,18,1,'<line x1="1200" y1="120" x2="1200" y2="440" stroke="#e5e7eb" stroke-width="4"/><circle cx="1200" cy="460" r="28" fill="#22d3ee"/>')+
    '<g class="fade d1"><text x="400" y="620" text-anchor="middle" font-family="Exo 2,sans-serif" font-weight="800" font-size="42" fill="#fbbf24">'+(R?"Луна":"Oy")+': T ≈ 4,9 '+(R?"с":"s")+'</text><text x="1200" y="620" text-anchor="middle" font-family="Exo 2,sans-serif" font-weight="800" font-size="42" fill="#e0f2fe">'+(R?"Земля":"Yer")+': T ≈ 2,0 '+(R?"с":"s")+'</text></g></svg>'}
 ];
 S[0].sfx=function(){U.tone(392,.6,"sine",0,.05);U.tone(523,.8,"sine",.5,.05)};S[2].sfx=function(){[0,1,2,3].forEach(function(k){U.tone(k%2?900:700,.05,"square",k,.06)})};
 return player(host,S,fd,"sepia")};

/* =========================================================
   NOIR DETEKTIV: «Xira fonar ishi» (ichki qarshilik)
   Silliq, sekin animatsiyalar; odam qiyofasi o‘rniga buyumlar va dalillar.
   ========================================================= */
var NF='font-family="Special Elite,Georgia,serif"',NL='font-family="Lora,Georgia,serif" font-style="italic" font-weight="700"';
function noir(inner,o){o=o||{};return '<svg '+VB+'><defs>'+
 '<linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1220"/><stop offset="1" stop-color="#1a1f2e"/></linearGradient>'+
 '<radialGradient id="nbeam" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#fff7d6" stop-opacity=".9"/><stop offset=".55" stop-color="#fde68a" stop-opacity=".35"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="nhalo"><stop offset="0" stop-color="#fde68a" stop-opacity=".9"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="nvig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>'+
 '<linearGradient id="nmetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ca3af"/><stop offset=".5" stop-color="#e5e7eb"/><stop offset="1" stop-color="#6b7280"/></linearGradient>'+
 '<linearGradient id="nold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#57534e"/><stop offset=".5" stop-color="#a8a29e"/><stop offset="1" stop-color="#44403c"/></linearGradient>'+
 '<linearGradient id="nnew" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#065f46"/><stop offset=".5" stop-color="#10b981"/><stop offset="1" stop-color="#064e3b"/></linearGradient>'+
 '<pattern id="nrain" width="120" height="160" patternUnits="userSpaceOnUse"><path d="M100 0l-14 40M40 70l-14 40M80 120l-10 30" stroke="#93c5fd" stroke-width="2" stroke-linecap="round" opacity=".28"/></pattern>'+
 '<pattern id="ncork" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#7c5a3a"/><circle cx="8" cy="10" r="2" fill="#6b4c30"/><circle cx="28" cy="26" r="2.5" fill="#8a6644"/><circle cx="18" cy="34" r="1.5" fill="#5e4229"/></pattern>'+
 '<style>.nrn{animation:nrn 1.1s linear infinite}.nfl{animation:nfl 3.2s ease-in-out infinite}.nfl2{animation:nfl2 4s ease-in-out infinite}.nflow{animation:nflow 2.6s linear infinite}.nslow{animation:nflow 7s linear infinite}'+
 '.ntype{animation:ntype 1.6s steps(24) both}.nin{animation:nin 1s cubic-bezier(.2,.8,.2,1) both}.nst{animation:nst .55s cubic-bezier(.2,1.7,.4,1) both;transform-box:fill-box;transform-origin:center}.nglass{animation:ngl 7s ease-in-out infinite alternate}.nsp{animation:nsp .35s steps(2) infinite}.nglow{animation:ngw 2.4s ease-in-out infinite alternate}'+
 '.d1{animation-delay:.6s}.d2{animation-delay:1.2s}.d3{animation-delay:1.8s}.d4{animation-delay:2.6s}.d5{animation-delay:3.4s}'+
 '@keyframes nrn{to{transform:translate(-28px,160px)}}@keyframes nfl{0%,100%{opacity:.55}45%{opacity:.35}50%{opacity:.6}55%{opacity:.3}}@keyframes nfl2{0%,100%{opacity:.85}50%{opacity:1}}@keyframes nflow{to{stroke-dashoffset:-160}}'+
 '@keyframes ntype{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}@keyframes nin{from{opacity:0;transform:translateY(24px)}}@keyframes nst{from{opacity:0;transform:scale(2.4) rotate(-14deg)}}'+
 '@keyframes ngl{from{transform:translate(0,0)}to{transform:translate(-330px,10px)}}@keyframes nsp{50%{opacity:.2}}@keyframes ngw{from{opacity:.55}to{opacity:1}}</style></defs>'+
 '<rect width="1600" height="900" fill="url(#nsky)"/>'+inner+(o.rain===false?'':'<rect x="-200" y="-200" width="2000" height="1300" fill="url(#nrain)" class="nrn"/>')+'<rect width="1600" height="900" fill="url(#nvig)"/>'+
 (o.title?'<g class="nin"><rect x="60" y="54" width="'+(o.title.length*26+60)+'" height="74" rx="6" fill="#f5f0e1" transform="rotate(-1.5 60 54)"/><text x="90" y="104" '+NF+' font-size="40" fill="#1c1917" transform="rotate(-1.5 60 54)">'+o.title+'</text></g>':'')+'</svg>'}
/* batareya (yonboshlab): x,y — chap yuqori burchak */
function batt(x,y,w,h,old,lab){var g=old?"url(#nold)":"url(#nnew)";return '<g transform="translate('+x+' '+y+')"><rect width="'+w+'" height="'+h+'" rx="'+(h*.18)+'" fill="'+g+'" stroke="#0b0f19" stroke-width="5"/><rect x="'+w+'" y="'+(h*.3)+'" width="'+(h*.16)+'" height="'+(h*.4)+'" rx="4" fill="url(#nmetal)" stroke="#0b0f19" stroke-width="4"/>'+
 '<rect x="'+(w*.06)+'" y="'+(h*.18)+'" width="'+(w*.5)+'" height="'+(h*.64)+'" rx="8" fill="#0b0f19" opacity=".35"/><text x="'+(w*.31)+'" y="'+(h*.62)+'" text-anchor="middle" '+NF+' font-size="'+(h*.34)+'" fill="#f5f5f4">1,5 V</text>'+
 '<text x="'+(w*.82)+'" y="'+(h*.66)+'" text-anchor="middle" font-family="Exo 2,sans-serif" font-weight="900" font-size="'+(h*.5)+'" fill="#f5f5f4">+</text>'+(old?'<path d="M'+(w*.62)+' '+(h*.1)+'l18 30-12 10 16 26" stroke="#1c1917" stroke-width="4" fill="none"/><circle cx="'+(w*.7)+'" cy="'+(h*.86)+'" r="9" fill="#a3e635" opacity=".6"/>':'')+
 (lab?'<text x="'+(w/2)+'" y="'+(h+52)+'" text-anchor="middle" '+NF+' font-size="38" fill="'+(old?'#fca5a5':'#86efac')+'">'+lab+'</text>':'')+'</g>'}
function lamp(cx,cy,on,s){s=s||1;return '<g transform="translate('+cx+' '+cy+') scale('+s+')">'+(on>0?'<circle r="'+(70+on*90)+'" fill="url(#nhalo)" opacity="'+(.25+on*.6)+'" class="nglow"/>':'')+
 '<path d="M-38 -10a46 46 0 1176 0c-10 14-14 24-14 40h-48c0-16-4-26-14-40z" fill="'+(on>0?'#fef3c7':'#57534e')+'" fill-opacity="'+(on>0?.35+on*.6:.5)+'" stroke="#e7e5e4" stroke-width="4"/><path d="M-14 22v-26l8 8 6-10 6 10 8-8v26" stroke="'+(on>0?'#f59e0b':'#78716c')+'" stroke-width="4" fill="none"/><rect x="-26" y="32" width="52" height="34" rx="6" fill="url(#nmetal)" stroke="#1f2937" stroke-width="3"/></g>'}
function torch(x,y,a){return '<g transform="translate('+x+' '+y+') rotate('+a+')"><rect x="-210" y="-34" width="200" height="68" rx="16" fill="#27272a" stroke="#52525b" stroke-width="4"/><rect x="-170" y="-34" width="18" height="68" fill="#3f3f46"/><rect x="-130" y="-34" width="18" height="68" fill="#3f3f46"/><path d="M-12 -34h40l26 -22v112l-26 -22h-40z" fill="url(#nmetal)" stroke="#52525b" stroke-width="4"/><rect x="-100" y="-46" width="34" height="14" rx="4" fill="#ef4444"/></g>'}
F.battery=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. Tungi ko‘cha: xira fonar */
  {svg:noir('<rect x="0" y="520" width="1600" height="380" fill="#111827"/><g opacity=".9">'+[0,1,2,3,4,5,6,7].map(function(r){return Array.apply(null,Array(9)).map(function(_,c){return '<rect x="'+(c*180+(r%2?90:0)-60)+'" y="'+(60+r*58)+'" width="172" height="52" rx="3" fill="#1e2433" stroke="#151a26" stroke-width="3"/>'}).join("")}).join("")+'</g>'+
   '<rect x="0" y="520" width="1600" height="12" fill="#0b0f19"/><path d="M0 760q800-40 1600 0" stroke="#1f2937" stroke-width="3" fill="none" opacity=".6"/>'+
   '<g transform="translate(1180 130)"><rect x="-6" y="0" width="12" height="390" fill="#27272a"/><path d="M-6 6h-70" stroke="#27272a" stroke-width="10"/><path d="M-110 6h70l-12 30h-46z" fill="#3f3f46"/><ellipse cx="-87" cy="40" rx="26" ry="8" fill="#fde68a" opacity=".5" class="nfl2"/></g>'+
   '<g transform="translate(870 300)"><rect x="-150" y="-110" width="300" height="220" fill="#e7e0cf" transform="rotate(3)"/><text x="0" y="-30" text-anchor="middle" '+NF+' font-size="40" fill="#1c1917" transform="rotate(3)">'+(R?"РАЗЫСКИВАЕТСЯ":"QIDIRUVDA")+'</text><text x="0" y="70" text-anchor="middle" '+NL+' font-size="110" fill="#7f1d1d" transform="rotate(3)">?</text></g>'+
   '<path d="M420 480L1060 170V430L420 560Z" fill="url(#nbeam)" class="nfl"/><ellipse cx="900" cy="330" rx="170" ry="150" fill="#fde68a" opacity=".12" class="nfl"/>'+torch(430,520,-14),{title:R?"ДЕЛО № 33: ТУСКЛЫЙ ФОНАРИК":"ISH № 33: XIRA FONAR"})},
  /* 2. Dalillar taxtasi: eski va yangi batareya, lupa */
  {svg:noir('<rect x="140" y="70" width="1320" height="640" rx="14" fill="url(#ncork)" stroke="#3f2a17" stroke-width="18"/>'+
   '<g transform="rotate(-2 480 330)"><rect x="300" y="170" width="380" height="300" fill="#f5f0e1"/>'+batt(345,250,260,110,true,R?"СТАРАЯ":"ESKI")+'<circle cx="490" cy="186" r="12" fill="#dc2626"/></g>'+
   '<g transform="rotate(2 1120 330)"><rect x="930" y="170" width="380" height="300" fill="#f5f0e1"/>'+batt(975,250,260,110,false,R?"НОВАЯ":"YANGI")+'<circle cx="1120" cy="186" r="12" fill="#dc2626"/></g>'+
   '<path d="M490 186Q805 300 1120 186" stroke="#dc2626" stroke-width="5" fill="none"/>'+
   '<g class="nin d2"><rect x="560" y="540" width="480" height="120" fill="#fef3c7" transform="rotate(-1 800 600)"/><text x="800" y="590" text-anchor="middle" '+NF+' font-size="36" fill="#1c1917" transform="rotate(-1 800 600)">'+(R?"ЭДС одинакова: ℰ = 1,5 В":"EYuK bir xil: ℰ = 1,5 V")+'</text><text x="800" y="638" text-anchor="middle" '+NF+' font-size="36" fill="#b91c1c" transform="rotate(-1 800 600)">'+(R?"Подозреваемый: r":"Gumondor: r")+'</text></g>'+
   '<g class="nglass"><g transform="translate(1180 330)"><circle r="120" fill="#bae6fd" fill-opacity=".12" stroke="#d6d3d1" stroke-width="16"/><circle r="120" fill="none" stroke="#57534e" stroke-width="4"/><path d="M84 84l110 110" stroke="#44403c" stroke-width="34" stroke-linecap="round"/><path d="M-60 -50a80 80 0 0140 -30" stroke="#fff" stroke-width="8" opacity=".5" fill="none" stroke-linecap="round"/></g></g>',{rain:false})},
  /* 3. Kesik ko‘rinish: tok oqimi, ℰ = IR + Ir */
  {svg:noir('<rect x="0" y="0" width="1600" height="900" fill="#0d1321"/>'+
   '<path d="M380 230H1180V530H380" fill="none" stroke="#e5e7eb" stroke-width="12" stroke-linejoin="round"/><path d="M380 230H1180V530H380" fill="none" stroke="#38bdf8" stroke-width="8" stroke-dasharray="4 36" stroke-linecap="round" class="nslow"/>'+
   '<g transform="translate(180 300)"><rect width="300" height="160" rx="28" fill="url(#nold)" stroke="#0b0f19" stroke-width="6"/><rect x="40" y="40" width="220" height="80" rx="12" fill="#1c1917" stroke="#fca5a5" stroke-width="3" stroke-dasharray="10 8"/>'+
   '<path d="M60 80h30l12-22 24 44 24-44 24 44 24-44 12 22h30" stroke="#f87171" stroke-width="7" fill="none" stroke-linejoin="round"/><text x="150" y="-22" text-anchor="middle" '+NL+' font-size="54" fill="#fca5a5">r</text><circle cx="150" cy="80" r="70" fill="#ef4444" opacity=".18" class="nglow"/></g>'+
   lamp(1180,380,.25,1.25)+'<text x="1290" y="390" '+NL+' font-size="54" fill="#fde68a">R</text>'+
   '<g class="nin d1"><text x="780" y="165" text-anchor="middle" '+NL+' font-size="72" fill="#f8fafc">I = ℰ / (R + r)</text></g>'+
   '<g class="nin d3" transform="translate(420 610)"><text x="0" y="-18" '+NF+' font-size="34" fill="#e7e5e4">ℰ = IR + Ir</text><rect width="760" height="56" rx="12" fill="#1f2937"/><rect width="380" height="56" rx="12" fill="#fbbf24"/><rect x="380" width="380" height="56" rx="12" fill="#ef4444"/><text x="190" y="38" text-anchor="middle" '+NF+' font-size="30" fill="#1c1917">U = IR</text><text x="570" y="38" text-anchor="middle" '+NF+' font-size="30" fill="#fff">Ir</text></g>',{rain:false})},
  /* 4. Ish yopildi: yangi batareya, yorqin lampa */
  {svg:noir('<rect x="0" y="0" width="1600" height="900" fill="#0d1321"/><rect x="180" y="110" width="700" height="560" fill="#f5f0e1" transform="rotate(-2 530 390)"/>'+
   '<g transform="rotate(-2 530 390)"><text x="230" y="190" '+NF+' font-size="40" fill="#1c1917">'+(R?"ДЕЛО № 33":"ISH № 33")+'</text><path d="M230 212H830" stroke="#1c1917" stroke-width="3"/>'+
   '<text x="230" y="300" '+NF+' font-size="34" fill="#1c1917" class="ntype">'+(R?"Новая батарейка: r мало":"Yangi batareya: r kichik")+'</text><text x="230" y="370" '+NF+' font-size="34" fill="#1c1917" class="ntype d2">'+(R?"Ток большой → свет яркий":"Tok katta → yorug‘lik kuchli")+'</text>'+
   '<text x="230" y="470" '+NL+' font-size="58" fill="#1e3a8a" class="nin d3">I = ℰ / (R + r) ↑</text>'+
   '<g class="nst d5"><rect x="470" y="530" width="360" height="100" rx="10" fill="none" stroke="#b91c1c" stroke-width="8" transform="rotate(-8 650 580)"/><text x="650" y="600" text-anchor="middle" '+NF+' font-size="50" fill="#b91c1c" transform="rotate(-8 650 580)">'+(R?"ДЕЛО ЗАКРЫТО":"ISH YOPILDI")+'</text></g></g>'+
   batt(1010,560,320,130,false,"")+'<path d="M1010 625H960V360H1150" stroke="#e5e7eb" stroke-width="10" fill="none"/><path d="M1382 625H1430V360H1310" stroke="#e5e7eb" stroke-width="10" fill="none"/><path d="M960 625V360H1150M1430 625V360H1310" stroke="#38bdf8" stroke-width="7" stroke-dasharray="4 30" fill="none" class="nflow"/>'+lamp(1230,330,1,1.3),{rain:false})},
  /* 5. Ogohlantirish: qisqa tutashuv */
  {svg:noir('<rect x="0" y="0" width="1600" height="900" fill="#120b0b"/>'+[0,1].map(function(k){return '<g transform="translate(0 '+(k?690:60)+') rotate('+(k?2:-2)+' 800 40)"><rect x="-50" width="1700" height="70" fill="#facc15"/>'+Array.apply(null,Array(20)).map(function(_,i){return '<path d="M'+(i*90-40)+' 0h44l-40 70h-44z" fill="#111"/>'}).join("")+'</g>'}).join("")+
   batt(560,370,480,170,false,"")+'<path d="M1040 430h70v-190H500v215h60" stroke="#e5e7eb" stroke-width="14" fill="none" stroke-linejoin="round"/><path d="M1040 430h70v-190H500v215h60" stroke="#ef4444" stroke-width="10" fill="none" stroke-dasharray="16 16" class="nflow" stroke-linejoin="round"/>'+
   '<g class="nsp"><circle cx="1110" cy="300" r="60" fill="#fde047" opacity=".35"/><path d="M1110 250l-16 40h22l-18 44M1150 270l30-20M1160 320l34 6M1070 262l-26-24" stroke="#fde047" stroke-width="8" fill="none" stroke-linecap="round"/></g>'+
   '<g class="nin d2"><text x="800" y="630" text-anchor="middle" '+NL+' font-size="80" fill="#fca5a5">I = ℰ / r</text></g>'+
   '<g class="nst d1"><circle cx="300" cy="300" r="96" fill="#b91c1c" stroke="#fff" stroke-width="10"/><text x="300" y="332" text-anchor="middle" font-family="Exo 2,sans-serif" font-weight="900" font-size="110" fill="#fff">!</text></g>',{rain:false,title:R?"ОПАСНО!":"XAVFLI!"})}
 ];
 S[0].sfx=function(){U.tone(98,1.4,"sine",0,.07);U.tone(147,1.2,"sine",.6,.05)};S[3].sfx=function(){U.tone(523,.12,"triangle",2.6,.06);U.tone(784,.3,"triangle",2.75,.06)};S[4].sfx=function(){U.no()};
 return player(host,S,fd,"noir")};
})();
