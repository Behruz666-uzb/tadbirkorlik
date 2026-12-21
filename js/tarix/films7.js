/* =========================================================
   O‘zbekiston tarixi 7-sinf multfilmlari — «qadimiy xarita» uslubi.
   Asos: Natural Earth qirg‘oqlari (PH_GEO); zamonaviy chegaralar ko‘rsatilmaydi,
   davlatlar hududi tarixiy xaritalar bo‘yicha taxminiy ko‘pburchaklar bilan chiziladi.
     xoqonlik  — Eftaliylar va Turk xoqonligi (8–9-mavzular)
     ipakyoli  — Buyuk Ipak yo‘li va sug‘d savdogarlari (16–17-mavzular)
     arablar   — Arab istilosi (18–19-mavzular)
     talas     — Talas jangi va Samarqand qog‘ozi (20–21-mavzular)
     somoniylar— Somoniylar davlati (24–25-mavzular)
     xorazmshoh— Xorazmshohlar saltanati (34–35-mavzular)
     allomalar — Buyuk allomalar va Ma’mun akademiyasi (45–46-mavzular)
   Subtitrlar mavzu faylida: film:{art:"…",scenes:[{cap:[..]},..]}
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,G=window.PH_GEO;if(!G||!F)return;
var SEA="#123038",LAND="#b99a66",LAND2="#a88a58",INK="#1a0f08",GOLD="#e0a35a",TQ="#3fb6a8",TER="#c75b39",PAPER="#f3e3c3",RIV="#5fb8c9";
var CITY={Samarqand:[66.97,39.65],Buxoro:[64.42,39.77],Marv:[61.83,37.6],Termiz:[67.28,37.22],Balx:[66.9,36.76],Gurganj:[59.15,42.33],Shosh:[69.24,41.3],Axsikent:[71.2,40.9],Poykent:[63.86,39.75],Varaxsha:[64.2,40.1],Panjikent:[67.6,39.49],Taroz:[71.37,42.9],Suyob:[75.25,42.75],"Qoshg‘ar":[75.99,39.47],"G‘azna":[68.42,33.55],Nishopur:[58.8,36.2],"Bag‘dod":[44.36,33.31],Ray:[51.43,35.59],Hamadon:[48.5,34.8],Hulvon:[45.86,34.46],Konstantinopol:[28.98,41.01],"Chan‘an":[108.94,34.34],Dunxuan:[94.66,40.14],Hirot:[62.2,34.35],Damashq:[36.29,33.51],Kirmon:[57.08,30.28],Isfahon:[51.67,32.65],Ktesifon:[44.58,33.09],Antioxiya:[36.2,36.2],Kesh:[66.8,39.05],Naxshab:[65.8,38.86]};
var AMU=[[73.7,37.3],[71.6,37.1],[70.2,37.6],[69.2,37.2],[68.2,37],[67.3,37.2],[66.3,37.6],[65.2,38.3],[64.2,38.9],[63,39.6],[62.2,40.2],[61.3,41.2],[60.5,41.9],[59.8,42.6],[59.4,43.4],[59.2,43.9]],
 SIR=[[73,40.8],[71.8,40.9],[70.6,40.4],[69.6,40.3],[68.9,40.9],[68.6,41.6],[67.9,42.7],[67.2,43.8],[66.2,44.6],[65.2,45],[64,45.4],[62.6,46],[61.3,46.4]],
 ZAR=[[69.5,39.4],[68.3,39.5],[67.6,39.5],[67,39.7],[66.2,39.8],[65.3,39.9],[64.6,39.8],[64.2,39.6]],
 ARAL=[[58.4,45],[58.6,45.8],[59.5,46.4],[60.6,46.7],[61.6,46.4],[61.9,45.6],[61.4,44.6],[60.4,43.7],[59.4,43.6],[58.7,44.2]];
var R={
 eft:[[57.5,37.5],[60,39.5],[62.5,40.8],[65,41.3],[68,41.5],[71,41.5],[74,40.5],[76.5,38.5],[75.5,35.5],[73.5,33.5],[71,32],[68,32.5],[65,33.5],[62,34.5],[59.5,35.5]],
 sos:[[44,39],[48,39.5],[53,38],[56.5,38],[60,37.5],[62,36],[63,33],[62,28],[59,25.5],[56,27],[52,27.5],[49,30],[47,31],[45,33.5],[43.5,36]],
 oltoy:[[82,47],[83,51],[88,52.5],[94,51.5],[97,48.5],[93,45.5],[87,45.5]],
 turkW:[[42,45],[45,48.5],[50,51.5],[57,54],[66,55],[76,55],[85,54],[86,48],[85,43],[83,38.5],[82,38],[76,37],[72,37],[67,37.2],[63,37.8],[58,38.5],[53,40.5],[49,42.5],[45,43]],
 turkE:[[85,54],[96,53],[106,52.5],[116,51],[122,48],[120,43.5],[112,41.5],[104,41],[96,41.5],[89,40],[83,38.5],[85,43],[86,48]],
 xalifa:[[26,31],[34,31.5],[35,36.5],[37.5,37],[42,37.5],[44,39.5],[47,41.5],[50,40],[53,38.5],[56,38.2],[60,37.4],[62,36.6],[64,36.2],[66,35],[67,32],[66,28],[62,25.3],[57,25.5],[56,24],[59,22.5],[55,17],[45,12.8],[43,15],[38,21],[35,28],[32,29.9],[25,31.5]],
 movaro:[[58,38.5],[59,41],[59,43.5],[61,44],[62,42],[64,41.5],[67,41.8],[69,42.6],[70.5,42.3],[72.5,41.2],[73,40.3],[71.5,39.8],[69,39.2],[68.5,38],[67.5,37.2],[64,37.2],[61,37.6]],
 som892:[[59,39],[58.6,42],[59,43.8],[61.5,44.2],[64,43.8],[67,44],[69.5,43.6],[71.5,42.9],[73.3,41.8],[73.5,40.3],[71.5,39.4],[70,38.6],[68.2,37.3],[66.5,37.2],[64.5,38.3],[62,39.3]],
 som:[[51.5,36.8],[54,38.5],[57,39.5],[58.5,42],[59,43.8],[61.5,44.2],[64,43.8],[67,44],[69.5,43.6],[71.5,42.9],[73.3,41.8],[73.5,40.3],[71.5,39.4],[70,38.6],[71.5,37.5],[70.5,36.6],[69,35.8],[66.5,34.6],[64,33],[62,31.5],[60.5,31.2],[58.5,33],[56.5,34.5],[53.5,35.4]],
 gaz:[[50.5,36],[53,37.5],[56,38.5],[59,38],[62,37.3],[65,37.6],[67.5,37.4],[70,38.3],[72,37.5],[74.5,35.8],[77,33],[78.5,30.5],[78,28.5],[75,27],[71.5,25.5],[68,24],[66,25.2],[63,25.4],[61,27],[58,28.5],[55,31],[52,33]],
 qor:[[61.8,40.6],[63.5,42.3],[65.5,42.6],[67.5,43.8],[70,44.8],[74,45.8],[79,46.5],[83,46],[87,44.5],[89,41.5],[88,38.5],[84,37],[79,36.3],[75,37],[73,37.6],[71,37.4],[68,37.3],[66.5,37.6],[65,38.4],[63,39.2]],
 xr1:[[57.8,40.7],[57.3,42.3],[58,43.8],[59.5,44.3],[61.3,43.6],[62.2,42.2],[61.5,41],[60,40.4]],
 xr2:[[56,38],[57.3,42.3],[58,43.8],[59.5,44.3],[61.5,43.8],[63.5,42.5],[65,40.6],[64.8,39.2],[63,37.5],[61,36],[59,36],[57,37]],
 xr3:[[48,37.5],[52,38],[55,39],[57,42.5],[58,43.8],[60,44.8],[62,44.5],[64.5,42.5],[65.5,40.5],[65,38.5],[63.5,36.8],[62.5,34.5],[61,31],[58.5,29],[56.5,29.5],[54,31.5],[51,33.5],[48.5,35]],
 xr4:[[44.5,38.5],[46.5,40.5],[49.5,41.5],[52,41],[54,40.5],[55.5,43.5],[57,45.5],[60,46.8],[63.5,46.5],[67,45],[70,44.2],[72.5,43.2],[74.5,41.5],[74.5,39.5],[73.5,37.8],[72,36.5],[70.5,35],[69.5,32.5],[67.5,29.5],[65.5,26.5],[62,25.2],[58.5,25.5],[56,26.5],[53,27.5],[50.5,29.5],[48.5,31],[46.8,33],[45.5,35.5]]
};
var STY='<style>.m7 .in{animation:m7in 1s ease both}.m7 .ap{animation:m7ap .9s ease both}.m7 .dr{animation:m7dr 1.8s ease-out both}.m7 .pl{animation:m7pl 1.6s ease-in-out infinite}.m7 .t{font-family:"Playfair Display",Georgia,serif;font-weight:900}.m7 .sw{animation:m7sw 1.2s ease-in-out infinite alternate}.m7 .bob{animation:m7bob 1.4s ease-in-out infinite alternate}.m7 .snow{animation:m7sn 3s linear infinite}.m7 .rise{animation:m7rise 5s ease-in-out infinite alternate}.m7 .walk{animation:m7walk 14s linear infinite}'+
 '@keyframes m7in{from{opacity:0}}@keyframes m7ap{from{opacity:0;transform:translateY(12px)}}@keyframes m7dr{from{stroke-dashoffset:var(--l)}}@keyframes m7pl{50%{opacity:.35}}@keyframes m7sw{to{transform:rotate(6deg)}}@keyframes m7bob{to{transform:translateY(-6px)}}@keyframes m7sn{from{transform:translateY(-80px)}to{transform:translateY(900px)}}@keyframes m7rise{from{transform:translateY(120px)}}@keyframes m7walk{from{transform:translateX(-500px)}to{transform:translateX(1700px)}}</style>';
function P(l){return G.p(l[0],l[1])}
function f1(v){return v.toFixed(1)}
function line(pts){return pts.map(function(l,i){var p=P(l);return (i?"L":"M")+f1(p[0])+" "+f1(p[1])}).join("")}
function vbox(box){var pts=[],i;for(i=0;i<=8;i++){var lo=box[0]+(box[2]-box[0])*i/8;pts.push(G.p(lo,box[1]),G.p(lo,box[3]))}
 for(i=0;i<=8;i++){var la=box[1]+(box[3]-box[1])*i/8;pts.push(G.p(box[0],la),G.p(box[2],la))}
 var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]}),x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys),w=x1-x0,h=y1-y0,Rr=16/9;
 if(w/h>Rr){var nh=w/Rr;y0-=(nh-h)/2;h=nh}else{var nw=h*Rr;x0-=(nw-w)/2;w=nw}return [x0,y0,w,h]}
var BASE=null;function base(k){if(!BASE){BASE="";Object.keys(G.c).forEach(function(n){BASE+='<path d="'+G.c[n]+'"/>'})}
 return '<g fill="'+LAND+'" stroke="'+LAND+'" stroke-width="'+f1(1.6*k)+'" stroke-linejoin="round">'+BASE+'</g>'}
function water(k){return '<path d="'+line(ARAL)+'Z" fill="'+SEA+'" stroke="'+LAND2+'" stroke-width="'+f1(1.5*k)+'"/>'+
 [AMU,SIR,ZAR].map(function(r,i){return '<path d="'+line(r)+'" fill="none" stroke="'+RIV+'" stroke-width="'+f1((i==2?3:4.5)*k)+'" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>'}).join("")}
/* map(box, layers(k) -> svg) */
function map(box,layers,title,extra){var V=vbox(box),k=V[2]/1600,grat="",i;
 for(i=-180;i<=180;i+=10)grat+='<path d="'+line([[i,-60],[i,-30],[i,0],[i,30],[i,60],[i,80]])+'"/>';
 for(i=-60;i<=80;i+=10){var pp=[];for(var lo=-180;lo<=180;lo+=10)pp.push([lo,i]);grat+='<path d="'+line(pp)+'"/>'}
 return '<svg class="m7" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>'+STY+'<radialGradient id="m7v" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>'+
  '<rect width="1600" height="900" fill="'+SEA+'"/><svg x="0" y="0" width="1600" height="900" viewBox="'+V.map(f1).join(" ")+'" preserveAspectRatio="xMidYMid slice">'+
  '<g fill="none" stroke="'+GOLD+'" stroke-opacity=".12" stroke-width="'+f1(1.2*k)+'">'+grat+'</g>'+base(k)+water(k)+(layers?layers(k):"")+'</svg>'+
  '<rect width="1600" height="900" fill="url(#m7v)"/>'+(extra||"")+frame()+(title?pill(title):"")+'</svg>'}
function frame(){return '<rect x="14" y="14" width="1572" height="872" rx="10" fill="none" stroke="'+GOLD+'" stroke-width="4" opacity=".75"/><rect x="26" y="26" width="1548" height="848" rx="6" fill="none" stroke="'+TER+'" stroke-width="2" opacity=".6"/>'}
function pill(t){var w=t.length*26+96;return '<g class="ap"><rect x="'+(800-w/2)+'" y="40" width="'+w+'" height="80" rx="40" fill="'+INK+'" fill-opacity=".9" stroke="'+GOLD+'" stroke-width="3"/><text x="800" y="94" text-anchor="middle" class="t" font-size="44" fill="'+GOLD+'">'+t+'</text></g>'}
/* hudud: ko‘pburchak, rang, kechikish, shtrix */
function reg(pts,col,k,d,op,dash){return '<path class="in" style="animation-delay:'+(d||0)+'s" d="'+line(pts)+'Z" fill="'+col+'" fill-opacity="'+(op||.5)+'" stroke="'+col+'" stroke-width="'+f1(4*k)+'" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+f1(14*k)+' '+f1(9*k)+'"':'')+'/>'}
function lbl(t,ll,k,fs,col,d){var p=P(ll);return '<text class="ap" style="animation-delay:'+(d==null?.6:d)+'s;font:800 '+f1((fs||28)*k)+'px Onest,sans-serif" x="'+f1(p[0])+'" y="'+f1(p[1])+'" text-anchor="middle" dominant-baseline="middle" fill="'+(col||PAPER)+'" paint-order="stroke" stroke="'+(col===INK?"rgba(246,234,214,.8)":"rgba(20,10,4,.85)")+'" stroke-width="'+f1(7*k)+'" stroke-linejoin="round">'+t+'</text>'}
function city(name,k,d,side,fs,col){var c=CITY[name],p=P(c),dx=side==="l"?-16:side==="r"?16:0,dy=side==="t"?-22:side==="b"?30:0,an=side==="l"?"end":side==="r"?"start":"middle";
 return '<g class="ap" style="animation-delay:'+(d==null?.5:d)+'s"><circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r="'+f1(8*k)+'" fill="'+PAPER+'" stroke="'+TER+'" stroke-width="'+f1(4*k)+'"/><text x="'+f1(p[0]+dx*k)+'" y="'+f1(p[1]+dy*k)+'" text-anchor="'+an+'" dominant-baseline="middle" style="font:800 '+f1((fs||24)*k)+'px Onest,sans-serif" fill="'+(col||PAPER)+'" paint-order="stroke" stroke="rgba(20,10,4,.85)" stroke-width="'+f1(6*k)+'">'+name+'</text></g>'}
/* o‘q: A dan B ga egri chiziq, chizilib boradi */
function arrow(a,b,k,col,d,bend,w){var A=P(a),B=P(b),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,dx=B[0]-A[0],dy=B[1]-A[1],L=Math.sqrt(dx*dx+dy*dy),bb=bend==null?.18:bend,cx=mx-dy*bb,cy=my+dx*bb;
 var tx=B[0]-cx,ty=B[1]-cy,tl=Math.sqrt(tx*tx+ty*ty)||1;tx/=tl;ty/=tl;var s=(w||1)*22*k,hx=B[0]-tx*s,hy=B[1]-ty*s,len=(L*1.1+20).toFixed(0);
 return '<g class="ap" style="animation-delay:'+(d||0)+'s"><path class="dr" style="--l:'+len+';animation-delay:'+(d||0)+'s" d="M'+f1(A[0])+' '+f1(A[1])+'Q'+f1(cx)+' '+f1(cy)+' '+f1(hx)+' '+f1(hy)+'" fill="none" stroke="'+(col||TER)+'" stroke-width="'+f1((w||1)*7*k)+'" stroke-linecap="round" stroke-dasharray="'+len+'"/>'+
  '<path d="M'+f1(B[0])+' '+f1(B[1])+'L'+f1(hx-ty*s*.6)+' '+f1(hy+tx*s*.6)+'L'+f1(hx+ty*s*.6)+' '+f1(hy-tx*s*.6)+'Z" fill="'+(col||TER)+'"/></g>'}
function route(pts,k,col,d,w,dash){var p=line(pts),len=0;for(var i=1;i<pts.length;i++){var a=P(pts[i-1]),b=P(pts[i]);len+=Math.hypot(b[0]-a[0],b[1]-a[1])}len=(len+20).toFixed(0);
 return '<path class="dr" style="--l:'+len+';animation-delay:'+(d||0)+'s;animation-duration:3s" d="'+p+'" fill="none" stroke="'+(col||GOLD)+'" stroke-width="'+f1((w||6)*k)+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+len+'"/>'+
  (dash?'<path class="ap" style="animation-delay:'+((d||0)+2.6)+'s" d="'+p+'" fill="none" stroke="'+INK+'" stroke-width="'+f1(2*k)+'" stroke-dasharray="'+f1(10*k)+' '+f1(14*k)+'"/>':'')}
function legend(items){return '<g class="ap" style="animation-delay:1s">'+items.map(function(it,i){return '<rect x="60" y="'+(650+i*48)+'" width="34" height="26" rx="6" fill="'+it[1]+'" fill-opacity=".75" stroke="'+it[1]+'" stroke-width="2"/><text x="108" y="'+(670+i*48)+'" style="font:800 26px Onest,sans-serif" fill="'+PAPER+'" paint-order="stroke" stroke="rgba(20,10,4,.85)" stroke-width="6">'+it[0]+'</text>'}).join("")+'</g>'}
/* ---------- umumiy chizma bo‘laklari ---------- */
function sky(c1,c2){return '<defs><linearGradient id="m7sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="1600" height="900" fill="url(#m7sk)"/>'}
function art(body,title,bg){return '<svg class="m7" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>'+STY+'</defs>'+(bg||sky("#16343c","#3a2a22"))+body+frame()+(title?pill(title):"")+'</svg>'}
function camel(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="'+(col||"#3b2414")+'"><g class="bob"><path d="M0 0q4-22 20-18 10-24 26-6 8-16 20-8 8-2 12-16l10-18q8-6 12 2l-6 12q-6 8-2 18 0 16-16 24v34h-6l-4-28q-12 4-26 2l-4 26h-6l-2-30q-16-8-22-12z"/><path d="M16 16v28h-6v-26zM28 18v26h-6v-24z"/><path d="M20-14h34v-8H20z" fill="'+TER+'"/><path d="M22-22h30l-4-10H26z" fill="'+GOLD+'"/></g></g>'}
function person(x,y,s,robe,hat,d){return '<g class="ap" style="animation-delay:'+(d||0)+'s" transform="translate('+x+' '+y+') scale('+s+')"><path d="M-40 160q0-110 40-110t40 110z" fill="'+robe+'"/><path d="M-40 160q0-110 40-110" fill="none" stroke="#00000033" stroke-width="6"/><circle cy="30" r="26" fill="#e3b88a"/><path d="M-12 44q12 16 24 0" fill="#5b3a22"/><path d="M-28 18q28-34 56 0q-2-26-28-28-26 2-28 28z" fill="'+hat+'"/><circle cx="-9" cy="30" r="3" fill="#2b1a10"/><circle cx="9" cy="30" r="3" fill="#2b1a10"/></g>'}
function banner(x,y,col,flip){return '<g transform="translate('+x+' '+y+')'+(flip?' scale(-1 1)':'')+'"><path d="M0 0v-150" stroke="#2b1a10" stroke-width="6"/><g class="sw" style="transform-origin:0 -150px"><path d="M0-150h70l-14 24 14 24H0z" fill="'+col+'"/></g></g>'}
function rider(x,y,s,col,flip,d){return '<g class="ap" style="animation-delay:'+(d||0)+'s" transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob"><path d="M-50 0q10-30 50-30h20q14-20 30-14l10 4-6 10-12-2q-6 14-6 30l6 40h-8l-10-34q-30 8-50 0l-6 34h-8l2-38q-14-4-12-0z" fill="#3b2414"/><path d="M-10-30q-4-36 14-40 16 4 10 40z" fill="'+col+'"/><circle cx="4" cy="-78" r="11" fill="#e3b88a"/><path d="M-8-86q12-14 24 0z" fill="#555"/><path d="M14-60l50-40" stroke="#c9c2b4" stroke-width="4"/></g></g>'}
function star8(x,y,r,col,op){var p="";for(var i=0;i<16;i++){var a=-Math.PI/2+i*Math.PI/8,rr=i%2?r*.55:r;p+=(i?"L":"M")+f1(x+rr*Math.cos(a))+" "+f1(y+rr*Math.sin(a))}return '<path d="'+p+'Z" fill="'+col+'" opacity="'+(op||1)+'"/>'}

/* =============== 1. Eftaliylar va Turk xoqonligi =============== */
F.xoqonlik=function(host,fd){var B1=[50,30,100,56],B2=[24,26,126,58];
 var S=[
  {svg:map([52,30,82,46],function(k){return reg(R.eft,TQ,k,.2,.45)+lbl("EFTALIYLAR",[66.5,37.5],k,44,PAPER,.8)+reg(R.sos,"#8a6a9a",k,.5,.35)+lbl("SOSONIYLAR",[54,33],k,34,"#e6d8f0",1)+city("Poykent",k,1.2,"l")+city("Varaxsha",k,1.4,"t")+city("Panjikent",k,1.6,"r")},"V asr · Eftaliylar")},
  {svg:map(B1,function(k){return reg(R.oltoy,GOLD,k,.3,.6)+lbl("Oltoy",[89,49],k,34,INK,.9)+star8(P([89,47.2])[0],P([89,47.2])[1],26*k,TER)+lbl("Bumin xoqon",[89,44],k,30,PAPER,1.4)+reg(R.eft,TQ,k,0,.3)+lbl("Eftaliylar",[66.5,37.5],k,30,PAPER,.5)},"VI asr o‘rtasi · Turk xoqonligi")},
  {svg:map([48,30,92,52],function(k){return reg(R.oltoy,GOLD,k,0,.55)+reg(R.eft,TQ,k,0,.35)+reg(R.sos,"#8a6a9a",k,0,.3)+arrow([84,47],[69,40],k,GOLD,.4,.1,1.2)+arrow([55,33.5],[63,37.5],k,"#b79ad0",.9,-.1,1.2)+lbl("Turklar",[80,45],k,30,PAPER,1.3)+lbl("Sosoniylar",[55,32],k,30,PAPER,1.5)+lbl("Eftaliylar qulashi",[66,39],k,32,"#ffe6b0",2.4)},"Ikki tomonlama zarba")},
  {svg:map(B2,function(k){return reg(R.turkW,GOLD,k,.1,.5)+reg(R.turkE,GOLD,k,.1,.5)+lbl("TURK XOQONLIGI",[82,48],k,52,INK,.8)+route([[108.94,34.34],[94.66,40.14],[75.99,39.47],[66.97,39.65],[61.83,37.6],[51.43,35.59],[44.58,33.09],[36.2,36.2],[28.98,41.01]],k,TER,1,6,true)+city("Konstantinopol",k,2.4,"b")+city("Samarqand",k,1.8,"b")+lbl("568–569: Vizantiyaga elchilik",[34,46.5],k,30,"#ffe6b0",2.8)},"Ipak yo‘li xoqonlik nazoratida")},
  {svg:map(B2,function(k){return reg(R.turkW,TQ,k,.2,.55)+reg(R.turkE,GOLD,k,.9,.55)+lbl("G‘ARBIY",[66,48],k,46,PAPER,.8)+lbl("SHARQIY",[103,47],k,46,INK,1.4)+'<path class="ap" style="animation-delay:.6s" d="'+line([[85,54.5],[86,48],[85,43],[83,38]])+'" fill="none" stroke="'+TER+'" stroke-width="'+f1(8*k)+'" stroke-dasharray="'+f1(20*k)+' '+f1(12*k)+'"/>'+city("Suyob",k,1.6,"b")},"VI asr 80-yillari oxiri · Bo‘linish")}
 ];
 return F._player(host,S,fd,"xoqonlik")};

/* =============== 2. Buyuk Ipak yo‘li =============== */
F.ipakyoli=function(host,fd){var WAY=[[108.94,34.34],[94.66,40.14],[75.99,39.47],[71.2,40.9],[69.24,41.3],[66.97,39.65],[64.42,39.77],[61.83,37.6],[51.43,35.59],[44.58,33.09],[36.2,36.2],[28.98,41.01]];
 function goods(){var it=[["Ipak","#d64550","Xitoydan"],["Shisha","#38c3d3","G‘arbdan"],["Ot","#8a5a33","Farg‘onadan"],["Qog‘oz","#f3e3c3","Samarqanddan"],["Ziravor","#e0a35a","Hindistondan"],["Kumush","#c9d1d9","Iloqdan"]];
  return it.map(function(g,i){var x=200+(i%3)*420,y=250+Math.floor(i/3)*250;return '<g class="ap" style="animation-delay:'+(.3+i*.35)+'s"><rect x="'+x+'" y="'+y+'" width="360" height="190" rx="24" fill="'+INK+'" fill-opacity=".85" stroke="'+GOLD+'" stroke-width="3"/><circle cx="'+(x+90)+'" cy="'+(y+95)+'" r="54" fill="'+g[1]+'"/><text x="'+(x+170)+'" y="'+(y+90)+'" style="font:900 44px Playfair Display,serif" fill="'+PAPER+'">'+g[0]+'</text><text x="'+(x+170)+'" y="'+(y+136)+'" style="font:700 22px Onest,sans-serif" fill="'+GOLD+'">'+g[2]+'</text></g>'}).join("")}
 var S=[
  {svg:map([24,26,114,52],function(k){return route(WAY,k,GOLD,.3,8,true)+city("Chan‘an",k,.6,"b")+city("Dunxuan",k,1,"t")+city("Qoshg‘ar",k,1.4,"t")+city("Samarqand",k,1.9,"b")+city("Marv",k,2.2,"b")+city("Ktesifon",k,2.6,"b")+city("Konstantinopol",k,3,"t")},"Buyuk Ipak yo‘li")},
  {svg:map([56,35,78,45],function(k){return route(WAY.slice(2,9),k,GOLD,.2,7,true)+city("Samarqand",k,.6,"b",30,"#ffe6b0")+city("Buxoro",k,.8,"t")+city("Shosh",k,1,"t")+city("Axsikent",k,1.2,"t")+city("Marv",k,1.6,"b")+lbl("SUG‘DIYONA",[66,40.6],k,40,INK,1.8)},"Sug‘d — yo‘l markazida")},
  {svg:art('<path d="M0 640q400-80 800-20t800-30v310H0z" fill="#b7652f"/><path d="M0 720q500-60 1000 0t600-20v200H0z" fill="#8f4a22"/><circle cx="1300" cy="210" r="90" fill="#ffe6b0" opacity=".85"/>'+
   '<g class="walk">'+camel(0,520,1.5)+camel(240,530,1.4)+camel(470,540,1.3)+'<g transform="translate(-140 460)">'+'<path d="M0 160q0-90 30-90t30 90z" fill="#5a3320"/><circle cx="30" cy="56" r="18" fill="#e3b88a"/><path d="M10 50q20-24 40 0" fill="'+TQ+'"/></g></g>','Karvon yo‘lda',sky("#21414a","#7a4a2a"))},
  {svg:art(goods(),'Nimalar tashilgan?',sky("#1a1210","#2a1b12"))},
  {svg:art('<g class="ap"><rect x="250" y="200" width="1100" height="520" rx="20" fill="'+PAPER+'" stroke="'+GOLD+'" stroke-width="6"/><path d="M290 240h1020v440H290z" fill="none" stroke="'+TER+'" stroke-width="3" stroke-dasharray="10 8"/></g>'+
   person(520,410,1.2,TER,TQ,.4)+person(800,410,1.2,TQ,GOLD,.7)+person(1080,410,1.2,"#6aa9e0",TER,1)+'<text x="800" y="290" text-anchor="middle" class="t ap" style="animation-delay:1.2s" font-size="46" fill="#5a3320">Afrosiyob devoriy suratlari</text><text x="800" y="670" text-anchor="middle" class="ap" style="animation-delay:1.6s;font:700 30px Onest,sans-serif" fill="#7a4a2a">elchilar Samarqand hukmdori huzurida · VII asr</text>','Afrosiyob, Samarqand',sky("#170f0a","#2a1b12"))}
 ];
 return F._player(host,S,fd,"ipakyoli")};

/* =============== 3. Arab istilosi =============== */
F.arablar=function(host,fd){var BX=[44,30,78,46];
 var S=[
  {svg:map(BX,function(k){return reg(R.xalifa,"#4a8a5a",k,.2,.45)+lbl("ARAB XALIFALIGI",[50,32],k,40,PAPER,.8)+city("Marv",k,1.2,"b",30,"#ffe6b0")+lbl("651 · Xuroson",[61.8,36.4],k,30,"#ffe6b0",1.6)},"651-yil · Marv")},
  {svg:map([54,34,74,44],function(k){return reg(R.xalifa,"#4a8a5a",k,0,.35)+arrow([61.83,37.6],[64.42,39.77],k,TER,.3,.15)+arrow([61.83,37.6],[67.28,37.22],k,TER,.9,-.15)+city("Marv",k,.2,"b")+city("Buxoro",k,.6,"t")+city("Termiz",k,1.1,"b")+city("Poykent",k,.8,"l")+lbl("673 · Amudaryodan o‘tish",[64.5,42],k,32,"#ffe6b0",1.6)},"Ilk yurishlar")},
  {svg:map([54,34,76,46],function(k){var o=[[64.42,39.77],[66.97,39.65],[60.2,42.2],[69.24,41.3],[71.2,40.9],[65.8,38.86],[66.8,39.05]];return reg(R.xalifa,"#4a8a5a",k,0,.35)+reg(R.movaro,"#4a8a5a",k,2.6,.35,1)+o.map(function(c,i){return arrow([61.83,37.6],c,k,TER,.3+i*.3,i%2?.12:-.12)}).join("")+city("Buxoro",k,.4,"b")+city("Samarqand",k,.6,"b")+city("Gurganj",k,.9,"t")+city("Shosh",k,1.1,"t")+city("Axsikent",k,1.3,"t")+city("Marv",k,.2,"b")+lbl("Qutayba ibn Muslim · 705–715",[70.5,36.2],k,34,"#ffe6b0",2.2)},"Movarounnahr bosib olindi")},
  {svg:map([59,35.5,75,44.5],function(k){return reg(R.movaro,"#4a8a5a",k,0,.3,1)+city("Panjikent",k,.4,"b",26,"#ffe6b0")+city("Samarqand",k,.6,"t")+city("Buxoro",k,.7,"t")+lbl("✦",[68.1,39.35],k,50,TER,.9)+lbl("Mug‘ tog‘i",[69.4,39.35],k,26,PAPER,1.1)+lbl("G‘urak va Divashtich",[66.5,42.6],k,36,"#ffe6b0",1.5)},"720-yil · Sug‘d qo‘zg‘oloni")},
  {svg:art('<path d="M0 620q300-90 600-40t1000-30v350H0z" fill="#5a3320"/>'+
   person(420,520,1.3,"#2b2b2b","#2b2b2b",.3)+person(1180,520,1.3,TER,TQ,.6)+'<g class="ap" style="animation-delay:1s"><rect x="620" y="300" width="360" height="200" rx="16" fill="'+INK+'" stroke="'+GOLD+'" stroke-width="3"/><text x="800" y="380" text-anchor="middle" class="t" font-size="52" fill="'+GOLD+'">Xiroj</text><text x="800" y="450" text-anchor="middle" class="t" font-size="52" fill="'+GOLD+'">Jiz’ya</text></g>','Yangi soliqlar',sky("#1a2a2a","#3a2a1a"))}
 ];
 return F._player(host,S,fd,"arablar")};

/* =============== 4. Talas jangi va qog‘oz =============== */
F.talas=function(host,fd){
 var paperTypes=[["Sulton","#fbf6ea"],["Shoyi","#f3d9a0"],["Miri Ibrohimiy","#efe6d2"],["Nimkanop","#c9915a"]];
 var S=[
  {svg:map([60,36,82,46],function(k){return city("Taroz",k,.3,"t",30,"#ffe6b0")+arrow([79,41.5],[72,42.6],k,"#d64550",.6,.1,1.3)+arrow([64.42,39.77],[70.8,42.5],k,"#4a8a5a",1,-.15,1.3)+lbl("Tan imperiyasi",[79,40.3],k,30,PAPER,1.2)+lbl("Arablar va turonliklar",[65.5,41.3],k,30,PAPER,1.5)+city("Samarqand",k,.6,"b")+city("Qoshg‘ar",k,.8,"b")},"751-yil iyul · Talas")},
  {svg:art('<path d="M0 600q400-70 800-20t800-40v360H0z" fill="#6b4a2a"/>'+banner(230,640,"#d64550")+banner(1380,640,"#4a8a5a",1)+
   [0,1,2,3].map(function(i){return rider(380+i*115,700,1.25,"#d64550",0,.2+i*.15)}).join("")+[0,1,2,3].map(function(i){return rider(1230-i*115,700,1.25,"#4a8a5a",1,.3+i*.15)}).join("")+
   '<g class="ap" style="animation-delay:2.2s">'+[0,1,2].map(function(i){return rider(90+i*100,560,1.1,"#e0a35a",0,2.2+i*.2)}).join("")+'<text x="250" y="420" text-anchor="middle" style="font:900 34px Onest,sans-serif" fill="#ffe6b0" paint-order="stroke" stroke="#1a0f08" stroke-width="6">Qarluqlar orqadan zarba berdi!</text></g>'+
   '<text class="ap" style="animation-delay:.6s;font:900 34px Onest,sans-serif" x="560" y="840" text-anchor="middle" fill="#ffb0a8">Tan qo‘shini</text><text class="ap" style="animation-delay:.6s;font:900 34px Onest,sans-serif" x="1060" y="840" text-anchor="middle" fill="#bfe8c8">Arablar va turonliklar</text>','5 kunlik jang',sky("#3a2a22","#8f4a22"))},
  {svg:art('<path d="M0 700h1600v200H0z" fill="#5a3320"/>'+
   /* tut daraxti */'<g class="ap"><path d="M250 700v-220" stroke="#5a3320" stroke-width="30"/><circle cx="250" cy="430" r="120" fill="#3f7a4a"/><circle cx="190" cy="470" r="80" fill="#4a8a5a"/><circle cx="320" cy="460" r="80" fill="#3a6a42"/>'+[0,1,2,3,4].map(function(i){return '<circle cx="'+(180+i*35)+'" cy="'+(430+(i%2)*40)+'" r="9" fill="#6a2a4a"/>'}).join("")+'</g>'+
   /* qozon */'<g class="ap" style="animation-delay:.7s"><path d="M560 560h300l-30 140H590z" fill="#6b3d26" stroke="'+GOLD+'" stroke-width="4"/><ellipse cx="710" cy="560" rx="150" ry="24" fill="#e9dcc0"/><path d="M700 470q20-30 0-60M740 480q20-30 0-60" stroke="#fff" stroke-opacity=".5" stroke-width="6" fill="none" class="bob"/></g>'+
   /* qolip */'<g class="ap" style="animation-delay:1.3s"><rect x="960" y="520" width="200" height="140" fill="#e9dcc0" stroke="#5a3320" stroke-width="8"/><path d="M980 520v140M1000 520v140M1020 520v140M1040 520v140M1060 520v140M1080 520v140M1100 520v140M1120 520v140M1140 520v140" stroke="#5a3320" stroke-width="1.5" opacity=".4"/></g>'+
   /* quritish */'<g class="ap" style="animation-delay:1.9s"><path d="M1220 380h300" stroke="#5a3320" stroke-width="6"/>'+[0,1,2].map(function(i){return '<rect x="'+(1235+i*95)+'" y="385" width="80" height="110" fill="#fbf6ea" stroke="#c9b48a" stroke-width="2" class="sw" style="transform-origin:'+(1275+i*95)+'px 385px"/>'}).join("")+'</g>'+
   ['Tut po‘stlog‘i','Qaynatish','Qolipda yoyish','Quritish'].map(function(t,i){return '<text class="ap" style="animation-delay:'+(.3+i*.6)+'s;font:800 30px Onest,sans-serif" x="'+[250,710,1060,1370][i]+'" y="770" text-anchor="middle" fill="'+PAPER+'">'+t+'</text>'}).join(""),'Samarqand qog‘ozi qanday tayyorlangan',sky("#1f2e2a","#3a2a1a"))},
  {svg:art(paperTypes.map(function(p,i){var x=170+i*330;return '<g class="ap" style="animation-delay:'+(.3+i*.4)+'s"><path d="M'+x+' 230h260v360l-30 30H'+x+'z" fill="'+p[1]+'" stroke="#8a6a4a" stroke-width="3"/>'+(i==2?[0,1,2,3,4,5].map(function(j){return '<circle cx="'+(x+50+(j%3)*80)+'" cy="'+(300+Math.floor(j/3)*120)+'" r="16" fill="none" stroke="#c9b48a" stroke-width="3"/>'}).join(""):'')+'<path d="M'+(x+30)+' 300h200M'+(x+30)+' 340h200M'+(x+30)+' 380h160" stroke="#5a3320" stroke-opacity=".35" stroke-width="5"/><text x="'+(x+130)+'" y="680" text-anchor="middle" style="font:900 34px Playfair Display,serif" fill="'+GOLD+'">'+p[0]+'</text></g>'}).join(""),'Qog‘oz turlari',sky("#1a1210","#2a1b12"))}
 ];
 return F._player(host,S,fd,"talas")};

/* =============== 5. Somoniylar =============== */
F.somoniylar=function(host,fd){var BX=[50,30,80,47];
 function mausoleum(){var br="",x,y,k;for(y=0;y<8;y++)for(x=0;x<8;x++){var X=560+x*60,Y=320+y*48,v=(x+y)%2;for(k=0;k<3;k++)br+=v?'<rect x="'+(X+4+k*18)+'" y="'+(Y+4)+'" width="13" height="40" fill="#e0b478"/>':'<rect x="'+(X+4)+'" y="'+(Y+4+k*14)+'" width="52" height="10" fill="#e0b478"/>'}
  return '<g class="rise"><path d="M550 704V310h500v394z" fill="#8a5232"/>'+br+'<path d="M560 310q0-170 240-180 240 10 240 180z" fill="#9a5f3a" stroke="'+GOLD+'" stroke-width="6"/>'+[550,1050].map(function(x){return '<path d="M'+(x-26)+' 312q26-60 52 0z" fill="#9a5f3a" stroke="'+GOLD+'" stroke-width="4"/>'}).join("")+'<path d="M730 704V560q70-90 140 0v144z" fill="#1a0f08" stroke="'+GOLD+'" stroke-width="6"/></g>'}
 var S=[
  {svg:map([56,32,76,44.5],function(k){return city("Samarqand",k,.3,"b",28)+lbl("Nuh",[66.97,40.4],k,30,"#ffe6b0",.6)+city("Axsikent",k,.8,"b",28)+lbl("Ahmad",[71.2,41.6],k,30,"#ffe6b0",1.1)+city("Shosh",k,1.3,"l",28)+lbl("Yahyo",[69.24,42],k,30,"#ffe6b0",1.6)+city("Hirot",k,1.8,"b",28)+lbl("Ilyos",[62.2,35.1],k,30,"#ffe6b0",2.1)},"Somonxudot nabiralari")},
  {svg:map(BX,function(k){return reg(R.som892,TQ,k,.2,.5)+lbl("MOVAROUNNAHR",[66.5,42.2],k,40,INK,.9)+city("Buxoro",k,1.2,"b",34,"#ffe6b0")+lbl("poytaxt",[64.42,38.6],k,26,PAPER,1.6)},"892-yil · Ismoil Somoniy")},
  {svg:map(BX,function(k){return reg(R.som892,TQ,k,0,.5)+reg(R.som,TQ,k,.9,.5)+arrow([64.42,39.77],[61,36.5],k,GOLD,.3,.1,1.3)+city("Balx",k,.6,"r")+city("Nishopur",k,1.2,"b")+city("Buxoro",k,.1,"t")+lbl("Amr ibn Lays yengildi · Xuroson qo‘shildi",[63,32.4],k,30,"#ffe6b0",1.6)},"Somoniylar davlati")},
  {svg:art(mausoleum()+'<path d="M0 700q400-40 800 0t800-10v210H0z" fill="#b7652f"/>','Somoniylar maqbarasi · Buxoro',sky("#16343c","#c7743f"))},
  {svg:map([50,26,92,50],function(k){return reg(R.qor,"#c9a0dc",k,.3,.55)+reg(R.gaz,TER,k,.8,.55)+lbl("QORAXONIYLAR",[78,42.5],k,40,INK,1.1)+lbl("G‘AZNAVIYLAR",[62.5,33.5],k,40,PAPER,1.5)+city("Qoshg‘ar",k,1.3,"b")+city("G‘azna",k,1.7,"b")+city("Buxoro",k,1.9,"t")},"X asr oxiri · Ikki yangi davlat")}
 ];
 return F._player(host,S,fd,"somoniylar")};

/* =============== 6. Xorazmshohlar =============== */
F.xorazmshoh=function(host,fd){var BX=[40,22,80,50];
 function snow(){var s="";for(var i=0;i<70;i++){var x=(i*97)%1600,d=(i%10)*.3,r=3+i%4;s+='<circle class="snow" style="animation-delay:'+d+'s;animation-duration:'+(2.5+i%5*.6)+'s" cx="'+x+'" cy="'+((i*53)%300)+'" r="'+r+'" fill="#fff" opacity=".85"/>'}return s}
 var S=[
  {svg:map([52,36,70,47],function(k){return reg(R.xr1,TQ,k,.3,.6)+city("Gurganj",k,.8,"r",30,"#ffe6b0")+lbl("XORAZM",[59.6,41.2],k,38,INK,1.2)+city("Marv",k,1,"b")+lbl("~1077 · Anushtegin",[65.5,40.3],k,32,"#ffe6b0",1.6)},"Anushteginiylar")},
  {svg:map([50,33,72,47],function(k){return reg(R.xr1,TQ,k,0,.6)+reg(R.xr2,TQ,k,.7,.45,1)+city("Gurganj",k,.2,"r")+city("Buxoro",k,1,"t")+city("Marv",k,1.3,"b")+city("Nishopur",k,1.6,"b")+lbl("Otsiz · mustaqillikka intilish",[67.5,37.2],k,32,"#ffe6b0",2)},"Otsiz")},
  {svg:map(BX,function(k){return reg(R.xr3,TQ,k,.2,.5)+city("Gurganj",k,.5,"t")+city("Ray",k,.9,"b")+city("Kirmon",k,1.2,"b")+lbl("Takash · 1172–1200",[58,39.2],k,34,"#ffe6b0",1.6)},"Takash")},
  {svg:map(BX,function(k){return reg(R.xr4,TQ,k,.2,.5)+lbl("XORAZMSHOHLAR SALTANATI",[58,36.2],k,40,INK,.9)+city("Samarqand",k,1.2,"t",30,"#ffe6b0")+city("Gurganj",k,1.4,"t")+city("G‘azna",k,1.6,"b")+city("Hamadon",k,1.8,"l")+lbl("Orol dengizidan Hind okeanigacha",[71,30.5],k,30,"#ffe6b0",2.3)},"Alovuddin Muhammad · 1200–1220")},
  {svg:map([38,28,60,40],function(k){return reg(R.xr4,TQ,k,0,.4)+arrow([51.43,35.59],[45.2,34],k,TER,.3,.05,1.4)+city("Bag‘dod",k,.6,"b",30)+city("Hulvon",k,1,"t",26,"#ffe6b0")+city("Ray",k,.2,"b")},"Bag‘dod yurishi",'<g>'+snow()+'</g>')}
 ];
 return F._player(host,S,fd,"xorazmshoh")};

/* =============== 7. Buyuk allomalar =============== */
F.allomalar=function(host,fd){
 /* x² + 10x = 39: kvadratni to‘ldirish */
 var sq='<g transform="translate(560 220)"><rect class="ap" style="animation-delay:.3s" x="0" y="0" width="180" height="180" fill="'+TQ+'" stroke="'+PAPER+'" stroke-width="4"/><text class="ap" style="animation-delay:.3s;font:900 52px Onest" x="90" y="108" text-anchor="middle" fill="'+INK+'">x²</text>'+
  '<rect class="ap" style="animation-delay:1s" x="180" y="0" width="150" height="180" fill="'+GOLD+'" stroke="'+PAPER+'" stroke-width="4"/><text class="ap" style="animation-delay:1s;font:900 40px Onest" x="255" y="100" text-anchor="middle" fill="'+INK+'">5x</text>'+
  '<rect class="ap" style="animation-delay:1.5s" x="0" y="180" width="180" height="150" fill="'+GOLD+'" stroke="'+PAPER+'" stroke-width="4"/><text class="ap" style="animation-delay:1.5s;font:900 40px Onest" x="90" y="265" text-anchor="middle" fill="'+INK+'">5x</text>'+
  '<rect class="ap pl" style="animation-delay:2.2s" x="180" y="180" width="150" height="150" fill="'+TER+'" stroke="'+PAPER+'" stroke-width="4"/><text class="ap" style="animation-delay:2.2s;font:900 40px Onest" x="255" y="265" text-anchor="middle" fill="'+PAPER+'">25</text></g>'+
  '<text class="ap" style="animation-delay:2.8s" x="1180" y="330" text-anchor="middle" font-size="46" fill="'+PAPER+'" font-family="Onest" font-weight="900">39 + 25 = 64</text><text class="ap" style="animation-delay:3.4s" x="1180" y="410" text-anchor="middle" font-size="46" fill="'+GOLD+'" font-family="Onest" font-weight="900">x + 5 = 8</text><text class="ap" style="animation-delay:4s" x="1180" y="500" text-anchor="middle" font-size="64" fill="'+TQ+'" font-family="Onest" font-weight="900">x = 3</text>'+
  '<text class="ap" x="300" y="300" text-anchor="middle" font-size="44" fill="'+PAPER+'" font-family="Onest" font-weight="900">x² + 10x = 39</text>';
 var nil='<g><rect x="700" y="150" width="200" height="620" fill="#e9dcc0" stroke="'+GOLD+'" stroke-width="5"/>'+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return '<path d="M700 '+(200+i*48)+'h'+(i%2?40:70)+'" stroke="#5a3320" stroke-width="5"/>'}).join("")+'</g><rect class="rise" x="440" y="420" width="720" height="440" fill="'+RIV+'" fill-opacity=".55"/><path d="M440 420h720" stroke="#bfe9f2" stroke-width="5" class="rise"/>'+
  '<text class="ap" x="1180" y="330" style="font:900 40px Onest" fill="'+GOLD+'">Suv baland →</text><text class="ap" x="1180" y="380" style="font:700 30px Onest" fill="'+PAPER+'">daryo bo‘yi: kam soliq</text><text class="ap" x="1180" y="480" style="font:900 40px Onest" fill="'+GOLD+'">Suv past →</text><text class="ap" x="1180" y="530" style="font:700 30px Onest" fill="'+PAPER+'">uzoq yerlar: kam soliq</text>';
 var globe='<circle cx="800" cy="470" r="300" fill="'+SEA+'" stroke="'+GOLD+'" stroke-width="6"/><g class="ap"><path d="M640 300q80-60 200-40 120 20 140 90-30 60-120 70-60 50-150 20-90-30-70-140z" fill="'+LAND+'"/><path d="M760 480q60 0 80 60-10 90-80 120-40-60 0-180z" fill="'+LAND+'"/></g>'+
  '<g class="ap pl" style="animation-delay:2s"><path d="M560 380q-60 80-30 200 50 40 70-40 10-90-40-160z" fill="none" stroke="'+TER+'" stroke-width="6" stroke-dasharray="14 10"/><text x="500" y="250" style="font:900 120px Playfair Display,serif" fill="'+TER+'">?</text></g>'+
  '<circle cx="1330" cy="250" r="70" fill="#ffe6b0" class="pl"/><path d="M1330 250m-150 0a150 60 0 1 0 300 0a150 60 0 1 0-300 0" fill="none" stroke="#ffe6b0" stroke-opacity=".4" stroke-width="3"/>';
 var book='<g class="ap"><path d="M400 300q200-60 400 0v400q-200-60-400 0z" fill="#7a2a22" stroke="'+GOLD+'" stroke-width="6"/><path d="M800 300q200-60 400 0v400q-200-60-400 0z" fill="#8a3428" stroke="'+GOLD+'" stroke-width="6"/>'+star8(600,470,70,GOLD,.9)+star8(1000,470,70,GOLD,.9)+'</g>'+
  '<text class="ap" style="animation-delay:.8s" x="800" y="790" text-anchor="middle" font-size="54" fill="'+GOLD+'" font-family="Playfair Display" font-weight="900">«Tib qonunlari» · Avitsenna</text>';
 var acad=person(360,560,1.2,TQ,GOLD,.2)+person(620,560,1.2,TER,TQ,.5)+person(880,560,1.2,"#6aa9e0",GOLD,.8)+person(1140,560,1.2,GOLD,TER,1.1)+
  ['Beruniy','Ibn Sino','Abu Nasr','Hammor'].map(function(n,i){return '<text class="ap" style="animation-delay:'+(.4+i*.3)+'s;font:900 32px Onest" x="'+(360+i*260)+'" y="780" text-anchor="middle" fill="'+PAPER+'">'+n+'</text>'}).join("")+
  '<text class="ap" style="animation-delay:1.6s" x="800" y="330" text-anchor="middle" font-size="60" fill="'+GOLD+'" font-family="Playfair Display" font-weight="900">1004 · Gurganj</text>';
 var S=[
  {svg:art(sq,'Al-Xorazmiy · algebra',sky("#10262c","#1f1610"))},
  {svg:art(nil,'Farg‘oniy · «Miqyosi Nil»',sky("#12303a","#2a1b12"))},
  {svg:art(globe,'Beruniy · Yer va Quyosh',sky("#081820","#1a1210"))},
  {svg:art(book,'Ibn Sino',sky("#1a1210","#2a1b12"))},
  {svg:art(acad,'Ma’mun akademiyasi',sky("#16343c","#3a2a22"))}
 ];
 return F._player(host,S,fd,"allomalar")};
/* 6-sinf va boshqa kurslar uchun yordamchilar */
F._m7={map:map,reg:reg,lbl:lbl,city:city,arrow:arrow,route:route,art:art,sky:sky,person:person,rider:rider,banner:banner,star8:star8,camel:camel,P:P,f1:f1,line:line,legend:legend,pill:pill,frame:frame,CITY:CITY,
 C:{SEA:SEA,LAND:LAND,LAND2:LAND2,INK:INK,GOLD:GOLD,TQ:TQ,TER:TER,PAPER:PAPER,RIV:RIV}};
})();
