/* =========================================================
   9-sinf fizika multfilmlari. Har biri o‘z uslubida:
     brown  — komiks (halftone nuqtalar, qalin kontur, «POW!» portlashlari) — Broun harakati (T1)
   ========================================================= */
(function(){
"use strict";
var U=PU,F=PH.FILMS,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';

/* =========================================================
   KOMIKS: Broun harakati (T1)
   ========================================================= */
var KI="#111";
function comic(inner,title,bgc){return '<svg class="cmS" '+VB+'><defs><pattern id="cmdot" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="3.2" fill="#000" fill-opacity=".13"/></pattern>'+
 '<style>.cmS .ct{font-family:"Bangers","Comic Sans MS","Exo 2",sans-serif;font-weight:900;letter-spacing:.03em}.cmS .k{stroke:'+KI+';stroke-width:8;stroke-linejoin:round;stroke-linecap:round}.cmS .zp{animation:cmzp .55s cubic-bezier(.2,1.8,.4,1) both;transform-box:fill-box;transform-origin:center}.cmS .d1{animation-delay:.7s}.cmS .d2{animation-delay:1.5s}.cmS .d3{animation-delay:2.4s}.cmS .jit{animation:cmjit .25s steps(2) infinite}'+
 '@keyframes cmzp{from{transform:scale(0) rotate(-12deg)}}@keyframes cmjit{50%{transform:translate(5px,-4px)}}@keyframes cmwalk{0%{transform:translate(0,0)}20%{transform:translate(60px,-30px)}40%{transform:translate(20px,40px)}60%{transform:translate(-50px,10px)}80%{transform:translate(-20px,-45px)}100%{transform:translate(0,0)}}@keyframes cmfly{from{transform:translate(var(--fx),var(--fy))}to{transform:translate(0,0)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+(bgc||"#ffe066")+'"/><rect width="1600" height="900" fill="url(#cmdot)"/>'+inner+
 (title?'<g class="zp"><path d="M40 40H'+(80+title.length*27)+'L'+(60+title.length*27)+' 120H40Z" fill="#fff" class="k"/><text x="66" y="102" class="ct" font-size="54" fill="'+KI+'">'+title+'</text></g>':'')+
 '<rect x="10" y="10" width="1580" height="880" fill="none" stroke="'+KI+'" stroke-width="20"/></svg>'}
function burst(x,y,r,txt,col,cls){var p=[];for(var i=0;i<24;i++){var a=i/24*Math.PI*2,q=i%2?r*.62:r;p.push((x+Math.cos(a)*q).toFixed(0)+","+(y+Math.sin(a)*q).toFixed(0))}
 return '<g class="zp '+(cls||"")+'"><polygon points="'+p.join(" ")+'" fill="'+(col||"#ff4d4d")+'" class="k"/><text x="'+x+'" y="'+(y+r*.18)+'" text-anchor="middle" class="ct" font-size="'+(r*.42)+'" fill="#fff" stroke="'+KI+'" stroke-width="5" paint-order="stroke">'+txt+'</text></g>'}
function bubble(x,y,w,h,txt,tx,ty,cls,fs){fs=Math.min(fs||46,(w-50)/(txt.length*.56));return '<g class="zp '+(cls||"")+'"><path d="M'+(x+30)+' '+y+'H'+(x+w-30)+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+30)+'V'+(y+h-30)+'Q'+(x+w)+' '+(y+h)+' '+(x+w-30)+' '+(y+h)+'H'+(x+w*.45)+'L'+tx+' '+ty+'L'+(x+w*.3)+' '+(y+h)+'H'+(x+30)+'Q'+x+' '+(y+h)+' '+x+' '+(y+h-30)+'V'+(y+30)+'Q'+x+' '+y+' '+(x+30)+' '+y+'Z" fill="#fff" class="k"/><text x="'+(x+w/2)+'" y="'+(y+h/2+ (fs||46)*.35)+'" text-anchor="middle" class="ct" font-size="'+(fs||46)+'" fill="'+KI+'">'+txt+'</text></g>'}
function scope(x,y){return '<g class="k"><rect x="'+(x-40)+'" y="'+(y+210)+'" width="200" height="40" rx="8" fill="#6d6875"/><path d="M'+(x+60)+' '+(y+210)+'V'+(y+120)+'" stroke-width="30" stroke="#6d6875"/><rect x="'+(x-10)+'" y="'+(y+130)+'" width="160" height="22" fill="#b5838d"/><rect x="'+(x+40)+'" y="'+(y-40)+'" width="44" height="170" rx="10" fill="#e5989b" transform="rotate(-18 '+(x+62)+' '+(y+45)+')"/></g>'}
function man(x,y,hair){return '<g class="k"><path d="M'+(x-90)+' '+(y+260)+'Q'+(x-80)+' '+(y+90)+' '+x+' '+(y+90)+'Q'+(x+80)+' '+(y+90)+' '+(x+90)+' '+(y+260)+'Z" fill="#355070"/><circle cx="'+x+'" cy="'+y+'" r="70" fill="#ffd6a5"/><path d="M'+(x-72)+' '+(y-10)+'Q'+(x-60)+' '+(y-90)+' '+x+' '+(y-80)+'Q'+(x+70)+' '+(y-90)+' '+(x+72)+' '+(y-10)+'Q'+(x+40)+' '+(y-50)+' '+(x-72)+' '+(y-10)+'Z" fill="'+(hair||"#6b4226")+'"/><circle cx="'+(x+22)+'" cy="'+(y+5)+'" r="9" fill="'+KI+'" stroke="none"/><path d="M'+(x+10)+' '+(y+38)+'q20 12 36 0" fill="none"/></g>'}
function mols(cx,cy,R,n,cls){var s="";for(var i=0;i<n;i++){var a=i/n*Math.PI*2,fx=Math.cos(a)*R,fy=Math.sin(a)*R;s+='<g style="--fx:'+fx.toFixed(0)+'px;--fy:'+fy.toFixed(0)+'px;animation:cmfly .9s '+(i*.13).toFixed(2)+'s ease-in infinite alternate"><circle cx="'+(cx+Math.cos(a)*130).toFixed(0)+'" cy="'+(cy+Math.sin(a)*130).toFixed(0)+'" r="26" fill="#4cc9f0" class="k"/></g>'}return s}
F.brown=function(host,fd){var R=PL.ru;
 var S=[
  {svg:comic(man(520,420,"#7f5539")+scope(820,330)+'<g class="zp d1"><rect x="1120" y="200" width="380" height="140" fill="#fff" class="k"/><text x="1310" y="295" text-anchor="middle" class="ct" font-size="96" fill="#d62828">1827</text></g>'+bubble(200,120,520,150,R?"Что там в капле?..":"Tomchida nima bor?..",470,330,"d2",50),R?"Лондон":"London")},
  {svg:comic('<circle cx="800" cy="460" r="330" fill="#caf0f8" class="k"/><circle cx="800" cy="460" r="330" fill="url(#cmdot)"/>'+[[640,380],[900,520],[760,620],[960,330],[620,560]].map(function(p,i){return '<g style="animation:cmwalk '+(2.2+i*.4)+'s '+(i*.3)+'s linear infinite"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(24+i*3)+'" fill="#e9c46a" class="k"/></g>'}).join("")+burst(1300,220,150,R?"ПРЫГ!":"SAKRA!","#f77f00","d1"),R?"Пыльца в микроскопе":"Mikroskopda gul changi","#ade8f4")},
  {svg:comic(man(420,430,"#7f5539")+bubble(560,130,640,170,R?"Они… живые?!":"Ular… tirikmi?!",520,360,"",60)+'<g class="zp d1"><path d="M1040 520L1260 460L1300 640L1080 700Z" fill="#adb5bd" class="k"/><text x="1170" y="600" text-anchor="middle" class="ct" font-size="40" fill="'+KI+'">'+(R?"пыль камня":"tosh changi")+'</text></g>'+burst(1330,300,120,R?"ТОЖЕ!":"U HAM!","#d62828","d2"),R?"Загадка":"Jumboq")},
  {svg:comic('<circle cx="800" cy="460" r="300" fill="#caf0f8" class="k"/>'+mols(800,460,60,12,"")+'<g class="jit"><circle cx="800" cy="460" r="80" fill="#e9c46a" class="k"/></g>'+bubble(1080,120,440,150,"1905: E = …",1060,330,"d1",50)+'<g class="zp d2"><text x="240" y="800" class="ct" font-size="56" fill="'+KI+'">'+(R?"ТУК! ТУК! ТУК!":"TUQ! TUQ! TUQ!")+'</text></g>',R?"Эйнштейн разгадал":"Eynshteyn yechdi","#ffd6ff")},
  {svg:comic('<g class="zp"><rect x="260" y="260" width="1080" height="380" rx="30" fill="#fff" class="k"/></g><g class="zp d1"><text x="800" y="420" text-anchor="middle" class="ct" font-size="86" fill="#d62828">'+(R?"МОЛЕКУЛЫ":"MOLEKULALAR")+'</text><text x="800" y="540" text-anchor="middle" class="ct" font-size="70" fill="'+KI+'">'+(R?"СУЩЕСТВУЮТ И ДВИЖУТСЯ!":"BOR VA HARAKATDA!")+'</text></g>'+burst(1380,700,140,"!!!","#06d6a0","d2"),R?"Вывод":"Xulosa","#ffe066")}
 ];
 return F._player(host,S,fd,"brown")};


/* =========================================================
   LINOGRAVYURA: Boyl tajribasi (T10) — krem qog‘oz, qora siyoh, bitta qizil urg‘u
   ========================================================= */
var LK="#1d1a16",LP="#f1e6cf",LR="#c0392b";
function lino(inner,title){return '<svg class="lnS" '+VB+'><defs><pattern id="lnh" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 7H14" stroke="'+LK+'" stroke-width="3"/></pattern><filter id="lnr"><feTurbulence baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.1"/><feComposite in2="SourceGraphic" operator="in"/></filter>'+
 '<style>.lnS .lt{font-family:"Cinzel","Georgia",serif;font-weight:700}.lnS .in{animation:lnin 1s ease both}.lnS .d1{animation-delay:.8s}.lnS .d2{animation-delay:1.7s}.lnS .d3{animation-delay:2.6s}@keyframes lnin{from{opacity:0;clip-path:inset(0 100% 0 0)}to{opacity:1;clip-path:inset(0 0 0 0)}}@keyframes lnup{from{transform:translateY(0)}to{transform:translateY(var(--up))}}@keyframes lnsq{from{transform:scaleY(1)}to{transform:scaleY(var(--sq))}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+LP+'"/><rect x="40" y="40" width="1520" height="820" fill="none" stroke="'+LK+'" stroke-width="14"/>'+inner+
 (title?'<g class="in"><rect x="560" y="70" width="480" height="80" fill="'+LK+'"/><text x="800" y="125" text-anchor="middle" class="lt" font-size="42" fill="'+LP+'">'+title+'</text></g>':'')+
 '<rect width="1600" height="900" fill="'+LP+'" filter="url(#lnr)" opacity=".35"/></svg>'}
function jtube(air,hg,anim){/* J-naycha: chap qisqa uchi berk (havo), o‘ng uzun uchi ochiq */
 var s='<g><path d="M640 260V700Q640 790 730 790H770Q860 790 860 700V140" fill="none" stroke="'+LK+'" stroke-width="40" stroke-linecap="round"/><path d="M640 260V700Q640 790 730 790H770Q860 790 860 700V140" fill="none" stroke="'+LP+'" stroke-width="22" stroke-linecap="round"/>';
 var top=700-air;/* havo ustuni: 260..top */
 s+='<rect x="630" y="262" width="20" height="'+(air)+'" fill="url(#lnh)"/>';
 s+='<path d="M640 '+(262+air)+'V700Q640 780 730 780H770Q850 780 850 700V'+(262+air-hg)+'" fill="none" stroke="'+LR+'" stroke-width="20"/>';
 return s+'</g>'}
function boyleMan(x,y){return '<g><path d="M'+(x-110)+' '+(y+330)+'Q'+(x-100)+' '+(y+110)+' '+x+' '+(y+110)+'Q'+(x+100)+' '+(y+110)+' '+(x+110)+' '+(y+330)+'Z" fill="'+LK+'"/><path d="M'+(x-30)+' '+(y+110)+'L'+x+' '+(y+170)+'L'+(x+30)+' '+(y+110)+'Z" fill="'+LP+'"/><circle cx="'+x+'" cy="'+y+'" r="62" fill="'+LP+'" stroke="'+LK+'" stroke-width="8"/>'+
 '<path d="M'+(x-66)+' '+(y-10)+'Q'+(x-90)+' '+(y+120)+' '+(x-50)+' '+(y+150)+'M'+(x+66)+' '+(y-10)+'Q'+(x+90)+' '+(y+120)+' '+(x+50)+' '+(y+150)+'" stroke="'+LK+'" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M'+(x-62)+' '+(y-20)+'Q'+x+' '+(y-100)+' '+(x+62)+' '+(y-20)+'" fill="'+LK+'"/><circle cx="'+(x-20)+'" cy="'+(y+5)+'" r="7" fill="'+LK+'"/><circle cx="'+(x+20)+'" cy="'+(y+5)+'" r="7" fill="'+LK+'"/></g>'}
F.boyle=function(host,fd){var R=PL.ru;
 var S=[
  {svg:lino(boyleMan(420,380)+'<g class="in d1">'+jtube(300,0)+'</g><g class="in d2"><text x="1220" y="420" text-anchor="middle" class="lt" font-size="110" fill="'+LR+'">1662</text><text x="1220" y="500" text-anchor="middle" class="lt" font-size="40" fill="'+LK+'">Oxford</text></g>',R?"Роберт Бойль":"Robert Boyl")},
  {svg:lino(jtube(300,0)+'<g class="in d1"><path d="M560 300H610M560 540H610" stroke="'+LK+'" stroke-width="6"/><text x="540" y="430" text-anchor="end" class="lt" font-size="46" fill="'+LK+'">'+(R?"воздух":"havo")+'</text></g><g class="in d2"><path d="M960 140L900 180" stroke="'+LR+'" stroke-width="10"/><text x="980" y="140" class="lt" font-size="46" fill="'+LR+'">Hg</text></g>',R?"J-трубка":"J-naycha")},
  {svg:lino(jtube(150,250)+'<g class="in d1"><text x="540" y="350" text-anchor="end" class="lt" font-size="46" fill="'+LK+'">V/2</text><text x="940" y="300" class="lt" font-size="46" fill="'+LR+'">2p</text></g>',R?"Больше ртути":"Ko‘proq simob")},
  {svg:lino('<g class="in"><path d="M300 200V700H1300" stroke="'+LK+'" stroke-width="10" fill="none"/><path d="M380 240Q520 600 1250 650" stroke="'+LR+'" stroke-width="12" fill="none"/></g><g class="in d1"><text x="270" y="220" text-anchor="end" class="lt" font-size="56" fill="'+LK+'">p</text><text x="1310" y="760" class="lt" font-size="56" fill="'+LK+'">V</text></g><g class="in d2"><rect x="760" y="250" width="480" height="140" fill="'+LK+'"/><text x="1000" y="345" text-anchor="middle" class="lt" font-size="76" fill="'+LP+'">pV = const</text></g>',R?"Закон":"Qonun")},
  {svg:lino(boyleMan(500,400)+boyleMan(1100,400)+'<g class="in d1"><text x="500" y="320" text-anchor="middle" class="lt" font-size="40" fill="'+LK+'">1662</text><text x="1100" y="320" text-anchor="middle" class="lt" font-size="40" fill="'+LK+'">1676</text></g><g class="in d2"><text x="800" y="800" text-anchor="middle" class="lt" font-size="58" fill="'+LR+'">'+(R?"Бойль — Мариотт":"Boyl — Mariott")+'</text></g>',R?"Два открытия":"Ikki kashfiyot")}
 ];
 return F._player(host,S,fd,"boyle")};


/* =========================================================
   STIMPANK (latun, mis, parchalangan qog‘oz): Joul tajribasi (T22)
   ========================================================= */
var SB="#2b1d12",SQ="#c8963e",SC="#8c5a2b",SP="#e9d8b4";
function steam(inner,title){return '<svg class="spS" '+VB+'><defs><radialGradient id="spv" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient><linearGradient id="spb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d58b"/><stop offset=".5" stop-color="'+SQ+'"/><stop offset="1" stop-color="#7a4f1d"/></linearGradient>'+
 '<style>.spS .st{font-family:"Cinzel","Georgia",serif;font-weight:700;letter-spacing:.05em}.spS .fd{animation:spfd .9s ease both}.spS .d1{animation-delay:.8s}.spS .d2{animation-delay:1.7s}.spS .d3{animation-delay:2.6s}.spS .gear{transform-box:fill-box;transform-origin:center;animation:sprot 6s linear infinite}.spS .gr{animation-direction:reverse}'+
 '@keyframes spfd{from{opacity:0;transform:translateY(16px)}}@keyframes sprot{to{transform:rotate(360deg)}}@keyframes spdrop{from{transform:translateY(0)}to{transform:translateY(240px)}}@keyframes spth{from{transform:scaleY(.35)}to{transform:scaleY(1)}}@keyframes spsteam{0%{opacity:0;transform:translateY(0) scale(.6)}40%{opacity:.7}100%{opacity:0;transform:translateY(-140px) scale(1.4)}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+SP+'"/><g opacity=".18" stroke="'+SC+'" stroke-width="2">'+Array.from({length:16},function(_,i){return '<path d="M0 '+(i*60)+'H1600"/>'}).join("")+'</g>'+inner+
 (title?'<g class="fd"><rect x="520" y="56" width="560" height="90" rx="12" fill="url(#spb)" stroke="'+SB+'" stroke-width="6"/><circle cx="548" cy="101" r="9" fill="'+SB+'"/><circle cx="1052" cy="101" r="9" fill="'+SB+'"/><text x="800" y="116" text-anchor="middle" class="st" font-size="44" fill="'+SB+'">'+title+'</text></g>':'')+
 '<rect width="1600" height="900" fill="url(#spv)"/><rect x="18" y="18" width="1564" height="864" fill="none" stroke="'+SC+'" stroke-width="12" rx="20"/></svg>'}
function gear(x,y,r,cls){var t=Math.max(8,Math.round(r/9)),p=[];for(var i=0;i<t*2;i++){var a=i/(t*2)*Math.PI*2,q=i%2?r:r*.82;p.push((x+Math.cos(a)*q).toFixed(1)+","+(y+Math.sin(a)*q).toFixed(1))}
 return '<g class="gear '+(cls||"")+'"><polygon points="'+p.join(" ")+'" fill="url(#spb)" stroke="'+SB+'" stroke-width="5"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.35)+'" fill="'+SP+'" stroke="'+SB+'" stroke-width="5"/></g>'}
function vessel(x,y,hot){return '<g><rect x="'+(x-150)+'" y="'+y+'" width="300" height="260" rx="20" fill="url(#spb)" stroke="'+SB+'" stroke-width="7"/><rect x="'+(x-130)+'" y="'+(y+30)+'" width="260" height="210" rx="10" fill="'+(hot?"#c96f4a":"#6c8ea3")+'" opacity=".55"/>'+
 '<g class="gear" style="animation-duration:1.4s"><path d="M'+(x-90)+' '+(y+135)+'H'+(x+90)+'M'+x+' '+(y+60)+'V'+(y+210)+'" stroke="'+SB+'" stroke-width="16"/></g><path d="M'+x+' '+(y-120)+'V'+(y+60)+'" stroke="'+SB+'" stroke-width="10"/></g>'}
function thermo(x,y,anim){return '<g><rect x="'+(x-16)+'" y="'+y+'" width="32" height="240" rx="16" fill="'+SP+'" stroke="'+SB+'" stroke-width="5"/><g style="transform-box:fill-box;transform-origin:bottom;'+(anim||"")+'"><rect x="'+(x-7)+'" y="'+(y+60)+'" width="14" height="170" fill="#b23a2a"/></g><circle cx="'+x+'" cy="'+(y+250)+'" r="26" fill="#b23a2a" stroke="'+SB+'" stroke-width="5"/></g>'}
F.joule=function(host,fd){var R=PL.ru;
 var S=[
  {svg:steam(gear(300,640,150)+gear(520,560,100,"gr")+gear(1330,620,130,"gr")+'<g class="fd d1"><text x="800" y="460" text-anchor="middle" class="st" font-size="120" fill="'+SB+'">1845</text><text x="800" y="540" text-anchor="middle" class="st" font-size="46" fill="'+SC+'">Manchester</text></g>',R?"Джеймс Джоуль":"Jeyms Joul")},
  {svg:steam(vessel(800,500,false)+'<path d="M800 380V300H1150V320" stroke="'+SB+'" stroke-width="8" fill="none"/>'+gear(800,300,46)+'<g style="animation:spdrop 4s ease-in forwards"><rect x="1110" y="320" width="80" height="110" rx="8" fill="#5b5b5b" stroke="'+SB+'" stroke-width="5"/><text x="1150" y="392" text-anchor="middle" class="st" font-size="40" fill="'+SP+'">m</text></g>',R?"Груз вращает лопасти":"Yuk parrakni aylantiradi")},
  {svg:steam(vessel(700,500,true)+thermo(1060,420,"animation:spth 3.5s ease-out both")+[0,1,2].map(function(i){return '<ellipse cx="'+(640+i*60)+'" cy="480" rx="30" ry="22" fill="#fff" style="animation:spsteam 2s '+(i*.6)+'s ease-out infinite"/>'}).join(""),R?"Вода нагрелась!":"Suv isidi!")},
  {svg:steam('<g class="fd"><rect x="330" y="300" width="940" height="250" rx="24" fill="url(#spb)" stroke="'+SB+'" stroke-width="8"/><text x="800" y="420" text-anchor="middle" class="st" font-size="88" fill="'+SB+'">4,19 J = 1 cal</text></g><g class="fd d1"><text x="800" y="510" text-anchor="middle" class="st" font-size="40" fill="'+SB+'">'+(R?"работа → теплота":"ish → issiqlik")+'</text></g>'+gear(220,760,90)+gear(1380,760,90,"gr"),R?"Механический эквивалент":"Mexanik ekvivalent")},
  {svg:steam('<g class="fd"><circle cx="800" cy="470" r="230" fill="url(#spb)" stroke="'+SB+'" stroke-width="10"/><text x="800" y="500" text-anchor="middle" class="st" font-size="120" fill="'+SB+'">J</text></g><g class="fd d1"><text x="800" y="790" text-anchor="middle" class="st" font-size="48" fill="'+SC+'">'+(R?"Энергия сохраняется":"Energiya saqlanadi")+'</text></g>'+gear(360,450,110)+gear(1240,450,110,"gr"),R?"Джоуль":"Joul")}
 ];
 return F._player(host,S,fd,"joule")};

/* =========================================================
   VHS (kassetani orqaga aylantirish): vaqt yo‘nalishi (T24)
   ========================================================= */
function vhs(inner,stamp,rew){return '<svg class="vhS" '+VB+'><defs><filter id="vhc"><feOffset dx="5" in="SourceGraphic" result="r"/><feColorMatrix in="r" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .35 0" result="rr"/><feOffset dx="-5" in="SourceGraphic" result="b"/><feColorMatrix in="b" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 .35 0" result="bb"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rr"/><feMergeNode in="bb"/></feMerge></filter>'+
 '<pattern id="vhl" width="4" height="6" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000" opacity=".35"/></pattern><style>.vhS .vt{font-family:"VT323","Courier New",monospace;font-weight:700}.vhS .bl{animation:vhbl 1s steps(2) infinite}.vhS .tr{animation:vhtr 3s linear infinite}.vhS .fd{animation:vhfd .8s ease both}.vhS .d1{animation-delay:.8s}.vhS .d2{animation-delay:1.6s}'+
 '@keyframes vhbl{50%{opacity:0}}@keyframes vhtr{0%,85%{transform:translateY(0)}86%{transform:translateY(-14px)}90%{transform:translateY(8px)}94%,100%{transform:translateY(0)}}@keyframes vhfd{from{opacity:0}}@keyframes vhup{0%{opacity:0;transform:translateY(0)}30%{opacity:.8}100%{opacity:0;transform:translateY(-200px)}}@keyframes vhdn{0%{opacity:0;transform:translateY(-200px)}70%{opacity:.8}100%{opacity:0;transform:translateY(0)}}@keyframes vhout{0%{opacity:.9;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y))}}@keyframes vhin{0%{opacity:0;transform:translate(var(--x),var(--y))}100%{opacity:.9;transform:translate(0,0)}}</style></defs>'+
 '<rect width="1600" height="900" fill="#101820"/><g filter="url(#vhc)" class="tr">'+inner+'</g><rect width="1600" height="900" fill="url(#vhl)"/>'+
 '<g class="vt" font-size="58" fill="#e8f5e9"><text x="80" y="110">'+(rew?"◀◀ REW":"▶ PLAY")+'</text><text x="1520" y="110" text-anchor="end">'+stamp+'</text><text x="80" y="830" class="bl">● REC</text></g></svg>'}
function cup(x,y,hot,steamDir){var s='<g><path d="M'+(x-150)+' '+y+'H'+(x+150)+'L'+(x+120)+' '+(y+200)+'Q'+x+' '+(y+240)+' '+(x-120)+' '+(y+200)+'Z" fill="#e0e0e0" stroke="#fff" stroke-width="6"/><path d="M'+(x+150)+' '+(y+40)+'q80 0 60 80q-10 40 -70 40" fill="none" stroke="#fff" stroke-width="14"/><ellipse cx="'+x+'" cy="'+(y+12)+'" rx="140" ry="22" fill="'+(hot?"#a0522d":"#7b5a44")+'"/>';
 if(steamDir)for(var i=0;i<4;i++)s+='<path d="M'+(x-60+i*40)+' '+(y-20)+'q-24 -40 0 -80q24 -40 0 -80" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" style="animation:'+(steamDir>0?"vhup":"vhdn")+' 2s '+(i*.4)+'s ease-out infinite"/>';
 return s+'</g>'}
function heatDots(x,y,inward){var s="";for(var i=0;i<14;i++){var a=i/14*Math.PI*2,dx=Math.cos(a)*520,dy=Math.sin(a)*300;s+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="#ff7043" style="--x:'+dx.toFixed(0)+'px;--y:'+dy.toFixed(0)+'px;animation:'+(inward?"vhin":"vhout")+' 2.4s '+(i*.12).toFixed(2)+'s ease-in-out infinite"/>'}return s}
F.arrow=function(host,fd){var R=PL.ru;
 var S=[
  {svg:vhs(cup(800,360,true,1)+'<g class="fd d1"><text x="800" y="690" text-anchor="middle" class="vt" font-size="64" fill="#ffcc80">90 °C</text></g>',"00:00:01",false)},
  {svg:vhs(cup(800,360,false,0)+heatDots(800,440,false)+'<g class="fd d1"><text x="800" y="690" text-anchor="middle" class="vt" font-size="64" fill="#90caf9">25 °C</text></g>',"00:30:00",false)},
  {svg:vhs(cup(800,360,true,-1)+heatDots(800,440,true)+'<g class="fd d1"><text x="800" y="690" text-anchor="middle" class="vt" font-size="64" fill="#ffcc80">25 → 90 °C ?</text></g>',"00:15:00",true)},
  {svg:vhs('<g class="fd"><circle cx="800" cy="450" r="260" fill="none" stroke="#ef5350" stroke-width="40"/><path d="M620 270L980 630" stroke="#ef5350" stroke-width="40"/></g>'+cup(800,400,true,-1),"ERROR",true)},
  {svg:vhs('<g class="fd"><rect x="260" y="290" width="1080" height="240" rx="20" fill="#263238" stroke="#e8f5e9" stroke-width="6"/><text x="800" y="390" text-anchor="middle" class="vt" font-size="74" fill="#ffcc80">'+(R?"ГОРЯЧЕЕ → ХОЛОДНОЕ":"ISSIQ → SOVUQ")+'</text><text x="800" y="480" text-anchor="middle" class="vt" font-size="50" fill="#e8f5e9">'+(R?"2-й закон термодинамики":"Termodinamikaning 2-qonuni")+'</text></g><g class="fd d1"><path d="M560 640H1040" stroke="#e8f5e9" stroke-width="14"/><path d="M1070 640l-44-26v52z" fill="#e8f5e9"/><text x="800" y="710" text-anchor="middle" class="vt" font-size="48" fill="#e8f5e9">'+(R?"стрела времени":"vaqt o‘qi")+'</text></g>',"THE END",false)}
 ];
 return F._player(host,S,fd,"arrow")};


/* =========================================================
   RETRO PLAKAT (1950-yillar, quyosh nurlari fonida): Otto dvigateli (T26)
   ========================================================= */
var RC="#f4e9d0",RT="#1f6f78",RO="#e76f51",RY="#f4a261",RK="#22223b";
function retro(inner,title,sub){var rays="";for(var i=0;i<24;i++){var a=i/24*Math.PI*2,b=(i+.5)/24*Math.PI*2;rays+='<path d="M800 520L'+(800+Math.cos(a)*1400).toFixed(0)+' '+(520+Math.sin(a)*1400).toFixed(0)+'L'+(800+Math.cos(b)*1400).toFixed(0)+' '+(520+Math.sin(b)*1400).toFixed(0)+'Z" fill="'+(i%2?RC:"#efdfbb")+'"/>'}
 return '<svg class="rtS" '+VB+'><defs><style>.rtS .rt{font-family:"Bebas Neue","Oswald","Impact",sans-serif;letter-spacing:.06em}.rtS .rp{animation:rtp .7s cubic-bezier(.2,1.4,.4,1) both;transform-box:fill-box;transform-origin:center}.rtS .d1{animation-delay:.7s}.rtS .d2{animation-delay:1.4s}.rtS .d3{animation-delay:2.1s}.rtS .rot{transform-box:fill-box;transform-origin:center;animation:rtrot 3s linear infinite}@keyframes rtp{from{opacity:0;transform:scale(.6)}}@keyframes rtrot{to{transform:rotate(360deg)}}@keyframes rtpis{0%,100%{transform:translateY(0)}50%{transform:translateY(var(--py))}}@keyframes rtbang{0%,100%{opacity:0;transform:scale(.4)}20%,60%{opacity:1;transform:scale(1)}}</style></defs>'+
 rays+inner+(title?'<g class="rp"><rect x="0" y="0" width="1600" height="130" fill="'+RT+'"/><text x="800" y="96" text-anchor="middle" class="rt" font-size="84" fill="'+RC+'">'+title+'</text></g>':'')+(sub?'<g class="rp d2"><rect x="1040" y="170" width="520" height="90" rx="14" fill="'+RO+'" stroke="'+RK+'" stroke-width="6"/><text x="1300" y="232" text-anchor="middle" class="rt" font-size="50" fill="'+RC+'">'+sub+'</text></g>':'')+'</svg>'}
function rcyl(x,y,py,gas,valves,spark){var s='<g><path d="M'+(x-120)+' '+y+'V'+(y+380)+'M'+(x+120)+' '+y+'V'+(y+380)+'" stroke="'+RK+'" stroke-width="18"/><path d="M'+(x-120)+' '+y+'H'+(x-50)+'M'+(x+50)+' '+y+'H'+(x+120)+'" stroke="'+RK+'" stroke-width="18"/>';
 if(gas)s+='<rect x="'+(x-110)+'" y="'+(y+8)+'" width="220" height="'+(py-y-8)+'" fill="'+gas+'"/>';
 s+='<rect x="'+(x-112)+'" y="'+py+'" width="224" height="70" rx="8" fill="'+RT+'" stroke="'+RK+'" stroke-width="8"/><path d="M'+x+' '+(py+60)+'L'+(x+40)+' '+(y+470)+'" stroke="'+RK+'" stroke-width="26" stroke-linecap="round"/><circle cx="'+x+'" cy="'+(y+500)+'" r="70" fill="none" stroke="'+RK+'" stroke-width="12"/>';
 if(valves)s+='<path d="M'+(x-70)+' '+(y-60)+'V'+(y+(valves[0]?30:0))+'M'+(x+70)+' '+(y-60)+'V'+(y+(valves[1]?30:0))+'" stroke="'+RO+'" stroke-width="14"/>';
 if(spark)s+='<g style="animation:rtbang 1.2s ease-out infinite;transform-box:fill-box;transform-origin:center"><polygon points="'+x+','+(y+20)+' '+(x+30)+','+(y+70)+' '+(x+90)+','+(y+60)+' '+(x+45)+','+(y+100)+' '+(x+70)+','+(y+160)+' '+x+','+(y+120)+' '+(x-70)+','+(y+160)+' '+(x-45)+','+(y+100)+' '+(x-90)+','+(y+60)+' '+(x-30)+','+(y+70)+'" fill="'+RY+'" stroke="'+RK+'" stroke-width="6"/></g>';
 return s+'</g>'}
F.otto=function(host,fd){var R=PL.ru;
 var S=[
  {svg:retro('<g class="rp d1"><circle cx="800" cy="460" r="230" fill="'+RO+'" stroke="'+RK+'" stroke-width="12"/><text x="800" y="500" text-anchor="middle" class="rt" font-size="150" fill="'+RC+'">1876</text></g>',R?"НИКОЛАУС ОТТО":"NIKOLAUS OTTO",R?"ЧЕТЫРЕ ТАКТА":"TO‘RT TAKT")},
  {svg:retro(rcyl(800,220,500,"#9bd3ae",[1,0],false)+'<g class="rp d1"><text x="1180" y="420" class="rt" font-size="110" fill="'+RT+'">1</text></g>',R?"ВПУСК":"SO‘RISH",R?"бензин + воздух":"benzin + havo")},
  {svg:retro(rcyl(800,220,300,"#ffe08a",[0,0],false)+'<g class="rp d1"><text x="1180" y="420" class="rt" font-size="110" fill="'+RT+'">2</text></g>',R?"СЖАТИЕ":"SIQISH",R?"смесь нагревается":"aralashma qiziydi")},
  {svg:retro(rcyl(800,220,500,"#ffb4a2",[0,0],true)+'<g class="rp d1"><text x="1180" y="420" class="rt" font-size="110" fill="'+RO+'">3</text></g>',R?"РАБОЧИЙ ХОД!":"ISH YO‘LI!",R?"газы толкают поршень":"gazlar porshenni itaradi")},
  {svg:retro(rcyl(800,220,300,"#c9c9c9",[0,1],false)+'<g class="rp d1"><text x="1180" y="420" class="rt" font-size="110" fill="'+RT+'">4</text></g><g class="rp d2"><path d="M870 160q60-60 130-20q60 40 130-10" stroke="#888" stroke-width="22" fill="none" stroke-linecap="round"/></g>',R?"ВЫПУСК":"CHIQARISH",R?"…и снова сначала":"…va yana boshidan")}
 ];
 return F._player(host,S,fd,"otto")};


/* =========================================================
   LOW-POLY (uchburchak qirralar, sovuq ranglar): muzning erishi (T39)
   ========================================================= */
function lowpoly(inner,title,warm){var tri="",cols=warm?["#ffd6a5","#ffc8a2","#fec89a","#f8b98a","#ffd7ba"]:["#cfe8ff","#b8dcff","#a5d0f5","#dbefff","#c2e2ff"];
 for(var i=0;i<9;i++)for(var j=0;j<6;j++){var x=i*200,y=j*180,c=cols[(i*7+j*3)%5],c2=cols[(i*3+j*5+2)%5];tri+='<path d="M'+x+' '+y+'L'+(x+200)+' '+y+'L'+x+' '+(y+180)+'Z" fill="'+c+'"/><path d="M'+(x+200)+' '+y+'L'+(x+200)+' '+(y+180)+'L'+x+' '+(y+180)+'Z" fill="'+c2+'"/>'}
 return '<svg class="lpS" '+VB+'><defs><style>.lpS .lt{font-family:"Exo 2",sans-serif;font-weight:800}.lpS .ap{animation:lpap .8s ease both}.lpS .d1{animation-delay:.7s}.lpS .d2{animation-delay:1.5s}.lpS .d3{animation-delay:2.3s}.lpS .vib{animation:lpvib .18s linear infinite}@keyframes lpap{from{opacity:0;transform:translateY(24px)}}@keyframes lpvib{25%{transform:translate(3px,-2px)}75%{transform:translate(-3px,2px)}}@keyframes lpfall{to{transform:translate(var(--x),260px) rotate(40deg);opacity:.0}}</style></defs>'+tri+inner+
 (title?'<g class="ap"><path d="M560 40H1040L1000 120H600Z" fill="#1e3a5f"/><text x="800" y="96" text-anchor="middle" class="lt" font-size="44" fill="#e0f2ff">'+title+'</text></g>':'')+'</svg>'}
function hexMol(cx,cy,r,vib,broken){var s="";for(var k=0;k<6;k++){var a=k/6*Math.PI*2-Math.PI/2,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,a2=(k+1)/6*Math.PI*2-Math.PI/2,x2=cx+Math.cos(a2)*r,y2=cy+Math.sin(a2)*r;
  var dx=broken?(Math.cos(a)*80*broken):0,dy=broken?(Math.sin(a)*60*broken+((k*37)%40)*broken):0;
  if(!broken)s+='<path d="M'+x.toFixed(0)+' '+y.toFixed(0)+'L'+x2.toFixed(0)+' '+y2.toFixed(0)+'" stroke="#1e3a5f" stroke-width="8"/>';
  s+='<g class="'+(vib?"vib":"")+'" style="animation-delay:'+(k*.03)+'s"><polygon points="'+(x+dx-34).toFixed(0)+','+(y+dy).toFixed(0)+' '+(x+dx).toFixed(0)+','+(y+dy-30).toFixed(0)+' '+(x+dx+34).toFixed(0)+','+(y+dy).toFixed(0)+' '+(x+dx).toFixed(0)+','+(y+dy+30).toFixed(0)+'" fill="#e63946" stroke="#1e3a5f" stroke-width="5"/></g>'}
 return s}
function lpTherm(x,y,v){return '<g><rect x="'+(x-22)+'" y="'+y+'" width="44" height="300" rx="22" fill="#fff" stroke="#1e3a5f" stroke-width="6"/><rect x="'+(x-10)+'" y="'+(y+300-v)+'" width="20" height="'+v+'" fill="#e63946"/><circle cx="'+x+'" cy="'+(y+320)+'" r="34" fill="#e63946" stroke="#1e3a5f" stroke-width="6"/></g>'}
F.ice=function(host,fd){var R=PL.ru;
 var S=[
  {svg:lowpoly('<g class="ap d1">'+hexMol(650,470,170,false,0)+hexMol(1000,470,170,false,0)+'</g>'+lpTherm(1350,280,60)+'<g class="ap d2"><text x="1350" y="250" text-anchor="middle" class="lt" font-size="48" fill="#1e3a5f">−10 °C</text></g>',R?"Кристалл льда":"Muz kristali")},
  {svg:lowpoly(hexMol(650,470,170,true,0)+hexMol(1000,470,170,true,0)+lpTherm(1350,280,140)+'<g class="ap d1"><text x="1350" y="250" text-anchor="middle" class="lt" font-size="48" fill="#1e3a5f">0 °C</text></g><g class="ap d2"><text x="300" y="800" class="lt" font-size="56" fill="#e63946">+ Q</text></g>',R?"Нагреваем":"Isitamiz")},
  {svg:lowpoly(hexMol(650,470,170,true,.5)+hexMol(1000,470,170,true,.5)+lpTherm(1350,280,140)+'<g class="ap d1"><text x="1350" y="250" text-anchor="middle" class="lt" font-size="48" fill="#1e3a5f">0 °C</text><text x="800" y="820" text-anchor="middle" class="lt" font-size="52" fill="#1e3a5f">'+(R?"решётка рушится":"panjara buzilmoqda")+'</text></g>',R?"Плавление":"Erish",true)},
  {svg:lowpoly(hexMol(650,470,170,true,1)+hexMol(1000,470,170,true,1)+lpTherm(1350,280,140)+'<g class="ap d1"><rect x="380" y="560" width="840" height="140" rx="20" fill="#1e3a5f"/><text x="800" y="652" text-anchor="middle" class="lt" font-size="62" fill="#ffd6a5">λ = 334 kJ/kg</text></g>',R?"Вода!":"Suv!",true)},
  {svg:lowpoly('<g class="ap">'+hexMol(650,470,170,false,0)+hexMol(1000,470,170,false,0)+'</g><g class="ap d1"><text x="800" y="820" text-anchor="middle" class="lt" font-size="56" fill="#1e3a5f">− Q = λm</text></g>',R?"Кристаллизация":"Qotish")}
 ];
 return F._player(host,S,fd,"ice")};

/* =========================================================
   MO‘M QALAM (bolalar rasmi, qog‘oz to‘qimasi): suv aylanishi (T41)
   ========================================================= */
function crayon(inner,title){return '<svg class="crS" '+VB+'><defs><filter id="crf"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter><filter id="crp"><feTurbulence baseFrequency=".04" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .97  0 0 0 0 .95  0 0 0 0 .89  0 0 0 .25 0"/></filter>'+
 '<style>.crS .cr{filter:url(#crf)}.crS .ct{font-family:"Comic Sans MS","Patrick Hand","Exo 2",cursive;font-weight:700}.crS .ap{animation:crap .8s ease both}.crS .d1{animation-delay:.7s}.crS .d2{animation-delay:1.5s}@keyframes crap{from{opacity:0;transform:scale(.8)}}@keyframes crup{0%{transform:translateY(0);opacity:0}30%{opacity:1}100%{transform:translateY(-300px);opacity:0}}@keyframes crdn{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(340px);opacity:0}}@keyframes crsun{to{transform:rotate(360deg)}}</style></defs>'+
 '<rect width="1600" height="900" fill="#fbf7ee"/><rect width="1600" height="900" filter="url(#crp)"/><g class="cr">'+inner+'</g>'+(title?'<g class="ap"><text x="800" y="96" text-anchor="middle" class="ct" font-size="64" fill="#3d405b">'+title+'</text></g>':'')+'</svg>'}
function crSun(x,y){var r="";for(var i=0;i<12;i++){var a=i/12*Math.PI*2;r+='<path d="M'+(x+Math.cos(a)*90).toFixed(0)+' '+(y+Math.sin(a)*90).toFixed(0)+'L'+(x+Math.cos(a)*140).toFixed(0)+' '+(y+Math.sin(a)*140).toFixed(0)+'" stroke="#f4a261" stroke-width="14" stroke-linecap="round"/>'}return '<g style="transform-origin:'+x+'px '+y+'px;animation:crsun 20s linear infinite">'+r+'</g><circle cx="'+x+'" cy="'+y+'" r="75" fill="#ffd166" stroke="#f4a261" stroke-width="8"/>'}
function crSea(){return '<path d="M0 700Q100 670 200 700T400 700T600 700T800 700T1000 700T1200 700T1400 700T1600 700V900H0Z" fill="#48cae4" stroke="#0077b6" stroke-width="8"/>'}
function crCloud(x,y,s,c){return '<g transform="translate('+x+','+y+') scale('+(s||1)+')"><path d="M-160 40Q-200 -30 -120 -50Q-110 -120 -20 -110Q40 -170 110 -100Q190 -110 190 -20Q240 30 170 60Z" fill="'+(c||"#fff")+'" stroke="#6c757d" stroke-width="8"/></g>'}
F.cloud=function(host,fd){var R=PL.ru;
 var S=[
  {svg:crayon(crSun(1300,250)+crSea()+[0,1,2,3,4].map(function(i){return '<path d="M'+(400+i*160)+' 680q-20 -40 0 -80q20 -40 0 -80" stroke="#90e0ef" stroke-width="12" fill="none" stroke-linecap="round" style="animation:crup 3s '+(i*.5)+'s ease-out infinite"/>'}).join(""),R?"Испарение":"Bug‘lanish")},
  {svg:crayon(crSun(1350,220)+crSea()+'<g class="ap d1">'+crCloud(700,300,1.3)+'</g><g class="ap d2"><text x="700" y="480" text-anchor="middle" class="ct" font-size="48" fill="#3d405b">'+(R?"холодно наверху":"yuqorida sovuq")+'</text></g>',R?"Облако":"Bulut")},
  {svg:crayon(crSea()+crCloud(700,280,1.4,"#adb5bd")+crCloud(1100,240,1.1,"#adb5bd")+Array.from({length:18},function(_,i){return '<path d="M'+(500+i*45)+' '+(380+(i%3)*20)+'l-10 40" stroke="#0077b6" stroke-width="10" stroke-linecap="round" style="animation:crdn 1.4s '+((i%6)*.2)+'s linear infinite"/>'}).join(""),R?"Дождь":"Yomg‘ir")},
  {svg:crayon('<rect x="0" y="0" width="1600" height="900" fill="#14213d" opacity=".12"/><circle cx="1300" cy="220" r="80" fill="#e9ecef" stroke="#adb5bd" stroke-width="6"/><path d="M0 760H1600V900H0Z" fill="#80b918" stroke="#55a630" stroke-width="8"/>'+Array.from({length:22},function(_,i){var x=60+i*70;return '<path d="M'+x+' 770q-10 -70 -30 -110M'+(x+14)+' 770q6 -80 24 -120" stroke="#2b9348" stroke-width="10" fill="none" stroke-linecap="round"/><circle class="ap d1" cx="'+(x-30)+'" cy="660" r="9" fill="#caf0f8" stroke="#0096c7" stroke-width="3"/>'}).join(""),R?"Роса":"Shudring")},
  {svg:crayon(crSun(260,230)+crSea()+crCloud(1100,260,1.2)+'<g class="ap d1"><path d="M480 600Q600 300 900 260" stroke="#e76f51" stroke-width="12" fill="none" stroke-dasharray="20 18"/><path d="M1180 380Q1250 560 1100 680" stroke="#e76f51" stroke-width="12" fill="none" stroke-dasharray="20 18"/><path d="M905 255l-40-4 20 34z" fill="#e76f51"/><path d="M1095 690l12-38 26 30z" fill="#e76f51"/></g>',R?"Круговорот воды":"Suvning aylanishi")}
 ];
 return F._player(host,S,fd,"cloud")};

})();
