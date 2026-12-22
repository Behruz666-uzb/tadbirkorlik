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
function heroJ8(){var G="#d9b25a",R="#c0483a",B="#3f6fb8",D="#2a1218",i,o="";
 function rose(cx,cy,r){var p='<g class="j8-rose"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#1b0c10" stroke="'+G+'" stroke-width="3"/>';
  for(i=0;i<12;i++){var a=i*Math.PI/6,x=cx+Math.cos(a)*r*.62,y=cy+Math.sin(a)*r*.62;p+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(r*.26).toFixed(1)+'" fill="'+(i%3===0?R:i%3===1?B:G)+'" fill-opacity=".85" stroke="'+G+'" stroke-width="1.2"/>'}
  return p+'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.3)+'" fill="'+G+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r*.14)+'" fill="'+R+'"/></g>'}
 function lancet(x,y,w,h,c){return '<path d="M'+x+' '+(y+h)+'V'+(y+w*.7)+'Q'+x+' '+y+' '+(x+w/2)+' '+(y-w*.2)+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+w*.7)+'V'+(y+h)+'z" fill="'+c+'" fill-opacity=".8" stroke="'+G+'" stroke-width="1.6"/>'}
 function tower(x,w){var t='<rect x="'+x+'" y="110" width="'+w+'" height="160" fill="'+D+'" stroke="'+G+'" stroke-opacity=".6" stroke-width="2"/>'+
  '<path d="M'+(x-4)+' 112L'+(x+w/2)+' 26L'+(x+w+4)+' 112z" fill="'+D+'" stroke="'+G+'" stroke-width="2"/>'+
  '<path d="M'+(x+w/2)+' 26V8" stroke="'+G+'" stroke-width="2"/><path class="j8-flag" d="M'+(x+w/2)+' 8h22l-6 6 6 6h-22z" fill="'+R+'"/>';
  t+=lancet(x+10,140,w-20,46,B)+lancet(x+10,200,(w-26)/2,40,R)+lancet(x+16+(w-26)/2,200,(w-26)/2,40,G);
  for(var k=0;k<4;k++)t+='<path d="M'+(x+4+k*(w-8)/3)+' 112l-3-10 3 0z" fill="'+G+'"/>';return t}
 for(i=0;i<40;i++){var sx=(i*137)%520,sy=(i*71)%120;o+='<circle cx="'+sx+'" cy="'+sy+'" r="'+(i%5?0.9:1.6)+'" fill="#f6ecdc" fill-opacity="'+(i%3?.35:.7)+'"/>'}
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><radialGradient id="j8g" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="'+R+'" stop-opacity=".35"/><stop offset="1" stop-color="'+R+'" stop-opacity="0"/></radialGradient></defs>'+o+
  '<ellipse cx="260" cy="170" rx="240" ry="130" fill="url(#j8g)"/>'+
  '<path d="M40 270V200l20-14 20 14v70M440 270V200l20-14 20 14v70" fill="'+D+'" stroke="'+G+'" stroke-opacity=".4" stroke-width="2"/>'+
  '<path d="M90 190l-20 40M110 190l-26 52M410 190l20 40M430 190l26 52" stroke="'+G+'" stroke-opacity=".45" stroke-width="3"/>'+
  tower(140,62)+tower(318,62)+
  '<rect x="202" y="96" width="116" height="174" fill="'+D+'" stroke="'+G+'" stroke-opacity=".6" stroke-width="2"/>'+
  '<path d="M196 98L260 46L324 98z" fill="'+D+'" stroke="'+G+'" stroke-width="2"/><path d="M260 46V30M254 36h12" stroke="'+G+'" stroke-width="2.4"/>'+
  rose(260,134,30)+
  '<path d="M228 270V222Q228 188 260 178Q292 188 292 222V270z" fill="#12070a" stroke="'+G+'" stroke-width="2.4"/><path d="M236 270V226Q236 198 260 190Q284 198 284 226V270" fill="none" stroke="'+R+'" stroke-width="1.6"/><path d="M260 190V270" stroke="'+G+'" stroke-opacity=".6"/>'+
  '<path d="M20 270H500" stroke="'+G+'" stroke-width="2.5"/>'+
  '<text x="260" y="292" text-anchor="middle" fill="'+G+'" style="font:700 13px var(--f-m);letter-spacing:.35em">XIII — XV ASRLAR</text></svg>'}
function heroJ10(){var S="#7fb0d8",R="#d24a3a",B="#d8b45a",D="#141a22",i,o="";
 for(i=0;i<40;i++){var sx=(i*131)%520,sy=(i*53)%130;o+='<circle cx="'+sx+'" cy="'+sy+'" r="'+(i%5?0.9:1.6)+'" fill="#eaf2fa" fill-opacity="'+(i%3?.35:.7)+'"/>'}
 var fac='<path d="M30 270V200l34 -22v22l34-22v22l34-22v92z" fill="#263240" stroke="'+S+'" stroke-opacity=".5" stroke-width="1.5"/>'+[46,80,114].map(function(x,k){return '<rect x="'+x+'" y="'+(140+k*8)+'" width="10" height="'+(60-k*8)+'" fill="#2c3846"/><circle class="j10-puff" style="animation-delay:'+(k*.7)+'s" cx="'+(x+5)+'" cy="'+(132+k*8)+'" r="9" fill="#c8d4e0" opacity=".5"/>'}).join("")+[0,1,2,3].map(function(k){return '<rect x="'+(40+k*24)+'" y="230" width="12" height="16" fill="'+B+'" fill-opacity=".7"/>'}).join("");
 var mast='<path d="M430 270L452 110L474 270M438 220h28M444 170h16" fill="none" stroke="'+S+'" stroke-width="2"/><circle class="j10-wave" cx="452" cy="104" r="10" fill="none" stroke="'+R+'" stroke-width="2"/><circle class="j10-wave" style="animation-delay:1s" cx="452" cy="104" r="10" fill="none" stroke="'+R+'" stroke-width="2"/>';
 var globe='<g><circle cx="260" cy="158" r="74" fill="#1d2a38" stroke="'+S+'" stroke-width="2"/><path d="M260 84a74 74 0 0 1 0 148z" fill="'+R+'" fill-opacity=".22"/><path d="M260 84a74 74 0 0 0 0 148z" fill="'+S+'" fill-opacity=".18"/>'+[-40,0,40].map(function(dy){var rx=Math.sqrt(74*74-dy*dy);return '<ellipse cx="260" cy="'+(158+dy)+'" rx="'+rx.toFixed(0)+'" ry="6" fill="none" stroke="'+S+'" stroke-opacity=".35"/>'}).join("")+'<ellipse cx="260" cy="158" rx="30" ry="74" fill="none" stroke="'+S+'" stroke-opacity=".35"/><path d="M260 76v164" stroke="'+B+'" stroke-width="2.5" stroke-dasharray="6 4"/></g>';
 var rocket='<g class="j10-rocket"><path d="M352 150q14 20 14 60v40h-28v-40q0-40 14-60z" fill="#e8eef4" stroke="'+S+'" stroke-width="1.5"/><circle cx="352" cy="196" r="6" fill="'+S+'"/><path d="M338 226l-12 24h12zM366 226l12 24h-12z" fill="'+R+'"/><path class="j10-flame" d="M344 252q8 30 16 0z" fill="#ffb84a"/></g>';
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><radialGradient id="j10g" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="'+S+'" stop-opacity=".28"/><stop offset="1" stop-color="'+S+'" stop-opacity="0"/></radialGradient><clipPath id="j10c"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath></defs>'+
  '<g clip-path="url(#j10c)"><rect width="520" height="300" fill="'+D+'"/>'+o+'<ellipse cx="260" cy="160" rx="240" ry="130" fill="url(#j10g)"/>'+globe+fac+mast+rocket+
  '<path d="M0 270h520v30H0z" fill="#0c1016"/><path d="M0 270H520" stroke="'+B+'" stroke-width="2"/>'+
  '<text x="260" y="292" text-anchor="middle" fill="'+B+'" style="font:700 13px var(--f-m);letter-spacing:.35em">1870 — 1991 · XX ASR</text></g>'+
  '<rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="'+B+'" stroke-width="3" opacity=".75"/><rect x="16" y="12" width="488" height="276" rx="20" fill="none" stroke="'+R+'" stroke-width="1.5" opacity=".6"/></svg>'}
if(window.PH_SUBJ&&PH_SUBJ.id==="jahon"&&G)PH_SUBJ.hero=function(){
 if(document.documentElement.getAttribute("data-course")==="j8")return heroJ8();
 if(document.documentElement.getAttribute("data-course")==="j10")return heroJ10();
 var s=520/G.W,land="";Object.keys(G.c).forEach(function(n){land+=G.c[n]});
 var T=G.p(69.24,41.3),grid="";for(var lo=-180;lo<=180;lo+=30){var d="";for(var la=-80;la<=85;la+=5){var p=G.p(lo,la);d+=(la===-80?"M":"L")+p[0]+" "+p[1]}grid+='<path d="'+d+'"/>'}
 for(var la2=-60;la2<=80;la2+=20){var d2="";for(var lo2=-180;lo2<=180;lo2+=6){var p2=G.p(lo2,la2);d2+=(lo2===-180?"M":"L")+p2[0]+" "+p2[1]}grid+='<path d="'+d2+'"/>'}
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><g transform="translate(0 15) scale('+s+')"><g fill="none" stroke="#e3a857" stroke-opacity=".22" stroke-width="5">'+grid+'</g><path d="'+land+'" fill="#e3a857" fill-opacity=".85"/><path d="'+G.c.Uzbekistan+'" fill="#38c3d3"/>'+
  '<circle cx="'+T[0]+'" cy="'+T[1]+'" r="38" fill="none" stroke="#38c3d3" stroke-width="10"><animate attributeName="r" values="30;90;30" dur="3s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="1;0;1" dur="3s" repeatCount="indefinite"/></circle></g>'+
  '<text x="260" y="292" text-anchor="middle" fill="#e3a857" style="font:700 13px var(--f-m);letter-spacing:.35em">1991 — 2025</text></svg>'};
})();
