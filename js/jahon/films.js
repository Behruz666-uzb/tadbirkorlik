/* =========================================================
   Jahon tarixi multfilmlari — haqiqiy xaritalar (PH_GEO, Natural Earth) asosida
     sssr    — SSSRning parchalanishi: yagona davlatdan 15 mustaqil davlatga (3-mavzu)
     yevropa — Sharqiy Yevropa 1989–2006: devor qulashi, birlashish va bo‘linishlar (2-mavzu)
   Subtitrlar mavzu faylida: film:{art:"sssr",scenes:[{cap:[..]},..]}
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,G=window.PH_GEO;if(!G)return;
var SEA="#0e2c47",LAND="#2b4a5e",COAST="#0a1a2a",GOLD="#e3a857",INK="#07131f";
/* box: [lon0,lat0,lon1,lat1] -> 1600×900 kadrga mos viewBox */
function vbox(box){var pts=[],i;for(i=0;i<=8;i++){var lo=box[0]+(box[2]-box[0])*i/8;pts.push(G.p(lo,box[1]),G.p(lo,box[3]))}
 for(i=0;i<=8;i++){var la=box[1]+(box[3]-box[1])*i/8;pts.push(G.p(box[0],la),G.p(box[2],la))}
 var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]}),x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys),w=x1-x0,h=y1-y0,R=16/9;
 if(w/h>R){var nh=w/R;y0-=(nh-h)/2;h=nh}else{var nw=h*R;x0-=(nw-w)/2;w=nw}return [x0,y0,w,h]}
/* bitta kadr: fills {davlat:rang|[rang,kechikish]}, labels [[matn,lon,lat,o‘lcham,rang]], title, extra(svg, 1600×900 koordinatada) */
function scene(box,fills,labels,title,extra,cls,inner){var V=vbox(box),k=V[2]/1600,h='';
 Object.keys(G.c).forEach(function(n){var f=fills[n],c=f?(f.join?f[0]:f):LAND,d=f&&f.join?f[1]:0;
  h+='<path d="'+G.c[n]+'" fill="'+c+'" stroke="'+(f?"#fff":COAST)+'" stroke-width="'+((f?2.2:1.2)*k)+'" stroke-linejoin="round"'+(f?' class="mfIn" style="animation-delay:'+d+'s"':'')+'/>'});
 var L=(labels||[]).map(function(l,i){var p=G.p(l[1],l[2]),fs=(l[3]||26)*k;return '<text class="mfLb" style="animation-delay:'+(l[5]!=null?l[5]:.6+i*.12)+'s;font:800 '+fs+'px Onest,sans-serif" x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" dominant-baseline="middle" fill="'+(l[4]||"#fff")+'" paint-order="stroke" stroke="rgba(7,19,31,.85)" stroke-width="'+(6*k)+'" stroke-linejoin="round">'+l[0]+'</text>'}).join("");
 return '<svg class="mfS'+(cls?" "+cls:"")+'" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><style>.mfS .mfIn{animation:mfin .9s ease both}.mfS .mfLb{animation:mfap .8s ease both}.mfS .t{font-family:"Playfair Display",Georgia,serif;font-weight:900}.mfS .ap{animation:mfap 1s ease both}.mfS .d1{animation-delay:.8s}.mfS .d2{animation-delay:1.6s}'+
  '@keyframes mfin{from{fill-opacity:0}}@keyframes mfap{from{opacity:0;transform:translateY(10px)}}@keyframes mfcr{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(260px) rotate(14deg);opacity:0}}@keyframes mfpl{50%{opacity:.3}}</style></defs>'+
  '<rect width="1600" height="900" fill="'+SEA+'"/><svg x="0" y="0" width="1600" height="900" viewBox="'+V.join(" ")+'" preserveAspectRatio="xMidYMid slice">'+h+(inner?inner(k):"")+L+'</svg>'+(extra||"")+
  (title?'<g class="ap"><rect x="'+(800-title.length*14-44)+'" y="26" width="'+(title.length*28+88)+'" height="78" rx="39" fill="'+INK+'" fill-opacity=".88" stroke="'+GOLD+'" stroke-width="3"/><text x="800" y="79" text-anchor="middle" class="t" font-size="44" fill="'+GOLD+'">'+title+'</text></g>':'')+'</svg>'}
function fillAll(list,col,stagger){var o={};list.forEach(function(n,i){o[n]=stagger?[col,i*stagger]:col});return o}

/* ---------- SSSR parchalanishi ---------- */
var USSR=["Russia","Ukraine","Belarus","Moldova","Estonia","Latvia","Lithuania","Georgia","Armenia","Azerbaijan","Kazakhstan","Uzbekistan","Turkmenistan","Kyrgyzstan","Tajikistan"];
var BX=[18,33,125,73];
F.sssr=function(host,fd){
 var red="#b0322b",col={Russia:"#e3a857",Ukraine:"#e9c46a",Belarus:"#f0c27b",Moldova:"#d8a25a",Estonia:"#6f9cf0",Latvia:"#7fa8f2",Lithuania:"#5f8fe8",Georgia:"#e07a5f",Armenia:"#e8907a",Azerbaijan:"#d66a50",Kazakhstan:"#38c3d3",Uzbekistan:"#2fb3c4",Turkmenistan:"#4fd0dd",Kyrgyzstan:"#27a3b4",Tajikistan:"#5bd8e4"};
 var S=[
  {svg:scene(BX,fillAll(USSR,red),[["SSSR",80,58,90,"#ffe7a8"]],"1922 — 1991")},
  {svg:scene(BX,Object.assign(fillAll(USSR,red),{Estonia:["#6f9cf0",.6],Latvia:["#6f9cf0",.9],Lithuania:["#6f9cf0",1.2]}),[["Litva · Latviya · Estoniya",42,64,34,"#cfe3ff"]],"1990 · Boltiqbo‘yi")},
  {svg:scene(BX,(function(){var o=fillAll(USSR,red);["Ukraine","Belarus","Moldova","Azerbaijan","Uzbekistan","Kyrgyzstan","Tajikistan","Armenia","Turkmenistan","Georgia","Estonia","Latvia","Lithuania"].forEach(function(n,i){o[n]=[col[n],.4+i*.25]});return o})(),
   [["Ukraina 24.08",31,49.2,24],["O‘zbekiston 31.08",63.5,41.6,22],["Tojikiston 09.09",71,38.3,18],["Turkmaniston 27.10",59,38.9,18]],"1991-yil avgust — oktyabr")},
  {svg:scene(BX,Object.assign(fillAll(USSR,"#5a3a3a"),{Russia:"#e3a857",Ukraine:"#e9c46a",Belarus:"#f0c27b"}),[["Rossiya",95,62,48],["Ukraina",31,49,26],["Belarus",28,53.6,22]],"1991-yil 8-dekabr · Belovej")},
  {svg:scene(BX,(function(){var o={};USSR.forEach(function(n,i){o[n]=[col[n],i*.12]});return o})(),[["Rossiya",95,62,46],["Qozog‘iston",67,48,30],["O‘zbekiston",63.5,41.6,20],["15 mustaqil davlat",95,57.5,34,"#ffe7a8",2.2]],"Olmaota · MDH")}
 ];
 return F._player(host,S,fd,"sssr")};

/* ---------- Sharqiy Yevropa 1989–2006 ---------- */
var EB=[4,38,34,57];
function wall(){var b="";for(var i=0;i<11;i++){var x=330+i*86;b+='<g'+(i>=4&&i<=6?' style="transform-origin:'+(x+40)+'px 800px;animation:mfcr 1.4s '+(1+(i-4)*.3)+'s ease-in forwards"':'')+'><rect x="'+x+'" y="560" width="82" height="240" fill="#c9c2b4" stroke="#8a8478" stroke-width="3"/><path d="M'+(x+10)+' '+(600+(i%3)*30)+'q20-20 40 0t30 10" stroke="'+["#e07a5f","#38c3d3","#e3a857"][i%3]+'" stroke-width="8" fill="none"/></g>'}
 return '<g><rect x="0" y="790" width="1600" height="110" fill="#0a1a2a"/>'+b+'<text x="800" y="530" text-anchor="middle" style="font:900 64px Onest,sans-serif" fill="#ffe7a8" class="ap d2">BERLIN</text>'+[745,855].map(function(x,j){return '<g class="ap" style="animation-delay:2.4s"><circle cx="'+x+'" cy="660" r="28" fill="#e0b48a"/><path d="M'+(x-40)+' 790v-80q0-30 40-30t40 30v80z" fill="'+(j?"#2f7a4a":"#1d3f8a")+'"/></g>'}).join("")+'</g>'}
F.yevropa=function(host,fd){
 var S=[
  {svg:scene(EB,{Poland:"#38c3d3"},[["Polsha",19.5,52,40],["«Birdamlik»",19.5,50.6,24,"#ffe7a8",1.4]],"1989 · Polsha")},
  {svg:'<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><style>@keyframes mfcr{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(260px) rotate(14deg);opacity:0}}@keyframes mfap{from{opacity:0;transform:translateY(10px)}}.ap{animation:mfap 1s ease both}.d2{animation-delay:1.6s}</style></defs><rect width="1600" height="900" fill="#0b1d2e"/>'+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(function(i){return '<circle cx="'+(i*101%1600)+'" cy="'+(40+i*37%300)+'" r="2" fill="#fff" opacity=".5"/>'}).join("")+wall()+
   '<g class="ap"><rect x="490" y="26" width="620" height="78" rx="39" fill="'+INK+'" fill-opacity=".88" stroke="'+GOLD+'" stroke-width="3"/><text x="800" y="79" text-anchor="middle" style="font:900 44px Playfair Display,Georgia,serif" fill="'+GOLD+'">1989-yil 9-noyabr · Berlin</text></g></svg>'},
  {svg:scene(EB,{Germany:["#38c3d3",.3],Romania:["#e07a5f",1]},[["Germaniya 1990",10.5,51.2,30],["Ruminiya 1989",25,45.8,26,"#fff",1.4],["Timishoara",21.2,45.2,18,"#ffe7a8",1.8]],"Birlashish va qo‘zg‘olon")},
  {svg:scene([9,45,25,52.5],{Czechia:["#a78bfa",.3],Slovakia:["#c4b0ff",.9]},[["Chexiya",15.3,49.8,40],["Slovakiya",19.6,48.7,36,"#fff",1.2]],"1993-yil 1-yanvar")},
  {svg:scene([12,39.5,25,47.5],{Slovenia:["#e3a857",.2],Croatia:["#e9c46a",.5],"Bosnia and Herz.":["#d8a25a",.8],Macedonia:["#f0c27b",1.1],Serbia:["#e07a5f",1.4],Montenegro:["#ffd28a",1.7],Kosovo:["#ff9a7a",2]},[["Sloveniya",14.8,46.1,26],["Xorvatiya",16.2,45.4,28],["Bosniya",17.8,44.2,28],["Serbiya",20.9,44,30],["Chernogoriya 2006",19.3,42.75,22,"#ffe7a8",2],["Kosovo",20.9,42.6,20],["Makedoniya",21.7,41.6,24]],"Yugoslaviya: 1991 — 2006")}
 ];
 return F._player(host,S,fd,"yevropa")};

/* ---------- Markaziy Osiyo (7-mavzu) ---------- */
var CA=["Kazakhstan","Uzbekistan","Turkmenistan","Tajikistan","Kyrgyzstan"],CB=[45.5,35.5,85,55.5];
var CAP=[["Toshkent",69.24,41.3],["Ostona",71.43,51.13],["Ashxobod",58.38,37.95],["Dushanbe",68.78,38.56],["Bishkek",74.6,42.87]];
function dot(c,k,col){var p=G.p(c[1],c[2]);return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(9*k)+'" fill="'+(col||"#fff")+'" stroke="#b0322b" stroke-width="'+(4*k)+'"/>'}
F.markaziy=function(host,fd){
 var cc={Kazakhstan:"#38c3d3",Uzbekistan:"#e3a857",Turkmenistan:"#4fd0dd",Tajikistan:"#27a3b4",Kyrgyzstan:"#5bd8e4"};
 var S=[
  {svg:scene(CB,{Uzbekistan:["#e3a857",.3],Kyrgyzstan:["#5bd8e4",.6],Tajikistan:["#27a3b4",1],Turkmenistan:["#4fd0dd",1.4],Kazakhstan:["#38c3d3",1.8]},
   [["31.08",63.5,41.8,30,"#fff",.5],["31.08",74.5,41.5,24,"#fff",.8],["09.09",71,38.6,22,"#fff",1.2],["26.10",59,39.3,26,"#fff",1.6],["16.12",68,48,40,"#fff",2]],"1991 · Besh mustaqil davlat")},
  {svg:scene(CB,{Kazakhstan:"#38c3d3"},[["Ostona — 1998",71.4,50.2,30,"#ffe7a8"],["neft · gaz · metallurgiya",56,46.5,26],["Do‘stlik uyi",76,47,24,"#fff",1.6]],"Qozog‘iston",null,null,function(k){return dot(CAP[1],k,"#ffe7a8")})},
  {svg:scene(CB,{Tajikistan:["#27a3b4",.2],Turkmenistan:["#4fd0dd",.6]},[["1992–1997: urush → tinchlik",71,37.4,24,"#ffe7a8"],["tabiiy gaz",59,39.3,28]],"Tojikiston va Turkmaniston")},
  {svg:scene(CB,{Kyrgyzstan:"#5bd8e4"},[["Qumtor oltin koni",78.2,41.9,26,"#ffe7a8"],["2005 · 2010 · 2021",74.5,40.6,24]],"Qirg‘iziston",null,null,function(k){var p=G.p(78.2,41.85);return '<circle cx="'+p[0]+'" cy="'+(p[1]+16*k)+'" r="'+(16*k)+'" fill="#ffd34d" stroke="#8a6a1f" stroke-width="'+(3*k)+'" style="animation:mfpl 1.4s infinite"/>'})},
  {svg:scene(CB,fillAll(CA,"#2f8a8f"),[["Maslahat uchrashuvlari",70,46.3,30,"#ffe7a8",1.4]].concat(CAP.map(function(c){return [c[0],c[1],c[2]+1.1,22,"#fff",.4]})),"Markaziy Osiyo — yagona mintaqa",null,null,function(k){var T=G.p(CAP[0][1],CAP[0][2]),o='';CAP.slice(1).forEach(function(c,i){var p=G.p(c[1],c[2]);o+='<path d="M'+T[0]+' '+T[1]+'L'+p[0]+' '+p[1]+'" stroke="#ffe7a8" stroke-width="'+(4*k)+'" stroke-dasharray="'+(14*k)+' '+(10*k)+'" class="mfLb" style="animation-delay:'+(.6+i*.25)+'s"/>'});return o+CAP.map(function(c){return dot(c,k)}).join("")})}
 ];
 return F._player(host,S,fd,"markaziy")};

/* ---------- Yevropa Ittifoqining kengayishi (8-mavzu) ---------- */
var EU0=["Germany","France","Italy","Belgium","Netherlands","Luxembourg"],EU1=["Spain","Portugal","Ireland","Denmark","Greece","Austria","Sweden","Finland","United Kingdom"],
 EU2=["Poland","Czechia","Slovakia","Hungary","Slovenia","Estonia","Latvia","Lithuania","Cyprus"],EU3=["Romania","Bulgaria","Croatia"],EUB=[-12,34,36,67];
function _unusedStars(){var o='';for(var i=0;i<12;i++){var a=i/12*Math.PI*2,x=1440+Math.cos(a)*62,y=150+Math.sin(a)*62;o+='<path d="'+(function(cx,cy,r){var p="";for(var k=0;k<10;k++){var b=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.4:r;p+=(k?"L":"M")+(cx+rr*Math.cos(b)).toFixed(1)+" "+(cy+rr*Math.sin(b)).toFixed(1)}return p+"Z"})(x,y,11)+'" fill="#ffd34d"/>'}
 return '<g class="ap d1"><rect x="1340" y="80" width="200" height="140" rx="8" fill="#1d3f8a"/>'+o.replace(/1440\+/g,"")+'</g>'}
function euFlag(){var o='<g class="ap d1"><rect x="1330" y="70" width="220" height="150" rx="8" fill="#1d4fa0" stroke="#fff" stroke-width="3"/>';for(var i=0;i<12;i++){var a=i/12*Math.PI*2,x=1440+Math.cos(a)*50,y=145+Math.sin(a)*50,p="";for(var k=0;k<10;k++){var b=-Math.PI/2+k*Math.PI/5,rr=k%2?4:10;p+=(k?"L":"M")+(x+rr*Math.cos(b)).toFixed(1)+" "+(y+rr*Math.sin(b)).toFixed(1)}o+='<path d="'+p+'Z" fill="#ffd34d"/>'}return o+'</g>'}
F.yevroittifoq=function(host,fd){
 function f(a){var o={};a.forEach(function(g){g[0].forEach(function(n,i){o[n]=[g[1],g[2]+i*.08]})});return o}
 var S=[
  {svg:scene(EUB,f([[EU0,"#e3a857",.3]]),[["1957 · Rim shartnomasi",8,47,30,"#ffe7a8",1.2]],"6 asoschi davlat",euFlag())},
  {svg:scene(EUB,f([[EU0,"#e3a857",0],[EU1,"#38c3d3",.3]]),[["15 a’zo",0,40,36,"#fff",1.6]],"1996 · 15 a’zo",euFlag())},
  {svg:scene(EUB,f([[EU0,"#e3a857",0],[EU1,"#38c3d3",0],[EU2,"#6f9cf0",.3]]),[["+10 · Kopengagen taklifi",22,57,28,"#cfe3ff",1.4]],"2004 · Sharqqa kengayish",euFlag())},
  {svg:scene(EUB,f([[EU0,"#e3a857",0],[EU1,"#38c3d3",0],[EU2,"#6f9cf0",0],[EU3,"#a78bfa",.3]]),[["2002 · yevro",8,44,30,"#ffe7a8",1],["Shengen — 29 davlat",20,40,26,"#fff",1.6]],"Yevro va chegarasiz Yevropa",euFlag())},
  {svg:scene(EUB,(function(){var o=f([[EU0,"#e3a857",0],[EU1.slice(0,8),"#38c3d3",0],[EU2,"#6f9cf0",0],[EU3,"#a78bfa",0]]);o["United Kingdom"]=["#e07a5f",.6];return o})(),[["Breksit",-3,55,34,"#ffd0c4",1],["27 davlat",14,49,36,"#fff",1.6]],"2020-yil 31-yanvar",euFlag())}
 ];
 return F._player(host,S,fd,"yevroittifoq")};

/* ---------- Sharq yuksalishi (14-mavzu): Osiyo gigantlari ---------- */
var ASB=[25,-5,150,50];
F.sharq=function(host,fd){
 var S=[
  {svg:scene(ASB,{"China":["#e07a5f",.2]},[["Xitoy",103,35,34,"#fff"],["2010-yildan YIM bo‘yicha yetakchi",103,27,24,"#ffe7a8",1.2]],"Xitoy — dunyo ustaxonasi")},
  {svg:scene(ASB,{"China":"#7a4a40","Japan":["#e3a857",.2],"South Korea":["#38c3d3",.5]},[["Yaponiya",139,37,28,"#fff"],["Janubiy Koreya",120,31,22,"#fff",1],["2,3 mlrd → 1,7 trln dollar",120,27,22,"#cfe3ff",1.5]],"Uzoq Sharq texnologiyalari")},
  {svg:scene(ASB,{"China":"#7a4a40","India":["#2fb35a",.2]},[["Hindiston",79,22,32,"#fff"],["2023 — YIM (XQP) bo‘yicha 3-o‘rin",79,13,22,"#d9ffd9",1.2]],"Hindiston — IT qudrati")},
  {svg:scene(ASB,{"Turkey":["#d64550",.2],"Iran":["#38c3d3",.4],"Saudi Arabia":["#e3a857",.6],"United Arab Emirates":["#e3a857",.7],"Qatar":["#e3a857",.8],"Kuwait":["#e3a857",.8],"Oman":["#e3a857",.9]},[["Turkiya",35,39,24,"#fff"],["Eron",54,32,24,"#fff",1],["Ko‘rfaz",48,22,24,"#fff",1.2]],"Yaqin va O‘rta Sharq")},
  {svg:scene(ASB,{"China":["#e07a5f",0],"India":["#2fb35a",.1],"Japan":["#e3a857",.2],"South Korea":["#38c3d3",.3],"Turkey":["#d64550",.4],"Uzbekistan":["#ffffff",.8]},[["O‘zbekiston",64,41,24,"#ffe7a8",1.4]],"Sharq bilan hamkorlik")}
 ];
 return F._player(host,S,fd,"sharq")};

/* ---------- Global xavf-xatarlar (27-mavzu) ---------- */
var WB=[-125,-40,155,68];
F.globus=function(host,fd){
 var ALL=Object.keys(G.c).filter(function(n){return n!=="Antarctica"&&n!=="Fr. S. Antarctic Lands"});
 var S=[
  {svg:scene(WB,fillAll(ALL,"#2f8a55",.004),[["Moliya · Savdo · Ishlab chiqarish · Axborot",15,5,30,"#fff",1.6]],"Globallashuv")},
  {svg:scene(WB,{"United States of America":["#d64550",.2],"Ukraine":["#d64550",.5],"India":["#d64550",.8],"Japan":["#d64550",1.1]},[["Tri-Mayl-Aylend",-77,40,22,"#ffd0c4",.6],["Chernobil",30,56,22,"#ffd0c4",.9],["Bhopal",77,18,22,"#ffd0c4",1.2],["Fukusima-1",141,44,22,"#ffd0c4",1.5]],"Texnogen halokatlar")},
  {svg:scene(WB,{"India":["#e3a857",.2],"Pakistan":["#d64550",.4]},[["2025-yil may",73,40,30,"#ffe7a8",1],["ikki yadroviy davlat mojarosi",73,12,24,"#fff",1.4]],"Yadro qurolining tarqalish xavfi")},
  {svg:scene(WB,{"Brazil":["#2fb35a",.2],"France":["#38c3d3",.6]},[["Rio-de-Janeyro, 1992",-48,-28,26,"#d9ffd9",.8],["Parij, 2015",3,55,26,"#cfe3ff",1.2]],"Barqaror rivojlanish va iqlim")},
  {svg:scene(WB,fillAll(ALL,"#38c3d3",.003),[["BMT: 17 ta maqsad",-105,-15,34,"#fff",1.4]],"Faqat birgalikda")}
 ];
 return F._player(host,S,fd,"globus")};
})();
