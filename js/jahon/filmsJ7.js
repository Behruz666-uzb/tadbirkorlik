/* =========================================================
   Всемирная история 7 класс — мультфильмы (V–XIII века), на русском языке.
   Используют помощники films7.js (F._m7), filmsT8.js (F._m8) и filmsT10.js (F._t10).
     rim476      — падение Западной Римской империи (тема 1)
     karl800     — Франкское государство и Карл Великий (темы 2–3)
     gastings    — от Британии к Англии (4)
     vizantiya   — Византия (6)
     xalifat     — Арабский халифат (9)
     chingiz     — государство монголов (11)
     samuray     — Япония в Средние века (15)
     amerika     — Америка в Средние века (16)
     salib       — крестовые походы (18)
     baytulhikma — культура Арабского халифата (22)
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,M=F&&F._m7,N=F&&F._m8,Q=F&&F._t10;if(!M||!N||!Q)return;
var map=M.map,reg=M.reg,lbl=M.lbl,city=M.city,arrow=M.arrow,route=M.route,person=M.person,banner=M.banner,star8=M.star8,camel=M.camel,legend=M.legend;
var SK=N.SK,T=N.T,d=N.d,ground=N.ground,stars=N.stars,moon=N.moon,sun=N.sun,wall=N.wall,tower=N.tower,fire=N.fire,smoke=N.smoke,warrior=N.warrior,horseman=N.horseman,tent=N.tent,dome=N.dome,minaret=N.minaret,scroll=N.scroll,tree=N.tree,boat=N.boat,arrowsRain=N.arrowsRain;
var AA=Q.AA,crowd=Q.crowd,podium=Q.podium,paper=Q.paper,board=Q.board,globe=Q.globe;
var C=M.C,INK=C.INK,GOLD=C.GOLD,PAPER=C.PAPER;
var ROM="#b5302a",BYZ="#7a3a8a",FRK="#2f5fb8",GER="#c9a24a",SAX="#2f8a5a",ARB="#2f8a5a",MOG="#5a4a6a",JAP="#c0392b",CRS="#e8e0d0";
var add={"Рим":[12.5,41.9],"Константинополь":[28.98,41.01],"Равенна":[12.2,44.4],"Париж":[2.35,48.86],"Ахен":[6.08,50.78],"Верден":[5.38,49.16],"Пуатье":[0.34,46.58],"Суассон":[3.32,49.38],"Лондон":[-0.13,51.5],"Гастингс":[0.57,50.86],"Иерусалим":[35.21,31.77],"Мекка":[39.83,21.42],"Медина":[39.61,24.47],"Дамаск":[36.29,33.51],"Багдад":[44.36,33.31],"Кордова":[-4.78,37.88],"Самарканд":[66.97,39.65],"Каракорум":[102.8,47.2],"Ургенч":[60.63,41.55],"Пекин":[116.4,39.9],"Киев":[30.52,50.45],"Айн-Джалут":[35.36,32.55],"Киото":[135.77,35.01],"Камакура":[139.55,35.32],"Чичен-Ица":[-88.57,20.68],"Теночтитлан":[-99.13,19.43],"Куско":[-71.97,-13.53],"Карфаген":[10.32,36.85],"Александрия":[29.92,31.2]};
Object.keys(add).forEach(function(k){M.CITY[k]=add[k]});
var STY='<style>.m7 .wv{animation:j7wv 3s ease-in-out infinite alternate}.m7 .rock{animation:j7rk 2.2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}.m7 .twk{animation:j7tw 1.6s ease-in-out infinite alternate}.m7 .run{animation:j7run 9s linear infinite}.m7 .sink{animation:j7sk 6s ease-in forwards}.m7 .spin{animation:j7sp 40s linear infinite;transform-box:fill-box;transform-origin:center}.m7 .drop{animation:j7dp 2.6s ease-in infinite}'+
 '@keyframes j7wv{to{transform:translateX(-40px)}}@keyframes j7rk{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}@keyframes j7tw{to{opacity:.3}}@keyframes j7run{from{transform:translateX(-300px)}to{transform:translateX(1900px)}}@keyframes j7sk{60%{transform:translateY(0) rotate(0)}100%{transform:translateY(160px) rotate(18deg);opacity:.2}}@keyframes j7sp{to{transform:rotate(360deg)}}@keyframes j7dp{0%{transform:translateY(-40px);opacity:0}20%{opacity:1}100%{transform:translateY(120px);opacity:0}}</style>';
function A(b,t,bg){return N.A(STY+b,t,bg)}

/* ---------- дополнительные фигуры ---------- */
function crown(x,y,s,col){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M-26 0v-26l13 12 13-20 13 20 13-12v26z" fill="'+(col||GOLD)+'" stroke="#7a5a1a" stroke-width="2"/>'}
function king(x,y,s,robe,dl){return '<g '+d(dl||0)+'>'+person(x,y,s,robe,robe,0)+crown(x,y+4*s,s)+'</g>'}
function throne(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-80 0v-260q80-40 160 0v260z" fill="'+(col||"#7a1a2a")+'" stroke="'+GOLD+'" stroke-width="6"/><rect x="-100" y="-80" width="200" height="80" fill="#5a3a24" stroke="'+GOLD+'" stroke-width="5"/></g>'}
function columns(n,y0,y1,col){var s="";for(var i=0;i<n;i++){var x=120+i*(1360/(n-1));s+='<rect x="'+(x-24)+'" y="'+y0+'" width="48" height="'+(y1-y0)+'" fill="'+col+'"/><rect x="'+(x-34)+'" y="'+(y0-16)+'" width="68" height="18" fill="'+col+'"/><rect x="'+(x-34)+'" y="'+(y1-4)+'" width="68" height="18" fill="'+col+'"/>'}return s}
function hut(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-90" y="-90" width="180" height="90" fill="#8a6a44"/><path d="M-110-86L0-170 110-86z" fill="#b8963a"/><path d="M-110-86L0-170 110-86" fill="none" stroke="#7a5a2a" stroke-width="6"/><rect x="-22" y="-60" width="44" height="60" fill="#3a2414"/></g>'}
function shieldman(x,y,s,col,flip,dl,mark){return '<g '+d(dl||0)+'>'+warrior(x,y,s,col,"#8a8a92",flip,0,"spear")+'<g transform="translate('+(x+(flip?-22:22)*s)+' '+(y-80*s)+') scale('+s+')"><ellipse rx="26" ry="34" fill="'+col+'" stroke="#e8d8b8" stroke-width="5"/>'+(mark==="cross"?'<path d="M0-24v48M-18-6h36" stroke="#e8d8b8" stroke-width="7"/>':'<circle r="8" fill="#e8d8b8"/>')+'</g></g>'}
function knight(x,y,s,flip,dl,cross){return '<g '+d(dl||0)+'>'+horseman(x,y,s,"#e8e0d0","#f3efe6","#9a9aa2",flip,0)+(cross?'<g transform="translate('+x+' '+(y-116*s)+') scale('+(flip?-s:s)+' '+s+')"><path d="M-14-6h20M-4-16v20" stroke="'+ROM+'" stroke-width="7"/></g>':'')+'</g>'}
function drakkar(x,y,s,dl,cls){return '<g '+d(dl||0)+'><g class="'+(cls||'rock')+'"><g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-260-20q20 70 260 70t260-70l-40 10q-220 40-440 0z" fill="#6b4a2a" stroke="#3b2414" stroke-width="6"/><path d="M-260-20q-30-60 10-90 10 30-10 50M260-20q30-60-10-90-10 30 10 50" fill="none" stroke="#6b4a2a" stroke-width="16" stroke-linecap="round"/><path d="M0-20v-260" stroke="#3b2414" stroke-width="12"/><path d="M-120-250h240v190h-240z" fill="#b5302a"/><path d="M-120-210h240M-120-150h240M-120-90h240" stroke="#f3e3c3" stroke-width="14"/>'+[-200,-130,-60,10,80,150,220].map(function(sx){return '<circle cx="'+sx+'" cy="-14" r="22" fill="'+(sx%20?"#c9a24a":"#2f5fb8")+'" stroke="#3b2414" stroke-width="4"/>'}).join("")+'</g></g></g>'}
function sea(y,col){return '<path d="M0 '+y+'h1600v'+(900-y)+'H0z" fill="'+(col||"#1f5a86")+'"/><g class="wv"><path d="M0 '+(y+30)+'q60-20 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0" stroke="#ffffff" stroke-opacity=".35" stroke-width="5" fill="none"/><path d="M40 '+(y+90)+'q60-20 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0" stroke="#ffffff" stroke-opacity=".25" stroke-width="5" fill="none"/></g>'}
function cathedral(x,y,s,col,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-180" y="-260" width="360" height="260" fill="'+(col||"#b8a888")+'" stroke="#6a5a3a" stroke-width="5"/><path d="M-200-260L0-380 200-260z" fill="#7a5a4a"/><rect x="-250" y="-460" width="90" height="460" fill="'+(col||"#b8a888")+'" stroke="#6a5a3a" stroke-width="5"/><rect x="160" y="-460" width="90" height="460" fill="'+(col||"#b8a888")+'" stroke="#6a5a3a" stroke-width="5"/><path d="M-260-460l55-90 55 90zM150-460l55-90 55 90z" fill="#7a5a4a"/><circle cy="-190" r="50" fill="#3a5a9a" stroke="#6a5a3a" stroke-width="6"/><path d="M0-240v100M-50-190h100" stroke="#e8c86a" stroke-width="5"/><path d="M-50 0v-90q50-60 100 0v90z" fill="#3a2414"/><path d="M0-380v-60M-22-420h44" stroke="'+GOLD+'" stroke-width="8"/></g>'}
function pagoda(x,y,s,dl){var t="";for(var i=0;i<4;i++){var w=240-i*44,yy=-i*90;t+='<rect x="'+(-w/2+30)+'" y="'+(yy-70)+'" width="'+(w-60)+'" height="70" fill="#c0392b"/><path d="M'+(-w/2-24)+' '+(yy-64)+'Q0 '+(yy-112)+' '+(w/2+24)+' '+(yy-64)+'l-30 -18Q0 '+(yy-140)+' '+(-w/2+6)+' '+(yy-82)+'z" fill="#2a2a32"/>'}return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')">'+t+'<path d="M0-430v-60" stroke="'+GOLD+'" stroke-width="8"/></g>'}
function junk(x,y,s,dl,cls){var sails="";[-170,-40,90].forEach(function(sx,i){var h=[230,290,210][i];sails+='<path d="M'+sx+' -40v-'+h+'h'+(i==1?110:90)+'q-20 '+(h/2)+' 0 '+h+'z" fill="#c8553d" stroke="#5a2a1a" stroke-width="4"/>';for(var k=1;k<5;k++)sails+='<path d="M'+sx+' '+(-40-h*k/5)+'h'+(i==1?100:82)+'" stroke="#5a2a1a" stroke-width="3"/>'});
 return '<g '+d(dl||0)+'><g class="'+(cls||'rock')+'"><g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-280-40h560l-60 80h-440z" fill="#6b4a2a" stroke="#3b2414" stroke-width="6"/>'+sails+'</g></g></g>'}
function samurai(x,y,s,flip,dl,col){col=col||JAP;return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><path d="M-16 0l-4-70M16 0l4-70" stroke="#2a2a32" stroke-width="18" stroke-linecap="round"/><path d="M-50-60q0-90 50-100 50 10 50 100z" fill="'+col+'"/><path d="M-50-60h100v-20h-100zM-50-100h100v-16h-100z" fill="#2a2a32" opacity=".55"/><path d="M-60-150h120l-20 30h-80z" fill="#2a2a32"/><path d="M30-130l120-90" stroke="#d8d8e0" stroke-width="8" stroke-linecap="round"/><path d="M22-124l22-18" stroke="#2a2a32" stroke-width="12" stroke-linecap="round"/><circle cy="-186" r="26" fill="#e8c09a"/><path d="M-34-196q34-50 68 0l10-6q-44-62-88 0z" fill="#2a2a32"/><path d="M-30-212l-20-30M30-212l20-30" stroke="'+GOLD+'" stroke-width="6"/><circle cx="10" cy="-188" r="3" fill="#1a0f08"/></g></g>'}
function sakura(x,y,s){var p="";for(var i=0;i<26;i++){var a=i*2.4,r=40+(i*17)%70;p+='<circle cx="'+(Math.cos(a)*r).toFixed(0)+'" cy="'+(-140+Math.sin(a)*r*.6).toFixed(0)+'" r="'+(20+i%3*6)+'" fill="'+(i%3?"#f7c6d4":"#f3a6bd")+'"/>'}return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0q-10-60 10-120M10-100q40-20 70-30M6-80q-40-20-70-20" stroke="#5a3a2a" stroke-width="16" fill="none" stroke-linecap="round"/><g class="sw" style="transform-origin:0 -120px">'+p+'</g></g>'}
function mayapyr(x,y,s,dl){var st="";for(var i=0;i<7;i++){var w=620-i*76;st+='<rect x="'+(-w/2)+'" y="'+(-(i+1)*52)+'" width="'+w+'" height="52" fill="'+(i%2?"#a89a7a":"#b8aa88")+'" stroke="#6a5a3a" stroke-width="3"/>'}
 return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')">'+st+'<path d="M-40 0v-364h80v364z" fill="#8a7a5a"/>'+[0,1,2,3,4,5,6].map(function(i){return '<path d="M-40 '+(-i*52-26)+'h80" stroke="#6a5a3a" stroke-width="3"/>'}).join("")+'<rect x="-90" y="-460" width="180" height="96" fill="#9a8a6a" stroke="#6a5a3a" stroke-width="4"/><rect x="-30" y="-430" width="60" height="66" fill="#2a1a10"/></g>'}
function llama(x,y,s,flip){return '<g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob"><path d="M-60 0v-50q0-30 30-34h60q16-4 18-40v-50q4-18 18-14l10 12-8 6v90q0 30-20 44v36h-14v-30h-60v30h-14v-30h-12z" fill="#e8dcc8" stroke="#8a7a5a" stroke-width="3"/><path d="M48-190l6-22 8 20" fill="#e8dcc8" stroke="#8a7a5a" stroke-width="3"/><circle cx="60" cy="-170" r="3" fill="#1a0f08"/><path d="M-30-84h60v20h-60z" fill="#c0392b"/></g></g>'}
function yurt(x,y,s,col,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><path d="M-130 0v-80q130-90 260 0v80z" fill="'+(col||"#e8e0d0")+'" stroke="#8a7a5a" stroke-width="5"/><path d="M-130-80q130-40 260 0" fill="none" stroke="#b5302a" stroke-width="10"/><path d="M-130-30h260" stroke="#b5302a" stroke-width="6"/><path d="M-26 0v-60h52v60z" fill="#8a3a1a"/><path d="M-20-120q20-20 40 0" stroke="#8a7a5a" stroke-width="5" fill="none"/></g>'}
function books(x,y,s,dl){var b="",cols=["#b5302a","#2f5fb8","#2f8a5a","#c9a24a","#7a3a8a","#8a5a33"];for(var i=0;i<14;i++)b+='<rect x="'+(i*30)+'" y="'+(-120-(i*37)%40)+'" width="26" height="'+(120+(i*37)%40)+'" fill="'+cols[i%6]+'" stroke="#2a1a10" stroke-width="2"/><path d="M'+(i*30+5)+' '+(-90-(i*37)%40)+'h16" stroke="'+GOLD+'" stroke-width="3"/>';
 return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')">'+b+'</g>'}
function shelves(x,y,w,rows,dl){var r="";for(var k=0;k<rows;k++)r+=books(x+20,y-k*150-14,1,0)+books(x+w/2,y-k*150-14,1,0)+'<rect x="'+x+'" y="'+(y-k*150-14)+'" width="'+w+'" height="14" fill="#5a3a24"/>';return '<g '+d(dl||0)+'><rect x="'+x+'" y="'+(y-rows*150)+'" width="'+w+'" height="'+(rows*150)+'" fill="#3a2414"/>'+r+'</g>'}
function scholar(x,y,s,robe,dl){return '<g '+d(dl||0)+'>'+person(x,y,s,robe||"#2f5f8a","#f3ead8",0)+'<path transform="translate('+x+' '+(y+20*s)+') scale('+s+')" d="M-30-6q30-30 60 0" fill="#f3ead8" stroke="#c8b898" stroke-width="3"/></g>'}
function star5(x,y,r,col){var p="";for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?"L":"M")+(x+Math.cos(a)*rr).toFixed(1)+" "+(y+Math.sin(a)*rr).toFixed(1)}return '<path d="'+p+'Z" fill="'+col+'"/>'}

/* =============== 1. Падение Рима (тема 1) =============== */
var R1W=[[-9,43.5],[-1.5,46],[-4.5,48.5],[2,51],[6,51.7],[7.5,47.5],[13,47.8],[16.5,46.5],[19.5,45],[19.5,42],[16,40],[15.5,38],[12,37.5],[11,37],[10.5,33.5],[3,36.5],[-6,35.5],[-9,37]],
    R1E=[[19.5,45],[23,44.8],[28,44.5],[29,41.5],[33,42],[41,41],[41.5,38],[40,36],[36.5,33],[35,30],[34,28],[32.5,24],[31,24],[29,30.8],[25,31.8],[20,32],[20.5,39],[19.5,42]],
    R1B=[[-5.5,50],[1.5,51],[1.7,52.8],[0,54],[-3,55],[-3.5,53]];
F.rim476=function(host,fd){
 var S=[
  {svg:A(SK("#5a7a8a","#d8c8a0")+ground(640,"#5a7a3a","#4a6a2a")+tree(120,700,1.6,"#2f5a2a")+tree(260,660,1.3,"#3a6a32")+tree(1440,680,1.7,"#2f5a2a")+tree(1320,650,1.2,"#3a6a32")+
   '<path d="M0 760q400-30 800 0t800 0v40q-400-30-800 0t-800 0z" fill="#4a8ab0"/>'+hut(520,700,.9,.2)+hut(900,690,1,.4)+
   warrior(700,820,.9,"#6b4a2a","#8a6a44",0,.6,"spear")+warrior(1080,830,.9,"#8a5a33","#8a6a44",1,.8,"spear")+person(820,560,.8,"#a06a3a","#c88a3a",1)+
   T(800,250,"Германцы у Рейна и Эльбы",46,"#3b2414",.8)+T(800,320,"Земледелие, охота, народное собрание",32,"#3b2414",1.3),"Германские племена")},
  {svg:map([-12,25,45,58],function(k){return reg(R1W,ROM,k,.2,.55)+reg(R1B,ROM,k,.3,.4)+reg(R1E,BYZ,k,.9,.55)+
   lbl("ЗАПАДНАЯ",[2,43],k,34,PAPER,1)+lbl("Римская империя",[2,41],k,26,PAPER,1.1)+lbl("ВОСТОЧНАЯ",[33,38],k,34,PAPER,1.4)+lbl("Римская империя",[33,36],k,26,PAPER,1.5)+
   city("Рим",k,1.2,"b",26)+city("Константинополь",k,1.6,"t",26)},"395 год: раздел империи")},
  {svg:map([-12,25,62,60],function(k){return reg(R1W,ROM,k,.1,.35)+reg(R1E,BYZ,k,.1,.35)+
   arrow([60,49],[34,47.5],k,"#5a4a6a",.4,.08,1.3)+lbl("ГУННЫ",[52,51.5],k,32,PAPER,.6)+
   arrow([30,47],[18,43],k,GER,1.2,.15,1.1)+lbl("ВЕСТГОТЫ",[23,46.5],k,24,PAPER,1.4)+arrow([16,43],[11,42],k,GER,1.8,-.2,1)+
   arrow([9,52],[-3,40],k,"#8a5a33",2.2,.2,1)+lbl("ВАНДАЛЫ",[0,46],k,24,PAPER,2.4)+arrow([-4,38.5],[9.5,36.5],k,"#8a5a33",2.8,.25,1)+
   arrow([8,55],[-1,53],k,SAX,3,.2,1)+lbl("АНГЛОСАКСЫ",[5,56.8],k,22,PAPER,3.2)+city("Рим",k,.5,"b",24)},"Великое переселение народов")},
  {svg:A(SK("#3a1a14","#c8603a")+columns(6,300,700,"#d8c8a8")+'<rect x="60" y="260" width="1480" height="44" fill="#c8b898"/><path d="M40 262L800 150 1560 262z" fill="#b8a888"/>'+
   ground(700,"#6a4a3a","#4a3a2a")+fire(300,700,1.1)+fire(1300,700,1)+smoke(260,420,1.4,.3)+smoke(1380,400,1.2,.8)+
   [0,1,2,3,4].map(function(i){return warrior(420+i*190,840+(i%2)*20,.75,["#6b4a2a","#8a5a33","#5a4a3a"][i%3],"#8a8a92",i%2,.4+i*.12,"sword")}).join("")+
   T(800,250,"410 год · Аларих в Риме",48,"#ffe6b0",1)+T(800,330,"«Вечный город» грабят три дня",34,"#ffe6b0",1.5),"Взятие Рима")},
  {svg:A(SK("#3a2a3a","#7a5a4a")+columns(5,220,760,"#8a7a6a")+'<rect y="760" width="1600" height="140" fill="#4a3a2e"/>'+throne(800,760,1.1)+
   person(800,500,1.1,"#7a1a2a","#f3ead8",.2)+'<g class="ap" style="animation-delay:1.2s">'+crown(1110,420,2.2)+'</g>'+
   person(1110,520,1.6,"#6b4a2a","#c9a24a",.8)+person(480,560,1.3,"#5a4a3a","#8a6a44",1)+
   T(800,190,"476 год",56,"#ffe6b0",1.4)+T(800,860,"Одоакр свергает Ромула Августула",36,"#ffe6b0",1.8),"Конец Западной Римской империи")}
 ];
 return F._player(host,S,fd,"rim476")};

/* =============== 2. Карл Великий (темы 2–3) =============== */
var KE=[[-1.8,43.3],[-1.5,47],[-4.5,48.5],[1.5,50.8],[4.5,53],[8,54.6],[11,54],[13,52.5],[14.5,50],[16,48.5],[16,46.5],[14,45.5],[13.8,43],[12.5,41.5],[10.5,43],[8.5,44.2],[7,43.7],[3,43.3],[3,42.2],[1.5,41.2],[0.5,42.5]],
    KW=[[-1.8,43.3],[-1.5,47],[-4.5,48.5],[1.5,50.8],[3.5,51.2],[4.5,50],[4.8,47],[4.8,44],[3,43.3],[3,42.2],[1.5,41.2],[0.5,42.5]],
    KM=[[3.5,51.2],[4.5,53],[7,53.5],[7,50],[8,47.5],[7.5,46],[13.5,46],[14,45.5],[13.8,43],[12.5,41.5],[10.5,43],[8.5,44.2],[7,43.7],[4.8,44],[4.8,47],[4.5,50]],
    KO=[[7,53.5],[8,54.6],[11,54],[13,52.5],[14.5,50],[16,48.5],[16,46.5],[13.5,46],[7.5,46],[8,47.5],[7,50]];
F.karl800=function(host,fd){
 var S=[
  {svg:A(SK("#7a8aa0","#e8d0a0")+ground(660,"#7a8a4a","#5a6a3a")+banner(420,620,FRK)+banner(1180,620,ROM,1)+
   [0,1,2].map(function(i){return shieldman(220+i*160,840+(i%2)*20,1.15,FRK,0,.2+i*.15)}).join("")+[0,1,2].map(function(i){return shieldman(1380-i*160,840+(i%2)*20,1.15,ROM,1,.5+i*.15)}).join("")+
   T(800,250,"486 год · Суассон",48,"#3b2414",1)+T(800,320,"Хлодвиг основывает королевство франков",32,"#3b2414",1.4),"Хлодвиг")},
  {svg:A(SK("#8a5a3a","#f0c080")+ground(660,"#9a8a5a","#7a6a3a")+smoke(800,360,1.4,.6)+
   horseman(330,820,.95,"#5a3a24",FRK,"#9a9aa2",0,.2)+horseman(560,860,.9,"#3b2414",FRK,"#9a9aa2",0,.4)+
   horseman(1260,820,.95,"#c8b898",ARB,"#f3ead8",1,.6)+horseman(1040,860,.9,"#a88a5a",ARB,"#f3ead8",1,.8)+
   T(800,250,"732 год · Пуатье",48,"#3b2414",1)+T(800,320,"Карл «Мартелл» — «Молот»",36,"#3b2414",1.4),"Битва при Пуатье")},
  {svg:map([-10,38,22,57],function(k){return reg(KE,FRK,k,.2,.5)+arrow([6,50.5],[0,42.3],k,GOLD,.8,.15,1)+lbl("Испанская марка",[1,40.8],k,22,PAPER,1.2)+
   arrow([6.5,50.8],[10,53],k,GOLD,1.4,-.2,1)+lbl("Саксы",[12.6,53.6],k,24,PAPER,1.6)+arrow([7,49.5],[11,44.6],k,GOLD,2,.15,1)+lbl("Лангобарды",[13.2,44.8],k,22,PAPER,2.2)+
   city("Ахен",k,.6,"t",26)+city("Рим",k,2.4,"b",24)+city("Париж",k,.8,"l",24)},"53 похода Карла Великого")},
  {svg:A(SK("#2a1e2a","#5a3a3a")+columns(6,200,760,"#7a6a5a")+'<rect y="760" width="1600" height="140" fill="#3a2a22"/><path d="M500 760V420q300-200 600 0v340" fill="#4a3a3a" stroke="'+GOLD+'" stroke-width="6"/>'+
   '<g class="pl"><circle cx="800" cy="330" r="70" fill="#ffe6a0" opacity=".25"/></g>'+person(980,560,1.4,"#f3efe6","#f3efe6",.3)+
   '<g transform="translate(720 690) scale(1.4)" class="ap" style="animation-delay:.6s"><path d="M-40 70q0-80 40-90 40 10 40 90z" fill="#7a1a2a"/><circle cy="-34" r="26" fill="#e3b88a"/><path d="M-24-44q24-24 48 0" fill="#8a6a44"/></g>'+
   '<g class="ap" style="animation-delay:1.4s">'+crown(720,604,2.4)+'</g>'+
   T(800,190,"Рождество 800 года",48,"#ffe6b0",1)+T(800,860,"Папа Лев III венчает Карла императорской короной",32,"#ffe6b0",1.8),"Император Запада")},
  {svg:map([-10,38,22,57],function(k){return reg(KW,"#2f5fb8",k,.2,.6)+reg(KM,GER,k,.8,.6)+reg(KO,ROM,k,1.4,.6)+
   lbl("Франция",[1,46.5],k,32,PAPER,.6)+lbl("Срединное",[10.5,44.6],k,26,PAPER,1.2)+lbl("Германия",[11.5,50.5],k,32,PAPER,1.8)+city("Верден",k,2.2,"r",26)},"843 год: Верденский договор")}
 ];
 return F._player(host,S,fd,"karl800")};

/* =============== 3. От Британии к Англии (тема 4) =============== */
F.gastings=function(host,fd){
 var S=[
  {svg:map([-12,47,16,60],function(k){return arrow([9.5,54.5],[1,52.6],k,GER,.3,-.15,1.2)+arrow([9,56.5],[0,54.5],k,SAX,.9,-.1,1.2)+arrow([8.5,53],[1,51.3],k,"#8a5a33",1.5,.15,1.1)+
   lbl("АНГЛЫ",[11,56.3],k,26,PAPER,.5)+lbl("САКСЫ",[11,53.5],k,26,PAPER,1.1)+lbl("ЮТЫ",[10.5,57.8],k,24,PAPER,1.6)+lbl("БРИТТЫ",[-4,52.3],k,26,"#ffd8a0",2)+city("Лондон",k,2.4,"b",24)},"Англосаксы приходят в Британию")},
  {svg:A(SK("#1e2a3a","#4a3a4a")+'<rect y="700" width="1600" height="200" fill="#3a2a22"/><g class="pl"><circle cx="800" cy="300" r="160" fill="#ffd27a" opacity=".12"/></g>'+
   '<ellipse cx="800" cy="680" rx="420" ry="120" fill="#6b4a2a" stroke="'+GOLD+'" stroke-width="6"/>'+
   [0,1,2,3,4,5,6,7].map(function(i){var a=Math.PI+i*Math.PI/7,x=800+Math.cos(a)*470,y=630+Math.sin(a)*90;return person(x,y-70,.8,["#2f5fb8","#b5302a","#2f8a5a","#7a3a8a"][i%4],"#9a9aa2",.2+i*.12)}).join("")+
   '<g class="ap" style="animation-delay:1.2s">'+crown(800,420,1.4)+'</g>'+T(800,220,"Легенда о короле Артуре",46,"#ffe6b0",1)+T(800,860,"24 рыцаря за Круглым столом — все равны",32,"#ffe6b0",1.6),"Король Артур")},
  {svg:A(SK("#4a3a4a","#c87a5a")+wall(980,480,620,220,"#8a7a6a",0)+tower(1100,700,90,330,"#7a6a5a")+fire(1250,480,1)+fire(1450,500,.8)+smoke(1300,300,1.3,.4)+
   sea(700,"#2a4a6a")+drakkar(420,740,.9,.3)+drakkar(820,780,.7,.8,"rock")+
   T(560,260,"842 год",48,"#ffe6b0",1)+T(560,330,"Викинги сжигают Лондон",34,"#ffe6b0",1.4),"Норманны")},
  {svg:A(SK("#7aa0c0","#e8e0c0")+ground(640,"#6a8a4a","#5a7a3a")+wall(900,470,500,180,"#a89a7a",.2)+tower(960,650,80,280,"#988a6a")+tower(1340,650,80,280,"#988a6a")+banner(1150,470,"#b5302a")+
   '<path d="M0 700h1600v200H0z" fill="#3a6a9a"/>'+drakkar(330,770,.6,.6)+king(600,520,1.2,"#2f5f8a",.4)+scroll(600,820,260,"879",1)+
   T(800,240,"Альфред Великий",48,"#3b2414",1)+T(800,310,"Крепости, флот, школы и хроника",32,"#3b2414",1.4),"Защита Англии")},
  {svg:A(SK("#6a7a8a","#d8c8a8")+ground(620,"#7a8a4a","#5a6a3a")+
   [0,1,2,3].map(function(i){return shieldman(1000+i*130,800+(i%2)*24,.85,"#b5302a",1,.2+i*.12)}).join("")+
   horseman(300,800,.95,"#3b2414","#2f5fb8","#9a9aa2",0,.5)+horseman(560,850,.9,"#5a3a24","#c9a24a","#9a9aa2",0,.8)+arrowsRain(300,300,1100,620,14,"#3b2414")+
   T(800,250,"1066 год · Гастингс",48,"#3b2414",1.2)+T(800,320,"Вильгельм Завоеватель становится королём",32,"#3b2414",1.6),"Нормандское завоевание")}
 ];
 return F._player(host,S,fd,"gastings")};

/* =============== 4. Византия (тема 6) =============== */
var BJ=[[19.5,45],[28,44.5],[29,41.5],[33,42],[41,41],[41.5,38],[40,36],[36.5,33],[35,30],[34,28],[32.5,24],[31,24],[29,30.8],[25,31.8],[20,32],[20.5,39],[19.5,42]],
    BW=[[7,46],[13.5,46],[19.5,45],[19.5,42],[16,40],[15.5,38],[12,37.5],[8,39],[7.5,44]],BA=[[2,36.8],[10,37.5],[11.5,33],[19,30.5],[20,32],[15,32.5],[10,33.5],[3,35.5]];
function sofia(x,y,s,dl){var win="";for(var i=0;i<20;i++){var a=Math.PI+i*Math.PI/19;win+='<rect x="'+(Math.cos(a)*150-5).toFixed(0)+'" y="'+(-300+Math.sin(a)*80-12).toFixed(0)+'" width="10" height="22" rx="4" fill="#ffe6a0"/>'}
 return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-360" y="-220" width="720" height="220" fill="#c8a882" stroke="#8a6a4a" stroke-width="5"/><path d="M-360-220q90-90 180 0M180-220q90-90 180 0" fill="#b8987a" stroke="#8a6a4a" stroke-width="5"/><rect x="-200" y="-300" width="400" height="80" fill="#c8a882" stroke="#8a6a4a" stroke-width="5"/><path d="M-170-300q170-200 340 0z" fill="#9aa4b8" stroke="#6a7488" stroke-width="6"/>'+win+'<path d="M0-400v-40M-16-426h32" stroke="'+GOLD+'" stroke-width="6"/>'+[-280,-140,140,280].map(function(px){return '<path d="M'+(px-26)+' 0v-120q26-40 52 0v120z" fill="#3a2414"/>'}).join("")+'</g>'}
F.vizantiya=function(host,fd){
 var S=[
  {svg:map([0,22,48,50],function(k){return reg(BJ,BYZ,k,.2,.6)+lbl("ВИЗАНТИЯ",[31,38.5],k,38,PAPER,.8)+lbl("Восточная Римская империя",[31,36.4],k,22,PAPER,1)+city("Константинополь",k,1.2,"t",26)+city("Александрия",k,1.6,"b",22)},"395 год")},
  {svg:A(SK("#5a8ab0","#f0d8a0")+sun(1300,200,60)+'<path d="M0 520q300-40 560-10l40 380H0z" fill="#b89a6a"/><path d="M1040 520q300-30 560-10v390h-600z" fill="#b89a6a"/>'+
   sea(600,"#2a6a9a")+boat(800,700,.8,.3)+boat(1100,760,.6,.7)+camel(120,590,2.6)+camel(300,596,2.4)+camel(1200,590,2.5,"#5a3a24")+
   '<g class="ap" style="animation-delay:1s">'+dome(470,520,80,"#8a9aa8",0)+dome(1470,520,70,"#8a9aa8",0)+'</g>'+
   T(800,250,"«Золотой мост» между Азией и Европой",42,"#3b2414",1.2)+T(800,320,"Шёлк, пряности, золотая номисма",32,"#3b2414",1.6),"Константинополь")},
  {svg:A(SK("#2a1e30","#5a3a4a")+columns(6,200,760,"#6a5a7a")+'<rect y="760" width="1600" height="140" fill="#3a2a32"/>'+throne(800,760,1.1,"#5a2a6a")+king(800,500,1.15,"#6a2a7a",.3)+
   person(430,560,1.2,"#3a5a8a","#f3ead8",.7)+person(1170,560,1.2,"#8a3a2a","#c9a24a",.9)+paper(230,640,170,110,"Законы",1.2)+
   T(800,190,"527 год · Юстиниан I",48,"#ffe6b0",1)+T(800,860,"Свод законов и мечта о Римской империи",32,"#ffe6b0",1.6),"«Золотой век»")},
  {svg:A(SK("#e0a070","#ffe8c0")+sun(260,220,60)+'<path d="M0 780q400-20 800 0t800 0v120H0z" fill="#8a7a5a"/>'+sofia(800,760,1.25,.2)+
   T(800,845,"Святая София · 537 год · купол 31,5 м",36,"#3b2414",1.4),"Чудо архитектуры")},
  {svg:A(SK("#3a3a5a","#c87a5a")+'<path d="M0 520h1600v380H0z" fill="#7a6a5a"/>'+wall(0,480,1600,240,"#a8906a",0)+tower(200,720,100,360,"#988060")+tower(800,720,110,380,"#988060")+tower(1400,720,100,360,"#988060")+
   [0,1,2,3].map(function(i){return horseman(160+i*150,850,.6,"#3b2414","#5a4a6a","#555",0,.4+i*.1)}).join("")+
   person(1150,620,.8,"#6a2a7a","#f3ead8",.9)+person(1290,620,.8,"#2f5f8a","#c9a24a",1.1)+scroll(1220,540,200,"Мир",1.4)+
   T(800,250,"Враги у стен",48,"#ffe6b0",.8)+T(800,320,"Империю спасают стены и дипломатия",34,"#ffe6b0",1.6),"Тысяча лет Византии")}
 ];
 return F._player(host,S,fd,"vizantiya")};

/* =============== 5. Арабский халифат (тема 9) =============== */
var AR=[[35,28],[38,21],[43,15],[45,12.8],[55,17],[59,22.5],[56,24],[52,24.5],[50,26],[48,29],[39,32]],
    AR2=[[25,31.5],[32,31.5],[35,36.5],[37.5,37],[42,37.5],[44,39.5],[47,39],[50,38],[53,38.5],[56,38.2],[60,37],[61,31],[58,27],[56,26],[52,27],[48,30],[39,32],[35,28],[34,27],[32,22],[25,22]],
    AR3=[[-9,43.5],[-1.5,43.3],[3,42.2],[3,39],[-0.5,38],[-2,36.7],[-6,36],[-6,35.5],[-1,35],[10,37],[11,33],[20,31],[25,31.5],[25,29],[10,29],[-10,29],[-17,21],[-12,28],[-10,35],[-9,37]],
    AR4=[[60,37],[62,40],[64,42.5],[68,42],[71,42],[73,40.5],[72,38],[71,36],[68,33],[67,30],[66,25.5],[62,25.2],[61,31]];
F.xalifat=function(host,fd){
 var S=[
  {svg:A(SK("#e0a060","#ffe0b0")+sun(1300,220,70)+'<path d="M0 700q400-40 800-10t800 10v200H0z" fill="#d8b87a"/>'+
   '<g '+d(.2)+'><rect x="560" y="520" width="480" height="200" fill="#e8d8b8" stroke="#a88a5a" stroke-width="5"/></g>'+dome(800,520,120,"#2f8a5a",.4)+minaret(500,720,320,.6)+minaret(1100,720,320,.7)+
   tree(200,720,1.4,"#3f7a3a")+tree(1420,720,1.3,"#3f7a3a")+camel(160,760,2.4)+
   T(800,250,"632 год · Медина",48,"#3b2414",1)+T(800,320,"Праведные халифы объединяют арабов",32,"#3b2414",1.4),"Начало халифата")},
  {svg:map([18,8,72,46],function(k){return reg(AR,ARB,k,.1,.7)+arrow([40,26],[36.5,33.3],k,GOLD,.6,-.15,1)+arrow([38,24],[30,30],k,GOLD,1.2,.15,1)+arrow([44,27],[51,33],k,GOLD,1.8,.1,1)+
   reg(AR2,ARB,k,2.2,.4)+lbl("Сирия",[38,35.5],k,24,PAPER,1)+lbl("Египет",[29,27],k,24,PAPER,1.5)+lbl("Иран",[54,33],k,26,PAPER,2)+city("Медина",k,.3,"l",22)+city("Дамаск",k,1,"r",22)},"Сирия, Египет, Иран")},
  {svg:map([-14,24,74,48],function(k){return reg(AR,ARB,k,0,.6)+reg(AR2,ARB,k,0,.45)+reg(AR3,ARB,k,.4,.4)+reg(AR4,ARB,k,.9,.4)+
   arrow([-5,35.6],[-4,40],k,GOLD,1.2,-.1,1)+lbl("711 · Тарик",[-8,41.8],k,22,PAPER,1.4)+
   '<g class="ap" style="animation-delay:2s">'+lbl("✕ Пуатье 732",[0.3,46.6],k,22,"#ffd8a0",2)+'</g>'+lbl("Мавераннахр",[66,40.8],k,22,PAPER,1.6)+city("Кордова",k,1.6,"b",20)+city("Самарканд",k,1.8,"b",20)},"От Испании до Инда")},
  {svg:A(SK("#0e1838","#3a2a5a")+stars(60,500)+moon(1350,180,50)+'<ellipse cx="800" cy="760" rx="640" ry="150" fill="#c8a878" stroke="#8a6a4a" stroke-width="6"/><ellipse cx="800" cy="740" rx="560" ry="120" fill="#e8d0a0"/>'+
   dome(800,700,150,"#2f6a8a",.3)+minaret(540,720,300,.6)+minaret(1060,720,300,.7)+dome(400,740,60,"#2f8a5a",.8)+dome(1200,740,60,"#2f8a5a",.9)+
   T(800,250,"Багдад — «Божий дар»",48,"#ffe6b0",1)+T(800,320,"Столица Аббасидов, Харун ар-Рашид",32,"#ffe6b0",1.4),"Расцвет")},
  {svg:A(SK("#3a1a1a","#c8603a")+'<path d="M0 640q400-30 800 0t800 0v260H0z" fill="#4a3a2a"/>'+dome(400,600,110,"#5a5a6a",0)+minaret(650,600,260,0)+fire(400,600,1)+fire(1100,620,.9)+smoke(1350,420,1.3,.3)+
   '<path d="M0 720q400-20 800 0t800 0v80q-400-20-800 0t-800 0z" fill="#1a1a2a"/>'+[0,1,2,3,4,5].map(function(i){return '<rect class="drop" style="animation-delay:'+(i*.4)+'s" x="'+(200+i*230)+'" y="700" width="40" height="30" fill="'+["#b5302a","#2f5fb8","#c9a24a"][i%3]+'" transform="rotate('+(i*17-30)+' '+(220+i*230)+' 715)"/>'}).join("")+
   horseman(1300,860,.8,"#3b2414",MOG,"#555",1,.6)+T(800,250,"1258 год · Хулагу",48,"#ffe6b0",1)+T(800,320,"Тигр темнеет от чернил книг",34,"#ffe6b0",1.5),"Конец халифата")}
 ];
 return F._player(host,S,fd,"xalifat")};

/* =============== 6. Монголы (тема 11) =============== */
F.chingiz=function(host,fd){
 var S=[
  {svg:A(SK("#6a9ac0","#e8e0b8")+sun(1300,190,60)+'<path d="M0 520q300-60 600-20t500-30 500 20v410H0z" fill="#9ab06a"/><path d="M0 640q400-30 800 0t800 0v260H0z" fill="#8aa05a"/>'+
   yurt(380,700,1,"#e8e0d0",.2)+yurt(700,660,.8,"#d8d0c0",.4)+yurt(1180,700,1.1,"#e8e0d0",.6)+
   horseman(300,860,.7,"#5a3a24",MOG,"#555",0,.8)+horseman(1000,880,.6,"#8a6a44",MOG,"#555",1,1)+
   T(800,250,"Монгольская степь · XII век",46,"#3b2414",1)+T(800,320,"Айлы, нойоны, кочевья",32,"#3b2414",1.4),"Кочевники")},
  {svg:A(SK("#5a7aa0","#e8d8b0")+ground(640,"#9ab06a","#8aa05a")+yurt(800,640,1.8,"#f3efe6",.2)+banner(520,640,"#2a2a32")+banner(1080,640,"#2a2a32",1)+
   crowd(160,1440,770,14,.7,.4)+'<g class="ap" style="animation-delay:1.2s"><rect x="700" y="690" width="200" height="30" fill="#f3efe6" stroke="#8a7a5a" stroke-width="3"/></g>'+person(800,560,1.1,MOG,"#555",1.4)+
   T(800,250,"1206 год · курултай на Ононе",44,"#3b2414",1)+T(800,320,"Темучин становится Чингисханом",34,"#3b2414",1.6),"Великий хан")},
  {svg:A(SK("#8a6a4a","#e8c890")+ground(600,"#a89a6a","#8a7a4a")+smoke(1200,350,1.6,.3)+
   [0,1,2,3,4,5].map(function(i){return horseman(160+i*230+(i%2)*40,820+(i%3)*30,.72,["#3b2414","#5a3a24","#8a6a44"][i%3],MOG,"#555",0,.2+i*.15)}).join("")+arrowsRain(200,300,1400,560,16,"#3b2414")+
   T(800,250,"Десятки, сотни, тысячи, тумены",44,"#3b2414",1)+T(800,320,"Лучшая конница своего времени",32,"#3b2414",1.6),"Монгольское войско")},
  {svg:map([20,18,135,62],function(k){return reg([[88,49],[96,52],[108,52],[118,49],[120,45],[110,42],[100,42],[92,45]],MOG,k,.1,.7)+lbl("Монголия",[104,47],k,26,PAPER,.3)+
   arrow([110,43],[114,38],k,"#b5302a",.6,.15,1.2)+lbl("Китай",[110,33],k,24,PAPER,.9)+arrow([92,45],[62,41],k,"#b5302a",1.2,-.1,1.2)+lbl("Хорезм",[60,44],k,22,PAPER,1.5)+
   arrow([62,44],[38,50],k,"#b5302a",1.9,-.15,1.2)+lbl("Русь",[34,53],k,24,PAPER,2.2)+arrow([60,37],[45,33.5],k,"#b5302a",2.5,.15,1.2)+lbl("Багдад",[44,30.5],k,22,PAPER,2.8)+city("Каракорум",k,.4,"t",22)},"Завоевания монголов")},
  {svg:A(SK("#c88a4a","#ffe0a0")+sun(260,220,60)+ground(620,"#c8a86a","#a88a4a")+
   horseman(380,820,.9,"#3b2414",MOG,"#555",0,.2)+horseman(600,860,.85,"#5a3a24",MOG,"#555",0,.4)+
   horseman(1240,820,.9,"#e8e0d0","#c9a24a","#f3ead8",1,.6)+horseman(1020,860,.85,"#c8b898","#c9a24a","#f3ead8",1,.8)+banner(1420,640,"#c9a24a",1)+
   T(800,250,"1260 год · Айн-Джалут",48,"#3b2414",1)+T(800,320,"Мамлюки Кутуза останавливают монголов",32,"#3b2414",1.5),"Победитель монголов")}
 ];
 return F._player(host,S,fd,"chingiz")};

/* =============== 7. Япония (тема 15) =============== */
F.samuray=function(host,fd){
 var S=[
  {svg:map([118,24,150,46],function(k){return '<circle class="ap" style="animation-delay:.4s" cx="'+M.P([147,31])[0]+'" cy="'+M.P([147,31])[1]+'" r="'+(60*k)+'" fill="'+JAP+'"/>'+
   lbl("ЯПОНИЯ",[138,37],k,36,PAPER,.8)+lbl("Китай",[122,32],k,26,PAPER,1.2)+lbl("Корея",[127.5,36.5],k,22,PAPER,1.4)+city("Киото",k,1.6,"b",22)},"Страна восходящего солнца")},
  {svg:A(SK("#9ac0d8","#f0e8d0")+'<path d="M0 520q200-200 400-60 160-180 360-40 220-160 420 10 200-120 420 30v440H0z" fill="#6a8a9a" opacity=".6"/>'+
   '<path d="M0 640h1600v260H0z" fill="#8ab06a"/>'+[0,1,2,3].map(function(i){return '<path d="M0 '+(680+i*52)+'h1600" stroke="#6a9a5a" stroke-width="6"/>'}).join("")+
   pagoda(1200,640,.9,.3)+[0,1,2].map(function(i){return person(260+i*180,740,.7,"#4a6a8a","#c8b878",.5+i*.15)}).join("")+
   T(700,250,"Рис, чай и иероглифы",48,"#3b2414",1)+T(700,320,"Японцы учатся у Китая",32,"#3b2414",1.4),"Связи с Китаем")},
  {svg:A(SK("#2a1e22","#5a3a32")+columns(6,200,760,"#5a3a2a")+'<rect y="760" width="1600" height="140" fill="#3a2a22"/>'+throne(560,760,1,"#7a1a2a")+person(560,520,1.05,"#f3efe6","#2a2a32",.3)+
   '<g class="pl"><circle cx="560" cy="380" r="90" fill="#ffe6a0" opacity=".14"/></g>'+samurai(1050,820,1.4,1,.8)+
   T(800,190,"Микадо и сёгун",48,"#ffe6b0",1)+T(800,860,"Император почитается, а правит сёгун",32,"#ffe6b0",1.6),"Власть в Японии")},
  {svg:A(SK("#f0c0a0","#ffe8d8")+sun(1250,230,70)+'<path d="M0 700q400-30 800 0t800 0v200H0z" fill="#a8b88a"/>'+sakura(300,720,1.6)+sakura(1380,720,1.3)+samurai(800,820,1.6,0,.3)+
   T(800,250,"Кодекс бусидо",48,"#3b2414",1)+T(800,320,"Верность, мужество, долг дороже жизни",32,"#3b2414",1.5),"Самураи")},
  {svg:A(SK("#2a3040","#5a6a7a")+'<g class="rain">'+N.rainL()+'</g>'+'<path d="M0 560h1600v340H0z" fill="#1a3a5a"/>'+
   '<g class="wv"><path d="M0 600q100-60 200 0t200 0 200 0 200 0 200 0 200 0 200 0 200 0 200 0" stroke="#d8e8f0" stroke-width="8" fill="none" opacity=".6"/></g>'+
   '<g class="sink">'+junk(500,640,.6,0,"")+'</g><g class="sink" style="animation-delay:1s">'+junk(1000,680,.5,0,"")+'</g>'+
   '<path d="M1200 900V620q200-30 400-10v290z" fill="#4a5a3a"/>'+samurai(1380,800,.9,1,.6)+samurai(1500,810,.8,1,.9)+
   T(700,250,"Конец XIII века",48,"#ffe6b0",1)+T(700,320,"Буря и самураи спасают Японию",34,"#ffe6b0",1.5),"Монголы у берегов")}
 ];
 return F._player(host,S,fd,"samuray")};

/* =============== 8. Америка (тема 16) =============== */
F.amerika=function(host,fd){
 var S=[
  {svg:A(SK("#9ab8d0","#eef4f8")+'<path d="M0 560q300-60 600-30t500-20 500 30v360H0z" fill="#f3f6fa"/><path d="M0 700q500-30 1000 0t600-10v210H0z" fill="#dfe8f0"/>'+
   '<path d="M0 460l180-120 160 100 140-160 200 180V560H0z" fill="#c8d6e4"/><path d="M1100 470l160-150 140 110 200-120v250h-500z" fill="#c8d6e4"/>'+
   '<g class="snow">'+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return '<circle cx="'+(60+i*130)+'" cy="'+(i*37%200)+'" r="5" fill="#fff"/>'}).join("")+'</g>'+
   [0,1,2,3].map(function(i){return warrior(360+i*170,800+(i%2)*20,.8,["#7a5a3a","#6b4a2a","#8a6a44"][i%3],"#5a3a24",0,.3+i*.2,"spear")}).join("")+
   T(800,250,"Около 40 тысяч лет назад",46,"#2a3a4a",1)+T(800,320,"Люди из Азии переходят в Америку",34,"#2a3a4a",1.5),"Берингов пролив")},
  {svg:A(SK("#0e1838","#2a3a5a")+stars(70,520)+moon(1320,170,44)+'<path d="M0 760q400-30 800 0t800 0v140H0z" fill="#2f5a3a"/>'+tree(150,780,1.6,"#1f4a2a")+tree(1450,780,1.5,"#1f4a2a")+
   mayapyr(800,780,1.05,.2)+person(800,300,.7,"#c0392b","#2f8a5a",.8)+[0,1,2].map(function(i){return '<path class="twk" style="animation-delay:'+(i*.5)+'s" d="M800 250L'+(1000+i*120)+' '+(80+i*40)+'" stroke="#ffe6a0" stroke-width="2" stroke-dasharray="6 10"/>'}).join("")+
   T(800,880,"Майя: Чичен-Ица, точный календарь и ноль",34,"#ffe6b0",1.4),"Звездочёты майя")},
  {svg:A(SK("#7ab0d0","#f0e8c8")+'<path d="M0 480q300-60 600-20t400-30 600 10v460H0z" fill="#5a8a6a" opacity=".5"/>'+'<path d="M0 560h1600v340H0z" fill="#3a7aa0"/>'+
   [0,1,2,3,4].map(function(i){return '<rect class="ap" style="animation-delay:'+(.2+i*.15)+'s" x="'+(120+i*300)+'" y="'+(700+(i%2)*60)+'" width="220" height="40" rx="10" fill="#5a9a4a" stroke="#3a6a2a" stroke-width="4"/>'}).join("")+
   '<g '+d(.4)+'><rect x="620" y="500" width="360" height="120" fill="#c8b898"/></g>'+mayapyr(800,520,.45,.5)+'<path d="M0 540h620M980 540h620" stroke="#a89878" stroke-width="16"/>'+
   T(800,250,"Теночтитлан",48,"#3b2414",1)+T(800,320,"Город ацтеков на озере и «плавучие поля»",32,"#3b2414",1.5),"Ацтеки")},
  {svg:A(SK("#8ab0d8","#f0f0e0")+'<path d="M0 640L300 220 560 520 820 160 1100 500 1340 260 1600 560V900H0z" fill="#7a8a9a"/><path d="M300 220l60 80-80 20zM820 160l70 100-90 10z" fill="#f3f3f6"/>'+
   [0,1,2,3,4,5].map(function(i){return '<path d="M'+(i*40)+' '+(900-i*60)+'h'+(1600-i*80)+'" stroke="#6a8a3a" stroke-width="30"/><path d="M'+(i*40)+' '+(885-i*60)+'h'+(1600-i*80)+'" stroke="#9aa86a" stroke-width="6"/>'}).join("")+
   llama(500,640,1,0)+llama(1150,700,1.1,1)+person(800,600,.8,"#c0392b","#2a2a32",.6)+
   T(800,230,"Террасы инков в Андах",46,"#3b2414",1)+T(800,300,"Картофель и кукуруза на склонах гор",32,"#3b2414",1.5),"Инки")},
  {svg:A(SK("#e0b080","#fff0d8")+sun(1300,200,60)+'<path d="M0 560L260 300 520 520 820 260 1120 520 1380 320 1600 540V900H0z" fill="#8a9a7a"/>'+
   '<g '+d(.3)+'>'+[0,1,2].map(function(i){return '<rect x="'+(1080+i*70)+'" y="'+(470+i*10)+'" width="60" height="50" fill="#b8b098" stroke="#6a6a5a" stroke-width="3"/>'}).join("")+'</g>'+
   '<path d="M0 760q400-40 800-10t800 0v40q-400-30-800 0t-800 0z" fill="#c8b898"/>'+
   '<g class="run"><g transform="translate(0 0)">'+person(0,600,.8,"#c0392b","#2a2a32",0)+'<g transform="translate(36 680)"><path d="M0 0v40M8 0v34M16 0v44M24 0v30" stroke="#c9a24a" stroke-width="5"/><path d="M-4 0h32" stroke="#8a5a33" stroke-width="8"/></g></g></g>'+
   T(800,250,"Гонцы и кипу",48,"#3b2414",1)+T(800,320,"15 тысяч км дорог и «узелковое письмо»",32,"#3b2414",1.5),"Империя инков")}
 ];
 return F._player(host,S,fd,"amerika")};

/* =============== 9. Крестовые походы (тема 18) =============== */
F.salib=function(host,fd){
 var S=[
  {svg:A(SK("#7a9ac0","#f0e0c0")+cathedral(1250,700,.8,"#c8b898",.2)+ground(700,"#8a8a5a","#6a6a3a")+podium(560,700,.3)+person(560,520,1.1,"#f3efe6","#f3efe6",.5)+crowd(200,1100,770,12,.7,.7)+
   T(700,250,"1095 год · Клермон",48,"#3b2414",1)+T(700,320,"«Это воля Божья!»",40,"#b5302a",1.6),"Призыв Урбана II")},
  {svg:A(SK("#c8a070","#ffe8c0")+sun(1350,200,60)+ground(620,"#c8b07a","#a8904a")+
   [0,1,2,3].map(function(i){return knight(200+i*300,820+(i%2)*30,.8,0,.2+i*.2,true)}).join("")+banner(1450,620,ROM)+
   T(800,250,"На Восток!",52,"#3b2414",1)+T(800,320,"Рыцари, крестьяне, купцы — у каждого своя цель",30,"#3b2414",1.5),"Крестоносцы")},
  {svg:A(SK("#d89a60","#ffe8c0")+'<path d="M0 640h1600v260H0z" fill="#b8985a"/>'+wall(560,380,1040,320,"#c8a878",0)+tower(700,700,100,400,"#b8986a")+tower(1300,700,100,400,"#b8986a")+dome(1000,380,90,"#c9a24a",.3)+
   '<g class="ap" style="animation-delay:.8s"><rect x="360" y="300" width="160" height="400" fill="#7a5a3a" stroke="#3b2414" stroke-width="5"/>'+[0,1,2,3].map(function(i){return '<path d="M360 '+(340+i*90)+'h160" stroke="#3b2414" stroke-width="4"/>'}).join("")+'</g>'+
   knight(200,860,.7,0,1.2,true)+fire(1150,380,.7)+smoke(1150,240,1,1.4)+
   T(800,190,"1099 год · Иерусалим",48,"#3b2414",1.4),"Взятие Иерусалима")},
  {svg:A(SK("#b87a4a","#ffe0b0")+'<path d="M0 640h1600v260H0z" fill="#c8a868"/>'+wall(0,440,700,260,"#c8a878",0)+dome(350,440,110,"#c9a24a",.2)+
   horseman(900,840,.95,"#e8e0d0","#2f8a5a","#f3ead8",1,.3)+horseman(1180,870,.9,"#c8b898","#2f8a5a","#f3ead8",1,.5)+horseman(1420,840,.85,"#a88a5a","#2f8a5a","#f3ead8",1,.7)+
   '<g transform="translate(1520 620)">'+banner(0,0,"#c9a24a",1)+'</g>'+
   T(800,250,"1187 год · Салах ад-Дин",48,"#3b2414",1)+T(800,320,"Иерусалим вновь у мусульман",34,"#3b2414",1.5),"Освобождение")},
  {svg:A(SK("#3a1a1a","#c8603a")+'<path d="M0 560q400-30 800-10t800 0v350H0z" fill="#1a3a5a"/>'+wall(700,300,900,280,"#a8906a",0)+tower(800,580,90,340,"#988060")+dome(1200,300,100,"#8a9aa8",.2)+
   fire(1000,300,.9)+fire(1400,310,.8)+smoke(1200,160,1.4,.3)+boat(300,640,.9,.3)+boat(560,700,.7,.6)+
   T(360,200,"1204 год",52,"#ffe6b0",1)+T(360,270,"Крестоносцы штурмуют",32,"#ffe6b0",1.5)+T(360,320,"Константинополь",32,"#ffe6b0",1.7),"Четвёртый поход")}
 ];
 return F._player(host,S,fd,"salib")};

/* =============== 10. Дом мудрости (тема 22) =============== */
F.baytulhikma=function(host,fd){
 var S=[
  {svg:A(SK("#2a1e18","#5a3a24")+shelves(80,780,560,3,.1)+shelves(960,780,560,3,.3)+'<rect y="780" width="1600" height="120" fill="#3a2414"/>'+
   '<rect x="660" y="640" width="280" height="30" fill="#7a5a3a"/><path d="M680 670v110M920 670v110" stroke="#5a3a24" stroke-width="12"/>'+scholar(720,520,.8,"#2f5f8a",.6)+scholar(880,520,.8,"#8a3a2a",.8)+
   '<g class="ap" style="animation-delay:1s"><rect x="740" y="600" width="120" height="40" fill="#f3e3c3" stroke="#8a6a3a" stroke-width="3"/></g>'+
   T(800,190,"Байт аль-Хикма · Дом мудрости",44,"#ffe6b0",1)+T(800,880,"Книги Аристотеля и Евклида переводят на арабский",30,"#ffe6b0",1.6),"Багдад, IX век")},
  {svg:A(SK("#3a2a1a","#6a4a2a")+board(800,300,900,360,"",.2)+T(800,250,"x² + 10x = 39",64,"#f3efe6",.6)+T(800,350,"x = 3",56,"#ffe6a0",1.6)+T(800,440,"0 1 2 3 4 5 6 7 8 9",48,"#a8e0c0",2.2)+
   scholar(260,640,1.2,"#2f5f8a",.4)+T(800,760,"Мухаммад аль-Хорезми · 783–850",38,"#ffe6b0",1)+T(800,830,"Основатель алгебры",32,"#ffe6b0",1.4),"Алгебра и цифры")},
  {svg:A(SK("#0a1230","#2a2a5a")+stars(80,700)+'<g class="spin" style="transform-box:view-box;transform-origin:800px 350px">'+[0,1,2,3,4,5].map(function(i){return star5(800+Math.cos(i)*300,350+Math.sin(i)*200,14,"#ffe6a0")}).join("")+'</g>'+
   '<path d="M0 760q400-30 800 0t800 0v140H0z" fill="#3a3a4a"/><g transform="translate(400 700)"><circle r="90" fill="none" stroke="'+GOLD+'" stroke-width="8"/><circle r="60" fill="none" stroke="'+GOLD+'" stroke-width="3"/><path d="M-90 0h180M0-90v180" stroke="'+GOLD+'" stroke-width="3"/><path d="M-70-50L70 50" stroke="#ffe6a0" stroke-width="6"/></g>'+
   scholar(1150,680,1,"#3a5a8a",.5)+T(800,190,"Ахмад аль-Фергани · 797–865",40,"#ffe6b0",1)+T(800,880,"Обсерватории Багдада и Дамаска",32,"#ffe6b0",1.5),"Астрономия")},
  {svg:A(SK("#1a2a4a","#3a4a6a")+sun(1250,300,90)+'<g class="spin" style="transform-box:view-box;transform-origin:1250px 300px"><circle cx="1250" cy="300" r="260" fill="none" stroke="#ffe6a0" stroke-dasharray="10 14" stroke-width="3"/><g transform="translate(1510 300)"><circle r="40" fill="#3a7ab0"/><path d="M-30-10q30-20 60 6M-26 18q20-10 50 4" stroke="#5aa05a" stroke-width="10" fill="none"/></g></g>'+
   scholar(380,620,1.1,"#2f6a5a",.4)+scholar(700,640,1,"#8a3a2a",.7)+'<g class="ap" style="animation-delay:1.2s"><rect x="620" y="720" width="160" height="110" fill="#7a1a2a" stroke="'+GOLD+'" stroke-width="5"/>'+T(700,790,"Канон",28,"#ffe6b0",1.3)+'</g>'+
   T(560,250,"Беруни: Земля вращается вокруг Солнца",34,"#ffe6b0",1)+T(560,880,"Ибн Сина (Авиценна): «Канон врачебной науки»",30,"#ffe6b0",1.6),"Беруни и Ибн Сина")},
  {svg:A(SK("#101838","#4a2a5a")+stars(60,420)+moon(1340,170,46)+'<path d="M0 700q400-40 800-10t800 0v210H0z" fill="#2a2030"/>'+
   dome(300,700,100,"#2f6a8a",.1)+minaret(480,700,300,.2)+dome(1250,700,110,"#2f8a5a",.3)+minaret(1060,700,300,.4)+
   '<g class="ap" style="animation-delay:.8s"><rect x="620" y="560" width="360" height="240" rx="10" fill="#7a1a2a" stroke="'+GOLD+'" stroke-width="6"/>'+star8(800,640,40,GOLD)+'</g>'+
   T(800,760,"1001",44,"#ffe6b0",1.2)+T(800,250,"«Тысяча и одна ночь»",48,"#ffe6b0",1)+T(800,880,"Сказки многих народов в одной книге",30,"#ffe6b0",1.6),"Литература и архитектура")}
 ];
 return F._player(host,S,fd,"baytulhikma")};
})();
