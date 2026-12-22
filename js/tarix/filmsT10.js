/* =========================================================
   O‘zbekiston tarixi 10-sinf multfilmlari (XIX asr ii – XX asr).
   films7.js (F._m7) va filmsT8.js (F._m8) yordamchilaridan foydalanadi.
     toshkent1865 — Rossiya yurishi va Toshkent mudofaasi (3-mavzu)
     andijon1898  — Milliy-ozodlik harakatlari (6)
     jizzax1916   — 1916-yilgi qo‘zg‘olon (8)
     jadid        — Jadidchilik harakati (12)
     muxtoriyat   — Turkiston Muxtoriyati (18)
     ozssr        — Chegaralanish va O‘zbekiston SSR (22)
     qatagon      — Qatag‘on siyosati (25)
     urush1941    — Ikkinchi jahon urushi yillarida (26)
     mustaqillik  — Mustaqillik sari (31)
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,M=F&&F._m7,E=F&&F._m8;if(!M||!E)return;
var map=M.map,reg=M.reg,lbl=M.lbl,city=M.city,arrow=M.arrow,route=M.route,person=M.person,banner=M.banner,star8=M.star8,P=M.P,f1=M.f1;
var A=E.A,SK=E.SK,T=E.T,d=E.d,ground=E.ground,stars=E.stars,moon=E.moon,sun=E.sun,wall=E.wall,tower=E.tower,fire=E.fire,smoke=E.smoke,warrior=E.warrior,horseman=E.horseman,dome=E.dome,minaret=E.minaret,scroll=E.scroll,tree=E.tree;
var C=M.C,INK=C.INK,GOLD=C.GOLD,PAPER=C.PAPER,RUS="#5a6a4a",RED="#b5302a",GRN="#2f8a5a",SEP="#c9a46a",NAVY="#22304a";
var add={Oqmachit:[65.5,44.85],"Qo‘qon":[70.94,40.53],Andijon:[72.34,40.78],Jizzax:[67.84,40.12],Xiva:[60.36,41.38],"Farg‘ona":[71.78,40.38],Ashxobod:[58.38,37.95],Dushanbe:[68.78,38.56],Bishkek:[74.6,42.87],Olmaota:[76.9,43.25],Nukus:[59.6,42.46],Toshkent:[69.24,41.3],"Xo‘jand":[69.62,40.28],Chimkent:[69.6,42.3],Turkiston:[68.25,43.3]};
Object.keys(add).forEach(function(k){M.CITY[k]=add[k]});
var STY='<style>.m7 .chug{animation:t10ch .35s ease-in-out infinite alternate}.m7 .puff{animation:t10pf 2.2s ease-out infinite;transform-box:fill-box;transform-origin:center}.m7 .drive{animation:t10dv 6s linear infinite}.m7 .flyp{animation:t10fp 2.4s ease-out infinite}.m7 .boom{animation:t10bm 1.8s ease-out infinite;transform-box:fill-box;transform-origin:center}.m7 .crack{stroke-dasharray:900;stroke-dashoffset:900;animation:t10cr 2.4s ease forwards}'+
 '@keyframes t10ch{to{transform:translateY(-3px)}}@keyframes t10pf{0%{transform:translate(0,0) scale(.4);opacity:.8}100%{transform:translate(-60px,-160px) scale(1.6);opacity:0}}@keyframes t10dv{from{transform:translateX(-200px)}to{transform:translateX(260px)}}@keyframes t10fp{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(60px,-260px) rotate(200deg);opacity:0}}@keyframes t10bm{0%{transform:scale(.1);opacity:1}100%{transform:scale(1.4);opacity:0}}@keyframes t10cr{to{stroke-dashoffset:0}}</style>';
function AA(body,title){return A(STY+body,title)}
var ROBES=["#3f6a8a","#8a3a2a","#4a6a3a","#6a4a7a","#8a6a2a","#2f5a6a","#7a3a4a"],HATS=["#1a1a1a","#f3ead8","#2f4a2a","#5a2a1a","#ffffff"];
function crowd(x0,x1,y,n,s,dl,hats){var r="";for(var i=0;i<n;i++){var x=x0+(x1-x0)*(n>1?i/(n-1):.5);r+=person(x.toFixed(0),(y+(i%2)*14).toFixed(0),s,ROBES[i%ROBES.length],(hats||HATS)[i%(hats||HATS).length],(dl||0)+i*.06)}return r}
/* askar (miltiqli), y — oyoq */
function soldier(x,y,s,col,flip,dl,cap){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><path d="M-12 0l-2-50M12 0l2-50" stroke="#2a2a22" stroke-width="13" stroke-linecap="round"/><path d="M-26-46q0-70 26-76 26 6 26 76z" fill="'+col+'"/><path d="M-6-160L40-40" stroke="#4a3020" stroke-width="7" stroke-linecap="round"/><path d="M-10-170l4 14" stroke="#c9c2b4" stroke-width="4"/><path d="M22-96l10 30M-22-96l-6 34" stroke="'+col+'" stroke-width="12" stroke-linecap="round"/>'+
 '<circle cy="-136" r="17" fill="#e3b88a"/><path d="M-19-142h38v-12q-19-10-38 0z" fill="'+(cap||col)+'"/><path d="M8-142h16v4H8z" fill="#1a1a1a"/><circle cx="7" cy="-134" r="2.4" fill="#1a0f08"/></g></g>'}
function cannon(x,y,s,flip,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><path d="M-70-50l150-36 8 26-150 34z" fill="#3a3a3a"/><circle cx="-30" cy="-10" r="34" fill="none" stroke="#5a3a20" stroke-width="10"/><path d="M-30-44v68M-64-10h68" stroke="#5a3a20" stroke-width="6"/><g class="boom"><circle cx="100" cy="-74" r="30" fill="#ffd24a" opacity=".8"/></g></g></g>'}
function loco(x,y,s,n,dl,col){var w="";for(var i=0;i<(n||0);i++)w+='<g transform="translate('+(-260-i*230)+' 0)"><rect x="-100" y="-130" width="210" height="110" rx="8" fill="'+(col||"#6a3a2a")+'"/><rect x="-80" y="-112" width="40" height="34" fill="#f3d9a0" opacity=".8"/><rect x="-20" y="-112" width="40" height="34" fill="#f3d9a0" opacity=".8"/><rect x="40" y="-112" width="40" height="34" fill="#f3d9a0" opacity=".8"/><circle cx="-60" cy="-12" r="18" fill="#1a1a1a"/><circle cx="70" cy="-12" r="18" fill="#1a1a1a"/><path d="M110-40h40" stroke="#1a1a1a" stroke-width="6"/></g>';
 return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')">'+w+'<g class="chug"><rect x="-110" y="-150" width="150" height="130" rx="10" fill="#2a2a2a"/><rect x="-90" y="-136" width="60" height="50" fill="#f3d9a0" opacity=".85"/><path d="M40-100h120a30 30 0 0 1 30 30v50H40z" fill="#3a3a3a"/><rect x="110" y="-170" width="30" height="70" fill="#2a2a2a"/><path d="M190-30l30 30h-30z" fill="#b5302a"/>'+
 '<circle cx="-60" cy="-14" r="26" fill="#1a1a1a" stroke="#6a6a6a" stroke-width="6"/><circle cx="20" cy="-14" r="26" fill="#1a1a1a" stroke="#6a6a6a" stroke-width="6"/><circle cx="110" cy="-12" r="18" fill="#1a1a1a"/><circle cx="160" cy="-12" r="18" fill="#1a1a1a"/></g>'+
 [0,1,2].map(function(i){return '<circle class="puff" style="animation-delay:'+(i*.7)+'s" cx="125" cy="-190" r="34" fill="#d8d0c4" opacity=".7"/>'}).join("")+'</g></g>'}
function rails(y){return '<path d="M0 '+y+'h1600" stroke="#4a3a2a" stroke-width="8"/><path d="M0 '+(y+14)+'h1600" stroke="#4a3a2a" stroke-width="4" stroke-dasharray="30 30"/>'}
function factory(x,y,w,h,col,dl){var ch="";for(var i=0;i<3;i++){var cx=x+w*.2+i*w*.3;ch+='<rect x="'+(cx-14)+'" y="'+(y-h-130)+'" width="28" height="130" fill="#5a4a44"/>'+[0,1].map(function(j){return '<circle class="puff" style="animation-delay:'+(i*.5+j*1.1)+'s" cx="'+cx+'" cy="'+(y-h-150)+'" r="30" fill="#6a6260" opacity=".6"/>'}).join("")}
 var saw="";for(var j=0;j<5;j++)saw+='<path d="M'+(x+j*w/5)+' '+(y-h)+'l'+(w/5)+' -50v50z" fill="'+col+'"/>';
 return '<g '+d(dl||0)+'>'+ch+saw+'<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="'+col+'"/>'+[0,1,2,3,4,5].map(function(k){return '<rect x="'+(x+20+k*(w-40)/6)+'" y="'+(y-h+30)+'" width="'+((w-40)/6-20)+'" height="'+(h*.4)+'" fill="#f3d9a0" opacity=".7"/>'}).join("")+'</g>'}
function paper(x,y,w,h,title,dl,sub){var ln="";for(var i=0;i<6;i++)ln+='<rect x="'+(x-w/2+24+(i%2)*(w/2-12))+'" y="'+(y-h/2+110+Math.floor(i/2)*44)+'" width="'+(w/2-48)+'" height="10" fill="#8a7a5a"/><rect x="'+(x-w/2+24+(i%2)*(w/2-12))+'" y="'+(y-h/2+128+Math.floor(i/2)*44)+'" width="'+(w/2-80)+'" height="8" fill="#a89a7a"/>';
 return '<g '+d(dl||0)+'><g transform="rotate(-3 '+x+' '+y+')"><rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" fill="#efe2c2" stroke="#6a5a3a" stroke-width="4"/><text x="'+x+'" y="'+(y-h/2+64)+'" text-anchor="middle" style="font:900 48px \'Playfair Display\',Georgia,serif" fill="#2a1a10">'+title+'</text><path d="M'+(x-w/2+20)+' '+(y-h/2+84)+'h'+(w-40)+'" stroke="#2a1a10" stroke-width="4"/>'+(sub?'<text x="'+x+'" y="'+(y-h/2+102)+'" text-anchor="middle" style="font:700 16px Onest,sans-serif" fill="#5a4a2a">'+sub+'</text>':'')+ln+'</g></g>'}
function board(x,y,w,h,txt,dl){return '<g '+d(dl||0)+'><rect x="'+(x-w/2-10)+'" y="'+(y-h/2-10)+'" width="'+(w+20)+'" height="'+(h+20)+'" fill="#6a4a2a"/><rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" fill="#1f3a2c"/><text x="'+x+'" y="'+(y+18)+'" text-anchor="middle" style="font:700 52px Georgia,serif" fill="#f3f0e0">'+txt+'</text></g>'}
function desk(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><path d="M-80-60h160l-10 14H-70z" fill="#8a5a33"/><path d="M-70-46v46M70-46v46" stroke="#5a3a20" stroke-width="8"/><path d="M-60-20h120" stroke="#5a3a20" stroke-width="6"/></g>'}
function globe(x,y,r,dl){return '<g '+d(dl||0)+'><path d="M'+x+' '+(y+r)+'v40M'+(x-30)+' '+(y+r+40)+'h60" stroke="#6a4a2a" stroke-width="8"/><g class="spinS"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#3a7ab0"/><path d="M'+(x-r*.6)+' '+(y-r*.3)+'q20-30 50-10t30 30q-20 20-50 10z M'+(x+r*.1)+' '+(y+r*.2)+'q20-10 30 10t-10 30q-20-10-20-40z" fill="#5aa05a"/></g></g>'}
function tank(x,y,s,flip,dl,col){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><rect x="-150" y="-60" width="300" height="60" rx="30" fill="#2a2a24"/>'+[-110,-55,0,55,110].map(function(c){return '<circle cx="'+c+'" cy="-30" r="20" fill="#4a4a40"/>'}).join("")+'<path d="M-130-60l20-50h220l20 50z" fill="'+(col||"#4a5a3a")+'"/><path d="M-60-110l10-40h100l10 40z" fill="'+(col||"#4a5a3a")+'"/><path d="M50-135h170" stroke="'+(col||"#4a5a3a")+'" stroke-width="16" stroke-linecap="round"/></g></g>'}
function car(x,y,s,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-150-30q0-40 40-44l40-50h150l50 50q40 4 40 44v30h-320z" fill="#111"/><path d="M-60-116h70v40h-100zM30-116h60l36 40H30z" fill="#ffd77a" opacity=".55"/><circle cx="-90" cy="0" r="28" fill="#222" stroke="#555" stroke-width="6"/><circle cx="110" cy="0" r="28" fill="#222" stroke="#555" stroke-width="6"/><path d="M170-40l220-60v120z" fill="#ffe9a0" opacity=".22"/></g></g>'}
function hall(c1,c2){var col="";for(var i=0;i<6;i++)col+='<rect x="'+(70+i*290)+'" y="180" width="44" height="560" fill="'+c2+'"/><rect x="'+(56+i*290)+'" y="170" width="72" height="22" fill="'+c2+'"/>';return '<rect width="1600" height="900" fill="'+c1+'"/>'+col+'<rect y="740" width="1600" height="160" fill="#5a3a24"/><path d="M0 740h1600" stroke="#3a2414" stroke-width="6"/>'}
function podium(x,y,dl){return '<g '+d(dl||0)+'><path d="M'+(x-70)+' '+y+'l14-120h112l14 120z" fill="#7a2a1e"/><path d="M'+(x-80)+' '+(y-120)+'h160v-16h-160z" fill="#5a1a12"/></g>'}
function fw(x,y,col,dl){var r="";for(var i=0;i<12;i++){var a=i*Math.PI/6;r+='<path d="M'+x+' '+y+'l'+(Math.cos(a)*90).toFixed(0)+' '+(Math.sin(a)*90).toFixed(0)+'" stroke="'+col+'" stroke-width="6" stroke-linecap="round"/>'}return '<g class="boom" style="animation-delay:'+dl+'s">'+r+'</g>'}
function skyline(y,col){return '<path d="M0 '+y+'v-120h90v-60h70v90h80v-150h60v150h90v-70h120v-40h40v110h110v-200h50v200h90v-90h130v60h80v-130h70v130h120v-60h110v80h120v-40h120V'+y+'z" fill="'+col+'"/>'}
function papersFly(x,y,n,dl){var r="";for(var i=0;i<n;i++)r+='<rect class="flyp" style="animation-delay:'+((dl||0)+i*.25).toFixed(2)+'s" x="'+(x+(i%5)*40-80)+'" y="'+(y+(i%3)*20)+'" width="34" height="44" fill="#f3ead8" stroke="#8a7a5a" stroke-width="2"/>';return r}
function ketmon(x,y,dl){return '<g '+d(dl||0)+'><path d="M'+x+' '+y+'v-140" stroke="#6b4a2a" stroke-width="8"/><path d="M'+(x-30)+' '+(y-140)+'h60l-8 30h-44z" fill="#8a8a8a"/></g>'}
function memorial(cx,base,dl){var c="";for(var i=0;i<8;i++)c+='<rect x="'+(cx-230+i*62)+'" y="'+(base-260)+'" width="22" height="260" fill="#efe6d6"/>';
 return '<g '+d(dl||0)+'><rect x="'+(cx-270)+'" y="'+base+'" width="540" height="30" fill="#d8ccb6"/>'+c+'<rect x="'+(cx-260)+'" y="'+(base-290)+'" width="520" height="34" fill="#e8dcc6"/><path d="M'+(cx-220)+' '+(base-290)+'Q'+cx+' '+(base-520)+' '+(cx+220)+' '+(base-290)+'z" fill="#2f7ab0" stroke="'+GOLD+'" stroke-width="5"/><path d="M'+cx+' '+(base-462)+'v-40" stroke="'+GOLD+'" stroke-width="6"/></g>'}

/* =============== 1. Toshkent mudofaasi (3-mavzu) =============== */
F.toshkent1865=function(host,fd){
 var S=[
  {svg:map([58,38,76,49],function(k){return reg([[66,45.5],[70,44.5],[72.5,43],[74.5,41.5],[72.8,39.6],[70,39.7],[68,40.2],[66.5,42.5],[65,44.5]],"#3f8a6a",k,0,.25)+lbl("QO‘QON XONLIGI",[71,41.9],k,30,INK,.3)+
   arrow([61.5,48.2],[65.4,45],k,RUS,.5,.08,1.4)+arrow([65.5,44.85],[68.2,43.3],k,RUS,1.1,.05,1.3)+arrow([68.25,43.3],[69.2,41.5],k,RUS,1.7,.05,1.3)+arrow([75.5,45.8],[70,42.6],k,RUS,2.1,-.1,1.2)+
   city("Oqmachit",k,.8,"r",30,"#ffe6b0")+city("Turkiston",k,1.3,"r")+city("Toshkent",k,1.9,"l",32,"#ffe6b0")+city("Qo‘qon",k,2,"b")+lbl("ROSSIYA IMPERIYASI",[62,46.4],k,30,"#ffe6b0",.3)},"Rossiya janubga yuradi")},
  {svg:AA(SK("#3a4050","#c89a6a")+ground(700,"#a8885a","#8a6a3a")+wall(560,440,560,270,"#b89a6a",.1)+tower(560,710,90,320,"#a8885a")+tower(1120,710,90,320,"#a8885a")+
   warrior(700,440,.9,"#3f6a4a","#e8e0d0",0,.4,"bow")+warrior(820,440,.9,"#3f6a4a","#e8e0d0",0,.5,"sword")+warrior(960,440,.9,"#3f6a4a","#e8e0d0",1,.6,"bow")+
   cannon(250,800,1.1,0,.7)+[0,1,2,3].map(function(i){return soldier(110+i*80,860,.7,RUS,0,.9+i*.1,"#2a3a2a")}).join("")+cannon(1380,800,1.1,1,.8)+[0,1,2].map(function(i){return soldier(1300+i*90,870,.7,RUS,1,1+i*.1,"#2a3a2a")}).join("")+smoke(400,330,1.2,.5)+
   T(840,205,"400 himoyachi — 3 000 dan ortiq askar",38,"#ffe6b0",1.2)+T(840,255,"20 kunlik qamal",34,"#ffe6b0",1.6),"1853 · Oqmachit")},
  {svg:AA(SK("#6a8ab0","#f0d0a0")+ground(720,"#b8985a","#9a7a3a")+wall(80,470,1440,250,"#c8a874",.1)+
   [0,1,2,3,4,5].map(function(i){return '<g '+d(.3+i*.1)+'><path d="M'+(170+i*240)+' 720v-120q50-60 100 0v120z" fill="#3a2414"/><path d="M'+(160+i*240)+' 600q60-80 120 0" stroke="'+GOLD+'" stroke-width="6" fill="none"/></g>'}).join("")+
   minaret(800,470,240,.4)+horseman(1150,800,.75,"#f3ead8","#2f6a4a","#e8e0d0",0,1)+banner(1290,790,GRN)+
   T(800,250,"12 darvozali Toshkent",46,"#3b2414",.8)+T(560,840,"Amirlashkar Alimqul",36,"#ffe6b0",1.4),"Shahar mudofaasi")},
  {svg:AA(SK("#4a5a6a","#d8b080")+'<path d="M0 520l300-120 260 110 300-150 280 140 460-120v620H0z" fill="#7a6a5a"/>'+
   '<path d="M0 640h700" stroke="#2f6f96" stroke-width="60"/><path class="flow" d="M0 640h700" stroke="#9ad0e8" stroke-width="5" stroke-dasharray="30 30"/>'+
   '<path d="M700 600l40 40-40 40" stroke="#6a4a2a" stroke-width="18" fill="none"/><path class="crack" d="M720 580l20 30-24 30 28 34" stroke="#1a0f08" stroke-width="6" fill="none"/>'+
   '<path d="M760 640h840" stroke="#8a6a3a" stroke-width="56" stroke-linecap="round"/><path d="M800 640h760" stroke="#6a4a2a" stroke-width="10" stroke-dasharray="6 26"/>'+
   [0,1,2].map(function(i){return soldier(160+i*90,860,.7,RUS,0,.8+i*.1,"#2a3a2a")}).join("")+[0,1,2,3].map(function(i){return warrior(1000+i*120,870,.75,ROBES[i],"#f3ead8",1,1+i*.1,i%2?"sword":"none")}).join("")+
   T(400,300,"Chirchiq to‘g‘oni buzildi",42,"#ffe6b0",.6)+T(1180,500,"Shahar suvsiz!",44,"#ffe6b0",1.2)+T(1200,740,"ko‘cha janglari",30,PAPER,1.6),"1865 · Suvsiz qolgan shahar")},
  {svg:AA(SK("#8a9ab0","#f0dcb0")+ground(740,"#c8b080","#a89060")+
   '<g '+d(.2)+'><rect x="460" y="420" width="680" height="320" fill="#efe6d0"/><path d="M430 420h740l-370-130z" fill="#d8ccb0"/>'+[0,1,2,3,4,5].map(function(i){return '<rect x="'+(500+i*112)+'" y="440" width="30" height="300" fill="#fff"/>'}).join("")+'<rect x="740" y="600" width="120" height="140" fill="#5a3a24"/></g>'+
   soldier(400,880,.8,RUS,0,.8,"#2a3a2a")+soldier(1200,880,.8,RUS,1,.9,"#2a3a2a")+crowd(130,330,680,3,.9,1.2)+crowd(1300,1500,680,3,.9,1.3)+
   T(800,250,"1867 · Turkiston general-gubernatorligi",38,"#3b2414",1.4)+T(800,330,"markazi — Toshkent",34,"#3b2414",1.8),"Mustamlaka boshqaruvi")}
 ];
 return F._player(host,S,fd,"toshkent1865")};

/* =============== 2. Milliy-ozodlik harakatlari (6-mavzu) =============== */
F.andijon1898=function(host,fd){
 var S=[
  {svg:AA(SK("#6a6a70","#c8b090")+ground(720,"#9a8a6a","#7a6a4a")+factory(900,720,560,220,"#7a5a4a",.2)+
   '<g '+d(.6)+'><path d="M120 720v-160h300v160z" fill="#c8a874"/><path d="M100 560h340l-30-50H130z" fill="#8a3a2a"/></g>'+person(270,560,1,"#6a4a2a","#f3ead8",.8)+'<path class="ap" style="animation-delay:1s" d="M200 690h140" stroke="#8a6a3a" stroke-width="10"/>'+
   T(1180,330,"Arzon fabrika mollari",40,"#ffe6b0",1.2)+T(280,480,"hunarmand ishsiz",32,"#ffe6b0",1.6)+T(800,820,"Soliqlar ham ko‘paydi",36,"#ffe6b0",2),"Bozor o‘zgardi")},
  {svg:AA(SK("#7a9ab8","#f0d8a8")+ground(640,"#8aa05a","#6a8a3a")+'<path d="M0 700h1600" stroke="#6a8a3a" stroke-width="4" stroke-dasharray="40 20"/>'+
   [0,1,2].map(function(i){return '<g '+d(.2+i*.15)+'><rect x="'+(900+i*200)+'" y="520" width="150" height="120" fill="#d8c8a8"/><path d="M'+(890+i*200)+' 520h170l-85-70z" fill="#7a3a2a"/></g>'}).join("")+
   person(400,480,1.1,"#4a6a3a","#f3ead8",.6)+
   T(1100,330,"Eng yaxshi yerlar — ko‘chirib keltirilganlarga",34,"#3b2414",1.1)+T(420,420,"dehqon",30,"#3b2414",1.4)+T(800,820,"Vaqf mulklari qisqardi",36,"#ffe6b0",1.8),"Yer masalasi")},
  {svg:AA(SK("#3a3a40","#9a7a5a")+ground(720,"#7a6a5a","#5a4a3a")+'<g '+d(.2)+'><rect x="1000" y="380" width="520" height="340" fill="#c8b8a0"/><path d="M980 380h560l-280-110z" fill="#8a7a6a"/><rect x="1200" y="580" width="110" height="140" fill="#3a2a1a"/></g>'+
   soldier(1100,860,.75,RUS,1,.5,"#2a3a2a")+soldier(1420,860,.75,RUS,1,.6,"#2a3a2a")+crowd(120,880,620,8,.85,.8)+
   T(560,320,"1892 · Toshkent",44,"#ffe6b0",1.2)+T(560,400,"«Vabo isyoni»",40,"#ffe6b0",1.6),"Kamsitishlarga qarshi")},
  {svg:AA(SK("#0e1630","#2a3050")+stars(60,380)+moon(1380,170,52)+ground(720,"#2a2a30","#1a1a22")+
   '<g '+d(.2)+'><rect x="1000" y="420" width="560" height="300" fill="#4a4a54"/>'+[0,1,2,3].map(function(i){return '<rect x="'+(1040+i*130)+'" y="480" width="60" height="70" fill="#ffd77a" opacity=".6"/>'}).join("")+'</g>'+
   person(360,520,1.2,"#f3ead8","#ffffff",.5)+T(360,470,"Dukchi eshon",30,"#ffe6b0",.7)+[0,1,2,3,4].map(function(i){return warrior(520+i*90,860,.75,ROBES[i],"#f3ead8",0,.9+i*.1,i%2?"sword":"none")}).join("")+
   T(800,300,"1898 · Andijon kazarmasiga hujum",40,"#ffe6b0",1.4),"Andijon qo‘zg‘oloni")},
  {svg:AA(SK("#c8805a","#f0d8a8")+sun(800,560,110)+ground(660,"#8a6a4a","#6a4a2a")+smoke(300,380,1.4,.2)+smoke(1300,360,1.2,.6)+
   crowd(500,1100,520,5,.95,.6)+T(800,300,"Qo‘zg‘olon bostirildi…",42,"#3b2414",1)+T(800,820,"…ammo ozodlik uchun kurash to‘xtamadi",36,"#ffe6b0",1.6),"Kurash davom etadi")}
 ];
 return F._player(host,S,fd,"andijon1898")};

/* =============== 3. 1916-yilgi qo‘zg‘olon (8-mavzu) =============== */
F.jizzax1916=function(host,fd){
 var S=[
  {svg:AA(SK("#7a8090","#d8c0a0")+'<path d="M0 560l300-80 300 60 400-100 600 90v370H0z" fill="#8a7a6a"/>'+rails(760)+'<g class="drive">'+loco(1000,760,.9,3,.2,"#5a3a2a")+'</g>'+
   T(800,300,"1916-yil · Birinchi jahon urushi",42,"#3b2414",.6)+T(800,380,"Front ortiga mardikorlar kerak",36,"#3b2414",1.2),"Urush va mardikorlik")},
  {svg:AA(SK("#4a4050","#a88a6a")+hall("#6a5a4a","#8a7a62")+scroll(800,300,620,"",.2)+T(800,290,"25-iyun farmoni",40,"#3b2414",.5)+T(800,340,"19–43 yoshli erkaklar",30,"#3b2414",.8)+
   person(500,560,1.1,"#2a3a4a","#1a1a1a",1)+person(1100,560,1.1,"#6a4a2a","#f3ead8",1.1)+'<g class="ap" style="animation-delay:1.5s">'+[0,1,2].map(function(i){return '<circle cx="'+(760+i*36)+'" cy="'+(680-i*8)+'" r="16" fill="'+GOLD+'" stroke="#8a6a1a" stroke-width="3"/>'}).join("")+'</g>'+
   T(800,830,"Ro‘yxatlarda pora va nohaqlik",36,"#ffe6b0",1.8),"Safarbarlik farmoni")},
  {svg:AA(SK("#8a9ab0","#e8d0a0")+ground(700,"#b89a6a","#9a7a4a")+'<g '+d(.2)+'><rect x="1080" y="440" width="420" height="260" fill="#d8c8a8"/><path d="M1060 440h460l-230-90z" fill="#8a6a4a"/></g>'+
   crowd(150,900,560,7,.9,.4)+papersFly(560,460,10,.9)+T(700,300,"Urgut, Dahbed…",42,"#3b2414",1)+T(700,380,"Ro‘yxatlar yirtib tashlandi!",40,"#3b2414",1.4),"Xalq ko‘chaga chiqdi")},
  {svg:AA(SK("#5a4030","#d89a5a")+ground(700,"#a87a4a","#8a5a2a")+[0,1,2,3,4,5,6].map(function(i){return ketmon(260+i*170,700,.3+i*.08)}).join("")+
   crowd(180,620,560,3,.9,.4,["#f3ead8","#1a1a1a","#ffffff"])+crowd(980,1420,560,3,.9,.6,["#ffffff","#1a1a1a","#f3ead8"])+person(800,430,1.2,"#8a3a2a","#f3ead8",1)+T(800,400,"Damin kulol",34,"#ffe6b0",1.2)+
   T(800,280,"1916-yil iyul · Jizzax",44,"#ffe6b0",1.5),"Jizzax qo‘zg‘oloni")},
  {svg:AA(SK("#2a1a1a","#8a3a2a")+ground(700,"#5a3a2a","#3a2a1a")+
   [0,1,2].map(function(i){return '<g '+d(.2+i*.2)+'><rect x="'+(250+i*420)+'" y="560" width="200" height="140" fill="#6a4a3a"/><path d="M'+(240+i*420)+' 560h220l-110-80z" fill="#4a2a1a"/></g>'+fire(350+i*420,560,.7+i*.1)}).join("")+
   [0,1,2,3].map(function(i){return soldier(300+i*300,880,.7,RUS,i%2,1+i*.1,"#2a3a2a")}).join("")+smoke(800,260,1.6,.4)+
   T(800,260,"Qishloqlar yondirildi",42,"#ffe6b0",1.4)+T(800,340,"«Jizzax fojiasi»",44,"#ffe6b0",1.8),"Shafqatsiz bostirish")}
 ];
 return F._player(host,S,fd,"jizzax1916")};

/* =============== 4. Jadidchilik (12-mavzu) =============== */
F.jadid=function(host,fd){
 var S=[
  {svg:AA(hall("#7a5a3a","#8a6a4a")+'<rect x="0" y="740" width="1600" height="160" fill="#8a3a2a"/>'+person(1240,440,1.3,"#f3ead8","#ffffff",.2)+T(1240,390,"domla",30,"#ffe6b0",.4)+
   [0,1,2,3,4].map(function(i){return person(220+i*170,600,.8,ROBES[i],HATS[i%3],.5+i*.1)}).join("")+
   T(620,300,"Yillab o‘qiydi…",42,"#ffe6b0",1)+T(620,380,"…ammo savod chiqmaydi",38,"#ffe6b0",1.5),"Eski usul maktabi")},
  {svg:AA(SK("#3a4a5a","#c8b090")+paper(1050,480,560,520,"Tarjimon",.3,"Boqchasaroy · 1883")+person(330,420,1.3,"#2a3a4a","#1a1a1a",.8)+T(330,370,"Ismoil G‘aspirali",32,"#ffe6b0",1)+
   T(560,830,"Yangi usul g‘oyasi butun turkiy dunyoga yoyildi",32,"#ffe6b0",1.6),"«Tarjimon» gazetasi")},
  {svg:AA(hall("#c8b090","#d8c8a8")+board(800,320,520,170,"Savod",.2)+globe(1320,520,70,.4)+
   '<g '+d(.5)+'><rect x="110" y="200" width="300" height="200" fill="#e8dcc0" stroke="#6a4a2a" stroke-width="6"/><path d="M140 260q60-30 120 0t120-10M150 330q80 20 220-10" stroke="#3a7ab0" stroke-width="6" fill="none"/></g>'+
   [0,1,2].map(function(i){return desk(400+i*330,740,1.4,.6+i*.1)+person(400+i*330,560,.8,ROBES[i+2],HATS[i],.8+i*.1)}).join("")+T(800,500,"parta · xarita · globus",34,"#3b2414",1.4),"Yangi usul maktabi")},
  {svg:AA(SK("#4a3a5a","#d0a070")+paper(330,470,400,420,"Taraqqiy",.2)+
   '<g '+d(.5)+'><rect x="620" y="300" width="400" height="360" fill="#5a1a1a"/><path d="M620 300q100 80 0 360M1020 300q-100 80 0 360" fill="#8a2a22"/><rect x="600" y="280" width="440" height="30" fill="'+GOLD+'"/></g>'+person(820,440,.9,"#2a4a6a","#1a1a1a",.9)+
   '<g '+d(.8)+'>'+[0,1,2,3,4].map(function(i){return '<rect x="'+(1140+i*60)+'" y="'+(440-i%2*20)+'" width="46" height="'+(220+i%2*20)+'" fill="'+ROBES[i]+'" stroke="#1a0f08" stroke-width="3"/>'}).join("")+'</g>'+
   T(330,760,"gazeta",32,"#ffe6b0",1.2)+T(820,760,"teatr",32,"#ffe6b0",1.3)+T(1260,760,"kutubxona",32,"#ffe6b0",1.4),"Millatni uyg‘otish")},
  {svg:AA(SK("#f0b070","#fff0c8")+sun(800,620,160)+ground(700,"#c89a5a","#a87a3a")+
   '<g '+d(.3)+'><path d="M620 560l180-40 180 40v-150l-180-40-180 40z" fill="#f3ead8" stroke="#6a4a2a" stroke-width="6"/><path d="M800 520v-150" stroke="#6a4a2a" stroke-width="5"/></g>'+
   T(800,280,"Ilm — taraqqiyot va ozodlik kaliti",44,"#3b2414",.8)+crowd(200,520,560,3,.9,1.2)+crowd(1080,1400,560,3,.9,1.3),"Jadidlar shiori")}
 ];
 return F._player(host,S,fd,"jadid")};

/* =============== 5. Turkiston Muxtoriyati (18-mavzu) =============== */
F.muxtoriyat=function(host,fd){
 var S=[
  {svg:AA(SK("#2a2030","#7a3a2a")+'<path class="ap" d="M1200 140l-50 120h50l-40 120" stroke="#fff6c0" stroke-width="8" fill="none"/>'+ground(720,"#3a2a2a","#2a1a1a")+
   scroll(800,420,640,"",.3)+T(800,410,"1917-yil oktyabr",42,"#3b2414",.6)+T(800,460,"Petrogradda bolsheviklar to‘ntarishi",28,"#3b2414",1)+
   T(800,760,"Turkiston taqdiri qil ustida",40,"#ffe6b0",1.6),"Bo‘ronli yil")},
  {svg:AA(hall("#5a4a3a","#7a6a52")+podium(800,620,.2)+person(800,330,1,"#2a4a6a","#1a1a1a",.4)+
   [0,1,2,3,4,5,6,7].map(function(i){return person(140+i*190,640,.75,ROBES[i%7],HATS[i%5],.6+i*.06)}).join("")+
   T(800,250,"26–28-noyabr · Qo‘qon",42,"#ffe6b0",1)+T(800,852,"Favqulodda IV qurultoy",32,"#ffe6b0",1.4),"Qurultoy")},
  {svg:AA(SK("#0b1430","#24305a")+stars(80,500)+moon(800,330,90)+ground(760,"#1a2240","#121a30")+
   T(800,560,"27-noyabr kechasi",40,"#ffe6b0",.6)+T(800,640,"TURKISTON MUXTORIYATI",58,"#ffe6b0",1)+T(800,852,"«Milliy laylatulqadrimiz!» — Fitrat",32,"#ffe6b0",1.6),"Muxtoriyat e’lon qilindi")},
  {svg:AA(SK("#6a9ac0","#f0e0b0")+ground(700,"#9a8a5a","#7a6a3a")+[0,1,2,3,4].map(function(i){return banner(220+i*290,640,i%2?GRN:"#3a7ab0",i%2)}).join("")+crowd(120,1480,540,9,.9,.4)+
   T(800,300,"«Yashasin Muxtoriyatli Turkiston!»",44,"#3b2414",1.2),"Xalq quvonchi")},
  {svg:AA(SK("#1a1010","#7a2a1a")+wall(0,520,1600,200,"#5a3a2a",.1)+fire(300,520,1)+fire(800,520,1.2)+fire(1300,520,1)+smoke(600,260,1.6,.4)+
   [0,1,2].map(function(i){return soldier(380+i*420,880,.75,"#3a2a2a",i%2,.8+i*.1,"#2a1a1a")}).join("")+
   T(800,250,"1918-yil fevral · Qo‘qon qonga botirildi",36,"#ffe6b0",1)+T(800,330,"72 kun · istiqlol g‘oyasi yashab qoldi",34,"#ffe6b0",1.6),"Muxtoriyat fojiasi")}
 ];
 return F._player(host,S,fd,"muxtoriyat")};

/* =============== 6. Chegaralanish va O‘zSSR (22-mavzu) =============== */
var R={uz:[[56,45.5],[58.5,45.6],[61,44.4],[62.5,43.6],[64.5,43.6],[66,43],[68.3,41.2],[69,41.5],[70.2,41.4],[71.6,41.5],[73.1,40.8],[71.6,40.2],[70.6,40.1],[69.6,40.2],[68.6,39.2],[67.6,39.1],[67.8,37.2],[66.6,37.4],[65.5,38.3],[64.2,38.9],[62.4,40],[61.2,41.2],[60,41.9],[58,42.5],[56,41.3]],
 tm:[[52.5,41.8],[56,41.3],[58,42.5],[60,41.9],[61.2,41.2],[62.4,40],[64.2,38.9],[65.5,38.3],[66.6,37.4],[64.5,36.2],[61.2,35.6],[60,37],[57,38.2],[53.9,37.3],[53,39.5]],
 tj:[[67.6,39.1],[68.6,39.2],[69.6,40.2],[70.6,40.1],[70.7,40.9],[69.4,40.6],[69.6,39.7],[73.6,39.4],[75,38.5],[74.9,37.2],[71.5,36.7],[70,37.5],[67.8,37.2]],
 kg:[[69.6,39.7],[73.6,39.4],[75,40.2],[78.5,41.5],[80.2,42.2],[78.5,42.9],[75,42.8],[71,42.7],[70.4,42],[71.6,41.5],[73.1,40.8],[71.6,40.2],[70.6,40.1],[70.7,40.9],[69.4,40.6]],
 kz:[[52,46.8],[56,45.5],[58.5,45.6],[61,44.4],[62.5,43.6],[64.5,43.6],[66,43],[68.3,41.2],[69,41.5],[70.4,42],[71,42.7],[75,42.8],[78.5,42.9],[80,44.8],[80,46.8]],
 tassr:[[56,45.5],[61,46.5],[66,46.5],[72,46],[80,45.5],[80.2,42.2],[75,40.2],[73.6,39.4],[69.6,39.7],[68.6,39.2],[67.6,39.1],[66.4,39.6],[65.2,40.6],[63.5,41.8],[62,43],[60.5,44],[58.5,45.6]],
 bx:[[61.2,41.2],[62.4,40],[64.2,38.9],[65.5,38.3],[66.6,37.4],[67.8,37.2],[70,37.5],[71.5,36.7],[73,38.5],[69.6,39.7],[68.6,39.2],[67.6,39.1],[66.4,39.6],[65.2,40.6],[63.5,41.8],[62,42]],
 xr:[[58,42.5],[60,41.9],[61.2,41.2],[62,42],[63.5,41.8],[62,43],[60.5,44],[58.5,45.6],[56,45.5],[56,41.3]]};
var BX10=[52,35.5,80.5,47.5];
F.ozssr=function(host,fd){
 var S=[
  {svg:map(BX10,function(k){return reg(R.tassr,"#3f6a8a",k,0,.35)+reg(R.bx,"#8a6a2a",k,.3,.4)+reg(R.xr,"#6a8a4a",k,.6,.4)+lbl("TURKISTON ASSR",[71,43.6],k,34,INK,.6)+lbl("BXSR",[66.5,38.6],k,34,INK,.9)+lbl("XXSR",[59.2,43.4],k,30,INK,1.1)+
   lbl("1918–1924 · uch respublika",[70,36.6],k,32,"#ffe6b0",1.6)},"1924-yilgacha")},
  {svg:AA(hall("#4a4a5a","#6a6a7a")+person(460,420,1.2,"#2a3a4a","#1a1a1a",.3)+person(760,420,1.2,"#3a4a3a","#1a1a1a",.5)+T(460,370,"Risqulov",30,"#ffe6b0",.6)+T(760,370,"Xo‘janov",30,"#ffe6b0",.8)+
   scroll(1220,420,420,"",.9)+T(1220,410,"Yagona Turkiston",34,"#3b2414",1.1)+T(1220,455,"bo‘linmasin!",28,"#3b2414",1.3)+T(800,840,"Markaz: «panturkizm!»",38,"#ffe6b0",1.8),"Yagona Turkiston g‘oyasi")},
  {svg:map(BX10,function(k){return reg(R.uz,"#3a7ab0",k,.2,.45)+reg(R.tm,"#4a9a5a",k,.5,.4)+reg(R.tj,"#c88a3a",k,.8,.45,1)+reg(R.kg,"#a84a4a",k,1.1,.35)+reg(R.kz,"#8a7a4a",k,1.3,.25)+
   lbl("O‘zbekiston SSR",[64.6,41.2],k,30,INK,1.4)+lbl("Turkmaniston SSR",[58.5,39.2],k,26,INK,1.5)+lbl("Tojikiston ASSR",[71.5,38.2],k,22,INK,1.6)+lbl("Qoraqirg‘iz",[75.5,41.6],k,24,INK,1.7)+lbl("Qozog‘iston ASSR",[66,45.4],k,28,INK,1.8)+
   lbl("1924-yil 27-oktyabr",[60,36.6],k,32,"#ffe6b0",2)},"Yangi chegaralar")},
  {svg:AA(hall("#5a3a2a","#7a5a42")+podium(800,620,.2)+person(800,330,1,"#2a3a4a","#1a1a1a",.4)+T(800,280,"Fayzulla Xo‘jayev",32,"#ffe6b0",.6)+
   [0,1,2,3,4,5,6,7].map(function(i){return person(140+i*190,640,.75,ROBES[i%7],HATS[i%5],.7+i*.06)}).join("")+
   T(800,852,"1925-yil fevral · Buxoro · Deklaratsiya",32,"#ffe6b0",1.4),"O‘zbekiston SSR tuzildi")},
  {svg:map([62.5,38.6,71,42.4],function(k){return reg(R.uz,"#3a7ab0",k,0,.3)+city("Buxoro",k,.2,"b",32,"#ffe6b0")+city("Samarqand",k,.8,"b",32,"#ffe6b0")+city("Toshkent",k,1.6,"t",36,"#ffe6b0")+
   arrow([64.42,39.77],[66.9,39.65],k,RED,.5,-.12,1.4)+arrow([66.97,39.65],[69.15,41.2],k,RED,1.2,-.12,1.4)+lbl("1925",[65.7,39.25],k,30,"#ffe6b0",.7)+lbl("1930",[68.5,40.2],k,30,"#ffe6b0",1.4)+lbl("Poytaxt ko‘chdi",[69.4,39.3],k,30,PAPER,1.9)},"Uch poytaxt")}
 ];
 return F._player(host,S,fd,"ozssr")};

/* =============== 7. Qatag‘on (25-mavzu) =============== */
F.qatagon=function(host,fd){
 var S=[
  {svg:AA('<rect width="1600" height="900" fill="#1e1a1a"/><path d="M500 0l-200 900h1000L1100 0z" fill="#ffe6a0" opacity=".08"/>'+'<path d="M760 0v160" stroke="#555" stroke-width="4"/><path d="M700 160h120l-20-40h-80z" fill="#3a3a3a"/>'+
   '<g '+d(.2)+'><rect x="300" y="560" width="1000" height="40" fill="#5a3a24"/><path d="M340 600v220M1260 600v220" stroke="#3a2414" stroke-width="16"/></g>'+
   [0,1,2,3].map(function(i){return '<g '+d(.5+i*.2)+'><rect x="'+(420+i*200)+'" y="'+(470-i*6)+'" width="160" height="90" fill="#c8b890" stroke="#6a5a3a" stroke-width="3"/><text x="'+(500+i*200)+'" y="'+(525-i*6)+'" text-anchor="middle" style="font:900 26px Onest,sans-serif" fill="'+RED+'">ISH №'+(18+i*7)+'</text></g>'}).join("")+
   T(800,300,"«Qosimovchilik», «inog‘omovchilik»…",40,"#ffe6b0",1.4)+T(800,380,"soxta ishlar to‘qildi",36,"#ffe6b0",1.8),"Uydirma ayblar")},
  {svg:AA(SK("#3a3a44","#8a7a6a")+ground(720,"#5a5a5a","#3a3a3a")+'<g '+d(.2)+'><rect x="160" y="380" width="460" height="340" fill="#a89878"/><rect x="300" y="560" width="120" height="160" fill="#3a2a1a"/></g>'+
   person(700,480,1.2,"#2a3a2a","#ffffff",.5)+T(700,430,"Munavvarqori",32,"#ffe6b0",.7)+'<g '+d(.6)+'><rect x="640" y="600" width="80" height="60" fill="#8a2a22"/></g>'+
   soldier(980,880,.85,"#3a3a3a",1,.9,"#2a2a5a")+soldier(1160,880,.85,"#3a3a3a",1,1,"#2a2a5a")+T(1080,300,"1929-yil 5-noyabr",40,"#ffe6b0",1.3)+T(1080,370,"87 kishi qamoqqa olindi",34,"#ffe6b0",1.7),"Ma’rifatparvarlar hibsi")},
  {svg:AA(SK("#080c18","#1a2030")+stars(40,300)+'<g '+d(.1)+'>'+[0,1,2,3].map(function(i){return '<rect x="'+(80+i*400)+'" y="'+(300+i%2*40)+'" width="320" height="'+(420-i%2*40)+'" fill="#1e2434"/>'+[0,1,2].map(function(j){return '<rect x="'+(120+i*400+j*90)+'" y="'+(360+i%2*40)+'" width="50" height="70" fill="'+((i+j)%3?"#141a28":"#ffd77a")+'" opacity=".8"/>'}).join("")}).join("")+'</g>'+
   '<rect y="720" width="1600" height="180" fill="#111520"/>'+'<g class="drive">'+car(700,820,1,.3)+'</g>'+T(800,215,"1937–1938",54,"#ffe6b0",1)+T(800,275,"41 000 dan ortiq kishi hibsga olindi",34,"#ffe6b0",1.6),"Tungi «qora mashina»")},
  {svg:AA('<rect width="1600" height="900" fill="#14100e"/>'+'<circle cx="800" cy="420" r="380" fill="#ffd77a" opacity=".06"/>'+
   [["Abdulla Qodiriy",420],["Cho‘lpon",800],["Fitrat",1180]].map(function(p,i){return '<g '+d(.3+i*.4)+'><circle cx="'+p[1]+'" cy="400" r="70" fill="#2a2420"/><path d="M'+(p[1]-90)+' 640q0-170 90-170t90 170z" fill="#2a2420"/></g>'+T(p[1],700,p[0],32,"#ffe6b0",.6+i*.4)}).join("")+
   '<g '+d(1.6)+'><rect x="785" y="760" width="30" height="70" fill="#f3ead8"/><g class="fl"><path d="M800 760q-16-26 0-50 16 24 0 50z" fill="#ffb84a"/></g></g>'+T(800,250,"1938-yil 4-oktyabr",44,"#ffe6b0",.2),"Uch yorqin yulduz")},
  {svg:AA(SK("#6a9ac8","#f0e4c8")+ground(740,"#9ab07a","#7a9a5a")+memorial(800,740,.3)+tree(260,760,1.3)+tree(1340,760,1.3)+tree(130,780,1)+tree(1470,780,1)+
   T(800,860,"2000-yil 12-may · Bo‘zsuv bo‘yi",32,"#3b2414",1.2)+T(800,200,"«Shahidlar xotirasi»",40,"#3b2414",1.6),"Nomlar oqlandi")}
 ];
 return F._player(host,S,fd,"qatagon")};

/* =============== 8. Urush yillari (26-mavzu) =============== */
F.urush1941=function(host,fd){
 var S=[
  {svg:AA(SK("#8aa0b8","#e8d8b8")+'<path d="M0 520v-80h1600v80z" fill="#c8b898"/>'+'<g '+d(.2)+'><rect x="600" y="260" width="400" height="260" fill="#d8ccb0"/><path d="M780 200h40v60h-40z" fill="#8a8a8a"/><path d="M760 200l-60-40v80zM840 200l60-40v80z" fill="#5a5a5a"/></g>'+
   ground(720,"#a89878","#8a7a5a")+crowd(80,1520,560,12,.85,.5)+T(800,852,"1941-yil 23-iyun · Toshkent mitingi",34,"#3b2414",1.4),"Urush boshlandi")},
  {svg:AA(SK("#6a7a8a","#d8c0a0")+'<rect x="0" y="560" width="1600" height="200" fill="#9a8a72"/>'+rails(760)+loco(1300,760,.9,4,.2,"#4a5a3a")+
   [0,1,2,3,4].map(function(i){return soldier(260+i*120,700,.7,"#5a6a4a",0,.6+i*.1,"#3a4a2a")}).join("")+crowd(950,1450,640,4,.85,1)+
   T(800,300,"Har uch kishidan biri frontga",42,"#3b2414",1.2)+T(800,380,"≈ 2 million o‘zbekistonlik",36,"#3b2414",1.6),"Vokzalda xayrlashuv")},
  {svg:AA(SK("#8a7a6a","#e8c898")+ground(720,"#a8905a","#8a7040")+rails(780)+'<g class="drive">'+loco(1250,780,.85,2,.2,"#3a4a5a")+'</g>'+
   '<g '+d(.6)+'><rect x="160" y="520" width="200" height="120" fill="#6a6a6a"/><circle cx="210" cy="580" r="34" fill="#4a4a4a"/><rect x="380" y="560" width="120" height="80" fill="#7a7a7a"/></g>'+crowd(140,560,610,4,.65,1)+
   T(800,300,"1,5 million evakuatsiya qilingan",40,"#3b2414",1.2)+T(800,380,"151 zavod ko‘chirib keltirildi",36,"#3b2414",1.6),"G‘arbdan poyezdlar")},
  {svg:AA('<rect width="1600" height="900" fill="#3a3430"/>'+'<path d="M0 0h1600v120H0z" fill="#2a2420"/>'+[0,1,2,3].map(function(i){return '<path d="M'+(200+i*400)+' 120l-60 100h120z" fill="#ffd77a" opacity=".5"/>'}).join("")+
   '<rect y="740" width="1600" height="160" fill="#2a2420"/>'+'<g '+d(.2)+'><rect x="300" y="520" width="360" height="220" fill="#5a6a6a"/><circle cx="400" cy="600" r="50" fill="#3a4a4a" class="spinS"/><rect x="520" y="560" width="100" height="40" fill="#8a8a8a"/></g>'+
   person(720,500,1.1,"#8a3a3a","#c8553d",.5)+person(900,540,.9,"#3a5a7a","#1a1a1a",.6)+
   '<g '+d(.9)+'>'+[0,1,2,3,4,5].map(function(i){return '<path d="M'+(1060+i*70)+' 740v-110q20-40 40 0v110z" fill="#b8902a" stroke="#6a4a1a" stroke-width="3"/>'}).join("")+'</g>'+
   T(800,250,"Kuniga 11 soat · reja 350–470%",38,"#ffe6b0",1.2)+T(800,860,"Ayollar va o‘smirlar dastgoh yonida",32,"#ffe6b0",1.6),"«Frontchasiga ishlash»")},
  {svg:AA(SK("#e8b878","#fff0d0")+'<g '+d(.1)+'><rect x="0" y="380" width="1600" height="360" fill="#d8c09a"/><rect x="540" y="460" width="180" height="200" fill="#6a4a2a"/><rect x="900" y="460" width="180" height="200" fill="#6a4a2a"/></g>'+
   '<rect y="740" width="1600" height="160" fill="#8a3a2a"/><path d="M200 800h1200" stroke="#c8a85a" stroke-width="40" stroke-linecap="round"/>'+
   person(640,500,1.3,"#3a4a5a","#1a1a1a",.3)+person(960,500,1.3,"#8a3a4a","#f3ead8",.4)+T(640,440,"Shoahmad",28,"#3b2414",.6)+T(960,440,"Bahri opa",28,"#3b2414",.7)+
   [0,1,2,3,4,5,6].map(function(i){return person(180+i*70,640+(i%2)*14,.55,ROBES[i],["#e8c070","#5a3a1a","#1a1a1a"][i%3],.8+i*.06)}).join("")+[0,1,2,3,4,5,6].map(function(i){return person(1000+i*70,640+(i%2)*14,.55,ROBES[(i+3)%7],["#e8c070","#5a3a1a","#1a1a1a"][i%3],1.2+i*.06)}).join("")+
   T(800,260,"14 yetim — bir oila",48,"#3b2414",1.8),"Bag‘rikenglik")}
 ];
 return F._player(host,S,fd,"urush1941")};

/* =============== 9. Mustaqillik (31-mavzu) =============== */
F.mustaqillik=function(host,fd){
 var S=[
  {svg:AA(SK("#2a2a34","#6a4a3a")+wall(160,360,1280,360,"#7a2a22",.1)+'<path class="crack" d="M800 360l-40 90 60 70-70 90 50 110" stroke="#1a0f08" stroke-width="10" fill="none"/><path class="crack" style="animation-delay:.8s" d="M480 360l30 120-50 80 40 160M1120 360l-40 100 60 110-30 150" stroke="#1a0f08" stroke-width="8" fill="none"/>'+
   ground(720,"#4a3a30","#3a2a20")+T(800,250,"1980-yillar oxiri · imperiya darz ketdi",38,"#ffe6b0",1.2)+T(800,830,"Markaz mojarolar bilan xalqni bo‘lmoqchi bo‘ldi",30,"#ffe6b0",1.8),"Imperiya larzada")},
  {svg:AA(SK("#f0c080","#fff0d0")+sun(800,560,150)+ground(700,"#c8a060","#a88040")+
   '<g '+d(.3)+'><path d="M560 600l240-50 240 50V400l-240-50-240 50z" fill="#f3ead8" stroke="#6a4a2a" stroke-width="6"/><path d="M800 550V350" stroke="#6a4a2a" stroke-width="5"/></g>'+
   T(680,480,"Ona",36,"#3b2414",.8)+T(920,480,"tilim",36,"#3b2414",.9)+T(800,260,"1989-yil 21-oktyabr",44,"#3b2414",1.2)+T(800,800,"O‘zbek tili — davlat tili",42,"#ffe6b0",1.6),"Davlat tili")},
  {svg:AA(hall("#3a4a5a","#5a6a7a")+podium(800,620,.2)+person(800,330,1,"#2a3a4a","#1a1a1a",.4)+
   [0,1,2,3,4,5,6,7].map(function(i){return person(140+i*190,640,.75,["#2a3a4a","#3a3a3a","#4a3a2a"][i%3],"#1a1a1a",.6+i*.06)}).join("")+
   T(800,250,"1990-yil 20-iyun",40,"#ffe6b0",1)+T(800,852,"Mustaqillik Deklaratsiyasi qabul qilindi",32,"#ffe6b0",1.4),"Oliy Sovet sessiyasi")},
  {svg:AA(SK("#5a6070","#a8a8a8")+skyline(720,"#4a4a54")+'<rect y="720" width="1600" height="180" fill="#3a3a40"/>'+tank(420,860,.9,0,.3)+tank(1100,870,.9,0,.6)+
   T(800,250,"1991-yil 19-avgust · Moskva",40,"#ffe6b0",1)+T(800,330,"To‘ntarish 3 kunda barbod bo‘ldi",36,"#ffe6b0",1.5),"Avgust to‘ntarishi")},
  {svg:AA(SK("#0e1838","#2a3a6a")+stars(50,400)+fw(400,260,"#5ec9ff",.2)+fw(800,200,"#ffffff",.8)+fw(1200,280,"#2bd47f",1.4)+fw(600,320,"#ffd24a",2)+fw(1050,180,"#ff8a8a",2.6)+
   skyline(720,"#1a2238")+'<rect y="720" width="1600" height="180" fill="#121a30"/>'+crowd(140,1460,600,10,.8,.6)+
   T(800,470,"1991-yil 31-avgust",44,"#ffe6b0",1)+T(800,550,"O‘ZBEKISTON — MUSTAQIL!",56,"#ffe6b0",1.5),"Mustaqillik e’lon qilindi")}
 ];
 return F._player(host,S,fd,"mustaqillik")};

F._t10={AA:AA,crowd:crowd,soldier:soldier,cannon:cannon,loco:loco,rails:rails,factory:factory,paper:paper,board:board,desk:desk,globe:globe,tank:tank,car:car,hall:hall,podium:podium,fw:fw,skyline:skyline,papersFly:papersFly,memorial:memorial,ROBES:ROBES,HATS:HATS};
})();
