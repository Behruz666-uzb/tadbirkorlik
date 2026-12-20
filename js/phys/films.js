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
F._player=player;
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
 '<style>.ftl{font-family:"Special Elite",Georgia,serif}.fpv{transform-box:view-box}'+
 '.kb{animation:kb 16s ease-out both}.beat{animation:bt 1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.gear{animation:gr 8s linear infinite;transform-box:fill-box;transform-origin:center}.gearR{animation:gr 8s linear infinite reverse;transform-box:fill-box;transform-origin:center}'+
 '.fade{animation:fd 1.2s ease both}.d1{animation-delay:.8s}.d2{animation-delay:1.8s}.d3{animation-delay:3s}.flk{animation:flk 1.8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}'+
 '@keyframes kb{from{transform:scale(1.04)}to{transform:scale(1)}}@keyframes bt{0%,100%{transform:scale(1)}12%{transform:scale(1.28)}}@keyframes gr{to{transform:rotate(360deg)}}@keyframes fd{from{opacity:0;transform:translateY(16px)}}@keyframes flk{to{transform:scaleY(.86) scaleX(1.06)}}'+
 '@keyframes swg{from{transform:rotate(calc(var(--a) * -1))}to{transform:rotate(var(--a))}}@keyframes spin{to{transform:rotate(360deg)}}</style></defs>'+
 '<rect width="1600" height="900" fill="#ead7b0"/><g class="kb" style="transform-origin:800px 400px">'+inner+'</g><rect width="1600" height="900" fill="#ead7b0" filter="url(#rough)"/><rect width="1600" height="900" fill="url(#vg)"/>'+
 (year?'<g><rect x="60" y="50" width="'+(year.length*34+80)+'" height="86" fill="#3b2410" opacity=".88" transform="rotate(-2 60 50)"/><text x="96" y="112" class="ftl" font-size="54" fill="#f5e6c8" transform="rotate(-2 60 50)">'+year+'</text></g>':'')+
 (place?'<g><rect x="'+(1540-place.length*23-50)+'" y="52" width="'+(place.length*23+50)+'" height="66" fill="#f5e6c8" stroke="#3b2410" stroke-width="3" transform="rotate(1.5 1540 52)"/><text x="1515" y="98" text-anchor="end" class="ftl" font-size="38" fill="#3b2410" transform="rotate(1.5 1540 52)">'+place+'</text></g>':'')+'</svg>'}
var INK="#3b2410",PAPER="#f5e6c8";
/* tebranuvchi guruh: osilish nuqtasi (x,y), amplituda a (gradus), yarim davr t (s) */
function swing(x,y,a,t,inner){return '<g class="fpv" style="transform-origin:'+x+'px '+y+'px;--a:'+a+'deg;animation:swg '+t+'s ease-in-out infinite alternate">'+inner+'</g>'}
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
    '<g class="fade d1"><rect x="1040" y="430" width="380" height="170" rx="14" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="4"/><g transform="translate(1110 515)"><g class="beat"><path d="M0 30L-40-6a24 24 0 0140-30 24 24 0 0140 30z" fill="#b91c1c"/></g></g><text x="1180" y="500" class="ftl" font-size="34" fill="'+INK+'">'+(R?"пульс":"puls")+'</text><text x="1180" y="560" class="ftl" font-size="46" fill="#7c2d12">1, 2, 3…</text></g>',"1583",R?"Пиза":"Piza")},
  /* 2. Kichik va katta amplituda — davr bir xil */
  {svg:sepia('<rect width="1600" height="900" fill="#e2c995"/><path d="M120 120H1480" stroke="'+INK+'" stroke-width="12" stroke-linecap="round"/>'+swing(480,120,6,1.6,chandelier(480,120,330))+swing(1120,120,24,1.6,chandelier(1120,120,330))+
    '<g class="fade d1"><text x="480" y="600" text-anchor="middle" class="ftl" font-size="44" fill="'+INK+'">A '+(R?"малая":"kichik")+'</text><text x="1120" y="600" text-anchor="middle" class="ftl" font-size="44" fill="'+INK+'">A '+(R?"большая":"katta")+'</text></g>'+
    '<g class="fade d2"><rect x="680" y="250" width="240" height="96" rx="12" fill="'+PAPER+'" stroke="#7c2d12" stroke-width="4"/><text x="800" y="316" text-anchor="middle" class="ftl" font-size="56" fill="#7c2d12">T₁ = T₂</text></g>',"",R?"Галилео Галилей":"Galileo Galiley")},
  /* 3. Gyuygensning mayatnikli soati, 1656 */
  {svg:sepia('<rect width="1600" height="900" fill="#e2c995"/><rect y="680" width="1600" height="220" fill="#c7aa72"/><path d="M0 680H1600" stroke="'+INK+'" stroke-width="5"/>'+
    '<path d="M630 680V110q0-70 170-80q170 10 170 80V680z" fill="#8a5a2b" stroke="'+INK+'" stroke-width="7"/><circle cx="800" cy="200" r="128" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="7"/>'+
    [0,1,2,3,4,5,6,7,8,9,10,11].map(function(k){var a=k*Math.PI/6,big=k%3===0;return '<line x1="'+(800+(big?96:104)*Math.sin(a))+'" y1="'+(200-(big?96:104)*Math.cos(a))+'" x2="'+(800+116*Math.sin(a))+'" y2="'+(200-116*Math.cos(a))+'" stroke="'+INK+'" stroke-width="'+(big?7:4)+'"/>'}).join("")+
    /* soat millari soat markazi atrofida aylanadi */'<g class="fpv" style="transform-origin:800px 200px;animation:spin 120s linear infinite"><path d="M800 200L800 136" stroke="'+INK+'" stroke-width="10" stroke-linecap="round"/></g><g class="fpv" style="transform-origin:800px 200px;animation:spin 10s linear infinite"><path d="M800 214L800 108" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/></g><circle cx="800" cy="200" r="11" fill="'+INK+'"/>'+
    '<rect x="680" y="350" width="240" height="310" rx="10" fill="#5a381d" stroke="'+INK+'" stroke-width="5"/>'+swing(800,350,12,1,'<path d="M800 350V590" stroke="#b8860b" stroke-width="7"/><circle cx="800" cy="610" r="34" fill="url(#sgold)" stroke="'+INK+'" stroke-width="4"/>')+
    '<g transform="translate(450 330)"><g class="gear"><circle r="74" fill="none" stroke="'+INK+'" stroke-width="18" stroke-dasharray="16 12"/><circle r="48" fill="none" stroke="'+INK+'" stroke-width="6"/><circle r="14" fill="'+INK+'"/></g></g><g transform="translate(1110 470)"><g class="gearR"><circle r="54" fill="none" stroke="'+INK+'" stroke-width="15" stroke-dasharray="13 10"/><circle r="11" fill="'+INK+'"/></g></g>'+
    '<g class="fade d2"><rect x="1080" y="230" width="380" height="130" rx="10" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="4" transform="rotate(2 1270 295)"/><text x="1270" y="316" text-anchor="middle" font-family="Lora,serif" font-style="italic" font-weight="700" font-size="54" fill="#7c2d12" transform="rotate(2 1270 295)">T = 2π√(l/g)</text></g>',"1656",R?"Христиан Гюйгенс":"Xristian Gyuygens")},
  /* 4. Bugun: uzun va qisqa arg‘imchoq */
  {svg:sepia('<rect width="1600" height="900" fill="#dfe6c8"/><circle cx="1380" cy="190" r="70" fill="#f3d27a" opacity=".8"/><rect y="640" width="1600" height="260" fill="#a7b37a"/><path d="M0 640H1600" stroke="'+INK+'" stroke-width="4"/>'+
    '<path d="M180 80H1420" stroke="'+INK+'" stroke-width="18" stroke-linecap="round"/><path d="M200 80L150 640M1400 80L1450 640M800 80V640" stroke="'+INK+'" stroke-width="12"/>'+
    swing(500,80,16,1.3,'<path d="M455 80V500M545 80V500" stroke="'+INK+'" stroke-width="4"/><rect x="440" y="496" width="120" height="16" rx="4" fill="#8a5a2b" stroke="'+INK+'" stroke-width="3"/><g transform="translate(500 504)">'+chibi(0)+'</g>')+
    swing(1100,80,16,.75,'<path d="M1055 80V300M1145 80V300" stroke="'+INK+'" stroke-width="4"/><rect x="1040" y="296" width="120" height="16" rx="4" fill="#8a5a2b" stroke="'+INK+'" stroke-width="3"/><g transform="translate(1100 304)">'+chibi(0)+'</g>')+
    '<g class="fade d2"><text x="500" y="620" text-anchor="middle" class="ftl" font-size="40" fill="'+INK+'">l '+(R?"длинная":"uzun")+' → T '+(R?"больше":"katta")+'</text><text x="1100" y="620" text-anchor="middle" class="ftl" font-size="40" fill="'+INK+'">l '+(R?"короткая":"qisqa")+' → T '+(R?"меньше":"kichik")+'</text></g>',"",R?"Сегодня":"Bugun")},
  /* 5. Oyda va Yerda — bir xil mayatnik */
  {svg:'<svg '+VB+'><defs><style>.fpv{transform-box:view-box}@keyframes swg{from{transform:rotate(calc(var(--a) * -1))}to{transform:rotate(var(--a))}}.fade{animation:fd 1.2s ease both}.d1{animation-delay:.8s}@keyframes fd{from{opacity:0;transform:translateY(16px)}}</style></defs><rect width="1600" height="900" fill="#0b1026"/>'+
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

/* =========================================================
   RETRO KOSMIK PLAKAT: Nyuton to‘pidan Voyajergacha (3-mavzu)
   Tekis geometrik shakllar, cheklangan rang palitrasi, silliq orbitalar.
   ========================================================= */
(function(){var F=PH.FILMS,U=PU,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';
var NAVY="#14213d",CREAM="#f4ecd8",RED="#d1495b",MUST="#edae49",TEAL="#00798c",INKY="#0b1426";
function poster(inner,tag){return '<svg '+VB+'><defs><pattern id="ht2" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="'+CREAM+'" opacity=".18"/></pattern>'+
 '<style>.rp{font-family:"Exo 2",sans-serif;font-weight:900;letter-spacing:3px}.orb{transform-box:view-box}.fadeP{animation:fp 1.2s ease both}.d1{animation-delay:.7s}.d2{animation-delay:1.6s}.d3{animation-delay:2.6s}.tw{animation:tw 2.2s ease-in-out infinite alternate}.flm{animation:flm .18s steps(2) infinite}.blink{animation:bl 1s steps(2) infinite}'+
 '@keyframes fp{from{opacity:0;transform:translateY(18px)}}@keyframes tw{from{opacity:.25}to{opacity:1}}@keyframes flm{50%{transform:scaleY(.8)}}@keyframes bl{50%{opacity:.15}}@keyframes rot{to{transform:rotate(360deg)}}@keyframes rise{from{transform:translateY(0)}to{transform:translateY(-520px)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+NAVY+'"/><rect width="1600" height="900" fill="url(#ht2)"/>'+[[120,90],[340,210],[560,70],[900,140],[1180,60],[1420,200],[1520,90],[260,420],[1460,420],[760,40]].map(function(p,i){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i%3?2.5:4)+'" fill="'+CREAM+'" class="tw" style="animation-delay:'+(i*.3)+'s"/>'}).join("")+inner+
 (tag?'<g><rect x="60" y="50" width="'+(tag.length*30+70)+'" height="84" fill="'+RED+'"/><text x="95" y="108" class="rp" font-size="48" fill="'+CREAM+'">'+tag+'</text></g>':'')+'</svg>'}
function earth(cx,cy,r){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+TEAL+'"/><path d="M'+(cx-r*.6)+' '+(cy-r*.3)+'q'+(r*.3)+'-'+(r*.3)+' '+(r*.6)+'-'+(r*.05)+'t'+(r*.4)+' '+(r*.25)+'q-'+(r*.2)+' '+(r*.3)+'-'+(r*.6)+' '+(r*.15)+'z M'+(cx+r*.1)+' '+(cy+r*.35)+'q'+(r*.3)+'-'+(r*.1)+' '+(r*.5)+' '+(r*.1)+'q-'+(r*.1)+' '+(r*.3)+'-'+(r*.45)+' '+(r*.2)+'z" fill="'+MUST+'" opacity=".85"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+CREAM+'" stroke-width="5"/>'}
/* orbita bo‘ylab aylanuvchi jism: markaz, radius, davr (s) */
function orbiter(cx,cy,r,T,inner,ry){ry=ry||r;return '<g class="orb" style="transform-origin:'+cx+'px '+cy+'px;animation:rot '+T+'s linear infinite"><g transform="translate('+(cx+r)+' '+cy+')">'+inner+'</g></g>'}
function sputnik(s){s=s||1;return '<g transform="scale('+s+')"><circle r="20" fill="'+CREAM+'"/><path d="M-14 10l-50 40M-6 16l-30 56M14 10l50 40M6 16l30 56" stroke="'+CREAM+'" stroke-width="3"/></g>'}
function rocket(x,y,s,flame){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 -150q34 40 34 110v90h-68v-90q0-70 34-110z" fill="'+CREAM+'"/><path d="M-34 10l-36 60v24l36-20zM34 10l36 60v24l-36-20z" fill="'+RED+'"/><circle cy="-60" r="16" fill="'+TEAL+'" stroke="'+INKY+'" stroke-width="5"/><path d="M-34 50h68" stroke="'+RED+'" stroke-width="12"/>'+(flame?'<g class="flm" style="transform-box:fill-box;transform-origin:50% 0"><path d="M-26 52q26 120 52 0z" fill="'+MUST+'"/><path d="M-12 52q12 70 24 0z" fill="'+CREAM+'"/></g>':'')+'</g>'}
F.space=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. Nyuton to‘pi */
  {svg:poster(earth(800,1060,560)+'<path d="M770 506l30-40 30 40z" fill="'+INKY+'"/><rect x="790" y="452" width="56" height="20" rx="6" fill="'+CREAM+'" transform="rotate(-4 800 462)"/>'+
    ['M846 460q120 10 180 160','M846 460q240 0 360 260','M846 460q420 -10 560 380'].map(function(d,i){return '<path d="'+d+'" fill="none" stroke="'+MUST+'" stroke-width="5" stroke-dasharray="14 12" class="fadeP d'+(i+1)+'"/>'}).join("")+
    '<g class="fadeP d3"><circle cx="800" cy="1060" r="610" fill="none" stroke="'+RED+'" stroke-width="5" stroke-dasharray="20 14"/></g>'+
    '<g class="fadeP d1"><rect x="1080" y="200" width="420" height="120" fill="'+CREAM+'"/><text x="1290" y="275" text-anchor="middle" class="rp" font-size="40" fill="'+NAVY+'">I. NEWTON · 1687</text></g>',R?"ПУШКА НЬЮТОНА":"NYUTON TO‘PI")},
  /* 2. Sputnik-1 */
  {svg:poster(earth(800,470,190)+'<circle cx="800" cy="470" r="300" fill="none" stroke="'+CREAM+'" stroke-width="3" stroke-dasharray="6 12" opacity=".6"/>'+orbiter(800,470,300,9,sputnik(1.1))+
    '<g class="fadeP d1"><text x="1230" y="300" class="rp" font-size="64" fill="'+MUST+'">7,9</text><text x="1230" y="350" class="rp" font-size="30" fill="'+CREAM+'">'+(R?"КМ/С":"KM/S")+'</text></g><g class="blink"><text x="400" y="300" class="rp" font-size="34" fill="'+CREAM+'">BIP · BIP</text></g>',R?"4 ОКТЯБРЯ 1957":"1957-YIL 4-OKTABR")},
  /* 3. Gagarin, Vostok-1 */
  {svg:poster('<g style="animation:rise 6s ease-in both">'+rocket(800,640,1.5,true)+'</g><rect y="760" width="1600" height="140" fill="'+INKY+'"/><path d="M640 760V560h30v200M930 760V560h30v200" stroke="'+RED+'" stroke-width="10"/>'+
    '<g class="fadeP d2"><rect x="1080" y="200" width="420" height="200" fill="'+CREAM+'"/><text x="1290" y="270" text-anchor="middle" class="rp" font-size="38" fill="'+NAVY+'">«VOSTOK-1»</text><text x="1290" y="340" text-anchor="middle" class="rp" font-size="46" fill="'+RED+'">108 '+(R?"МИН":"MIN")+'</text></g>',R?"12 АПРЕЛЯ 1961":"1961-YIL 12-APREL")},
  /* 4. Ikkinchi va uchinchi kosmik tezlik */
  {svg:poster('<circle cx="260" cy="470" r="90" fill="'+MUST+'"/><circle cx="260" cy="470" r="120" fill="'+MUST+'" opacity=".2"/>'+
    '<ellipse cx="600" cy="470" rx="340" ry="200" fill="none" stroke="'+CREAM+'" stroke-width="3" stroke-dasharray="6 12" opacity=".5"/><circle cx="940" cy="470" r="34" fill="'+TEAL+'"/>'+
    '<path d="M940 470C1100 420 1300 300 1560 160" fill="none" stroke="'+RED+'" stroke-width="6" stroke-dasharray="18 12" class="fadeP d1"/><g class="fadeP d2"><g transform="translate(1380 250) rotate(-30)">'+sputnik(.9)+'</g></g>'+
    '<g class="fadeP d1"><text x="1000" y="620" class="rp" font-size="46" fill="'+MUST+'">11,2 '+(R?"КМ/С":"KM/S")+'</text></g><g class="fadeP d3"><text x="1000" y="680" class="rp" font-size="46" fill="'+RED+'">16,7 '+(R?"КМ/С":"KM/S")+'</text></g>',R?"ВОЯДЖЕР · 1977":"VOYAJER · 1977")},
  /* 5. Uch tezlik */
  {svg:poster([[7.9,TEAL,R?"СПУТНИК ЗЕМЛИ":"YER YO‘LDOSHI"],[11.2,MUST,R?"СПУТНИК СОЛНЦА":"QUYOSH YO‘LDOSHI"],[16.7,RED,R?"ПОКИДАЕТ СИСТЕМУ":"TIZIMNI TARK ETADI"]].map(function(c,i){var x=180+i*440;return '<g class="fadeP d'+(i+1)+'"><rect x="'+x+'" y="200" width="360" height="400" fill="'+c[1]+'"/><text x="'+(x+180)+'" y="380" text-anchor="middle" class="rp" font-size="110" fill="'+CREAM+'">'+(""+c[0]).replace(".",",")+'</text><text x="'+(x+180)+'" y="440" text-anchor="middle" class="rp" font-size="34" fill="'+CREAM+'">'+(R?"КМ/С":"KM/S")+'</text><text x="'+(x+180)+'" y="540" text-anchor="middle" class="rp" font-size="26" fill="'+INKY+'">'+c[2]+'</text></g>'}).join(""),R?"ТРИ КОСМИЧЕСКИЕ":"UCH KOSMIK TEZLIK")}
 ];
 S[1].sfx=function(){[0,.5,1,1.5].forEach(function(t){U.tone(880,.12,"sine",t,.05)})};S[2].sfx=function(){U.tone(70,2,"sawtooth",0,.05)};
 return PH.FILMS._player(host,S,fd,"space")};
})();

/* =========================================================
   QOG‘OZ APLIKATSIYA (paper cut-out): «Og‘irlik qayerga yo‘qoladi?» (5-mavzu)
   Qatlamli qog‘oz shakllar, yumshoq soyalar, pastel ranglar.
   ========================================================= */
(function(){var F=PH.FILMS,U=PU,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';
var BG="#f6efe4",INK="#3d3a4b",PEACH="#f4a582",MINT="#8fd3c1",SKY="#9cc9e6",LIL="#b8a6d9",SUN="#f7d06b",ROSE="#e8807f";
function paper(inner,label){return '<svg '+VB+'><defs><filter id="ps" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#3d3a4b" flood-opacity=".22"/></filter>'+
 '<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2"/><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .25 0 0 0 0 .2 0 0 0 .07 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>'+
 '<style>.pp{filter:url(#ps)}.cap2{font-family:"Exo 2",sans-serif;font-weight:800}.fpv{transform-box:view-box}.fin{animation:pf 1s ease both}.d1{animation-delay:.6s}.d2{animation-delay:1.4s}.d3{animation-delay:2.4s}'+
 '@keyframes pf{from{opacity:0;transform:translateY(20px)}}@keyframes bob{50%{transform:translateY(-14px)}}@keyframes spinS{to{transform:rotate(360deg)}}@keyframes upd{0%,100%{transform:translateY(40px)}50%{transform:translateY(-40px)}}@keyframes dnd{0%,100%{transform:translateY(-40px)}50%{transform:translateY(40px)}}@keyframes drift{0%{transform:translate(0,0) rotate(-6deg)}50%{transform:translate(40px,-24px) rotate(8deg)}100%{transform:translate(0,0) rotate(-6deg)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+BG+'"/>'+inner+'<rect width="1600" height="900" fill="'+BG+'" filter="url(#grain)"/>'+
 (label?'<g class="pp"><rect x="70" y="60" width="'+(label.length*22+60)+'" height="70" rx="35" fill="#fff"/><text x="100" y="106" class="cap2" font-size="34" fill="'+INK+'">'+label+'</text></g>':'')+'</svg>'}
function person(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-30" y="-180" width="60" height="96" rx="26" fill="'+(col||LIL)+'"/><rect x="-26" y="-90" width="22" height="90" rx="10" fill="'+INK+'"/><rect x="4" y="-90" width="22" height="90" rx="10" fill="'+INK+'"/><circle cy="-212" r="32" fill="#f1c7a3"/><path d="M-32 -218a32 32 0 0164 0q-14-20-32-16t-32 16z" fill="'+INK+'"/><circle cx="11" cy="-212" r="4" fill="'+INK+'"/></g>'}
function lift(dir,num){var anim=dir>0?"upd":"dnd";return '<rect x="560" y="0" width="480" height="900" fill="#e9dfcf"/><rect x="560" y="0" width="16" height="900" fill="#d6c7b0"/><rect x="1024" y="0" width="16" height="900" fill="#d6c7b0"/>'+
 '<g class="fpv" style="animation:'+anim+' 5s ease-in-out infinite"><line x1="800" y1="-200" x2="800" y2="150" stroke="'+INK+'" stroke-width="6"/><g class="pp"><rect x="620" y="150" width="360" height="470" rx="26" fill="#fff"/></g><rect x="640" y="170" width="320" height="430" rx="18" fill="'+SKY+'" opacity=".35"/>'+
 '<rect x="720" y="560" width="160" height="30" rx="10" fill="'+INK+'"/><rect x="750" y="566" width="100" height="18" rx="4" fill="#20232f"/><text x="800" y="582" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="17" fill="'+MINT+'">'+num+' kg</text>'+person(800,558,.95,dir>0?PEACH:MINT)+'</g>'+
 '<g class="pp fin d1"><circle cx="1260" cy="330" r="90" fill="#fff"/><path d="M1260 '+(dir>0?280:380)+'l-40 '+(dir>0?60:-60)+'h80z" fill="'+(dir>0?ROSE:MINT)+'"/></g>'}
F.paper=function(host,fd){var R=PL.ru;
 var S=[
  {svg:paper('<rect x="0" y="640" width="1600" height="260" fill="#e3d6c1"/>'+lift(1,72)+'<g class="pp fin d2"><rect x="150" y="300" width="330" height="140" rx="24" fill="#fff"/><text x="315" y="385" text-anchor="middle" class="cap2" font-size="54" fill="'+ROSE+'">P &gt; mg</text></g>',R?"Лифт: вверх":"Lift: yuqoriga")},
  {svg:paper('<rect x="0" y="640" width="1600" height="260" fill="#e3d6c1"/>'+lift(-1,48)+'<g class="pp fin d2"><rect x="150" y="300" width="330" height="140" rx="24" fill="#fff"/><text x="315" y="385" text-anchor="middle" class="cap2" font-size="54" fill="#3e9c86">P &lt; mg</text></g>',R?"Лифт: вниз":"Lift: pastga")},
  {svg:paper('<circle cx="1320" cy="190" r="80" fill="'+SUN+'" class="pp"/><g class="pp"><path d="M0 640Q800 240 1600 640V900H0Z" fill="'+MINT+'"/></g><path d="M0 640Q800 240 1600 640" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="40 30"/>'+
    '<g style="offset-path:path(\'M0 620Q800 220 1600 620\');offset-rotate:auto;animation:mv 7s linear infinite"><g class="pp" transform="translate(0 -30)"><rect x="-80" y="-40" width="160" height="52" rx="18" fill="'+ROSE+'"/><path d="M-50 -40l20-30h64l26 30z" fill="'+ROSE+'"/><path d="M-24 -66h34v24h-48z" fill="#fff" opacity=".8"/><circle cx="-46" cy="14" r="18" fill="'+INK+'"/><circle cx="46" cy="14" r="18" fill="'+INK+'"/></g></g>'+
    '<style>@keyframes mv{from{offset-distance:0%}to{offset-distance:100%}}</style><g class="pp fin d2"><rect x="620" y="160" width="360" height="120" rx="24" fill="#fff"/><text x="800" y="238" text-anchor="middle" class="cap2" font-size="44" fill="'+INK+'">P = m(g − υ²/R)</text></g>',R?"Выпуклый мост":"Qavariq ko‘prik")},
  {svg:paper('<circle cx="800" cy="380" r="250" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="30 24"/><g class="fpv" style="transform-origin:800px 380px;animation:spinS 6s linear infinite"><g transform="translate(800 130)" class="pp"><path d="M-90 0h150q30 0 30 16t-30 16h-150z" fill="'+PEACH+'"/><path d="M-20 0l-40-50h30l50 50zM-20 32l-40 50h30l50-50z" fill="'+ROSE+'"/><circle cx="40" cy="12" r="10" fill="#fff"/></g></g>'+
    '<g class="pp fin d2"><rect x="1120" y="560" width="380" height="120" rx="24" fill="#fff"/><text x="1310" y="638" text-anchor="middle" class="cap2" font-size="44" fill="'+ROSE+'">P = m(g + υ²/R)</text></g><g class="pp fin d1"><rect x="110" y="560" width="300" height="110" rx="24" fill="#fff"/><text x="260" y="630" text-anchor="middle" class="cap2" font-size="40" fill="'+INK+'">1913</text></g>',R?"Петля Нестерова":"Nesterov halqasi")},
  {svg:paper('<rect width="1600" height="900" fill="#2b2d42"/>'+[[200,120],[420,300],[1300,140],[1480,360],[640,90],[980,200],[1180,520],[300,560]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" fill="#fff" opacity=".8"/>'}).join("")+
    '<g class="pp"><rect x="420" y="160" width="760" height="420" rx="60" fill="#d9dce8"/></g><rect x="470" y="210" width="660" height="320" rx="40" fill="#c4c9dc"/>'+
    '<g style="animation:drift 7s ease-in-out infinite;transform-origin:700px 380px" class="fpv"><g transform="translate(700 380) rotate(-20)" class="pp"><rect x="-70" y="-40" width="40" height="120" rx="16" fill="#cfd4e3"/><rect x="-50" y="-60" width="100" height="140" rx="40" fill="#fff"/><path d="M-50 -20l-70 -40M50 -20l70 -50" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="M-26 70l-20 90M26 70l30 86" stroke="#fff" stroke-width="34" stroke-linecap="round"/><circle cy="-100" r="56" fill="#fff"/><path d="M-36 -104a36 30 0 0172 0v6a36 26 0 01-72 0z" fill="#2b2d42"/><path d="M-20 -112q14-10 30-4" stroke="#9cc9e6" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="-24" y="-20" width="48" height="30" rx="8" fill="#e8807f"/></g></g>'+
    '<g style="animation:bob 3s ease-in-out infinite" class="fpv"><circle cx="1000" cy="320" r="34" fill="'+SKY+'" class="pp"/><circle cx="990" cy="310" r="10" fill="#fff" opacity=".7"/></g>'+
    '<g class="pp fin d2"><rect x="1240" y="620" width="300" height="100" rx="24" fill="#fff"/><text x="1390" y="687" text-anchor="middle" class="cap2" font-size="48" fill="'+INK+'">P = 0</text></g>',R?"Невесомость":"Vaznsizlik")}
 ];
 S[0].sfx=function(){U.tone(330,.2,"sine",0,.05);U.tone(440,.25,"sine",.2,.05)};S[4].sfx=function(){U.tone(523,.6,"sine",0,.04);U.tone(659,.8,"sine",.4,.04)};
 return F._player(host,S,fd,"paper")};
})();

/* =========================================================
   PAPIRUS (Qadimgi Misr freskasi): «Piramidalar va qiya tekislik» (8-mavzu)
   Tekis profil shakllar, oxra-ko‘k palitra, ierogliflarga o‘xshash bezaklar.
   ========================================================= */
(function(){var F=PH.FILMS,U=PU,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';
var PAP="#e9d3a5",OCH="#c8893b",RUST="#9c4a2f",LAP="#1f4e79",TURQ="#2a9d8f",INK="#2b1d14",SAND="#d9b46a";
function papyrus(inner,title){return '<svg '+VB+'><defs><pattern id="fib" width="60" height="900" patternUnits="userSpaceOnUse"><path d="M10 0V900M34 0V900M50 0V900" stroke="#c9ad78" stroke-width="2" opacity=".35"/></pattern><pattern id="fib2" width="900" height="44" patternUnits="userSpaceOnUse"><path d="M0 14H900M0 36H900" stroke="#c9ad78" stroke-width="2" opacity=".25"/></pattern>'+
 '<style>.eg{font-family:"Special Elite",Georgia,serif}.fadeE{animation:fe 1.2s ease both}.d1{animation-delay:.7s}.d2{animation-delay:1.6s}.d3{animation-delay:2.6s}@keyframes fe{from{opacity:0;transform:translateY(14px)}}.sway{animation:sw2 2.4s ease-in-out infinite alternate}@keyframes sw2{to{transform:translateX(-6px)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+PAP+'"/><rect width="1600" height="900" fill="url(#fib)"/><rect width="1600" height="900" fill="url(#fib2)"/>'+
 '<rect x="0" y="0" width="1600" height="26" fill="'+LAP+'"/><rect x="0" y="26" width="1600" height="10" fill="'+OCH+'"/>'+Array.apply(null,Array(32)).map(function(_,i){return '<rect x="'+(i*50+12)+'" y="6" width="26" height="14" rx="3" fill="'+(i%2?TURQ:OCH)+'"/>'}).join("")+inner+
 (title?'<g><rect x="60" y="64" width="'+(title.length*27+60)+'" height="78" fill="'+LAP+'"/><rect x="66" y="70" width="'+(title.length*27+48)+'" height="66" fill="none" stroke="'+OCH+'" stroke-width="3"/><text x="92" y="116" class="eg" font-size="40" fill="'+PAP+'">'+title+'</text></g>':'')+'</svg>'}
/* profil holatidagi ishchi (statik, faqat yengil tebranadi) */
function worker(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')"><g class="sway"><path d="M-6 -170q-34 0-34 -34t34 -34q30 0 34 30z" fill="'+INK+'"/><circle cx="-6" cy="-200" r="30" fill="'+RUST+'"/><path d="M-30 -214q20 -26 48 -10l2 16h-48z" fill="'+INK+'"/><circle cx="10" cy="-204" r="4" fill="'+INK+'"/>'+
 '<path d="M-24 -166h40l14 76h-64z" fill="'+RUST+'"/><path d="M-30 -90h66l-6 34h-54z" fill="'+(col||"#f4f1e6")+'"/><path d="M-20 -56l-30 56M14 -56l26 56" stroke="'+RUST+'" stroke-width="16" stroke-linecap="round"/><path d="M12 -150l70 26" stroke="'+RUST+'" stroke-width="14" stroke-linecap="round"/></g></g>'}
function block(x,y,w,h,a){return '<g transform="translate('+x+' '+y+') rotate('+(-a)+')"><rect x="'+(-w/2)+'" y="'+(-h)+'" width="'+w+'" height="'+h+'" fill="'+SAND+'" stroke="'+INK+'" stroke-width="4"/><path d="M'+(-w/2+10)+' '+(-h/2)+'h'+(w-20)+'" stroke="'+INK+'" stroke-width="2" opacity=".4"/></g>'}
F.papyrus=function(host,fd){var R=PL.ru,ang=Math.atan2(300,900)*180/Math.PI;
 var ramp='<path d="M300 680L1200 380V680Z" fill="'+OCH+'" stroke="'+INK+'" stroke-width="5"/>'+Array.apply(null,Array(8)).map(function(_,i){var x=360+i*110;return '<path d="M'+x+' '+(680-(x-300)/3)+'v'+((x-300)/3)+'" stroke="'+INK+'" stroke-width="2" opacity=".35"/>'}).join("");
 var S=[
  {svg:papyrus('<path d="M820 680L1180 200L1540 680Z" fill="'+SAND+'" stroke="'+INK+'" stroke-width="5"/>'+Array.apply(null,Array(9)).map(function(_,i){var y=240+i*50,w=(y-200)*.75;return '<path d="M'+(1180-w)+' '+y+'H'+(1180+w)+'" stroke="'+INK+'" stroke-width="2" opacity=".45"/>'}).join("")+
    '<circle cx="380" cy="230" r="80" fill="'+OCH+'"/><circle cx="380" cy="230" r="100" fill="none" stroke="'+OCH+'" stroke-width="4" stroke-dasharray="6 12"/><path d="M0 680H1600" stroke="'+INK+'" stroke-width="5"/><g class="fadeE d1"><text x="400" y="520" text-anchor="middle" class="eg" font-size="54" fill="'+INK+'">~2560 '+(R?"до н. э.":"m. av.")+'</text></g>',R?"ПИРАМИДА ХЕОПСА":"XEOPS PIRAMIDASI")},
  {svg:papyrus(ramp+'<g style="offset-path:path(\'M380 652L1080 418\');animation:mvR 9s ease-in-out infinite;offset-rotate:0deg">'+block(0,0,150,110,ang)+'</g><style>@keyframes mvR{0%{offset-distance:0%}80%,100%{offset-distance:100%}}</style>'+
    worker(1150,404,.6)+worker(1230,378,.6,"#e8e2cf")+'<path d="M1080 330L1300 270" stroke="'+INK+'" stroke-width="5"/>'+'<path d="M0 680H1600" stroke="'+INK+'" stroke-width="5"/>'+
    '<g class="fadeE d2"><rect x="120" y="190" width="460" height="130" fill="'+LAP+'"/><text x="350" y="272" text-anchor="middle" class="eg" font-size="46" fill="'+PAP+'">F &lt; mg</text></g>',R?"НАКЛОННАЯ ПЛОСКОСТЬ":"QIYA TEKISLIK")},
  {svg:papyrus(ramp+'<g transform="translate(700 547)">'+block(0,0,170,120,ang)+'</g>'+
    '<g class="fadeE d1"><path d="M700 480v150" stroke="'+LAP+'" stroke-width="8"/><path d="M700 650l-14-24h28z" fill="'+LAP+'"/><text x="716" y="640" class="eg" font-size="40" fill="'+LAP+'">mg</text></g>'+
    '<g class="fadeE d2"><path d="M700 480l-120 40" stroke="'+RUST+'" stroke-width="8"/><path d="M566 526l24-14 4 20z" fill="'+RUST+'"/><text x="440" y="500" class="eg" font-size="36" fill="'+RUST+'">mg·sinα</text></g>'+
    '<g class="fadeE d3"><path d="M700 480l48 140" stroke="'+TURQ+'" stroke-width="8"/><path d="M754 636l-20-18 18-8z" fill="'+TURQ+'"/><text x="780" y="640" class="eg" font-size="36" fill="'+TURQ+'">mg·cosα</text></g><path d="M0 680H1600" stroke="'+INK+'" stroke-width="5"/>',R?"РАЗЛОЖЕНИЕ СИЛЫ":"KUCHNI AJRATISH")},
  {svg:papyrus('<path d="M0 600H1600" stroke="'+INK+'" stroke-width="5"/><rect x="0" y="600" width="1600" height="300" fill="'+SAND+'" opacity=".6"/>'+
    '<g style="animation:mvS 8s linear infinite"><path d="M300 560h360q30 0 30 20v20h-420z" fill="'+RUST+'" stroke="'+INK+'" stroke-width="4"/>'+block(480,560,220,170,0)+'</g><style>@keyframes mvS{0%{transform:translateX(-120px)}100%{transform:translateX(260px)}}</style>'+
    worker(1060,600,.7)+worker(1170,600,.7,"#e8e2cf")+'<path d="M690 520L1120 460" stroke="'+INK+'" stroke-width="5"/>'+
    '<g transform="translate(860 600)"><path d="M0 0q30-70 70-70" stroke="'+LAP+'" stroke-width="6" fill="none"/><g class="fadeE d1"><path d="M60 -90q-12 20 0 30q12-10 0-30z" fill="'+TURQ+'"/><path d="M90 -110q-12 20 0 30q12-10 0-30z" fill="'+TURQ+'"/></g></g>'+
    '<g class="fadeE d2"><rect x="120" y="190" width="520" height="130" fill="'+LAP+'"/><text x="380" y="272" text-anchor="middle" class="eg" font-size="46" fill="'+PAP+'">μ ↓ → F ↓</text></g>',R?"МОКРЫЙ ПЕСОК":"HO‘L QUM")},
  {svg:papyrus('<path d="M0 680H1600" stroke="'+INK+'" stroke-width="5"/><path d="M300 680L1000 480H1300V680Z" fill="#9aa5b1" stroke="'+INK+'" stroke-width="5"/><path d="M1000 480V390M1300 480V390" stroke="'+INK+'" stroke-width="5"/><path d="M1000 400H1300" stroke="'+INK+'" stroke-width="5"/>'+
    '<g class="fadeE d1"><circle cx="650" cy="520" r="44" fill="none" stroke="'+LAP+'" stroke-width="10"/><path d="M650 470l40-60h40" stroke="'+LAP+'" stroke-width="10" fill="none"/><circle cx="650" cy="520" r="8" fill="'+LAP+'"/></g>'+
    '<g class="fadeE d2"><rect x="120" y="190" width="560" height="150" fill="'+LAP+'"/><text x="400" y="262" text-anchor="middle" class="eg" font-size="34" fill="'+PAP+'">'+(R?"Выигрыш в силе —":"Kuchdan yutamiz —")+'</text><text x="400" y="312" text-anchor="middle" class="eg" font-size="34" fill="'+OCH+'">'+(R?"проигрыш в пути":"yo‘ldan yutqazamiz")+'</text></g>',R?"СЕГОДНЯ":"BUGUN")}
 ];
 S[0].sfx=function(){U.tone(220,.8,"triangle",0,.05);U.tone(330,.9,"triangle",.4,.04)};
 return F._player(host,S,fd,"papyrus")};
})();

/* =========================================================
   CHIZMA (blueprint): «Arximeddan Buxoro minorasigacha» (13-mavzu)
   To‘q ko‘k fon, oq ingichka chiziqlar, o‘lcham strelkalari, texnik yozuvlar.
   ========================================================= */
(function(){var F=PH.FILMS,U=PU,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';
var BLU="#0d3b66",LN="#e8f1fb",AC="#f4d35e",RD="#ee6c4d";
function bp(inner,title){return '<svg class="bpS" '+VB+'><defs><pattern id="bg1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#5b8cc0" stroke-width="1" opacity=".35"/></pattern><pattern id="bg2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#7aa6d6" stroke-width="2" opacity=".35"/></pattern>'+
 '<style>.bpS path{fill:none}.bt{font-family:"JetBrains Mono",monospace;font-weight:700}.draw{stroke-dasharray:3000;stroke-dashoffset:3000;animation:dr 3s ease forwards}.fadeB{animation:fb 1s ease both}.d1{animation-delay:.8s}.d2{animation-delay:1.8s}.d3{animation-delay:2.8s}.fpv{transform-box:view-box}'+
 '@keyframes dr{to{stroke-dashoffset:0}}@keyframes fb{from{opacity:0}}@keyframes tilt{0%,15%{transform:rotate(-9deg)}55%,100%{transform:rotate(0deg)}}@keyframes lift{0%{transform:translateY(0)}100%{transform:translateY(-120px)}}@keyframes pull{0%{transform:translateY(0)}100%{transform:translateY(240px)}}@keyframes cr{to{transform:rotate(-720deg)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+BLU+'"/><rect width="1600" height="900" fill="url(#bg1)"/><rect width="1600" height="900" fill="url(#bg2)"/><rect x="30" y="30" width="1540" height="840" fill="none" stroke="'+LN+'" stroke-width="3"/>'+inner+
 (title?'<g><rect x="1180" y="30" width="390" height="110" fill="none" stroke="'+LN+'" stroke-width="3"/><text x="1200" y="74" class="bt" font-size="24" fill="'+LN+'">'+title[0]+'</text><text x="1200" y="116" class="bt" font-size="22" fill="'+AC+'">'+title[1]+'</text></g>':'')+'</svg>'}
var SW='stroke="'+LN+'" stroke-width="4" fill="none"';
F.blueprint=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. Arximed va Yerni ko‘taruvchi richag */
  {svg:bp('<circle cx="1220" cy="520" r="150" '+SW+' class="draw"/><path d="M1080 470q140-60 280 0M1100 580q120 40 240 0" stroke="'+LN+'" stroke-width="2" fill="none" opacity=".6"/>'+
    '<path d="M180 640L1080 520" '+SW+' stroke-width="6" class="draw"/><path d="M880 548l-30 70h60z" '+SW+'/><path d="M800 680H960" '+SW+'/>'+
    '<g class="fadeB d2"><text x="200" y="250" class="bt" font-size="40" fill="'+LN+'">«'+(R?"ДАЙТЕ МНЕ ТОЧКУ ОПОРЫ —":"MENGA TAYANCH NUQTASINI BERING —")+'</text><text x="200" y="305" class="bt" font-size="40" fill="'+AC+'">'+(R?"И Я СДВИНУ ЗЕМЛЮ»":"YERNI QO‘ZG‘ATAMAN»")+'</text></g>'+
    '<g class="fadeB d3"><path d="M200 700H870" stroke="'+AC+'" stroke-width="2"/><path d="M200 690v20M870 690v20" stroke="'+AC+'" stroke-width="2"/><text x="535" y="740" text-anchor="middle" class="bt" font-size="26" fill="'+AC+'">l₁ → ∞</text></g>',[R?"АРХИМЕД":"ARXIMED",R?"III в. до н. э.":"mil. av. III asr"])},
  /* 2. F₁l₁ = F₂l₂ */
  {svg:bp('<path d="M800 470l-50 110h100z" '+SW+'/><path d="M680 600H920" '+SW+'/>'+
    '<g class="fpv" style="transform-origin:800px 470px;animation:tilt 4s ease-in-out both"><path d="M300 470H1300" stroke="'+LN+'" stroke-width="8"/>'+
    '<path d="M400 470v80" '+SW+'/><rect x="350" y="550" width="100" height="100" '+SW+'/><text x="400" y="612" text-anchor="middle" class="bt" font-size="34" fill="'+AC+'">2F</text>'+
    '<path d="M1200 470v80" '+SW+'/><rect x="1160" y="550" width="80" height="80" '+SW+'/><text x="1200" y="602" text-anchor="middle" class="bt" font-size="30" fill="'+AC+'">F</text></g>'+
    '<g class="fadeB d2"><path d="M400 400H800M800 400H1200" stroke="'+AC+'" stroke-width="2"/><path d="M400 390v20M800 390v20M1200 390v20" stroke="'+AC+'" stroke-width="2"/><text x="600" y="384" text-anchor="middle" class="bt" font-size="28" fill="'+AC+'">l</text><text x="1000" y="384" text-anchor="middle" class="bt" font-size="28" fill="'+AC+'">2l</text></g>'+
    '<g class="fadeB d3"><text x="800" y="220" text-anchor="middle" class="bt" font-size="64" fill="'+LN+'">F₁·l₁ = F₂·l₂</text></g>',[R?"ПРАВИЛО РЫЧАГА":"RICHAG QOIDASI","M₁ = M₂"])},
  /* 3. Polispast: kema tortish afsonasi */
  {svg:bp('<path d="M200 120H1000" '+SW+'/>'+[340,520].map(function(x){return '<circle cx="'+x+'" cy="170" r="44" '+SW+'/><circle cx="'+x+'" cy="170" r="6" fill="'+LN+'"/>'}).join("")+
    '<g class="fpv" style="animation:lift 5s ease-in-out infinite alternate">'+[340,520].map(function(x){return '<circle cx="'+x+'" cy="420" r="40" '+SW+'/>'}).join("")+'<path d="M300 420V170M380 420V170M480 420V170M560 420V170" stroke="'+LN+'" stroke-width="2.5"/><path d="M320 470H540" '+SW+'/><path d="M430 470V530" '+SW+'/><path d="M330 530h200l-30 60H360z" '+SW+'/><text x="430" y="575" text-anchor="middle" class="bt" font-size="26" fill="'+AC+'">P</text></g>'+
    '<path d="M564 170L760 230V520" stroke="'+RD+'" stroke-width="3"/><g class="fpv" style="animation:pull 5s ease-in-out infinite alternate"><path d="M740 520h40" stroke="'+RD+'" stroke-width="6"/></g>'+
    '<g class="fadeB d2"><text x="900" y="430" class="bt" font-size="54" fill="'+LN+'">F = P / 2ⁿ</text><text x="900" y="490" class="bt" font-size="30" fill="'+AC+'">n = 2 → F = P/4</text></g>',[R?"ПОЛИСПАСТ":"POLISPAST",R?"корабль «Сиракузия»":"«Sirakuziya» kemasi"])},
  /* 4. Buxoro, Minorai Kalon (1127) va chig‘iriq */
  {svg:bp('<path d="M1080 820L1120 210H1300L1340 820Z" '+SW+' class="draw"/><path d="M1110 210h220l-20-60h-180z" '+SW+'/>'+[300,420,540,660].map(function(y){return '<path d="M'+(1120-((y-210)*.066))+' '+y+'H'+(1300+((y-210)*.066))+'" stroke="'+LN+'" stroke-width="2" opacity=".6"/>'}).join("")+
    '<path d="M1180 150V60H860" stroke="'+LN+'" stroke-width="3"/><circle cx="860" cy="60" r="20" '+SW+'/><path d="M860 80V700" stroke="'+LN+'" stroke-width="2"/>'+
    '<g transform="translate(560 640)"><circle r="70" '+SW+'/><circle r="24" '+SW+'/><g class="fpv" style="transform-origin:560px 640px;animation:cr 8s linear infinite"><path d="M0 0L130 -40" stroke="'+AC+'" stroke-width="6"/></g></g><path d="M584 616L860 640" stroke="'+LN+'" stroke-width="2"/>'+
    '<g class="fadeB d2"><text x="200" y="300" class="bt" font-size="40" fill="'+LN+'">'+(R?"ВОРОТ":"CHIG‘IRIQ")+': n = R / r</text><text x="200" y="360" class="bt" font-size="28" fill="'+AC+'">R = 130 · r = 24 → n ≈ 5</text></g>',[R?"БУХАРА · 1127":"BUXORO · 1127",R?"Минарет Калян":"Minorai Kalon"])},
  /* 5. Oltin qoida */
  {svg:bp('<g class="fadeB"><text x="800" y="260" text-anchor="middle" class="bt" font-size="54" fill="'+LN+'">'+(R?"ЗОЛОТОЕ ПРАВИЛО МЕХАНИКИ":"MEXANIKANING OLTIN QOIDASI")+'</text></g>'+
    '<g class="fadeB d1"><text x="800" y="380" text-anchor="middle" class="bt" font-size="44" fill="'+AC+'">F ↓ ×n  ⇔  s ↑ ×n</text></g><g class="fadeB d2"><text x="800" y="480" text-anchor="middle" class="bt" font-size="44" fill="'+RD+'">A = F·s = const</text></g>'+
    '<g class="fadeB d3">'+[[300,R?"РЫЧАГ":"RICHAG"],[640,R?"БЛОК":"BLOK"],[960,R?"ВОРОТ":"CHIG‘IRIQ"],[1280,R?"КЛИН":"PONA"]].map(function(c){return '<rect x="'+(c[0]-120)+'" y="560" width="240" height="90" '+SW+'/><text x="'+c[0]+'" y="618" text-anchor="middle" class="bt" font-size="28" fill="'+LN+'">'+c[1]+'</text>'}).join("")+'</g>',null)}
 ];
 S[0].sfx=function(){U.tone(196,.6,"sine",0,.05);U.tone(294,.8,"sine",.5,.05)};
 return F._player(host,S,fd,"blueprint")};
})();

/* =========================================================
   KINOXRONIKA (1940-yillar hujjatli filmi): «Takoma ko‘prigi va rezonans» (15-mavzu)
   Oq-qora, plyonka donadorligi, miltillash, art-deko titr kartalari.
   ========================================================= */
(function(){var F=PH.FILMS,U=PU,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';
var BK="#151515",GR="#8a8a8a",LG="#d9d9d9",WH="#f2f2f2";
function reel(inner,card){return '<svg class="nrS" '+VB+'><defs><filter id="nrg"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="3"><animate attributeName="seed" values="1;5;9;3;7" dur=".5s" repeatCount="indefinite"/></feTurbulence><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .22 0"/></filter>'+
 '<radialGradient id="nrv" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>'+
 '<style>.nrS .rt{font-family:"Bangers","Exo 2",sans-serif;letter-spacing:4px}.nrS .fl{animation:nfk .12s steps(2) infinite}.nrS .ap{animation:nap 1s ease both}.nrS .d1{animation-delay:.8s}.nrS .d2{animation-delay:1.8s}.nrS .fpv{transform-box:view-box}'+
 '@keyframes nfk{50%{opacity:.93}}@keyframes nap{from{opacity:0}}@keyframes twist{0%,100%{transform:skewY(0)}25%{transform:skewY(3deg)}75%{transform:skewY(-3deg)}}@keyframes fall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(520px) rotate(18deg)}}@keyframes sw5{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}@keyframes sw6{0%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}100%{transform:rotate(-6deg)}}@keyframes grow{from{transform:rotate(-4deg)}to{transform:rotate(-30deg)}}@keyframes march{to{transform:translateX(-80px)}}@keyframes wv{from{transform:translateY(-34px)}to{transform:translateY(34px)}}</style></defs>'+
 '<g class="fl"><rect width="1600" height="900" fill="'+GR+'"/>'+(card?'<rect width="1600" height="900" fill="'+BK+'"/><rect x="200" y="160" width="1200" height="480" fill="none" stroke="'+LG+'" stroke-width="6"/><rect x="220" y="180" width="1160" height="440" fill="none" stroke="'+LG+'" stroke-width="2"/>'+
 [[200,160],[1400,160],[200,640],[1400,640]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="22" fill="'+BK+'" stroke="'+LG+'" stroke-width="4"/>'}).join("")+card.map(function(l,i){return '<text x="800" y="'+(320+i*90)+'" text-anchor="middle" class="rt ap'+(i?" d"+Math.min(i,2):"")+'" font-size="'+(i?52:72)+'" fill="'+WH+'">'+l+'</text>'}).join(""):inner)+'</g>'+
 '<rect width="1600" height="900" filter="url(#nrg)"/><rect width="1600" height="900" fill="url(#nrv)"/><path d="M380 0V900" stroke="#fff" stroke-width="2" opacity=".12" class="fl"/></svg>'}
function bridge(cls){var deck='';for(var i=0;i<24;i++)deck+='<rect x="'+(200+i*50)+'" y="430" width="46" height="26" fill="'+LG+'"'+(cls?' class="fpv" style="animation:wv 1.3s ease-in-out '+(-i*.11).toFixed(2)+'s infinite alternate"':'')+'/>';
 return '<rect x="0" y="560" width="1600" height="340" fill="#5c5c5c"/><path d="M0 600q200-20 400 0t400 0t400 0t400 0" stroke="'+LG+'" stroke-width="3" fill="none" opacity=".5"/>'+
 '<rect x="380" y="150" width="40" height="420" fill="'+BK+'"/><rect x="1180" y="150" width="40" height="420" fill="'+BK+'"/><path d="M0 300Q400 150 400 150Q800 440 1200 150Q1600 300 1600 300" fill="none" stroke="'+BK+'" stroke-width="8"/>'+
 '<g>'+deck+'</g>'}
F.reel=function(host,fd){var R=PL.ru;
 var S=[
  {svg:reel(null,[R?"7 НОЯБРЯ 1940":"1940-YIL 7-NOYABR",R?"Мост Такома-Нэрроуз, США":"Takoma ko‘prigi, AQSh",R?"ветер 65 км/ч":"shamol 65 km/h"])},
  {svg:reel(bridge("w")+
    [200,320,460].map(function(y,i){return '<path d="M-200 '+y+'h300" stroke="'+WH+'" stroke-width="4" opacity=".6" style="animation:march '+(1+i*.3)+'s linear infinite reverse"/>'}).join("")+'')},
  {svg:reel('<rect x="0" y="560" width="1600" height="340" fill="#5c5c5c"/><rect x="380" y="150" width="40" height="420" fill="'+BK+'"/><rect x="1180" y="150" width="40" height="420" fill="'+BK+'"/>'+
    [0,1,2,3,4,5].map(function(i){return '<g class="fpv" style="transform-origin:'+(500+i*110)+'px 443px;animation:fall '+(1.6+i*.25)+'s ease-in '+(i*.3)+'s both"><rect x="'+(450+i*110)+'" y="430" width="100" height="26" fill="'+LG+'"/></g>'}).join("")+
    '<rect x="200" y="430" width="200" height="26" fill="'+LG+'"/><rect x="1200" y="430" width="200" height="26" fill="'+LG+'"/>')},
  {svg:reel('<rect x="0" y="700" width="1600" height="200" fill="#5c5c5c"/><path d="M600 120H1000" stroke="'+BK+'" stroke-width="16"/>'+
    '<g class="fpv" style="transform-origin:800px 120px;animation:sw5 1.2s ease-in-out infinite alternate"><g style="animation:grow 8s ease-out both;transform-origin:800px 120px" class="fpv"><path d="M770 120V520M830 120V520" stroke="'+BK+'" stroke-width="6"/><rect x="750" y="516" width="100" height="18" fill="'+BK+'"/><circle cx="800" cy="460" r="34" fill="'+BK+'"/><rect x="776" y="490" width="48" height="30" fill="'+BK+'"/></g></g>'+
    '<g class="ap d1"><text x="800" y="80" text-anchor="middle" class="rt" font-size="58" fill="'+WH+'">'+(R?"ТОЛЧОК — В ТАКТ!":"TURTKI — O‘Z VAQTIDA!")+'</text></g>')},
  {svg:reel(null,[R?"ν ВНЕШН. = ν СОБСТВ.":"ν TASHQI = ν XUSUSIY",R?"→ РЕЗОНАНС":"→ REZONANS",R?"солдаты на мосту сбивают шаг":"askarlar ko‘prikda qadamni buzadi"])}
 ];
 S[1].sfx=function(){U.tone(60,2.5,"sawtooth",0,.04)};S[2].sfx=function(){U.tone(90,.4,"square",0,.07);U.tone(60,.8,"square",.4,.07)};
 return F._player(host,S,fd,"reel")};
})();

/* =========================================================
   NEON (sintveyv): «Eshitilmas tovushlar dunyosi» (19-mavzu)
   Qora fon, yorqin neon chiziqlar, porlash, ritmik to‘lqinlar.
   ========================================================= */
(function(){var F=PH.FILMS,U=PU,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';
var MAG="#ff3cac",CYN="#2bd2ff",VIO="#784ba0",YEL="#fffb7d",GRN="#2bff88";
function neon(inner,title){return '<svg class="neS" '+VB+'><defs><filter id="glw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '<linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0420"/><stop offset="1" stop-color="#1a0b2e"/></linearGradient>'+
 '<style>.neS .nt{font-family:"Exo 2",sans-serif;font-weight:900;letter-spacing:4px}.neS .gl{filter:url(#glw)}.neS .ring{animation:rg 2.2s ease-out infinite;transform-box:fill-box;transform-origin:center;opacity:0}.neS .r2{animation-delay:.7s}.neS .r3{animation-delay:1.4s}.neS .ap{animation:ap2 1s ease both}.neS .d1{animation-delay:.8s}.neS .d2{animation-delay:1.8s}.neS .fpv{transform-box:view-box}'+
 '@keyframes rg{0%{transform:scale(.2);opacity:1}100%{transform:scale(2.4);opacity:0}}@keyframes ap2{from{opacity:0;transform:translateY(16px)}}@keyframes flap{50%{transform:scaleY(.6)}}@keyframes fly{0%{transform:translate(0,0)}50%{transform:translate(60px,-30px)}100%{transform:translate(0,0)}}@keyframes scan{from{stroke-dashoffset:0}to{stroke-dashoffset:-200}}</style></defs>'+
 '<rect width="1600" height="900" fill="url(#nsky)"/>'+Array.apply(null,Array(13)).map(function(_,i){return '<path d="M'+(i*133)+' 900L800 560" stroke="'+VIO+'" stroke-width="2" opacity=".5"/>'}).join("")+[620,660,710,770,850].map(function(y){return '<path d="M0 '+y+'H1600" stroke="'+VIO+'" stroke-width="2" opacity=".45"/>'}).join("")+
 inner+(title?'<text x="80" y="120" class="nt gl" font-size="54" fill="'+MAG+'">'+title+'</text>':'')+'</svg>'}
function rings(cx,cy,col,r){return [0,1,2].map(function(i){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="5" class="ring gl'+(i?" r"+(i+1):"")+'"/>'}).join("")}
F.neon=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. Eshitish diapazoni */
  {svg:neon('<path d="M100 420'+(function(){var d="";for(var x=100;x<=1500;x+=6){var f=1+(x-100)/1400*14,y=420-80*Math.sin((x-100)/1400*2*Math.PI*f*1.5);d+="L"+x+" "+y.toFixed(1)}return d})()+'" fill="none" stroke="'+CYN+'" stroke-width="5" class="gl"/>'+
    '<g class="ap d1"><rect x="420" y="250" width="760" height="340" fill="none" stroke="'+GRN+'" stroke-width="4" stroke-dasharray="14 10" class="gl"/><text x="800" y="240" text-anchor="middle" class="nt" font-size="34" fill="'+GRN+'">17 – 20 000 Hz</text></g>'+
    '<g class="ap d2"><text x="200" y="640" text-anchor="middle" class="nt gl" font-size="38" fill="'+YEL+'">'+(R?"ИНФРА":"INFRA")+'</text><text x="1400" y="640" text-anchor="middle" class="nt gl" font-size="38" fill="'+MAG+'">'+(R?"УЛЬТРА":"ULTRA")+'</text></g>',R?"ЧТО МЫ СЛЫШИМ?":"NIMANI ESHITAMIZ?")},
  /* 2. Ko‘rshapalak exolokatsiyasi */
  {svg:neon('<g class="fpv" style="animation:fly 4s ease-in-out infinite"><g transform="translate(400 380)" class="gl"><path d="M0 0q-60-70-150-30q40 10 50 40q30-20 50 10q20-30 50-20z" fill="'+VIO+'" stroke="'+MAG+'" stroke-width="4"/><path d="M0 0q60-70 150-30q-40 10-50 40q-30-20-50 10q-20-30-50-20z" fill="'+VIO+'" stroke="'+MAG+'" stroke-width="4"/><circle r="22" fill="'+VIO+'" stroke="'+MAG+'" stroke-width="4"/></g></g>'+
    rings(450,380,CYN,60)+'<g transform="translate(1150 380)" class="gl"><circle r="22" fill="'+YEL+'"/><path d="M-10 -20l-20-16M10 -20l20-16" stroke="'+YEL+'" stroke-width="4"/></g>'+rings(1150,380,MAG,30)+
    '<g class="ap d1"><text x="800" y="230" text-anchor="middle" class="nt" font-size="40" fill="'+CYN+'">s = υt / 2</text></g>',R?"ЭХОЛОКАЦИЯ":"EXOLOKATSIYA")},
  /* 3. Dengiz: exolot */
  {svg:neon('<rect y="300" width="1600" height="600" fill="#06213a" opacity=".85"/><path d="M0 300q100-20 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" stroke="'+CYN+'" stroke-width="4" fill="none" class="gl"/>'+
    '<path d="M640 270h320l-40 50H680z" fill="'+VIO+'" stroke="'+MAG+'" stroke-width="4" class="gl"/><path d="M800 320V660" stroke="'+GRN+'" stroke-width="5" stroke-dasharray="30 20" style="animation:scan 1s linear infinite" class="gl"/><path d="M100 680q350-50 700 0t700 0" stroke="'+YEL+'" stroke-width="5" fill="none" class="gl"/>'+
    '<g class="ap d1"><text x="1000" y="560" class="nt" font-size="40" fill="'+GRN+'">υ<tspan font-size="24">'+(R?"вода":"suv")+'</tspan> ≈ 1480 m/s</text></g>',R?"ЭХОЛОТ":"EXOLOT")},
  /* 4. Chaqmoq va momaqaldiroq */
  {svg:neon('<path d="M720 60l-60 200h70l-80 240 190-300h-80l60-140z" fill="'+YEL+'" class="gl ap"/><g class="ap d1">'+rings(760,500,YEL,80)+'</g>'+
    '<g class="ap d1"><text x="1150" y="330" class="nt gl" font-size="46" fill="'+CYN+'">c ≈ 300 000 km/s</text></g><g class="ap d2"><text x="1150" y="420" class="nt gl" font-size="46" fill="'+MAG+'">υ ≈ 340 m/s</text></g>',R?"СНАЧАЛА СВЕТ":"AVVAL YORUG‘LIK")},
  /* 5. Tovush kattaliklari */
  {svg:neon([[300,R?"ГРОМКОСТЬ":"QATTIQLIK","A → dB",CYN,40],[800,R?"ВЫСОТА":"BALANDLIK","ν → Hz",MAG,90],[1300,R?"ТЕМБР":"TEMBR",R?"обертоны":"obertonlar",GRN,60]].map(function(c,i){var d="M"+(c[0]-180)+" 420";for(var x=-180;x<=180;x+=6){var y=420-(i===0?c[4]*Math.sin(x/30):i===1?40*Math.sin(x/12):30*Math.sin(x/30)+18*Math.sin(x/10)+10*Math.sin(x/5));d+="L"+(c[0]+x)+" "+y.toFixed(1)}
    return '<g class="ap d'+i+'"><path d="'+d+'" fill="none" stroke="'+c[3]+'" stroke-width="5" class="gl"/><text x="'+c[0]+'" y="270" text-anchor="middle" class="nt" font-size="40" fill="'+c[3]+'">'+c[1]+'</text><text x="'+c[0]+'" y="560" text-anchor="middle" class="nt" font-size="30" fill="#fff">'+c[2]+'</text></g>'}).join(""),R?"ХАРАКТЕРИСТИКИ ЗВУКА":"TOVUSH KATTALIKLARI")}
 ];
 S[1].sfx=function(){[0,.25,.5].forEach(function(t){U.tone(1800,.05,"sine",t,.04)})};S[3].sfx=function(){U.tone(50,1.2,"sawtooth",1.2,.06)};
 return F._player(host,S,fd,"neon")};
})();

/* =========================================================
   AKVAREL: «Bernulli qonuni hayotda» (22-mavzu)
   Yumshoq bo‘yoq dog‘lari, notekis qirralar, qog‘oz teksturasi.
   ========================================================= */
(function(){var F=PH.FILMS,U=PU,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';
var PAPR="#fbf7ef",SEA="#7fb7d9",DEEP="#3d7ea6",SKY="#cfe6f5",SUNY="#f6c667",RED="#e07a5f",GRN="#81b29a",INK="#33415c";
function aq(inner,title){return '<svg class="aqS" '+VB+'><defs><filter id="wob"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>'+
 '<filter id="pap"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3"/><feColorMatrix values="0 0 0 0 .4 0 0 0 0 .35 0 0 0 0 .3 0 0 0 .1 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>'+
 '<filter id="blr"><feGaussianBlur stdDeviation="3"/></filter>'+
 '<style>.aqS .w{filter:url(#wob)}.aqS .hd{font-family:Lora,Georgia,serif;font-style:italic;font-weight:700}.aqS .ap{animation:aqa 1.2s ease both}.aqS .d1{animation-delay:.8s}.aqS .d2{animation-delay:1.8s}.aqS .fpv{transform-box:view-box}.aqS .flow{animation:aqf 1.6s linear infinite}'+
 '@keyframes aqa{from{opacity:0}}@keyframes aqf{to{stroke-dashoffset:-90}}@keyframes shipL{from{transform:translateX(0)}to{transform:translateX(160px)}}@keyframes shipR{from{transform:translate(0,0)}to{transform:translate(120px,-60px)}}@keyframes curve{from{offset-distance:0%}to{offset-distance:100%}}@keyframes spinC{to{transform:rotate(360deg)}}@keyframes trainP{from{transform:translateX(-900px)}to{transform:translateX(1700px)}}@keyframes lean{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+PAPR+'"/>'+inner+'<rect width="1600" height="900" fill="'+PAPR+'" filter="url(#pap)"/>'+(title?'<text x="90" y="130" class="hd" font-size="58" fill="'+INK+'">'+title+'</text>':'')+'</svg>'}
function ship(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-260 0h520l-60 80h-400z" fill="'+col+'" class="w"/><rect x="-160" y="-70" width="300" height="70" fill="#f1e3c8" class="w"/>'+[-100,0,100].map(function(d){return '<rect x="'+(d-20)+'" y="-150" width="40" height="80" fill="'+INK+'" class="w"/>'}).join("")+'</g>'}
F.aquarelle=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. Ikki kema: «Olimpik» va «Xok», 1911 */
  {svg:aq('<rect y="380" width="1600" height="520" fill="'+SEA+'" opacity=".7" class="w"/><rect y="560" width="1600" height="340" fill="'+DEEP+'" opacity=".5" class="w"/>'+
    '<g class="fpv" style="animation:shipL 7s ease-in-out both">'+ship(520,470,1.1,"#4a5568")+'</g><g class="fpv" style="animation:shipR 7s ease-in both">'+ship(520,640,.7,"#8d6e63")+'</g>'+
    '<g class="ap d1">'+[0,1,2].map(function(i){return '<path d="M200 '+(555+i*12)+'H1300" stroke="#fff" stroke-width="4" stroke-dasharray="40 50" class="flow" opacity=".9"/>'}).join("")+'</g><g class="ap d2"><text x="1200" y="300" class="hd" font-size="44" fill="'+RED+'">υ ↑ → p ↓</text></g>',R?"1911: «Олимпик» и «Хок»":"1911: «Olimpik» va «Xok»")},
  /* 2. Samolyot qanoti */
  {svg:aq('<rect width="1600" height="900" fill="'+SKY+'" opacity=".8" class="w"/><circle cx="1350" cy="200" r="90" fill="'+SUNY+'" class="w" opacity=".9"/>'+
    '<path d="M420 470C480 380 760 350 1150 450C900 492 600 500 420 470Z" fill="#e9ecef" stroke="'+INK+'" stroke-width="4" class="w"/>'+
    [0,1,2,3].map(function(i){return '<path d="M80 '+(330+i*28)+'C500 '+(250+i*28)+' 900 '+(250+i*28)+' 1500 '+(330+i*28)+'" stroke="'+DEEP+'" stroke-width="5" fill="none" stroke-dasharray="70 20" class="flow" style="animation-duration:1s;animation-delay:-'+(i*.27)+'s"/>'}).join("")+
    [0,1,2].map(function(i){return '<path d="M80 '+(560+i*34)+'C500 '+(540+i*34)+' 900 '+(540+i*34)+' 1500 '+(560+i*34)+'" stroke="'+GRN+'" stroke-width="5" fill="none" stroke-dasharray="70 20" class="flow" style="animation-duration:2.2s;animation-delay:-'+(i*.5)+'s"/>'}).join("")+
    '<g class="ap d1"><path d="M780 440V250" stroke="'+RED+'" stroke-width="12" stroke-linecap="round"/><path d="M780 220l-26 44h52z" fill="'+RED+'"/><text x="810" y="280" class="hd" font-size="52" fill="'+RED+'">F<tspan font-size="32" dy="10">k</tspan></text></g>',R?"Подъёмная сила крыла":"Qanot ko‘taruvchi kuchi")},
  /* 3. Magnus: «banan» zarbasi */
  {svg:aq('<rect width="1600" height="900" fill="'+GRN+'" opacity=".55" class="w"/><path d="M0 700H1600" stroke="#fff" stroke-width="6" opacity=".8"/><rect x="1280" y="300" width="40" height="300" fill="#fff" class="w"/><rect x="1280" y="300" width="260" height="20" fill="#fff" class="w"/>'+
    '<path d="M200 640C600 600 700 300 1350 440" stroke="#fff" stroke-width="5" stroke-dasharray="20 20" fill="none" opacity=".8"/>'+
    '<g style="offset-path:path(\'M200 640C600 600 700 300 1350 440\');animation:curve 4s ease-in-out infinite;offset-rotate:0deg"><g style="animation:spinC .5s linear infinite" class="fpv" ><circle r="34" fill="#fff" stroke="'+INK+'" stroke-width="4"/><path d="M-20 -10l20-14 20 14-8 22h-24z" fill="'+INK+'"/></g></g>'+
    '<g class="ap d1">'+[0,1,2,3,4].map(function(i){return '<rect x="'+(560+i*40)+'" y="470" width="34" height="120" rx="14" fill="'+(i%2?"#c0392b":"#2c3e50")+'" class="w"/>'}).join("")+'</g><g class="ap d2"><text x="980" y="200" class="hd" font-size="44" fill="'+INK+'">'+(R?"Роберто Карлос, 1997":"Roberto Karlos, 1997")+'</text></g>',R?"Эффект Магнуса":"Magnus effekti")},
  /* 4. Flettner rotorli kemasi */
  {svg:aq('<rect y="480" width="1600" height="420" fill="'+SEA+'" opacity=".75" class="w"/>'+ship(800,560,1.3,"#5d6d7e").replace(/<rect x="(-?\d+)" y="-150" width="40" height="80"[^>]*\/>/g,"")+
    [640,960].map(function(x){return '<g><rect x="'+(x-34)+'" y="260" width="68" height="220" rx="12" fill="#f1e3c8" stroke="'+INK+'" stroke-width="4" class="w"/>'+[0,1,2].map(function(i){return '<path d="M'+(x-30)+' '+(300+i*60)+'h60" stroke="'+INK+'" stroke-width="3" class="flow" stroke-dasharray="12 12" style="animation-duration:.6s"/>'}).join("")+'</g>'}).join("")+
    '<g class="ap d1">'+[0,1,2].map(function(i){return '<path d="M100 '+(280+i*60)+'H500" stroke="'+DEEP+'" stroke-width="4" stroke-dasharray="24 24" class="flow"/>'}).join("")+'</g><g class="ap d2"><path d="M800 220h260" stroke="'+RED+'" stroke-width="10"/><path d="M1080 220l-36-20v40z" fill="'+RED+'"/></g>',R?"1924: роторное судно «Буккау»":"1924: «Bukau» rotorli kemasi")},
  /* 5. Poyezd va xavfsizlik chizig‘i */
  {svg:aq('<rect y="600" width="1600" height="300" fill="#d6d0c4" class="w"/><path d="M0 590H1600" stroke="'+SUNY+'" stroke-width="16" stroke-dasharray="60 30"/>'+
    '<g class="fpv" style="animation:trainP 5s linear infinite"><rect x="0" y="240" width="900" height="330" rx="40" fill="'+RED+'" class="w"/>'+[60,260,460,660].map(function(x){return '<rect x="'+x+'" y="290" width="150" height="110" rx="14" fill="#f1e3c8" class="w"/>'}).join("")+'</g>'+
    '<g class="ap d1"><text x="1000" y="160" class="hd" font-size="'+(R?38:46)+'" fill="'+INK+'">'+(R?"Не заходи за жёлтую линию!":"Sariq chiziqdan o‘tma!")+'</text></g>',null)}
 ];
 S[4].sfx=function(){U.tone(220,.5,"triangle",0,.05);U.tone(180,.7,"triangle",.4,.05)};
 return F._player(host,S,fd,"aquarelle")};

/* =========================================================
   BO‘R DOSKA: Faradey qafasi (T25) — doskaga bo‘r bilan chizilgan film
   ========================================================= */
var CH="#f8fafc",CHY="#fde68a",CHP="#fda4af",CHB="#93c5fd",BRD="#1f3b2d";
function chalk(inner,title){return '<svg class="chS" '+VB+'><defs><filter id="chk" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -2.2 1.6" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="c"/><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="5" result="w"/><feDisplacementMap in="c" in2="w" scale="5"/></filter>'+
 '<radialGradient id="chv" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#2f5a43"/><stop offset="1" stop-color="'+BRD+'"/></radialGradient>'+
 '<style>.chS .c{filter:url(#chk)}.chS .ht{font-family:"Caveat","Comic Sans MS",cursive;font-weight:700}.chS .dr{stroke-dasharray:1600;stroke-dashoffset:1600;animation:chd 2.2s ease forwards}.chS .ap{animation:cha .9s ease both}.chS .d1{animation-delay:.9s}.chS .d2{animation-delay:1.9s}.chS .d3{animation-delay:2.9s}.chS .fpv{transform-box:fill-box;transform-origin:center}.chS .spk{animation:chs .25s steps(2) infinite}.chS .flk{animation:chf 1.4s ease-in-out infinite}.chS .hair{animation:chh 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:bottom center}'+
 '@keyframes chd{to{stroke-dashoffset:0}}@keyframes cha{from{opacity:0}}@keyframes chs{50%{opacity:0}}@keyframes chf{0%,100%{opacity:.25}50%{opacity:1}}@keyframes chh{from{transform:scaleY(.6) rotate(-6deg)}to{transform:scaleY(1) rotate(6deg)}}@keyframes chcar{from{transform:translateX(-300px)}to{transform:translateX(0)}}</style></defs>'+
 '<rect width="1600" height="900" fill="url(#chv)"/><rect x="0" y="0" width="1600" height="900" fill="none" stroke="#7c4a1e" stroke-width="40"/><rect x="40" y="862" width="1520" height="18" fill="#5b3716"/><rect x="1260" y="846" width="90" height="16" rx="6" fill="#f8fafc"/>'+
 '<g class="c">'+inner+(title?'<text x="100" y="130" class="ht" font-size="70" fill="'+CHY+'">'+title+'</text><path d="M100 150H'+(130+title.length*26)+'" stroke="'+CHY+'" stroke-width="5" class="dr"/>':'')+'</g></svg>'}
function bolt(x,y,s,col){return '<path d="M'+x+' '+y+'l'+(-40*s)+' '+(120*s)+'h'+(50*s)+'l'+(-50*s)+' '+(140*s)+'l'+(120*s)+'-'+(170*s)+'h'+(-55*s)+'l'+(45*s)+'-'+(90*s)+'z" fill="'+(col||CHY)+'" class="spk"/>'}
function stick(x,y,s,arm){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="none" stroke="'+CH+'" stroke-width="6" stroke-linecap="round"><circle cy="-150" r="30"/><path d="M0 -120V-30M0 -30L-30 40M0 -30L30 40M0 -95L-40 '+(arm?-140:-60)+'M0 -95L40 -60"/></g>'}
F.chalk=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. Faradey xonasi, 1836 */
  {svg:chalk('<path d="M520 260H1080V720H520Z" fill="none" stroke="'+CH+'" stroke-width="6" class="dr"/>'+[0,1,2,3,4,5,6,7].map(function(i){return '<path d="M'+(520+i*80)+' 260V720" stroke="'+CH+'" stroke-width="2" opacity=".5"/>'}).join("")+[0,1,2,3,4,5].map(function(i){return '<path d="M520 '+(260+i*92)+'H1080" stroke="'+CH+'" stroke-width="2" opacity=".5"/>'}).join("")+
    stick(800,690,1,true)+'<g transform="translate(740 520)"><path d="M0 -40V0" stroke="'+CH+'" stroke-width="5"/><path d="M0 0l-6 40M0 0l6 40" stroke="'+CHY+'" stroke-width="5"/><circle cy="-46" r="9" fill="'+CH+'"/></g>'+
    '<g class="ap d1">'+bolt(420,230,1)+bolt(1230,300,1.1)+bolt(1150,180,.8)+'</g>'+
    '<g class="ap d2"><text x="1140" y="760" class="ht" font-size="46" fill="'+CHB+'">E<tspan font-size="30" dy="10">ichki</tspan><tspan dy="-10"> = 0</tspan></text></g>',R?"Фарадей, 1836":"Faradey, 1836")},
  /* 2. Zaryad sirtda */
  {svg:chalk('<circle cx="800" cy="440" r="170" fill="none" stroke="'+CH+'" stroke-width="7" class="dr"/>'+
    Array.apply(null,Array(16)).map(function(_,i){var a=i/16*2*Math.PI;return '<text x="'+(800+150*Math.cos(a))+'" y="'+(452+150*Math.sin(a))+'" text-anchor="middle" class="ht ap" style="animation-delay:'+(.6+i*.06)+'s" font-size="40" fill="'+CHP+'">+</text>'}).join("")+
    '<g class="ap d2">'+Array.apply(null,Array(12)).map(function(_,i){var a=i/12*2*Math.PI;return '<path d="M'+(800+185*Math.cos(a))+' '+(440+185*Math.sin(a))+'L'+(800+330*Math.cos(a))+' '+(440+330*Math.sin(a))+'" stroke="'+CHY+'" stroke-width="4"/><path d="M'+(800+330*Math.cos(a))+' '+(440+330*Math.sin(a))+'l'+(-20*Math.cos(a-.4))+' '+(-20*Math.sin(a-.4))+'M'+(800+330*Math.cos(a))+' '+(440+330*Math.sin(a))+'l'+(-20*Math.cos(a+.4))+' '+(-20*Math.sin(a+.4))+'" stroke="'+CHY+'" stroke-width="4"/>'}).join("")+'</g>'+
    '<g class="ap d3"><text x="800" y="455" text-anchor="middle" class="ht" font-size="56" fill="'+CHB+'">E = 0</text><text x="1180" y="250" class="ht" font-size="48" fill="'+CH+'">E = kq/r²</text></g>',R?"Заряд — только на поверхности":"Zaryad faqat sirtda")},
  /* 3. Chaqmoqdagi avtomobil */
  {svg:chalk('<path d="M100 660H1500" stroke="'+CH+'" stroke-width="5"/><path d="M120 300q60-80 160-40q40-90 150-40q100-40 140 40q80 10 60 80H120q-60-10 0-40z" fill="none" stroke="'+CH+'" stroke-width="5" opacity=".7" transform="translate(500 -160)"/>'+
    '<g style="animation:chcar 2s ease-out both"><path d="M560 600V520q20-60 100-70l60-70h240l90 70q100 10 110 70v80z" fill="none" stroke="'+CH+'" stroke-width="7"/><circle cx="680" cy="615" r="46" fill="none" stroke="'+CH+'" stroke-width="7"/><circle cx="1010" cy="615" r="46" fill="none" stroke="'+CH+'" stroke-width="7"/>'+stick(830,545,.55)+'</g>'+
    '<g class="ap d1">'+bolt(880,120,1.4)+'<path d="M640 450Q840 360 1040 450" stroke="'+CHY+'" stroke-width="6" fill="none" stroke-dasharray="20 14" class="flk"/><path d="M1060 470L1080 640" stroke="'+CHY+'" stroke-width="6" stroke-dasharray="20 14" class="flk"/></g>'+
    '<g class="ap d2"><text x="1160" y="330" class="ht" font-size="44" fill="'+CHB+'">'+(R?"ток идёт по кузову":"tok kuzov bo‘ylab")+'</text></g>',R?"Машина — клетка Фарадея":"Mashina — Faradey qafasi")},
  /* 4. Mikroto‘lqinli pech va lift */
  {svg:chalk('<rect x="300" y="300" width="560" height="340" rx="20" fill="none" stroke="'+CH+'" stroke-width="7" class="dr"/>'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<path d="M'+(340+i*44)+' 340V600" stroke="'+CH+'" stroke-width="2" opacity=".6"/>'}).join("")+[0,1,2,3,4,5].map(function(i){return '<path d="M340 '+(340+i*52)+'H700" stroke="'+CH+'" stroke-width="2" opacity=".6"/>'}).join("")+'<circle cx="790" cy="420" r="18" fill="none" stroke="'+CH+'" stroke-width="5"/>'+
    '<g class="ap d1"><path d="M380 470q30-40 60 0t60 0t60 0t60 0" stroke="'+CHP+'" stroke-width="6" fill="none" class="flk"/><path d="M700 470l120 0" stroke="'+CHP+'" stroke-width="6" stroke-dasharray="6 18" opacity=".4"/></g>'+
    '<g class="ap d2"><rect x="1050" y="260" width="200" height="380" fill="none" stroke="'+CH+'" stroke-width="7"/><path d="M1150 260V640" stroke="'+CH+'" stroke-width="4"/>'+stick(1110,620,.7)+'<rect x="1220" y="360" width="60" height="100" rx="10" fill="none" stroke="'+CHB+'" stroke-width="5" transform="translate(-60 0)"/><g transform="translate(1330 420)">'+[0,1,2,3].map(function(i){return '<rect x="'+(i*26)+'" y="'+(-20-i*22)+'" width="16" height="'+(20+i*22)+'" fill="none" stroke="'+CH+'" stroke-width="4"/>'}).join("")+'<path d="M-14 -110L110 10M110 -110L-14 10" stroke="'+CHP+'" stroke-width="8"/></g></g>',R?"Сетка не пускает волны":"To‘r to‘lqinlarni o‘tkazmaydi")},
  /* 5. Van de Graaf: sochlar tikka */
  {svg:chalk('<path d="M520 700V420" stroke="'+CH+'" stroke-width="12"/><circle cx="520" cy="320" r="120" fill="none" stroke="'+CH+'" stroke-width="7" class="dr"/>'+Array.apply(null,Array(12)).map(function(_,i){var a=i/12*2*Math.PI;return '<text x="'+(520+100*Math.cos(a))+'" y="'+(332+100*Math.sin(a))+'" text-anchor="middle" class="ht" font-size="34" fill="'+CHP+'">+</text>'}).join("")+
    '<g transform="translate(800 680)"><g fill="none" stroke="'+CH+'" stroke-width="6" stroke-linecap="round"><circle cy="-260" r="44"/><path d="M0 -216V-90M0 -90L-36 0M0 -90L36 0M0 -190L-150 -250"/></g>'+'<g class="flk">'+Array.apply(null,Array(9)).map(function(_,i){var a=(-160+i*17.5)*Math.PI/180;return '<path d="M'+(48*Math.cos(a)).toFixed(1)+' '+(-260+48*Math.sin(a)).toFixed(1)+'L'+(110*Math.cos(a)).toFixed(1)+' '+(-260+110*Math.sin(a)).toFixed(1)+'" stroke="'+CHY+'" stroke-width="5" stroke-linecap="round"/>'}).join("")+'</g></g>'+
    '<g class="ap d1"><text x="1100" y="300" class="ht" font-size="46" fill="'+CHY+'">'+(R?"одноимённые заряды":"bir xil zaryadlar")+'</text><text x="1100" y="360" class="ht" font-size="46" fill="'+CHY+'">'+(R?"отталкиваются!":"itarishadi!")+'</text></g>',null)}
 ];
 S[0].sfx=function(){U.tone(90,.4,"sawtooth",0,.06);U.tone(70,.6,"sawtooth",.3,.05)};S[2].sfx=function(){U.tone(80,.6,"sawtooth",.6,.07)};
 return F._player(host,S,fd,"chalk")};

/* =========================================================
   PIKSEL (8-bit o‘yin): qarshilik va o‘ta o‘tkazuvchanlik (T36)
   ========================================================= */
var PXK="#0f0e17",PXG="#2cb67d",PXY="#ffd803",PXR="#ef4565",PXB="#3da9fc",PXW="#fffffe";
function px(inner,title,level){return '<svg class="pxS" '+VB+' shape-rendering="crispEdges"><defs><pattern id="pxg" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="'+PXK+'"/><rect width="1" height="20" fill="#1c1b29"/><rect width="20" height="1" fill="#1c1b29"/></pattern>'+
 '<style>.pxS .pt{font-family:"Press Start 2P","Courier New",monospace;font-weight:700}.pxS .bl{animation:pxb 1s steps(2) infinite}.pxS .ap{animation:pxa .01s steps(1) both}.pxS .d1{animation-delay:1s}.pxS .d2{animation-delay:2s}.pxS .d3{animation-delay:3s}.pxS .fpv{transform-box:view-box}'+
 '@keyframes pxb{50%{opacity:0}}@keyframes pxa{from{opacity:0}}@keyframes pxjig{0%,100%{transform:translate(0,0)}25%{transform:translate(6px,-6px)}50%{transform:translate(-6px,4px)}75%{transform:translate(4px,6px)}}@keyframes pxrun{from{transform:translateX(0)}to{transform:translateX(1400px)}}@keyframes pxfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}@keyframes pxdrop{from{transform:scaleY(1)}to{transform:scaleY(.04)}}@keyframes pxorb{to{offset-distance:100%}}</style></defs>'+
 '<rect width="1600" height="900" fill="url(#pxg)"/>'+inner+
 '<rect x="0" y="0" width="1600" height="70" fill="#000"/><text x="40" y="48" class="pt" font-size="26" fill="'+PXW+'">'+(level||"")+'</text><text x="1560" y="48" text-anchor="end" class="pt" font-size="26" fill="'+PXY+'">'+(title||"")+'</text>'+
 Array.apply(null,Array(45)).map(function(_,i){return '<rect y="'+(i*20)+'" width="1600" height="4" fill="#000" opacity=".18"/>'}).join("")+'</svg>'}
function pxIon(x,y,hot){return '<g'+(hot?' style="animation:pxjig '+(.12+Math.random()*.1).toFixed(2)+'s steps(2) infinite"':'')+'><rect x="'+(x-18)+'" y="'+(y-18)+'" width="36" height="36" fill="'+(hot?PXR:"#94a3b8")+'"/><rect x="'+(x-6)+'" y="'+(y-14)+'" width="12" height="28" fill="'+PXK+'"/><rect x="'+(x-14)+'" y="'+(y-6)+'" width="28" height="12" fill="'+PXK+'"/></g>'}
function pxE(x,y,d){return '<g style="animation:pxrun '+d+'s linear infinite;animation-delay:-'+(Math.random()*d).toFixed(2)+'s"><rect x="'+(x-10)+'" y="'+(y-10)+'" width="20" height="20" fill="'+PXB+'"/><rect x="'+(x-6)+'" y="'+(y-2)+'" width="12" height="4" fill="'+PXK+'"/></g>'}
F.pixel=function(host,fd){var R=PL.ru;
 function lattice(hot,d){var t="";for(var i=0;i<7;i++)for(var j=0;j<3;j++)t+=pxIon(200+i*200,280+j*150,hot);for(var k=0;k<14;k++)t+=pxE(-200+k*20,205+(k%4)*150,d);return t}
 var S=[
  /* 1. Sovuq metall: elektronlar oson o‘tadi */
  {svg:px(lattice(false,3)+'<g class="ap d1"><rect x="1180" y="90" width="380" height="80" fill="#000" stroke="'+PXG+'" stroke-width="6"/><text x="1200" y="142" class="pt" font-size="28" fill="'+PXG+'">R: '+(R?"МАЛО":"KICHIK")+'</text></g>',"T = 20 °C",(R?"УРОВЕНЬ 1":"DARAJA 1"))},
  /* 2. Qizigan metall: ionlar tebranadi */
  {svg:px(lattice(true,7)+'<g class="ap d1"><rect x="1180" y="90" width="380" height="80" fill="#000" stroke="'+PXR+'" stroke-width="6"/><text x="1200" y="142" class="pt" font-size="28" fill="'+PXR+'">R: '+(R?"ВЕЛИКО!":"KATTA!")+'</text></g><g class="ap d2"><rect x="40" y="90" width="520" height="80" fill="#000"/><text x="60" y="142" class="pt" font-size="30" fill="'+PXY+'">R = R₀(1+αΔt)</text></g>',"T = 1000 °C",(R?"УРОВЕНЬ 2":"DARAJA 2"))},
  /* 3. 1911: simob, 4,1 K */
  {svg:px('<rect x="260" y="110" width="200" height="460" fill="#000" stroke="'+PXW+'" stroke-width="8"/><g style="transform-origin:360px 560px;animation:pxdrop 4s steps(12) forwards"><rect x="290" y="140" width="140" height="420" fill="'+PXB+'"/></g><text x="360" y="610" text-anchor="middle" class="pt" font-size="26" fill="'+PXB+'">He</text>'+
    '<rect x="620" y="110" width="860" height="470" fill="#000" stroke="'+PXW+'" stroke-width="6"/><path d="M660 540V140M660 540H1440" stroke="'+PXW+'" stroke-width="6"/><path d="M1420 170L880 440L860 470" stroke="'+PXY+'" stroke-width="10" fill="none"/><g class="ap d2"><path d="M860 470V540H680" stroke="'+PXR+'" stroke-width="10" fill="none"/><text x="700" y="200" class="pt bl" font-size="30" fill="'+PXR+'">R = 0 !</text></g><text x="820" y="572" class="pt" font-size="20" fill="'+PXW+'">4,1 K</text><text x="1380" y="572" class="pt" font-size="22" fill="'+PXW+'">T →</text>',R?"1911: КАМЕРЛИНГ-ОННЕС":"1911: KAMERLING-ONNES",R?"УРОВЕНЬ 3":"DARAJA 3")},
  /* 4. Abadiy tok halqasi */
  {svg:px('<rect x="420" y="220" width="760" height="420" fill="none" stroke="'+PXB+'" stroke-width="40"/>'+Array.apply(null,Array(14)).map(function(_,i){return '<rect x="-12" y="-12" width="24" height="24" fill="'+PXY+'" style="offset-path:path(\'M420 220H1180V640H420Z\');animation:pxorb 3s linear infinite;animation-delay:-'+(i*3/14).toFixed(2)+'s"/>'}).join("")+
    '<g class="ap d1"><rect x="600" y="360" width="400" height="140" fill="#000" stroke="'+PXW+'" stroke-width="6"/><text x="800" y="420" text-anchor="middle" class="pt" font-size="26" fill="'+PXG+'">'+(R?"ТОК ТЕЧЁТ":"TOK OQMOQDA")+'</text><text x="800" y="470" text-anchor="middle" class="pt bl" font-size="26" fill="'+PXY+'">2,5 '+(R?"ГОДА":"YIL")+'</text></g>',R?"1957: КОЛЛИНЗ":"1957: KOLLINZ",R?"УРОВЕНЬ 4":"DARAJA 4")},
  /* 5. Maglev poyezdi */
  {svg:px('<rect x="0" y="640" width="1600" height="60" fill="'+PXB+'"/>'+[0,1,2,3,4,5,6,7].map(function(i){return '<rect x="'+(i*200+20)+'" y="650" width="160" height="40" fill="'+(i%2?PXR:PXG)+'"/>'}).join("")+
    '<g style="animation:pxfloat 1.2s steps(4) infinite"><g transform="translate(260 0)"><rect x="0" y="400" width="980" height="200" fill="'+PXW+'"/><rect x="980" y="440" width="120" height="160" fill="'+PXW+'"/><rect x="1100" y="500" width="60" height="100" fill="'+PXW+'"/>'+[40,240,440,640].map(function(x){return '<rect x="'+x+'" y="440" width="150" height="70" fill="'+PXB+'"/>'}).join("")+'<rect x="0" y="560" width="1160" height="20" fill="'+PXR+'"/></g></g>'+
    '<g class="ap d1"><rect x="300" y="608" width="1000" height="20" fill="'+PXY+'" class="bl"/></g><g class="ap d2"><text x="800" y="200" text-anchor="middle" class="pt" font-size="34" fill="'+PXY+'">MAGLEV · 600 '+(R?"км/ч":"km/h")+'</text></g>',R?"ПОБЕДА!":"G‘ALABA!",R?"УРОВЕНЬ 5":"DARAJA 5")}
 ];
 S[2].sfx=function(){[880,660,440,220].forEach(function(f,i){U.tone(f,.12,"square",i*.15,.04)})};S[4].sfx=function(){[523,659,784,1047].forEach(function(f,i){U.tone(f,.12,"square",i*.12,.04)})};
 return F._player(host,S,fd,"pixel")};


/* =========================================================
   ART DEKO: elektroliz texnikada (T41) — qora-oltin geometrik uslub
   ========================================================= */
var DG="#d4af37",DG2="#f5d77a",DK="#14110b",DK2="#221c10",DCU="#c2410c",DSI="#e5e7eb";
function deco(inner,title){var rays="";for(var i=0;i<24;i++){var a=Math.PI+i/23*Math.PI;rays+='<path d="M800 900L'+(800+1400*Math.cos(a)).toFixed(0)+' '+(900+1400*Math.sin(a)).toFixed(0)+'" stroke="'+DG+'" stroke-width="2" opacity=".12"/>'}
 return '<svg class="dcS" '+VB+'><defs><linearGradient id="dcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+DG2+'"/><stop offset=".5" stop-color="'+DG+'"/><stop offset="1" stop-color="#8a6d1d"/></linearGradient>'+
 '<style>.dcS .dt{font-family:"Poiret One","Josefin Sans","Century Gothic",sans-serif;font-weight:700;letter-spacing:.12em}.dcS .ap{animation:dca 1s ease both}.dcS .d1{animation-delay:.9s}.dcS .d2{animation-delay:1.9s}.dcS .d3{animation-delay:2.9s}.dcS .sh{animation:dcs 2.4s ease-in-out infinite}.dcS .fpv{transform-box:fill-box;transform-origin:center}'+
 '@keyframes dca{from{opacity:0;transform:translateY(20px)}}@keyframes dcs{0%,100%{opacity:.3}50%{opacity:1}}@keyframes dcpeel{from{transform:translateY(0)}to{transform:translateY(-110px) rotate(-3deg)}}@keyframes dcion{from{transform:translateX(0)}to{transform:translateX(-300px)}}@keyframes dctip{from{transform:rotate(0)}to{transform:rotate(-8deg)}}@keyframes dcpress{0%,100%{transform:translateY(0)}45%,55%{transform:translateY(110px)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+DK+'"/>'+rays+'<rect x="30" y="30" width="1540" height="840" fill="none" stroke="'+DG+'" stroke-width="4"/><rect x="46" y="46" width="1508" height="808" fill="none" stroke="'+DG+'" stroke-width="1.5"/>'+
 [[30,30,1,1],[1570,30,-1,1],[30,870,1,-1],[1570,870,-1,-1]].map(function(c){return '<path d="M'+c[0]+' '+(c[1]+c[3]*90)+'L'+(c[0]+c[2]*90)+' '+c[1]+'M'+c[0]+' '+(c[1]+c[3]*60)+'L'+(c[0]+c[2]*60)+' '+c[1]+'" stroke="'+DG+'" stroke-width="3"/>'}).join("")+
 (title?'<text x="800" y="120" text-anchor="middle" class="dt" font-size="56" fill="url(#dcg)">'+title+'</text><path d="M560 145H1040" stroke="'+DG+'" stroke-width="2"/><path d="M780 145l20 -10 20 10 -20 10z" fill="'+DG+'"/>':'')+inner+'</svg>'}
function dbath(x,y,w,h){return '<path d="M'+x+' '+y+'V'+(y+h)+'H'+(x+w)+'V'+y+'" fill="#38bdf8" fill-opacity=".12" stroke="'+DG+'" stroke-width="5"/><rect x="'+(x+4)+'" y="'+(y+40)+'" width="'+(w-8)+'" height="'+(h-44)+'" fill="#0ea5e9" opacity=".12"/>'}
F.deco=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. Yakobi, 1838 */
  {svg:deco('<g transform="translate(500 300)"><rect width="600" height="340" rx="10" fill="'+DK2+'" stroke="'+DG+'" stroke-width="4"/>'+[0,1,2,3].map(function(i){return '<path d="M'+(80+i*130)+' 270Q'+(140+i*130)+' 80 '+(200+i*130)+' 270" fill="none" stroke="#8a6d1d" stroke-width="16"/>'}).join("")+
    '<g style="animation:dcpeel 2.4s 1s ease-in-out both"><rect x="0" y="0" width="600" height="340" rx="10" fill="'+DCU+'" opacity=".92"/>'+[0,1,2,3].map(function(i){return '<path d="M'+(80+i*130)+' 270Q'+(140+i*130)+' 80 '+(200+i*130)+' 270" fill="none" stroke="#fdba74" stroke-width="16"/>'}).join("")+'</g></g>'+
    '<g class="ap d3"><text x="800" y="700" text-anchor="middle" class="dt" font-size="40" fill="'+DG2+'">'+(R?"ГАЛЬВАНОПЛАСТИКА":"GALVANOPLASTIKA")+'</text></g>',R?"ЯКОБИ · 1838":"YAKOBI · 1838")},
  /* 2. Isaakiy sobori */
  {svg:deco('<g transform="translate(800 700) scale(.85)"><rect x="-360" y="-60" width="720" height="60" fill="'+DK2+'" stroke="'+DG+'" stroke-width="3"/>'+[-300,-200,-100,0,100,200,300].map(function(x){return '<rect x="'+(x-14)+'" y="-220" width="28" height="160" fill="'+DK2+'" stroke="'+DG+'" stroke-width="2"/>'}).join("")+
    '<path d="M-340 -220H340L0 -300Z" fill="'+DK2+'" stroke="'+DG+'" stroke-width="3"/><rect x="-140" y="-360" width="280" height="70" fill="'+DK2+'" stroke="'+DG+'" stroke-width="3"/><path d="M-160 -360A160 170 0 0 1 160 -360Z" fill="url(#dcg)" class="sh"/><rect x="-10" y="-560" width="20" height="40" fill="url(#dcg)"/><path d="M-18 -575h36M0 -592v34" stroke="'+DG2+'" stroke-width="6"/></g>'+
    '<g class="ap d2"><text x="1300" y="400" text-anchor="middle" class="dt" font-size="70" fill="'+DG2+'">Au</text><text x="1300" y="450" text-anchor="middle" class="dt" font-size="28" fill="'+DG+'">≈ 100 '+(R?"кг":"kg")+'</text></g>',R?"ИСААКИЕВСКИЙ СОБОР":"ISAAKIY SOBORI")},
  /* 3. Alyuminiy narxi */
  {svg:deco('<g transform="translate(800 330)"><path d="M0 0V300M-200 300H200" stroke="'+DG+'" stroke-width="8"/><g style="transform-box:view-box;transform-origin:800px 330px;animation:dctip 1.5s 1s ease both"><path d="M-320 0H320" stroke="'+DG+'" stroke-width="8"/><path d="M-320 0L-380 130H-260Z" fill="none" stroke="'+DG+'" stroke-width="3"/><path d="M320 0L260 130H380Z" fill="none" stroke="'+DG+'" stroke-width="3"/><ellipse cx="-320" cy="130" rx="60" ry="16" fill="'+DSI+'"/><text x="-320" y="190" text-anchor="middle" class="dt" font-size="36" fill="'+DSI+'">Al</text><ellipse cx="320" cy="130" rx="60" ry="16" fill="url(#dcg)"/><text x="320" y="190" text-anchor="middle" class="dt" font-size="36" fill="'+DG2+'">Au</text></g><circle r="14" fill="'+DG+'"/></g>'+
    '<g class="ap d2"><text x="120" y="260" class="dt" font-size="44" fill="'+DSI+'">1855: Al &gt; Au</text></g><g class="ap d3"><text x="1480" y="260" text-anchor="end" class="dt" font-size="44" fill="'+DG2+'">1886: Al ↓↓↓</text></g>',R?"ЦЕНА АЛЮМИНИЯ":"ALYUMINIY NARXI")},
  /* 4. Xromlash */
  {svg:deco(dbath(360,280,880,340)+'<rect x="1100" y="230" width="40" height="350" fill="#94a3b8" stroke="'+DG+'" stroke-width="2"/><text x="1120" y="215" text-anchor="middle" class="dt" font-size="30" fill="'+DG2+'">+</text>'+
    '<g><path d="M430 420Q450 360 560 350H800Q900 360 920 420V470H430Z" fill="#9ca3af" stroke="'+DSI+'" stroke-width="6"/><path d="M440 410Q470 370 560 362H800" stroke="#fff" stroke-width="6" fill="none" class="sh"/></g><text x="675" y="215" text-anchor="middle" class="dt" font-size="30" fill="'+DG2+'">−</text><path d="M675 230V350" stroke="'+DG+'" stroke-width="4"/>'+
    [0,1,2,3,4,5].map(function(i){return '<g style="animation:dcion 2.2s linear infinite;animation-delay:-'+(i*.37).toFixed(2)+'s"><circle cx="'+(1060)+'" cy="'+(390+(i%3)*60)+'" r="16" fill="'+DG+'"/><text x="1060" y="'+(396+(i%3)*60)+'" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="14" fill="'+DK+'">Cr</text></g>'}).join("")+
    '<path d="M675 230V190H1120V230" fill="none" stroke="'+DG+'" stroke-width="3"/>',R?"ХРОМИРОВАНИЕ":"XROMLASH")},
  /* 5. Tanga zarbi */
  {svg:deco('<g style="animation:dcpress 2s ease-in-out infinite"><rect x="680" y="200" width="240" height="120" fill="'+DK2+'" stroke="'+DG+'" stroke-width="4"/><rect x="740" y="320" width="120" height="40" fill="'+DCU+'"/><text x="800" y="275" text-anchor="middle" class="dt" font-size="26" fill="'+DG+'">'+(R?"МАТРИЦА":"MATRITSA")+'</text></g>'+
    '<rect x="620" y="560" width="360" height="40" fill="'+DK2+'" stroke="'+DG+'" stroke-width="4"/><ellipse cx="800" cy="545" rx="90" ry="18" fill="url(#dcg)"/>'+
    [0,1,2,3,4,5].map(function(i){return '<ellipse cx="1200" cy="'+(590-i*22)+'" rx="90" ry="20" fill="url(#dcg)" stroke="#8a6d1d" stroke-width="2"/>'}).join("")+'<g class="ap d1"><circle cx="400" cy="460" r="110" fill="url(#dcg)" stroke="#8a6d1d" stroke-width="5"/><circle cx="400" cy="460" r="88" fill="none" stroke="#8a6d1d" stroke-width="3" stroke-dasharray="6 6"/><text x="400" y="480" text-anchor="middle" class="dt" font-size="60" fill="#8a6d1d">★</text></g>',null)}
 ];
 S[3].sfx=function(){U.tone(220,.3,"sine",0,.04)};S[4].sfx=function(){U.tone(140,.12,"square",.9,.05);U.tone(140,.12,"square",2.9,.05)};
 return F._player(host,S,fd,"deco")};

/* =========================================================
   MIKROSXEMA: yarimo‘tkazgichlar tarixi (T45) — bosma plata uslubi
   ========================================================= */
var PCB="#0d3b2e",PCB2="#145c45",CUT="#d8a657",CUL="#ffe08a",SLK="#e8f5e9";
function chip(inner,title){var tr="";for(var i=0;i<14;i++){var y=60+i*60;tr+='<path d="M0 '+y+'H'+(120+(i*37)%200)+'l40 40H'+(400+(i*53)%300)+'" stroke="'+PCB2+'" stroke-width="6" fill="none"/><circle cx="'+(400+(i*53)%300)+'" cy="'+(y+40)+'" r="8" fill="none" stroke="'+PCB2+'" stroke-width="4"/>'}
 return '<svg class="cpS" '+VB+'><defs><style>.cpS .mt{font-family:"JetBrains Mono","Consolas",monospace;font-weight:700}.cpS .ap{animation:cpa .8s ease both}.cpS .d1{animation-delay:.9s}.cpS .d2{animation-delay:1.9s}.cpS .d3{animation-delay:2.9s}.cpS .gl{animation:cpg 1.6s ease-in-out infinite}.cpS .fpv{transform-box:fill-box;transform-origin:center}'+
 '@keyframes cpa{from{opacity:0}}@keyframes cpg{0%,100%{opacity:.35}50%{opacity:1}}@keyframes cpflow{to{stroke-dashoffset:-60}}@keyframes cpdie{0%,70%{opacity:1}75%,100%{opacity:.15}}@keyframes cpcar{from{transform:translateX(0)}to{transform:translateX(900px)}}@keyframes cpbounce{0%,100%{transform:translateX(0)}50%{transform:translateX(-120px)}}@keyframes cpzoom{from{transform:scale(1)}to{transform:scale(2.4)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+PCB+'"/>'+tr+'<g transform="translate(1600 0) scale(-1 1)" opacity=".7">'+tr+'</g>'+
 (title?'<rect x="40" y="40" width="'+(60+title.length*26)+'" height="70" fill="#0a2a20" stroke="'+SLK+'" stroke-width="2"/><text x="70" y="88" class="mt" font-size="38" fill="'+SLK+'">'+title+'</text>':'')+inner+'</svg>'}
function tube(x,y,die){return '<g'+(die?' style="animation:cpdie 3s '+die+'s both"':'')+'><rect x="'+(x-18)+'" y="'+(y-60)+'" width="36" height="70" rx="18" fill="#cbd5e1" opacity=".25" stroke="#cbd5e1" stroke-width="2"/><path d="M'+(x-8)+' '+(y-10)+'V'+(y-40)+'H'+(x+8)+'V'+(y-10)+'" stroke="#fb923c" stroke-width="4" fill="none" class="gl"/><circle cx="'+x+'" cy="'+(y-30)+'" r="16" fill="#fb923c" opacity=".25" class="gl"/></g>'}
F.chip=function(host,fd){var R=PL.ru;
 var S=[
  /* 1. ENIAC */
  {svg:chip('<rect x="160" y="170" width="1280" height="480" fill="#1f2937" stroke="'+SLK+'" stroke-width="3"/>'+[0,1,2].map(function(r){var s="";for(var c=0;c<16;c++)s+=tube(220+c*76,290+r*150,(r*16+c)%7===3?(1+c*.1).toFixed(1):0);return s}).join("")+
    '<g class="ap d2"><text x="800" y="700" text-anchor="middle" class="mt" font-size="34" fill="'+CUL+'">30 t · 18 000 '+(R?"ламп":"lampa")+' · 150 kW</text></g>',"ENIAC · 1946")},
  /* 2. Birinchi tranzistor */
  {svg:chip('<rect x="560" y="470" width="480" height="140" fill="#64748b" stroke="'+SLK+'" stroke-width="3"/><text x="800" y="555" text-anchor="middle" class="mt" font-size="34" fill="#0f172a">Ge</text><path d="M800 220L690 470H910Z" fill="none" stroke="'+SLK+'" stroke-width="5"/><path d="M780 470L770 400M820 470L830 400" stroke="'+CUT+'" stroke-width="10"/><path d="M800 220V140M560 540H400M1040 540H1200" stroke="'+CUT+'" stroke-width="8"/>'+
    '<path d="M400 540H1200" stroke="'+CUL+'" stroke-width="4" stroke-dasharray="20 40" style="animation:cpflow .6s linear infinite" class="ap d1"/><g class="ap d2"><text x="1220" y="330" class="mt" font-size="30" fill="'+SLK+'">Bardeen</text><text x="1220" y="372" class="mt" font-size="30" fill="'+SLK+'">Brattain</text><text x="1220" y="414" class="mt" font-size="30" fill="'+SLK+'">Shockley</text></g>',"BELL LABS · 1947")},
  /* 3. p-n: bir tomonlama yo‘l */
  {svg:chip('<rect x="200" y="230" width="560" height="170" fill="#7e22ce" opacity=".55"/><rect x="840" y="230" width="560" height="170" fill="#15803d" opacity=".55"/><rect x="760" y="230" width="80" height="170" fill="#0a2a20"/><text x="480" y="335" text-anchor="middle" class="mt" font-size="70" fill="#fda4af">p</text><text x="1120" y="335" text-anchor="middle" class="mt" font-size="70" fill="#67e8f9">n</text>'+
    [0,1,2,3].map(function(i){return '<g style="animation:cpcar 2.4s linear infinite;animation-delay:-'+(i*.6)+'s"><circle cx="300" cy="'+(270+i*36)+'" r="14" fill="none" stroke="#fb7185" stroke-width="5"/></g>'}).join("")+
    '<g class="ap d1"><rect x="200" y="470" width="560" height="120" fill="#7e22ce" opacity=".55"/><rect x="840" y="470" width="560" height="120" fill="#15803d" opacity=".55"/><rect x="700" y="470" width="200" height="120" fill="#0a2a20" stroke="#fb7185" stroke-width="4"/><text x="800" y="545" text-anchor="middle" class="mt" font-size="42" fill="#fb7185">✕</text>'+[0,1].map(function(i){return '<g style="animation:cpbounce 1.2s ease-in-out infinite;animation-delay:-'+(i*.6)+'s"><circle cx="'+(1000+i*80)+'" cy="530" r="12" fill="#67e8f9"/></g>'}).join("")+'</g>'+
    '<text x="140" y="330" class="mt" font-size="40" fill="'+CUL+'">+</text><text x="1430" y="330" class="mt" font-size="40" fill="'+CUL+'">−</text>',R?"P–N ПЕРЕХОД":"P–N O‘TISH")},
  /* 4. Mikrosxema */
  {svg:chip('<g style="transform-box:view-box;transform-origin:800px 400px;animation:cpzoom 4s ease-in both"><rect x="680" y="290" width="240" height="220" fill="#111827" stroke="'+SLK+'" stroke-width="3"/>'+(function(){var s="";for(var i=0;i<12;i++)s+='<path d="M'+(690+i*20)+' 290V250M'+(690+i*20)+' 510V550" stroke="'+CUT+'" stroke-width="6"/>';for(var a=0;a<11;a++)for(var b=0;b<10;b++)s+='<rect x="'+(694+a*20)+'" y="'+(302+b*20)+'" width="12" height="12" fill="'+((a+b)%3?"#22d3ee":"#fbbf24")+'" opacity=".7"/>';return s})()+'</g>'+
    '<g class="ap d3"><rect x="1100" y="560" width="420" height="90" fill="#0a2a20" stroke="'+CUL+'" stroke-width="3"/><text x="1310" y="620" text-anchor="middle" class="mt" font-size="44" fill="'+CUL+'">≈ 10¹⁰</text></g>',R?"МИКРОСХЕМА · 1958":"MIKROSXEMA · 1958")},
  /* 5. LED, quyosh paneli, telefon */
  {svg:chip('<g transform="translate(330 420)"><circle r="120" fill="#ef4444" opacity=".25" class="gl"/><path d="M-40 40V-30Q-40 -80 0 -80Q40 -80 40 -30V40Z" fill="#ef4444"/><path d="M-20 40V120M20 40V100" stroke="'+SLK+'" stroke-width="6"/></g>'+
    '<g transform="translate(800 430)"><path d="M-170 -110H170L210 110H-210Z" fill="#1e3a8a" stroke="'+SLK+'" stroke-width="4"/>'+[-1,0,1].map(function(i){return '<path d="M'+(i*113-57)+' -110L'+(i*140-70)+' 110" stroke="#93c5fd" stroke-width="2"/>'}).join("")+'<path d="M-190 0H190" stroke="#93c5fd" stroke-width="2"/><circle cx="160" cy="-230" r="50" fill="#fde047" class="gl"/></g>'+
    '<g transform="translate(1280 420)"><rect x="-85" y="-170" width="170" height="320" rx="26" fill="#0f172a" stroke="'+SLK+'" stroke-width="5"/><rect x="-70" y="-145" width="140" height="260" rx="10" fill="#22d3ee" opacity=".55" class="gl"/></g>'+
    '<path d="M330 560V620H1280V590M800 560V620" stroke="'+CUL+'" stroke-width="6" fill="none" stroke-dasharray="20 20" style="animation:cpflow .8s linear infinite"/>',R?"Si МЕНЯЕТ МИР":"Si DUNYONI O‘ZGARTIRDI")}
 ];
 S[0].sfx=function(){U.tone(60,.8,"sawtooth",0,.03)};S[1].sfx=function(){[523,784].forEach(function(f,i){U.tone(f,.15,"square",1+i*.2,.03)})};
 return F._player(host,S,fd,"chip")};


/* =========================================================
   GRAVYURA: Ersted tajribasi (T47) — XIX asr kitob gravyurasi uslubi
   ========================================================= */
var EI="#2b2118",EP="#efe4cc",ER="#9a2a1d";
function engr(inner,title){return '<svg class="enS" '+VB+'><defs><pattern id="enh" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="'+EI+'" stroke-width="1.6"/></pattern><pattern id="enh2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0V6" stroke="'+EI+'" stroke-width="1.2"/></pattern>'+
 '<filter id="enf"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .08"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="over"/></filter>'+
 '<style>.enS .et{font-family:"Playfair Display","Georgia",serif;font-style:italic;font-weight:700}.enS .ap{animation:ena 1s ease both}.enS .d1{animation-delay:.9s}.enS .d2{animation-delay:1.9s}.enS .d3{animation-delay:2.9s}.enS .fpv{transform-box:fill-box;transform-origin:center}@keyframes ena{from{opacity:0}}@keyframes enneedle{0%,20%{transform:rotate(0)}60%,100%{transform:rotate(80deg)}}@keyframes enspin{to{stroke-dashoffset:-80}}@keyframes enlift{0%,30%{transform:translateY(0)}70%,100%{transform:translateY(-120px)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+EP+'"/><rect width="1600" height="900" fill="'+EP+'" filter="url(#enf)"/><rect x="50" y="50" width="1500" height="800" fill="none" stroke="'+EI+'" stroke-width="6"/><rect x="66" y="66" width="1468" height="768" fill="none" stroke="'+EI+'" stroke-width="2"/>'+
 (title?'<text x="800" y="140" text-anchor="middle" class="et" font-size="60" fill="'+EI+'">'+title+'</text><path d="M560 160H1040M760 172H840" stroke="'+EI+'" stroke-width="2.5"/>':'')+inner+'</svg>'}
function etable(){return '<path d="M200 600H1400" stroke="'+EI+'" stroke-width="8"/><rect x="200" y="604" width="1200" height="40" fill="url(#enh)"/><path d="M260 644V700M1340 644V700" stroke="'+EI+'" stroke-width="10"/>'}
function ecompass(x,y,cls){return '<g transform="translate('+x+' '+y+')"><ellipse rx="120" ry="58" fill="'+EP+'" stroke="'+EI+'" stroke-width="5"/><ellipse rx="120" ry="58" fill="url(#enh2)" opacity=".35"/><text x="-112" y="8" class="et" font-size="26" fill="'+EI+'">W</text><text x="94" y="8" class="et" font-size="26" fill="'+EI+'">E</text><g transform="scale(1 .5)"><g style="'+(cls||"")+';transform-box:view-box;transform-origin:0 0"><path d="M-88 0L0 -22L88 0L0 22Z" fill="'+EI+'"/><path d="M0 -22L88 0L0 22Z" fill="'+ER+'"/></g></g><circle r="6" fill="'+EI+'"/></g>'}
function epile(x,y){var t='<g transform="translate('+x+' '+y+')">';for(var i=0;i<9;i++)t+='<rect x="-50" y="'+(-i*28)+'" width="100" height="22" fill="'+(i%2?EP:"url(#enh)")+'" stroke="'+EI+'" stroke-width="3"/>';return t+'<path d="M-50 -240H50" stroke="'+EI+'" stroke-width="4"/></g>'}
F.engrave=function(host,fd){var R=PL.ru;
 var S=[
  {svg:engr(etable()+epile(360,590)+ecompass(900,560)+'<path d="M410 350C600 330 700 420 800 470" fill="none" stroke="'+EI+'" stroke-width="5" stroke-dasharray="14 10"/><g class="ap d1"><path d="M1180 600V420a40 40 0 1 1 80 0V600" fill="none" stroke="'+EI+'" stroke-width="6"/><circle cx="1220" cy="350" r="46" fill="url(#enh)" stroke="'+EI+'" stroke-width="5"/><path d="M1180 470L1080 520" stroke="'+EI+'" stroke-width="6"/></g>',R?"Копенгаген, 1820":"Kopengagen, 1820")},
  {svg:engr(etable()+epile(360,590)+ecompass(900,560,"animation:enneedle 2.4s ease-in-out both")+'<path d="M410 350C560 340 620 470 700 470H1300V350" fill="none" stroke="'+ER+'" stroke-width="7"/><path d="M820 470h-40m40 0l-16 -10m16 10l-16 10" stroke="'+ER+'" stroke-width="5" fill="none"/><path d="M410 350H330" stroke="'+ER+'" stroke-width="7"/><g class="ap d2"><text x="1100" y="300" class="et" font-size="80" fill="'+ER+'">!</text></g>',R?"Стрелка повернулась!":"Strelka burildi!")},
  {svg:engr('<rect x="790" y="230" width="20" height="470" fill="url(#enh)" stroke="'+EI+'" stroke-width="4"/>'+[100,180,260].map(function(r,i){return '<ellipse cx="800" cy="'+(440+i*20)+'" rx="'+r+'" ry="'+(r*.32)+'" fill="none" stroke="'+EI+'" stroke-width="4" stroke-dasharray="20 14" style="animation:enspin 1.6s linear infinite"/>'}).join("")+[[560,460],[1040,460],[800,560],[800,360]].map(function(p,i){return '<g transform="translate('+p[0]+' '+p[1]+') rotate('+(i*90)+') scale(.45)"><ellipse rx="110" ry="40" fill="'+EP+'" stroke="'+EI+'" stroke-width="8"/><path d="M-90 0L0 -9L90 0L0 9Z" fill="'+EI+'"/><path d="M0 -9L90 0L0 9Z" fill="'+ER+'"/></g>'}).join("")+'<path d="M800 228V205" stroke="'+ER+'" stroke-width="6"/><path d="M800 185l-14 26h28z" fill="'+ER+'"/><text x="830" y="225" class="et" font-size="50" fill="'+ER+'">I</text>',R?"Поле — кольцами":"Maydon — halqalar")},
  {svg:engr('<g transform="translate(800 470)">'+[0,1,2,3,4,5,6,7,8,9,10].map(function(i){return '<ellipse cx="'+(-250+i*50)+'" cy="0" rx="26" ry="130" fill="none" stroke="'+EI+'" stroke-width="7"/>'}).join("")+'<rect x="-290" y="-24" width="580" height="48" fill="url(#enh)" stroke="'+EI+'" stroke-width="3"/></g><g class="ap d1"><text x="430" y="490" class="et" font-size="90" fill="'+ER+'">N</text><text x="1110" y="490" class="et" font-size="90" fill="'+EI+'">S</text></g><g class="ap d2" style="animation:enlift 2.4s 2s ease both"><rect x="1250" y="560" width="120" height="60" fill="url(#enh)" stroke="'+EI+'" stroke-width="4"/></g>',R?"Ампер: электромагнит":"Amper: elektromagnit")},
  {svg:engr('<path d="M300 700H1300" stroke="'+EI+'" stroke-width="8"/><path d="M420 700V250H1000V320" fill="none" stroke="'+EI+'" stroke-width="14"/><path d="M380 700h80" stroke="'+EI+'" stroke-width="14"/><path d="M1000 320V420" stroke="'+EI+'" stroke-width="4"/><g style="animation:enlift 3s 1s ease both"><ellipse cx="1000" cy="460" rx="120" ry="40" fill="url(#enh)" stroke="'+EI+'" stroke-width="5"/><g transform="translate(1000 560)">'+[0,1,2,3].map(function(i){return '<rect x="'+(-140+i*70)+'" y="'+(i%2?10:-10)+'" width="60" height="140" fill="'+(i%2?"url(#enh2)":"url(#enh)")+'" stroke="'+EI+'" stroke-width="3" transform="rotate('+(i*6-9)+')"/>'}).join("")+'</g></g>',null)}
 ];
 S[1].sfx=function(){U.tone(330,.2,"triangle",.8,.05)};
 return F._player(host,S,fd,"engrave")};

/* =========================================================
   PLASTILIN (claymation): Faradey kashfiyoti (T54)
   ========================================================= */
var CL1="#f6d6a8",CL2="#e76f51",CL3="#2a9d8f",CL4="#264653",CL5="#e9c46a",CLB="#f4a261";
function clay(inner,title){return '<svg class="clS" '+VB+'><defs><filter id="clf" x="-10%" y="-10%" width="120%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="6"/><feOffset dy="8"/><feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '<filter id="clt"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter>'+
 '<radialGradient id="clg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
 '<style>.clS .ct{font-family:"Fredoka","Baloo 2","Comic Sans MS",sans-serif;font-weight:700}.clS .bl{filter:url(#clf)}.clS .ap{animation:cla .8s cubic-bezier(.3,1.6,.5,1) both}.clS .d1{animation-delay:.9s}.clS .d2{animation-delay:1.9s}.clS .d3{animation-delay:2.9s}.clS .fpv{transform-box:fill-box;transform-origin:center}'+
 '@keyframes cla{from{opacity:0;transform:scale(.6)}}@keyframes clin{0%,100%{transform:translateX(0)}50%{transform:translateX(260px)}}@keyframes clneedle{0%,100%{transform:rotate(-35deg)}50%{transform:rotate(35deg)}}@keyframes clneedle2{0%,100%{transform:rotate(35deg)}50%{transform:rotate(-35deg)}}@keyframes clspin{to{transform:rotate(360deg)}}@keyframes clglow{0%,100%{opacity:.3}50%{opacity:.9}}@keyframes clbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}</style></defs>'+
 '<rect width="1600" height="900" fill="#fbe8c8"/><rect y="640" width="1600" height="260" fill="#d9a066"/><path d="M0 640H1600" stroke="#b07a40" stroke-width="10"/>'+
 (title?'<g class="bl"><rect x="'+(800-(60+title.length*28)/2)+'" y="50" width="'+(60+title.length*28)+'" height="100" rx="50" fill="'+CL4+'"/><text x="800" y="118" text-anchor="middle" class="ct" font-size="52" fill="#fff">'+title+'</text></g>':'')+'<g filter="url(#clt)">'+inner+'</g></svg>'}
function cblob(x,y,w,h,c){return '<g class="bl"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(w,h)*.35+'" fill="'+c+'"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(w,h)*.35+'" fill="url(#clg)"/></g>'}
function ccoil(x,y){var t='<g class="bl">';for(var i=0;i<9;i++)t+='<ellipse cx="'+(x+i*34)+'" cy="'+y+'" rx="22" ry="120" fill="none" stroke="'+CLB+'" stroke-width="18"/>';return t+'</g>'}
function cmag(x,y,anim){return '<g style="'+(anim||"")+'">'+cblob(x,y-50,150,100,CL2)+cblob(x+150,y-50,150,100,CL3)+'<text x="'+(x+75)+'" y="'+(y+18)+'" text-anchor="middle" class="ct" font-size="54" fill="#fff">N</text><text x="'+(x+225)+'" y="'+(y+18)+'" text-anchor="middle" class="ct" font-size="54" fill="#fff">S</text></g>'}
function cgal(x,y,anim){return cblob(x-110,y-90,220,170,CL4)+'<path d="M'+(x-75)+' '+(y+20)+'A80 80 0 0 1 '+(x+75)+' '+(y+20)+'" fill="none" stroke="#fff" stroke-width="6"/><g style="transform-box:view-box;transform-origin:'+x+'px '+(y+40)+'px;'+(anim||"")+'"><path d="M'+x+' '+(y+40)+'V'+(y-40)+'" stroke="'+CL5+'" stroke-width="10" stroke-linecap="round"/></g><circle cx="'+x+'" cy="'+(y+40)+'" r="12" fill="'+CL5+'"/>'}
F.clay=function(host,fd){var R=PL.ru;
 var S=[
  {svg:clay(ccoil(820,470)+cmag(260,470)+'<path d="M820 590V610H1090" fill="none" stroke="'+CL4+'" stroke-width="10"/>'+cgal(1200,580)+'<g class="ap d2"><circle cx="560" cy="300" r="60" fill="#fff" class="bl"/><text x="560" y="322" text-anchor="middle" class="ct" font-size="70" fill="'+CL4+'">?</text></g>',R?"Лондон, 1831":"London, 1831")},
  {svg:clay(ccoil(820,470)+cmag(260,470,"animation:clin 2.4s ease-in-out infinite")+'<path d="M820 590V610H1090" fill="none" stroke="'+CL4+'" stroke-width="10"/>'+cgal(1200,580,"animation:clneedle 2.4s ease-in-out infinite")+'<g class="ap d2"><circle cx="1360" cy="300" r="70" fill="'+CL5+'" class="bl" style="animation:clglow 1.2s infinite"/><text x="1360" y="326" text-anchor="middle" class="ct" font-size="80" fill="'+CL4+'">!</text></g>',R?"Магнит движется — ток есть!":"Magnit harakatda — tok bor!")},
  {svg:clay(ccoil(820,470)+cmag(260,470,"animation:clin 1.2s ease-in-out infinite reverse")+'<path d="M820 590V610H1090" fill="none" stroke="'+CL4+'" stroke-width="10"/>'+cgal(1200,580,"animation:clneedle2 1.2s ease-in-out infinite")+'<g class="ap d1"><text x="300" y="300" class="ct" font-size="60" fill="'+CL2+'">⟵ ⟶</text></g>',R?"Быстрее — сильнее!":"Tezroq — kuchliroq!")},
  {svg:clay(cblob(240,260,190,340,CL2)+cblob(1170,260,190,340,CL3)+'<text x="335" y="460" text-anchor="middle" class="ct" font-size="70" fill="#fff">N</text><text x="1265" y="460" text-anchor="middle" class="ct" font-size="70" fill="#fff">S</text><g style="transform-box:view-box;transform-origin:800px 430px;animation:clspin 3s linear infinite"><circle cx="800" cy="430" r="230" fill="'+CLB+'" class="bl"/>'+[0,1,2,3,4,5].map(function(i){return '<path d="M800 430L'+(800+220*Math.cos(i*1.047))+' '+(430+220*Math.sin(i*1.047))+'" stroke="#c97b35" stroke-width="10"/>'}).join("")+'<circle cx="800" cy="430" r="30" fill="'+CL4+'"/></g><path d="M1030 430H1110V700M800 460V700H1110" fill="none" stroke="'+CL4+'" stroke-width="10"/><g class="ap d2"><circle cx="1110" cy="700" r="40" fill="'+CL5+'" class="bl" style="animation:clglow .8s infinite"/></g>',R?"Первый генератор":"Birinchi generator")},
  {svg:clay('<g class="bl"><path d="M140 640V420L260 300L380 420V640Z" fill="'+CL3+'"/><rect x="190" y="500" width="140" height="140" fill="'+CL4+'"/></g><g style="transform-box:view-box;transform-origin:560px 300px;animation:clspin 2s linear infinite">'+[0,1,2].map(function(i){return '<path d="M560 300L'+(560+150*Math.cos(i*2.094))+' '+(300+150*Math.sin(i*2.094))+'" stroke="#fff" stroke-width="22" stroke-linecap="round"/>'}).join("")+'</g><rect x="548" y="300" width="24" height="340" fill="#fff" class="bl"/>'+
    cblob(820,420,260,220,CL5)+'<path d="M860 520h180" stroke="'+CL4+'" stroke-width="14" stroke-linecap="round"/>'+[0,1,2,3,4,5,6].map(function(i){return '<circle cx="'+(1180+i%3*110)+'" cy="'+(300+Math.floor(i/3)*120)+'" r="34" fill="#fff59d" class="bl" style="animation:clglow 1.4s '+(i*.2)+'s infinite"/>'}).join("")+'<g style="animation:clbob 1.6s ease-in-out infinite">'+cblob(1240,540,130,90,CL4)+'</g>',null)}
 ];
 S[1].sfx=function(){U.tone(520,.12,"sine",.6,.05)};S[3].sfx=function(){U.tone(110,1.2,"sawtooth",0,.025)};
 return F._player(host,S,fd,"clay")};

})();
