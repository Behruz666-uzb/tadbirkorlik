/* =========================================================
   Jahon tarixi 10-sinf multfilmlari (XIX asr oxiri – XX asr).
   films7.js (F._m7), filmsT8.js (F._m8) va filmsT10.js (F._t10) yordamchilaridan foydalanadi.
     parij1871 — Fransiya-Prussiya urushi va Parij kommunasi (3-mavzu)
     urush1914 — Birinchi jahon urushi (9)
     urush1939 — Ikkinchi jahon urushi (14)
     sovuq     — Sovuq urush (16)
     sssr1991  — SSSRning so‘nggi o‘n yilliklari (22)
     hind1947  — Hindiston va Pokiston mustaqilligi (26)
     kosmos    — Fan va texnika asri (31)
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,M=F&&F._m7,N=F&&F._m8,Q=F&&F._t10;if(!M||!N||!Q)return;
var map=M.map,lbl=M.lbl,city=M.city,arrow=M.arrow,route=M.route,person=M.person,banner=M.banner,star8=M.star8;
var SK=N.SK,T=N.T,d=N.d,ground=N.ground,stars=N.stars,moon=N.moon,sun=N.sun,wall=N.wall,tower=N.tower,fire=N.fire,smoke=N.smoke,tree=N.tree,scroll=N.scroll;
var AA=Q.AA,crowd=Q.crowd,soldier=Q.soldier,cannon=Q.cannon,loco=Q.loco,rails=Q.rails,factory=Q.factory,paper=Q.paper,tank=Q.tank,car=Q.car,hall=Q.hall,podium=Q.podium,fw=Q.fw,skyline=Q.skyline,ROBES=Q.ROBES;
var C=M.C,INK=C.INK,GOLD=C.GOLD,PAPER=C.PAPER,RED="#b5302a",BLUE="#2f6fb0",GREY="#5a5a62",FR="#2f5fb8",DE="#4a4a52",GRN="#2f8a5a";
var add={Parij:[2.35,48.86],London:[-0.13,51.5],Berlin:[13.4,52.52],Vena:[16.37,48.21],Sarayevo:[18.41,43.86],Belgrad:[20.46,44.82],Moskva:[37.62,55.75],Peterburg:[30.3,59.93],Rim:[12.5,41.9],Varshava:[21.0,52.23],Verden:[5.38,49.16],Sedan:[4.94,49.7],Stalingrad:[44.5,48.7],Myunxen:[11.58,48.14],Praga:[14.42,50.08],Budapesht:[19.04,47.5],Dehli:[77.2,28.6],Karachi:[67.0,24.86],Bombey:[72.88,19.08],Kalkutta:[88.36,22.57],Lahor:[74.35,31.55],Dakka:[90.41,23.81],Toshkent:[69.24,41.3]};
Object.keys(add).forEach(function(k){if(!M.CITY[k])M.CITY[k]=add[k]});
var STY='<style>.m7 .orb{animation:j10orb 6s linear infinite;transform-box:view-box;transform-origin:800px 1300px}.m7 .lift{animation:j10lift 4s ease-in infinite}.m7 .blink{animation:j10bl 1s steps(2) infinite}.m7 .lower{animation:j10lw 4s ease-in-out forwards}@keyframes j10orb{from{transform:rotate(-28deg)}to{transform:rotate(28deg)}}@keyframes j10lift{0%,20%{transform:translateY(0)}100%{transform:translateY(-520px)}}@keyframes j10bl{to{opacity:.2}}@keyframes j10lw{to{transform:translateY(150px)}}</style>';
function A(b,t){return AA(STY+b,t)}
/* qo‘shimcha shakllar */
function pickel(x,y,s,col,flip,dl){return soldier(x,y,s,col||"#5a6a7a",flip,dl,"#2a2a2a")+'<g '+d(dl||0)+'><path d="M'+x+' '+(y-170*s)+'v-'+(14*s)+'" stroke="#c9c2b4" stroke-width="'+(4*s)+'"/></g>'}
function wire(y,x0,x1){var p="M"+x0+" "+y;for(var x=x0;x<x1;x+=30)p+="l15 -18l15 18";return '<path d="'+p+'" stroke="#3a3a3a" stroke-width="3" fill="none"/>'}
function trench(y){return '<path d="M0 '+y+'h1600v40H0z" fill="#3a2a1a"/><path d="M0 '+(y+40)+'q400 20 800 0t800 0v'+(900-y-40)+'H0z" fill="#5a4a30"/>'}
function ruins(y,col){return '<path d="M0 '+y+'v-160l60 40 40-120 70 90 60-60v160h40v-220l50 60 30-30 40 80v110h60l30-180 50 90 40-40v130h70v-90l60 50 40-140 60 100v80h60l50-200 40 90 50-30v140h60v-100l70 60 30-120 60 80v80h80l40-150 50 70v80h70V'+y+'z" fill="'+col+'"/>'}
function mushroom(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><path d="M-40 0q-10-180 20-260h40q30 80 20 260z" fill="#d8c0a0"/><ellipse cy="-300" rx="170" ry="90" fill="#e8d0a8"/><ellipse cy="-330" rx="120" ry="60" fill="#f3e0c0"/><ellipse cy="-200" rx="80" ry="24" fill="#c8a880"/></g>'}
function rocket(x,y,s,dl,cls){return '<g '+d(dl||0)+'><g class="'+(cls||'')+'"><g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0-300q40 60 40 180v120h-80v-120q0-120 40-180z" fill="#e8e8ee" stroke="#8a8a92" stroke-width="4"/><circle cy="-170" r="18" fill="#3a7ab0" stroke="#8a8a92" stroke-width="4"/><path d="M-40-60l-40 60h40zM40-60l40 60h-40z" fill="'+RED+'"/><g class="fl"><path d="M-26 0q26 120 52 0z" fill="#ffb84a"/><path d="M-12 0q12 70 24 0z" fill="#fff2a0"/></g></g></g></g>'}
function sputnik(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle r="40" fill="#d8d8e0" stroke="#8a8a92" stroke-width="4"/><path d="M-20 30l-80 90M-6 38l-30 120M10 38l30 120M24 30l80 90" stroke="#c8c8d0" stroke-width="4"/></g>'}
function astronaut(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-40" y="-150" width="80" height="100" rx="20" fill="#f3f3f6" stroke="#8a8a92" stroke-width="4"/><circle cy="-190" r="40" fill="#f3f3f6" stroke="#8a8a92" stroke-width="4"/><circle cy="-190" r="26" fill="#d8a040"/><path d="M-30-50l-10 50M30-50l10 50" stroke="#e8e8ee" stroke-width="26" stroke-linecap="round"/><rect x="40" y="-140" width="30" height="70" fill="#c8c8d0"/></g>'}
function eniac(x,y,dl){var r="";for(var i=0;i<6;i++){r+='<rect x="'+(x+i*180)+'" y="'+(y-360)+'" width="150" height="360" fill="#3a3a44" stroke="#1a1a22" stroke-width="4"/>';for(var j=0;j<12;j++)r+='<circle class="blink" style="animation-delay:'+((i*7+j*3)%10/10)+'s" cx="'+(x+i*180+30+(j%4)*30)+'" cy="'+(y-320+Math.floor(j/4)*50)+'" r="7" fill="'+(j%3?"#ffd24a":"#ff6a5a")+'"/>';r+='<path d="M'+(x+i*180+20)+' '+(y-160)+'h110M'+(x+i*180+20)+' '+(y-120)+'h110" stroke="#6a6a74" stroke-width="6"/>'}return '<g '+d(dl||0)+'>'+r+'</g>'}
function curtain(x,w,y0,y1,dl){var p="";for(var i=0;i<w;i+=40)p+='<path d="M'+(x+i)+' '+y0+'v'+(y1-y0)+'" stroke="#2a2a30" stroke-width="6"/>';return '<g '+d(dl||0)+'><rect x="'+x+'" y="'+y0+'" width="'+w+'" height="'+(y1-y0)+'" fill="#4a4a54"/>'+p+'<rect x="'+(x-20)+'" y="'+(y0-30)+'" width="'+(w+40)+'" height="30" fill="#2a2a30"/></g>'}
function bwall(y,dl,crack){var t="";for(var i=0;i<16;i++)t+='<rect x="'+(i*100)+'" y="'+(y-200)+'" width="96" height="200" fill="#c8c4bc" stroke="#9a968e" stroke-width="3"/>';return '<g '+d(dl||0)+'>'+t+'<rect y="'+(y-214)+'" width="1600" height="20" rx="10" fill="#d8d4cc"/>'+(crack?'<path class="crack" d="M700 '+(y-210)+'l40 60-50 50 60 90" stroke="#2a2a2a" stroke-width="8" fill="none"/><path class="crack" style="animation-delay:.6s" d="M960 '+(y-210)+'l-30 70 40 40-30 90" stroke="#2a2a2a" stroke-width="8" fill="none"/>':'')+'</g>'}
function wheat(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0v-120" stroke="#b8902a" stroke-width="4"/>'+[0,1,2,3,4].map(function(i){return '<ellipse cx="'+(i%2?6:-6)+'" cy="'+(-90-i*10)+'" rx="6" ry="12" fill="#e0b84a"/>'}).join("")+'</g>'}
function monitor(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-120" y="-180" width="240" height="160" rx="10" fill="#2a2a34" stroke="#8a8a92" stroke-width="6"/><rect x="-104" y="-164" width="208" height="128" fill="#1f6fa0"/><path d="M-80-130h120M-80-104h160M-80-78h90" stroke="#bfe6ff" stroke-width="8"/><path d="M-20-20v30h40v-30M-60 10h120" stroke="#8a8a92" stroke-width="10"/></g>'}
function phone(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-40" y="-200" width="80" height="200" rx="14" fill="#2a2a2a"/><rect x="-30" y="-180" width="60" height="50" fill="#9ad0a0"/><path d="M-10-200v-60" stroke="#2a2a2a" stroke-width="10"/>'+[0,1,2,3].map(function(i){return '<path d="M-26 '+(-110+i*24)+'h52" stroke="#8a8a8a" stroke-width="10" stroke-dasharray="12 8"/>'}).join("")+'</g>'}
function net(){var P=[[300,300],[600,220],[900,320],[1250,250],[450,520],[800,560],[1150,520]],l="",n="";[[0,1],[1,2],[2,3],[0,4],[4,5],[5,6],[6,3],[1,5],[2,6]].forEach(function(e,i){l+='<path class="ap" style="animation-delay:'+(i*.15)+'s" d="M'+P[e[0]][0]+' '+P[e[0]][1]+'L'+P[e[1]][0]+' '+P[e[1]][1]+'" stroke="#5ec9ff" stroke-width="4" opacity=".7"/>'});P.forEach(function(p,i){n+='<circle class="blink" style="animation-delay:'+(i*.13)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="16" fill="#bfe6ff"/>'});return l+n}
function flag(x,y,col,dl,cls){return '<g '+d(dl||0)+'><path d="M'+x+' '+y+'v-260" stroke="#c8c8c8" stroke-width="6"/><g class="'+(cls||'')+'"><g class="sw" style="transform-origin:'+x+'px '+(y-260)+'px"><path d="M'+x+' '+(y-260)+'h140v90H'+x+'z" fill="'+col+'"/></g></g></g>'}
function mirrorHall(){var r='<rect width="1600" height="900" fill="#6a4a24"/>';for(var i=0;i<7;i++){r+='<rect x="'+(60+i*220)+'" y="160" width="160" height="520" fill="#c8d8e0" stroke="'+GOLD+'" stroke-width="10" opacity=".85"/><path d="M'+(80+i*220)+' 200l120 400" stroke="#fff" stroke-width="6" opacity=".5"/>'}return r+'<rect y="680" width="1600" height="220" fill="#8a5a2a"/><path d="M0 160h1600" stroke="'+GOLD+'" stroke-width="20"/>'}

/* =============== 1. Fransiya-Prussiya urushi (3-mavzu) =============== */
F.parij1871=function(host,fd){
 var S=[
  {svg:map([-6,42,20,56],function(k){return lbl("FRANSIYA",[2,46.6],k,40,INK,.2)+lbl("PRUSSIYA",[16.5,51.2],k,40,INK,.3)+lbl("Janubiy german davlatlari",[10.2,48.6],k,24,INK,.4)+city("Parij",k,.5,"b",32,"#ffe6b0")+city("Berlin",k,.6,"t",32,"#ffe6b0")+city("Sedan",k,1.2,"r",28)+
   arrow([12.8,52.3],[5.4,49.8],k,DE,.8,.12,1.5)+arrow([5,49.6],[2.6,48.9],k,DE,1.6,.1,1.2)+lbl("1870-yil iyul",[8.5,54.6],k,32,"#ffe6b0",1.4)},"Fransiya-Prussiya urushi")},
  {svg:A(SK("#4a4a54","#b89a7a")+ground(700,"#8a7a5a","#6a5a3a")+smoke(300,320,1.4,.2)+smoke(1300,300,1.2,.5)+cannon(250,800,1,0,.3)+
   [0,1,2,3,4].map(function(i){return pickel(800+i*120,860,.85,"#3a4a6a",1,.4+i*.1)}).join("")+person(560,520,1.2,FR,"#1a1a1a",.8)+T(560,480,"Napoleon III",32,"#ffe6b0",1)+
   T(800,220,"Sedan · 1870-yil sentyabr",42,"#ffe6b0",1.2)+T(800,290,"Imperator asirga tushdi",34,"#ffe6b0",1.6),"Fransiya mag‘lub bo‘ldi")},
  {svg:A(mirrorHall()+podium(800,680,.2)+person(800,390,1.1,"#2a2a44","#1a1a1a",.4)+'<path class="ap" style="animation-delay:.6s" transform="translate(800 400)" d="M-26 0v-26l13 12 13-20 13 20 13-12V0z" fill="'+GOLD+'"/>'+
   [0,1,2,3].map(function(i){return pickel(200+i*120,860,.8,"#3a4a6a",0,.8+i*.1)}).join("")+[0,1,2,3].map(function(i){return pickel(1040+i*120,860,.8,"#3a4a6a",1,.9+i*.1)}).join("")+
   T(800,250,"1871-yil yanvar · Versal saroyi",40,"#ffe6b0",1.2)+T(800,320,"Germaniya imperiyasi e’lon qilindi",34,"#ffe6b0",1.6),"Oynaband zal")},
  {svg:A(SK("#6a5a5a","#c8a080")+skyline(560,"#8a7a6a")+'<rect y="560" width="1600" height="340" fill="#7a6a5a"/>'+
   '<g '+d(.3)+'><path d="M420 760l80-140h600l80 140z" fill="#5a3a24"/><circle cx="560" cy="700" r="50" fill="none" stroke="#3a2414" stroke-width="12"/><circle cx="1040" cy="700" r="50" fill="none" stroke="#3a2414" stroke-width="12"/><path d="M600 640l80-80 60 70 90-90 70 80" stroke="#3a2414" stroke-width="18" fill="none"/></g>'+
   banner(640,600,RED)+banner(980,600,RED,1)+crowd(540,1060,480,5,.8,.8)+T(800,250,"1871-yil 18-mart",40,"#ffe6b0",1.2)+T(800,320,"Parij kommunasi — 72 kun",36,"#ffe6b0",1.6),"Barrikadalar")},
  {svg:A(SK("#7a7a82","#d8c0a0")+factory(120,700,620,240,"#6a4a3a",.2)+rails(780)+'<g class="drive">'+loco(1300,780,.8,2,.4,"#3a4a5a")+'</g>'+
   T(1150,300,"Germaniya tez yuksaldi",40,"#3b2414",1)+T(1150,370,"1913: sanoatda dunyoda 2-o‘rin",34,"#3b2414",1.4)+T(800,836,"…va yangi urushga tayyorlandi",30,"#ffe6b0",1.8),"Yangi qudrat")}
 ];
 return F._player(host,S,fd,"parij1871")};

/* =============== 2. Birinchi jahon urushi (9-mavzu) =============== */
var EU=[-11,35,46,62];
F.urush1914=function(host,fd){
 var S=[
  {svg:map(EU,function(k){return lbl("ANTANTA",[-3,55.5],k,38,BLUE,.2)+lbl("UCHLAR ITTIFOQI",[15,50.6],k,30,DE,.4)+city("London",k,.3,"l",30,"#bfe0ff")+city("Parij",k,.4,"b",30,"#bfe0ff")+city("Peterburg",k,.5,"b",30,"#bfe0ff")+city("Berlin",k,.6,"t",30)+city("Vena",k,.7,"b",30)+city("Rim",k,.8,"b",28)+
   lbl("1882 · 1904–1907",[30,44],k,32,"#ffe6b0",1.2)},"Ikki blok")},
  {svg:A(SK("#9ab0c8","#f0e0c0")+skyline(600,"#b8a890")+'<rect y="600" width="1600" height="300" fill="#a89a80"/>'+'<g class="drive">'+car(600,760,.9,.2)+'</g>'+crowd(80,420,560,4,.8,.5)+crowd(1180,1520,560,4,.8,.6)+smoke(900,560,.6,1.4)+
   T(800,250,"1914-yil 28-iyun · Sarayevo",42,"#3b2414",1)+T(800,320,"Taxt vorisi Frans Ferdinand o‘ldirildi",34,"#3b2414",1.5),"Sarayevodagi o‘q")},
  {svg:map(EU,function(k){return city("Vena",k,.1,"l",28)+city("Belgrad",k,.1,"r",28)+city("Berlin",k,.1,"t",28)+city("Parij",k,.1,"b",28)+city("London",k,.1,"l",28)+
   arrow([16.4,48.2],[20.3,44.9],k,DE,.4,.15,1.2)+lbl("28-iyul",[19.5,47.2],k,26,"#ffe6b0",.6)+arrow([13.4,52.5],[30,59.7],k,DE,1,-.12,1.2)+lbl("1-avgust",[22,57.5],k,26,"#ffe6b0",1.2)+arrow([13.2,52.3],[2.6,48.9],k,DE,1.6,.12,1.2)+lbl("3-avgust",[8,52.2],k,26,"#ffe6b0",1.8)+arrow([-0.1,51.4],[12.8,52.4],k,BLUE,2.2,.15,1.2)+lbl("4-avgust",[5.5,54.4],k,26,"#bfe0ff",2.4)},"Urush e’lonlari zanjiri")},
  {svg:A(SK("#5a5a5a","#9a8a7a")+trench(620)+wire(600,0,1600)+[0,1,2,3].map(function(i){return pickel(200+i*120,660,.7,"#6a6a5a",0,.3+i*.1)}).join("")+[0,1,2,3].map(function(i){return soldier(1040+i*120,660,.7,"#4a5a7a",1,.4+i*.1,"#3a4a6a")}).join("")+
   fw(700,300,"#ffb84a",.6)+fw(1000,260,"#ffd24a",1.2)+smoke(500,260,1.3,.3)+smoke(1200,240,1.1,.8)+T(800,820,"Verden · 1916 — o‘n oylik qirg‘in",36,"#ffe6b0",1.4),"Okoplar urushi")},
  {svg:A(SK("#8a9aa8","#e0d0b8")+ground(700,"#6a7a5a","#4a5a3a")+tree(150,720,1.4)+tree(300,740,1.1)+tree(1350,720,1.3)+tree(1480,740,1)+rails(760)+loco(1000,760,.8,1,.2,"#3a4a3a")+
   paper(800,330,420,240,"SULH",.8,"1918-yil 11-noyabr")+T(800,836,"13,6 mln dan ortiq qurbon",34,"#ffe6b0",1.4),"Urush tugadi")}
 ];
 return F._player(host,S,fd,"urush1914")};

/* =============== 3. Ikkinchi jahon urushi (14-mavzu) =============== */
F.urush1939=function(host,fd){
 var S=[
  {svg:A(hall("#4a3a2e","#6a5a48")+'<g '+d(.2)+'><rect x="400" y="600" width="800" height="40" fill="#5a3a24"/><path d="M440 640v100M1160 640v100" stroke="#3a2414" stroke-width="14"/></g>'+
   [0,1,2,3].map(function(i){return person(480+i*210,440,.9,["#2a2a3a","#3a3a2a","#4a3a3a","#2a3a4a"][i],"#1a1a1a",.4+i*.1)}).join("")+paper(800,560,200,120,"Myunxen",.9)+
   T(800,250,"1938-yil 29-sentyabr",40,"#ffe6b0",1.2)+T(800,320,"Chexoslovakiya qurbon qilindi",34,"#ffe6b0",1.6),"Myunxen kelishuvi")},
  {svg:A(SK("#6a6a60","#c8b090")+ground(700,"#8a8a5a","#6a6a3a")+tank(300,820,.8,0,.2)+tank(700,840,.8,0,.5)+tank(1100,830,.8,0,.8)+smoke(1300,400,1.4,.4)+fire(1400,640,.8)+
   T(800,250,"1939-yil 1-sentyabr",42,"#3b2414",1)+T(800,320,"Germaniya Polshaga bostirib kirdi",36,"#3b2414",1.4),"Urush boshlandi")},
  {svg:A(SK("#b8c8d8","#eef2f6")+'<path d="M0 640q400-30 800 0t800-10v270H0z" fill="#f3f6fa"/><path d="M0 720q500-20 1000 0t600-10v190H0z" fill="#e2e8f0"/>'+
   tank(400,820,.8,0,.2,"#6a6a5a")+tank(800,840,.7,0,.4,"#6a6a5a")+[0,1,2,3].map(function(i){return soldier(1100+i*100,860,.75,"#e8e8e8",1,.6+i*.1,"#d8d8d8")}).join("")+
   T(800,250,"1941-yil 22-iyun — «Barbarossa»",38,"#2a3a4a",1)+T(800,320,"Dekabr: Moskva ostonasida birinchi mag‘lubiyat",32,"#2a3a4a",1.5),"Sharqiy front")},
  {svg:A(SK("#4a3a3a","#a87a5a")+ruins(720,"#3a2e2a")+'<rect y="720" width="1600" height="180" fill="#4a3a2a"/>'+smoke(400,300,1.5,.2)+smoke(1100,260,1.3,.6)+fire(700,720,.7)+
   [0,1,2,3,4].map(function(i){return soldier(300+i*250,846,.75,"#5a6a4a",i%2,.6+i*.1,"#4a5a3a")}).join("")+T(800,230,"Stalingrad · 1942–1943",42,"#ffe6b0",1)+T(800,300,"Urushdagi tub burilish",36,"#ffe6b0",1.5),"Stalingrad")},
  {svg:A(SK("#5a6a7a","#e8c8a0")+ruins(740,"#4a4a50")+'<rect y="740" width="1600" height="160" fill="#4a4a46"/>'+mushroom(1250,700,1.1,1.2)+
   T(560,250,"1945-yil 8-may — Germaniya taslim",34,"#ffe6b0",.6)+T(560,320,"6 va 9-avgust — Xirosima, Nagasaki",30,"#ffe6b0",1)+T(800,836,"2-sentyabr — urush tugadi · 65–70 mln qurbon",32,"#ffe6b0",1.8),"Urushning yakuni")}
 ];
 return F._player(host,S,fd,"urush1939")};

/* =============== 4. Sovuq urush (16-mavzu) =============== */
F.sovuq=function(host,fd){
 var IC=[[13.8,54.3],[11.6,53.2],[10.9,51.2],[12.2,50.3],[13.8,48.8],[16.9,48.1],[16.5,46.6],[13.7,45.7]];
 var S=[
  {svg:map([-11,36,42,62],function(k){return lbl("G‘ARB (AQSh ta’siri)",[1,50],k,32,BLUE,.2)+lbl("SHARQ (SSSR ta’siri)",[26,51],k,32,RED,.4)+route(IC,k,"#2a2a2a",.8,9,true)+lbl("«temir parda»",[9,47.2],k,28,"#ffe6b0",1.6)+city("Berlin",k,1,"t",28)+city("Moskva",k,.6,"t",28)+city("London",k,.5,"l",28)},"Yevropa bo‘lindi")},
  {svg:A(SK("#3a3a44","#7a7a84")+skyline(760,"#2a2a32")+curtain(640,320,160,760,.2)+T(320,320,"G‘arb",44,"#bfe0ff",.8)+T(1280,320,"Sharq",44,"#ffc0b0",.9)+T(800,836,"Bo‘linish 40 yildan ortiq davom etdi",32,"#ffe6b0",1.6),"Temir parda")},
  {svg:A(SK("#4a5a6a","#b0a890")+ground(700,"#6a6a5a","#4a4a3a")+'<path d="M800 200v620" stroke="#ffe6b0" stroke-width="4" stroke-dasharray="20 14"/>'+tank(380,820,.8,0,.2,"#4a5a7a")+tank(1220,820,.8,1,.4,"#6a3a3a")+
   T(400,280,"NATO · 1949",44,"#bfe0ff",.6)+T(1200,280,"Varshava Shartnomasi · 1955",36,"#ffc0b0",1)+T(800,836,"Qurollanish poygasi",32,"#ffe6b0",1.5),"Ikki blok")},
  {svg:A(SK("#6a7a8a","#c8ccd0")+skyline(560,"#7a7a84")+bwall(760,.2)+'<g '+d(.5)+'><rect x="1180" y="420" width="50" height="160" fill="#8a8a8a"/><rect x="1160" y="400" width="90" height="40" fill="#6a6a6a"/></g>'+'<rect y="760" width="1600" height="140" fill="#5a5a5a"/>'+crowd(120,520,600,3,.8,.7)+crowd(1300,1520,600,2,.8,.8)+
   T(800,240,"1961 · Berlin devori",42,"#2a2a2a",1)+T(800,310,"106 km · 302 qo‘riqchi minorasi",32,"#2a2a2a",1.4),"Devor")},
  {svg:A(SK("#2a4a6a","#e8b880")+'<rect y="560" width="1600" height="340" fill="#1f5a86"/><path class="flow" d="M0 640h1600M0 720h1600M0 800h1600" stroke="#9ad0e8" stroke-width="4" stroke-dasharray="30 30" opacity=".5"/>'+
   '<path d="M260 600q140-50 300-10 120 10 200 0l-30 40H280z" fill="#5a8a4a"/>'+T(620,690,"Kuba",34,"#ffe6b0",.5)+'<g transform="rotate(-20 440 560)">'+rocket(440,600,.4,.7)+'</g>'+
   '<g '+d(1)+'><path d="M1000 640h260l-30 40h-200z" fill="#4a4a52"/><path d="M1100 640v-60h60v60" fill="#5a5a62"/></g>'+T(1130,520,"AQSh kemalari",30,"#ffe6b0",1.2)+
   T(800,250,"1962-yil · Karib inqirozi",42,"#ffe6b0",1.4)+T(800,320,"Dunyo yadro urushi yoqasida",34,"#ffe6b0",1.8),"Karib inqirozi")}
 ];
 return F._player(host,S,fd,"sovuq")};

/* =============== 5. SSSRning so‘nggi yillari (22-mavzu) =============== */
F.sssr1991=function(host,fd){
 var S=[
  {svg:A(hall("#5a2a24","#7a4a3a")+podium(800,640,.2)+person(800,350,1,"#2a2a3a","#1a1a1a",.4)+[0,1,2,3,4,5,6,7].map(function(i){return person(140+i*190,640,.72,["#2a2a3a","#3a3a3a","#4a3a2a"][i%3],"#1a1a1a",.6+i*.05)}).join("")+
   T(800,250,"1956 · XX syezd",42,"#ffe6b0",1)+T(800,852,"Xrushchyov shaxsga sig‘inishni qoraladi",32,"#ffe6b0",1.4),"«Iliqlik»")},
  {svg:A(SK("#0a1028","#2a3a6a")+stars(70,600)+ground(780,"#3a3a3a","#2a2a2a")+'<path d="M1040 780v-360h40v360M1320 780v-360h40v360" stroke="#6a6a6a" stroke-width="8"/>'+rocket(1200,760,1.1,.2,"lift")+
   T(520,330,"1961-yil 12-aprel",42,"#ffe6b0",.8)+T(520,400,"Yuriy Gagarin — koinotga",34,"#ffe6b0",1.2)+T(520,450,"birinchi inson",34,"#ffe6b0",1.2),"Koinotga yo‘l")},
  {svg:A(SK("#7a7a7a","#c8c0b0")+'<g '+d(.2)+'><rect x="900" y="360" width="600" height="400" fill="#c8bca8"/><rect x="920" y="300" width="560" height="60" fill="#8a3a2a"/><rect x="980" y="460" width="420" height="200" fill="#e8e4dc" stroke="#8a7a6a" stroke-width="6"/><path d="M990 540h400M990 620h400" stroke="#8a7a6a" stroke-width="6"/></g>'+
   T(1190,340,"DO‘KON",32,"#ffe6b0",.4)+'<rect y="760" width="1600" height="140" fill="#6a6a62"/>'+[0,1,2,3,4,5,6].map(function(i){return person(800-i*110,620,.8,ROBES[i],["#1a1a1a","#8a3a2a","#3a3a3a"][i%3],.5+i*.08)}).join("")+
   T(800,230,"Brejnev davri — turg‘unlik",40,"#2a2a2a",1)+T(800,300,"Navbatlar, taqchillik, «qora bozor»",32,"#2a2a2a",1.4),"Turg‘unlik")},
  {svg:A(SK("#1a1a2a","#4a3a5a")+stars(40,400)+fw(400,260,"#ffd24a",.4)+fw(1200,240,"#5ec9ff",1)+fw(800,200,"#ff8a8a",1.6)+bwall(760,.1,true)+'<rect y="760" width="1600" height="140" fill="#3a3a3a"/>'+crowd(150,1450,600,9,.8,.6)+
   T(800,450,"1989-yil noyabr",40,"#ffe6b0",1.2)+T(800,520,"Berlin devori quladi",44,"#ffe6b0",1.6),"Qayta qurish")},
  {svg:A(SK("#1a1a30","#3a3a5a")+stars(50,500)+'<g '+d(.1)+'><rect x="700" y="400" width="200" height="400" fill="#8a2a24"/><path d="M680 400h240l-120-160z" fill="#2a5a3a"/><rect x="760" y="480" width="80" height="80" fill="#f3ead8"/></g>'+flag(800,240,RED,.3,"lower")+'<rect y="800" width="1600" height="100" fill="#2a2a2a"/>'+
   T(800,836,"1991-yil 8-dekabr · Minsk — SSSR tugatildi, MDH tuzildi",30,"#ffe6b0",1.4),"Imperiyaning oxiri")}
 ];
 return F._player(host,S,fd,"sssr1991")};

/* =============== 6. Hindiston va Pokiston (26-mavzu) =============== */
F.hind1947=function(host,fd){
 var S=[
  {svg:A(SK("#f0c080","#fff0d0")+sun(1300,260,90)+ground(700,"#d8b070","#c09050")+'<g '+d(.2)+'>'+person(400,420,1.4,"#f6f1e4","#f6f1e4",0)+'<path d="M460 450v240" stroke="#6a4a2a" stroke-width="8"/></g>'+
   crowd(620,1500,520,8,.85,.6,["#ffffff","#f3ead8","#1a1a1a"])+T(420,380,"Mahatma Gandi",32,"#3b2414",.6)+T(900,250,"Zo‘ravonliksiz qarshilik",40,"#3b2414",1.2),"Ozodlik yo‘li")},
  {svg:map([58,5,98,37],function(k){return lbl("HINDISTON",[78,20],k,44,INK,.3)+lbl("POKISTON",[68.5,29],k,34,GRN,.6)+lbl("Sharqiy Bengaliya",[91,24.8],k,24,GRN,.9)+city("Dehli",k,.5,"t",30,"#ffe6b0")+city("Karachi",k,.7,"b",28)+city("Lahor",k,.8,"l",26)+city("Bombey",k,.9,"l",26)+city("Kalkutta",k,1,"b",26)+city("Dakka",k,1.1,"r",24)+
   lbl("1947-yil 15-avgust",[88,12],k,34,"#ffe6b0",1.4)},"Ikki davlat")},
  {svg:A(SK("#c89a6a","#f0d8b0")+ground(700,"#b89060","#9a7a4a")+rails(780)+'<g class="drive">'+loco(1200,780,.85,3,.2,"#6a3a2a")+crowd(400,1100,560,7,.5,.6)+'</g>'+
   T(800,250,"Millionlab qochoqlar",42,"#3b2414",1)+T(800,320,"Yangi chegaralar orqali ko‘chish",32,"#3b2414",1.4),"Bo‘linish fojiasi")},
  {svg:A(hall("#3a4a5a","#5a6a7a")+'<g '+d(.2)+'><rect x="440" y="600" width="720" height="40" fill="#5a3a24"/><path d="M480 640v100M1120 640v100" stroke="#3a2414" stroke-width="14"/></g>'+person(560,440,1,"#f3ead8","#ffffff",.4)+person(1040,440,1,"#2a3a2a","#1a1a1a",.5)+paper(800,560,240,130,"Deklaratsiya",.8)+
   T(800,250,"1966-yil yanvar · Toshkent",42,"#ffe6b0",1.1)+T(800,320,"Hindiston va Pokiston tinchlik deklaratsiyasi",30,"#ffe6b0",1.5),"Toshkent deklaratsiyasi")},
  {svg:A(SK("#8ac0e0","#f0f0d0")+sun(300,240,80)+ground(620,"#8ab04a","#6a9a3a")+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(function(i){return wheat(100+i*95,780+(i%2)*20,1)}).join("")+person(800,470,1.1,"#c8553d","#ffffff",.6)+
   T(1100,300,"«Yashil inqilob»",44,"#2a3a1a",1)+T(1100,370,"G‘alla va sholi hosili keskin oshdi",30,"#2a3a1a",1.4),"Indira Gandi davri")}
 ];
 return F._player(host,S,fd,"hind1947")};

/* =============== 7. Fan va texnika asri (31-mavzu) =============== */
F.kosmos=function(host,fd){
 var S=[
  {svg:A('<rect width="1600" height="900" fill="#d8d4c8"/><rect y="740" width="1600" height="160" fill="#8a7a6a"/>'+eniac(270,740,.2)+person(180,560,1,"#2a3a4a","#1a1a1a",.8)+person(1440,560,1,"#6a3a4a","#3a2a1a",.9)+
   T(800,250,"1946 · ENIAC",44,"#2a2a2a",1)+T(800,836,"Dunyodagi birinchi kompyuter butun xonani egallardi",30,"#ffe6b0",1.4),"Kompyuter asri")},
  {svg:A(SK("#020614","#0a1a3a")+stars(90,700)+'<circle cx="800" cy="1500" r="900" fill="#2a6aa0"/><path d="M200 1000q300-200 600-120 300-100 600 100" fill="#3a8a4a" opacity=".7"/>'+'<g class="orb">'+sputnik(800,440,1)+'</g>'+
   T(800,230,"1957-yil 4-oktyabr",42,"#ffe6b0",.6)+T(800,300,"Yerning birinchi sun’iy yo‘ldoshi",34,"#ffe6b0",1),"Kosmik poyga")},
  {svg:A(SK("#0a1028","#4a3a6a")+stars(60,600)+ground(800,"#3a3a3a","#2a2a2a")+rocket(1180,780,1.2,.2,"lift")+smoke(1030,760,1,.6)+smoke(1330,770,1,.8)+
   T(520,330,"1961-yil 12-aprel · «Vostok»",40,"#ffe6b0",.6)+T(520,400,"Yuriy Gagarin koinotga uchdi",36,"#ffe6b0",1),"Birinchi parvoz")},
  {svg:A('<rect width="1600" height="900" fill="#05060c"/>'+stars(80,500)+'<circle cx="1300" cy="220" r="70" fill="#2a6aa0"/><path d="M1260 200q30-20 60 0t20 40" fill="#3a8a4a"/>'+'<path d="M0 620q400-60 800-20t800 0V900H0z" fill="#9a9aa2"/><ellipse cx="400" cy="720" rx="90" ry="20" fill="#7a7a82"/><ellipse cx="1100" cy="780" rx="120" ry="24" fill="#7a7a82"/>'+
   astronaut(700,720,1.2,.4)+flag(900,720,"#f3f3f3",.8)+T(800,250,"1969-yil 21-iyul · «Apollon-11»",38,"#ffe6b0",1)+T(800,320,"Nil Armstrong Oyga qadam qo‘ydi",34,"#ffe6b0",1.4),"Oyda inson")},
  {svg:A(SK("#0a1a2a","#1a3a5a")+net()+monitor(350,820,1,.6)+phone(800,820,1,.9)+monitor(1250,820,1,1.2)+
   T(800,210,"Mikrosxema · lazer · ARPANET · uyali telefon",30,"#bfe6ff",1.4),"Axborot asri")}
 ];
 return F._player(host,S,fd,"kosmos")};

})();
