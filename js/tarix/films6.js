/* =========================================================
   Qadimgi dunyo tarixi 6-sinf multfilmlari — «qadimiy xarita» va rangli sahnalar.
   films7.js dagi yordamchilardan (F._m7) foydalanadi.
     ibtidoiy    — Eng qadimgi odamlar (2-mavzu)
     nil         — Nil vodiysi (6)
     piramida    — Piramidalar va daxmalar (9)
     mesopotamiya— Shumer: zikkurat, mixxat, g‘ildirak (11)
     bobil       — Xammurapi va Bobil (12)
     ahamoniy    — Ahamoniylar davlati (14)
     xitoy       — Sin Shixuandi va Buyuk devor (18)
     koloniya    — Yunon koloniyalari (23)
     yunonfors   — Yunon-fors urushlari (25)
     aleksandr   — Aleksandr yurishi va Spitaman (31)
     ipak6       — Buyuk ipak yo‘lining paydo bo‘lishi (36)
     rim         — Rimga asos solinishi (37)
     spartak     — Gladiatorlar va Spartak (40)
     rimqulash   — G‘arbiy Rimning halokati (42)
     rimmad      — Rim madaniyati (43)
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS,M=F&&F._m7;if(!M)return;
var map=M.map,reg=M.reg,lbl=M.lbl,city=M.city,arrow=M.arrow,route=M.route,art=M.art,person=M.person,rider=M.rider,banner=M.banner,star8=M.star8,camel=M.camel,P=M.P,f1=M.f1,line=M.line;
var C=M.C,INK=C.INK,GOLD=C.GOLD,TQ=C.TQ,TER=C.TER,PAPER=C.PAPER,RIV=C.RIV,SEA=C.SEA,LAPIS="#2f5fa8",PURP="#8a6a9a",GRN="#4a8a5a",RED="#c8553d";
var add={Memfis:[31.25,29.85],Fiva:[32.65,25.7],Giza:[31.13,29.98],Aleksandriya:[29.9,31.2],Bobil:[44.42,32.54],Ur:[46.1,30.96],Uruk:[45.64,31.32],Ninevia:[43.15,36.36],Ashshur:[43.26,35.46],Suza:[48.25,32.19],Persepol:[52.89,29.93],Pasargad:[53.17,30.2],Sardi:[28.04,38.49],Afina:[23.73,37.98],Sparta:[22.43,37.07],Marafon:[23.97,38.15],Salamin:[23.5,37.95],Fermopil:[22.54,38.8],Pella:[22.52,40.76],Xeroniya:[22.84,38.5],Milet:[27.28,37.53],Sirakuza:[15.29,37.07],Massaliya:[5.37,43.3],Neapol:[14.27,40.85],Rim:[12.5,41.9],Kapuya:[14.25,41.1],Vezuviy:[14.43,40.82],Karfagen:[10.32,36.85],Xersones:[33.49,44.61],Olviya:[31.9,46.69],Pantikapey:[36.47,45.35],Vizantiy:[28.98,41.01],Kirena:[21.86,32.82],Navkratis:[30.6,30.9],Mohenjodaro:[68.14,27.33],Xarappa:[72.86,30.63],Loyan:[112.45,34.62],Sianyan:[108.7,34.33],Maroqanda:[66.97,39.65],Baqtra:[66.9,36.76],Kiropol:[69.0,39.95],Esxata:[69.6,40.28],Ekbatana:[48.5,34.8],Gavgamela:[43.4,36.6],Iss:[36.2,36.85],Tir:[35.2,33.27],Ershi:[71.8,40.4],Mediolan:[9.19,45.46],Ravenna:[12.2,44.42],Teshiktosh:[67.25,38.3],"Ko‘lbuloq":[69.8,41.0],"Selung‘ur":[71.6,40.0],Nautaka:[65.8,38.86]};
Object.keys(add).forEach(function(k){M.CITY[k]=add[k]});
var NILE=[[32.5,15.6],[33.6,17.5],[32.5,18.4],[31.4,19.2],[30.5,20],[30.5,21],[31.5,21.8],[32.7,23],[32.9,24.1],[32.9,24.8],[32.7,25.7],[31.5,26.5],[30.8,27.5],[30.9,28.5],[31.25,29.5],[31.2,30.1]],NILD1=[[31.2,30.1],[30.4,31.45]],NILD2=[[31.2,30.1],[31.8,31.5]],
 TIG=[[42,37.8],[43.1,36.4],[43.3,35.4],[44.2,34.2],[44.5,33.3],[45.8,32.4],[46.9,31.8],[47.5,31],[47.9,30.6],[48.5,29.9]],
 EUP=[[38.4,38.5],[38.3,37],[38.6,36],[40.1,35.2],[41.4,34.4],[43.3,33.4],[44.3,32.6],[45,32],[46,31.1],[47.4,31],[47.9,30.6]],
 IND=[[75.5,35.5],[73.9,34.5],[72.2,33.9],[71.8,32.5],[71,31],[70.6,29.5],[69.4,28.2],[68.3,27],[68.2,25.5],[67.5,24.2]],
 HH=[[96,35],[101,36],[103.8,36.1],[106,37.5],[106.5,39.5],[109,40.6],[111,40.3],[111,38],[110.5,35.5],[112.5,34.8],[114.5,34.9],[116.5,35.8],[118.5,37.7]],
 YZ=[[100,33],[103,30],[105.5,29.5],[108,30.5],[111.3,30.7],[112.5,29.8],[114.3,30.6],[117,30.6],[118.8,32],[121.5,31.4]],
 TIBR=[[12.1,43.4],[12.3,42.9],[12.5,42.3],[12.5,41.9],[12.25,41.75]],PO=[[7.5,45],[9,45.1],[10.5,45],[12,44.9],[12.4,44.95]],
 DUN=[[8.5,48],[11,48.7],[13.5,48.5],[16.5,48.2],[19,47.8],[19,46],[20.5,44.8],[22.5,44.6],[25,43.7],[28,44.2],[29.6,45.2]];
function riv(pts,k,w,col,d){return '<path class="ap" style="animation-delay:'+(d||0)+'s" d="'+line(pts)+'" fill="none" stroke="'+(col||RIV)+'" stroke-width="'+f1((w||5)*k)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
var R={
 misrQ:[[30.1,31.35],[31,31.55],[32.2,31.3],[31.7,30.5],[31.25,29.95],[30.8,30.4]],
 misrY:[[31.3,29.6],[31.9,30],[31.6,28.2],[31.9,27],[32.9,26],[33.3,24.3],[32.9,23.8],[32.4,24.8],[32,26],[31,27.3],[30.6,28.5]],
 mes:[[42,37.3],[44.5,36.8],[45.5,35],[46.5,33.5],[47.8,31.5],[48.5,30],[47.5,29.8],[46,30.5],[44,31.5],[42.5,33.5],[40.5,34.8],[38.5,36.2],[38.8,37]],
 xam:[[39.5,36.8],[42,37.2],[44.5,36.6],[46,35],[47.3,33.2],[48.3,31.2],[48.6,30],[47.5,29.6],[46,30.3],[44,31.2],[42.3,33.2],[40.2,34.6],[38.4,35.8]],
 pars:[[50,31.8],[52.5,32],[55,30.5],[55.5,28.5],[53.5,28],[51.2,29.5]],
 aham:[[20.5,41],[24,41.8],[26,42.3],[28.5,41.3],[31,41.2],[34,42],[37,41.2],[40,41.4],[44,41.6],[48,42.8],[52,41.5],[55,41.5],[58,43],[60,44.5],[64,43.5],[68,42.3],[70.5,41.8],[72.5,40.4],[71.5,37.7],[73.5,36.5],[75,34.2],[74.5,31.5],[72.5,28.5],[71,26],[68.5,24],[64,25.2],[60,25.4],[57,25.6],[56.2,27],[52,27.8],[50.2,29.8],[48.5,29.8],[47,30.5],[45,31.3],[43,31],[39.5,29.3],[37,28.5],[35,28],[34.5,26],[33.5,24],[32.5,22],[30,22.5],[25,25],[24.5,29],[25.2,31.6],[29.5,31.2],[32,31.2],[34.5,31.5],[35.5,34],[36,36.7],[33,36.2],[30.5,36.4],[28,36.6],[27,37.8],[26.2,39.5],[26.2,40.4],[23,40.6]],
 qin:[[98,38.5],[101,39.6],[104,40],[106.5,41.2],[111,41.6],[115,41.6],[118,40.6],[119.7,40],[121.5,39],[121.2,37.4],[119.5,35.3],[120.8,33],[121.8,31],[121.5,28.5],[120,26.5],[117.5,24],[114,22.4],[110,21.4],[108,21.6],[106.5,23.5],[104,24],[103,26],[102,28.5],[102.5,31],[101.5,34],[99.5,35.5]],
 etr:[[10.2,44],[11.8,43.8],[12.4,42.6],[12.35,41.95],[11.6,42.3],[10.6,42.9]],
 rimimp:[[-9.5,37],[-9,43],[-2,43.5],[-1.5,46.5],[-4.5,48.5],[-5.5,50],[-3,51.5],[-3.5,55],[-1.5,55.5],[1.5,52.8],[2.5,51],[4.5,51.8],[6.5,51.5],[7,50.5],[8.5,49.5],[9.5,48.8],[11,48.2],[13.5,48.5],[16.5,48],[19,47.8],[21,48],[23,48.2],[26,48],[27.5,46.5],[29.5,45.2],[29.2,44],[28.5,43.4],[28,42],[29,41.2],[31,41.2],[34,42],[37,41.2],[39.5,41],[41.5,41.5],[41.5,40],[40.5,38.5],[43,37.2],[44.5,36],[45.5,34],[47.5,31],[48,29.8],[45,31],[42.5,33],[39.5,33],[38,31],[36,29.5],[35,28],[33.8,27.5],[34.5,26],[33,23.5],[32,22],[30.8,22.5],[30,28.5],[27,30.5],[25,31.6],[20,30.5],[19,30.3],[15.5,31.5],[11,33],[10,34.5],[8,34],[3,35.5],[-1,34.8],[-5,34.5],[-7,33.5],[-8,33.2],[-9.5,32.5],[-10,34.5]],
 rimG:[[-9.5,37],[-9,43],[-2,43.5],[-1.5,46.5],[-4.5,48.5],[-5.5,50],[-3,51.5],[-3.5,55],[-1.5,55.5],[1.5,52.8],[2.5,51],[4.5,51.8],[6.5,51.5],[7,50.5],[8.5,49.5],[9.5,48.8],[11,48.2],[13.5,48.5],[16.5,48],[19,47.8],[19.3,45],[19.2,42.5],[19.6,40],[19.8,36],[19.5,30.3],[15.5,31.5],[11,33],[10,34.5],[8,34],[3,35.5],[-1,34.8],[-5,34.5],[-7,33.5],[-8,33.2],[-9.5,32.5],[-10,34.5]],
 rimS:[[19,47.8],[21,48],[23,48.2],[26,48],[27.5,46.5],[29.5,45.2],[29.2,44],[28.5,43.4],[28,42],[29,41.2],[31,41.2],[34,42],[37,41.2],[39.5,41],[41.5,41.5],[41.5,40],[40.5,38.5],[39.5,37],[38,35.5],[38,33.5],[36,29.5],[35,28],[33.8,27.5],[34.5,26],[33,23.5],[32,22],[30.8,22.5],[30,28.5],[27,30.5],[25,31.6],[20,30.5],[19.5,30.3],[19.8,36],[19.6,40],[19.2,42.5],[19.3,45]]
};
var STY6='<style>.m7 .fl{animation:m6fl .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}.m7 .spin{animation:m6sp 1.6s linear infinite;transform-box:fill-box;transform-origin:center}.m7 .drag{animation:m6dr 7s ease-in-out infinite}.m7 .sail{animation:m6sa 9s linear infinite}.m7 .sailL{animation:m6sl 9s linear infinite}.m7 .row{animation:m6row 1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}.m7 .tw{animation:m6tw 2s ease-in-out infinite alternate}.m7 .lad{animation:m6lad 6s ease-in-out infinite}'+
 '@keyframes m6fl{to{transform:scale(1.08,.9)}}@keyframes m6sp{to{transform:rotate(360deg)}}@keyframes m6dr{0%{transform:translate(0,0)}100%{transform:translate(330px,-150px)}}@keyframes m6sa{from{transform:translateX(-600px)}to{transform:translateX(1900px)}}@keyframes m6sl{from{transform:translateX(1900px)}to{transform:translateX(-600px)}}@keyframes m6row{to{transform:rotate(14deg)}}@keyframes m6tw{to{opacity:.3}}@keyframes m6lad{0%{transform:translateY(0)}100%{transform:translateY(260px)}}</style>';
var SKN=0;function SK(c1,c2){var id='m6sk'+(++SKN);return '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs><rect width="1600" height="900" fill="url(#'+id+')"/>'}
function A(body,title,bg){return art(STY6+body,title,bg)}
function d(x){return 'class="ap" style="animation-delay:'+x+'s"'}
function dk(c){if(!c||c[0]!=="#")return false;var h=c.length===4?c.slice(1).split("").map(function(x){return x+x}).join(""):c.slice(1),r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return (.3*r+.59*g+.11*b)<110}
function T(x,y,t,fs,col,dl,anc){return '<text class="ap" style="animation-delay:'+(dl||0)+'s;font:900 '+(fs||32)+'px Onest,sans-serif" x="'+x+'" y="'+y+'" text-anchor="'+(anc||"middle")+'" fill="'+(col||PAPER)+'" paint-order="stroke" stroke="'+(dk(col)?"rgba(255,244,220,.75)":"rgba(20,10,4,.85)")+'" stroke-width="7" stroke-linejoin="round">'+t+'</text>'}
function ground(y,c1,c2){return '<path d="M0 '+y+'q400-40 800 0t800-10V900H0z" fill="'+c1+'"/>'+(c2?'<path d="M0 '+(y+70)+'q500-30 1000 0t600-14V900H0z" fill="'+c2+'"/>':'')}
function sun(x,y,r,col){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.7)+'" fill="'+(col||"#ffe6b0")+'" opacity=".18"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(col||"#ffe6b0")+'" opacity=".92"/>'}
function palm(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0q-8-90 6-170" stroke="#6b4a2a" stroke-width="14" fill="none"/><g class="sw" style="transform-origin:6px -170px" fill="#3f7a4a"><path d="M6-170q-60-20-100 20 50-10 100-14z"/><path d="M6-170q60-26 104 16-54-14-104-10z"/><path d="M6-170q-30-50-84-50 40 20 84 56z"/><path d="M6-170q36-56 90-46-44 14-90 52z"/></g></g>'}
/* ---------- ibtidoiy ---------- */
function cave(x,y,s,fur,item,flip,dl){var sk="#c48a5a",it="";
 if(item==="spear")it='<path d="M30-100L60-270" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round"/><path d="M60-270l-14 10 22-44 4 46z" fill="#8a8a8a"/>';
 if(item==="stone")it='<path d="M40-140l26-10 14 18-16 20-22-4z" fill="#8f8f8f" stroke="#555" stroke-width="3"/>';
 if(item==="torch")it='<path d="M36-120L54-190" stroke="#6b4a2a" stroke-width="9"/><g class="fl"><path d="M54-190q-22-30 2-64 22 30-2 64z" fill="#ffb040"/><path d="M54-196q-10-18 2-36 10 18-2 36z" fill="#fff2a8"/></g>';
 return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><path d="M-14 0L-12-60M14 0L12-60" stroke="'+sk+'" stroke-width="15" stroke-linecap="round"/>'+
  '<path d="M-32-52q-6-70 32-82 38 12 32 82l-10 6-8-8-8 8-8-8-8 8-8-8-8 8z" fill="'+fur+'"/><path d="M-24-112L-50-66" stroke="'+sk+'" stroke-width="13" stroke-linecap="round"/><path d="M22-112L38-120" stroke="'+sk+'" stroke-width="13" stroke-linecap="round"/>'+it+
  '<circle cy="-156" r="24" fill="'+sk+'"/><path d="M-26-160q0-34 28-32 28 0 26 26-14-14-26-10-16-6-28 16z" fill="#2b1a10"/><circle cx="10" cy="-158" r="3.5" fill="#1a0f08"/><path d="M2-142q8 4 14 0" stroke="#5a3320" stroke-width="3" fill="none"/></g></g>'}
function mammoth(x,y,s,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')"><g class="bob"><path d="M-150 0v-90q-10-90 80-110 80-30 150 10 50 30 40 110v80h-36v-60h-40v60h-40v-60h-60v60h-40v-60h-20v60z" fill="#6b4024"/>'+
 '<path d="M80-190q70-10 80 50 6 40-14 80-14 40 10 60-30 6-40-30-4-40 10-80-10-30-46-40z" fill="#5a331c"/><path d="M120-80q60 10 70-40" stroke="#f3ead8" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="130" cy="-150" r="6" fill="#1a0f08"/>'+
 '<path d="M-130-90l-10 30M-90-130l-8 34M-40-150l-4 36M10-160l0 36M50-150l4 34" stroke="#3b2414" stroke-width="6" stroke-linecap="round"/></g></g></g>'}
function fire(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle cy="-40" r="140" fill="#ffb040" opacity=".14" class="pl"/><path d="M-60 0l120-20M-60-20l120 20" stroke="#5a3320" stroke-width="16" stroke-linecap="round"/><g class="fl"><path d="M0-10q-60-50-10-140 10 60 40 40 20 50-30 100z" fill="#ff7a2a"/><path d="M0-14q-30-40 0-90 6 40 22 30 6 34-22 60z" fill="#ffd24a"/></g></g>'}
function bison(x,y,s,col,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0q10-60 80-76 40-34 100-10 36 14 40 50 20 10 18 40l-10 30h-14l-4-30q-40 12-80 0l-10 40h-14v-44q-40-8-52-18l-6 46h-14l-2-52q-26-12-28-26z" fill="'+col+'" opacity=".85"/><path d="M180-86q30-6 36 20" stroke="'+col+'" stroke-width="6" fill="none"/></g>'}
function deer(x,y,s,col,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')" stroke="'+col+'" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"><path d="M0 0q50-20 110 0"/><path d="M10 0l-6 60M30 4l6 56M90 4l-4 56M106 0l10 58"/><path d="M110 0l20-40 18 4"/><path d="M130-40l-10-40M130-40l14-36M124-70l-16-10M138-66l14-12"/></g>'}
function hand(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><circle r="62" fill="#9a3a22" opacity=".45"/><g fill="#d9b48a"><ellipse cy="14" rx="26" ry="30"/><rect x="-28" y="-46" width="12" height="44" rx="6"/><rect x="-13" y="-58" width="12" height="56" rx="6"/><rect x="2" y="-56" width="12" height="54" rx="6"/><rect x="17" y="-44" width="11" height="44" rx="6"/><rect x="22" y="0" width="12" height="34" rx="6" transform="rotate(-40 28 10)"/></g></g>'}
F.ibtidoiy=function(host,fd){
 var sav=SK("#5b8fb0","#f0c58a")+sun(1250,230,80)+ground(640,"#c9a45a","#a8823e")+palm(190,650,1.3)+palm(330,660,.9);
 var S=[
  {svg:A(cave(560,760,1.2,"#8a5a33","stone",0,.3)+cave(820,770,1.05,"#7a4a2a",null,1,.6)+'<g '+d(1)+'><path d="M960 760l40-20 30 16-20 22z" fill="#8f8f8f" stroke="#555" stroke-width="3"/><path d="M1020 770l30-24 34 10-6 24z" fill="#9a9a9a" stroke="#555" stroke-width="3"/></g>'+T(1050,700,"Ilk tosh qurollar",36,"#ffe6b0",1.4),"2 mln yil avval · Sharqiy Afrika",sav)},
  {svg:A('<path d="M0 0h1600v900H0z" fill="#1a120c"/><path d="M0 0h1600v220q-300 120-800 100T0 260z" fill="#2b1d14"/><path d="M0 900V500q200-80 400-40t400 0 400-20 400 40v420z" fill="#3a281a"/>'+fire(800,720,1.3)+cave(520,760,1.1,"#8a5a33",null,0,.4)+cave(1080,760,1.1,"#6b4024","torch",1,.8)+cave(330,780,.9,"#7a4a2a",null,0,1.2),"«Tik yuruvchi odam» · Olov",'<rect width="1600" height="900" fill="#120c08"/>')},
  {svg:A(SK("#9fc0d8","#e8f1f6")+ground(650,"#f4f8fb","#dfe9f0")+'<path d="M0 520l200-180 160 120 220-220 240 240 180-120 260 200 340-160v300H0z" fill="#cfdde8"/>'+mammoth(1050,700,1.25,.3)+cave(420,760,1,"#6b4024","spear",0,.8)+cave(600,770,.95,"#7a4a2a","spear",0,1.1)+'<g>'+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(function(i){return '<circle class="snow" style="animation-delay:'+(i*.2)+'s" cx="'+(i*101%1600)+'" cy="'+(i*37%200)+'" r="'+(3+i%3)+'" fill="#fff"/>'}).join("")+'</g>',"Muzlik davri · Mamont ovi")},
  {svg:map([56,34,78,46],function(k){return reg([[66.6,38.8],[67.9,38.7],[68,37.9],[66.8,37.8]],GOLD,k,.3,.55)+city("Teshiktosh",k,.6,"b",30,"#ffe6b0")+lbl("Boysun tog‘lari",[67.3,39.4],k,28,PAPER,1)+city("Ko‘lbuloq",k,1.4,"t")+city("Selung‘ur",k,1.8,"r")+lbl("Neandertal bola dafni",[63.5,36.6],k,32,"#ffe6b0",2.2)},"O‘zbekiston: eng qadimgi manzilgohlar")},
  {svg:A('<rect width="1600" height="900" fill="#c9a074"/><defs><filter id="m6b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter></defs><g opacity=".45" fill="#8a6440" filter="url(#m6b)">'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<ellipse cx="'+(i*190+60)+'" cy="'+(i%3*280+120)+'" rx="160" ry="70"/>'}).join("")+'</g>'+bison(260,520,1.6,"#7a2a12",.3)+bison(980,420,1.2,"#3a1a0a",1)+deer(760,690,1.1,"#7a2a12",1.6)+hand(1320,640,1,2)+hand(1440,560,.8,2.3)+hand(160,250,.8,2.6),"G‘or rasmlari",'<rect width="1600" height="900" fill="#c9a074"/>')}
 ];
 return F._player(host,S,fd,"ibtidoiy")};
/* ---------- Nil ---------- */
F.nil=function(host,fd){var BX=[23,21.5,40,33.5];
 var field='';for(var i=0;i<7;i++)field+='<rect x="'+(60+i*220)+'" y="610" width="200" height="70" fill="'+(i%2?"#5f8a3a":"#6f9a44")+'" stroke="#3f5a26" stroke-width="3"/>';
 var wheat='';for(i=0;i<28;i++)wheat+='<g class="bob" style="animation-delay:'+(i%5*.2)+'s"><path d="M'+(860+i*24)+' 760v-110" stroke="#c9a040" stroke-width="5"/><ellipse cx="'+(860+i*24)+'" cy="640" rx="8" ry="22" fill="#e0b84a"/></g>';
 var S=[
  {svg:map(BX,function(k){return riv(NILE,k,7,"#3fa0d8",.2)+riv(NILD1,k,5,"#3fa0d8",.4)+riv(NILD2,k,5,"#3fa0d8",.4)+'<path class="in" style="animation-delay:.8s" d="'+line(NILE.slice(5))+'" fill="none" stroke="#3f7a4a" stroke-width="'+f1(26*k)+'" stroke-opacity=".45" stroke-linecap="round"/>'+
    lbl("NIL",[33.6,26.6],k,46,"#bfe9f2",1)+lbl("Liviya sahrosi",[27.3,26],k,32,INK,1.3)+lbl("Arabiston sahrosi",[35.4,24.6],k,30,INK,1.5)+lbl("O‘rta Yer dengizi",[26.5,32.6],k,30,PAPER,1.6)+lbl("Qizil dengiz",[36.4,22.8],k,30,PAPER,1.7)+city("Memfis",k,1.9,"l")+city("Fiva",k,2.2,"r")},"Nil vodiysi — «Nil in’omi»")},
  {svg:A(SK("#0e2236","#3b5a78")+'<g class="tw">'+star8(1260,150,34,"#fff6d0")+'</g>'+T(1260,230,"Sirius",30,"#fff6d0",.6)+ground(560,"#c9a45a")+field+'<g class="rise"><path d="M0 640q400-30 800 0t800-10V900H0z" fill="#3a8fbf" opacity=".78"/><path d="M0 640q400-30 800 0t800-10" stroke="#bfe9f2" stroke-width="5" fill="none"/></g><path d="M0 820q800-40 1600 0V900H0z" fill="#3a2414"/>'+T(800,860,"qora, serhosil loyqa",34,"#ffe6b0",1.4),"Nil toshdi!",SK("#0e2236","#3b5a78"))},
  {svg:A(SK("#6aa9d8","#f6d9a0")+sun(1380,170,70)+ground(600,"#7a9a3a","#5f7a2a")+'<path d="M0 720q500 20 1000-10t600 0V900H0z" fill="#3a8fbf"/>'+
   '<g transform="translate(330 600)"><path d="M0 0v-170" stroke="#5a3320" stroke-width="16"/><g class="sw" style="transform-origin:0 -170px;animation-duration:2s"><path d="M-170-150L170-200" stroke="#6b4a2a" stroke-width="10"/><circle cx="-170" cy="-140" r="26" fill="#6b5a4a"/><path d="M170-200v170" stroke="#3b2414" stroke-width="3"/><path d="M150-30h40l-6 34h-28z" fill="#8a5a33"/></g></g>'+person(470,530,.75,"#f3ead8","#2b1a10",.3)+
   '<g '+d(.8)+'><g transform="translate(1180 640)"><g class="bob"><path d="M-130-40q0-50 60-56h90q40-4 50 30l20 30-20 10-10-12v48h-16v-40h-110v40h-16z" fill="#8a5a33"/><path d="M60-80q14-24 30-8" stroke="#f3ead8" stroke-width="6" fill="none"/></g><path d="M-130-40l-160 40" stroke="#5a3320" stroke-width="8"/><path d="M-290 0l-40 40" stroke="#5a3320" stroke-width="10"/></g></g>'+person(820,560,.75,"#f3ead8","#2b1a10",1.1)+wheat,"Dalada mehnat")},
  {svg:map([25.5,23.5,38.5,32.5],function(k){return riv(NILE,k,6,"#3fa0d8",0)+riv(NILD1,k,5,"#3fa0d8",0)+riv(NILD2,k,5,"#3fa0d8",0)+reg(R.misrQ,RED,k,.3,.55)+reg(R.misrY,"#f3ead8",k,.7,.55)+lbl("QUYI MISR",[28.3,30.9],k,30,"#ffd2c8",1)+lbl("YUQORI MISR",[29.6,27.4],k,30,PAPER,1.3)+city("Memfis",k,1.6,"l",30,"#ffe6b0")+city("Fiva",k,1.8,"r")+lbl("mil. avv. 3000 · Menes ikkisini birlashtirdi",[30.2,24.6],k,30,"#ffe6b0",2.4)},"Yagona Misr")}
 ];
 return F._player(host,S,fd,"nil")};
/* ---------- Piramida ---------- */
function pyr(cx,by,w,h,c1,c2,dl){return '<g '+d(dl||0)+'><path d="M'+(cx-w/2)+' '+by+'L'+cx+' '+(by-h)+'L'+(cx+w*.12)+' '+by+'z" fill="'+c1+'"/><path d="M'+cx+' '+(by-h)+'L'+(cx+w/2)+' '+by+'H'+(cx+w*.12)+'z" fill="'+c2+'"/></g>'}
function sphinx(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0V-56q0-50 60-54h120q30 0 36 26V0z" fill="#c9a060"/><path d="M8-40q-30 10-26 40" stroke="#b08a48" stroke-width="10" fill="none"/><path d="M200-26h110q10 0 10 14V0H200z" fill="#d9b070"/><path d="M196-60h104q8 0 8 10v8H196z" fill="#d9b070"/>'+
 '<path d="M170-90l14-110q46-30 92 0l14 110z" fill="#b08a48"/><path d="M176-150h108M174-130h112M172-110h116" stroke="#8a6a3a" stroke-width="5"/><path d="M200-200q30-10 60 0v70q-30 22-60 0z" fill="#d9b070"/><path d="M210-176h14M238-176h14" stroke="#3b2414" stroke-width="5"/><path d="M220-150h20" stroke="#8a6a3a" stroke-width="4"/><path d="M224-128h12v30h-12z" fill="#b08a48"/></g>'}
function mask(){var st="",i;
 for(i=0;i<9;i++)st+='<path d="M'+(560-i*14)+' '+(330+i*52)+'L'+(1040+i*14)+' '+(330+i*52)+'" stroke="'+(i%2?GOLD:LAPIS)+'" stroke-width="26"/>';
 var col="";for(i=0;i<6;i++)col+='<path d="M'+(500-i*6)+' '+(700+i*28)+'q300 '+(90+i*10)+' '+(600+i*12)+' 0" stroke="'+(["#3a7bd5",GOLD,"#c8553d",GOLD,"#3fb6a8",GOLD][i])+'" stroke-width="20" fill="none"/>';
 return '<g '+d(.2)+'><clipPath id="m6nm"><path d="M640 240q160-90 320 0l130 420q-290 80-580 0z"/></clipPath><path d="M640 240q160-90 320 0l130 420q-290 80-580 0z" fill="'+GOLD+'"/><g clip-path="url(#m6nm)">'+st+'</g></g>'+
  '<g '+d(.5)+'>'+col+'</g>'+
  '<g '+d(.8)+'><path d="M690 330q0-130 110-130t110 130v130q0 110-110 130-110-20-110-130z" fill="#f0c25a" stroke="#b8862e" stroke-width="5"/>'+
  '<path d="M712 380q34-20 66 0M822 380q34-20 66 0" stroke="#1a0f08" stroke-width="8" fill="none"/><path d="M716 400q30 14 60 0-30-8-60 0zM824 400q30 14 60 0-30-8-60 0z" fill="#fff"/><circle cx="746" cy="402" r="8" fill="#1a0f08"/><circle cx="854" cy="402" r="8" fill="#1a0f08"/><path d="M776 404l-30 18M884 404l24 18" stroke="'+LAPIS+'" stroke-width="6"/>'+
  '<path d="M800 410v60q-14 8 0 14 14-6 0-14" stroke="#b8862e" stroke-width="4" fill="none"/><path d="M770 520q30 12 60 0" stroke="#8a5a2a" stroke-width="6" fill="none"/>'+
  '<path d="M778 590h44l-6 110q-16 14-32 0z" fill="'+LAPIS+'" stroke="'+GOLD+'" stroke-width="4"/><path d="M780 620h40M782 650h36M784 680h32" stroke="'+GOLD+'" stroke-width="4"/>'+
  '<path d="M786 214q14-34 28 0l-6 34h-16z" fill="'+GOLD+'" stroke="'+LAPIS+'" stroke-width="5"/><circle cx="800" cy="208" r="8" fill="#c8553d"/></g>'+
  ""}
F.piramida=function(host,fd){
 var desert=SK("#f2a65a","#fde3a6")+sun(1300,250,90,"#fff2c8")+ground(640,"#e0b878","#c99a58");
 var blocks="";for(var r=0;r<6;r++)for(var c=0;c<12-r*2;c++)blocks+='<rect x="'+(420+r*40+c*80)+'" y="'+(700-r*50)+'" width="78" height="48" fill="#d9b070" stroke="#a8823e" stroke-width="2"/>';
 var S=[
  {svg:A(desert+pyr(420,700,560,380,"#e7c27e","#b8904c",.2)+pyr(900,700,520,350,"#e2bb76","#b08846",.5)+pyr(1250,710,300,200,"#dcb470","#a8823e",.8)+sphinx(220,760,1.1,1.2)+T(420,290,"Xufu",34,"#5a3320",1.5)+T(900,320,"Xafra",34,"#5a3320",1.7)+T(1250,480,"Menkaura",30,"#5a3320",1.9),"Giza piramidalari",desert)},
  {svg:A(desert+blocks+'<path d="M140 700L700 400h60L330 700z" fill="#c9a060" stroke="#a8823e" stroke-width="3"/>'+
   '<g class="drag"><g transform="translate(220 640)"><rect x="-50" y="-60" width="110" height="60" fill="#e7c27e" stroke="#8a6a3a" stroke-width="3"/><path d="M-60 0h130" stroke="#6b4a2a" stroke-width="8"/><path d="M60-30L230-90" stroke="#8a6a3a" stroke-width="4"/>'+[0,1,2].map(function(i){return '<g transform="translate('+(150+i*45)+' '+(-70-i*16)+') scale(.45)"><path d="M-14 0l-10 70M14 0l10 70" stroke="#c48a5a" stroke-width="14"/><path d="M-26-60h52l8 60h-68z" fill="#f3ead8"/><circle cy="-84" r="22" fill="#c48a5a"/><path d="M-22-90q22-30 44 0" fill="#2b1a10"/></g>'}).join("")+'</g></g>'+
   T(1200,430,"2,3 mln tosh",44,"#5a3320",.8)+T(1200,490,"har biri ~2,5 t",34,"#7a4a2a",1.2),"Piramida qanday qurilgan?",desert)},
  {svg:A(desert+'<path d="M300 760L800 200 1300 760z" fill="#e7c27e" stroke="#a8823e" stroke-width="5"/><path d="M800 200L1300 760H800z" fill="#c9a060" opacity=".45"/>'+
   '<path class="dr" style="--l:700" stroke-dasharray="700" d="M520 600L760 690 840 760" stroke="#5a3320" stroke-width="10" fill="none"/><path class="dr" style="--l:400;animation-delay:.8s" stroke-dasharray="400" d="M690 650L800 470" stroke="#5a3320" stroke-width="14" fill="none"/>'+
   '<g '+d(1.4)+'><rect x="780" y="420" width="120" height="56" fill="'+GOLD+'" stroke="#5a3320" stroke-width="4"/>'+T(980,440,"Fir’avn xonasi",32,"#3b2414",1.6,"start")+'</g><g '+d(2)+'><rect x="740" y="560" width="80" height="44" fill="#d9b070" stroke="#5a3320" stroke-width="4"/>'+T(860,580,"Malika xonasi",28,"#3b2414",2.1,"start")+'</g><g '+d(2.5)+'><rect x="790" y="790" width="110" height="40" fill="#8a6a3a" stroke="#3b2414" stroke-width="4"/>'+T(800,870,"Yer osti xonasi",28,"#3b2414",2.6)+'</g>'+T(440,560,"kirish",28,"#3b2414",.6),"Piramida ichida",desert)},
  {svg:A(mask(),"Tutanxamonning oltin niqobi",SK("#120c08","#2a1a10"))},
  {svg:A(SK("#1a1210","#3a2414")+'<g '+d(.2)+'><path d="M800 220v420M560 300h480" stroke="'+GOLD+'" stroke-width="12"/><path d="M780 640h40l40 60H740z" fill="'+GOLD+'"/><circle cx="800" cy="210" r="18" fill="'+GOLD+'"/>'+
   '<path d="M560 300l-70 160M560 300l70 160M1040 300l-70 160M1040 300l70 160" stroke="'+GOLD+'" stroke-width="4"/><path d="M470 460h180q-10 50-90 50t-90-50zM950 460h180q-10 50-90 50t-90-50z" fill="'+GOLD+'"/></g>'+
   '<g '+d(.8)+'><path d="M560 450q-40-40-30-70 30-20 30 10 0-30 30-10 10 30-30 70z" fill="'+RED+'"/></g><g '+d(1.2)+'><path d="M1040 450q-6-90 30-130-14 60-30 130z" fill="#f3ead8"/><path d="M1040 450q20-70 30-130" stroke="#bbb" stroke-width="3" fill="none"/></g>'+
   T(560,580,"yurak",34,"#ffd2c8",1.4)+T(1040,580,"pat",34,PAPER,1.6)+T(800,790,"Pallalar teng — ezgu inson",40,GOLD,2.2),"Osiris sudi",SK("#1a1210","#3a2414"))}
 ];
 return F._player(host,S,fd,"piramida")};
/* ---------- Mesopotamiya ---------- */
function zig(cx,by,s,dl){var t="",w=[520,380,240],h=[120,100,90],y=by;
 for(var i=0;i<3;i++){t+='<rect x="'+(cx-w[i]/2*s)+'" y="'+(y-h[i]*s)+'" width="'+(w[i]*s)+'" height="'+(h[i]*s)+'" fill="'+(i%2?"#c9965a":"#b9854a")+'" stroke="#7a4a2a" stroke-width="4"/>';
  for(var j=1;j<4;j++)t+='<path d="M'+(cx-w[i]/2*s)+' '+(y-h[i]*s*j/4)+'h'+(w[i]*s)+'" stroke="#8a5a33" stroke-width="2" opacity=".5"/>';y-=h[i]*s}
 t+='<rect x="'+(cx-60*s)+'" y="'+(y-70*s)+'" width="'+(120*s)+'" height="'+(70*s)+'" fill="'+LAPIS+'" stroke="'+GOLD+'" stroke-width="4"/><path d="M'+(cx-30*s)+' '+by+'L'+(cx-30*s)+' '+(by-310*s)+'H'+(cx+30*s)+'L'+(cx+30*s)+' '+by+'z" fill="#d9a868" stroke="#7a4a2a" stroke-width="3"/>';
 return '<g '+d(dl||0)+'>'+t+'</g>'}
function wedge(x,y,r,v){return v?'<path d="M'+(x-7*r)+' '+y+'h'+(14*r)+'l'+(-7*r)+' '+(14*r)+'z" fill="#5a3a20"/><path d="M'+x+' '+(y+12*r)+'v'+(24*r)+'" stroke="#5a3a20" stroke-width="'+(3*r)+'"/>':'<path d="M'+x+' '+(y-7*r)+'l'+(14*r)+' '+(7*r)+'l'+(-14*r)+' '+(7*r)+'z" fill="#5a3a20"/><path d="M'+(x+12*r)+' '+y+'h'+(24*r)+'" stroke="#5a3a20" stroke-width="'+(3*r)+'"/>'}
F.mesopotamiya=function(host,fd){var BX=[36,28,52,40];
 var tab='<g '+d(.2)+'><rect x="470" y="180" width="660" height="560" rx="60" fill="#c9965a" stroke="#7a4a2a" stroke-width="6"/></g>',wd="";
 for(var r=0;r<6;r++)for(var c=0;c<9;c++){var x=530+c*64,y=250+r*80,sh=(r*7+c*3)%4;wd+='<g '+d(.6+r*.35+c*.05)+'>'+wedge(x,y,1.2)+(sh>1?wedge(x+20,y+18,1,1):'')+(sh===3?'<path d="M'+(x+4)+' '+(y+44)+'l10 -10 10 10z" fill="#5a3a20"/>':'')+'</g>'}
 var cart='<g transform="translate(980 690)"><path d="M-160-120h240v80h-240z" fill="#8a5a33" stroke="#3b2414" stroke-width="5"/><path d="M80-80h180" stroke="#5a3320" stroke-width="10"/>'+[-110,40].map(function(x){return '<g transform="translate('+x+' 0)"><g class="spin"><circle r="60" fill="#a8743e" stroke="#3b2414" stroke-width="8"/><path d="M-60 0h120M0-60v120" stroke="#6b4024" stroke-width="10"/></g><circle r="12" fill="#3b2414"/></g>'}).join("")+
  '<g transform="translate(330 -40)"><g class="bob"><path d="M-70 0q0-40 40-44h70q20-20 40-4l6 16-16 4v28l-4 50h-10l-6-46h-80l-4 46h-10l-4-50z" fill="#9a8060"/><path d="M60-36l10-30 8 30" fill="#9a8060"/></g></g>'+person(-60,-230,.7,TER,"#2b1a10",.3)+'</g>';
 var S=[
  {svg:map(BX,function(k){return reg(R.mes,GOLD,k,.2,.35)+riv(TIG,k,7,"#3fa0d8",.5)+riv(EUP,k,7,"#3fa0d8",.7)+lbl("Dajla",[45.2,35.4],k,32,"#bfe9f2",1.1)+lbl("Frot",[39.4,35.9],k,32,"#bfe9f2",1.3)+lbl("MESOPOTAMIYA",[43.4,33.9],k,40,INK,1.6)+lbl("«Ikki daryo oralig‘i»",[43.4,33.2],k,28,INK,1.9)+city("Ur",k,2,"b")+city("Uruk",k,2.2,"l")+city("Bobil",k,2.4,"l")+lbl("Fors ko‘rfazi",[50.4,28.8],k,30,PAPER,2.6)},"Ikki daryo oralig‘i")},
  {svg:A(SK("#f0a050","#fde3a6")+sun(260,220,70)+ground(700,"#d9b070","#c09050")+zig(860,760,1.25,.2)+person(380,620,.7,"#f3ead8","#2b1a10",1)+'<g '+d(1.2)+'><rect x="250" y="700" width="50" height="30" fill="#b9854a" stroke="#7a4a2a" stroke-width="3"/><rect x="305" y="700" width="50" height="30" fill="#b9854a" stroke="#7a4a2a" stroke-width="3"/><rect x="278" y="670" width="50" height="30" fill="#b9854a" stroke="#7a4a2a" stroke-width="3"/></g>'+T(1330,520,"loy g‘ishtdan",36,"#5a3320",1.6),"Zikkurat — ibodatxona-minora")},
  {svg:A(tab+wd+'<g '+d(.4)+' transform="translate(1250 420) rotate(35)"><rect x="-10" y="-160" width="20" height="200" fill="#c9a060" stroke="#6b4a2a" stroke-width="3"/><path d="M-10 40l10 30 10-30z" fill="#6b4a2a"/></g>',"Mixxat — dunyodagi ilk yozuvlardan",SK("#1a1210","#3a2414"))},
  {svg:A(SK("#6aa9d8","#f6d9a0")+ground(690,"#c9a45a","#a8823e")+'<g class="walk" style="animation-duration:16s">'+cart+'</g>'+T(800,220,"G‘ildirak ixtiro qilindi",46,"#3b2414",.6),"Shumer ixtirolari",SK("#6aa9d8","#f6d9a0"))}
 ];
 return F._player(host,S,fd,"mesopotamiya")};
/* ---------- Bobil ---------- */
function gate(cx,by,dl){var t='<rect x="'+(cx-360)+'" y="'+(by-430)+'" width="720" height="430" fill="#1f4a9a"/>';
 for(var y=0;y<9;y++)for(var x=0;x<15;x++)t+='<rect x="'+(cx-360+x*48)+'" y="'+(by-430+y*48)+'" width="46" height="46" fill="#2a5cb8" opacity="'+(.6+((x*y)%3)*.15)+'"/>';
 t+='<rect x="'+(cx-420)+'" y="'+(by-520)+'" width="120" height="520" fill="#1f4a9a"/><rect x="'+(cx+300)+'" y="'+(by-520)+'" width="120" height="520" fill="#1f4a9a"/>';
 for(var i=0;i<11;i++)t+='<rect x="'+(cx-420+i*76)+'" y="'+(by-560)+'" width="44" height="40" fill="#1f4a9a"/>';
 t+='<path d="M'+(cx-120)+' '+by+'V'+(by-220)+'q120-120 240 0V'+by+'z" fill="#120c08" stroke="'+GOLD+'" stroke-width="8"/>';
 function an(x,y,f){return '<g transform="translate('+x+' '+y+') scale('+(f?-1:1)+' 1)" fill="'+GOLD+'"><path d="M-50 0q0-30 30-34h60q20-20 34-6l10 14-12 6v20l-4 30h-8l-6-28h-70l-4 28h-8z"/><path d="M-50-20q-20-10-26 6"/></g>'}
 t+=an(cx-270,by-300,0)+an(cx+270,by-300,1)+an(cx-270,by-140,0)+an(cx+270,by-140,1)+an(cx,by-360,0);
 return '<g '+d(dl||0)+'>'+t+'</g>'}
F.bobil=function(host,fd){var BX=[36,28,52,40];
 var st='<g '+d(.2)+'><path d="M620 860V300q0-140 180-150 180 10 180 150v560z" fill="#2b2b33" stroke="#555" stroke-width="5"/></g><g '+d(.6)+'><path d="M650 300q20-120 150-130 130 10 150 130z" fill="#3a3a44"/><path d="M700 300v-100h40l10 100zM850 300l-10-120q30-10 60 10v110z" fill="#55556a"/><circle cx="720" cy="190" r="22" fill="#55556a"/><circle cx="870" cy="160" r="22" fill="#55556a"/></g>';
 for(var r=0;r<11;r++)st+='<g '+d(1+r*.12)+'>'+[0,1,2,3,4,5,6].map(function(c){return wedge(650+c*46,350+r*44,.9)}).join("")+'</g>';
 var S=[
  {svg:map(BX,function(k){return reg(R.xam,TER,k,.2,.45)+riv(TIG,k,6,"#3fa0d8",0)+riv(EUP,k,6,"#3fa0d8",0)+city("Bobil",k,.8,"l",34,"#ffe6b0")+lbl("BOBIL PODSHOLIGI",[41.6,34.3],k,38,PAPER,1.2)+city("Ur",k,1.5,"b")+city("Ashshur",k,1.7,"r")+lbl("Xammurapi · mil. avv. XVIII asr",[44,29.4],k,32,"#ffe6b0",2.1)},"Xammurapi Mesopotamiyani birlashtirdi")},
  {svg:A(st+T(1250,420,"«Kuchli kuchsizni",34,GOLD,2.2)+T(1250,470,"xafa qilmasin»",34,GOLD,2.4),"Xammurapi qonunlari",SK("#1a1210","#3a2a22"))},
  {svg:A(SK("#f0b060","#fde9b8")+ground(800,"#d9b070")+gate(800,800,.2)+T(800,880,"Navuxodonosor II davri",34,"#3b2414",1.4),"Ishtar darvozasi",SK("#f0b060","#fde9b8"))},
  {svg:map([36,26,58,40],function(k){return reg(R.xam,TER,k,0,.35)+reg(R.pars,PURP,k,.2,.6)+arrow([53,30.5],[44.9,32.7],k,"#b79ad0",.6,.18,1.3)+city("Bobil",k,.2,"b")+lbl("FORSLAR",[53.5,31.8],k,34,"#e6d8f0",.9)+lbl("mil. avv. 539",[49.5,34.4],k,36,"#ffe6b0",1.6)},"Bobil Fors davlatiga qo‘shildi")}
 ];
 return F._player(host,S,fd,"bobil")};
/* ---------- umumiy figuralar ---------- */
function hop(x,y,s,flip,col,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob">'+
 '<path d="M-12 0l-4-62M12 0l4-62" stroke="#c48a5a" stroke-width="13" stroke-linecap="round"/><path d="M-14-6v-34M14-6v-34" stroke="#b8862e" stroke-width="15" stroke-linecap="round"/>'+
 '<path d="M-28-60l6-64h44l6 64z" fill="'+(col||RED)+'"/><path d="M-24-124h48v-40h-48z" fill="#c9952e"/><path d="M40 30L72-250" stroke="#6b4a2a" stroke-width="7"/><path d="M72-250l-10 6 14-34 6 34z" fill="#9a9a9a"/>'+
 '<circle cy="-184" r="20" fill="#c48a5a"/><path d="M-24-180q0-40 24-40t24 40v18h-10v-14h-28v14h-10z" fill="#c9952e"/><path d="M-34-214q34-46 68 0-34-16-68 0z" fill="'+(col||RED)+'"/>'+
 '<circle cx="22" cy="-104" r="50" fill="#d9a63a" stroke="#7a5a1a" stroke-width="6"/><circle cx="22" cy="-104" r="30" fill="none" stroke="#7a5a1a" stroke-width="4"/><path d="M8-90l14-30 14 30" stroke="#7a5a1a" stroke-width="7" fill="none"/></g></g></g>'}
function prs(x,y,s,flip,col,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob">'+
 '<path d="M-14 0l-2-50M14 0l2-50" stroke="#c48a5a" stroke-width="12" stroke-linecap="round"/><path d="M-30-40q-4-80 30-92 34 12 30 92z" fill="'+(col||PURP)+'"/><path d="M-30-60h60" stroke="'+GOLD+'" stroke-width="6"/>'+
 '<path d="M44 20L60-240" stroke="#6b4a2a" stroke-width="6"/><path d="M60-240l-8 6 10-28 6 28z" fill="#9a9a9a"/><circle cy="-152" r="20" fill="#c48a5a"/><path d="M-6-140q6 20 14 0" fill="#2b1a10"/><path d="M-20-160l4-42h32l4 42z" fill="#e8dcc0"/>'+
 '<path d="M-6-110h60l-6 86h-48z" fill="#c9a060" stroke="#7a5a2a" stroke-width="4"/><path d="M-4-90h56M-2-70h52M0-50h48" stroke="#7a5a2a" stroke-width="3"/></g></g></g>'}
function leg(x,y,s,flip,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob">'+
 '<path d="M-12 0l-4-62M12 0l4-62" stroke="#c48a5a" stroke-width="13" stroke-linecap="round"/><path d="M-28-60l6-60h44l6 60z" fill="#b03a2a"/><path d="M-24-120h48v-44h-48z" fill="#8f9aa6"/><path d="M-24-146h48M-24-132h48" stroke="#5a6470" stroke-width="4"/>'+
 '<circle cy="-184" r="20" fill="#c48a5a"/><path d="M-24-180q0-40 24-40t24 40v12h-48z" fill="#8f9aa6"/><path d="M-4-220v-20h8v20z" fill="#b03a2a"/><path d="M-30-236h60q-30-14-60 0z" fill="#b03a2a"/>'+
 '<path d="M50 20L80-210" stroke="#6b4a2a" stroke-width="6"/><path d="M80-210l-6 4 8-30 4 30z" fill="#9a9a9a"/><path d="M-4-170h60q8 70 0 140h-60q8-70 0-140z" fill="#b03a2a" stroke="'+GOLD+'" stroke-width="5"/><circle cx="26" cy="-100" r="12" fill="'+GOLD+'"/></g></g></g>'}
function ship(x,y,s,col,flip,dl,sailCol){var oars="";for(var i=0;i<9;i++)oars+='<path class="row" style="animation-delay:'+(i%2*.2)+'s" d="M'+(-180+i*45)+' 20l-24 70" stroke="#6b4a2a" stroke-width="6"/>';
 return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob">'+oars+'<path d="M-260-30H230q30 0 40 20l50 6-50 14q-20 30-80 30H-190q-50 0-70-70z" fill="'+(col||"#6b3d26")+'" stroke="#2b1a10" stroke-width="5"/><path d="M-240-10H240" stroke="'+GOLD+'" stroke-width="5"/><circle cx="220" cy="0" r="9" fill="#fff"/><circle cx="222" cy="0" r="4" fill="#111"/><path d="M-260-30q-30-50 10-80" stroke="'+(col||"#6b3d26")+'" stroke-width="14" fill="none"/>'+
 '<path d="M0-30v-230" stroke="#4a2e1a" stroke-width="10"/><path d="M-110-240h220v150h-220z" fill="'+(sailCol||"#f3ead8")+'" stroke="#8a6a4a" stroke-width="4"/><path d="M-110-200h220M-110-160h220M-110-120h220" stroke="'+RED+'" stroke-width="6" opacity=".7"/></g></g></g>'}
function sea(y){return '<path d="M0 '+y+'q200-20 400 0t400 0 400 0 400 0V900H0z" fill="#1f5a7a"/><g class="bob"><path d="M0 '+(y+40)+'q100-14 200 0t200 0 200 0 200 0 200 0 200 0 200 0 200 0" stroke="#7fc0d8" stroke-width="4" fill="none" opacity=".6"/></g><path d="M0 '+(y+120)+'q200-20 400 0t400 0 400 0 400 0V900H0z" fill="#174a66"/>'}
function colm(x,by,h,w,col){w=w||40;return '<rect x="'+(x-w/2)+'" y="'+(by-h)+'" width="'+w+'" height="'+h+'" fill="'+(col||"#efe6d2")+'"/><path d="M'+(x-w*.25)+' '+(by-h)+'v'+h+'M'+(x+w*.25)+' '+(by-h)+'v'+h+'" stroke="#c9b48a" stroke-width="3"/><rect x="'+(x-w*.7)+'" y="'+(by-h-14)+'" width="'+(w*1.4)+'" height="16" fill="'+(col||"#efe6d2")+'" stroke="#c9b48a" stroke-width="2"/>'}
function temple(cx,by,w,n,dl){var t="",h=w*.42,st=w/(n-1)*.9;for(var i=0;i<n;i++)t+=colm(cx-w*.45+i*st,by-30,h,w/n*.55);
 return '<g '+d(dl||0)+'><rect x="'+(cx-w/2)+'" y="'+(by-30)+'" width="'+w+'" height="30" fill="#e3d6b8" stroke="#b8a070" stroke-width="3"/>'+t+'<rect x="'+(cx-w/2)+'" y="'+(by-30-h-46)+'" width="'+w+'" height="34" fill="#efe6d2" stroke="#b8a070" stroke-width="3"/><path d="M'+(cx-w/2-10)+' '+(by-30-h-46)+'L'+cx+' '+(by-30-h-46-w*.16)+'L'+(cx+w/2+10)+' '+(by-30-h-46)+'z" fill="#efe6d2" stroke="#b8a070" stroke-width="4"/></g>'}
function horse(x,y,s,col,flip,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')"><g class="bob"><path d="M-90-120q0-40 50-44h90q24-40 60-56l16-10 8 14-6 10q22 20 10 40l-24-6q-14 30-16 60l-6 26 8 80h-14l-14-70-8 70h-14v-80q-40 10-90 0l-14 80h-14l2-84q-30-10-34 0l-10 84h-14l6-90q-8-24 0-24z" fill="'+col+'"/><path d="M-90-110q-40 20-46 80" stroke="'+col+'" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M60-170q20-40 60-56" stroke="#2b1a10" stroke-width="12" fill="none"/><circle cx="126" cy="-214" r="4" fill="#111"/></g></g></g>'}
/* ---------- Ahamoniylar ---------- */
var SHOHYOL=[[28.04,38.49],[30.5,38.9],[33,39.2],[35.5,38.7],[38.5,38.3],[41,37.3],[43.15,36.36],[44.4,35.5],[46,34],[48.25,32.19]];
F.ahamoniy=function(host,fd){var BX=[18,20,78,46];
 var per='<path d="M0 560l300-160 260 120 300-200 340 180 400-120v280H0z" fill="#b89070"/>'+'<rect x="140" y="640" width="1320" height="110" fill="#c9a77a" stroke="#8a6a4a" stroke-width="4"/><rect x="140" y="650" width="1320" height="90" fill="#b8956a"/>',i;
 for(i=0;i<16;i++)per+='<g '+d(1.4+i*.08)+' transform="translate('+(190+i*80)+' 735) scale(.32)"><path d="M-14 0v-50M14 0v-50" stroke="#7a5a3a" stroke-width="12"/><path d="M-30-40q-4-80 30-92 34 12 30 92z" fill="#8a6a4a"/><circle cy="-152" r="20" fill="#8a6a4a"/><path d="M-20-160l4-36h32l4 36z" fill="#7a5a3a"/>'+(i%3===0?'<path d="M30-90h40v40h-40z" fill="#7a5a3a"/>':'<path d="M30-80q30-30 50 0" stroke="#7a5a3a" stroke-width="8" fill="none"/>')+'</g>';
 per+='<path d="M700 750l60-110h80l60 110z" fill="#d9b98a" stroke="#8a6a4a" stroke-width="3"/>'+[0,1,2,3,4].map(function(j){return '<path d="M'+(712+j*10)+' '+(728-j*22)+'h'+(176-j*20)+'" stroke="#8a6a4a" stroke-width="3"/>'}).join("");
 for(i=0;i<12;i++){var x=220+i*105;per+='<g '+d(.2+i*.08)+'>'+colm(x,640,330,34,"#e0cba6")+'<path d="M'+(x-44)+' '+(296)+'q22-40 44-6 22-34 44 6z" fill="#b8956a" stroke="#7a5a3a" stroke-width="3"/><circle cx="'+(x-36)+'" cy="290" r="6" fill="#7a5a3a"/><circle cx="'+(x+36)+'" cy="290" r="6" fill="#7a5a3a"/></g>'}
 per+='<g '+d(1.2)+'><rect x="150" y="250" width="1300" height="40" fill="#a8835a" stroke="#6b4a2a" stroke-width="4"/><path d="M150 250h1300v-20H150z" fill="#8a6a4a"/></g>';
 var coin='<g '+d(.2)+'><circle cx="800" cy="470" r="250" fill="#e0b040" stroke="#a87a1a" stroke-width="14"/><circle cx="800" cy="470" r="215" fill="none" stroke="#a87a1a" stroke-width="5" stroke-dasharray="6 12"/></g><g '+d(.7)+' transform="translate(800 560)"><path d="M-30 0l-40 60M20 0l50 60" stroke="#8a5a1a" stroke-width="18" stroke-linecap="round"/><path d="M-40 0q0-90 40-110 40 20 40 110z" fill="#a87a1a"/><circle cy="-138" r="26" fill="#a87a1a"/><path d="M-20-164l6-30h28l6 30z" fill="#8a5a1a"/><path d="M30-90q90-60 0-150" stroke="#8a5a1a" stroke-width="10" fill="none"/><path d="M30-90L30-240" stroke="#8a5a1a" stroke-width="3"/><path d="M-50 20L-110-160" stroke="#8a5a1a" stroke-width="10"/></g>';
 var S=[
  {svg:map([42,24,62,38],function(k){return reg(R.pars,PURP,k,.2,.6)+city("Pasargad",k,.6,"t",28)+city("Persepol",k,.8,"r",28)+lbl("FORSLAR",[54.5,32.6],k,40,"#efe2ff",1)+city("Bobil",k,1.2,"l")+lbl("mil. avv. 558 · Kir II",[47.5,26.2],k,34,"#ffe6b0",1.6)},"Kir II forslarni birlashtirdi")},
  {svg:map(BX,function(k){return reg(R.pars,PURP,k,0,.6)+arrow([51,30.8],[28.6,38.3],k,"#b79ad0",.3,.12,1.2)+lbl("Lidiya",[29,40.6],k,30,PAPER,.9)+arrow([52,31],[44.9,32.8],k,"#b79ad0",1,-.1,1.2)+lbl("539 · Bobil",[45.5,35],k,30,"#ffe6b0",1.4)+arrow([49,30],[31.6,29.6],k,"#e0a35a",1.7,.2,1.2)+lbl("525 · Misr (Kambiz II)",[32,26.4],k,30,"#ffe6b0",2.2)+city("Sardi",k,.8,"b")+city("Memfis",k,2,"l")},"Bosqinchilik yurishlari")},
  {svg:map(BX,function(k){return reg(R.aham,PURP,k,.2,.45)+lbl("DORO I DAVLATI",[57,33.2],k,46,"#efe2ff",.8)+route(SHOHYOL,k,GOLD,1.2,7,true)+lbl("«Shoh yo‘li»",[37.5,40.4],k,34,"#ffe6b0",2.6)+city("Sardi",k,1.3,"b")+city("Suza",k,1.5,"b")+city("Persepol",k,1.7,"b")+city("Ekbatana",k,1.8,"r")+city("Maroqanda",k,1.9,"t")+city("Baqtra",k,2,"b")+city("Memfis",k,2.1,"l")},"Mil. avv. 522-yildan · Doro I")},
  {svg:A(SK("#f0a050","#fde3a6")+sun(1380,180,60)+ground(720,"#d9b070","#c09050")+per,"Persepol saroyi")},
  {svg:A(coin+T(800,820,"«Darik» — yagona oltin tanga",40,GOLD,1.4),"Doro I islohotlari",SK("#1a1210","#3a2414"))}
 ];
 return F._player(host,S,fd,"ahamoniy")};
/* ---------- Xitoy ---------- */
var WALL=[[98.2,39.8],[100.5,39.5],[103.5,38.5],[105.5,38.5],[106.5,39.5],[108.5,40.8],[111,41],[113.5,41.2],[116,40.6],[118.5,40.2],[119.8,39.9]];
F.xitoy=function(host,fd){var BX=[90,18,128,48];
 var hills='<path d="M0 640L200 420 380 560 560 360 760 520 960 330 1180 500 1380 380 1600 520V900H0z" fill="#4a6a3a"/><path d="M0 760L260 600 520 700 820 560 1100 680 1400 580 1600 660V900H0z" fill="#3a5a2e"/>';
 var crest=[[0,640],[200,420],[380,560],[560,360],[760,520],[960,330],[1180,500],[1380,380],[1600,520]],wl="",tw="";
 wl='<path class="dr" style="--l:3200;animation-duration:3.5s" stroke-dasharray="3200" d="M'+crest.map(function(p){return p[0]+' '+(p[1]-20)}).join("L")+'" stroke="#b8a07a" stroke-width="44" fill="none" stroke-linejoin="round"/><path d="M'+crest.map(function(p){return p[0]+' '+(p[1]-46)}).join("L")+'" stroke="#8a7550" stroke-width="10" stroke-dasharray="14 12" fill="none" class="ap" style="animation-delay:3s"/>';
 [1,3,5,7].forEach(function(j,q){var p=crest[j];tw+='<g '+d(1+q*.5)+'><rect x="'+(p[0]-40)+'" y="'+(p[1]-130)+'" width="80" height="110" fill="#c9b08a" stroke="#6b5a3a" stroke-width="4"/><path d="M'+(p[0]-50)+' '+(p[1]-130)+'h100l-20-30h-60z" fill="#7a3a2a"/></g>'});
 tw+='<g class="pl"><path d="M960 160q-20-40 10-70 30 30 0 70" fill="#ccc" opacity=".6"/></g>';
 var army="";for(var r=0;r<4;r++)for(var c=0;c<9;c++){var sc=.5+r*.14,x=180+c*160+(r%2)*40,y=420+r*110;army+='<g '+d(.2+r*.3+c*.04)+' transform="translate('+x+' '+y+') scale('+sc+')"><path d="M-12 0v-60M12 0v-60" stroke="#a07a58" stroke-width="16"/><path d="M-34-60l6-80h56l6 80z" fill="#c09a70"/><path d="M-30-100h60M-31-80h62" stroke="#8a6a48" stroke-width="4"/><path d="M-34-120h68" stroke="#7a5a3a" stroke-width="6"/><circle cy="-164" r="24" fill="#c8a27a"/><path d="M-10-190h20v-14h-20z" fill="#7a5a3a"/><path d="M-40-130l-20 70" stroke="#a8805a" stroke-width="14"/></g>'}
 var inv=[["Qog‘oz","#f3ead8"],["Kompas",GOLD],["Seysmograf","#4a8a5a"],["Ipak","#d64550"]];
 var cards=inv.map(function(g,i){var x=110+i*360;return '<g '+d(.3+i*.4)+'><rect x="'+x+'" y="230" width="300" height="420" rx="24" fill="'+INK+'" fill-opacity=".85" stroke="'+GOLD+'" stroke-width="4"/><circle cx="'+(x+150)+'" cy="390" r="100" fill="'+g[1]+'" opacity=".9"/>'+
  (i===1?'<path d="M'+(x+100)+' 400q50-40 110-10" stroke="#3b2414" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="'+(x+110)+'" cy="400" rx="30" ry="22" fill="#3b2414"/>':'')+
  (i===2?'<path d="M'+(x+110)+' 470v-120q40-40 80 0v120z" fill="#2e6a3e"/><circle cx="'+(x+150)+'" cy="360" r="12" fill="'+GOLD+'"/>':'')+
  (i===0?'<rect x="'+(x+105)+'" y="330" width="90" height="120" fill="#fff" stroke="#c9b48a" stroke-width="3"/>':'')+
  (i===3?'<path d="M'+(x+80)+' 360q70-40 140 0t-140 60" stroke="#fff" stroke-width="8" fill="none" opacity=".7"/>':'')+
  T(x+150,590,g[0],42,PAPER,.5+i*.4)+'</g>'}).join("");
 var S=[
  {svg:map(BX,function(k){return reg(R.qin,RED,k,.2,.45)+riv(HH,k,6,"#e0c070",.4)+riv(YZ,k,6,"#3fa0d8",.6)+lbl("Xuanxe",[104.5,40.3],k,30,"#ffe6b0",1)+lbl("Yanszi",[110,29.4],k,30,"#bfe9f2",1.2)+lbl("SIN IMPERIYASI",[112.5,26.6],k,42,PAPER,1.4)+city("Sianyan",k,1.7,"b",30,"#ffe6b0")},"Sin Shixuandi — yagona Xitoy")},
  {svg:map([86,22,130,54],function(k){return reg(R.qin,RED,k,0,.35)+route(WALL,k,GOLD,.4,10,true)+lbl("Buyuk Xitoy devori",[100,43.2],k,36,"#ffe6b0",2.4)+arrow([104,49],[104.5,41.6],k,"#c9a0dc",1.2,.1,1.3)+arrow([114,49.5],[113,42.2],k,"#c9a0dc",1.5,-.1,1.3)+lbl("HUNLAR",[109,48.4],k,40,"#efe2ff",1.8)},"Hunlarga qarshi devor")},
  {svg:A(SK("#7ab0d8","#f0e0b0")+hills+wl+tw,"Devor tog‘lar oshib o‘tadi")},
  {svg:A(SK("#1a120c","#3a2818")+'<rect y="380" width="1600" height="520" fill="#5a4028"/><path d="M0 380h1600" stroke="#2a1a10" stroke-width="10"/>'+[0,1,2,3].map(function(r){return '<path d="M0 '+(440+r*110)+'h1600" stroke="#4a3220" stroke-width="18"/>'}).join("")+army,"Imperator maqbarasi · sopol askarlar")},
  {svg:A(cards,"Xitoy kashfiyotlari",SK("#1a1210","#3a2414"))}
 ];
 return F._player(host,S,fd,"xitoy")};
/* ---------- Yunon koloniyalari ---------- */
var COL=["Sirakuza","Neapol","Massaliya","Kirena","Navkratis","Vizantiy","Olviya","Xersones","Pantikapey"];
F.koloniya=function(host,fd){
 var amph=function(x,y,s,col){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-30-150h60l-10 20q50 20 40 100-10 60-60 90-50-30-60-90-10-80 40-100z" fill="'+col+'" stroke="#5a3320" stroke-width="5"/><path d="M-26-130q-40 0-30 40M26-130q40 0 30 40" stroke="#5a3320" stroke-width="8" fill="none"/><path d="M-50-50h100" stroke="#1a0f08" stroke-width="10"/></g>'};
 var S=[
  {svg:A(SK("#7ab0d8","#f6e0b0")+sun(1300,200,70)+'<path d="M0 480l140-60 180 40 160-80 140 100z" fill="#b89a6a"/>'+temple(240,470,220,5,.3)+sea(520)+'<g class="sail">'+ship(0,600,.9,"#6b3d26",0,0)+'</g>',"Yangi yerlar izlab")},
  {svg:map([-4,28,44,50],function(k){var A0=[23.2,37.8];return lbl("ELLADA",[21.4,41.4],k,36,INK,.3)+city("Afina",k,.4,"b")+city("Milet",k,.5,"b")+COL.map(function(c,i){return arrow(i>4?[26.5,40.3]:A0,M.CITY[c],k,TER,.6+i*.32,i%2?.12:-.12,1)+city(c,k,.9+i*.32,i===2||i===1?"t":"b",24)}).join("")+lbl("O‘rta Yer dengizi",[17,34.8],k,34,PAPER,3.6)+lbl("Qora dengiz",[31.2,42.9],k,32,PAPER,3.8)},"Mil. avv. VIII–VI asrlar")},
  {svg:A(SK("#7ab0d8","#f6e0b0")+ground(700,"#d9c090","#c0a070")+temple(1100,720,520,7,.2)+'<g '+d(1)+'><rect x="120" y="560" width="380" height="140" fill="#c9a060" stroke="#7a5a2a" stroke-width="4"/><path d="M100 560l210-70 210 70z" fill="#a8743e"/></g>'+person(330,560,.85,TQ,"#2b1a10",1.3)+person(560,570,.8,TER,"#2b1a10",1.5)+person(700,560,.85,GOLD,"#2b1a10",1.7)+'<g '+d(2.2)+'><circle cx="700" cy="250" r="60" fill="#d9d9d9" stroke="#8a8a8a" stroke-width="6"/><path d="M684 230q16-20 32 0v40h-32z" fill="#8a8a8a"/></g>'+T(700,350,"o‘z tangasi",30,"#3b2414",2.4),"Yangi polis — o‘z qonunlari bilan")},
  {svg:A(SK("#1a1210","#3a2414")+'<g '+d(.2)+'>'+amph(260,640,1.1,"#c86a3a")+amph(450,650,1,"#b85a2a")+'</g>'+T(360,760,"zaytun moyi, vino",34,"#ffd2b0",.7)+'<g '+d(1)+'><path d="M720 470h160M880 470l-30-20M880 470l-30 20M880 540H720M720 540l30-20M720 540l30 20" stroke="'+GOLD+'" stroke-width="10" fill="none" stroke-linecap="round"/></g><g '+d(1.4)+'><path d="M1060 660q0-140 80-160h60q80 20 80 160z" fill="#d9b878" stroke="#7a5a2a" stroke-width="5"/><path d="M1130 500q40-30 80 0" stroke="#7a5a2a" stroke-width="8" fill="none"/><path d="M1300 630q50-40 100 0-50 40-100 0z" fill="#8fb0c0" stroke="#3a5a6a" stroke-width="4"/></g>'+T(1220,760,"g‘alla, baliq, teri",34,PAPER,1.8),"Savdo: Ellada ↔ koloniyalar")}
 ];
 return F._player(host,S,fd,"koloniya")};
/* ---------- Yunon-fors urushlari ---------- */
var MAK=[[20.9,40.2],[21.3,41.6],[23.5,41.7],[24.6,41],[23.6,40.2],[22.6,39.9]],MAK2=[[19.6,39.6],[20.3,41.8],[23.5,41.9],[26.2,41.3],[26,40.5],[24,40],[24.2,38.3],[23,36.4],[21.6,36.6],[21,38.2],[20.2,39]];
F.yunonfors=function(host,fd){
 var S=[
  {svg:map([16,32,46,44],function(k){return reg(R.aham,PURP,k,.2,.4)+lbl("FORS DAVLATI",[38,39.2],k,40,"#efe2ff",.6)+lbl("ELLADA",[21.6,39.6],k,36,INK,.8)+arrow([28,38.4],[24.2,38.3],k,"#b79ad0",1.2,.3,1.3)+city("Marafon",k,1.8,"t",30,"#ffe6b0")+city("Sardi",k,1,"b")+lbl("mil. avv. 490",[25.5,35.6],k,34,"#ffe6b0",2.2)},"Doro I Ellada sari")},
  {svg:A(SK("#8ab8d8","#f0d8a0")+ground(720,"#a89a5a","#8a7a40")+[0,1,2,3].map(function(i){return hop(260+i*110,800,.9,0,RED,.2+i*.1)}).join("")+[0,1,2,3].map(function(i){return prs(1340-i*120,800,.85,1,PURP,.3+i*.1)}).join("")+T(800,460,"Marafon g‘alabasi!",48,"#3b2414",1.6),"Mil. avv. 490 · Marafon jangi")},
  {svg:map([20.4,36.2,26.6,40.4],function(k){return city("Fermopil",k,.3,"r",28,"#ffe6b0")+lbl("480 · Leonid va 300 spartalik",[22.4,39.4],k,28,"#ffe6b0",.7)+arrow([22.9,40.6],[22.6,38.95],k,"#b79ad0",.4,.05,1)+city("Afina",k,1,"r")+city("Sparta",k,1.1,"r")+city("Salamin",k,1.3,"l",28,"#ffe6b0")+arrow([25.6,38.6],[23.6,37.92],k,"#b79ad0",1.6,.12,1)+lbl("Fors floti",[25.4,39],k,28,"#efe2ff",2)+lbl("Salamin g‘alabasi",[24.1,37.4],k,30,"#ffe6b0",2.4)},"Mil. avv. 480")},
  {svg:A(SK("#5a8ab0","#c8d8e0")+sea(520)+ship(470,650,.95,"#6b3d26",0,.2)+ship(1150,640,.9,"#3a2a4a",1,.4,"#c9a0dc")+'<g '+d(1.4)+'><path d="M770 600l40-40 20 30 40-20-16 50 40 10-50 20 10 40-40-30-30 34-6-44-44 0 30-30z" fill="#ffd24a"/></g>'+T(800,300,"Yunon triremalari forslarni yengdi",38,"#1a2a3a",1.8),"Salamin dengiz jangi")},
  {svg:map([16.5,33,30.5,43.6],function(k){return reg(MAK,"#e0a35a",k,.2,.6)+city("Pella",k,.4,"t")+lbl("MAKEDONIYA",[25.9,40.8],k,32,PAPER,.6)+reg(MAK2,"#e0a35a",k,1.4,.35,1)+city("Xeroniya",k,1.6,"r",28,"#ffe6b0")+lbl("mil. avv. 338 · Filipp II",[25.6,36.2],k,32,"#ffe6b0",2.2)},"Yunoniston Makedoniyaga qaram bo‘ldi")}
 ];
 return F._player(host,S,fd,"yunonfors")};
/* ---------- Aleksandr va Spitaman ---------- */
var ALEX=[[22.52,40.76],[26.4,40.1],[27.3,40.2],[30,38.5],[34,37.2],[36.2,36.85],[35.2,33.27],[31.6,31.2],[29.9,31.2],[31.6,31.2],[35,33],[38,35.8],[43.4,36.6],[44.42,32.54],[48.25,32.19],[52.89,29.93],[48.5,34.8],[54,36.5],[60,36.5],[64,37],[66.9,36.76],[66.97,39.65],[69.6,40.28],[66.97,39.65],[66.9,36.76],[69.5,34.6],[72,33.8],[73.5,32.5],[71.5,30],[68.5,26],[62,25.6],[57,27.5],[52.89,29.93],[48.25,32.19],[44.42,32.54]];
F.aleksandr=function(host,fd){
 var reeds="";for(var i=0;i<40;i++)reeds+='<path class="sw" style="transform-origin:'+(i*42)+'px 780px;animation-delay:'+(i%5*.2)+'s" d="M'+(i*42)+' 780q10-120 '+((i%3)*10-10)+' -220" stroke="#4a6a2a" stroke-width="7" fill="none"/>';
 var S=[
  {svg:map([16,22,78,45],function(k){return reg(R.aham,PURP,k,0,.25)+route(ALEX,k,"#e0a35a",.3,6,true)+city("Pella",k,.4,"t")+city("Aleksandriya",k,1,"b")+city("Bobil",k,1.6,"b")+city("Persepol",k,1.8,"b")+city("Maroqanda",k,2.2,"t",28,"#ffe6b0")+city("Esxata",k,2.4,"t")+lbl("mil. avv. 334–323",[36,25.5],k,36,"#ffe6b0",2.8)},"Aleksandrning Sharqqa yurishi")},
  {svg:map([60,35,74,43],function(k){return arrow([66.9,36.76],[66.97,39.55],k,"#e0a35a",.3,.1,1.2)+arrow([66.97,39.65],[69.5,40.2],k,"#e0a35a",.9,-.1,1.2)+city("Baqtra",k,.2,"b")+city("Maroqanda",k,.6,"b",30,"#ffe6b0")+city("Kiropol",k,1,"b")+city("Esxata",k,1.2,"t")+city("Nautaka",k,1.4,"l")+lbl("SUG‘DIYONA",[65.8,41.3],k,36,INK,1.7)+lbl("mil. avv. 329",[70.5,37.2],k,32,"#ffe6b0",2)},"Sug‘diyona va Baqtriya")},
  {svg:A(SK("#5a7a8a","#d8c8a0")+ground(700,"#7a8a4a","#5a6a3a")+'<path d="M0 780q400-20 800 0t800 0V900H0z" fill="#3a7a9a"/>'+[0,1,2].map(function(i){return hop(250+i*130,760,.8,0,"#3a5a8a",.2)}).join("")+reeds+[0,1,2,3].map(function(i){return rider(1000+i*150,700,1.15,TER,1,.8+i*.2)}).join("")+T(1200,420,"Spitaman pistirmasi!",44,"#3b2414",1.6),"Politimet (Zarafshon) bo‘yida")},
  {svg:map([60,35,74,43],function(k){return reg([[63.5,38.2],[64.5,40.8],[67,41.5],[69.5,40.8],[70,39.4],[68.2,38.4],[66,38]],TER,k,.2,.45,1)+lbl("Spitaman",[66.6,40.5],k,40,"#ffe6b0",.6)+city("Maroqanda",k,.4,"b")+arrow([69.2,38.4],[67.3,39.4],k,TER,1,.15,1.1)+arrow([64.5,38.6],[66.5,39.4],k,TER,1.3,-.15,1.1)+lbl("3 yillik kurash · mil. avv. 329–327",[67,36.4],k,30,"#ffe6b0",2)},"Sug‘diylarning qahramonona kurashi")}
 ];
 return F._player(host,S,fd,"aleksandr")};
/* ---------- Ipak yo‘li (qadimgi) ---------- */
var ZHANG=[[108.7,34.33],[103.8,36.1],[100,38.9],[94.66,40.14],[88,41.5],[82,41.7],[76,39.5],[73.5,40.3],[71.8,40.4]],
 WAY6=[[108.7,34.33],[103.8,36.1],[100,38.9],[94.66,40.14],[88,41.5],[82,41.7],[75.99,39.47],[71.8,40.4],[69.24,41.3],[66.97,39.65],[61.83,37.6],[54,36.5],[51.43,35.59],[44.58,33.09],[38,34.5],[36.2,36.2],[30,35.5],[22,35.5],[16,38],[12.5,41.9]];
F.ipak6=function(host,fd){
 var it=[["Ipak","#d64550","Xitoydan"],["Otlar","#8a5a33","Farg‘onadan"],["Shisha","#38c3d3","Rimdan"],["Ziravorlar","#e0a35a","Hindistondan"],["Qog‘oz","#f3e3c3","Xitoydan"],["Gilamlar","#c75b39","O‘rta Osiyodan"]];
 var goods=it.map(function(g,i){var x=150+(i%3)*450,y=200+Math.floor(i/3)*280;return '<g '+d(.3+i*.35)+'><rect x="'+x+'" y="'+y+'" width="400" height="220" rx="24" fill="'+INK+'" fill-opacity=".85" stroke="'+GOLD+'" stroke-width="3"/><circle cx="'+(x+90)+'" cy="'+(y+110)+'" r="60" fill="'+g[1]+'"/>'+T(x+260,y+110,g[0],44,PAPER,.3+i*.35)+T(x+260,y+160,g[2],28,GOLD,.4+i*.35)+'</g>'}).join("");
 var S=[
  {svg:map([62,28,114,48],function(k){return route(ZHANG,k,GOLD,.3,7,true)+city("Sianyan",k,.5,"b",28)+city("Dunxuan",k,1,"t")+city("Ershi",k,2.4,"b",28,"#ffe6b0")+lbl("DAVAN",[71.5,42.2],k,36,INK,2.7)+lbl("Chjan Szyan · mil. avv. II asr",[95,31.5],k,34,"#ffe6b0",3)},"Xitoy elchisi g‘arbga")},
  {svg:A(SK("#6aa9d8","#f6e0b0")+'<path d="M0 520l220-160 200 120 260-200 240 180 220-120 260 180 200-80v300H0z" fill="#8aa0b0"/>'+ground(660,"#8aa04a","#6a8a3a")+horse(420,780,1.4,"#c98a3a",0,.2)+horse(860,790,1.3,"#f0e0c8",0,.6)+horse(1250,780,1.4,"#5a3320",1,1),"Davanning «samoviy otlari»")},
  {svg:map([4,18,116,52],function(k){return route(WAY6,k,GOLD,.3,8,true)+city("Sianyan",k,.5,"b")+city("Ershi",k,1.2,"t")+city("Samarqand",k,1.5,"b")+city("Marv",k,1.8,"b")+city("Antioxiya",k,2.3,"b")+city("Rim",k,2.8,"t",30,"#ffe6b0")+lbl("BUYUK IPAK YO‘LI",[62,27],k,46,"#ffe6b0",3.2)},"Xitoydan Rimgacha")},
  {svg:A(SK("#21414a","#c27a3a")+'<path d="M0 640q400-80 800-20t800-30v310H0z" fill="#b7652f"/><path d="M0 720q500-60 1000 0t600-20v200H0z" fill="#8f4a22"/><circle cx="1300" cy="210" r="90" fill="#ffe6b0" opacity=".85"/><g class="walk">'+camel(0,520,1.5)+camel(240,530,1.4)+camel(470,540,1.3)+'</g>',"Karvon yo‘lda")},
  {svg:A(goods,"Nimalar tashilgan?",SK("#1a1210","#2a1b12"))}
 ];
 return F._player(host,S,fd,"ipak6")};
/* ---------- Rimga asos solinishi ---------- */
function wolf(x,y,s,dl){return '<g '+d(dl||0)+'><g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-160-70q0-70 80-80h160q40-40 80-30l30-30 10 30 20-10-4 30q20 20 10 50l-40 10q-10 20-30 30l-10 50 10 100h-20l-20-90-10 90h-20l-4-110q-80 10-150 0l-16 110h-20l-4-100-10 100h-20l4-110q-24-20-26-40z" fill="#6b5a4a"/><path d="M-160-60q-60 0-80 60" stroke="#6b5a4a" stroke-width="26" fill="none" stroke-linecap="round"/><circle cx="148" cy="-150" r="6" fill="#ffd24a"/><path d="M-60 0q20 30 40 0 20 30 40 0" fill="#8a7a6a"/></g></g>'}
function baby(x,y,s,dl){return '<g '+d(dl||0)+' transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="0" rx="40" ry="22" fill="#e3b88a"/><circle cx="-44" cy="-14" r="22" fill="#e3b88a"/><path d="M-60-30q16-16 32 0" fill="#7a4a2a"/></g>'}
F.rim=function(host,fd){var BX=[5,36,20,47.5];
 var hills=[[180,620,240],[420,560,200],[640,600,230],[860,540,240],[1080,600,210],[1290,560,230],[1480,620,200]].map(function(h,i){return '<ellipse '+d(.1+i*.15)+' cx="'+h[0]+'" cy="'+(h[1]+60)+'" rx="'+h[2]+'" ry="140" fill="'+(i%2?"#5a7a3a":"#6a8a44")+'"/>'}).join("");
 var houses="";for(var i=0;i<14;i++)houses+='<g '+d(1.2+i*.08)+'><rect x="'+(120+i*100)+'" y="'+(600-(i%3)*30)+'" width="60" height="50" fill="#e8d6b0" stroke="#8a6a4a" stroke-width="3"/><path d="M'+(112+i*100)+' '+(600-(i%3)*30)+'l38-26 38 26z" fill="#b8553a"/></g>';
 var S=[
  {svg:map(BX,function(k){return riv(TIBR,k,6,"#3fa0d8",.3)+riv(PO,k,6,"#3fa0d8",.3)+lbl("Po",[10.5,45.6],k,28,"#bfe9f2",.6)+reg(R.etr,TQ,k,.6,.5)+lbl("Etrusklar",[10.4,43.2],k,28,PAPER,1)+lbl("Apennin yarimoroli",[15.3,41.85],k,32,INK,1.3)+city("Rim",k,1.6,"b",32,"#ffe6b0")+lbl("Tibr",[13.4,42.3],k,26,"#bfe9f2",1.8)+city("Neapol",k,2,"r")+city("Sirakuza",k,2.2,"r")+lbl("Yunon koloniyalari",[17.6,38.6],k,26,"#ffe6b0",2.4)},"Qadimgi Italiya")},
  {svg:A(SK("#1a2a44","#5a6a8a")+'<circle cx="1300" cy="180" r="70" fill="#f6eedc"/>'+ground(640,"#4a6a3a","#3a5a2e")+'<path d="M0 760q400-30 800 0t800-10V900H0z" fill="#3a7a9a"/>'+wolf(760,700,1.2,.3)+baby(690,730,.9,1)+baby(820,740,.9,1.2),"Ona bo‘ri va Romul, Rem")},
  {svg:A(SK("#8ab8d8","#f0dcb0")+hills+houses+'<g '+d(2.4)+'><rect x="820" y="400" width="80" height="80" fill="#c9b48a" stroke="#6b5a3a" stroke-width="4"/><path d="M820 400h80l-10-20h-60z" fill="#8a5a3a"/></g>'+T(860,360,"Kapitoliy",34,"#3b2414",2.6)+T(800,860,"mil. avv. 753",44,"#3b2414",1),"Yetti tepalikdagi shahar")},
  {svg:A(SK("#2a1e14","#5a4028")+person(420,540,1,RED,"#2b1a10",.2)+'<g '+d(.6)+' transform="translate(460 520)"><path d="M-40 0l10-30 20 16 10-26 10 26 20-16 10 30z" fill="'+GOLD+'"/></g>'+'<g class="walk" style="animation-duration:9s">'+[0,1,2,3,4].map(function(i){return person(-100+i*110,560,.85,["#e8d6b0","#c9a060",TQ,"#e8d6b0",TER][i],"#2b1a10",0)}).join("")+'</g>'+T(420,470,"Tarkviniy",30,"#ffd2c8",.4)+T(1150,320,"RESPUBLIKA",64,GOLD,1.6)+T(1150,390,"mil. avv. 509",40,PAPER,2),"Tarkviniy quvildi")}
 ];
 return F._player(host,S,fd,"rim")};
/* ---------- Spartak ---------- */
function coliseum(cx,by,dl){var t='<path d="M'+(cx-600)+' '+by+'V'+(by-420)+'h1200v'+(420-0)+'z" fill="#d9c09a"/>',r,c;
 for(r=0;r<3;r++)for(c=0;c<12;c++){var x=cx-560+c*96,y=by-120-r*110;if(r===2&&c>9)continue;t+='<path d="M'+x+' '+y+'v-50q30-40 60 0v50z" fill="#3a2a1a" opacity=".85"/>';}
 for(r=0;r<4;r++)t+='<path d="M'+(cx-600)+' '+(by-r*110-10)+'h'+(r===3?1000:1200)+'" stroke="#b8a070" stroke-width="10"/>';
 for(c=0;c<12;c++)t+='<rect x="'+(cx-574+c*96)+'" y="'+(by-400)+'" width="20" height="60" fill="#c9b08a"/>';
 return '<g '+d(dl||0)+'>'+t+'</g>'}
var SPART=[[14.25,41.1],[14.43,40.82],[15.6,40.6],[16.2,41.5],[14.5,42.4],[13.4,43.6],[11.8,44.5],[10.2,45.1],[9.5,45.2],[11,44.6],[12.8,43.5],[14.6,41.9],[16,40.2],[16.2,39.2],[15.8,38.3],[16.4,39.4],[16.2,40.4],[15.3,40.55]];
F.spartak=function(host,fd){
 var S=[
  {svg:A(SK("#7ab0d8","#f0dcb0")+ground(760,"#c9b48a","#a89a6a")+coliseum(800,780,.2)+T(800,860,"50 ming tomoshabin",40,"#3b2414",1.2),"Kolizey — eng katta amfiteatr")},
  {svg:A(SK("#c08a4a","#f0d8a0")+'<path d="M0 0h1600v360q-800 80-1600 0z" fill="#6b4a2a" opacity=".5"/>'+ground(640,"#e0c890","#c9b070")+leg(560,840,1.5,0,.2)+
   '<g '+d(.4)+' transform="translate(1040 840) scale(-1.5 1.5)"><g class="bob"><path d="M-12 0l-4-62M12 0l4-62" stroke="#c48a5a" stroke-width="13" stroke-linecap="round"/><path d="M-28-60l6-60h44l6 60z" fill="#3a5a8a"/><circle cy="-150" r="20" fill="#c48a5a"/><path d="M-22-160q22-30 44 0" fill="#2b1a10"/><path d="M-20-120h40v-10h-40z" fill="#c48a5a"/><path d="M40 30L80-260" stroke="#6b4a2a" stroke-width="7"/><path d="M68-262l12 -30 12 30M80-262v-30" stroke="#9a9a9a" stroke-width="6" fill="none"/><path d="M-30-110q-80-20-100 60" stroke="#c9b48a" stroke-width="4" fill="none" stroke-dasharray="8 6"/><circle cx="-120" cy="-40" r="44" fill="none" stroke="#c9b48a" stroke-width="4" stroke-dasharray="6 6"/></g></g>'+
   '<g '+d(1.6)+'><circle cx="300" cy="280" r="70" fill="#2fb35a"/><path d="M276 310v-50q0-30 14-40l10 30h20v60z" fill="#fff"/></g><g '+d(2)+'><circle cx="1300" cy="280" r="70" fill="#c8553d"/><path d="M1276 250v50q0 30 14 40l10-30h20v-60z" fill="#fff"/></g>'+T(300,400,"tirik qoldirish",30,"#3b2414",1.8)+T(1300,400,"o‘lim",30,"#3b2414",2.2),"Gladiatorlar jangi")},
  {svg:A(SK("#1a2a3a","#4a5a6a")+'<path d="M200 900L700 200 860 230 1300 900z" fill="#4a3a2e"/><path d="M700 200l80-50 80 80z" fill="#3a2a20"/><path d="M780 150q-20-60 10-100 30 40 0 100" fill="#888" opacity=".5" class="pl"/>'+
   '<path d="M1040 260q40 300 20 640" stroke="#4a7a2a" stroke-width="10" fill="none"/><path d="M1080 260q40 300 20 640" stroke="#4a7a2a" stroke-width="10" fill="none"/>'+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return '<path d="M'+(1044+i*2)+' '+(300+i*50)+'h40" stroke="#5a8a3a" stroke-width="7"/>'}).join("")+
   '<g class="lad">'+[0,1].map(function(i){return '<g transform="translate('+(1060+i*20)+' '+(280+i*120)+') scale(.5)"><path d="M-14 0v-60M14 0v-60" stroke="#c48a5a" stroke-width="14"/><path d="M-26-60h52v-70h-52z" fill="#8a6a4a"/><circle cy="-150" r="20" fill="#c48a5a"/></g>'}).join("")+'</g>'+
   [0,1,2].map(function(i){return '<g '+d(.6)+'><rect x="'+(180+i*90)+'" y="760" width="60" height="50" fill="#b03a2a"/><path d="M'+(170+i*90)+' 760l40-40 40 40z" fill="#7a2a1a"/></g>'}).join("")+T(330,700,"Rim lageri",30,PAPER,.8)+T(1160,180,"Uzum novdasidan narvon",36,"#ffe6b0",1.2),"Vezuviy tog‘idan qochish")},
  {svg:map([5,35.5,21,48.6],function(k){return route(SPART,k,TER,.3,6,false)+city("Kapuya",k,.4,"l",28,"#ffe6b0")+lbl("mil. avv. 74",[13.2,39.7],k,28,"#ffe6b0",.6)+city("Vezuviy",k,.8,"b")+city("Rim",k,1.2,"l")+city("Mediolan",k,2,"t")+lbl("mil. avv. 71 · Mark Krass",[17.2,37.6],k,30,"#ffe6b0",3)+'<g class="ap" style="animation-delay:3s">'+star8(P([15.3,40.55])[0],P([15.3,40.55])[1],22*k,"#ffd24a")+'</g>'},"Spartak qo‘shinining yo‘li")}
 ];
 return F._player(host,S,fd,"spartak")};
/* ---------- Rimning qulashi ---------- */
F.rimqulash=function(host,fd){var BX=[-12,24,50,58];
 var S=[
  {svg:map(BX,function(k){return reg(R.rimimp,RED,k,.2,.45)+lbl("RIM IMPERIYASI",[16,45.8],k,46,PAPER,.8)+city("Rim",k,1.2,"b",30,"#ffe6b0")+city("Vizantiy",k,1.4,"t")+city("Aleksandriya",k,1.6,"b")+lbl("II asr · «oltin asr»",[12,27.4],k,34,"#ffe6b0",2)},"Imperiya eng katta davrida")},
  {svg:map(BX,function(k){return reg(R.rimG,RED,k,.2,.5)+reg(R.rimS,TQ,k,.7,.5)+lbl("G‘ARBIY RIM",[5,46],k,40,PAPER,1)+lbl("SHARQIY RIM",[32,37],k,40,PAPER,1.3)+city("Rim",k,1.5,"b")+'<g class="ap" style="animation-delay:1.7s"><circle cx="'+f1(P([28.98,41.01])[0])+'" cy="'+f1(P([28.98,41.01])[1])+'" r="'+f1(14*k)+'" fill="'+GOLD+'"/></g>'+lbl("Konstantinopol (330)",[29,43.4],k,30,"#ffe6b0",1.9)+lbl("395-yil: imperiya ikkiga bo‘lindi",[14,27.4],k,34,"#ffe6b0",2.4)},"Ikki imperiya")},
  {svg:map(BX,function(k){return reg(R.rimG,RED,k,0,.4)+reg(R.rimS,TQ,k,0,.3)+arrow([27,47.5],[12.6,42.2],k,"#e0a35a",.3,.18,1.3)+lbl("Gotlar · 410",[24,49.5],k,32,"#ffe6b0",.8)+arrow([44,49],[22,46],k,"#c9a0dc",1.2,.1,1.3)+lbl("Hunlar · 452",[42,51.4],k,32,"#efe2ff",1.6)+arrow([10.3,36.9],[12.4,41.7],k,"#7fd0ff",2,-.25,1.3)+lbl("Vandallar · 455",[4,38.8],k,32,"#bfe9f2",2.4)+city("Rim",k,.2,"l",30)},"Varvarlar bosqini")},
  {svg:A(SK("#1a1210","#3a2414")+'<g '+d(.2)+'><path d="M660 300h280v300H660z" fill="#7a2a1a" stroke="'+GOLD+'" stroke-width="6"/><path d="M620 600h360v60H620z" fill="#8a3a2a" stroke="'+GOLD+'" stroke-width="5"/><path d="M640 660v80M960 660v80" stroke="'+GOLD+'" stroke-width="14"/><path d="M620 470h40v130h-40zM940 470h40v130h-40z" fill="#8a3a2a" stroke="'+GOLD+'" stroke-width="4"/></g>'+'<g class="lad" style="animation-duration:4s;animation-iteration-count:1;animation-fill-mode:both"><path d="M740 330l20-50 30 30 10-40 10 40 30-30 20 50z" fill="'+GOLD+'" stroke="#8a5a1a" stroke-width="4"/></g>'+
   '<g '+d(1.4)+'><rect x="180" y="760" width="1240" height="16" rx="8" fill="#5a4030"/><rect x="180" y="760" width="760" height="16" rx="8" fill="'+RED+'"/><circle cx="940" cy="768" r="22" fill="'+GOLD+'"/></g>'+T(560,830,"Qadimgi dunyo",34,"#ffd2c8",1.8)+T(1180,830,"O‘rta asrlar",34,"#bfe9f2",2.2)+T(940,730,"476",40,GOLD,2),"Odoakr so‘nggi imperatorni ag‘dardi",SK("#1a1210","#3a2414"))}
 ];
 return F._player(host,S,fd,"rimqulash")};
/* ---------- Rim madaniyati ---------- */
F.rimmad=function(host,fd){
 var aq="",i;for(i=0;i<9;i++)aq+='<path d="M'+(i*180)+' 820V520h180V820h-30V600q-60-70-120 0v220z" fill="#c9b08a" stroke="#8a7550" stroke-width="3"/>';for(i=0;i<18;i++)aq+='<path d="M'+(i*90)+' 520V380h90V520h-14v-70q-30-40-62 0v70z" fill="#d9c09a" stroke="#8a7550" stroke-width="3"/>';
 aq+='<rect y="350" width="1600" height="34" fill="#b8a07a"/><g class="walk" style="animation-duration:6s"><path d="M0 362h300" stroke="#5fb8e0" stroke-width="12" stroke-linecap="round"/></g>';
 var pan='<g '+d(.2)+'><path d="M400 780V480h800v300z" fill="#d9c09a" stroke="#8a7550" stroke-width="4"/><path d="M400 480q0-300 400-300t400 300z" fill="#c9b08a" stroke="#8a7550" stroke-width="5"/><path d="M500 480q0-220 300-230 300 10 300 230" fill="none" stroke="#a8906a" stroke-width="4" stroke-dasharray="20 12"/><ellipse cx="800" cy="186" rx="50" ry="14" fill="#1a0f08"/></g>'+
  '<path class="pl" d="M760 190L640 780h320L840 190z" fill="#fff3c0" opacity=".35"/>';
 var roads='',dest=[[-5,40],[2,48],[9,50],[16,48],[23,42],[29,41],[36,36],[31,30],[22,32.5],[10,35.5],[-1,35.5]];
 var S=[
  {svg:A(SK("#d8c8a0","#b8a07a")+'<rect y="560" width="1600" height="340" fill="#c9b08a"/><path d="M200 640h1200v180H200z" fill="#3a9ac8"/><g class="bob"><path d="M200 660q150-14 300 0t300 0 300 0 300 0" stroke="#bfe9f2" stroke-width="5" fill="none"/></g>'+[0,1,2,3,4,5,6].map(function(j){return colm(140+j*220,560,330,40,"#efe6d2")}).join("")+'<rect x="100" y="200" width="1400" height="40" fill="#e3d6b8"/>'+person(560,600,.6,"#f3ead8","#2b1a10",.6)+person(980,610,.6,"#f3ead8","#2b1a10",.9)+T(800,170,"basseyn · sport zali · kutubxona",34,"#3b2414",1.2),"Termalar — Rim hammomlari")},
  {svg:A(SK("#7ab0d8","#f0dcb0")+'<path d="M0 700q400-80 800-40t800-20V900H0z" fill="#6a8a44"/>'+aq,"Akveduk — suv ko‘prigi")},
  {svg:A(SK("#2a1e14","#4a3624")+pan+T(800,840,"Beton gumbaz — ustunsiz",36,GOLD,1.2),"Panteon")},
  {svg:map([-12,26,44,56],function(k){return reg(R.rimimp,RED,k,0,.3)+dest.map(function(p,j){return route([[12.5,41.9],p],k,GOLD,.2+j*.15,5,false)}).join("")+city("Rim",k,.1,"b",34,"#ffe6b0")+lbl("«Barcha yo‘llar Rimga boradi»",[14,29.5],k,40,"#ffe6b0",2.2)},"Rim yo‘llari")},
  {svg:A(SK("#1a1210","#3a2414")+'<g '+d(.2)+'><path d="M520 240h560q40 0 40 40v380q0 40-40 40H520q-40 0-40-40V280q0-40 40-40z" fill="'+PAPER+'" stroke="'+GOLD+'" stroke-width="6"/>'+[0,1,2,3,4,5].map(function(j){return '<path d="M560 '+(380+j*50)+'h'+(480-j%2*80)+'" stroke="#8a6a4a" stroke-width="6"/>'}).join("")+'</g>'+T(800,330,"Milodiy 313 · Konstantin farmoni",40,"#3b2414",.8)+T(800,790,"Xristianlik teng din deb tan olindi",36,GOLD,1.6),"Xristianlik")}
 ];
 return F._player(host,S,fd,"rimmad")};

})();
