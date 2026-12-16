/* =========================================================
   Fizika simulyatorlari. PH.SIMS[type](host, cfg, topic) → to‘xtatish funksiyasi
     forces   — kuchlarni qo‘shish (vektorlarni sudrab)
     tug      — arqon tortish musobaqasi
     pendulum — matematik va prujinali mayatnik
     circuit  — to‘liq zanjir uchun Om qonuni
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,tr=PL.tr,RU=PL.ru,num=U.num,ic=U.ic;
var S=PH.SIMS;
var NS="http://www.w3.org/2000/svg";
function svgPt(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0}}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#22d3ee"}
function arrow(x1,y1,x2,y2,col,w,id,dash){var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return "";var ux=dx/L,uy=dy/L,h=Math.min(26,L*.45),hw=h*.55,bx=x2-ux*h,by=y2-uy*h;
 return '<g'+(id?' id="'+id+'"':'')+'><line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+col+'" stroke-width="'+(w||6)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/><path d="M'+x2+' '+y2+'L'+(bx-uy*hw)+' '+(by+ux*hw)+'L'+(bx+uy*hw)+' '+(by-ux*hw)+'Z" fill="'+col+'"/></g>'}
function slider(id,label,min,max,step,val,unit){return '<div class="sl"><label for="'+id+'">'+label+' <b id="'+id+'V">'+num(val)+' '+unit+'</b></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function rd(lbl,id,unit,hl){return '<div class="rd-i'+(hl?" hl":"")+'"><span>'+lbl+'</span><b id="'+id+'">—</b>'+(unit?'':'')+'</div>'}
function setRd(id,v,unit){var e=document.getElementById(id);if(e)e.innerHTML=v+(unit?'<small>'+unit+'</small>':'')}

/* =========================================================
   1) KUCHLARNI QO‘SHISH
   ========================================================= */
S.forces=function(host,cfg){
 var W=1000,H=700,CX=500,CY=370,K=16;/* 1 N = 16 px */
 var COL=["#22d3ee","#f472b6","#4ade80"],F,par=true,m=2;
 var PRE=[["Bir yo‘nalishda",[[3,0],[4,0]]],["Qarama-qarshi",[[7,0],[3,180]]],["Tik (90°)",[[3,0],[4,90]]],["Namuna masala",[[5,30],[5,150]]],["Uch kuch",[[8,0],[8,120],[8,240]]]];
 F=(cfg.start||[[10,20],[8,110]]).map(function(f){return {m:f[0],a:f[1]}});
 host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="fsv" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+
 '<h4>'+tr("Natijaviy kuch")+'</h4><div class="rd">'+rd("F<sub>nat</sub>","fR",0,1)+rd(tr("Burchak")+" α","fA")+rd(RU?"Ускорение a = F/m":"Tezlanish a = F/m","fAcc")+'</div><div class="sim-f" id="fF"></div><div id="fMsg"></div>'+
 '<h4>'+(RU?"Силы":"Kuchlar")+'</h4><div class="rd" id="fList"></div><div class="chips"><button id="fAdd">'+ic("plus")+tr("Kuch qo‘shish")+'</button><button id="fDel">'+ic("minus")+tr("Kuchni olib tashlash")+'</button><button id="fPar" class="on">'+tr("Parallelogramm")+'</button></div>'+
 slider("fM",RU?"Масса тела m":"Jism massasi m",.5,20,.5,m,"kg")+
 '<h4>'+(RU?"Готовые случаи":"Tayyor holatlar")+'</h4><div class="chips">'+PRE.map(function(p,i){return '<button data-pre="'+i+'">'+tr(p[0])+'</button>'}).join("")+'</div><p class="note">'+ic("hand")+' '+tr("Strelka uchini suring")+'</p></div></div>';
 var sv=$("#fsv",host),drag=-1;
 function vec(f){var r=f.a*Math.PI/180;return {x:f.m*Math.cos(r),y:f.m*Math.sin(r)}}
 function draw(){var gc=css("--line"),t="",R={x:0,y:0};
  t+='<defs><pattern id="fg" width="32" height="32" patternUnits="userSpaceOnUse" x="'+(CX%32)+'" y="'+(CY%32)+'"><path d="M32 0H0V32" fill="none" stroke="'+gc+'" stroke-width="1"/></pattern></defs><rect width="'+W+'" height="'+H+'" fill="url(#fg)"/>';
  t+='<line x1="0" y1="'+CY+'" x2="'+W+'" y2="'+CY+'" stroke="'+css("--line2")+'" stroke-width="2"/><line x1="'+CX+'" y1="0" x2="'+CX+'" y2="'+H+'" stroke="'+css("--line2")+'" stroke-width="2"/>';
  for(var g=2;g<=20;g+=2)t+='<text x="'+(CX+g*K)+'" y="'+(CY+22)+'" class="lbl" fill="'+css("--muted")+'" text-anchor="middle" opacity=".7">'+(g%4?"":g)+'</text>';
  t+='<text x="'+(W-14)+'" y="'+(CY-10)+'" class="lbl" fill="'+css("--muted")+'" text-anchor="end">x, N</text>';
  F.forEach(function(f){var v=vec(f);R.x+=v.x;R.y+=v.y});
  if(par&&F.length===2){var a=vec(F[0]),b=vec(F[1]),dc=css("--muted");
   t+='<path d="M'+(CX+a.x*K)+' '+(CY-a.y*K)+'L'+(CX+(a.x+b.x)*K)+' '+(CY-(a.y+b.y)*K)+'L'+(CX+b.x*K)+' '+(CY-b.y*K)+'" fill="none" stroke="'+dc+'" stroke-width="2.5" stroke-dasharray="8 8"/>';
   t+='<path d="M'+CX+' '+CY+'L'+(CX+a.x*K)+' '+(CY-a.y*K)+'L'+(CX+(a.x+b.x)*K)+' '+(CY-(a.y+b.y)*K)+'L'+(CX+b.x*K)+' '+(CY-b.y*K)+'Z" fill="#fbbf24" opacity=".07"/>'}
  if(par&&F.length===3){var p=[CX,CY],pts="M"+CX+" "+CY;F.forEach(function(f){var v=vec(f);p=[p[0]+v.x*K,p[1]-v.y*K];pts+="L"+p[0]+" "+p[1]});t+='<path d="'+pts+'" fill="none" stroke="'+css("--muted")+'" stroke-width="2.5" stroke-dasharray="8 8"/>'}
  /* burchak yoyi */
  if(F.length===2){var a1=F[0].a*Math.PI/180,a2=F[1].a*Math.PI/180,rr=58,da=((F[1].a-F[0].a)%360+360)%360,sw=da>180?0:1;
   t+='<path d="M'+(CX+rr*Math.cos(a1))+' '+(CY-rr*Math.sin(a1))+'A'+rr+' '+rr+' 0 0 '+(sw?0:1)+' '+(CX+rr*Math.cos(a2))+' '+(CY-rr*Math.sin(a2))+'" fill="none" stroke="#fbbf24" stroke-width="3"/>';
   var mid=a1+(sw?1:-1)*Math.min(da,360-da)*Math.PI/360;t+='<text x="'+(CX+(rr+24)*Math.cos(mid))+'" y="'+(CY-(rr+24)*Math.sin(mid)+6)+'" class="lblx" fill="#fbbf24" text-anchor="middle">α</text>'}
  /* jism */
  t+='<rect x="'+(CX-34)+'" y="'+(CY-34)+'" width="68" height="68" rx="10" fill="'+css("--panel2")+'" stroke="'+css("--line2")+'" stroke-width="3"/><text x="'+CX+'" y="'+(CY+7)+'" text-anchor="middle" class="lblx" fill="'+css("--text")+'">m</text>';
  F.forEach(function(f,i){var v=vec(f),x=CX+v.x*K,y=CY-v.y*K;t+=arrow(CX,CY,x,y,COL[i],7);
   t+='<circle cx="'+x+'" cy="'+y+'" r="22" fill="'+COL[i]+'" opacity=".18" class="drag" data-h="'+i+'"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="#fff" stroke="'+COL[i]+'" stroke-width="3" pointer-events="none"/>';
   var lx=x+(v.x>=0?18:-18),ly=y-(v.y>=0?18:-24);t+='<text x="'+lx+'" y="'+ly+'" class="lblx" fill="'+COL[i]+'" text-anchor="'+(v.x>=0?"start":"end")+'">F'+(i+1)+' = '+num(f.m)+' N</text>'});
  var Rm=Math.hypot(R.x,R.y);
  if(Rm>.05){t+=arrow(CX,CY,CX+R.x*K,CY-R.y*K,"#fbbf24",8,null,"14 7");t+='<text x="'+(CX+R.x*K+(R.x>=0?16:-16))+'" y="'+(CY-R.y*K+(R.y>=0?-14:30))+'" class="lblx" fill="#fbbf24" text-anchor="'+(R.x>=0?"start":"end")+'" font-weight="800">F = '+num(Rm)+' N</text>'}
  sv.innerHTML=t;
  /* o‘qishlar */
  setRd("fR",num(Rm),"N");var acc=Rm/m;setRd("fAcc",num(acc),"m/s²");
  if(F.length===2){var d=Math.abs(F[0].a-F[1].a)%360;if(d>180)d=360-d;setRd("fA",d+"°");
   $("#fF",host).innerHTML='F = √(F₁² + F₂² + 2F₁F₂·cos α)<br>= √('+num(F[0].m)+'² + '+num(F[1].m)+'² + 2·'+num(F[0].m)+'·'+num(F[1].m)+'·cos '+d+'°) = <b>'+num(Rm)+' N</b>'}
  else{setRd("fA","—");$("#fF",host).innerHTML=F.length===1?'F = F₁ = '+num(F[0].m)+' N':'F⃗ = F⃗₁ + F⃗₂ + F⃗₃ = <b>'+num(Rm)+' N</b>'}
  $("#fMsg",host).innerHTML=Rm<.26?'<div class="sim-msg ok">'+ic("check")+' '+tr("Muvozanat")+': F = 0 → a = 0, v = const</div>':'';
  $("#fList",host).innerHTML=F.map(function(f,i){return '<div class="rd-i"><span style="color:'+COL[i]+'">F'+(i+1)+'</span><b style="color:'+COL[i]+'">'+num(f.m)+'<small>N · '+Math.round(((f.a%360)+360)%360)+'°</small></b></div>'}).join("");
  $("#fAdd",host).disabled=F.length>=3;$("#fDel",host).disabled=F.length<=1}
 function move(e){if(drag<0)return;var p=svgPt(sv,e),dx=(p.x-CX)/K,dy=(CY-p.y)/K,mm=Math.round(Math.hypot(dx,dy)*2)/2,a=Math.round(Math.atan2(dy,dx)*180/Math.PI/5)*5;
  F[drag].m=Math.max(.5,Math.min(21,mm));F[drag].a=(a+360)%360;draw()}
 sv.addEventListener("pointerdown",function(e){var h=e.target.getAttribute&&e.target.getAttribute("data-h");if(h!==null&&h!==undefined){drag=+h;sv.setPointerCapture(e.pointerId);U.tick();e.preventDefault()}});
 sv.addEventListener("pointermove",move);sv.addEventListener("pointerup",function(){drag=-1});sv.addEventListener("pointercancel",function(){drag=-1});
 $("#fAdd",host).onclick=function(){if(F.length<3){F.push({m:6,a:(F[F.length-1].a+120)%360});draw()}};
 $("#fDel",host).onclick=function(){if(F.length>1){F.pop();draw()}};
 $("#fPar",host).onclick=function(){par=!par;this.classList.toggle("on",par);draw()};
 $("#fM",host).oninput=function(){m=+this.value;$("#fMV",host).textContent=num(m)+" kg";draw()};
 $$("[data-pre]",host).forEach(function(b){b.onclick=function(){F=PRE[+b.dataset.pre][1].map(function(f){return {m:f[0],a:f[1]}});U.flip();draw()}});
 draw()};

/* =========================================================
   2) ARQON TORTISH
   ========================================================= */
function kid(x,y,girl,dir,lean){/* dir: -1 chapga tortadi (chap jamoa), 1 o‘ngga */
 var sh=girl?"#fde047":"#38bdf8",pa=girl?"#16a34a":"#334155",hair=girl?"#7c2d12":"#1e293b",skin="#f5c6a5",L=lean*dir;
 return '<g transform="translate('+x+' '+y+') rotate('+(L*-1)+')">'+
  '<path d="M-6 0L'+(-18*dir)+' 46M6 0L'+(-4*dir)+' 48" stroke="'+(girl?"#64748b":pa)+'" stroke-width="9" stroke-linecap="round"/>'+
  '<ellipse cx="'+(-20*dir)+'" cy="50" rx="11" ry="5" fill="#111827"/><ellipse cx="'+(-6*dir)+'" cy="52" rx="11" ry="5" fill="#111827"/>'+
  (girl?'<path d="M-16 -6L16 -6L10 -40L-10 -40Z" fill="'+pa+'"/>':'<rect x="-11" y="-10" width="22" height="14" rx="4" fill="'+pa+'"/>')+
  '<rect x="-12" y="-52" width="24" height="'+(girl?16:44)+'" rx="8" fill="'+sh+'"/>'+(girl?'<rect x="-12" y="-52" width="24" height="16" rx="8" fill="'+sh+'"/>':'')+
  '<path d="M0 -44L'+(24*dir)+' -36" stroke="'+skin+'" stroke-width="7" stroke-linecap="round"/>'+
  '<circle cx="0" cy="-66" r="13" fill="'+skin+'"/><path d="M-13 -68a13 13 0 0126 0'+(girl?'l4 14-6-6':'')+'z" fill="'+hair+'"/>'+(girl?'<circle cx="'+(-12*dir)+'" cy="-66" r="6" fill="'+hair+'"/>':'')+
  '<circle cx="'+(5*dir)+'" cy="-66" r="1.8" fill="#111"/><path d="M'+(2*dir)+' -60q'+(4*dir)+' 3 '+(8*dir)+' 0" stroke="#7c2d12" stroke-width="2" fill="none"/></g>'}
S.tug=function(host,cfg){
 var st={lb:cfg.lb===undefined?2:cfg.lb,lg:cfg.lg||0,rb:cfg.rb||0,rg:cfg.rg===undefined?3:cfg.rg,fb:300,fg:250,pos:0,anim:null};
 var W=1000,H=560;
 host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="tsv" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+
 '<h4>'+tr("Chap jamoa")+'</h4><div class="chips">'+cnt("lb","O‘g‘il bola")+cnt("lg","Qiz bola")+'</div>'+
 '<h4>'+tr("O‘ng jamoa")+'</h4><div class="chips">'+cnt("rb","O‘g‘il bola")+cnt("rg","Qiz bola")+'</div>'+
 slider("tFb",(RU?"Сила мальчика":"O‘g‘il bola kuchi"),100,500,10,st.fb,"N")+slider("tFg",(RU?"Сила девочки":"Qiz bola kuchi"),100,500,10,st.fg,"N")+
 '<div class="rd">'+rd(tr("Chap jamoa"),"tL")+rd(tr("O‘ng jamoa"),"tR")+rd(tr("Natijaviy kuch"),"tN",0,1)+'</div><div id="tMsg"></div>'+
 '<button class="pbtn gold big" id="tGo">'+ic("play")+tr("Tortish")+'</button><button class="pbtn ghost" id="tSw">'+tr("O‘rin almashtirish")+'</button></div></div>';
 function cnt(k,l){return '<span class="cnt" data-c="'+k+'"><button data-d="-1" aria-label="−">'+ic("minus")+'</button><b><i id="c'+k+'"></i> '+tr(l)+'</b><button data-d="1" aria-label="+">'+ic("plus")+'</button></span>'}
 var sv=$("#tsv",host);
 function forces(){return {L:st.lb*st.fb+st.lg*st.fg,R:st.rb*st.fb+st.rg*st.fg}}
 function draw(lean){lean=lean||0;var f=forces(),t="",gy=430,cx=W/2+st.pos;
  t+='<defs><linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs><rect width="'+W+'" height="'+H+'" fill="url(#tsky)"/>';
  t+='<circle cx="860" cy="90" r="46" fill="#fde047" opacity=".9"/><g fill="#fff" opacity=".85"><ellipse cx="200" cy="90" rx="70" ry="22"/><ellipse cx="250" cy="76" rx="44" ry="22"/><ellipse cx="620" cy="130" rx="60" ry="18"/></g>';
  t+='<rect y="'+gy+'" width="'+W+'" height="'+(H-gy)+'" fill="#4ade80"/><rect y="'+gy+'" width="'+W+'" height="10" fill="#22c55e"/>';
  t+='<line x1="'+(W/2)+'" y1="'+(gy-10)+'" x2="'+(W/2)+'" y2="'+(H)+'" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/>';
  var ry=gy-62;t+='<path d="M'+(cx-460)+' '+ry+'L'+(cx+460)+' '+ry+'" stroke="#a16207" stroke-width="8" stroke-linecap="round"/><path d="M'+(cx-460)+' '+ry+'L'+(cx+460)+' '+ry+'" stroke="#facc15" stroke-width="3" stroke-dasharray="6 10"/>';
  t+='<rect x="'+(cx-6)+'" y="'+(ry-30)+'" width="12" height="60" rx="4" fill="#ef4444"/>';
  var left=[],right=[];for(var i=0;i<st.lb;i++)left.push(0);for(i=0;i<st.lg;i++)left.push(1);for(i=0;i<st.rb;i++)right.push(0);for(i=0;i<st.rg;i++)right.push(1);
  left.forEach(function(g,k){t+=kid(cx-110-k*80,gy-8,g,-1,14+lean)});right.forEach(function(g,k){t+=kid(cx+110+k*80,gy-8,g,1,14+lean)});
  var net=f.R-f.L,sc=.35;
  if(f.L)t+=arrow(W/2-30,70,W/2-30-f.L*sc,70,"#0284c7",9)+'<text x="'+(W/2-40-f.L*sc/2)+'" y="56" class="lblx" fill="#0c4a6e" text-anchor="middle">'+f.L+' N</text>';
  if(f.R)t+=arrow(W/2+30,70,W/2+30+f.R*sc,70,"#db2777",9)+'<text x="'+(W/2+40+f.R*sc/2)+'" y="56" class="lblx" fill="#831843" text-anchor="middle">'+f.R+' N</text>';
  if(net)t+=arrow(W/2,120,W/2+net*sc,120,"#f59e0b",10,null,"16 8")+'<text x="'+(W/2+net*sc/2)+'" y="160" class="lblx" fill="#92400e" text-anchor="middle" font-weight="800">F = '+Math.abs(net)+' N</text>';
  sv.innerHTML=t;
  ["lb","lg","rb","rg"].forEach(function(k){var e=$("#c"+k,host);if(e)e.textContent=st[k]});
  setRd("tL",f.L,"N");setRd("tR",f.R,"N");setRd("tN",Math.abs(net)+(net?(net>0?" →":" ←"):""),"N")}
 function result(){var f=forces(),net=f.R-f.L;$("#tMsg",host).innerHTML='<div class="sim-msg '+(net?"ok":"")+'">'+(net===0?tr("Durang")+": "+f.L+" N = "+f.R+" N":(net>0?tr("O‘ng jamoa"):tr("Chap jamoa"))+" "+tr("yutdi")+": "+Math.max(f.L,f.R)+" N − "+Math.min(f.L,f.R)+" N = "+Math.abs(net)+" N")+'</div>'}
 function go(){if(st.anim)return;st.pos=0;var f=forces(),net=f.R-f.L,t0=performance.now(),dur=2600;$("#tMsg",host).innerHTML="";
  (function fr(ts){var p=Math.min(1,(ts-t0)/dur),e=p*p;st.pos=Math.max(-300,Math.min(300,net*.9*e));draw(Math.sin(ts/90)*3);if(p<1&&host.isConnected)st.anim=requestAnimationFrame(fr);else{st.anim=null;result();if(net)U.win();else U.tone(440,.3)}})(t0)}
 $$(".cnt",host).forEach(function(c){$$("[data-d]",c).forEach(function(b){b.onclick=function(){var k=c.dataset.c;st[k]=Math.max(0,Math.min(4,st[k]+(+b.dataset.d)));if(st.lb+st.lg+st.rb+st.rg===0)st[k]=1;st.pos=0;$("#tMsg",host).innerHTML="";draw()}})});
 $("#tFb",host).oninput=function(){st.fb=+this.value;$("#tFbV",host).textContent=st.fb+" N";st.pos=0;draw()};
 $("#tFg",host).oninput=function(){st.fg=+this.value;$("#tFgV",host).textContent=st.fg+" N";st.pos=0;draw()};
 $("#tGo",host).onclick=go;
 $("#tSw",host).onclick=function(){/* bittadan o‘g‘il va qiz o‘rin almashadi */
  if(st.lb>0&&st.rg>0){st.lb--;st.lg++;st.rg--;st.rb++}else if(st.rb>0&&st.lg>0){st.rb--;st.rg++;st.lg--;st.lb++}st.pos=0;$("#tMsg",host).innerHTML="";U.flip();draw()};
 draw();return function(){if(st.anim)cancelAnimationFrame(st.anim)}};

/* =========================================================
   3) MAYATNIKLAR
   ========================================================= */
S.pendulum=function(host,cfg){
 var PL_={Yer:9.81,Oy:1.62,Mars:3.71,Yupiter:24.79};
 var st={mode:cfg.mode||"math",l:1,l2:.5,two:false,g:9.81,gk:"Yer",amp:10,m:.5,k:40,ms:.5,A:.08,t:0,run:true,meas:null,raf:0,last:0,hist:[]};
 host.innerHTML='<div class="sim"><div class="sim-stage"><canvas id="pcv"></canvas></div><div class="sim-side">'+
 '<div class="chips"><button data-pm="math">'+tr("Matematik mayatnik")+'</button><button data-pm="spring">'+tr("Prujinali mayatnik")+'</button></div>'+
 '<div id="pCtl"></div><div class="rd">'+rd(tr("Davr")+" T","pT",0,1)+rd(tr("Chastota")+" ν","pN")+rd(tr("Siklik chastota")+" ω","pW")+'</div><div class="sim-f" id="pF"></div>'+
 '<h4>'+tr("Sekundomer")+'</h4><div class="rd">'+rd(tr("Tebranishlar soni")+" N","pC")+rd(tr("Vaqt")+" t","pS")+rd("T = t / N","pM")+'</div>'+
 '<div class="chips"><button id="pMeas">'+ic("timer")+tr("O‘lchash")+'</button><button id="pRun">'+ic("pause")+tr("Pauza")+'</button></div></div></div>';
 var cv=$("#pcv",host),cx=cv.getContext("2d"),Wd=0,Ht=0,dpr=1;
 function size(){var r=cv.getBoundingClientRect();dpr=window.devicePixelRatio||1;Wd=r.width;Ht=r.height;cv.width=Wd*dpr;cv.height=Ht*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
 function omega(){return st.mode==="math"?Math.sqrt(st.g/st.l):Math.sqrt(st.k/st.ms)}
 function ctl(){var c=$("#pCtl",host);
  if(st.mode==="math")c.innerHTML=slider("pL",tr("Uzunlik")+" l",.1,2.5,.05,st.l,"m")+'<h4>'+tr("Sayyora")+' (g)</h4><div class="chips">'+Object.keys(PL_).map(function(k){return '<button data-g="'+k+'" class="'+(st.gk===k?"on":"")+'">'+tr(k)+' '+num(PL_[k])+'</button>'}).join("")+'</div>'+
   slider("pA",tr("Amplituda")+" α₀",2,20,1,st.amp,"°")+slider("pMs",tr("Massa")+" m",.1,2,.1,st.m,"kg")+'<label class="team-sw"><input type="checkbox" id="p2"'+(st.two?" checked":"")+'><span></span>'+tr("Ikkinchi mayatnik")+'</label>'+(st.two?slider("pL2",tr("Uzunlik")+" l₂",.1,2.5,.05,st.l2,"m"):"");
  else c.innerHTML=slider("pK",tr("Bikrlik")+" k",10,200,5,st.k,"N/m")+slider("pMs2",tr("Massa")+" m",.1,2,.05,st.ms,"kg")+slider("pAs",tr("Amplituda")+" A",2,12,1,Math.round(st.A*100),"cm");
  function bind(id,k,unit,f){var e=$("#"+id,host);if(!e)return;e.oninput=function(){st[k]=+e.value;$("#"+id+"V",host).textContent=(f?f(st[k]):num(st[k]))+" "+unit;reset()}}
  bind("pL","l","m");bind("pL2","l2","m");bind("pA","amp","°");bind("pMs","m","kg");bind("pK","k","N/m");bind("pMs2","ms","kg");var pa=$("#pAs",host);if(pa)pa.oninput=function(){st.A=+pa.value/100;$("#pAsV",host).textContent=pa.value+" cm";reset()};
  $$("[data-g]",c).forEach(function(b){b.onclick=function(){st.gk=b.dataset.g;st.g=PL_[st.gk];ctl();reset()}});
  var two=$("#p2",host);if(two)two.onchange=function(){st.two=two.checked;ctl();reset()};
  $$("[data-pm]",host).forEach(function(b){b.classList.toggle("on",b.dataset.pm===st.mode)});info()}
 function info(){var w=omega(),T=2*Math.PI/w;setRd("pT",num(T),"s");setRd("pN",num(1/T),"Hz");setRd("pW",num(w),"rad/s");
  $("#pF",host).innerHTML=st.mode==="math"?'T = 2π√(l/g) = 2π√('+num(st.l)+' / '+num(st.g)+') = <b>'+num(T)+' s</b>'+(st.two?'<br>T₂ = 2π√('+num(st.l2)+' / '+num(st.g)+') = <b>'+num(2*Math.PI*Math.sqrt(st.l2/st.g))+' s</b>':'')
   :'T = 2π√(m/k) = 2π√('+num(st.ms)+' / '+num(st.k)+') = <b>'+num(T)+' s</b>'}
 function reset(){st.t=0;st.hist=[];st.meas=null;mUI();info()}
 function mUI(){var m=st.meas;setRd("pC",m?Math.floor(m.n):"0");setRd("pS",m?num(m.el,1):"0","s");setRd("pM",m&&m.n>=1?num(m.el/Math.floor(m.n)):"—",m&&m.n>=1?"s":"");$("#pMeas",host).innerHTML=ic("timer")+tr(m&&m.on?"To‘xtatish":"O‘lchash")}
 function frame(ts){if(!host.isConnected)return;var dt=st.last?Math.min(.05,(ts-st.last)/1000):0;st.last=ts;if(st.run){st.t+=dt;if(st.meas&&st.meas.on){st.meas.el+=dt;st.meas.n=st.meas.el*omega()/(2*Math.PI);if(Math.floor(st.meas.n)!==st.meas.c){st.meas.c=Math.floor(st.meas.n);U.tick()}mUI()}}
  draw();st.raf=requestAnimationFrame(frame)}
 function draw(){if(!Wd)size();var w=Wd,h=Ht,gH=h*.24,top=34,ppm=(h-gH-top-60)/2.6,mx=st.two?w*.36:w*.5,dark=document.documentElement.getAttribute("data-theme")!=="light";
  cx.clearRect(0,0,w,h);var txt=dark?"#e8eefb":"#0c1838",mut=dark?"rgba(154,171,201,.8)":"rgba(86,104,140,.8)",ln=dark?"rgba(148,178,230,.16)":"rgba(30,58,110,.13)";
  cx.strokeStyle=ln;cx.lineWidth=1;for(var gx=0;gx<w;gx+=40){cx.beginPath();cx.moveTo(gx,0);cx.lineTo(gx,h-gH);cx.stroke()}for(var gy=0;gy<h-gH;gy+=40){cx.beginPath();cx.moveTo(0,gy);cx.lineTo(w,gy);cx.stroke()}
  cx.fillStyle=mut;cx.fillRect(mx-120,top-12,240,12);var w0=omega(),x;
  if(st.mode==="math"){[[st.l,mx,"#22d3ee",st.amp],[st.l2,w*.68,"#f472b6",st.amp]].slice(0,st.two?2:1).forEach(function(p,i){var om=Math.sqrt(st.g/p[0]),th=p[3]*Math.PI/180*Math.cos(om*st.t),L=p[0]*ppm,px=(i?p[1]:mx),bx=px+L*Math.sin(th),by=top+L*Math.cos(th);
    if(i){cx.fillStyle=mut;cx.fillRect(px-80,top-12,160,12)}
    cx.setLineDash([6,8]);cx.strokeStyle=mut;cx.beginPath();cx.moveTo(px,top);cx.lineTo(px,top+L+30);cx.stroke();cx.setLineDash([]);
    cx.strokeStyle=txt;cx.lineWidth=3;cx.beginPath();cx.moveTo(px,top);cx.lineTo(bx,by);cx.stroke();
    var r=12+Math.cbrt(st.m)*12;var gr=cx.createRadialGradient(bx-r*.35,by-r*.35,r*.2,bx,by,r);gr.addColorStop(0,"#fff");gr.addColorStop(1,p[2]);cx.fillStyle=gr;cx.beginPath();cx.arc(bx,by,r,0,7);cx.fill();
    cx.fillStyle=p[2];cx.font="700 15px JetBrains Mono";cx.textAlign="center";cx.fillText((i?"l₂ = ":"l = ")+num(p[0])+" m",px,top+L+r+28);
    if(!i)x=th/(p[3]*Math.PI/180)})}
  else{var eq=top+(h-gH-top)*.5,bl=36+Math.cbrt(st.ms)*22,y=eq+st.A/.12*120*Math.cos(w0*st.t);
   var coils=14,sx=mx;cx.strokeStyle=txt;cx.lineWidth=3;cx.beginPath();cx.moveTo(sx,top);for(var c=0;c<=coils;c++){var yy=top+20+(y-bl/2-top-30)*c/coils;cx.lineTo(sx+(c%2?18:-18)*(c===0||c===coils?0:1),yy)}cx.lineTo(sx,y-bl/2);cx.stroke();
   cx.fillStyle="#a78bfa";cx.fillRect(sx-bl/2,y-bl/2,bl,bl);cx.fillStyle="#fff";cx.font="700 16px JetBrains Mono";cx.textAlign="center";cx.fillText(num(st.ms)+" kg",sx,y+6);
   cx.setLineDash([6,8]);cx.strokeStyle="#fbbf24";cx.beginPath();cx.moveTo(sx-110,eq);cx.lineTo(sx+110,eq);cx.stroke();cx.setLineDash([]);cx.fillStyle="#fbbf24";cx.textAlign="left";cx.fillText("x = 0",sx+116,eq+5);
   x=Math.cos(w0*st.t)}
  /* grafik */
  var g0=h-gH;cx.fillStyle=dark?"rgba(6,12,29,.6)":"rgba(255,255,255,.7)";cx.fillRect(0,g0,w,gH);cx.strokeStyle=mut;cx.lineWidth=1;cx.beginPath();cx.moveTo(40,g0+gH/2);cx.lineTo(w-10,g0+gH/2);cx.stroke();
  cx.fillStyle=mut;cx.font="600 13px JetBrains Mono";cx.textAlign="left";cx.fillText(tr("Siljish grafigi")+"  x(t) = A·cos(ωt)",44,g0+18);
  if(st.run){st.hist.push([st.t,x]);while(st.hist.length&&st.hist[0][0]<st.t-6)st.hist.shift()}
  cx.strokeStyle="#22d3ee";cx.lineWidth=3;cx.beginPath();st.hist.forEach(function(p,i){var px=40+(p[0]-(st.t-6))/6*(w-60),py=g0+gH/2-p[1]*(gH*.36);if(i)cx.lineTo(px,py);else cx.moveTo(px,py)});cx.stroke()}
 $$("[data-pm]",host).forEach(function(b){b.onclick=function(){st.mode=b.dataset.pm;ctl();reset()}});
 $("#pMeas",host).onclick=function(){if(st.meas&&st.meas.on){st.meas.on=false;U.ok()}else{st.meas={on:true,el:0,n:0,c:0};st.t=0;st.hist=[]}mUI()};
 $("#pRun",host).onclick=function(){st.run=!st.run;this.innerHTML=ic(st.run?"pause":"play")+tr(st.run?"Pauza":"Start")};
 var ro=window.ResizeObserver?new ResizeObserver(function(){size()}):null;if(ro)ro.observe(cv);
 ctl();mUI();st.raf=requestAnimationFrame(frame);
 return function(){cancelAnimationFrame(st.raf);if(ro)ro.disconnect()}};

/* =========================================================
   4) TO‘LIQ ZANJIR (Om qonuni)
   ========================================================= */
S.circuit=function(host,cfg){
 var st={E:cfg.E||4.5,r:cfg.r||1,R:cfg.R||8,on:true,off:0,raf:0,last:0};
 var W=1000,H=660;
 host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="csv" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+
 slider("cE",tr("EYK")+" ℰ",1.5,12,.5,st.E,"V")+slider("cr",tr("Ichki qarshilik")+" r",0,5,.1,st.r,"Ω")+slider("cR",tr("Tashqi qarshilik")+" R",0,30,.5,st.R,"Ω")+
 '<div class="chips"><button id="cSw" class="on">'+tr("Kalit")+': '+tr("Yoqish")+'</button><button id="cSc">⚡ '+tr("Qisqa tutashuv")+'</button></div>'+
 '<div class="rd">'+rd(tr("Tok kuchi")+" I","cI",0,1)+rd(tr("Kuchlanish")+" U = IR","cU")+rd("U<sub>r</sub> = Ir","cUr")+rd(tr("Quvvat")+" P = I²R","cP")+'</div><div class="sim-f" id="cF"></div><div id="cMsg"></div>'+
 '<h4>'+tr("Kuchlanishlar yig‘indisi")+': ℰ = U + U<sub>r</sub></h4><div class="ebar" id="cBar"></div>'+
 '<h4>'+tr("Volt-amper grafik")+' U(I)</h4><svg id="cG" viewBox="0 0 320 200" style="width:100%;height:auto;background:var(--bg2);border-radius:12px"></svg></div></div>';
 var sv=$("#csv",host);
 function I(){if(!st.on)return 0;return st.E/(st.R+st.r||1e-9)}
 function draw(){var i=I(),U_=i*st.R,Ur=i*st.r,P=i*i*st.R,sc=st.on&&st.R===0,txt=css("--text"),mut=css("--muted"),wc=sc?"#ef4444":txt,isc=st.r?st.E/st.r:Infinity;
  var t='<defs><radialGradient id="glow"><stop offset="0" stop-color="#fde68a" stop-opacity="1"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs>';
  /* simlar: to‘rtburchak zanjir */
  var path="M220 180H780V480H220Z";t+='<path d="'+path+'" fill="none" stroke="'+wc+'" stroke-width="7" stroke-linejoin="round"/>';
  if(i>0)t+='<path id="cflow" d="M220 300V180H780V480H220V300" fill="none" stroke="#22d3ee" stroke-width="5" stroke-dasharray="3 26" stroke-linecap="round" stroke-dashoffset="'+st.off+'"/>';
  /* manba (chap tomonda) */
  t+='<rect x="140" y="250" width="160" height="140" rx="16" fill="'+css("--panel")+'" stroke="'+mut+'" stroke-width="2.5" stroke-dasharray="9 7"/>';
  t+='<line x1="180" y1="300" x2="260" y2="300" stroke="'+txt+'" stroke-width="7"/><line x1="200" y1="322" x2="240" y2="322" stroke="'+txt+'" stroke-width="12"/><text x="160" y="292" class="lbl" fill="#ef4444">+</text><text x="160" y="342" class="lbl" fill="#3b82f6">−</text>';
  t+='<rect x="205" y="345" width="30" height="34" fill="none" stroke="#f472b6" stroke-width="3"/><text x="252" y="370" class="lblx" fill="#f472b6">r</text><text x="236" y="238" class="lblx" fill="'+txt+'">ℰ = '+num(st.E)+' V</text>';
  t+='<rect x="210" y="180" width="20" height="70" fill="'+css("--bg2")+'"/><rect x="210" y="390" width="20" height="90" fill="'+css("--bg2")+'"/><path d="M220 180V250M220 390V480" stroke="'+wc+'" stroke-width="7"/>';
  /* ampermetr */
  t+='<circle cx="420" cy="180" r="40" fill="'+css("--panel")+'" stroke="#22d3ee" stroke-width="5"/><text x="420" y="192" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="34" fill="#22d3ee">A</text><text x="420" y="122" text-anchor="middle" class="lbl" fill="#22d3ee" font-size="20">'+num(i)+' A</text>';
  /* kalit */
  t+='<rect x="530" y="160" width="100" height="40" fill="'+css("--bg2")+'"/><circle cx="540" cy="180" r="8" fill="'+txt+'"/><circle cx="620" cy="180" r="8" fill="'+txt+'"/><line x1="540" y1="180" x2="'+(st.on?620:606)+'" y2="'+(st.on?180:132)+'" stroke="'+txt+'" stroke-width="7" stroke-linecap="round" id="cKey" class="drag"/><rect x="525" y="120" width="110" height="80" fill="transparent" data-key="1" class="drag"/>';
  /* lampa */
  var br=sc?0:Math.min(1,P/Math.max(2,st.E*st.E/(4*Math.max(st.r,.5))));t+='<circle cx="780" cy="300" r="'+(60+br*90)+'" fill="url(#glow)" opacity="'+br+'"/><rect x="760" y="260" width="40" height="80" fill="'+css("--bg2")+'"/><circle cx="780" cy="300" r="38" fill="'+(br>.05?"#fde68a":css("--panel"))+'" fill-opacity="'+(.25+br*.75)+'" stroke="'+txt+'" stroke-width="5"/><path d="M753 273L807 327M807 273L753 327" stroke="'+txt+'" stroke-width="4"/>';
  /* reostat (R) */
  t+='<rect x="745" y="370" width="70" height="40" fill="'+css("--bg2")+'"/><rect x="755" y="360" width="50" height="90" rx="4" fill="'+css("--panel")+'" stroke="#fbbf24" stroke-width="5"/><path d="M730 '+(450-st.R/30*80)+'L770 '+(420-st.R/30*50)+'" stroke="#fbbf24" stroke-width="4"/><text x="830" y="412" class="lblx" fill="#fbbf24">R = '+num(st.R)+' Ω</text>';
  /* voltmetr — manba qutblarida */
  t+='<path d="M220 200H90V440H220" fill="none" stroke="#a78bfa" stroke-width="4" stroke-dasharray="2 0"/><circle cx="90" cy="320" r="40" fill="'+css("--panel")+'" stroke="#a78bfa" stroke-width="5"/><text x="90" y="332" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="34" fill="#a78bfa">V</text><text x="90" y="392" text-anchor="middle" class="lbl" fill="#a78bfa" font-size="20">'+num(st.on?U_:st.E)+' V</text>';
  if(sc)t+='<g class="spark"><path d="M770 470l20-30 0 20 20-30" stroke="#fde047" stroke-width="5" fill="none"/><path d="M480 470l-15-26 10 4-6-22" stroke="#fde047" stroke-width="5" fill="none"/></g>';
  sv.innerHTML=t;
  setRd("cI",num(i),"A");setRd("cU",num(U_),"V");setRd("cUr",num(Ur),"V");setRd("cP",num(P),"W");
  $("#cF",host).innerHTML='I = <span class="fr"><i>ℰ</i><i>R + r</i></span> = <span class="fr"><i>'+num(st.E)+'</i><i>'+num(st.R)+' + '+num(st.r)+'</i></span> = <b>'+num(i)+' A</b>';
  $("#cMsg",host).innerHTML=!st.on?'<div class="sim-msg">'+tr("Zanjir ochiq — tok yo‘q")+' · U = ℰ</div>':sc?'<div class="sim-msg warn">'+tr("Diqqat! Qisqa tutashuv — tok juda katta!")+' I = ℰ/r = '+(isFinite(isc)?num(isc)+" A":"∞")+'</div>':'';
  var tot=st.E||1;$("#cBar",host).innerHTML='<div style="display:flex;height:2.4rem;border-radius:10px;overflow:hidden;font:700 .85rem var(--f-m)"><div style="flex:'+(st.on?U_:st.E)/tot+';background:#fbbf24;color:#1b1200;display:grid;place-items:center">U = '+num(st.on?U_:st.E)+'</div><div style="flex:'+(st.on?Ur:0)/tot+';background:#f472b6;color:#2a0616;display:grid;place-items:center;overflow:hidden">'+(st.on&&Ur/tot>.12?"Ir = "+num(Ur):"")+'</div></div>';
  /* U(I) grafik */
  var g=$("#cG",host),Im=isFinite(isc)?isc:st.E/.1,xs=function(v){return 30+v/Im*270},ys=function(v){return 180-v/st.E*150};
  g.innerHTML='<path d="M30 10V180H310" stroke="'+mut+'" fill="none" stroke-width="2"/><text x="34" y="20" font-size="13" fill="'+mut+'">U</text><text x="300" y="196" font-size="13" fill="'+mut+'">I</text>'+
   '<line x1="'+xs(0)+'" y1="'+ys(st.E)+'" x2="'+xs(Im)+'" y2="'+ys(0)+'" stroke="#a78bfa" stroke-width="3"/><text x="36" y="'+(ys(st.E)-6)+'" font-size="13" fill="#a78bfa">ℰ</text><text x="'+(xs(Im)-8)+'" y="174" font-size="12" fill="#ef4444">I<tspan font-size="9">q.t</tspan></text>'+
   (st.on?'<circle cx="'+xs(i)+'" cy="'+ys(U_)+'" r="7" fill="#fbbf24"/>':'')}
 function frame(ts){if(!host.isConnected)return;var dt=st.last?(ts-st.last)/1000:0;st.last=ts;var i=I();st.off-=dt*Math.min(400,i*60);var f=$("#cflow",host);if(f)f.setAttribute("stroke-dashoffset",st.off);st.raf=requestAnimationFrame(frame)}
 function bind(id,k,unit){var e=$("#"+id,host);e.oninput=function(){st[k]=+e.value;$("#"+id+"V",host).textContent=num(st[k])+" "+unit;draw();if(k==="R"&&st[k]===0&&st.on)U.no()}}
 bind("cE","E","V");bind("cr","r","Ω");bind("cR","R","Ω");
 function key(){st.on=!st.on;U.tick();$("#cSw",host).classList.toggle("on",st.on);$("#cSw",host).textContent=tr("Kalit")+": "+tr(st.on?"Yoqish":"O‘chirish");draw()}
 $("#cSw",host).onclick=key;sv.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-key]"))key()});
 $("#cSc",host).onclick=function(){st.R=0;$("#cR",host).value=0;$("#cRV",host).textContent="0 Ω";if(!st.on)key();else draw();U.no()};
 draw();st.raf=requestAnimationFrame(frame);return function(){cancelAnimationFrame(st.raf)}};
})();
