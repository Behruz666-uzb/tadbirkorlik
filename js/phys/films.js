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
function sepia(inner,year,place){return '<svg '+VB+'><defs><radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3b2410" stop-opacity=".75"/></radialGradient>'+
 '<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .12 0 0 0 .18 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>'+
 '<style>.sw{animation:sw 2.2s ease-in-out infinite alternate;transform-box:view-box}.sw2{animation:sw 1.4s ease-in-out infinite alternate;transform-box:view-box}.sw3{animation:sw 4s ease-in-out infinite alternate;transform-box:view-box}.swa{animation:swa 1.6s ease-in-out infinite alternate;transform-box:view-box}.swb{animation:swb 1.6s ease-in-out infinite alternate;transform-box:view-box}.kb{animation:kb 14s ease-in-out both}.beat{animation:bt 1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.spinS{animation:sp 6s linear infinite;transform-box:fill-box;transform-origin:center}.tl{font-family:"Special Elite",Georgia,serif}'+
 '@keyframes sw{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}@keyframes swa{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}@keyframes swb{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}@keyframes kb{from{transform:scale(1.12) translate(-30px,-10px)}to{transform:scale(1) translate(0,0)}}@keyframes bt{0%,100%{transform:scale(1)}15%{transform:scale(1.3)}}</style></defs>'+
 '<rect width="1600" height="900" fill="#ead7b0"/><g class="kb">'+inner+'</g><rect width="1600" height="900" fill="#ead7b0" filter="url(#rough)"/><rect width="1600" height="900" fill="url(#vg)"/>'+
 (year?'<g><rect x="70" y="60" width="'+(year.length*34+170)+'" height="92" fill="#3b2410" opacity=".85" transform="rotate(-2 70 60)"/><text x="100" y="124" class="tl" font-size="56" fill="#f5e6c8" transform="rotate(-2 70 60)">'+year+'</text></g>':'')+
 (place?'<text x="1530" y="840" text-anchor="end" class="tl" font-size="40" fill="#3b2410">'+place+'</text>':'')+'</svg>'}
var INK="#3b2410",PAPER="#f5e6c8";
function chandelier(x,y,len,cls){return '<g class="'+cls+'" style="transform-origin:'+x+'px '+y+'px"><path d="M'+x+' '+y+'V'+(y+len)+'" stroke="'+INK+'" stroke-width="5"/><g transform="translate('+x+' '+(y+len)+')"><path d="M-90 0h180l-30 40h-120z" fill="#8a5a2b" stroke="'+INK+'" stroke-width="4"/>'+[-70,-25,25,70].map(function(d){return '<rect x="'+(d-6)+'" y="-34" width="12" height="34" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="3"/><path d="M'+d+' -36q-8-14 0-26q8 12 0 26" fill="#f59e0b"/>'}).join("")+'</g></g>'}
function man(x,y,s,hat){return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="'+INK+'"><path d="M-40 0l10-150h60l10 150z"/><circle cx="0" cy="-180" r="34"/>'+(hat?'<path d="M-50 -200h100l-20-30h-60z"/>':'')+'</g>'}
F.pendulum=function(host,fd){var R=PL.ru;
 var S=[
  {svg:sepia('<path d="M200 900V300q600-260 1200 0V900" fill="#d9c08f" stroke="'+INK+'" stroke-width="6"/>'+[360,560,1040,1240].map(function(x){return '<rect x="'+(x-30)+'" y="380" width="60" height="520" fill="#cdb07a" stroke="'+INK+'" stroke-width="5"/>'}).join("")+'<path d="M690 330a110 150 0 01220 0v260H690z" fill="#bfa06a" stroke="'+INK+'" stroke-width="5"/>'+chandelier(800,120,330,"sw")+man(560,860,1.4,false)+
    '<g transform="translate(470 590)" class="beat"><path d="M0 18L-26-8a16 16 0 0126-20 16 16 0 0126 20z" fill="#b91c1c"/></g>',"1583",R?"Пиза":"Piza")},
  {svg:sepia('<line x1="0" y1="140" x2="1600" y2="140" stroke="'+INK+'" stroke-width="6"/>'+chandelier(500,140,420,"swa")+chandelier(1100,140,420,"swb")+
    '<text x="500" y="760" text-anchor="middle" class="tl" font-size="46" fill="'+INK+'">A '+(R?"малая":"kichik")+'</text><text x="1100" y="760" text-anchor="middle" class="tl" font-size="46" fill="'+INK+'">A '+(R?"большая":"katta")+'</text><text x="800" y="850" text-anchor="middle" class="tl" font-size="60" fill="#7c2d12">T₁ = T₂</text>',"",R?"Галилео Галилей":"Galileo Galiley")},
  {svg:sepia('<rect x="560" y="80" width="480" height="780" rx="30" fill="#8a5a2b" stroke="'+INK+'" stroke-width="7"/><circle cx="800" cy="290" r="160" fill="'+PAPER+'" stroke="'+INK+'" stroke-width="7"/>'+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(k){var a=k*Math.PI/6;return '<line x1="'+(800+130*Math.sin(a))+'" y1="'+(290-130*Math.cos(a))+'" x2="'+(800+148*Math.sin(a))+'" y2="'+(290-148*Math.cos(a))+'" stroke="'+INK+'" stroke-width="6"/>'}).join("")+
    '<g class="spinS"><line x1="800" y1="290" x2="800" y2="170" stroke="'+INK+'" stroke-width="7"/></g><line x1="800" y1="290" x2="880" y2="290" stroke="'+INK+'" stroke-width="9"/><rect x="620" y="470" width="360" height="360" fill="#6b4423" stroke="'+INK+'" stroke-width="5"/>'+
    '<g class="sw2" style="transform-origin:800px 470px"><line x1="800" y1="470" x2="800" y2="760" stroke="#d4a017" stroke-width="6"/><circle cx="800" cy="770" r="42" fill="#d4a017" stroke="'+INK+'" stroke-width="5"/></g>'+
    '<g transform="translate(300 300)" class="spinS"><circle r="90" fill="none" stroke="'+INK+'" stroke-width="16" stroke-dasharray="22 14"/><circle r="30" fill="'+INK+'"/></g><g transform="translate(1290 560)" class="spinS"><circle r="70" fill="none" stroke="'+INK+'" stroke-width="14" stroke-dasharray="18 12"/><circle r="22" fill="'+INK+'"/></g>',"1656",R?"Христиан Гюйгенс":"Xristian Gyuygens")},
  {svg:sepia('<rect y="740" width="1600" height="160" fill="#c9b182"/><path d="M200 140H1400" stroke="'+INK+'" stroke-width="16"/><path d="M220 140L180 740M1380 140L1420 740" stroke="'+INK+'" stroke-width="12"/>'+
    '<g class="sw3" style="transform-origin:520px 140px"><path d="M480 140V600M560 140V600" stroke="'+INK+'" stroke-width="5"/><rect x="460" y="596" width="120" height="22" fill="#8a5a2b"/>'+man(520,600,.55,false)+'</g>'+
    '<g class="sw2" style="transform-origin:1080px 140px"><path d="M1040 140V400M1120 140V400" stroke="'+INK+'" stroke-width="5"/><rect x="1020" y="396" width="120" height="22" fill="#8a5a2b"/>'+man(1080,400,.55,false)+'</g>'+
    '<text x="520" y="820" text-anchor="middle" class="tl" font-size="50" fill="'+INK+'">l '+(R?"длинная":"uzun")+' → T '+(R?"больше":"katta")+'</text><text x="1080" y="820" text-anchor="middle" class="tl" font-size="50" fill="'+INK+'">l '+(R?"короткая":"qisqa")+' → T '+(R?"меньше":"kichik")+'</text>',"",R?"Сегодня":"Bugun")},
  {svg:'<svg '+VB+'><defs><style>.sw4{animation:sw4 3.4s ease-in-out infinite alternate}.sw5{animation:sw4 1.4s ease-in-out infinite alternate}@keyframes sw4{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}</style></defs><rect width="1600" height="900" fill="#0b1026"/>'+
    [[120,80],[300,200],[520,60],[700,160],[980,90],[1200,210],[1450,70],[1500,300],[90,380]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#fff"/>'}).join("")+'<circle cx="1360" cy="190" r="110" fill="#60a5fa"/><path d="M1290 160q40-40 90 0t70 30" fill="#4ade80" opacity=".8"/>'+
    '<path d="M0 760q400-90 800-20t800-30V900H0z" fill="#9ca3af"/><circle cx="300" cy="800" r="40" fill="#6b7280"/><circle cx="1100" cy="820" r="26" fill="#6b7280"/>'+
    '<path d="M380 160H620" stroke="#e5e7eb" stroke-width="10"/><g class="sw4" style="transform-origin:500px 160px"><line x1="500" y1="160" x2="500" y2="560" stroke="#e5e7eb" stroke-width="4"/><circle cx="500" cy="580" r="26" fill="#fbbf24"/></g><text x="500" y="690" text-anchor="middle" font-family="Exo 2" font-weight="800" font-size="46" fill="#fbbf24">'+(R?"Луна":"Oy")+': g = 1,62</text>'+
    '<path d="M980 300H1220" stroke="#e5e7eb" stroke-width="10"/><g class="sw5" style="transform-origin:1100px 300px"><line x1="1100" y1="300" x2="1100" y2="700" stroke="#e5e7eb" stroke-width="4"/><circle cx="1100" cy="720" r="26" fill="#22d3ee"/></g><text x="1100" y="840" text-anchor="middle" font-family="Exo 2" font-weight="800" font-size="46" fill="#22d3ee">'+(R?"Земля":"Yer")+': g = 9,8</text></svg>'}
 ];
 S[0].sfx=function(){U.tone(392,.6,"sine",0,.05);U.tone(523,.8,"sine",.5,.05)};S[2].sfx=function(){[0,.5,1,1.5].forEach(function(w,k){U.tone(k%2?900:700,.05,"square",w,.06)})};
 return player(host,S,fd,"sepia")};

/* =========================================================
   NOIR DETEKTIV: batareya sirlari
   ========================================================= */
function noir(inner){return '<svg '+VB+'><defs><radialGradient id="spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fef3c7" stop-opacity=".95"/><stop offset="1" stop-color="#fef3c7" stop-opacity="0"/></radialGradient>'+
 '<style>.rain{animation:rn .5s linear infinite}.fl{animation:fl 2.4s ease-in-out infinite}.zz{animation:fl .2s steps(2) infinite}.walk{animation:wk 1s ease-in-out infinite alternate}.mv{animation:mv 2.2s linear infinite}.mvs{animation:mv 6s linear infinite}.nt{font-family:"Special Elite",Georgia,serif}@keyframes rn{to{transform:translate(-30px,90px)}}@keyframes fl{0%,100%{opacity:.35}50%{opacity:.6}}@keyframes wk{to{transform:translateY(-6px)}}@keyframes mv{to{stroke-dashoffset:-120}}</style>'+
 '<pattern id="rp" width="90" height="90" patternUnits="userSpaceOnUse"><line x1="60" y1="0" x2="40" y2="50" stroke="#94a3b8" stroke-width="2" opacity=".35"/></pattern></defs><rect width="1600" height="900" fill="#0a0a0f"/>'+inner+'<rect x="-100" y="-100" width="1800" height="1100" fill="url(#rp)" class="rain"/></svg>'}
function det(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')" class="walk"><path d="M-70 0l20-260h100l20 260z" fill="#1f2937" stroke="#4b5563" stroke-width="4"/><circle cx="0" cy="-300" r="44" fill="#d6b89a"/><path d="M-90 -320h180l-30-14v-40h-120v40z" fill="#111827" stroke="#4b5563" stroke-width="4"/><rect x="-14" y="-300" width="30" height="8" fill="#111"/><path d="M40 -200l90 -10" stroke="#1f2937" stroke-width="26" stroke-linecap="round"/></g>'}
F.battery=function(host,fd){var R=PL.ru;
 var S=[
  {svg:noir('<rect x="0" y="0" width="1600" height="900" fill="#111827"/><rect x="980" y="120" width="420" height="300" fill="#1f2937" stroke="#374151" stroke-width="6"/><path d="M1190 120v300M980 270h420" stroke="#374151" stroke-width="6"/><rect y="760" width="1600" height="140" fill="#0f172a"/>'+det(560,780,1.3)+
    '<rect x="680" y="500" width="90" height="40" rx="8" fill="#6b7280"/><path d="M770 470L1300 330V710L770 560Z" fill="url(#spot)" class="fl" opacity=".45"/><text x="1180" y="560" text-anchor="middle" class="nt" font-size="110" fill="#fbbf24" opacity=".85">?</text>')},
  {svg:noir('<rect x="380" y="200" width="840" height="420" rx="40" fill="#1f2937" stroke="#9ca3af" stroke-width="8"/><rect x="1220" y="340" width="60" height="140" rx="10" fill="#9ca3af"/><text x="430" y="270" class="nt" font-size="44" fill="#9ca3af">'+(R?"СТАРАЯ БАТАРЕЙКА":"ESKI BATAREYA")+'</text>'+
    '<path d="M450 470H1150" stroke="#22d3ee" stroke-width="12" stroke-dasharray="6 54" class="mvs" stroke-linecap="round"/><g transform="translate(800 430)"><rect x="-130" y="-120" width="260" height="240" rx="30" fill="#7f1d1d" stroke="#fca5a5" stroke-width="6"/><circle cx="-50" cy="-30" r="20" fill="#fff"/><circle cx="50" cy="-30" r="20" fill="#fff"/><circle cx="-46" cy="-26" r="8"/><circle cx="54" cy="-26" r="8"/><path d="M-60 50q60-40 120 0" stroke="#fff" stroke-width="10" fill="none"/><text x="0" y="170" text-anchor="middle" class="nt" font-size="60" fill="#fca5a5">r</text></g>'+
    '<circle cx="1360" cy="700" r="120" fill="#fef3c7" opacity=".12"/><circle cx="1360" cy="680" r="46" fill="#fef3c7" opacity=".35" stroke="#a8a29e" stroke-width="5"/><rect x="1338" y="724" width="44" height="34" fill="#78716c"/>')},
  {svg:noir('<rect x="200" y="120" width="1200" height="620" fill="#1c1917" stroke="#78716c" stroke-width="10"/><text x="800" y="380" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="700" font-size="150" fill="#fef3c7">I = ℰ / (R + r)</text><text x="800" y="560" text-anchor="middle" class="nt" font-size="56" fill="#fbbf24">ℰ = IR + Ir</text>'+
    '<path d="M360 650q90 -40 180 0" stroke="#ef4444" stroke-width="8" fill="none"/><text x="450" y="720" text-anchor="middle" class="nt" font-size="38" fill="#ef4444">r ↑ → I ↓</text>')},
  {svg:noir('<rect x="0" y="0" width="1600" height="900" fill="#111827"/><rect y="760" width="1600" height="140" fill="#0f172a"/>'+det(400,780,1.3)+'<rect x="520" y="500" width="90" height="40" rx="8" fill="#6b7280"/><path d="M610 470L1600 140V900L610 560Z" fill="url(#spot)" opacity=".95"/>'+
    '<rect x="160" y="560" width="160" height="70" rx="14" fill="#16a34a" stroke="#86efac" stroke-width="5"/><text x="240" y="610" text-anchor="middle" class="nt" font-size="40" fill="#fff">'+(R?"НОВАЯ":"YANGI")+'</text><text x="900" y="430" class="nt" font-size="70" fill="#1c1917">'+(R?"r мало":"r kichik")+' → I ↑</text>')},
  {svg:noir('<rect x="500" y="300" width="600" height="300" rx="36" fill="#1f2937" stroke="#9ca3af" stroke-width="8"/><text x="620" y="380" class="nt" font-size="60" fill="#ef4444">+</text><text x="960" y="380" class="nt" font-size="60" fill="#60a5fa">−</text>'+
    '<path d="M640 300C640 120 960 120 960 300" stroke="#e5e7eb" stroke-width="14" fill="none"/><path d="M640 300C640 120 960 120 960 300" stroke="#ef4444" stroke-width="10" fill="none" stroke-dasharray="20 20" class="mv"/>'+
    '<g class="zz"><path d="M800 120l-40 60h40l-40 70" stroke="#fde047" stroke-width="10" fill="none"/><path d="M700 140l-50-30M900 140l50-30M800 90V40" stroke="#fde047" stroke-width="8"/></g><text x="800" y="760" text-anchor="middle" class="nt" font-size="70" fill="#ef4444">I = ℰ / r — '+(R?"ОПАСНО!":"XAVFLI!")+'</text>')}
 ];
 S[0].sfx=function(){U.tone(110,1.2,"sine",0,.08)};S[4].sfx=function(){U.no()};
 return player(host,S,fd,"noir")};
})();
