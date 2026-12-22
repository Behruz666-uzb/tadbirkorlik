/* =========================================================
   O‘zbekiston tarixi 8-sinf multfilmlari (XIII–XV asrlar).
   films7.js dagi yordamchilardan (F._m7) foydalanadi.
     mogul8     — Mo‘g‘ul istilosi va shaharlar mudofaasi (3-mavzu)
     jaloliddin — Jaloliddin Manguberdi: Niso, Parvon, Sind (4)
     loyjangi   — Loy jangi va Samarqand sarbadorlari (9)
     anqara     — Terek, Dehli va Anqara janglari (12)
     bogi8      — Obodonlashtirish va bog‘lar (17)
     ulugbek    — Mirzo Ulug‘bek va rasadxona (19)
     oqsaroy    — Oqsaroy qurilishi (23)
     navoiy8    — Alisher Navoiy (26)
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,M=F&&F._m7;if(!M)return;
var map=M.map,reg=M.reg,lbl=M.lbl,city=M.city,arrow=M.arrow,route=M.route,art=M.art,person=M.person,rider=M.rider,banner=M.banner,star8=M.star8,camel=M.camel,P=M.P,f1=M.f1,line=M.line;
var C=M.C,INK=C.INK,GOLD=C.GOLD,TQ=C.TQ,TER=C.TER,PAPER=C.PAPER,RIV=C.RIV,LAPIS="#2f5fb8",FER="#3cc0c8",RED="#c8553d",MOG="#5a4a6a",XOR="#c75b39",TEM="#2f6fb0";
var add={"O‘tror":[68.3,42.85],"Xo‘jand":[69.62,40.28],Jand:[64.6,44.6],Niso:[58.2,38.05],Parvon:[69.25,35.05],Sind:[72.25,33.9],Tabriz:[46.3,38.08],Ayndor:[41.0,38.14],Urganch:[60.63,41.55],Dehli:[77.2,28.6],Anqara:[32.85,39.93],"Saroy Berka":[47.2,47.0],Terek:[45.6,43.6],Azoq:[39.4,47.1],Chinoz:[68.76,40.94],Toshkent:[69.24,41.3],Istanbul:[28.98,41.01],Oksford:[-1.26,51.75],Moskva:[37.62,55.75],Boku:[49.87,40.41],Shanxay:[121.47,31.23],Tokio:[139.69,35.69],Vashington:[-77.04,38.9],Mordin:[40.73,37.31],"Qoraqurum":[102.8,47.2],"Sultoniya":[48.8,36.43]};
Object.keys(add).forEach(function(k){M.CITY[k]=add[k]});
var STY8='<style>.m7 .fl{animation:m8fl .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}.m7 .rain{animation:m8rn .7s linear infinite}.m7 .tw{animation:m8tw 2s ease-in-out infinite alternate}.m7 .flow{animation:m8fw 2.4s linear infinite}.m7 .leap{animation:m8lp 3.2s ease-in-out infinite}.m7 .float{animation:m8fo 2.6s ease-in-out infinite alternate}.m7 .spinS{animation:m8sp 30s linear infinite;transform-box:fill-box;transform-origin:center}'+
 '@keyframes m8fl{to{transform:scale(1.08,.9)}}@keyframes m8rn{from{transform:translate(0,-120px)}to{transform:translate(-40px,120px)}}@keyframes m8tw{to{opacity:.25}}@keyframes m8fw{to{stroke-dashoffset:-60}}@keyframes m8lp{0%,15%{transform:translate(0,0)}55%{transform:translate(260px,-70px)}100%{transform:translate(520px,250px)}}@keyframes m8fo{to{transform:translateY(-10px)}}@keyframes m8sp{to{transform:rotate(360deg)}}</style>';
var SKN=0;function SK(c1,c2){var id='m8sk'+(++SKN);return '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="1600" height="900" fill="url(#'+id+')"/>'}
function A(body,title,bg){return art(STY8+body,title,bg)}
function d(x){return 'class="ap" style="animation-delay:'+x+'s"'}
function dk(c){if(!c||c[0]!=="#")return false;var h=c.length===4?c.slice(1).split("").map(function(x){return x+x}).join(""):c.slice(1),r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return (.3*r+.59*g+.11*b)<110}
function T(x,y,t,fs,col,dl,anc){return '<text class="ap" style="animation-delay:'+(dl||0)+'s;font:900 '+(fs||32)+'px Onest,sans-serif" x="'+x+'" y="'+y+'" text-anchor="'+(anc||"middle")+'" fill="'+(col||PAPER)+'" paint-order="stroke" stroke="'+(dk(col)?"rgba(255,244,220,.75)":"rgba(20,10,4,.85)")+'" stroke-width="7" stroke-linejoin="round">'+t+'</text>'}
function ground(y,c1,c2){return '<path d="M0 '+y+'q400-40 800 0t800-10V900H0z" fill="'+c1+'"/>'+(c2?'<path d="M0 '+(y+70)+'q500-30 1000 0t600-14V900H0z" fill="'+c2+'"/>':'')}
function stars(n,h){var s="";for(var i=0;i<n;i++)s+='<circle class="'+(i%4?'':'tw')+'" style="animation-delay:'+(i%7*.3)+'s" cx="'+((i*137.5)%1580+10).toFixed(0)+'" cy="'+((i*61.7)%(h||420)+20).toFixed(0)+'" r="'+(i%5?2:3.4)+'" fill="#fff7e0" opacity="'+(i%3?.55:.9)+'"/>';return s}
function moon(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*2)+'" fill="#fff1c4" opacity=".14"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff1c4"/><circle cx="'+(x+r*.45)+'" cy="'+(y-r*.25)+'" r="'+(r*.9)+'" fill="#13204a"/>'}
function sun(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.7)+'" fill="#ffe6b0" opacity=".18"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ffe6b0" opacity=".92"/>'}
/* qal’a devori */
function wall(x,y,w,h,col,dl){var t="",n=Math.floor(w/44);for(var i=0;i<n;i++)t+='<rect x="'+(x+i*44+6)+'" y="'+(y-22)+'" width="26" height="24" fill="'+col+'"/>';
 return '<g '+d(dl||0)+'><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+col+'"/>'+t+'<path d="M'+x+' '+(y+h*.35)+'h'+w+'M'+x+' '+(y+h*.7)+'h'+w+'" stroke="#00000022" stroke-width="3"/></g>'}
function tower(x,y,w,h,col){return '<rect x="'+(x-w/2)+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="'+col+'"/><path d="M'+(x-w/2-8)+' '+(y-h)+'h'+(w+16)+'l-8-26h-'+w+'z" fill="'+col+'"/><rect x="'+(x-8)+'" y="'+(y-h+40)+'" width="16" height="30" rx="8" fill="#1a0f08"/>'}
/* olov */
function fire(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle cy="-40" r="120" fill="#ff8a2a" opacity=".16" class="pl"/><g class="fl"><path d="M0 0q-70-60-10-170 14 70 46 46 24 60-36 124z" fill="#ff6a1a"/><path d="M0-6q-36-46 0-104 8 46 26 34 8 40-26 70z" fill="#ffd24a"/></g></g>'}
function smoke(x,y,s,dl){return '<g class="rise" style="animation-delay:'+(dl||0)+'s"><ellipse cx="'+x+'" cy="'+y+'" rx="'+(80*s)+'" ry="'+(40*s)+'" fill="#3a3030" opacity=".45"/><ellipse cx="'+(x+30*s)+'" cy="'+(y-50*s)+'" rx="'+(60*s)+'" ry="'+(32*s)+'" fill="#3a3030" opacity=".35"/></g>'}
/* jangchi (piyoda) */
function warrior(x,y,s,col,helm,flip,dl,weapon){var w=weapon==="none"?'':weapon==="bow"?'<path d="M30-110q34 30 0 70" stroke="#6b4a2a" stroke-width="5" fill="none"/><path d="M30-110v70" stroke="#ddd" stroke-width="1.5"/>':'<path d="M26-60L70-150" stroke="#c9c2b4" stroke-width="6" stroke-linecap="round"/>';
 return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><path d="M-12 0l-2-50M12 0l2-50" stroke="#3b2414" stroke-width="13" stroke-linecap="round"/><path d="M-28-46q0-70 28-76 28 6 28 76z" fill="'+col+'"/><path d="M-26-96l-20 36M22-96l12 30" stroke="'+col+'" stroke-width="12" stroke-linecap="round"/>'+w+
 '<circle cy="-138" r="18" fill="#e3b88a"/><path d="M-20-142q20-36 40 0z" fill="'+helm+'"/><path d="M0-178v-12" stroke="'+helm+'" stroke-width="4"/><circle cx="7" cy="-138" r="2.6" fill="#1a0f08"/></g></g>'}
/* otliq (katta) */
function horseman(x,y,s,horse,robe,helm,flip,dl,cls){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="'+(cls||'bob')+'">'+
 '<path d="M-110 0q6-70 70-74h90q28-40 60-34l26 8-8 22-22-4q-10 30-12 64l14 90h-16l-22-80q-60 16-110 0l-14 80h-16l4-86q-30-8-40-6z" fill="'+horse+'"/><path d="M96-102q-10-20 6-30l8 20" fill="'+horse+'"/><path d="M-110 0q-34 10-40 56" stroke="'+horse+'" stroke-width="14" fill="none" stroke-linecap="round"/>'+
 '<path d="M-24-74q-10-80 24-90 30 8 24 90z" fill="'+robe+'"/><path d="M0-150l54-58" stroke="#c9c2b4" stroke-width="7" stroke-linecap="round"/><circle cx="4" cy="-184" r="22" fill="#e3b88a"/><path d="M-20-190q24-36 48 0z" fill="'+helm+'"/><path d="M4-226v-14" stroke="'+helm+'" stroke-width="5"/></g></g></g>'}
/* chodir */
function tent(x,y,s,col,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><path d="M-120 0q10-110 120-150 110 40 120 150z" fill="'+col+'"/><path d="M-30 0q0-70 30-80 30 10 30 80z" fill="#1a0f08" opacity=".6"/><path d="M0-150v-30" stroke="'+GOLD+'" stroke-width="5"/><path d="M0-180l30 10-30 10z" fill="'+RED+'"/></g>'}
/* fil */
function elephant(x,y,s,flip,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob"><path d="M-130 0v-80q0-80 90-90 90-6 120 40 30 10 30 50v80h-34v-60h-36v60h-36v-60h-50v60h-36v-60h-14v60z" fill="#7a7a82"/><path d="M110-100q46 10 40 70-2 30 14 50-26 4-32-30-4-36-24-50z" fill="#6a6a72"/><path d="M120-60q40 0 50-30" stroke="#f3ead8" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="96" cy="-120" r="5" fill="#1a0f08"/><path d="M40-150q30 20 16 60-30-6-40-40z" fill="#6a6a72"/><path d="M-80-170h110v-34h-110z" fill="'+RED+'"/><path d="M-70-204h90l-10-24h-70z" fill="'+GOLD+'"/></g></g></g>'}
/* peshtoq (gumbazsiz) */
function portal(cx,base,w,h,tile,dl){var x=cx-w/2,y=base-h,aw=w*.52,ax=cx-aw/2;
 return '<g '+d(dl||0)+'><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#1b2b55" stroke="'+GOLD+'" stroke-width="5"/><rect x="'+(x+16)+'" y="'+(y+16)+'" width="'+(w-32)+'" height="'+(h-32)+'" fill="none" stroke="'+tile+'" stroke-width="10" stroke-dasharray="16 8"/>'+
 '<path d="M'+ax+' '+base+'V'+(y+h*.42)+'Q'+cx+' '+(y+h*.1)+' '+(ax+aw)+' '+(y+h*.42)+'V'+base+'z" fill="#0b1430" stroke="'+GOLD+'" stroke-width="5"/>'+
 '<path d="M'+(ax+18)+' '+base+'V'+(y+h*.47)+'Q'+cx+' '+(y+h*.2)+' '+(ax+aw-18)+' '+(y+h*.47)+'" fill="none" stroke="'+tile+'" stroke-width="5"/>'+star8(cx,y+h*.27,w*.05,GOLD)+'</g>'}
function dome(cx,base,r,col,dl){var rib="";for(var i=-4;i<=4;i++)rib+='<path d="M'+(cx+i*r*.04)+' '+(base-r*1.25)+'Q'+(cx+i*r*.26)+' '+(base-r)+' '+(cx+i*r*.22)+' '+base+'" fill="none" stroke="#165a70" stroke-width="'+(r*.04)+'"/>';
 return '<g '+d(dl||0)+'><path d="M'+(cx-r)+' '+base+'Q'+(cx-r*1.04)+' '+(base-r)+' '+cx+' '+(base-r*1.28)+'Q'+(cx+r*1.04)+' '+(base-r)+' '+(cx+r)+' '+base+'z" fill="'+col+'" stroke="'+GOLD+'" stroke-width="5"/>'+rib+'<path d="M'+cx+' '+(base-r*1.28)+'v-40" stroke="'+GOLD+'" stroke-width="6"/><circle cx="'+cx+'" cy="'+(base-r*1.28-46)+'" r="9" fill="'+GOLD+'"/></g>'}
function minaret(x,base,h,dl){return '<g '+d(dl||0)+'><rect x="'+(x-18)+'" y="'+(base-h)+'" width="36" height="'+h+'" fill="#21386c" stroke="'+GOLD+'" stroke-width="3"/>'+[.25,.5,.75].map(function(k){return '<rect x="'+(x-18)+'" y="'+(base-h*k).toFixed(0)+'" width="36" height="10" fill="'+FER+'"/>'}).join("")+'<path d="M'+(x-26)+' '+(base-h)+'h52l-8-20h-36z" fill="'+GOLD+'"/><path d="M'+(x-14)+' '+(base-h-20)+'q14-30 28 0z" fill="'+FER+'"/></g>'}
function rainL(){var r="";for(var i=0;i<70;i++)r+='<path class="rain" style="animation-delay:'+(i%10*.07)+'s" d="M'+((i*97)%1640)+' '+((i*53)%800)+'l-22 60" stroke="#bcd3e8" stroke-width="3" opacity=".6"/>';return r}
function scroll(x,y,w,txt,dl){return '<g '+d(dl||0)+'><rect x="'+(x-w/2)+'" y="'+(y-60)+'" width="'+w+'" height="120" fill="#f3e3c3" stroke="#8a6a3a" stroke-width="4"/><rect x="'+(x-w/2-16)+'" y="'+(y-72)+'" width="16" height="144" rx="8" fill="#8a5a33"/><rect x="'+(x+w/2)+'" y="'+(y-72)+'" width="16" height="144" rx="8" fill="#8a5a33"/>'+T(x,y+12,txt,34,"#3b2414",dl||0)+'</g>'}
function tree(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0v-70" stroke="#6b4a2a" stroke-width="14"/><g class="sw" style="transform-origin:0 -70px"><circle cy="-110" r="50" fill="'+(col||"#3f8a4a")+'"/><circle cx="-34" cy="-84" r="34" fill="'+(col||"#3f8a4a")+'"/><circle cx="34" cy="-86" r="34" fill="'+(col||"#3f8a4a")+'"/></g></g>'}
function boat(x,y,s,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')"><g class="float"><path d="M-150 0h300l-40 50h-220z" fill="#6b4a2a"/><path d="M-120 0v-60h240v60z" fill="#8a7a5a"/><path d="M-120-60h240" stroke="#5a4a3a" stroke-width="8"/>'+[-80,-20,40,100].map(function(sx){return '<rect x="'+(sx-8)+'" y="-44" width="16" height="12" fill="#1a0f08"/>'}).join("")+'<path d="M-110-56q60-14 220 0" stroke="#a89a7a" stroke-width="4" fill="none"/></g></g></g>'}
function arrowsRain(x0,y0,x1,y1,n,col){var r="";for(var i=0;i<n;i++){var t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*((i*37)%n)/n;r+='<path class="ap" style="animation-delay:'+(i*.08).toFixed(2)+'s" d="M'+x.toFixed(0)+' '+y.toFixed(0)+'l40 26" stroke="'+(col||"#2b1a10")+'" stroke-width="4" stroke-linecap="round"/>'}return r}

/* =============== 1. Mo‘g‘ul istilosi (3-mavzu) =============== */
F.mogul8=function(host,fd){var BX=[56,34,78,47];
 var S=[
  {svg:map(BX,function(k){return reg([[58,44.5],[62,45.5],[66,45],[70,44],[72,42],[70.5,40],[68,38.8],[66,37.6],[64,37.5],[61.5,38.5],[59,40],[57.5,42.5]],XOR,k,0,.25)+lbl("XORAZMSHOHLAR DAVLATI",[62.5,41.3],k,30,INK,.4)+
   city("O‘tror",k,.6,"t",30,"#ffe6b0")+arrow([75.5,44.5],[68.6,43.1],k,MOG,.8,.05,1.3)+arrow([68.3,42.85],[64.8,44.4],k,MOG,1.4,-.1,1.1)+arrow([68.3,42.85],[69.5,40.5],k,MOG,1.7,.1,1.1)+arrow([68.3,42.85],[64.6,39.9],k,MOG,2,.15,1.3)+
   city("Jand",k,1.6,"t")+city("Xo‘jand",k,1.9,"r")+city("Buxoro",k,2.2,"b")+city("Samarqand",k,2.3,"b")+lbl("1219 · 200 ming",[75,42.6],k,32,"#ffe6b0",.9)},"Chingizxon yurishi")},
  {svg:A(SK("#3a2a3a","#c27a4a")+ground(700,"#8a6a4a","#6a4a2a")+wall(420,430,760,280,"#a8825a",.2)+tower(420,710,90,330,"#9a7550")+tower(1180,710,90,330,"#9a7550")+
   warrior(780,430,1,XOR,"#8a8a8a",0,.6,"sword")+T(800,250,"G‘oyirxon",40,"#ffe6b0",.8)+
   [0,1,2,3,4].map(function(i){return horseman(150+i*80,820,.55,"#3b2414",MOG,"#555",0,1+i*.15)}).join("")+[0,1,2,3].map(function(i){return horseman(1300+i*70,830,.5,"#2b1a10",MOG,"#555",1,1.2+i*.15)}).join("")+
   arrowsRain(200,520,600,700,14)+smoke(1300,300,1.4,.5)+T(800,820,"5 oy + 1 oy qarshilik",44,"#ffe6b0",1.6),"O‘tror qamali")},
  {svg:map([62,37.5,69,41.5],function(k){var b=P(M.CITY.Buxoro),s=P(M.CITY["Samarqand"]);return city("Buxoro",k,.3,"b",34)+city("Samarqand",k,.9,"b",34)+
   '<g transform="translate('+f1(b[0])+' '+f1(b[1]-20*k)+') scale('+(k*1.1).toFixed(4)+')">'+fire(0,0,1)+'</g><g transform="translate('+f1(s[0])+' '+f1(s[1]-20*k)+') scale('+(k*1.1).toFixed(4)+')">'+fire(0,0,1)+'</g>'+
   lbl("1220-yil fevral",[64.42,39.15],k,32,"#ffe6b0",.6)+lbl("1220-yil mart",[66.97,39.0],k,32,"#ffe6b0",1.2)+lbl("Jo‘yi arziz buzildi",[67.2,38.5],k,28,PAPER,1.8)},"Buxoro va Samarqand")},
  {svg:A(SK("#4a6a8a","#e0c89a")+'<path d="M0 520l200-120 180 90 260-170 220 160 200-110 260 150 280-90v240H0z" fill="#6a7a6a"/>'+
   '<path d="M0 640h1600v260H0z" fill="#2f6f96"/><path class="flow" d="M0 700h1600M0 780h1600M0 850h1600" stroke="#9ad0e8" stroke-width="4" stroke-dasharray="30 30" opacity=".6"/>'+
   boat(520,690,1.3,.3)+boat(1020,740,1.15,.7)+arrowsRain(560,520,1200,640,16,"#2b1a10")+
   [0,1,2].map(function(i){return horseman(1250+i*110,620,.5,"#2b1a10",MOG,"#555",1,1+i*.2)}).join("")+T(800,330,"Namat + sirkali loy: o‘q ham, olov ham o‘tmaydi",36,"#3b2414",1.4),"Temur Malik — Sirdaryoda")},
  {svg:A(SK("#2a1a2a","#a85a3a")+smoke(300,260,1.6,0)+smoke(1300,240,1.4,.6)+wall(0,520,1600,200,"#8a6a4a",.1)+
   '<g '+d(.4)+'>'+person(800,500,1.5,"#f3ead8","#ffffff",.4)+'<path d="M860 560v-260" stroke="#3b2414" stroke-width="8"/><g class="sw" style="transform-origin:860px 300px"><path d="M860 300h150l-26 40 26 40H860z" fill="'+TQ+'"/></g></g>'+
   [0,1,2,3].map(function(i){return warrior(300+i*120,800,.8,"#6a4a2a","#8a8a8a",0,.8+i*.15,"sword")}).join("")+[0,1,2,3].map(function(i){return warrior(980+i*120,800,.8,"#6a4a2a","#8a8a8a",1,.9+i*.15,"bow")}).join("")+
   T(800,260,"«Yo Vatan, yo sharofatli o‘lim!»",46,"#ffe6b0",1.4),"Urganch · Najmiddin Kubro")}
 ];
 return F._player(host,S,fd,"mogul8")};

/* =============== 2. Jaloliddin Manguberdi (4-mavzu) =============== */
F.jaloliddin=function(host,fd){
 var S=[
  {svg:A(SK("#5a7a9a","#f0c89a")+'<path d="M0 560l240-160 220 120 240-180 260 170 220-110 420 160v300H0z" fill="#8a7a6a"/>'+ground(680,"#b89a5a","#9a7a3a")+
   [0,1,2].map(function(i){return horseman(300+i*150,820,.75,"#5a3320",XOR,"#c9a85a",0,.2+i*.15)}).join("")+[0,1,2,3,4,5].map(function(i){return horseman(950+i*100,830,.6,"#2b1a10",MOG,"#555",0,.9+i*.1)}).join("")+
   T(440,560,"300",80,"#ffe6b0",1.4)+T(1200,560,"700",80,"#c9c2b4",1.4)+T(800,440,"Niso yaqinida g‘alaba",44,"#3b2414",1.8),"1221 · Niso")},
  {svg:map([62,31,76,38.5],function(k){return city("Parvon",k,.3,"b",34,"#ffe6b0")+city("G‘azna",k,.6,"b")+city("Balx",k,.6,"t")+arrow([66.9,36.6],[69.1,35.2],k,XOR,.8,-.15,1.3)+
   '<g transform="translate('+f1(P(M.CITY.Parvon)[0])+' '+f1(P(M.CITY.Parvon)[1]-60*k)+') scale('+k.toFixed(4)+')">'+star8(0,0,40,GOLD)+'</g>'+lbl("Shiki Xutuxu · 45 ming",[72,36.8],k,30,PAPER,1.2)+lbl("G‘ALABA",[69.2,34.1],k,44,"#ffe6b0",1.6)},"Parvon jangi")},
  {svg:A(SK("#3a2a22","#8a5a3a")+tent(800,600,2.2,"#6a3a2a",.1)+
   '<g '+d(.5)+'><g transform="translate(800 760) scale(1.1)"><path d="M-130 0q6-70 70-74h90q28-40 60-34l26 8-8 22-22-4q-10 30-12 64l14 90h-16l-22-80q-60 16-110 0l-14 80h-16l4-86q-30-8-40-6z" fill="#f3ead8"/><path d="M-130 0q-34 10-40 56" stroke="#f3ead8" stroke-width="14" fill="none"/><path d="M76-102q-10-20 6-30l8 20" fill="#f3ead8"/></g></g>'+
   person(470,620,1.3,"#8a3a2a","#c9a85a",.8)+person(1130,620,1.3,"#3a5a3a","#555",.9)+'<path class="ap" style="animation-delay:1.3s" d="M520 640q60-60 120-30" stroke="#3b2414" stroke-width="6" fill="none"/>'+
   T(470,520,"Amin Malik",32,"#ffe6b0",1)+T(1130,520,"Sayfiddin Ig‘roq",32,"#ffe6b0",1.1)+T(800,330,"Qo‘shin ikkiga bo‘lindi!",46,"#ffe6b0",1.6),"Bir arabi ot uchun nizo")},
  {svg:A(SK("#5a6a7a","#c8a878")+'<path d="M0 900V300l300-120 220 160v560z" fill="#6a5a4a"/>'+'<path d="M1240 0h360v900h-360q60-200 0-450t0-450z" fill="#2f6f96"/><path class="flow" d="M1300 0v900M1400 0v900M1500 0v900" stroke="#9ad0e8" stroke-width="4" stroke-dasharray="30 30" opacity=".6"/>'+
   '<path class="in" style="animation-delay:.3s" d="M560 760Q820 420 1160 760" fill="none" stroke="'+XOR+'" stroke-width="44" stroke-linecap="round" opacity=".85"/>'+T(860,560,"Jaloliddin",34,"#ffe6b0",.6)+
   [0,1,2,3,4].map(function(i){return '<path class="ap" style="animation-delay:'+(1+i*.15)+'s" d="M'+(560+i*150)+' 260l0 120" stroke="'+MOG+'" stroke-width="40" stroke-linecap="round"/>'}).join("")+T(860,200,"mo‘g‘ullar (3 baravar ko‘p)",30,PAPER,1.2)+
   T(260,840,"tog‘",30,PAPER,1.6)+T(1420,840,"Sind",34,PAPER,1.6)+T(800,820,"10 minglik keshik jangni hal qildi",30,"#ffe6b0",2),"Sind jangi: yarim oy safi")},
  {svg:A(SK("#6a8aaa","#f0d0a0")+'<path d="M0 900V420h560l40 480z" fill="#6a5a4a"/><path d="M0 420h560" stroke="#4a3a2a" stroke-width="8"/>'+'<path d="M560 600h1040v300H560z" fill="#2f6f96"/><path class="flow" d="M600 680h1000M600 760h1000M600 840h1000" stroke="#9ad0e8" stroke-width="4" stroke-dasharray="30 30" opacity=".6"/>'+
   '<g class="leap"><g transform="translate(470 410)">'+horseman(0,0,.75,"#f3ead8",XOR,"#c9a85a",0,0,"x")+'</g></g>'+
   horseman(180,410,.6,"#2b1a10",MOG,"#555",0,.4)+person(330,270,.9,"#5a4a6a","#e3b45a",.6)+T(330,230,"Chingizxon",28,"#ffe6b0",.8)+
   T(1100,300,"18–20 metrli jarlikdan!",42,"#3b2414",1)+T(1100,380,"«Otaning faqat shunday o‘g‘li bo‘lishi lozim!»",32,"#3b2414",1.6),"Sind daryosiga sakrash")}
 ];
 return F._player(host,S,fd,"jaloliddin")};

/* =============== 3. Loy jangi va sarbadorlar (9-mavzu) =============== */
F.loyjangi=function(host,fd){
 var S=[
  {svg:map([62,36.5,78,44.5],function(k){return arrow([76.5,43.2],[69.6,41],k,MOG,.4,.08,1.3)+arrow([69.3,40.8],[67,39.3],k,MOG,1,.08,1.2)+city("Kesh",k,.8,"b",32,"#ffe6b0")+city("Samarqand",k,1,"t")+city("Toshkent",k,1.1,"t")+
   lbl("MO‘G‘ULISTON",[75.5,42.4],k,32,INK,.3)+lbl("Tug‘luq Temur · 1360",[72.5,38],k,32,"#ffe6b0",1.4)+lbl("24 yoshli Temur — Kesh hokimi",[66.2,37.3],k,28,PAPER,2)},"Tug‘luq Temur yurishi")},
  {svg:A(SK("#7a8a9a","#c8b898")+ground(640,"#8a9a5a","#6a7a3a")+
   [0,1,2,3].map(function(i){return horseman(220+i*120,780,.6,"#5a3320",TEM,"#c9a85a",0,.2+i*.12)}).join("")+[0,1,2,3].map(function(i){return horseman(1000+i*120,790,.6,"#2b1a10",MOG,"#555",1,.6+i*.12)}).join("")+
   banner(180,700,TEM)+banner(1460,700,MOG,1)+T(400,560,"Temur · Husayn",36,"#3b2414",1.2)+T(1180,560,"Ilyosxo‘ja",36,"#3b2414",1.3)+T(800,420,"1365-yil 22-may",44,"#3b2414",1.6),"Chinoz va Toshkent oralig‘i")},
  {svg:A(SK("#2a3440","#5a6470")+'<path d="M0 620q400-30 800 0t800-10v290H0z" fill="#4a3a2a"/><path d="M0 700q500-20 1000 0t600-10v210H0z" fill="#3a2a1a"/>'+
   [0,1,2].map(function(i){return '<ellipse cx="'+(300+i*480)+'" cy="'+(780+i%2*40)+'" rx="160" ry="22" fill="#6a8aa0" opacity=".5"/>'}).join("")+
   [0,1,2,3].map(function(i){return horseman(260+i*330,760,.6,"#3b2414",TEM,"#c9a85a",i%2,.2+i*.15,"x")}).join("")+rainL()+
   '<path class="ap" style="animation-delay:.6s" d="M1180 180l-60 140h60l-50 140" stroke="#fff6c0" stroke-width="10" fill="none"/>'+T(800,330,"«Yada» — yomg‘ir chaqirish",42,"#ffe6b0",1)+T(800,400,"Otlar loyga botdi, kamon iplari bo‘shadi",32,"#ffe6b0",1.6),"Loy jangi")},
  {svg:A(SK("#3a4a6a","#d8a878")+'<path d="M560 900L700 360h200l140 540z" fill="#a8825a"/>'+
   '<path d="M0 900V300h560v600z" fill="#8a6a4a"/><path d="M1040 900V300h560v600z" fill="#8a6a4a"/>'+[0,1,2].map(function(i){return '<rect x="'+(80+i*160)+'" y="'+(380+i%2*60)+'" width="70" height="90" fill="#1a0f08"/><rect x="'+(1120+i*160)+'" y="'+(400+i%2*50)+'" width="70" height="90" fill="#1a0f08"/>'}).join("")+
   warrior(300,300,.8,"#5a4a3a","#7a5a3a",0,.4,"bow")+warrior(460,300,.8,"#5a4a3a","#7a5a3a",0,.5,"bow")+warrior(1140,300,.8,"#5a4a3a","#7a5a3a",1,.6,"bow")+warrior(1300,300,.8,"#5a4a3a","#7a5a3a",1,.7,"bow")+
   horseman(800,760,.55,"#2b1a10",MOG,"#555",0,.8)+arrowsRain(520,360,1080,620,20)+T(800,230,"Bosh ko‘chada pistirma!",44,"#ffe6b0",1.4),"Samarqand sarbadorlari")},
  {svg:A(SK("#5a6a8a","#e8c898")+ground(660,"#a89a6a","#8a7a4a")+
   '<g '+d(.2)+'><path d="M360 700V360h220" stroke="#4a3020" stroke-width="16" fill="none"/><path d="M560 360v60" stroke="#7a6a4a" stroke-width="4"/></g>'+person(560,470,1.1,"#f3ead8","#ffffff",.5)+T(560,430,"Mavlonozoda",30,"#ffe6b0",.7)+
   horseman(1100,760,.8,"#5a3320",TEM,"#c9a85a",1,.9)+T(1100,470,"Temurbek",36,"#ffe6b0",1.1)+person(1400,620,1,"#8a3a2a","#c9a85a",1.2)+T(1400,560,"Amir Husayn",28,"#ffe6b0",1.3)+
   T(800,300,"«To‘xtang! Bu bechoralarning gunohi ne?»",40,"#3b2414",1.6),"Konigil · 1366")}
 ];
 return F._player(host,S,fd,"loyjangi")};

/* =============== 4. Terek, Dehli, Anqara (12-mavzu) =============== */
F.anqara=function(host,fd){
 var S=[
  {svg:A(SK("#0e1838","#2a3a5a")+stars(40,360)+moon(1350,150,46)+'<path d="M0 560h1600v120H0z" fill="#1e4a6a"/><path class="flow" d="M0 600h1600M0 640h1600" stroke="#6aa0c0" stroke-width="3" stroke-dasharray="30 30" opacity=".5"/>'+ground(680,"#2a2a1a","#1a1a10")+
   tent(260,700,.9,"#3a3040",.1)+tent(520,700,.8,"#3a3040",.2)+[0,1,2].map(function(i){return warrior(330+i*110,800,.75,"#6a3a5a","#8a8a8a",0,.4+i*.15,"sword")}).join("")+
   [0,1,2].map(function(i){return horseman(1000+i*140,640,.5,"#1a1008",TEM,"#888",0,.8+i*.2)}).join("")+T(440,300,"Dubulg‘a kiygan ayollar",34,"#ffe6b0",1.2)+T(1180,460,"Tunda — daryodan o‘tish",34,"#ffe6b0",1.6),"1395 · Terek")},
  {svg:map([34,36,72,54],function(k){return reg([[36,47.2],[40,50.5],[46,52],[54,52],[58,50],[56,47],[52,46.6],[48,45.8],[44,44.6],[40,45.6]],"#c9a85a",k,0,.3)+lbl("OLTIN O‘RDA",[50,50.2],k,32,INK,.3)+
   city("Samarqand",k,.4,"b")+arrow([66.5,40],[60,45],k,TEM,.6,.1,1.2)+arrow([58,45.6],[48.3,46.9],k,TEM,1,.1,1.2)+city("Saroy Berka",k,1.4,"t",30,"#ffe6b0")+city("Azoq",k,1.6,"l")+city("Terek",k,.9,"b")+
   lbl("Savdo yo‘llari yana janubga qaytdi",[56,38.5],k,28,PAPER,2)},"Oltin O‘rdaga zarba")},
  {svg:A(SK("#d8a060","#f8e0a8")+sun(1300,200,70)+ground(620,"#c89a5a","#a87a3a")+'<path class="in" style="animation-delay:.3s" d="M560 760h480" stroke="#5a3a1a" stroke-width="40"/>'+
   [0,1,2,3,4,5,6,7].map(function(i){return '<path class="ap" style="animation-delay:'+(.5+i*.08)+'s" d="M'+(580+i*60)+' 800l14-30 14 30z" fill="#555"/>'}).join("")+
   elephant(1200,760,.9,1,.6)+elephant(1420,780,.75,1,.8)+[0,1,2].map(function(i){return warrior(230+i*110,800,.8,TEM,"#c9a85a",0,1+i*.15,"bow")}).join("")+
   T(800,440,"Xandaq va temir tikanlar",40,"#3b2414",1.4)+T(1300,520,"120 fil",36,"#3b2414",1.6),"1398 · Dehli")},
  {svg:map([26,35,46,44],function(k){var a=P(M.CITY.Anqara);return city("Anqara",k,.3,"b",34,"#ffe6b0")+arrow([40,41.5],[34,40.9],k,TEM,.6,.25,1.3)+arrow([40,38.2],[34,39],k,TEM,.8,-.25,1.3)+
   '<circle class="in" style="animation-delay:1.2s" cx="'+f1(a[0])+'" cy="'+f1(a[1])+'" r="'+f1(60*k)+'" fill="none" stroke="'+RED+'" stroke-width="'+f1(8*k)+'" stroke-dasharray="'+f1(16*k)+' '+f1(10*k)+'"/>'+
   lbl("USMONIYLAR",[30,41.8],k,30,INK,.3)+lbl("1402-yil 20-iyul",[37,38.3],k,34,"#ffe6b0",1.6)+lbl("Ikkala qanot qurshovda",[37,37.5],k,28,PAPER,2)},"Anqara jangi")},
  {svg:A(SK("#2a1a12","#5a3a22")+'<path d="M200 760q0-420 600-520 600 100 600 520z" fill="#f3ead8" opacity=".12"/>'+'<rect x="300" y="720" width="1000" height="40" fill="#8a3a2a"/><path d="M300 760h1000v20H300z" fill="'+GOLD+'"/>'+
   person(620,560,1.4,TEM,"#e3b45a",.3)+person(980,560,1.4,"#6a2a2a","#ffffff",.6)+T(620,500,"Amir Temur",34,"#ffe6b0",.8)+T(980,500,"Boyazid",34,"#ffe6b0",1)+
   T(800,300,"«Ilkini yechib, hurmat bila keltursunlar!»",42,"#ffe6b0",1.4)+T(800,860,"Yevropa xaloskori",34,GOLD,2),"Asir sultonga hurmat")}
 ];
 return F._player(host,S,fd,"anqara")};

/* =============== 5. Obodonlashtirish (17-mavzu) =============== */
F.bogi8=function(host,fd){
 var S=[
  {svg:A(SK("#7aaad0","#f0e0b8")+ground(640,"#b8a06a","#9a8248")+'<g '+d(.3)+'><rect x="300" y="560" width="60" height="30" fill="#c87a4a" stroke="#7a4a2a" stroke-width="3"/>'+T(330,520,"1",44,"#3b2414",.3)+'</g>'+
   '<path class="ap" style="animation-delay:.7s" d="M420 575h160" stroke="#3b2414" stroke-width="8" marker-end=""/><path class="ap" style="animation-delay:.7s" d="M570 555l30 20-30 20z" fill="#3b2414"/>'+
   '<g '+d(1)+'>'+[0,1,2,3,4,5,6,7,8,9].map(function(i){return '<rect x="'+(660+(i%5)*66)+'" y="'+(560-Math.floor(i/5)*34)+'" width="60" height="30" fill="#c87a4a" stroke="#7a4a2a" stroke-width="3"/>'}).join("")+T(820,470,"10",44,"#3b2414",1)+'</g>'+
   '<g '+d(1.6)+'>'+tree(1160,640,.6,"#7a5a3a")+'</g><path class="ap" style="animation-delay:1.9s" d="M1230 575h80" stroke="#3b2414" stroke-width="8"/>'+'<g '+d(2.2)+'>'+[0,1,2,3,4].map(function(i){return tree(1340+i*48,640,.4)}).join("")+'</g>'+
   T(800,300,"«Bir g‘isht olsam — o‘n g‘isht qo‘ydim»",42,"#3b2414",2.6),"Temur tuzuklaridan")},
  {svg:A(SK("#8ab8d8","#f6e8c0")+'<path d="M0 420l260-120 240 80 300-150 260 130 240-90 300 120v510H0z" fill="#9aa08a"/>'+'<path d="M0 480h1600v420H0z" fill="#c8b070"/>'+
   '<path class="in" style="animation-delay:.3s" d="M0 600q400-40 800 10t800-20" stroke="#3a90b8" stroke-width="26" fill="none"/>'+[0,1,2,3,4,5].map(function(i){var x=140+i*250;return '<path class="flow" style="animation-delay:'+(.6+i*.2)+'s" d="M'+x+' 600v260" stroke="#4aa0c8" stroke-width="12" stroke-dasharray="20 20"/>'}).join("")+
   [0,1,2,3,4,5,6,7,8,9,10].map(function(i){return '<g '+d(1.2+i*.1)+'>'+tree(80+i*145,880,.45,i%2?"#4a8a4a":"#5a9a3a")+'</g>'}).join("")+T(800,300,"Murg‘obda 20 kanal · Qorabog‘da 42 km",40,"#3b2414",1.6),"Sug‘orish ishlari")},
  {svg:A('<rect width="1600" height="900" fill="#c8b880"/>'+'<rect class="in" style="animation-delay:.2s" x="400" y="150" width="800" height="650" fill="#7aa85a" stroke="#c9a85a" stroke-width="14"/>'+
   '<path class="in" style="animation-delay:.6s" d="M800 150v650M400 475h800" stroke="#3a90b8" stroke-width="24"/>'+
   [[400,150],[1200,150],[400,800],[1200,800]].map(function(p,i){return '<g '+d(1+i*.15)+'><circle cx="'+p[0]+'" cy="'+p[1]+'" r="34" fill="#a8825a" stroke="'+GOLD+'" stroke-width="5"/></g>'}).join("")+
   '<g '+d(1.6)+'><rect x="740" y="415" width="120" height="120" fill="#f3ead8" stroke="'+GOLD+'" stroke-width="6"/><circle cx="800" cy="475" r="34" fill="'+FER+'"/></g>'+
   [0,1,2,3,4,5,6,7].map(function(i){var x=480+(i%4)*90+(i%4>1?260:0),y=240+Math.floor(i/4)*420;return '<g '+d(1.8+i*.06)+'><circle cx="'+x+'" cy="'+y+'" r="26" fill="#3f8a4a"/></g>'}).join("")+T(800,870,"Chorbog‘: ariqlar bog‘ni 4 qismga bo‘ladi",36,"#3b2414",2.2),"Samarqand bog‘lari")},
  {svg:A(SK("#5a8ac8","#f0d8a8")+ground(780,"#c8b080","#a89060")+portal(800,790,520,560,FER,.2)+minaret(470,790,520,.6)+minaret(1130,790,520,.7)+T(800,190,"Oqsaroy · Kesh",40,"#3b2414",1.2),"«Qubbat ul-ilm val-adab»")},
  {svg:A(SK("#7aaad0","#f6e0b0")+ground(720,"#c8a870","#a88850")+portal(560,740,380,420,FER,.2)+dome(1000,560,170,"#2fa0b8",.5)+'<rect x="860" y="560" width="280" height="180" fill="#21386c" stroke="'+GOLD+'" stroke-width="4"/>'+
   '<g class="walk">'+elephant(0,820,.55,0,0)+elephant(-280,830,.5,0,0)+'</g>'+[0,1].map(function(i){return '<rect x="'+(1300+i*80)+'" y="740" width="60" height="40" fill="#d8d0c0" stroke="#8a8070" stroke-width="3"/>'}).join("")+
   T(800,860,"95 fil tosh tashidi · 480 tosh ustun",34,"#3b2414",1.4),"Bibixonim jome masjidi")}
 ];
 return F._player(host,S,fd,"bogi8")};

/* =============== 6. Mirzo Ulug‘bek (19-mavzu) =============== */
F.ulugbek=function(host,fd){
 var S=[
  {svg:A(SK("#d89a5a","#f8e0b0")+sun(260,220,70)+ground(640,"#b89a5a","#9a7a3a")+wall(1000,440,520,220,"#a8825a",.1)+tower(1000,660,80,300,"#9a7550")+
   tent(380,700,.9,TEM,.2)+tent(620,700,.8,"#6a3a2a",.3)+horseman(820,800,.6,"#f3ead8",TEM,"#c9a85a",0,.6)+T(800,320,"«Shohrux xonadonida o‘g‘il tug‘ildi!»",40,"#3b2414",1)+T(1260,420,"Mordin qal’asi",30,PAPER,1.4)+T(800,880,"1394 · qamal to‘xtatildi",34,"#3b2414",1.8),"Xushxabar")},
  {svg:A(SK("#0e1838","#3a3a6a")+stars(50,420)+moon(260,160,40)+'<path d="M0 760q300-100 800-80t800 80v140H0z" fill="#2a2a3a"/>'+
   '<g '+d(.3)+'><path d="M330 700h940v-110H330z" fill="#21386c" stroke="'+GOLD+'" stroke-width="6"/><path d="M400 590h800v-100H400z" fill="#2a4580" stroke="'+GOLD+'" stroke-width="6"/><path d="M480 490h640v-90H480z" fill="#33529a" stroke="'+GOLD+'" stroke-width="6"/>'+
   [0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return '<rect x="'+(360+i*76)+'" y="612" width="40" height="64" rx="20" fill="'+FER+'"/>'}).join("")+[0,1,2,3,4,5,6,7,8].map(function(i){return '<rect x="'+(430+i*88)+'" y="512" width="36" height="56" rx="18" fill="#0b1430"/>'}).join("")+'<path d="M800 400v-60" stroke="'+GOLD+'" stroke-width="6"/>'+star8(800,320,24,GOLD)+'</g>'+
   T(800,240,"31 metr · Ko‘hak tepaligi",40,"#ffe6b0",1)+T(800,800,"«Naqshi jahon»",40,GOLD,1.4),"Rasadxona · 1428–1429")},
  {svg:A(SK("#060c24","#1a2450")+stars(90,700)+'<g class="spinS" style="transform-origin:800px 450px"><circle cx="800" cy="450" r="360" fill="none" stroke="'+GOLD+'" stroke-width="2" stroke-dasharray="4 14" opacity=".6"/></g>'+
   '<path class="in" style="animation-delay:.3s" d="M380 860A520 520 0 0 1 900 340" fill="none" stroke="'+GOLD+'" stroke-width="16"/><path d="M380 860A520 520 0 0 1 900 340" fill="none" stroke="#1a2450" stroke-width="4" stroke-dasharray="2 22"/>'+
   person(1150,600,1.3,TEM,"#ffffff",.6)+'<path class="ap" style="animation-delay:1s" d="M1180 640l120-120" stroke="'+GOLD+'" stroke-width="6"/>'+
   T(1150,560,"Ulug‘bek",34,"#ffe6b0",1)+T(800,200,"1018 yulduz — «Zij»",46,"#ffe6b0",1.4),"Sekstant va yulduzlar")},
  {svg:A(SK("#101a40","#24306a")+stars(30,300)+
   [["365","kun"],["5","soat"],["49","daqiqa"],["15","soniya"]].map(function(v,i){var x=260+i*360;return '<g '+d(.3+i*.35)+'><rect x="'+(x-150)+'" y="300" width="300" height="260" rx="26" fill="#14224f" stroke="'+GOLD+'" stroke-width="5"/>'+T(x,450,v[0],110,"#ffe6b0",.3+i*.35)+T(x,520,v[1],34,FER,.4+i*.35)+'</g>'}).join("")+
   T(800,700,"Xato — atigi 25 soniya!",50,"#ffe6b0",2),"Bir yil davomiyligi")},
  {svg:map([-12,25,112,58],function(k){return route([[66.97,39.65],[52,37],[40,39],[28.98,41.01]],k,GOLD,.3,7,true)+route([[28.98,41.01],[15,45],[4,48],[-1.26,51.75]],k,FER,1.4,7,true)+
   city("Samarqand",k,.4,"b",30,"#ffe6b0")+city("Istanbul",k,1.2,"b")+city("Oksford",k,2,"t",30,"#ffe6b0")+lbl("Ali Qushchi · 1473",[38,44],k,30,PAPER,1.2)+lbl("Jon Grivs · 1638",[16,48.6],k,30,PAPER,2.2)+lbl("«Zij» dunyo bo‘ylab",[70,31],k,40,"#ffe6b0",2.6)},"Samarqanddan Oksfordgacha")}
 ];
 return F._player(host,S,fd,"ulugbek")};

/* =============== 7. Oqsaroy (23-mavzu) =============== */
F.oqsaroy=function(host,fd){
 var scaf="";for(var i=0;i<6;i++)scaf+='<path d="M'+(520+i*112)+' 820V280" stroke="#8a6a3a" stroke-width="6"/>';for(i=0;i<6;i++)scaf+='<path d="M500 '+(800-i*100)+'H1100" stroke="#8a6a3a" stroke-width="5"/>';
 var lion=function(x,y,s,f){return '<g transform="translate('+x+' '+y+') scale('+(f?-s:s)+' '+s+')"><path d="M-110 0q0-60 60-70h80q30-30 60-10 30 30 10 70l-10 70h-20l-6-50q-50 10-100 0l-10 50h-20l-6-50q-30-10-38-10z" fill="'+GOLD+'"/><circle cx="60" cy="-80" r="46" fill="#c88a2a"/><circle cx="60" cy="-80" r="30" fill="'+GOLD+'"/><path d="M-110 0q-40-20-30-70" stroke="'+GOLD+'" stroke-width="10" fill="none"/></g>'};
 var gir="";for(var y=0;y<5;y++)for(var x=0;x<9;x++){gir+=star8(160+x*160,180+y*150,52,(x+y)%2?FER:LAPIS,.9);gir+=star8(160+x*160,180+y*150,22,GOLD)}
 var S=[
  {svg:A(SK("#7aaad0","#f0d8a8")+ground(800,"#c8b080","#a89060")+'<g '+d(.2)+'><rect x="500" y="420" width="600" height="400" fill="#e8d8b8"/></g>'+scaf+
   [0,1,2,3].map(function(i){return warrior(560+i*150,800-(i%2)*200,.6,"#6a5a3a","#f3ead8",i%2,.6+i*.2,"none")}).join("")+T(800,240,"1380-yil bahori · Kesh",40,"#3b2414",1.4)+T(1300,600,"Xorazm, Tabriz, Isfahon ustalari",28,"#3b2414",1.8),"Qurilish boshlandi")},
  {svg:A(SK("#5a8ac8","#f0d8a8")+ground(820,"#c8b080","#a89060")+portal(760,830,560,620,FER,.2)+minaret(420,830,660,.4)+
   '<g '+d(1)+'><path d="M1120 830V210" stroke="'+INK+'" stroke-width="5"/><path d="M1100 210h40M1100 830h40" stroke="'+INK+'" stroke-width="5"/></g>'+T(1260,520,"40 m",52,"#3b2414",1.2)+T(1260,580,"(jami 70 m+)",30,"#3b2414",1.4)+
   '<g class="flow" style="animation-delay:1.6s"><path d="M560 210q0 40 0 80" stroke="#9ad0e8" stroke-width="10" stroke-dasharray="14 10"/></g>'+T(760,180,"tomda hovuz va sharshara",28,"#3b2414",1.8),"Ulkan peshtoq")},
  {svg:A('<rect width="1600" height="900" fill="#1b2b55"/>'+'<path class="in" d="M100 860V340Q800 -100 1500 340V860" fill="none" stroke="'+FER+'" stroke-width="30"/>'+
   '<g '+d(.4)+'>'+lion(420,640,1.4,0)+'</g><g '+d(.6)+'>'+lion(1180,640,1.4,1)+'</g>'+'<g '+d(.9)+'>'+sun(800,360,90)+'<circle cx="800" cy="360" r="60" fill="#e8a040"/></g>'+
   T(800,820,"Sher va quyosh — kuch va qudrat",42,"#ffe6b0",1.4),"Peshtoqdagi ramz")},
  {svg:A('<rect width="1600" height="900" fill="#0f1a3a"/>'+'<g class="in">'+gir+'</g>'+'<rect x="180" y="600" width="1240" height="140" rx="20" fill="#0b1430" fill-opacity=".92" stroke="'+GOLD+'" stroke-width="5"/>'+
   T(800,690,"«Adolat — davlatning asosi»",50,"#ffe6b0",.9),"Girih va koshin")},
  {svg:A(SK("#7ab0d8","#f6e8c8")+ground(800,"#c8b080","#a89060")+'<g '+d(.2)+'><path d="M520 810V360h120v450zM960 810V360h120v450z" fill="#c8a878"/><path d="M640 810V470h320v340" fill="none" stroke="#b8946a" stroke-width="8"/><path d="M520 360l60-50 60 50M960 360l60-50 60 50" fill="#c8a878"/>'+
   '<rect x="530" y="420" width="100" height="40" fill="'+FER+'" opacity=".7"/><rect x="970" y="420" width="100" height="40" fill="'+FER+'" opacity=".7"/></g>'+T(800,250,"Bugun — 38 metr",44,"#3b2414",1)+T(800,880,"YUNESKO homiyligida ta’mirlandi (2002)",30,"#3b2414",1.6),"Oqsaroy bugun")}
 ];
 return F._player(host,S,fd,"oqsaroy")};

/* =============== 8. Alisher Navoiy (26-mavzu) =============== */
F.navoiy8=function(host,fd){
 var S=[
  {svg:A(SK("#0c1636","#2c3468")+stars(60,420)+star8(1200,160,34,"#fff1c4")+'<path d="M0 640h1600v260H0z" fill="#16204a"/>'+dome(400,640,120,"#2fa0b8",.3)+minaret(250,640,320,.5)+portal(800,650,300,300,FER,.6)+dome(1200,640,100,"#2fa0b8",.8)+minaret(1360,640,280,.9)+
   T(800,250,"1441-yil 9-fevral · Hirot",44,"#ffe6b0",1.4),"Navoiy tavalludi")},
  {svg:A(SK("#3a2a22","#7a5a3a")+'<rect x="0" y="640" width="1600" height="260" fill="#5a3a22"/><path d="M0 640h1600" stroke="'+GOLD+'" stroke-width="6"/>'+portal(800,650,700,500,"#c8553d",.1)+
   person(620,500,1.4,"#2f5fb8","#ffffff",.4)+person(980,500,1.4,"#6a2a6a","#e3b45a",.6)+T(620,450,"Navoiy",32,"#ffe6b0",.8)+T(980,450,"Husayn Mirzo",32,"#ffe6b0",.9)+scroll(800,800,300,"«Hiloliya»",1.2),"Muhrdor · 1469")},
  {svg:A(SK("#8ab8d8","#f6e8c0")+ground(620,"#b8a06a","#9a8248")+'<path class="in" style="animation-delay:.3s" d="M0 760q400-30 800 0t800-10" stroke="#3a90b8" stroke-width="30" fill="none"/>'+
   portal(420,620,260,280,FER,.6)+dome(420,340,90,"#2fa0b8",.7)+portal(1100,620,320,300,FER,.9)+[0,1,2,3,4].map(function(i){return '<g '+d(1.2+i*.1)+'>'+tree(700+i*70,880,.4)+'</g>'}).join("")+
   T(800,220,"Madrasa, xonaqoh, kanallar",42,"#3b2414",1.6),"Vazir Navoiy bunyodkorligi")},
  {svg:A(SK("#7aaad0","#f0d8a8")+ground(700,"#a8a06a","#8a8248")+
   '<g '+d(.3)+'><g transform="translate(820 780) scale(1.3)"><path d="M-130 0q6-70 70-74h90q28-40 60-34l26 8-8 22-22-4q-10 30-12 64l14 90h-16l-22-80q-60 16-110 0l-14 80h-16l4-86q-30-8-40-6z" fill="#f8f4ea"/><path d="M-130 0q-34 10-40 56" stroke="#f8f4ea" stroke-width="14" fill="none"/><path d="M76-102q-10-20 6-30l8 20" fill="#f8f4ea"/>'+
   '<path d="M-44-74q-10-80 24-90 30 8 24 90z" fill="#2f5fb8"/><circle cx="-16" cy="-184" r="22" fill="#e3b88a"/><path d="M-40-188q24-36 48 0z" fill="#ffffff"/></g></g>'+
   person(1100,620,1.4,"#6a2a6a","#e3b45a",.7)+'<path class="ap" style="animation-delay:1s" d="M1060 700Q1000 640 940 660" stroke="#3b2414" stroke-width="6" fill="none"/>'+
   T(800,300,"Shoh — jilovdor, shoir — otda",44,"#3b2414",1.3)+T(800,370,"Tarixda bunday hol ko‘rilmagan",32,"#3b2414",1.8),"«Jilovdor podshoh»")},
  {svg:map([-90,10,150,62],function(k){return city("Toshkent",k,.3,"b",30,"#ffe6b0")+city("Moskva",k,.6,"t")+city("Boku",k,.8,"l")+city("Shanxay",k,1,"b")+city("Tokio",k,1.2,"t")+city("Vashington",k,1.4,"t")+
   lbl("Navoiyga haykallar",[30,20],k,44,"#ffe6b0",1.8)},"Jahon e’tirofi")}
 ];
 return F._player(host,S,fd,"navoiy8")};
F._m8={A:A,SK:SK,T:T,d:d,ground:ground,stars:stars,moon:moon,sun:sun,wall:wall,tower:tower,fire:fire,smoke:smoke,warrior:warrior,horseman:horseman,tent:tent,elephant:elephant,portal:portal,dome:dome,minaret:minaret,rainL:rainL,scroll:scroll,tree:tree,boat:boat,arrowsRain:arrowsRain};
})();
