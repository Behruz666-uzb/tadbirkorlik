/* =========================================================
   Jahon tarixi 8-sinf multfilmlari (XIII–XV asrlar).
   films7.js (F._m7) va filmsT8.js (F._m8) yordamchilaridan foydalanadi.
     yuzyillik    — Yuz yillik urush (2-mavzu)
     xartiya      — Buyuk xartiya va parlament (4)
     rekonkista   — Rekonkista va Ispaniyaning birlashishi (8)
     istanbul     — Konstantinopolning qulashi (11)
     oltinorda    — Oltin O‘rda (13)
     chjenxe      — Chjan Xe dengiz ekspeditsiyalari (15)
     tenochtitlan — Atsteklar poytaxti (18)
     gutenberg    — Kitob bosish ixtirosi (22)
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,M=F&&F._m7,N=F&&F._m8;if(!M||!N)return;
var map=M.map,reg=M.reg,lbl=M.lbl,city=M.city,arrow=M.arrow,route=M.route,person=M.person,banner=M.banner,star8=M.star8,camel=M.camel,P=M.P,f1=M.f1;
var A=N.A,SK=N.SK,T=N.T,d=N.d,ground=N.ground,stars=N.stars,moon=N.moon,sun=N.sun,wall=N.wall,tower=N.tower,fire=N.fire,smoke=N.smoke,warrior=N.warrior,horseman=N.horseman,tent=N.tent,dome=N.dome,minaret=N.minaret,scroll=N.scroll,tree=N.tree,boat=N.boat,arrowsRain=N.arrowsRain;
var C=M.C,INK=C.INK,GOLD=C.GOLD,PAPER=C.PAPER;
var ENG="#c0392b",FRA="#2f5fb8",CAS="#d4a017",MOOR="#2f8a5a",OTT="#b5302a",BYZ="#7a3a8a",MOG="#5a4a6a",TEM="#2f6fb0",MING="#c8553d",AZT="#2f9a8a",SPA="#8a8a92";
var add={London:[-0.13,51.5],Parij:[2.35,48.86],Orlean:[1.9,47.9],Kresi:[1.88,50.25],Bordo:[-0.58,44.84],Kale:[1.86,50.95],Reyms:[4.03,49.26],Toledo:[-4.02,39.86],Granada:[-3.6,37.18],Lissabon:[-9.14,38.72],Kordova:[-4.78,37.88],Saragosa:[-0.88,41.65],Tanja:[-5.8,35.77],Leon:[-5.57,42.6],
 "Saroy Berka":[47.2,47.0],Terek:[45.6,43.6],Azoq:[39.4,47.1],Urganch:[60.63,41.55],Kaffa:[35.38,45.03],Qozon:[49.1,55.8],Samarqand:[66.97,39.65],Moskva:[37.62,55.75],
 Nankin:[118.8,32.06],Pekin:[116.4,39.9],Malakka:[102.25,2.2],Kalikut:[75.78,11.25],Hormuz:[56.45,27.1],Adan:[45.03,12.8],Mogadishu:[45.34,2.04],Seylon:[80.7,7.3],Jidda:[39.2,21.5],
 Mayns:[8.27,50.0],Venetsiya:[12.33,45.44],Kyoln:[6.96,50.94],Bazel:[7.59,47.56],Rim:[12.5,41.9],Krakov:[19.94,50.06],Bryugge:[3.22,51.21],Strasburg:[7.75,48.58],Florensiya:[11.25,43.77],Sevilya:[-5.98,37.39]};
Object.keys(add).forEach(function(k){M.CITY[k]=add[k]});

/* ---- qo‘shimcha shakllar ---- */
function crown(x,y,s){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M-26 0v-26l13 12 13-20 13 20 13-12V0z" fill="'+GOLD+'" stroke="#8a5a1a" stroke-width="3"/>'}
function king(x,y,s,robe,dl){return '<g '+d(dl||0)+'>'+person(x,y,s,robe,robe,0)+crown(x,y+6*s,s)+'</g>'}
function throne(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-80 0v-260q80-40 160 0V0z" fill="'+(col||"#6a1a1a")+'" stroke="'+GOLD+'" stroke-width="6"/><rect x="-100" y="-40" width="200" height="40" fill="#4a2a1a"/></g>'}
function hall(cols,col){var s="";for(var i=0;i<cols;i++){var x=120+i*(1360/(cols-1));s+='<rect x="'+(x-22)+'" y="200" width="44" height="560" fill="'+col+'"/><path d="M'+(x-34)+' 200h68l-10-20h-48z" fill="'+col+'"/>'}return s+'<path d="M60 200Q800 20 1540 200" fill="none" stroke="'+col+'" stroke-width="30"/>'}
function cannon(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-200" y="-70" width="420" height="96" rx="30" fill="#7a6a4a" stroke="#3a2a1a" stroke-width="6" transform="rotate(-8)"/><circle cx="210" cy="-48" r="44" fill="#2a1a10" transform="rotate(-8)"/>'+
 [-120,0,120].map(function(dx){return '<rect x="'+(dx-8)+'" y="-74" width="16" height="104" fill="#5a4a2a" transform="rotate(-8)"/>'}).join("")+'<circle cx="-110" cy="50" r="46" fill="#4a2a1a" stroke="#2a1a10" stroke-width="8"/><circle cx="90" cy="50" r="46" fill="#4a2a1a" stroke="#2a1a10" stroke-width="8"/></g>'}
function blast(x,y,s,dl){return '<g class="ap" style="animation-delay:'+(dl||0)+'s"><g transform="translate('+x+' '+y+') scale('+s+')"><circle r="110" fill="#ffb24a" opacity=".25" class="pl"/><path d="M0-90l24 50 56-30-24 56 60 18-60 18 24 56-56-30-24 50-24-50-56 30 24-56-60-18 60-18-24-56 56 30z" fill="#ffd24a"/><circle r="34" fill="#fff6d0"/></g></g>'}
function junk(x,y,s,dl,cls){var sails="";[-170,-40,90].forEach(function(sx,i){var h=[230,290,210][i];sails+='<path d="M'+sx+' -40v-'+(h+20)+'" stroke="#4a2a1a" stroke-width="10"/><path d="M'+(sx+6)+' -'+(h+50)+'h'+(110-i*10)+'q14 '+(h/2)+' 0 '+h+'h-'+(110-i*10)+'z" fill="#c8553d" stroke="#7a2a1a" stroke-width="4"/>'+
  [1,2,3,4].map(function(j){return '<path d="M'+(sx+6)+' -'+(h+50-j*h/5).toFixed(0)+'h'+(104-i*10)+'" stroke="#7a2a1a" stroke-width="3"/>'}).join("")});
 return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')"><g class="'+(cls||"float")+'">'+sails+'<path d="M-280-40h560q-20 70-90 90h-380q-70-20-90-90z" fill="#7a4a2a" stroke="#3a2010" stroke-width="5"/><path d="M-260-40q-30-40-40-70h70zM260-40q30-40 40-70h-70z" fill="#7a4a2a"/><circle cx="-220" cy="0" r="12" fill="#ffe6b0"/><circle cx="-220" cy="0" r="6" fill="#1a0f08"/></g></g></g>'}
function pagoda(x,y,s,dl){var t="";for(var i=0;i<5;i++){var w=200-i*30,yy=-i*80;t+='<rect x="'+(-w/2+20)+'" y="'+(yy-70)+'" width="'+(w-40)+'" height="70" fill="#8a2a1a"/><path d="M'+(-w/2-30)+' '+(yy-70)+'q'+(w/2+30)+' -30 '+(w+60)+' 0l-24-26h-'+(w+12)+'z" fill="#2a5a4a" stroke="'+GOLD+'" stroke-width="3"/>'}
 return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')">'+t+'<path d="M0-470v-50" stroke="'+GOLD+'" stroke-width="8"/><circle cy="-526" r="10" fill="'+GOLD+'"/></g>'}
function caravel(x,y,s,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')"><g class="float"><path d="M-30-40v-260M80-40v-200M-130-40v-160" stroke="#4a2a1a" stroke-width="9"/>'+
 '<path d="M-110-280q90 20 160 0q12 100 0 200q-80 16-160 0q-10-100 0-200z" fill="#f3ead8" stroke="#8a7a5a" stroke-width="4"/><path d="M-78-200h96M-30-250v110" stroke="'+ENG+'" stroke-width="18" fill="none"/>'+
 '<path d="M90-220q60 16 90 0q8 70 0 140q-46 10-90 0z" fill="#f3ead8" stroke="#8a7a5a" stroke-width="4"/><path d="M-200-40h380q-10 60-70 80h-250q-50-20-60-80z" fill="#6b4a2a" stroke="#3a2010" stroke-width="5"/><path d="M-200-40l-30-50h60z" fill="#6b4a2a"/></g></g></g>'}
function waves(y,col){return '<path d="M0 '+y+'h1600v'+(900-y)+'H0z" fill="'+(col||"#1f5a86")+'"/><path class="flow" d="M0 '+(y+40)+'h1600M0 '+(y+110)+'h1600M0 '+(y+180)+'h1600" stroke="#9ad0e8" stroke-width="4" stroke-dasharray="30 30" opacity=".55"/>'}
function pyramid(x,y,s,dl){var st="";for(var i=0;i<6;i++){var w=520-i*70;st+='<rect x="'+(-w/2)+'" y="'+(-(i+1)*54)+'" width="'+w+'" height="54" fill="'+(i%2?"#b8956a":"#a8855a")+'" stroke="#6a4a2a" stroke-width="3"/>'}
 return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')">'+st+'<path d="M-40 0v-320h80V0z" fill="#8a6a4a"/>'+[-34,0,34].map(function(dx){return '<path d="M'+dx+' -10h0" />'}).join("")+
 '<rect x="-140" y="-400" width="110" height="76" fill="#2f9a8a" stroke="'+GOLD+'" stroke-width="4"/><rect x="30" y="-400" width="110" height="76" fill="#c8553d" stroke="'+GOLD+'" stroke-width="4"/><path d="M-150-400l65-44 65 44zM20-400l65-44 65 44z" fill="#3a2a1a"/></g>'}
function eagle(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')">'+
 '<path d="M-20 260v-150q-60 10-70-60 30 0 40 30v-60q-60-20-50-90 40 10 50 50 6-60 50-60 44 0 50 60 10-40 50-50 10 70-50 90v60q10-30 40-30-10 70-70 60v150z" fill="#3f8a4a" stroke="#1f5a2a" stroke-width="5"/>'+
 '<g class="bob"><path d="M0-40q-140-80-220-30 70-10 110 30-90-10-130 30 90-20 140 20zM0-40q140-80 220-30-70-10-110 30 90-10 130 30-90-20-140 20z" fill="#6a4a2a" stroke="#3a2010" stroke-width="4"/>'+
 '<path d="M-30-30q30-80 60 0q-10 60-30 70-20-10-30-70z" fill="#5a3a1a"/><circle cx="0" cy="-90" r="30" fill="#f3ead8"/><path d="M22-96l34 10-30 10z" fill="'+GOLD+'"/><circle cx="8" cy="-96" r="5" fill="#1a0f08"/>'+
 '<path d="M50-80q60-10 70 40t60 30" stroke="#5a8a3a" stroke-width="12" fill="none" stroke-linecap="round"/></g></g>'}
function press(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><rect x="-180" y="-520" width="40" height="520" fill="#6b4a2a"/><rect x="140" y="-520" width="40" height="520" fill="#6b4a2a"/><rect x="-200" y="-540" width="400" height="50" fill="#5a3a1a"/>'+
 '<rect x="-14" y="-490" width="28" height="160" fill="#8a8a8a"/><path d="M-14-470h28M-14-440h28M-14-410h28M-14-380h28" stroke="#4a4a4a" stroke-width="5"/><g class="sw" style="transform-origin:0 -420px"><path d="M0-420h170" stroke="#5a3a1a" stroke-width="16" stroke-linecap="round"/></g>'+
 '<rect x="-130" y="-330" width="260" height="40" fill="#4a2a1a"/><rect x="-160" y="-200" width="320" height="30" fill="#5a3a1a"/><rect x="-120" y="-232" width="240" height="32" fill="#f3ead8" stroke="#8a7a5a" stroke-width="3"/></g>'}
function page(x,y,r,dl){return '<g class="ap" style="animation-delay:'+(dl||0)+'s"><g transform="translate('+x+' '+y+') rotate('+r+')"><g class="float"><rect x="-60" y="-80" width="120" height="160" fill="#f6ecd4" stroke="#8a7a5a" stroke-width="3"/>'+[0,1,2,3,4,5].map(function(i){return '<path d="M-44 '+(-56+i*22)+'h'+(i===5?50:88)+'" stroke="#3a2a1a" stroke-width="5"/>'}).join("")+'<rect x="-44" y="-66" width="20" height="20" fill="'+ENG+'"/></g></g></g>'}
function letters(x,y,dl){var L="GUTENBERG",s="";for(var i=0;i<L.length;i++){var xx=x+i*96;s+='<g class="ap" style="animation-delay:'+((dl||0)+i*.12).toFixed(2)+'s"><rect x="'+(xx-40)+'" y="'+(y-40)+'" width="80" height="110" fill="#9a9aa2" stroke="#4a4a52" stroke-width="4"/><text x="'+xx+'" y="'+(y+46)+'" text-anchor="middle" transform="translate('+(2*xx)+' 0) scale(-1 1)" style="font:900 70px Georgia,serif" fill="#2a2a32">'+L[i]+'</text></g>'}return s}
function canoe(x,y,s,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')"><g class="float"><path d="M-150 0q150 50 300 0l-20 26q-130 30-260 0z" fill="#6b4a2a"/><circle cx="-40" cy="-40" r="18" fill="#b8805a"/><path d="M-58-20q18-30 36 0v20h-36z" fill="'+AZT+'"/><circle cx="50" cy="-40" r="18" fill="#b8805a"/><path d="M32-20q18-30 36 0v20h-36z" fill="#c8553d"/><path d="M70-30l60 70" stroke="#4a2a1a" stroke-width="6"/></g></g></g>'}

/* =============== 1. Yuz yillik urush (2-mavzu) =============== */
F.yuzyillik=function(host,fd){var BX=[-9,42,10,57];
 var ENGL=[[-5.6,50.1],[-4.2,50.4],[-3,50.7],[-1,50.7],[1.4,51.2],[1.7,52.7],[0.3,53.5],[-0.3,54.5],[-1.6,55.6],[-3,55],[-3.2,54.4],[-3,53.4],[-4.5,53.3],[-4.2,52.4],[-5.2,51.8],[-3.3,51.5],[-4.5,51.2],[-5.4,50.6]],
  FRL=[[-4.6,48.4],[-1.5,48.7],[1.6,50.9],[4.2,49.9],[7.5,48.6],[7.3,47.4],[6.2,46.3],[7,44],[3.1,43.1],[-1.6,43.4],[-1.2,46.1],[-2.3,47.3]],
  AQV=[[-1.6,43.4],[0.8,43.2],[1.6,44.6],[0.6,46.0],[-1.2,46.1]],
  NOR=[[-1.9,48.6],[-1.4,49.7],[1.6,50.2],[1.8,49.1],[0.3,48.4]];
 var S=[
  {svg:map(BX,function(k){return reg(ENGL,ENG,k,0,.55)+reg(FRL,FRA,k,.2,.45)+reg(AQV,ENG,k,.5,.5,1)+
   lbl("ANGLIYA",[-2.2,52.4],k,34,PAPER,.4)+lbl("FRANSIYA",[2.4,47],k,40,PAPER,.5)+city("London",k,.6,"t",28)+city("Parij",k,.7,"b",28)+city("Bordo",k,.8,"l",24)+
   arrow([-0.13,51.3],[1.8,49.6],k,ENG,1.2,.12,1.3)+lbl("1337 · Eduard III da’vosi",[2.5,44.3],k,32,"#ffe6b0",1.6)},"Urushning boshlanishi")},
  {svg:A(SK("#6a8aaa","#e8d0a0")+ground(640,"#7a9a4a","#5a7a3a")+
   [0,1,2,3,4].map(function(i){return warrior(150+i*95,820-(i%2)*40,.75,ENG,"#8a8a8a",0,.2+i*.1,"bow")}).join("")+
   [0,1,2,3].map(function(i){return horseman(1050+i*130,800,.62,i%2?"#f3ead8":"#5a3a2a",FRA,"#c9c2b4",1,.6+i*.12)}).join("")+
   banner(90,760,ENG)+banner(1520,760,FRA,1)+arrowsRain(420,380,1000,600,22)+
   T(800,300,"Kresi · 1346",54,"#3b2414",1.2)+T(800,370,"Uzun kamonlar ritsarlarni to‘xtatdi",34,"#3b2414",1.6),"Kresi jangi")},
  {svg:A(SK("#3a3a5a","#c89a6a")+ground(700,"#8a7a4a","#6a5a3a")+wall(420,420,760,300,"#a8956a",.1)+tower(420,720,100,360,"#9a8560")+tower(1180,720,100,360,"#9a8560")+tower(800,720,110,400,"#9a8560")+
   banner(800,320,FRA)+tent(160,820,.8,ENG,.6)+tent(1440,820,.8,ENG,.7)+tent(300,860,.6,"#a83a2a",.8)+
   [0,1,2].map(function(i){return warrior(1260+i*90,860,.6,ENG,"#8a8a8a",1,.9+i*.1,"sword")}).join("")+smoke(1300,300,1.2,.4)+
   T(800,250,"Orlean qamali · 1428",48,"#ffe6b0",1.2),"Orlean qamal ostida")},
  {svg:A(SK("#5a7aaa","#f0d8a8")+ground(660,"#8a9a5a","#6a7a3a")+
   '<g '+d(.2)+'><g transform="translate(800 790) scale(.82)">'+horseman(0,0,1,"#f3ead8","#d8d8e0","#c9c2b4",0,0,"x")+'</g></g>'+
   '<g '+d(.5)+'><path d="M846 640V250" stroke="#4a2a1a" stroke-width="10"/><g class="sw" style="transform-origin:846px 260px"><path d="M846 260h220l-30 50 30 50H846z" fill="#f3ead8" stroke="'+GOLD+'" stroke-width="4"/>'+star8(926,310,24,GOLD)+'</g></g>'+
   [0,1,2,3].map(function(i){return horseman(160+i*120,860,.5,"#5a3a2a",FRA,"#c9c2b4",0,.9+i*.12)}).join("")+
   T(400,330,"Janna d’Ark",52,"#3b2414",1.2)+T(400,400,"«Orlean qizi» · 1429",34,"#3b2414",1.6),"Janna d’Ark")},
  {svg:map(BX,function(k){return reg(ENGL,ENG,k,0,.55)+reg(FRL,FRA,k,.2,.6)+
   '<circle class="ap" style="animation-delay:.8s" cx="'+f1(P([1.86,50.95])[0])+'" cy="'+f1(P([1.86,50.95])[1])+'" r="'+f1(30*k)+'" fill="'+ENG+'" opacity=".85"/>'+
   city("Kale",k,1,"r",28,"#ffe6b0")+city("Bordo",k,.6,"l",26)+city("Orlean",k,.5,"b",24)+city("Reyms",k,.5,"t",24)+
   lbl("1453 · urush tugadi",[2.4,46.8],k,38,"#ffe6b0",1.2)+lbl("inglizlarda faqat Kale qoldi",[2.6,45.4],k,28,PAPER,1.6)},"Fransiya g‘alabasi")}
 ];
 return F._player(host,S,fd,"yuzyillik")};

/* =============== 2. Buyuk xartiya va parlament (4-mavzu) =============== */
F.xartiya=function(host,fd){
 var S=[
  {svg:A(SK("#2a1a22","#6a3a3a")+hall(6,"#4a2a2a")+'<path d="M0 760h1600v140H0z" fill="#3a2020"/><path d="M500 760h600v140H500z" fill="#8a1a1a"/>'+throne(800,760,1.1)+king(800,470,1.6,"#7a1a2a",.3)+
   [0,1,2].map(function(i){return person(220+i*130,560,1.1,["#3a4a6a","#4a5a3a","#5a3a3a"][i],"#2a2a2a",.8+i*.15)}).join("")+[0,1,2].map(function(i){return person(1120+i*130,560,1.1,["#4a3a5a","#3a5a5a","#5a4a2a"][i],"#2a2a2a",.9+i*.15)}).join("")+
   T(800,300,"Qirol Ioann: «Yana soliq!»",44,"#ffe6b0",1.4),"Norozi baronlar")},
  {svg:A(SK("#4a6a8a","#e0c090")+ground(700,"#8a7a5a")+wall(0,380,560,340,"#a8956a",.1)+wall(1040,380,560,340,"#a8956a",.1)+
   '<g '+d(.3)+'><path d="M560 720V440q240-140 480 0v280z" fill="#1a0f08"/><path class="ap" style="animation-delay:.9s" d="M560 720V440l-90 40v240zM1040 720V440l90 40v240z" fill="#6b4a2a"/></g>'+
   [0,1,2,3,4].map(function(i){return horseman(560+i*110,860,.5,"#5a3a2a","#7a2a2a","#c9c2b4",0,1.1+i*.12)}).join("")+banner(180,380,ENG)+banner(1420,380,ENG,1)+
   T(800,260,"1215 · London darvozalarini ochdi",44,"#3b2414",1.6),"London baronlar tomonida")},
  {svg:A(SK("#7aa0c8","#f0e0b0")+ground(640,"#7aa04a","#5a8a3a")+tree(140,700,1.2)+tree(1460,710,1.3)+tent(800,700,1.6,"#a83a2a",.1)+
   scroll(800,520,520,"MAGNA CARTA · 63 modda",.6)+king(400,520,1.1,"#7a1a2a",1)+person(1180,540,1.1,"#3a4a6a","#2a2a2a",1.1)+person(1300,540,1.1,"#4a5a3a","#2a2a2a",1.2)+
   T(800,250,"Runnimed o‘tlog‘i · 1215",46,"#3b2414",1.4)+T(800,800,"Kengash roziligisiz soliq yo‘q!",38,"#ffe6b0",1.8),"«Erkinlikning buyuk xartiyasi»")},
  {svg:A(SK("#2a2030","#5a4050")+hall(5,"#3a2a3a")+'<path d="M0 740h1600v160H0z" fill="#2a1a20"/>'+
   [0,1,2,3,4,5,6].map(function(i){return person(180+i*210,520,.9,["#7a1a2a","#3a4a6a","#5a5a5a","#4a5a3a","#6a4a2a","#3a5a5a","#5a3a5a"][i],"#2a2a2a",.2+i*.1)}).join("")+
   [0,1,2,3,4,5].map(function(i){return person(280+i*210,640,.8,["#5a4a3a","#4a4a6a","#6a5a3a","#3a4a3a","#5a3a3a","#4a5a6a"][i],"#2a2a2a",.6+i*.1)}).join("")+
   T(800,250,"1265 · Simon de Monfor",44,"#ffe6b0",1.3)+T(800,320,"baronlar · ruhoniylar · ritsarlar · shaharliklar",30,PAPER,1.7),"Birinchi parlament")},
  {svg:A(SK("#5a7aa0","#e8d8b0")+ground(720,"#8a8a6a")+
   '<g '+d(.2)+'><rect x="160" y="400" width="560" height="320" fill="#7a2a2a" stroke="'+GOLD+'" stroke-width="5"/><path d="M140 400l300-150 300 150z" fill="#5a1a1a" stroke="'+GOLD+'" stroke-width="5"/>'+crown(440,330,1.4)+'</g>'+
   '<g '+d(.6)+'><rect x="880" y="400" width="560" height="320" fill="#2a5a3a" stroke="'+GOLD+'" stroke-width="5"/><path d="M860 400l300-150 300 150z" fill="#1a4a2a" stroke="'+GOLD+'" stroke-width="5"/></g>'+
   [0,1,2,3].map(function(i){return '<rect x="'+(210+i*130)+'" y="480" width="60" height="110" rx="30" fill="#1a0f08"/><rect x="'+(930+i*130)+'" y="480" width="60" height="110" rx="30" fill="#1a0f08"/>'}).join("")+
   T(440,680,"Lordlar palatasi",34,"#ffe6b0",1)+T(1160,680,"Umumpalata",34,"#ffe6b0",1.2)+T(800,820,"1343 · ikki palata",44,"#3b2414",1.6),"Parlament ikki palatali")}
 ];
 return F._player(host,S,fd,"xartiya")};

/* =============== 3. Rekonkista (8-mavzu) =============== */
F.rekonkista=function(host,fd){var BX=[-13,33.2,7,46.6];
 var IB=[[-8.9,43.5],[-1.8,43.4],[3.2,42.4],[3.2,41.8],[0.4,40.3],[-0.3,38.6],[-2.2,36.7],[-5.6,36],[-7.4,37.2],[-8.9,37],[-9.4,38.7],[-8.7,40.6],[-8.8,42.2]],
  NORTH=[[-8.9,43.5],[-1.8,43.4],[3.2,42.4],[3.2,41.8],[0.4,40.3],[-4,40.6],[-6.6,41],[-8.7,40.6],[-8.8,42.2]],
  GRAN=[[-5.6,36.1],[-2.2,36.7],[-1.8,37.4],[-3,37.9],[-4.6,37.7],[-5.4,37]];
 var S=[
  {svg:map(BX,function(k){return reg(IB,MOOR,k,.2,.45)+arrow([-5.8,35.5],[-5.4,37.3],k,MOOR,.6,.1,1.3)+city("Tanja",k,.4,"b",26)+city("Kordova",k,1,"t",26)+city("Toledo",k,1.2,"t",26)+
   lbl("AL-ANDALUS",[-4.2,39.2],k,40,PAPER,1.2)+lbl("711-yil",[-7.6,35.2],k,36,"#ffe6b0",1.6)},"Arablar Pireneyda")},
  {svg:map(BX,function(k){return reg(IB,MOOR,k,0,.35)+reg(NORTH,CAS,k,.3,.6)+arrow([-4.5,42.4],[-4,39.3],k,CAS,.8,0,1.2)+arrow([-0.9,41.9],[-0.6,39.2],k,CAS,1,.05,1.1)+arrow([-8.5,41.5],[-8.8,38.4],k,CAS,1.2,-.05,1.1)+
   lbl("KASTILIYA",[-4.3,41.6],k,30,INK,.6)+lbl("ARAGON",[0.3,41.4],k,28,INK,.7)+lbl("PORTUGALIYA",[-8.2,40.1],k,22,INK,.8)+lbl("Rekonkista: VIII–XV asrlar",[-3.6,35.3],k,34,"#ffe6b0",1.6)},"Shimoldan janubga")},
  {svg:A(SK("#7a5a8a","#f0d0b0")+hall(6,"#8a6a4a")+'<path d="M0 760h1600v140H0z" fill="#5a3a2a"/>'+
   king(640,460,1.5,"#b5302a",.2)+king(960,460,1.5,"#d4a017",.4)+'<path class="ap" style="animation-delay:.9s" d="M700 620q100-40 200 0" stroke="'+GOLD+'" stroke-width="8" fill="none"/>'+
   banner(320,760,"#b5302a")+banner(1280,760,CAS,1)+T(640,420,"Ferdinand",34,"#ffe6b0",1)+T(960,420,"Izabella",34,"#ffe6b0",1.1)+
   T(800,270,"1469 · Kastiliya + Aragon",46,"#3b2414",1.4),"Ikki toj birlashdi")},
  {svg:A(SK("#d88a5a","#f8d8a0")+'<path d="M0 640l300-150 260 120 300-170 320 160 420-110v410H0z" fill="#b8805a"/>'+
   '<g '+d(.2)+'><rect x="360" y="380" width="880" height="300" fill="#c8704a"/>'+[360,560,760,960,1160].map(function(x){return '<rect x="'+x+'" y="300" width="80" height="380" fill="#b8603a"/><path d="M'+(x-8)+' 300h96l-10-22h-76z" fill="#a8502a"/>'}).join("")+
   [480,680,880,1080].map(function(x){return '<path d="M'+(x-30)+' 680V560q30-50 60 0v120z" fill="#1a0f08"/>'}).join("")+'</g>'+
   '<g '+d(.9)+'><path d="M800 300V150" stroke="#2b1a10" stroke-width="8"/><g class="sw" style="transform-origin:800px 150px"><path d="M800 150h140l-24 40 24 40H800z" fill="'+CAS+'"/></g></g>'+
   T(800,780,"1492 · Granada — Al-Hamro",46,"#3b2414",1.4)+T(800,840,"Rekonkista yakunlandi",32,"#3b2414",1.8),"So‘nggi amirlik")},
  {svg:A(SK("#4a7aaa","#f0e0c0")+sun(1360,240,70)+waves(600)+caravel(520,700,.85,.2)+caravel(1000,720,.65,.6)+caravel(1320,730,.48,1)+
   T(700,250,"Yangi yo‘llar sari!",52,"#3b2414",1.4)+T(700,315,"1498 · Vasko da Gama Hindistonda",34,"#3b2414",1.8),"Ummonga yuzlanish")}
 ];
 return F._player(host,S,fd,"rekonkista")};

/* =============== 4. Konstantinopol 1453 (11-mavzu) =============== */
F.istanbul=function(host,fd){
 var S=[
  {svg:A(SK("#2a3a6a","#e8a870")+'<path d="M0 560q400-30 800-10t800 0v350H0z" fill="#1f5a86"/>'+
   '<g '+d(.3)+'>'+wall(860,380,740,200,"#b8a07a",0)+tower(940,580,80,280,"#a8906a")+tower(1240,580,80,300,"#a8906a")+tower(1520,580,80,280,"#a8906a")+dome(1380,380,90,"#6a7aa0",.5)+'</g>'+
   ground(700,"#7a6a4a")+person(300,440,1.9,"#b5302a","#f3ead8",.6)+'<circle class="ap" style="animation-delay:.8s" cx="300" cy="446" r="38" fill="#f3ead8"/>'+
   T(330,380,"Mehmed II · 1451",40,"#ffe6b0",1)+T(1180,650,"Konstantinopol",40,"#ffe6b0",1.2),"Yosh sulton")},
  {svg:A(SK("#5a4a4a","#c89060")+ground(680,"#7a6a4a","#5a4a3a")+wall(1000,380,600,320,"#b8a07a",0)+tower(1080,700,90,360,"#a8906a")+
   cannon(420,640,1.1,.2)+blast(680,560,1,.9)+'<path class="ap" style="animation-delay:1.1s" d="M720 560Q900 420 1040 470" stroke="#2a1a10" stroke-width="6" stroke-dasharray="14 14" fill="none"/>'+
   smoke(1100,360,1.2,1.3)+'<path class="ap" style="animation-delay:1.4s" d="M1040 430l40 60-30 40 50 80" stroke="#1a0f08" stroke-width="8" fill="none"/>'+
   T(420,330,"Ulkan to‘plar",48,"#ffe6b0",1.2),"Og‘ir artilleriya")},
  {svg:A(SK("#6a8ab0","#f0d0a0")+'<path d="M0 900V640q400-280 800-280t800 280v260z" fill="#8a9a5a"/>'+
   [0,1,2,3,4,5,6,7,8].map(function(i){return '<rect x="'+(240+i*130)+'" y="'+(600-Math.sin(i/8*Math.PI)*230)+'" width="80" height="16" rx="8" fill="#6b4a2a" transform="rotate(-8 '+(280+i*130)+' 600)"/>'}).join("")+
   boat(620,420,.8,.3)+boat(1040,450,.7,.7)+[0,1,2,3].map(function(i){return warrior(380+i*240,640+(i%2)*40,.55,OTT,"#f3ead8",0,.9+i*.12,"none")}).join("")+
   T(800,250,"Kemalar quruqlikdan Oltin Shoxga!",42,"#3b2414",1.4),"Ayyorlik")},
  {svg:A(SK("#3a1a1a","#c8603a")+ground(700,"#6a4a3a","#4a3a2a")+wall(0,400,560,300,"#a8906a",0)+wall(1040,400,560,300,"#a8906a",0)+
   '<path d="M560 700l60-260 80 70 60-120 80 110 60-80 80 280z" fill="#7a6a4a"/>'+fire(300,420,1)+fire(1300,420,.9)+smoke(800,260,1.4,.3)+
   [0,1,2,3,4].map(function(i){return warrior(560+i*110,820,.7,OTT,"#f3ead8",0,.4+i*.12,"sword")}).join("")+
   '<g '+d(1.2)+'><path d="M800 600V320" stroke="#2b1a10" stroke-width="8"/><g class="sw" style="transform-origin:800px 320px"><path d="M800 320h160l-26 44 26 44H800z" fill="'+OTT+'"/><circle cx="870" cy="364" r="16" fill="#f3ead8"/><circle cx="878" cy="360" r="13" fill="'+OTT+'"/></g></g>'+
   T(800,240,"1453-yil 29-may",50,"#ffe6b0",1.6),"Vizantiya quladi")},
  {svg:A(SK("#f0b070","#ffe8c0")+sun(260,250,60)+'<path d="M0 760q400-20 800 0t800 0v140H0z" fill="#1f5a86"/>'+
   '<g '+d(.2)+'><rect x="560" y="520" width="480" height="240" fill="#c8a07a" stroke="#8a6a4a" stroke-width="4"/>'+dome(800,520,170,"#8a9aa8",.3)+dome(600,560,60,"#8a9aa8",.4)+dome(1000,560,60,"#8a9aa8",.4)+'</g>'+
   minaret(470,760,420,.7)+minaret(1130,760,420,.8)+minaret(390,760,340,.9)+minaret(1210,760,340,1)+
   T(800,830,"Istanbul · Usmoniylar poytaxti",42,"#ffe6b0",1.4),"Ayosofiya")}
 ];
 return F._player(host,S,fd,"istanbul")};

/* =============== 5. Oltin O‘rda (13-mavzu) =============== */
F.oltinorda=function(host,fd){var BX=[26,34,82,62];
 var JOJI=[[30,46],[33,51],[40,55],[50,58],[60,58],[70,56],[76,52],[72,47],[66,45],[61,44.5],[58,42.5],[54,42],[50,44],[47,43],[42,44],[37,45],[33,45]];
 var S=[
  {svg:map(BX,function(k){return reg(JOJI,GOLD,k,.2,.5)+lbl("JO‘JI ULUSI",[54,51],k,44,INK,.6)+lbl("Irtish",[73,55.5],k,26,PAPER,.9)+lbl("Volga",[46,52],k,26,PAPER,1)+
   city("Urganch",k,1.1,"b",24)+city("Saroy Berka",k,1.2,"t",24)+lbl("Chingizxonning to‘ng‘ich o‘g‘li Jo‘ji",[52,39.3],k,30,"#ffe6b0",1.6)},"Jo‘ji ulusi")},
  {svg:A(SK("#6a8ab0","#f0d8a0")+'<path d="M0 640q400-20 800 0t800-10v270H0z" fill="#c8b070"/><path d="M0 560q500 30 1000 0t600 10v80H0z" fill="#2f6f96"/>'+
   '<g '+d(.2)+'><g transform="translate(800 700) scale(2.2)"><path d="M-120 0q10-110 120-150 110 40 120 150z" fill="'+GOLD+'" stroke="#8a5a1a" stroke-width="4"/><path d="M-30 0q0-70 30-80 30 10 30 80z" fill="#6a1a1a"/><path d="M0-150v-30" stroke="#8a5a1a" stroke-width="5"/><path d="M0-180l30 10-30 10z" fill="#b5302a"/></g></g>'+
   [0,1,2].map(function(i){return horseman(200+i*120,820,.5,"#5a3a2a",MOG,"#555",0,.7+i*.12)}).join("")+[0,1,2].map(function(i){return horseman(1180+i*120,830,.5,"#3b2414",MOG,"#555",1,.8+i*.12)}).join("")+
   T(800,260,"Botuxon · Volga bo‘yidagi oltin chodir",42,"#3b2414",1.4),"Oltin O‘rda")},
  {svg:map([34,38,72,52],function(k){return route([[60.63,41.55],[55,44],[50,46],[47.2,47],[43,47.2],[39.4,47.1],[35.38,45.03]],k,GOLD,.3,7,1)+
   city("Urganch",k,.4,"b",26)+city("Saroy Berka",k,.7,"t",26)+city("Azoq",k,.9,"t",24)+city("Kaffa",k,1,"b",24)+city("Samarqand",k,.5,"b",24)+
   '<g transform="translate('+f1(P([52,45])[0])+' '+f1(P([52,45])[1]+40*k)+') scale('+(k*.9).toFixed(4)+')" class="ap" style="animation-delay:1.2s">'+camel(0,0,1,"#a8805a")+'</g>'+
   lbl("Ipak yo‘lining shimoliy tarmog‘i",[53,49.8],k,32,"#ffe6b0",1.4)},"Savdo yo‘llari")},
  {svg:A(SK("#3a2a1a","#a87a3a")+hall(6,"#5a3a1a")+'<path d="M0 760h1600v140H0z" fill="#4a2a1a"/>'+throne(800,760,1.1,"#8a6a1a")+king(800,470,1.5,"#2a5a3a",.3)+
   [0,1,2,3].map(function(i){return warrior(180+i*110,880,.6,MOG,"#555",0,.7+i*.1,"sword")}).join("")+[0,1,2,3].map(function(i){return warrior(1100+i*110,880,.6,MOG,"#555",1,.8+i*.1,"sword")}).join("")+
   T(800,290,"O‘zbekxon (1312–1342)",44,"#ffe6b0",1.2)+T(800,360,"300 ming jangchi · 1314-yil islom",32,PAPER,1.6),"Qudrat cho‘qqisi")},
  {svg:map([40,36,72,50],function(k){var t=P([45.6,43.6]);return arrow([66.97,39.65],[46.2,43.4],k,TEM,.3,.2,1.4)+city("Samarqand",k,.2,"b",28,"#ffe6b0")+city("Saroy Berka",k,.5,"t",24)+city("Terek",k,.8,"b",26,"#ffe6b0")+
   '<g transform="translate('+f1(t[0])+' '+f1(t[1]-50*k)+') scale('+k.toFixed(4)+')" class="ap" style="animation-delay:1.4s">'+star8(0,0,44,GOLD)+'</g>'+
   lbl("1395 · Amir Temur To‘xtamishni yengdi",[57,38.4],k,32,"#ffe6b0",1.6)+lbl("Oltin O‘rda parchalana boshladi",[57,37],k,28,PAPER,2)},"Terek jangi")}
 ];
 return F._player(host,S,fd,"oltinorda")};

/* =============== 6. Chjan Xe ekspeditsiyalari (15-mavzu) =============== */
F.chjenxe=function(host,fd){var BX=[36,-8,124,40];
 var S=[
  {svg:A(SK("#6a3a3a","#f0c890")+ground(700,"#8a6a4a")+pagoda(1240,720,1,.2)+pagoda(360,720,.7,.4)+
   person(800,470,1.5,"#2f5fb8","#1a1a1a",.6)+T(800,420,"Mahmud",40,"#ffe6b0",1)+
   T(800,270,"Buxorolik zodagonlar avlodi",40,"#3b2414",1.3)+T(800,800,"Min saroyida — admiral Chjan Xe",36,"#ffe6b0",1.7),"Mahmud — Chjan Xe")},
  {svg:A(SK("#5a1a1a","#a8503a")+hall(6,"#6a2a1a")+'<path d="M0 760h1600v140H0z" fill="#4a1a10"/>'+throne(560,760,1,"#a87a1a")+king(560,480,1.4,"#d4a017",.2)+
   person(1080,520,1.3,"#2f5fb8","#1a1a1a",.6)+'<path class="ap" style="animation-delay:1s" d="M640 560Q840 460 1020 540" stroke="'+GOLD+'" stroke-width="6" stroke-dasharray="16 12" fill="none"/>'+
   T(560,420,"Yongle",36,"#ffe6b0",.8)+T(1080,460,"Chjan Xe",32,"#ffe6b0",.9)+T(800,280,"«Janubiy dengizlarga suzing!»",44,"#ffe6b0",1.4),"Imperator buyrug‘i")},
  {svg:A(SK("#3a6a9a","#f0d8b0")+sun(1400,220,60)+waves(620)+junk(560,680,1,.2)+junk(1080,720,.7,.6)+junk(1360,740,.45,1)+
   T(700,250,"1405 · 250 ga yaqin ulkan kema",44,"#3b2414",1.3)+T(700,320,"30 ming dengizchi va jangchi",34,"#3b2414",1.7),"Ulkan flot")},
  {svg:map(BX,function(k){return route([[118.8,32.06],[121,25],[113,17],[109.6,11.6],[104,4],[102.25,2.2],[97,6.6],[88,6],[80.7,7.3],[76.5,9],[75.78,11.25]],k,"#ffd27a",.2,7,1)+
   city("Nankin",k,.2,"t",24,"#ffe6b0")+city("Malakka",k,.8,"b",22)+city("Seylon",k,1.1,"b",22)+city("Kalikut",k,1.3,"t",22)+
   lbl("CHJAN XE YO‘LI",[95,30],k,40,INK,1.4)+lbl("1405–1433 · 7 safar",[100,-4],k,32,"#ffe6b0",1.8)},"Hindistonga")},
  {svg:map(BX,function(k){return route([[118.8,32.06],[121,25],[113,17],[109.6,11.6],[104,4],[102.25,2.2],[97,6.6],[88,6],[80.7,7.3],[76.5,9],[75.78,11.25]],k,"#ffd27a",0,7,1)+
   route([[75.78,11.25],[66,20],[60,24],[56.45,27.1]],k,"#ffd27a",.4,7,1)+route([[75.78,11.25],[62,13],[50,12],[45.03,12.8]],k,"#ffd27a",.8,7,1)+route([[45.03,12.8],[42,16],[39.2,21.5]],k,"#ffd27a",1.1,7,1)+route([[50,12],[48,6],[45.34,2.04]],k,"#ffd27a",1.3,7,1)+
   city("Hormuz",k,.6,"t",22)+city("Adan",k,1,"b",22)+city("Jidda",k,1.3,"t",22)+city("Mogadishu",k,1.5,"b",22,"#ffe6b0")+
   lbl("Afrika sohillarigacha!",[52,-4],k,34,"#ffe6b0",1.8)+lbl("ipak · choy · chinni",[95,22],k,30,PAPER,2)},"Fors ko‘rfazi va Afrika")}
 ];
 return F._player(host,S,fd,"chjenxe")};

/* =============== 7. Tenochtitlan (18-mavzu) =============== */
F.tenochtitlan=function(host,fd){
 var S=[
  {svg:A(SK("#5a8ab0","#f0d8a8")+'<path d="M0 500l220-140 240 100 300-170 280 160 300-120 260 140v130H0z" fill="#6a7a5a"/>'+waves(560,"#2f7a96")+
   '<ellipse cx="800" cy="660" rx="220" ry="40" fill="#7a9a4a"/><ellipse cx="1250" cy="740" rx="120" ry="24" fill="#7a9a4a"/>'+canoe(420,700,1,.3)+canoe(1040,790,.8,.6)+
   T(800,300,"Teskoko ko‘li",48,"#3b2414",1)+T(800,370,"Atsteklar orollarga o‘rnashdi",34,"#3b2414",1.4),"Ko‘l bo‘yida")},
  {svg:A(SK("#e8a060","#fff0c8")+sun(800,300,110)+waves(700,"#2f7a96")+'<ellipse cx="800" cy="720" rx="260" ry="46" fill="#7a6a4a"/>'+eagle(800,450,1.1,.3)+
   T(800,830,"Kaktus ustida ilon tishlagan burgut",38,"#ffe6b0",1.4),"Muqaddas belgi")},
  {svg:A(SK("#7aa0c8","#f8e8c0")+waves(420,"#2f7a96")+
   '<path d="M0 640L640 560M1600 640L960 560M800 900V600" stroke="#c8b08a" stroke-width="34"/>'+
   '<path d="M480 460h640v180H480z" fill="#c8b08a"/>'+[0,1,2,3,4,5].map(function(i){return '<rect x="'+(100+i*240)+'" y="'+(740+(i%2)*40)+'" width="180" height="50" fill="#5a9a3a" stroke="#3a6a2a" stroke-width="3"/>'}).join("")+
   pyramid(800,560,.55,.3)+'<rect x="560" y="500" width="70" height="60" fill="#e8d8b8"/><rect x="980" y="500" width="70" height="60" fill="#e8d8b8"/>'+
   T(800,215,"1325 · Tenochtitlan",50,"#3b2414",1.2)+T(800,275,"dambalar, kanallar, suzuvchi dalalar",32,"#3b2414",1.6),"Ko‘l ustidagi shahar")},
  {svg:A(SK("#f0a868","#fff0d0")+ground(760,"#b8a07a")+pyramid(800,760,1.1,.2)+
   [0,1,2,3].map(function(i){return person(180+i*90,600,.8,["#2f9a8a","#c8553d","#d4a017","#2f5fb8"][i],"#1a1a1a",.8+i*.1)}).join("")+
   T(800,220,"1429 · atsteklar mustaqil",44,"#3b2414",1.3)+T(1330,560,"ehrom tepasida ikki ibodatxona",30,"#3b2414",1.7),"Buyuk ibodatxona")},
  {svg:A(SK("#4a3a4a","#c88a5a")+ground(700,"#8a7a5a","#6a5a3a")+pyramid(1240,700,.6,0)+smoke(1240,260,1.2,.6)+
   [0,1,2].map(function(i){return horseman(260+i*170,820,.6,"#3b2414",SPA,"#c9c2b4",0,.3+i*.15)}).join("")+[0,1,2].map(function(i){return warrior(780+i*110,840,.65,SPA,"#c9c2b4",0,.7+i*.12,"sword")}).join("")+
   T(700,300,"1521 · Ernan Kortes",46,"#ffe6b0",1.4)+T(700,370,"Atsteklar davlati tugatildi",34,PAPER,1.8),"Konkistadorlar")}
 ];
 return F._player(host,S,fd,"tenochtitlan")};

/* =============== 8. Gutenberg (22-mavzu) =============== */
F.gutenberg=function(host,fd){
 var S=[
  {svg:A(SK("#1a1420","#3a2a2a")+'<path d="M300 900V200q500-160 1000 0v700z" fill="#2a2024"/>'+
   '<g '+d(.2)+'><rect x="520" y="560" width="560" height="40" fill="#6b4a2a"/><rect x="560" y="600" width="30" height="220" fill="#5a3a1a"/><rect x="1010" y="600" width="30" height="220" fill="#5a3a1a"/>'+
   '<path d="M640 560l160-30 160 30z" fill="#f3ead8" stroke="#8a7a5a" stroke-width="3"/>'+fire(1040,520,.25)+'<rect x="1030" y="520" width="20" height="44" fill="#f3ead8"/></g>'+
   person(760,330,1.4,"#5a3a2a","#3a2a1a",.5)+'<path class="ap" style="animation-delay:.9s" d="M820 500l60 50" stroke="#2a1a10" stroke-width="5"/>'+
   T(800,250,"Bitta kitob — oylar mehnati",44,"#ffe6b0",1.2)+T(800,860,"qo‘lda ko‘chirilgan, juda qimmat",32,PAPER,1.6),"Qo‘lyozma kitoblar")},
  {svg:A(SK("#3a2a1a","#a8703a")+'<path d="M0 760h1600v140H0z" fill="#4a3020"/>'+
   '<g '+d(.2)+'><rect x="1060" y="460" width="300" height="300" fill="#5a3a2a"/>'+fire(1210,700,.6)+'</g>'+
   person(640,420,1.5,"#4a3a2a","#2a1a10",.4)+T(640,370,"Iogann Gutenberg",40,"#ffe6b0",.8)+
   [0,1,2,3,4].map(function(i){return '<circle class="ap" style="animation-delay:'+(1+i*.12).toFixed(2)+'s" cx="'+(260+i*60)+'" cy="'+(760-i*6)+'" r="24" fill="'+GOLD+'" stroke="#8a5a1a" stroke-width="4"/>'}).join("")+
   T(800,250,"Mayns · zargar va tanga ustasi",42,"#ffe6b0",1.4),"Usta")},
  {svg:A(SK("#2a2a32","#5a5a62")+letters(416,420,.2)+'<g '+d(1.4)+'><rect x="360" y="560" width="880" height="90" fill="#f6ecd4" stroke="#8a7a5a" stroke-width="4"/><text x="800" y="628" text-anchor="middle" style="font:900 64px Georgia,serif;letter-spacing:.32em" fill="#2a1a10">GUTENBERG</text></g>'+
   T(800,260,"Har bir harf — alohida metall bo‘lak",42,"#ffe6b0",1.4)+T(800,740,"harflar teskari quyiladi — qog‘ozda to‘g‘ri chiqadi",34,PAPER,1.8),"Ko‘chma harflar")},
  {svg:A(SK("#3a2a1a","#b8804a")+'<path d="M0 760h1600v140H0z" fill="#4a3020"/>'+press(560,760,1,.2)+
   page(1040,460,-10,.8)+page(1220,520,8,1)+page(1120,660,-4,1.2)+page(1340,700,12,1.4)+
   T(1180,280,"1445 · bosma mashina",44,"#ffe6b0",1.6),"Bosma mashina")},
  {svg:map([-10,36,26,58],function(k){var c=["Mayns","Venetsiya","Rim","Parij","London","Krakov","Sevilya","Bryugge"];
   return c.map(function(n,i){return city(n,k,.2+i*.12,i===0?"r":i%2?"t":"b",i?22:30,i?null:"#ffe6b0")}).join("")+arrow([8.27,50],[2.6,48.9],k,GOLD,.4,.1,.9)+arrow([8.27,50],[12.2,45.6],k,GOLD,.6,.1,.9)+arrow([8.27,50],[19.6,50.1],k,GOLD,.8,-.1,.9)+arrow([8.27,50],[-0.1,51.4],k,GOLD,1,-.1,.9)+
   lbl("Bilim butun Yevropaga tarqaldi",[8,38.5],k,34,"#ffe6b0",1.8)},"Kitoblar tarqaldi")}
 ];
 return F._player(host,S,fd,"gutenberg")};
})();
