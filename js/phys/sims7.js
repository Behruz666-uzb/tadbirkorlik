/* =========================================================
   Fizika simulyatorlari (7-qism) — 8-sinf, I bob: elektr zaryad va elektr maydon
     rub      — jismlarni ishqalab zaryadlash, elektroskop, induksiya orqali zaryadlash
     coulomb  — Kulon qonuni: ikki zaryadning o‘zaro ta’sir kuchi
     cond     — o‘tkazgichda zaryadlarning taqsimlanishi (shar, uchli jism, Faradey qafasi)
     storm    — chaqmoq va yashinqaytargich
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,RU=PL.ru,num=U.num,S=PH.SIMS;
function L(u,r){return RU?r:u}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#22d3ee"}
function arrow(x1,y1,x2,y2,col,w){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<3)return "";w=w||6;var ux=dx/l,uy=dy/l,h=Math.min(24,l*.45),hw=h*.55,bx=x2-ux*h,by=y2-uy*h;
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/><path d="M'+x2+' '+y2+'L'+(bx-uy*hw)+' '+(by+ux*hw)+'L'+(bx+uy*hw)+' '+(by-ux*hw)+'Z" fill="'+col+'"/>'}
function lab(x,y,t,col,anchor,size){return '<text x="'+x+'" y="'+y+'" class="lblx" fill="'+col+'"'+(anchor?' text-anchor="'+anchor+'"':'')+' style="font-size:'+(size||26)+'px" paint-order="stroke" stroke="'+css("--bg2")+'" stroke-width="6" stroke-linejoin="round">'+t+'</text>'}
function slider(id,label,min,max,step,val,unit){return '<div class="sl"><label for="'+id+'">'+label+' <b id="'+id+'V">'+num(val)+' '+unit+'</b></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function rd(lbl,id,hl){return '<div class="rd-i'+(hl?" hl":"")+'"><span>'+lbl+'</span><b id="'+id+'">—</b></div>'}
function setRd(host,id,v,unit){var e=$("#"+id,host);if(e)e.innerHTML=v+(unit?'<small>'+unit+'</small>':'')}
function bindS(host,id,unit,fn){var s=$("#"+id,host);if(!s)return;s.oninput=function(){$("#"+id+"V",host).textContent=num(+s.value)+" "+unit;fn(+s.value)}}
function chips(name,list,cur){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(i===cur?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function svgPt(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0}}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
function sci(x,u){if(!isFinite(x))return "∞";if(x===0)return "0"+(u?" "+u:"");var e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<4)return num(+x.toPrecision(3))+(u?" "+u:"");var m=x/Math.pow(10,e);return num(+m.toFixed(2))+"·10<sup>"+e+"</sup>"+(u?" "+u:"")}
var CP="#fb7185",CN="#60a5fa",CE="#fbbf24",CG="#4ade80";
function chg(x,y,s,r){r=r||11;return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(s>0?CP:CN)+'"/><path d="M'+(x-r*.5)+' '+y+'H'+(x+r*.5)+(s>0?'M'+x+' '+(y-r*.5)+'V'+(y+r*.5):'')+'" stroke="#fff" stroke-width="2.6"/></g>'}
function rnd(a){var s=a||1;return function(){s=(s*9301+49297)%233280;return s/233280}}

/* =========================================================
   1) ISHQALASH, ELEKTROSKOP, INDUKSIYA
   ========================================================= */
S.rub=function(host,cfg){
 var st={mode:cfg.mode||0,rod:0,cloth:0,mat:0,rx:330,ry:250,drag:false,last:null,rubbed:0,leaf:0,es:0,touch:false,bits:null,ind:{sep:false,near:false,a:0,b:0},t:0};
 var MATS=[[L("Ebonit + mo‘yna","Эбонит + мех"),-1,"#1f2937",L("mo‘yna","мех"),"#a16207"],[L("Shisha + shoyi","Стекло + шёлк"),1,"#bae6fd",L("shoyi","шёлк"),"#f9a8d4"],[L("Plastik taroq + soch","Пластиковая расчёска + волосы"),-1,"#7c3aed",L("soch","волосы"),"#78350f"]];
 var sv=shell(host,chips("rm",[L("Ishqalash","Трение"),L("Elektroskop","Электроскоп"),L("Ta’sir orqali (induksiya)","Через влияние (индукция)")],st.mode)+'<div id="rX"></div>'+
  '<div class="rd">'+rd(L("Tayoqcha zaryadi","Заряд палочки"),"rQ",1)+rd(L("Ko‘chgan elektronlar","Перешло электронов"),"rN")+'</div><p class="note" id="rNt"></p>','rsv');
 var R=rnd(7);function bits(){var a=[];for(var i=0;i<14;i++)a.push({x:560+R()*300,y:520+R()*70,vy:0,up:false,a:R()*6});return a}st.bits=bits();
 function ui(){var h="";
  if(st.mode===0)h=chips("rmt",MATS.map(function(m){return m[0]}),st.mat)+'<div class="chips"><button id="rRs">↺ '+L("Qaytadan","Заново")+'</button></div>';
  else if(st.mode===1)h='<div class="chips"><button id="rCh">'+L("Tayoqchani ishqalash","Натереть палочку")+'</button><button id="rTo">'+L("Sharchaga tekkizish","Коснуться шарика")+'</button><button id="rGr">⏚ '+L("Qo‘l bilan tegish (yerga ulash)","Коснуться рукой (заземлить)")+'</button></div>';
  else h='<div class="chips"><button id="rNr">'+L("Tayoqchani yaqinlashtirish","Поднести палочку")+'</button><button id="rSp">'+L("Sharlarni ajratish","Раздвинуть шары")+'</button><button id="rIr">↺ '+L("Qaytadan","Заново")+'</button></div>';
  $("#rX",host).innerHTML=h;
  bindC(host,"rmt",function(i){st.mat=i;st.rod=0;st.cloth=0;st.rubbed=0;st.bits=bits()});
  var b;if(b=$("#rRs",host))b.onclick=function(){st.rod=0;st.cloth=0;st.rubbed=0;st.bits=bits();st.rx=330;st.ry=250};
  if(b=$("#rCh",host))b.onclick=function(){st.rod=-12;U.tick()};
  if(b=$("#rTo",host))b.onclick=function(){if(!st.rod){U.toast(L("Avval tayoqchani ishqalang","Сначала натрите палочку"));return}var tot=st.rod+st.es;st.es=Math.round(tot/3);st.rod=tot-st.es;U.tick()};
  if(b=$("#rGr",host))b.onclick=function(){st.es=0;U.tick()};
  if(b=$("#rNr",host))b.onclick=function(){st.ind.near=!st.ind.near;b.classList.toggle("on",st.ind.near)};
  if(b=$("#rSp",host))b.onclick=function(){st.ind.sep=!st.ind.sep;if(st.ind.sep&&st.ind.near){st.ind.a=6;st.ind.b=-6}else if(!st.ind.sep){st.ind.a=0;st.ind.b=0}};
  if(b=$("#rIr",host))b.onclick=function(){st.ind={sep:false,near:false,a:0,b:0};ui()};
  $("#rNt",host).innerHTML=[L("Tayoqchani sichqoncha bilan matoga ishqalang (u yoqdan-bu yoqqa sudrang). Elektronlar bir jismdan ikkinchisiga o‘tadi: ikkala jism teng miqdorda, ammo qarama-qarshi ishorali zaryadlanadi. So‘ng tayoqchani qog‘oz bo‘lakchalariga yaqinlashtiring.","Натирайте палочку о ткань мышью (водите туда-сюда). Электроны переходят с одного тела на другое: оба тела заряжаются одинаково по величине, но противоположно по знаку. Затем поднесите палочку к кусочкам бумаги."),
   L("Zaryadlangan tayoqchani sharchaga yaqinlashtiring (sudrang) — tegmasa ham yaproqchalar ochiladi. Tekkizsangiz zaryadning bir qismi elektroskopga o‘tadi va tayoqcha olib ketilganda ham yaproqchalar ochiq qoladi. Zaryad qancha katta bo‘lsa — burchak shuncha katta.","Поднесите заряженную палочку к шарику (тащите) — листочки расходятся даже без касания. При касании часть заряда переходит на электроскоп, и листочки остаются раскрытыми после удаления палочки. Чем больше заряд — тем больше угол."),
   L("Ikki metall shar bir-biriga tegib turibdi. Manfiy tayoqcha yaqinlashtirilsa, erkin elektronlar uzoqdagi sharga qochadi. Tayoqcha turganda sharlarni ajratsak — yaqin shar musbat, uzoq shar manfiy zaryadlanib qoladi. Bu — ta’sir orqali (induksiya bilan) zaryadlash.","Два металлических шара касаются друг друга. При поднесении отрицательной палочки свободные электроны уходят на дальний шар. Если, не убирая палочку, раздвинуть шары — ближний шар окажется заряжен положительно, дальний — отрицательно. Это электризация через влияние (индукция).")][st.mode]}
 function rodSvg(x,y,q,col){var t='<g transform="translate('+x+' '+y+') rotate(-18)"><rect x="-150" y="-16" width="300" height="32" rx="14" fill="'+col+'" stroke="'+css("--text")+'" stroke-width="2"/>';
  var n=Math.min(12,Math.abs(q));for(var i=0;i<n;i++)t+=chg(110-i*20,0,q,8);return t+'</g>'}
 function draw(dt){st.t+=dt;var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',M=MATS[st.mat],q=st.rod;
  if(st.mode===0){/* mato */t+='<path d="M140 390Q310 350 480 390L470 480Q310 450 150 480Z" fill="'+M[4]+'" opacity=".9"/>'+lab(310,515,M[3],css("--muted"),"middle",20);
   var cn=Math.min(12,Math.abs(st.cloth));for(var i=0;i<cn;i++)t+=chg(170+i*25,430,-M[1]*1,8);
   /* qog‘ozlar */st.bits.forEach(function(b){var dx=st.rx-b.x,dy=st.ry-b.y,d=Math.hypot(dx,dy);if(Math.abs(q)>=4&&d<230){b.up=true}if(b.up&&Math.abs(q)>=4){b.x+=dx*dt*3;b.y+=dy*dt*3;if(d<40){b.x=st.rx+Math.cos(b.a)*30;b.y=st.ry+Math.sin(b.a)*14}}else{b.up=false;b.y+=(590-b.y)*dt*2}
    t+='<rect x="'+(b.x-11)+'" y="'+(b.y-7)+'" width="22" height="14" fill="#f8fafc" transform="rotate('+(b.a*40)+' '+b.x+' '+b.y+')"/>'});
   t+=lab(710,505,L("qog‘oz bo‘lakchalari","кусочки бумаги"),css("--muted"),"middle",18);
   t+=rodSvg(st.rx,st.ry,q*1,M[2]);if(!st.rubbed)t+=lab(500,120,L("Tayoqchani matoga sudrab ishqalang ↔","Водите палочкой по ткани ↔"),CE,"middle",28)}
  else if(st.mode===1){var Q=st.es,near=Math.max(0,1-Math.hypot(st.rx-640,st.ry-250)/300),ind=q*near*.6,eff=Math.abs(Q+ind),ang=Math.min(70,eff*7);
   t+='<rect x="520" y="300" width="240" height="300" rx="20" fill="none" stroke="'+tc+'" stroke-width="5"/><circle cx="640" cy="450" r="120" fill="'+css("--panel")+'" opacity=".5"/><line x1="640" y1="200" x2="640" y2="440" stroke="#94a3b8" stroke-width="8"/><circle cx="640" cy="190" r="30" fill="#cbd5e1" stroke="'+tc+'" stroke-width="3"/>';
   t+='<g transform="translate(640 440)"><path d="M0 0L'+(-90*Math.sin(ang*Math.PI/180))+' '+(90*Math.cos(ang*Math.PI/180))+'" stroke="#fbbf24" stroke-width="10" stroke-linecap="round"/><path d="M0 0L'+(90*Math.sin(ang*Math.PI/180))+' '+(90*Math.cos(ang*Math.PI/180))+'" stroke="#fbbf24" stroke-width="10" stroke-linecap="round"/></g>';
   var sq=Q+ind;for(var i=0;i<Math.min(8,Math.round(Math.abs(sq)));i++)t+=chg(610+(i%4)*20,175+Math.floor(i/4)*24,(near>.2?-Math.sign(q):Math.sign(sq))||1,7);
   t+='<path d="M560 600L520 660M720 600L760 660" stroke="'+tc+'" stroke-width="5"/>'+lab(640,690,L("elektroskop","электроскоп"),css("--muted"),"middle",20)+lab(820,520,num(Math.round(ang*2))+"°",CE,null,26);
   t+=rodSvg(st.rx,st.ry,q,"#1f2937")}
  else{var I=st.ind,sepx=I.sep?70:0,near2=I.near;var ax=520-sepx,bx=680+sepx;
   t+='<path d="M'+ax+' 470V600M'+bx+' 470V600" stroke="#94a3b8" stroke-width="8"/><path d="M'+(ax-40)+' 600H'+(ax+40)+'M'+(bx-40)+' 600H'+(bx+40)+'" stroke="'+tc+'" stroke-width="6"/>';
   t+='<circle cx="'+ax+'" cy="380" r="80" fill="#cbd5e1" stroke="'+tc+'" stroke-width="3"/><circle cx="'+bx+'" cy="380" r="80" fill="#cbd5e1" stroke="'+tc+'" stroke-width="3"/>';
   var qa=I.a,qb=I.b;if(!I.sep&&near2){qa=6;qb=-6}
   for(var i=0;i<Math.abs(qa);i++)t+=chg(ax-60+(i%2)*18,330+Math.floor(i/2)*32,Math.sign(qa),9);
   for(var j=0;j<Math.abs(qb);j++)t+=chg(bx+42+(j%2)*18,330+Math.floor(j/2)*32,Math.sign(qb),9);
   if(near2)t+=rodSvg(250,250,-12,"#1f2937");
   t+=lab(ax,290,qa>0?"+":qa<0?"−":"0",qa>0?CP:qa<0?CN:css("--muted"),"middle",34)+lab(bx,290,qb>0?"+":qb<0?"−":"0",qb>0?CP:qb<0?CN:css("--muted"),"middle",34);
   q=near2?-12:0}
  var SC=st.mode===1?1.08:1.3;sv.innerHTML='<g transform="translate(500 350) scale('+SC+') translate(-500 -350)">'+t+'</g>';
  var shown=st.mode===2?(st.ind.sep&&st.ind.a?"+ / −":"0"):(q===0?"0":(q>0?"+":"−")+num(Math.abs(q))+"·10<sup>−9</sup>");setRd(host,"rQ",shown,st.mode===2?"":"C");
  setRd(host,"rN",st.mode===2?"—":sci(Math.abs(q)*1e-9/1.6e-19),"")}
 function P(e){var p=svgPt(sv,e),k=st.mode===1?1.08:1.3;return {x:(p.x-500)/k+500,y:(p.y-350)/k+350}}
 sv.addEventListener("pointerdown",function(e){var p=P(e);if(Math.hypot(p.x-st.rx,p.y-st.ry)<170){st.drag=true;st.last=p;sv.setPointerCapture(e.pointerId)}});
 sv.addEventListener("pointermove",function(e){if(!st.drag)return;var p=P(e),dx=p.x-st.last.x;st.rx=Math.max(160,Math.min(880,st.rx+dx));st.ry=Math.max(120,Math.min(620,st.ry+(p.y-st.last.y)));st.last=p;
  if(st.mode===0&&st.ry>350&&st.ry<490&&st.rx<520&&Math.abs(dx)>4){st.rubbed+=Math.abs(dx);if(st.rubbed>120&&Math.abs(st.rod)<12){st.rubbed=0;st.rod+=MATS[st.mat][1];st.cloth-=MATS[st.mat][1];U.tone(700+Math.abs(st.rod)*30,.03,"triangle",0,.04)}}});
 sv.addEventListener("pointerup",function(){st.drag=false});
 bindC(host,"rm",function(i){st.mode=i;st.rx=i===1?250:330;st.ry=250;st.rod=0;st.es=0;ui()});ui();
 return loop(function(dt){draw(dt)})};

/* =========================================================
   2) KULON QONUNI
   ========================================================= */
S.coulomb=function(host,cfg){
 var st={q1:cfg.q1||4,q2:cfg.q2||-2,r:cfg.r||30,eps:0,drag:false};
 var E=[[L("Vakuum (havo)","Вакуум (воздух)"),1],[L("Kerosin","Керосин"),2],[L("Shisha","Стекло"),7],[L("Suv","Вода"),81]];
 var sv=shell(host,slider("cQ1","q₁",-10,10,1,st.q1,"nC")+slider("cQ2","q₂",-10,10,1,st.q2,"nC")+slider("cR",L("Masofa","Расстояние")+" r",5,60,1,st.r,"cm")+chips("ce",E.map(function(e){return e[0]+" (ε="+e[1]+")"}),0)+
  '<div class="rd">'+rd(L("Kuch","Сила")+" F","cF",1)+rd(L("Ta’sir","Взаимодействие"),"cT")+'</div><p class="note">'+L("Kuch zaryadlar ko‘paytmasiga to‘g‘ri, masofa kvadratiga teskari proporsional: r ni 2 marta oshirsangiz — F 4 marta kamayadi. Muhitda kuch ε marta susayadi. Zaryadni sichqoncha bilan sudrash ham mumkin.","Сила прямо пропорциональна произведению зарядов и обратно пропорциональна квадрату расстояния: увеличьте r в 2 раза — F уменьшится в 4 раза. В среде сила ослабляется в ε раз. Заряд можно тащить мышью.")+'</p>',"csv");
 function F(){var e=E[st.eps][1];return 9e9*st.q1*1e-9*st.q2*1e-9/(e*Math.pow(st.r/100,2))}
 function draw(){var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',e=E[st.eps];
  if(st.eps)t+='<rect x="40" y="60" width="920" height="400" rx="20" fill="'+["","#fde68a","#bae6fd","#38bdf8"][st.eps]+'" opacity=".12"/>'+lab(60,95,e[0],css("--muted"),null,20);
  var cx=500,px=st.r*12,x1=cx-px/2,x2=cx+px/2,y=250,f=F(),fa=Math.abs(f),len=Math.min(220,20+Math.log10(1+fa*1e6)*45),att=f<0;
  t+='<path d="M'+x1+' '+(y+110)+'V'+(y+130)+'M'+x2+' '+(y+110)+'V'+(y+130)+'M'+x1+' '+(y+120)+'H'+x2+'" stroke="'+css("--muted")+'" stroke-width="2"/>'+lab(cx,y+160,"r = "+num(st.r)+" cm",css("--muted"),"middle",24);
  var r1=26+Math.abs(st.q1)*2.6,r2=26+Math.abs(st.q2)*2.6;
  t+=(st.q1?chg(x1,y,st.q1,r1):'<circle cx="'+x1+'" cy="'+y+'" r="22" fill="#64748b"/>')+'<g data-q="2" style="cursor:grab">'+(st.q2?chg(x2,y,st.q2,r2):'<circle cx="'+x2+'" cy="'+y+'" r="22" fill="#64748b"/>')+'</g>';
  if(st.q1&&st.q2){var L1=Math.min(240,40+Math.log10(1+fa*1e7)*50);if(att){var room=Math.max(30,(px-r1-r2)/2-6);L1=Math.min(L1,room);t+=arrow(x1+r1+4,y,x1+r1+4+L1,y,CE,8)+arrow(x2-r2-4,y,x2-r2-4-L1,y,CE,8)}else t+=arrow(x1-r1-4,y,x1-r1-4-L1,y,CE,8)+arrow(x2+r2+4,y,x2+r2+4+L1,y,CE,8);
   t+=lab(x1,y+r1+40,"F₁",CE,"middle",26)+lab(x2,y+r2+40,"F₂",CE,"middle",26)}
  t+=lab(x1,y-r1-24,"q₁ = "+num(st.q1)+" nC",st.q1>0?CP:CN,"middle",24)+lab(x2,y-r2-24,"q₂ = "+num(st.q2)+" nC",st.q2>0?CP:CN,"middle",24);
  /* F(r) grafigi */var gx=120,gy=660,gw=760,gh=150;t+='<path d="M'+gx+' '+(gy-gh)+'V'+gy+'H'+(gx+gw)+'" stroke="'+tc+'" stroke-width="2" fill="none"/>'+lab(gx-10,gy-gh-8,"F",tc,null,20)+lab(gx+gw+6,gy+6,"r",tc,null,20);
  var k=9e9*Math.abs(st.q1*st.q2)*1e-18/e[1],Fmax=k/Math.pow(.05,2)||1,pts=[];for(var r=5;r<=60;r+=1)pts.push((gx+(r-5)/55*gw).toFixed(1)+","+(gy-Math.min(1,k/Math.pow(r/100,2)/Fmax)*gh).toFixed(1));
  t+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="3"/><circle cx="'+(gx+(st.r-5)/55*gw)+'" cy="'+(gy-Math.min(1,fa/Fmax)*gh)+'" r="8" fill="'+CP+'"/>';
  sv.innerHTML=t;setRd(host,"cF",sci(fa,L("N","Н")),"");setRd(host,"cT",!st.q1||!st.q2?L("yo‘q","нет"):(att?L("tortishish","притяжение"):L("itarishish","отталкивание")),"")}
 bindS(host,"cQ1","nC",function(v){st.q1=v;draw()});bindS(host,"cQ2","nC",function(v){st.q2=v;draw()});bindS(host,"cR","cm",function(v){st.r=v;draw()});bindC(host,"ce",function(i){st.eps=i;draw()});
 sv.addEventListener("pointerdown",function(e){if(e.target.closest("[data-q]")){st.drag=true;sv.setPointerCapture(e.pointerId)}});
 sv.addEventListener("pointermove",function(e){if(!st.drag)return;var p=svgPt(sv,e);st.r=Math.max(5,Math.min(60,Math.round(((p.x-500)*2)/12)));var s=$("#cR",host);s.value=st.r;$("#cRV",host).textContent=num(st.r)+" cm";draw()});
 sv.addEventListener("pointerup",function(){st.drag=false});
 draw();return function(){}};

/* =========================================================
   3) O‘TKAZGICHDA ZARYADLAR TAQSIMOTI
   ========================================================= */
S.cond=function(host,cfg){
 var st={mode:cfg.mode||0,q:cfg.q||20,t:0,probe:{x:500,y:340},drag:false};
 var sv=shell(host,chips("km",[L("Shar","Шар"),L("Uchli jism","Тело с остриём"),L("Faradey qafasi","Клетка Фарадея")],st.mode)+slider("kQ",L("Zaryad","Заряд"),4,40,2,st.q,"")+
  '<div class="rd">'+rd(L("Zond joyidagi maydon","Поле в точке зонда")+" E","kE",1)+rd(L("Zond","Зонд"),"kW")+'</div><p class="note" id="kN"></p>',"ksv");
 function shape(){if(st.mode===0)return function(a){return [500+170*Math.cos(a),340+170*Math.sin(a)]};
  if(st.mode===1)return function(a){var r=150+150*Math.pow(Math.max(0,Math.cos(a)),12);return [440+r*Math.cos(a),340+r*Math.sin(a)*.9]};
  return function(a){return [500+220*Math.cos(a),340+200*Math.sin(a)]}}
 function inside(x,y){if(st.mode===0)return Math.hypot(x-500,y-340)<170;if(st.mode===1){var a=Math.atan2((y-340)/.9,x-440),r=150+150*Math.pow(Math.max(0,Math.cos(a)),12);return Math.hypot(x-440,(y-340)/.9)<r}return Math.hypot((x-500)/220,(y-340)/200)<1}
 function draw(dt){st.t+=dt;var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',sh=shape(),pts=[],N=200;
  for(var i=0;i<=N;i++){var p=sh(i/N*2*Math.PI);pts.push(p[0].toFixed(1)+","+p[1].toFixed(1))}
  if(st.mode===2){for(var g=0;g<14;g++){var a=g/14*Math.PI*2,p=sh(a);t+='<line x1="500" y1="340" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#94a3b8" stroke-width="2" opacity=".0"/>'}
   t+='<polygon points="'+pts.join(" ")+'" fill="none" stroke="#94a3b8" stroke-width="5" stroke-dasharray="4 10"/>';for(var gx=300;gx<=700;gx+=30)t+='<line x1="'+gx+'" y1="150" x2="'+gx+'" y2="530" stroke="#94a3b8" stroke-width="1.2" opacity=".35"/>'}
  else t+='<polygon points="'+pts.join(" ")+'" fill="#cbd5e1" fill-opacity=".25" stroke="#cbd5e1" stroke-width="4"/>';
  /* zaryadlar — egrilik katta joyda zichroq */var n=st.q,ws=[],sum=0;for(var k=0;k<400;k++){var a=k/400*2*Math.PI,w=st.mode===1?1+6*Math.pow(Math.max(0,Math.cos(a)),12):1;ws.push(w);sum+=w}
  var acc=0,idx=0;for(var j=0;j<n;j++){var target=(j+.5)/n*sum;while(acc+ws[idx]<target&&idx<399){acc+=ws[idx];idx++}var a2=idx/400*2*Math.PI,p2=sh(a2),nx=Math.cos(a2),ny=Math.sin(a2);t+='<circle cx="'+(p2[0]+nx*14)+'" cy="'+(p2[1]+ny*14)+'" r="9" fill="'+CP+'"/><path d="M'+(p2[0]+nx*14-5)+' '+(p2[1]+ny*14)+'h10M'+(p2[0]+nx*14)+' '+(p2[1]+ny*14-5)+'v10" stroke="#fff" stroke-width="2.4"/>'}
  /* tashqi maydon chiziqlari */for(var m=0;m<16;m++){var a3=m/16*2*Math.PI,p3=sh(a3),L2=st.mode===1&&Math.cos(a3)>.9?140:90;t+='<path d="M'+(p3[0]+Math.cos(a3)*28)+' '+(p3[1]+Math.sin(a3)*28)+'L'+(p3[0]+Math.cos(a3)*(28+L2))+' '+(p3[1]+Math.sin(a3)*(28+L2))+'" stroke="'+CE+'" stroke-width="2.5" opacity=".7"/>'}
  if(st.mode===1){var sp=Math.sin(st.t*25)>.3&&st.q>=24;if(sp)t+='<path d="M745 340l40 -14l-10 22l44 -10" stroke="#e0f2fe" stroke-width="4" fill="none"/>';t+=lab(800,420,L("uchdan «oqib ketish»","«стекание» с острия"),CE,"middle",20)}
  var pr=st.probe,ins=inside(pr.x,pr.y),Ev=ins?0:st.q*20/Math.max(1,Math.pow(Math.hypot(pr.x-500,pr.y-340)/170,2));
  t+='<g data-pr="1" style="cursor:grab"><circle cx="'+pr.x+'" cy="'+pr.y+'" r="18" fill="none" stroke="'+CG+'" stroke-width="4"/><path d="M'+pr.x+' '+(pr.y-30)+'V'+(pr.y+30)+'M'+(pr.x-30)+' '+pr.y+'H'+(pr.x+30)+'" stroke="'+CG+'" stroke-width="2"/></g>';
  sv.innerHTML=t;setRd(host,"kE",ins?"0":num(Math.round(Ev))," V/m");setRd(host,"kW",ins?L("ichkarida","внутри"):L("tashqarida","снаружи"),"")}
 function note(){$("#kN",host).innerHTML=[L("O‘tkazgichga berilgan zaryadlar bir-biridan itarilib, faqat <b>sirtga</b> tarqaladi. Yashil zondni sharning ichiga sudrang — maydon nolga teng!","Заряды, сообщённые проводнику, отталкиваются и распределяются только <b>по поверхности</b>. Перетащите зелёный зонд внутрь шара — поле равно нулю!"),
  L("Uchli joylarda zaryadlar zichroq to‘planadi va maydon kuchli bo‘ladi. Zaryad katta bo‘lsa, uchdan havoga zaryad «oqib ketadi» — yashinqaytargich shu prinsipda ishlaydi.","На остриях заряды скапливаются гуще, и поле там сильнее. При большом заряде с острия заряд «стекает» в воздух — на этом принципе работает молниеотвод."),
  L("Metall to‘rdan yasalgan qafas ichida elektr maydon bo‘lmaydi. Qafas ichidagi odam yoki asbob tashqi zaryadlardan himoyalangan. Avtomobil va samolyot ham shunday himoya vazifasini bajaradi.","Внутри клетки из металлической сетки электрического поля нет. Человек или прибор внутри защищён от внешних зарядов. Автомобиль и самолёт тоже выполняют такую защиту.")][st.mode]}
 sv.addEventListener("pointerdown",function(e){if(e.target.closest("[data-pr]")){st.drag=true;sv.setPointerCapture(e.pointerId)}});
 sv.addEventListener("pointermove",function(e){if(!st.drag)return;var p=svgPt(sv,e);st.probe={x:Math.max(30,Math.min(970,p.x)),y:Math.max(30,Math.min(670,p.y))}});
 sv.addEventListener("pointerup",function(){st.drag=false});
 bindS(host,"kQ","",function(v){st.q=v});bindC(host,"km",function(i){st.mode=i;note()});note();
 return loop(function(dt){draw(dt)})};

/* =========================================================
   4) CHAQMOQ VA YASHINQAYTARGICH
   ========================================================= */
S.storm=function(host,cfg){
 var st={q:0,rod:cfg.rod?1:0,t:0,flash:0,path:null,hit:"",auto:1};
 var sv=shell(host,'<div class="chips"><button id="sRod"'+(st.rod?' class="on"':'')+'>⚡ '+L("Yashinqaytargich","Молниеотвод")+'</button><button id="sNow">'+L("Chaqmoq!","Молния!")+'</button></div>'+slider("sSp",L("Bulut zaryadlanish tezligi","Скорость заряжения облака"),1,10,1,4,"")+
  '<div class="rd">'+rd(L("Bulut zaryadi","Заряд облака"),"sQ",1)+rd(L("Oxirgi zarba","Последний удар"),"sH")+'</div><p class="note">'+L("Bulutdagi tomchilar va muz zarrachalari bir-biriga ishqalanib zaryadlanadi: pastki qismi manfiy, Yer sirti esa ta’sir orqali musbat zaryadlanadi. Kuchlanish juda katta bo‘lganda havo «teshiladi» — chaqmoq eng baland va uchli jismga uriladi. Yashinqaytargich zaryadni xavfsiz yerga olib ketadi.","Капли и льдинки в облаке трутся друг о друга и заряжаются: нижняя часть — отрицательно, а поверхность Земли через влияние — положительно. При очень большом напряжении воздух «пробивается» — молния ударяет в самый высокий и острый предмет. Молниеотвод безопасно отводит заряд в землю.")+'</p>',"ssv");
 var sp=4;
 function bolt(x0,y0,x1,y1){var p=[[x0,y0]],n=10;for(var i=1;i<n;i++){var f=i/n;p.push([x0+(x1-x0)*f+(Math.random()-.5)*70,y0+(y1-y0)*f])}p.push([x1,y1]);return p.map(function(q){return q[0].toFixed(0)+","+q[1].toFixed(0)}).join(" ")}
 function strike(){var tgt=st.rod?[700,300,"rod"]:[700,380,"house"];if(!st.rod&&Math.random()<.4)tgt=[260,330,"tree"];st.path=bolt(520,170,tgt[0],tgt[1]);st.flash=1;st.hit=tgt[2];st.q=0;U.tone(80,.5,"sawtooth",0,.25)}
 function draw(dt){st.t+=dt;var tc=css("--text"),t='<rect width="1000" height="700" fill="'+(st.flash>.6?"#e0f2fe":"#0b1222")+'"/>';
  st.q=Math.min(100,st.q+dt*sp*2.2);if(st.q>=100)strike();st.flash=Math.max(0,st.flash-dt*2.2);
  t+='<g opacity=".95"><ellipse cx="380" cy="110" rx="220" ry="70" fill="#334155"/><ellipse cx="600" cy="120" rx="240" ry="80" fill="#475569"/><ellipse cx="500" cy="80" rx="200" ry="60" fill="#64748b"/></g>';
  var nq=Math.round(st.q/8);for(var i=0;i<nq;i++)t+=chg(300+i*40,175,-1,9);for(var j=0;j<4;j++)t+=chg(380+j*80,60,1,8);
  t+='<rect x="0" y="560" width="1000" height="140" fill="#14532d"/>';for(var k=0;k<Math.round(st.q/10);k++)t+=chg(120+k*80,585,1,8);
  t+='<g><rect x="245" y="420" width="30" height="140" fill="#78350f"/><circle cx="260" cy="380" r="80" fill="'+(st.hit==="tree"&&st.flash>0?"#f97316":"#166534")+'"/></g>';
  t+='<g><path d="M600 560V440L700 380L800 440V560Z" fill="#a8a29e" stroke="#e7e5e4" stroke-width="3"/><rect x="680" y="480" width="40" height="80" fill="#57534e"/>'+(st.hit==="house"&&st.flash>0?'<path d="M650 420l40 -30 20 40 30-20" stroke="#f97316" stroke-width="8" fill="none"/>':'')+'</g>';
  if(st.rod)t+='<path d="M700 380V300M700 300l-8 14h16z" stroke="#e2e8f0" stroke-width="5" fill="#e2e8f0"/><path d="M700 300V300M705 385L820 420V600" stroke="#fbbf24" stroke-width="4" fill="none" stroke-dasharray="'+(st.hit==="rod"&&st.flash>0?"0":"8 6")+'"/><path d="M800 610h40M806 620h28M812 630h16" stroke="#fbbf24" stroke-width="4"/>';
  if(st.flash>0&&st.path)t+='<polyline points="'+st.path+'" fill="none" stroke="#fef9c3" stroke-width="'+(6*st.flash+2)+'" opacity="'+st.flash+'"/><polyline points="'+st.path+'" fill="none" stroke="#a5f3fc" stroke-width="16" opacity="'+(st.flash*.3)+'"/>';
  sv.innerHTML=t;setRd(host,"sQ",num(Math.round(st.q)),"%");
  setRd(host,"sH",st.hit?({rod:L("yashinqaytargich — xavfsiz","молниеотвод — безопасно"),house:L("uyga — xavfli!","в дом — опасно!"),tree:L("daraxtga — yong‘in!","в дерево — пожар!")})[st.hit]:"—","")}
 $("#sRod",host).onclick=function(){st.rod=st.rod?0:1;this.classList.toggle("on",!!st.rod)};$("#sNow",host).onclick=function(){if(st.q>15)strike();else U.toast(L("Bulut hali yetarli zaryadlanmagan","Облако ещё недостаточно заряжено"))};
 bindS(host,"sSp","",function(v){sp=v});
 return loop(function(dt){draw(dt)})};
})();
