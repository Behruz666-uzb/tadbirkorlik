/* =========================================================
   Jahon tarixi — qo‘shimcha interaktiv mashg‘ulotlar (PH.SIMS ichida)
     geomap — haqiqiy siyosiy xarita (Natural Earth): davlatlarni bosib o‘rganish
              va «Xaritadan top» o‘yini. Ma’lumot mavzu faylidan (cfg) olinadi:
       box:[lon0,lat0,lon1,lat1]  — ko‘rinadigan hudud
       groups:[[nomi,rang],...]   — rang guruhlari (legenda)
       items:[["Russia|Belarus", yorliq, tafsilot, guruh, [lon,lat]?], ...]
       cities:[[nomi,lon,lat,tafsilot?], ...]
   Kutubxona bezagi (jahon.html): haqiqiy dunyo xaritasi
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,S=PH.SIMS,esc=U.esc,G=window.PH_GEO;
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#e3a857"}
var PAL=["#e3a857","#38c3d3","#4ade80","#e07a5f","#6f9cf0","#fb7185","#a78bfa","#e9c46a"];

function view(box){var pts=[],i;for(i=0;i<=8;i++){var lo=box[0]+(box[2]-box[0])*i/8;pts.push(G.p(lo,box[1]),G.p(lo,box[3]))}
 for(i=0;i<=8;i++){var la=box[1]+(box[3]-box[1])*i/8;pts.push(G.p(box[0],la),G.p(box[2],la))}
 var x0=Math.min.apply(null,pts.map(function(p){return p[0]})),x1=Math.max.apply(null,pts.map(function(p){return p[0]})),
     y0=Math.min.apply(null,pts.map(function(p){return p[1]})),y1=Math.max.apply(null,pts.map(function(p){return p[1]}));
 var w=x1-x0,h=y1-y0,R=1000/620;if(w/h>R){var nh=w/R;y0-=(nh-h)/2;h=nh}else{var nw=h*R;x0-=(nw-w)/2;w=nw}
 return [Math.round(x0),Math.round(y0),Math.round(w),Math.round(h)]}

S.geomap=function(host,cfg){
 if(!G){host.innerHTML='<p class="note">Xarita yuklanmadi.</p>';return function(){}}
 var I=cfg.items||[],GR=cfg.groups||[],C=cfg.cities||[],V=view(cfg.box),k=V[2]/1000,mode=0,cur=-1,seen={},q=[],qi=0,score=0,tries=0;
 var own={};I.forEach(function(it,i){it[0].split("|").forEach(function(n){own[n]=i})});
 host.innerHTML='<div class="sim tx"><div class="sim-stage"><svg class="gm" viewBox="'+V.join(" ")+'" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+
  '<div class="chips"><button data-gm="0" class="on">O‘rganish</button><button data-gm="1">Xaritadan top</button></div><div class="gmS"></div></div></div>';
 var sv=$(".gm",host),sd=$(".gmS",host);
 function colOf(i){var g=I[i][3]||0;return (GR[g]&&GR[g][1])||PAL[g%PAL.length]}
 function lblPos(i){var it=I[i];if(it[4])return G.p(it[4][0],it[4][1]);var c=G.cen[it[0].split("|")[0]];return c||[0,0]}
 function draw(){var h='<rect x="'+V[0]+'" y="'+V[1]+'" width="'+V[2]+'" height="'+V[3]+'" fill="'+css("--sea")+'"/>',lab='';
  Object.keys(G.c).forEach(function(n){var i=own[n],on=i!==undefined,act=on&&i===cur,qm=mode===1;
   var f=on&&!qm?colOf(i):on&&qm&&seen[i]?colOf(i):css("--land");
   h+='<path d="'+G.c[n]+'"'+(on?' data-gi="'+i+'" style="cursor:pointer"':'')+' fill="'+f+'" fill-opacity="'+(on&&!qm?(cur<0||act?.95:.55):1)+'" stroke="'+(act?"#fff":css("--coast"))+'" stroke-width="'+((act?3.2:1.1)*k)+'" stroke-linejoin="round"/>'});
  if(mode===0)I.forEach(function(it,i){var p=lblPos(i),fs=Math.max(it[5]||17,13)*k;lab+='<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" dominant-baseline="middle" style="font:800 '+fs+'px var(--f-b);pointer-events:none" fill="#fff" paint-order="stroke" stroke="rgba(6,15,30,.85)" stroke-width="'+(4*k)+'" stroke-linejoin="round">'+esc(it[1])+'</text>'});
  C.forEach(function(c){var p=G.p(c[1],c[2]);lab+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(6*k)+'" fill="#fff" stroke="#b0322b" stroke-width="'+(3*k)+'"/><text x="'+(p[0]+10*k)+'" y="'+(p[1]-8*k)+'" style="font:700 '+(15*k)+'px var(--f-b);pointer-events:none" fill="#fff" paint-order="stroke" stroke="rgba(6,15,30,.85)" stroke-width="'+(4*k)+'">'+esc(c[0])+'</text>'});
  sv.innerHTML=h+lab;
  $$("[data-gi]",sv).forEach(function(p){p.onclick=function(){pick(+p.getAttribute("data-gi"),p)}})}
 function pick(i,el){
  if(mode===0){cur=i;if(!seen[i]){seen[i]=1;if(Object.keys(seen).length===I.length)U.ok();else U.flip()}draw();side();return}
  if(qi>=q.length)return;tries++;
  if(i===q[qi]){score++;seen[i]=1;U.ok();qi++;draw();side()}
  else{U.no();el.setAttribute("fill","#e5484d");setTimeout(draw,450);side(I[i][1])}}
 function legend(){return GR.length?'<div class="gm-lg">'+GR.map(function(g,j){return '<span><i style="background:'+(g[1]||PAL[j])+'"></i>'+g[0]+'</span>'}).join("")+'</div>':''}
 function side(wrong){
  if(mode===0){sd.innerHTML=legend()+(cur<0?'<p class="note">'+(cfg.hint||"Xaritadagi rangli davlatlarni bosing va ular haqida o‘qing.")+'</p>':
   '<div class="tl-card"><h3>'+I[cur][1]+'</h3><p>'+I[cur][2]+'</p></div>')+'<p class="note">Ko‘rildi: '+Object.keys(seen).length+' / '+I.length+'</p>';return}
  if(qi>=q.length){sd.innerHTML='<div class="tl-card"><h3>Natija: '+score+' / '+q.length+'</h3><p>'+(score===q.length?"A’lo! Barcha davlatlarni birinchi urinishda topdingiz.":"Urinishlar soni: "+tries+". Yana bir bor sinab ko‘ring.")+'</p></div><button class="pbtn" data-gr>Qaytadan</button>';
   var b=$("[data-gr]",sd);if(b)b.onclick=start;return}
  sd.innerHTML='<div class="tl-card"><div class="tl-d">'+(qi+1)+' / '+q.length+'</div><h3>Xaritada ko‘rsating:</h3><p style="font-size:1.35em"><b>'+I[q[qi]][1]+'</b></p>'+(wrong?'<p style="color:#fb7185">Bu — '+wrong+'. Yana urinib ko‘ring.</p>':'')+'</div><p class="note">To‘g‘ri topilganlar: '+score+'</p>'}
 function start(){q=I.map(function(_,i){return i}).sort(function(){return Math.random()-.5});qi=0;score=0;tries=0;seen={};cur=-1;draw();side()}
 $$("[data-gm]",host).forEach(function(b){b.onclick=function(){$$("[data-gm]",host).forEach(function(x){x.classList.toggle("on",x===b)});mode=+b.getAttribute("data-gm");U.flip();if(mode)start();else{seen={};cur=-1;draw();side()}}});
 draw();side();return function(){}};

/* =========================================================
   Kutubxona sahifasi uchun bezak (jahon.html): haqiqiy dunyo xaritasi
   ========================================================= */
if(window.PH_SUBJ&&PH_SUBJ.id==="jahon"&&G)PH_SUBJ.hero=function(){
 var s=520/G.W,land="";Object.keys(G.c).forEach(function(n){land+=G.c[n]});
 var T=G.p(69.24,41.3),grid="";for(var lo=-180;lo<=180;lo+=30){var d="";for(var la=-80;la<=85;la+=5){var p=G.p(lo,la);d+=(la===-80?"M":"L")+p[0]+" "+p[1]}grid+='<path d="'+d+'"/>'}
 for(var la2=-60;la2<=80;la2+=20){var d2="";for(var lo2=-180;lo2<=180;lo2+=6){var p2=G.p(lo2,la2);d2+=(lo2===-180?"M":"L")+p2[0]+" "+p2[1]}grid+='<path d="'+d2+'"/>'}
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><g transform="translate(0 15) scale('+s+')"><g fill="none" stroke="#e3a857" stroke-opacity=".22" stroke-width="5">'+grid+'</g><path d="'+land+'" fill="#e3a857" fill-opacity=".85"/><path d="'+G.c.Uzbekistan+'" fill="#38c3d3"/>'+
  '<circle cx="'+T[0]+'" cy="'+T[1]+'" r="38" fill="none" stroke="#38c3d3" stroke-width="10"><animate attributeName="r" values="30;90;30" dur="3s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="1;0;1" dur="3s" repeatCount="indefinite"/></circle></g>'+
  '<text x="260" y="292" text-anchor="middle" fill="#e3a857" style="font:700 13px var(--f-m);letter-spacing:.35em">1991 — 2025</text></svg>'};
})();
