/* =========================================================
   Fizika simulyatorlari (2-qism) — I bob: dinamika va statika
     circle  — aylana bo‘ylab harakat, markazga intilma kuch
     orbit   — Nyuton to‘pi: kosmik tezliklar
     lift    — liftdagi jism og‘irligi
     bridge  — qavariq / botiq ko‘prik
     atwood  — ko‘chmas blok (Atvud mashinasi)
     pull    — gorizontal sirtda tortish (burchak, ishqalanish)
     incline — qiya tekislik (kuchlar, FIK, laboratoriya rejimi)
     lever   — richag, kuch momenti
     pulleys — bloklar: ko‘chmas, ko‘char, polispast
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,tr=PL.tr,RU=PL.ru,num=U.num,ic=U.ic,S=PH.SIMS;
function L(u,r){return RU?r:u}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#22d3ee"}
function arrow(x1,y1,x2,y2,col,w,dash){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<3)return "";w=w||7;var ux=dx/l,uy=dy/l,h=Math.min(28,l*.45),hw=h*.55,bx=x2-ux*h,by=y2-uy*h;
 return '<g><line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+col+'" stroke-width="'+(w||6)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/><path d="M'+x2+' '+y2+'L'+(bx-uy*hw)+' '+(by+ux*hw)+'L'+(bx+uy*hw)+' '+(by-ux*hw)+'Z" fill="'+col+'"/></g>'}
function lab(x,y,t,col,anchor,size){return '<text x="'+x+'" y="'+y+'" class="lblx" fill="'+col+'"'+(anchor?' text-anchor="'+anchor+'"':'')+' style="font-size:'+(size||27)+'px"'+' paint-order="stroke" stroke="'+css("--bg2")+'" stroke-width="6" stroke-linejoin="round">'+t+'</text>'}
function slider(id,label,min,max,step,val,unit){return '<div class="sl"><label for="'+id+'">'+label+' <b id="'+id+'V">'+num(val)+' '+unit+'</b></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function rd(lbl,id,hl){return '<div class="rd-i'+(hl?" hl":"")+'"><span>'+lbl+'</span><b id="'+id+'">—</b></div>'}
function setRd(host,id,v,unit){var e=$("#"+id,host);if(e)e.innerHTML=v+(unit?'<small>'+unit+'</small>':'')}
function bindS(host,id,unit,fn){var s=$("#"+id,host);s.oninput=function(){$("#"+id+"V",host).textContent=num(+s.value)+" "+unit;fn(+s.value)}}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function grid(){var gc=css("--line");return '<defs><pattern id="g2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="'+gc+'" stroke-width="1"/></pattern></defs><rect width="1000" height="700" fill="url(#g2)" opacity=".6"/>'}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
var CV="#22d3ee",CF="#f472b6",CG="#60a5fa",CN="#4ade80",CA="#fbbf24",CR="#fb7185";
var g=9.81;

/* =========================================================
   1) AYLANA BO‘YLAB HARAKAT
   ========================================================= */
S.circle=function(host,cfg){
 var st={m:cfg.m||1,v:cfg.v||4,R:cfg.R||2,phi:0,cut:false,cx:0,cy:0,vx:0,vy:0,qochma:false};
 var sv=shell(host,'<h4>'+L("Natijalar","Результаты")+'</h4><div class="rd">'+rd(L("Markazga intilma tezlanish","Центростремительное ускорение")+" a","cA")+rd(L("Markazga intilma kuch","Центростремительная сила")+" F","cF",1)+rd(L("Burchak tezlik","Угловая скорость")+" ω","cW")+rd(L("Aylanish davri","Период обращения")+" T","cT")+'</div>'+
  '<div class="sim-f">F = <span class="fr"><i>mυ²</i><i>R</i></span> = mω²R</div>'+
  slider("cM",L("Massa","Масса")+" m",.1,5,.1,st.m,"kg")+slider("cV",L("Chiziqli tezlik","Линейная скорость")+" υ",.5,10,.5,st.v,"m/s")+slider("cR",L("Radius","Радиус")+" R",.5,3,.1,st.R,"m")+
  '<div class="chips"><button id="cCut">'+ic("close")+L("Ipni kesish","Перерезать нить")+'</button><button id="cQ">'+L("Markazdan qochma kuch","Центробежная сила")+'</button></div><div id="cMsg"></div>','csv');
 var K=112,CX=500,CY=350;
 function draw(){var t=grid(),R=st.R*K;
  t+='<circle cx="'+CX+'" cy="'+CY+'" r="'+R+'" fill="none" stroke="'+css("--line2")+'" stroke-width="3" stroke-dasharray="10 10"/>';
  var bx,by;if(!st.cut){bx=CX+R*Math.cos(st.phi);by=CY+R*Math.sin(st.phi)}else{bx=st.cx;by=st.cy}
  if(!st.cut)t+='<line x1="'+CX+'" y1="'+CY+'" x2="'+bx+'" y2="'+by+'" stroke="'+css("--text")+'" stroke-width="3"/>';
  t+='<circle cx="'+CX+'" cy="'+CY+'" r="18" fill="'+css("--panel")+'" stroke="'+css("--muted")+'" stroke-width="3"/>';
  var F=st.m*st.v*st.v/st.R,Lf=Math.min(300,40+22*Math.sqrt(F));
  var tx=-Math.sin(st.phi),ty=Math.cos(st.phi),Lv=60+st.v*20;
  if(!st.cut){t+=arrow(bx,by,bx+tx*Lv,by+ty*Lv,CV,6)+lab(bx+tx*Lv+10*tx,by+ty*Lv+10*ty+8,"υ",CV);
   var ux=(CX-bx)/R,uy=(CY-by)/R;t+=arrow(bx,by,bx+ux*Math.min(Lf,R-24),by+uy*Math.min(Lf,R-24),CF,7)+lab(bx+ux*Math.min(Lf,R-24)*.5-uy*22,by+uy*Math.min(Lf,R-24)*.5+ux*22,"F<tspan font-size=\"14\" dy=\"5\">m.i</tspan>",CF);
   if(st.qochma)t+=arrow(CX,CY,CX-ux*Math.min(Lf,R*.7),CY-uy*Math.min(Lf,R*.7),CA,6,"10 7")+lab(CX-ux*Math.min(Lf,R*.7)*.6+uy*20,CY-uy*Math.min(Lf,R*.7)*.6-ux*20,"F<tspan font-size=\"14\" dy=\"5\">m.q</tspan>",CA)}
  else t+=arrow(bx,by,bx+st.vx/Math.hypot(st.vx,st.vy)*Lv,by+st.vy/Math.hypot(st.vx,st.vy)*Lv,CV,6);
  t+='<circle cx="'+bx+'" cy="'+by+'" r="'+(18+st.m*4)+'" fill="'+CA+'" stroke="'+css("--bg2")+'" stroke-width="3"/>';
  t+='<text x="24" y="680" class="lbl" fill="'+css("--muted")+'">'+L("Yuqoridan ko‘rinish","Вид сверху")+' · R = '+num(st.R)+' m</text>';
  sv.innerHTML=t}
 function calc(){var a=st.v*st.v/st.R,F=st.m*a,w=st.v/st.R;setRd(host,"cA",num(a),"m/s²");setRd(host,"cF",num(F),"N");setRd(host,"cW",num(w),"rad/s");setRd(host,"cT",num(2*Math.PI/w),"s")}
 bindS(host,"cM","kg",function(v){st.m=v;calc()});bindS(host,"cV","m/s",function(v){st.v=v;calc()});bindS(host,"cR","m",function(v){st.R=v;calc()});
 $("#cCut",host).onclick=function(){if(st.cut){st.cut=false;this.innerHTML=ic("close")+L("Ipni kesish","Перерезать нить");$("#cMsg",host).innerHTML="";return}
  var R=st.R*K;st.cut=true;st.cx=CX+R*Math.cos(st.phi);st.cy=CY+R*Math.sin(st.phi);st.vx=-Math.sin(st.phi)*st.v*K;st.vy=Math.cos(st.phi)*st.v*K;this.innerHTML=ic("reset")+L("Qayta bog‘lash","Привязать снова");U.flip();
  $("#cMsg",host).innerHTML='<div class="sim-msg warn">'+L("Ip uzildi — markazga intilma kuch yo‘q. Jism urinma bo‘ylab to‘g‘ri chiziqli uchib ketdi!","Нить оборвалась — центростремительной силы нет. Тело улетает по касательной прямолинейно!")+'</div>'};
 $("#cQ",host).onclick=function(){st.qochma=!st.qochma;this.classList.toggle("on",st.qochma)};
 calc();return loop(function(dt){if(!st.cut)st.phi+=st.v/st.R*dt;else{st.cx+=st.vx*dt;st.cy+=st.vy*dt;if(st.cx<-50||st.cx>1050||st.cy<-50||st.cy>750){st.cx=Math.max(-40,Math.min(1040,st.cx));st.cy=Math.max(-40,Math.min(740,st.cy));st.vx=st.vy=1e-6}}draw()})};

/* =========================================================
   2) NYUTON TO‘PI: KOSMIK TEZLIKLAR
   ========================================================= */
S.orbit=function(host,cfg){
 var PL_=[[L("Yer","Земля"),9.81,6370],[L("Oy","Луна"),1.62,1737],[L("Mars","Марс"),3.71,3390],[L("Saturn","Сатурн"),11.44,60000]];
 var st={p:0,k:cfg.k||0.8,path:[],run:false,x:0,y:0,vx:0,vy:0,t:0,res:""};
 var sv=shell(host,'<h4>'+L("Sayyora","Планета")+'</h4><div class="chips" id="oP">'+PL_.map(function(p,i){return '<button data-p="'+i+'"'+(i?'':' class="on"')+'>'+p[0]+'</button>'}).join("")+'</div>'+
  '<div class="rd">'+rd(L("I kosmik tezlik","I космическая скорость")+" υ<sub>I</sub> = √(gR)","oV1")+rd(L("II kosmik tezlik","II космическая скорость")+" υ<sub>II</sub> = √2·υ<sub>I</sub>","oV2")+rd(L("Otish tezligi","Скорость запуска")+" υ₀","oV0",1)+'</div>'+
  '<div class="sl"><label for="oK">'+L("Otish tezligi","Скорость запуска")+' <b id="oKV"></b></label><input type="range" id="oK" min="0.3" max="1.6" step="0.01" value="'+st.k+'"></div>'+
  '<div class="chips"><button id="oGo" class="on">'+ic("play")+L("Otish","Выстрел")+'</button><button data-k="0.6">0,6·υ<sub>I</sub></button><button data-k="1">υ<sub>I</sub></button><button data-k="1.2">1,2·υ<sub>I</sub></button><button data-k="1.42">υ<sub>II</sub></button></div><div id="oMsg"></div>'+
  '<p class="note">'+L("Nyutonning fikriy tajribasi: tog‘ cho‘qqisidagi to‘pdan gorizontal otamiz. Havo qarshiligi hisobga olinmaydi.","Мысленный опыт Ньютона: стреляем горизонтально из пушки на вершине горы. Сопротивление воздуха не учитывается.")+'</p>','osv');
 var CX=500,CY=300,RP=115,H=0.12;sv.parentNode.style.background="#050816";/* to‘p balandligi — 0,12R (ko‘rinarli bo‘lishi uchun) */
 function P(){return PL_[st.p]}function v1(){return Math.sqrt(P()[1]*P()[2]*1000)/1000}
 function setK(){$("#oKV",host).textContent=num(st.k*v1())+" km/s";setRd(host,"oV0",num(st.k*v1()),"km/s")}
 function info(){setRd(host,"oV1",num(v1()),"km/s");setRd(host,"oV2",num(v1()*Math.SQRT2),"km/s");setK()}
 function launch(){var r0=1+H;st.x=0;st.y=-r0;var vc=1/Math.sqrt(r0);/* birliklar: R=1, GM=1 → υ_I(r0)=1/√r0; Yer sirtidagi υ_I ga nisbatan */st.vx=st.k/Math.sqrt(r0);st.vy=0;st.path=[[0,-r0]];st.t=0;st.run=true;st.res="";$("#oMsg",host).innerHTML="";U.tone(140,.25,"sawtooth",0,.07)}
 function msg(){var k=st.k,t;if(k<.98)t=[L("Parabola bo‘ylab uchib, sayyoraga qaytib tushdi","Пролетело по параболе и упало обратно на планету"),"warn"];else if(k<1.03)t=[L("Aylana orbita! Sun’iy yo‘ldosh bo‘ldi (υ ≈ υ<sub>I</sub>)","Круговая орбита! Стало искусственным спутником (υ ≈ υ<sub>I</sub>)"),"ok"];else if(k<1.41)t=[L("Ellips orbita — sun’iy yo‘ldosh","Эллиптическая орбита — спутник"),"ok"];else t=[L("Tortishishni yengib, uchib ketdi (υ ≥ υ<sub>II</sub>)","Преодолело притяжение и улетело (υ ≥ υ<sub>II</sub>)"),"warn"];
  $("#oMsg",host).innerHTML='<div class="sim-msg '+t[1]+'">'+t[0]+'</div>'}
 function draw(){var t='<rect width="1000" height="700" fill="#050816"/>';
  for(var i=0;i<60;i++){var sx=(i*137.5)%1000,sy=(i*71.3)%700;t+='<circle cx="'+sx+'" cy="'+sy+'" r="'+(i%3?1:1.8)+'" fill="#fff" opacity=".6"/>'}
  var col=["#3b82f6","#9ca3af","#f97316","#eab308"][st.p];
  t+='<circle cx="'+CX+'" cy="'+CY+'" r="'+(RP+16)+'" fill="'+col+'" opacity=".12"/><circle cx="'+CX+'" cy="'+CY+'" r="'+RP+'" fill="'+col+'"/>';
  if(st.p===0)t+='<path d="M'+(CX-90)+' '+(CY-60)+'q40-30 80-6t60 30q-10 30-60 20t-80-44z M'+(CX-20)+' '+(CY+40)+'q50-10 90 20q-20 40-70 30z" fill="#22c55e" opacity=".8"/>';
  /* tog‘ va to‘p */var my=CY-RP;t+='<path d="M'+(CX-46)+' '+(my+8)+'L'+CX+' '+(my-RP*H)+'L'+(CX+46)+' '+(my+8)+'Z" fill="#78716c"/><rect x="'+(CX-6)+'" y="'+(my-RP*H-14)+'" width="34" height="12" rx="4" fill="#d6d3d1"/>';
  if(st.path.length>1)t+='<polyline points="'+st.path.map(function(p){return (CX+p[0]*RP).toFixed(1)+","+(CY+p[1]*RP).toFixed(1)}).join(" ")+'" fill="none" stroke="'+CA+'" stroke-width="3"/>';
  if(st.run||st.path.length>1){var bx=CX+st.x*RP,by=CY+st.y*RP;t+='<circle cx="'+bx+'" cy="'+by+'" r="7" fill="#fff"/>'}
  t+='<text x="24" y="40" class="lbl" fill="#94a3b8">'+P()[0]+' · g = '+num(P()[1])+' m/s² · R = '+num(P()[2])+' km</text>';
  sv.innerHTML=t}
 function step(dt){if(!st.run)return;var n=Math.ceil(dt*400);for(var i=0;i<n;i++){var h=dt*2.2/n,r=Math.hypot(st.x,st.y),a=-1/(r*r*r);st.vx+=a*st.x*h;st.vy+=a*st.y*h;st.x+=st.vx*h;st.y+=st.vy*h;st.t+=h;
   r=Math.hypot(st.x,st.y);if(r<1){st.run=false;msg();U.tone(90,.3,"square",0,.06);break}if(r>4.2||st.t>16){st.run=false;msg();break}
   if(st.path.length>40&&st.t>2*Math.PI*Math.pow(r,1.5)*1.02&&st.k<1.41){st.run=false;msg();break}}
  st.path.push([st.x,st.y]);if(st.path.length>3000)st.path.shift()}
 $$("[data-p]",host).forEach(function(b){b.onclick=function(){st.p=+b.dataset.p;$$("[data-p]",host).forEach(function(x){x.classList.toggle("on",x===b)});st.path=[];st.run=false;info();$("#oMsg",host).innerHTML=""}});
 var ks=$("#oK",host);ks.oninput=function(){st.k=+ks.value;setK()};
 $$("[data-k]",host).forEach(function(b){b.onclick=function(){st.k=+b.dataset.k;ks.value=st.k;setK();launch()}});
 $("#oGo",host).onclick=launch;info();return loop(function(dt){step(dt);draw()})};

/* =========================================================
   3) LIFTDAGI OG‘IRLIK
   ========================================================= */
S.lift=function(host,cfg){
 var MODES=[["Tinch turibdi","Покоится",0,0],["Yuqoriga tezlanish bilan","Вверх с ускорением",1,1],["Tekis harakat","Равномерно",0,1],["Pastga tezlanish bilan","Вниз с ускорением",-1,-1],["Erkin tushish","Свободное падение",-9,-1]];
 var st={mode:1,m:cfg.m||60,a:cfg.a||2,y:0,v:0,t:0};
 var sv=shell(host,'<h4>'+L("Liftning harakati","Движение лифта")+'</h4><div class="chips">'+MODES.map(function(m,i){return '<button data-m="'+i+'"'+(i===st.mode?' class="on"':'')+'>'+(RU?m[1]:m[0])+'</button>'}).join("")+'</div>'+
  slider("lM",L("Odam massasi","Масса человека")+" m",30,100,1,st.m,"kg")+slider("lA",L("Tezlanish","Ускорение")+" a",0,5,.1,st.a,"m/s²")+
  '<div class="rd">'+rd(L("Og‘irlik kuchi","Сила тяжести")+" mg","lG")+rd(L("Og‘irlik (tarozi)","Вес (весы)")+" P","lP",1)+rd(L("Tarozi ko‘rsatishi","Показание весов"),"lK")+rd(L("Yuklanish","Перегрузка")+" n = P/mg","lN")+'</div><div class="sim-f" id="lF"></div><div id="lMsg"></div>','lsv');
 function acc(){var m=MODES[st.mode];if(m[2]===-9)return -g;return m[2]*st.a}/* yuqoriga musbat */
 function P(){return Math.max(0,st.m*(g+acc()))}
 function info(){var p=P(),a=acc();setRd(host,"lG",num(st.m*g),"N");setRd(host,"lP",num(p),"N");setRd(host,"lK",num(p/g),"kg");setRd(host,"lN",num(p/(st.m*g)),"");
  $("#lF",host).innerHTML=st.mode===4?"P = m(g − g) = 0":Math.abs(a)<1e-9?"P = mg":a>0?"P = m(g + a)":"P = m(g − a)";
  $("#lMsg",host).innerHTML=st.mode===4?'<div class="sim-msg warn">'+L("Vaznsizlik! Odam taroziga bosmaydi.","Невесомость! Человек не давит на весы.")+'</div>':a>0?'<div class="sim-msg ok">'+L("Og‘irlik ortdi: P > mg","Вес увеличился: P > mg")+'</div>':a<0?'<div class="sim-msg warn">'+L("Og‘irlik kamaydi: P < mg","Вес уменьшился: P < mg")+'</div>':'<div class="sim-msg ok">P = mg</div>'}
 function draw(){var t=grid(),sy=st.y,top=120,p=P(),a=acc(),float=st.mode===4?-26-8*Math.sin(st.t*3):0;
  t+='<rect x="320" y="0" width="360" height="700" fill="'+css("--panel")+'" opacity=".5"/><path d="M320 0V700M680 0V700" stroke="'+css("--line2")+'" stroke-width="6"/>';
  t+='<line x1="500" y1="0" x2="500" y2="'+(top+sy)+'" stroke="'+css("--muted")+'" stroke-width="4"/>';
  t+='<g transform="translate(0 '+sy+')"><rect x="350" y="'+top+'" width="300" height="420" rx="14" fill="'+css("--bg2")+'" stroke="'+css("--text")+'" stroke-width="5"/>';
  t+='<rect x="440" y="'+(top+382)+'" width="120" height="22" rx="6" fill="#cbd5e1"/><rect x="470" y="'+(top+386)+'" width="60" height="14" rx="3" fill="#0f172a"/><text x="500" y="'+(top+398)+'" text-anchor="middle" class="lbl" fill="#4ade80" style="font-size:12px">'+num(p/g)+' kg</text>';
  var py=top+382+float;/* odam */t+='<g transform="translate(500 '+py+')"><rect x="-28" y="-170" width="56" height="90" rx="22" fill="#6366f1"/><rect x="-24" y="-84" width="20" height="84" rx="8" fill="#334155"/><rect x="4" y="-84" width="20" height="84" rx="8" fill="#334155"/><circle cy="-200" r="28" fill="#f1c7a3"/><path d="M-28 -206a28 28 0 0156 0q-12-18-28-14t-28 14z" fill="#1f2937"/></g>';
  var kf=.12;/* kuch strelkalari */t+=arrow(580,top+250,580,top+250+st.m*g*kf,CG,6)+lab(592,top+250+st.m*g*kf*.7,"mg",CG);
  if(p>1)t+=arrow(420,top+380,420,top+380-p*kf,CN,6)+lab(380,top+380-p*kf*.6,"N",CN,"end");
  if(Math.abs(a)>.01)t+=arrow(720,350,720,350-Math.sign(a)*(30+Math.abs(a)*14),CA,7)+lab(736,350-Math.sign(a)*20,"a",CA);
  t+='</g><text x="24" y="40" class="lbl" fill="'+css("--muted")+'">g = 9,81 m/s²</text>';sv.innerHTML=t}
 function step(dt){st.t+=dt;var m=MODES[st.mode],dir=m[3];if(!dir){st.y+=(0-st.y)*Math.min(1,dt*2);return}st.y-=dir*dt*90;if(st.y<-100)st.y=120;if(st.y>140)st.y=-90}
 $$("[data-m]",host).forEach(function(b){b.onclick=function(){st.mode=+b.dataset.m;$$("[data-m]",host).forEach(function(x){x.classList.toggle("on",x===b)});info()}});
 bindS(host,"lM","kg",function(v){st.m=v;info()});bindS(host,"lA","m/s²",function(v){st.a=v;info()});
 info();return loop(function(dt){step(dt);draw()})};

/* =========================================================
   4) QAVARIQ / BOTIQ KO‘PRIK
   ========================================================= */
S.bridge=function(host,cfg){
 var st={type:cfg.road||0,m:cfg.m||2000,v:cfg.v||15,R:cfg.R||100,s:0};
 var sv=shell(host,'<h4>'+L("Yo‘l turi","Тип дороги")+'</h4><div class="chips">'+[L("Qavariq ko‘prik","Выпуклый мост"),L("Botiq yo‘l","Вогнутая дорога"),L("Tekis yo‘l","Ровная дорога")].map(function(n,i){return '<button data-t="'+i+'"'+(i===st.type?' class="on"':'')+'>'+n+'</button>'}).join("")+'</div>'+
  slider("bM",L("Massa","Масса")+" m",500,4000,100,st.m,"kg")+slider("bV",L("Tezlik","Скорость")+" υ",0,40,1,st.v,"m/s")+slider("bR",L("Egrilik radiusi","Радиус кривизны")+" R",20,200,5,st.R,"m")+
  '<div class="rd">'+rd("mg","bG")+rd(L("Markazga intilma tezlanish","Центростр. ускорение")+" υ²/R","bA")+rd(L("Og‘irlik","Вес")+" P","bP",1)+rd("n = P/mg","bN")+'</div><div class="sim-f" id="bF"></div><div id="bMsg"></div>','bsv');
 function P(){var a=st.v*st.v/st.R;return st.type===0?st.m*(g-a):st.type===1?st.m*(g+a):st.m*g}
 function info(){var a=st.v*st.v/st.R,p=P();setRd(host,"bG",num(st.m*g),"N");setRd(host,"bA",num(a),"m/s²");setRd(host,"bP",num(Math.max(0,p)),"N");setRd(host,"bN",num(Math.max(0,p)/(st.m*g)),"");
  $("#bF",host).innerHTML=st.type===0?"P = m(g − υ²/R)":st.type===1?"P = m(g + υ²/R)":"P = mg";
  $("#bMsg",host).innerHTML=st.type===0&&p<=0?'<div class="sim-msg warn">'+L("υ²/R ≥ g — avtomobil ko‘prikdan ajralib uchadi (vaznsizlik)!","υ²/R ≥ g — автомобиль отрывается от моста (невесомость)!")+'</div>':""}
 function yAt(x){var c=500,w=380;if(st.type===2||Math.abs(x-c)>w)return 420;var k=(x-c)/w,h=150*Math.cos(k*Math.PI/2);return st.type===0?420-h:420+h*.8}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/><rect y="0" width="1000" height="420" fill="#0ea5e9" opacity=".08"/>';
  var d="M0 "+yAt(0);for(var x=0;x<=1000;x+=10)d+="L"+x+" "+yAt(x);t+='<path d="'+d+'L1000 700L0 700Z" fill="'+css("--panel")+'"/><path d="'+d+'" fill="none" stroke="'+css("--text")+'" stroke-width="6"/>';
  if(st.type===0)for(var k=0;k<5;k++){var xx=200+k*150;t+='<line x1="'+xx+'" y1="'+yAt(xx)+'" x2="'+xx+'" y2="700" stroke="'+css("--line2")+'" stroke-width="10"/>'}
  var x=st.s%1100-50,y=yAt(x),dy=(yAt(x+2)-yAt(x-2))/4,ang=Math.atan(dy)*180/Math.PI;
  t+='<g transform="translate('+x+' '+y+') rotate('+ang+')"><rect x="-60" y="-56" width="120" height="36" rx="10" fill="'+CR+'"/><path d="M-36 -56l14-26h46l16 26z" fill="'+CR+'"/><path d="M-18 -78h20v20h-28z" fill="#bae6fd"/><circle cx="-36" cy="-14" r="14" fill="#0f172a"/><circle cx="36" cy="-14" r="14" fill="#0f172a"/></g>';
  /* eng yuqori / quyi nuqtadagi kuchlar */var cy=yAt(500),p=Math.max(0,P()),kf=.006;
  if(st.type<2){t+=arrow(500,cy-40,500,cy-40+st.m*g*kf,CG,6)+lab(512,cy-40+st.m*g*kf*.7,"mg",CG);if(p>0)t+=arrow(470,cy,470,cy-p*kf,CN,6)+lab(456,cy-p*kf*.6,"N",CN,"end");
   var a=st.v*st.v/st.R;if(a>.05)t+=arrow(540,cy-90,540,cy-90+(st.type===0?1:-1)*(24+Math.min(120,a*12)),CA,6)+lab(556,cy-70,"a",CA)}
  sv.innerHTML=t}
 $$("[data-t]",host).forEach(function(b){b.onclick=function(){st.type=+b.dataset.t;$$("[data-t]",host).forEach(function(x){x.classList.toggle("on",x===b)});info()}});
 bindS(host,"bM","kg",function(v){st.m=v;info()});bindS(host,"bV","m/s",function(v){st.v=v;info()});bindS(host,"bR","m",function(v){st.R=v;info()});
 info();return loop(function(dt){st.s+=dt*(60+st.v*8);draw()})};

/* =========================================================
   5) KO‘CHMAS BLOK (ATVUD MASHINASI)
   ========================================================= */
S.atwood=function(host,cfg){
 var st={m1:cfg.m1||.3,m2:cfg.m2||.2,y:0,v:0,t:0,run:false};
 var sv=shell(host,slider("aM1",L("Chap yuk","Левый груз")+" m₁",.05,2,.01,st.m1,"kg")+slider("aM2",L("O‘ng yuk","Правый груз")+" m₂",.05,2,.01,st.m2,"kg")+
  '<div class="chips"><button id="aGo" class="on">'+ic("play")+L("Qo‘yib yuborish","Отпустить")+'</button><button id="aRs">'+ic("reset")+L("Qayta","Сначала")+'</button></div>'+
  '<div class="rd">'+rd(L("Tezlanish","Ускорение")+" a","aA",1)+rd(L("Ip taranglik kuchi","Сила натяжения")+" T","aT",1)+rd(L("Vaqt","Время")+" t","aTi")+rd(L("Tezlik","Скорость")+" υ","aV")+rd(L("Yo‘l","Путь")+" s","aS")+'</div>'+
  '<div class="sim-f">a = <span class="fr"><i>m₂ − m₁</i><i>m₁ + m₂</i></span>g, &nbsp; T = <span class="fr"><i>2m₁m₂</i><i>m₁ + m₂</i></span>g</div>','asv');
 var K=220;/* 1 m = 220 px */
 function A(){return (st.m2-st.m1)/(st.m1+st.m2)*g}function T(){return 2*st.m1*st.m2/(st.m1+st.m2)*g}
 function info(){setRd(host,"aA",num(Math.abs(A())),"m/s²");setRd(host,"aT",num(T()),"N");setRd(host,"aTi",num(st.t),"s");setRd(host,"aV",num(Math.abs(st.v)),"m/s");setRd(host,"aS",num(Math.abs(st.y)),"m")}
 function box(x,y,m,col,nm){var s=34+Math.sqrt(m)*40;return '<rect x="'+(x-s/2)+'" y="'+y+'" width="'+s+'" height="'+s+'" rx="8" fill="'+col+'"/><text x="'+x+'" y="'+(y+s/2+7)+'" text-anchor="middle" class="lbl" fill="#0b1020">'+nm+'</text>'}
 function draw(){var t=grid(),px=500,py=110,r=70,dy=st.y*K,y1=330+dy,y2=330-dy,a=A();
  t+='<rect x="380" y="20" width="240" height="20" fill="'+css("--muted")+'"/><line x1="500" y1="40" x2="500" y2="'+py+'" stroke="'+css("--muted")+'" stroke-width="8"/>';
  t+='<circle cx="'+px+'" cy="'+py+'" r="'+r+'" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="6"/><g transform="rotate('+(st.y*K/r*57.3)+' '+px+' '+py+')"><path d="M'+px+' '+(py-r+10)+'V'+(py+r-10)+'M'+(px-r+10)+' '+py+'H'+(px+r-10)+'" stroke="'+css("--line2")+'" stroke-width="5"/></g><circle cx="'+px+'" cy="'+py+'" r="10" fill="'+css("--text")+'"/>';
  t+='<line x1="'+(px-r)+'" y1="'+py+'" x2="'+(px-r)+'" y2="'+y1+'" stroke="'+css("--text")+'" stroke-width="3"/><line x1="'+(px+r)+'" y1="'+py+'" x2="'+(px+r)+'" y2="'+y2+'" stroke="'+css("--text")+'" stroke-width="3"/>';
  t+=box(px-r,y1,st.m1,CV,"m₁")+box(px+r,y2,st.m2,CA,"m₂");
  t+='<rect x="0" y="660" width="1000" height="40" fill="'+css("--panel")+'"/>';
  if(Math.abs(a)>.01){var d=a>0?1:-1;t+=arrow(px-r-70,y1+30,px-r-70,y1+30-d*60,CF,5)+arrow(px+r+70,y2+30,px+r+70,y2+30+d*60,CF,5)+lab(px-r-90,y1+10,"a",CF,"end")+lab(px+r+90,y2+10,"a",CF)}
  sv.innerHTML=t}
 function step(dt){if(!st.run)return;var a=A();st.v+=a*dt;st.y+=st.v*dt;st.t+=dt;var lim=(660-330-80)/K;if(Math.abs(st.y)>=lim){st.y=Math.sign(st.y)*lim;st.run=false;U.tone(120,.15,"square",0,.06)}info()}
 function reset(){st.y=0;st.v=0;st.t=0;st.run=false;info()}
 bindS(host,"aM1","kg",function(v){st.m1=v;reset()});bindS(host,"aM2","kg",function(v){st.m2=v;reset()});
 $("#aGo",host).onclick=function(){if(st.t>0&&!st.run)reset();st.run=true};$("#aRs",host).onclick=reset;
 reset();return loop(function(dt){step(dt);draw()})};

/* =========================================================
   6) GORIZONTAL SIRTDA TORTISH
   ========================================================= */
S.pull=function(host,cfg){
 var st={F:cfg.F||20,al:cfg.al||0,mu:cfg.mu||.2,m:cfg.m||5,x:0,v:0};
 var sv=shell(host,slider("pF",L("Tortuvchi kuch","Сила тяги")+" F<sub>t</sub>",0,60,1,st.F,"N")+slider("pA",L("Burchak","Угол")+" α",0,60,5,st.al,"°")+slider("pMu",L("Ishqalanish koeffitsiyenti","Коэффициент трения")+" μ",0,.8,.05,st.mu,"")+slider("pM",L("Massa","Масса")+" m",1,10,.5,st.m,"kg")+
  '<div class="rd">'+rd("N = mg − F<sub>t</sub>sinα","pN")+rd(L("Ishqalanish kuchi","Сила трения")+" F<sub>ishq</sub>","pFr")+rd("F<sub>x</sub> = F<sub>t</sub>cosα − F<sub>ishq</sub>","pFx")+rd(L("Tezlanish","Ускорение")+" a","pAc",1)+'</div><div id="pMsg"></div>','psv');
 function calc(){var r=st.al*Math.PI/180,Fx=st.F*Math.cos(r),Fy=st.F*Math.sin(r),N=Math.max(0,st.m*g-Fy),fr=st.mu*N,moving=Fx>fr+1e-9,net=moving?Fx-fr:0;return {Fx:Fx,Fy:Fy,N:N,fr:moving?fr:Fx,frMax:fr,a:net/st.m,moving:moving}}
 function info(){var c=calc();setRd(host,"pN",num(c.N),"N");setRd(host,"pFr",num(c.fr),"N");setRd(host,"pFx",num(c.moving?c.Fx-c.fr:0),"N");setRd(host,"pAc",num(c.a),"m/s²");
  $("#pMsg",host).innerHTML=c.moving?'<div class="sim-msg ok">'+L("Jism tezlanish bilan harakatlanadi","Тело движется с ускорением")+'</div>':'<div class="sim-msg warn">'+L("F<sub>t</sub>cosα ≤ μN — jism joyidan qo‘zg‘almaydi (tinchlikdagi ishqalanish)","F<sub>t</sub>cosα ≤ μN — тело не сдвигается (трение покоя)")+'</div>'}
 function draw(){var c=calc(),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',fy=470,bx=430+((st.x*60)%500+500)%500-250,bw=150,bh=100,cx=bx+bw/2,cy=fy-bh/2,kf=4.2,r=st.al*Math.PI/180;
  t+='<rect x="0" y="'+fy+'" width="1000" height="230" fill="'+css("--panel")+'"/><line x1="0" y1="'+fy+'" x2="1000" y2="'+fy+'" stroke="'+css("--text")+'" stroke-width="4"/>';
  for(var i=0;i<26;i++){var hx=((i*40-st.x*60)%1040+1040)%1040-20;t+='<line x1="'+hx+'" y1="'+(fy+4)+'" x2="'+(hx-16)+'" y2="'+(fy+22)+'" stroke="'+css("--line2")+'" stroke-width="3"/>'}
  t+='<rect x="'+bx+'" y="'+(fy-bh)+'" width="'+bw+'" height="'+bh+'" rx="10" fill="'+CA+'"/><text x="'+cx+'" y="'+(cy+8)+'" text-anchor="middle" class="lbl" fill="#0b1020">m = '+num(st.m)+' kg</text>';
  t+=arrow(cx,cy,cx,cy+st.m*g*kf*.45,CG,6)+lab(cx+12,cy+st.m*g*kf*.45-8,"mg",CG);
  if(c.N>0)t+=arrow(cx-30,fy-bh,cx-30,fy-bh-c.N*kf*.45,CN,6)+lab(cx-42,fy-bh-c.N*kf*.45+20,"N",CN,"end");
  if(st.F>0){var ex=bx+bw,ey=cy;t+=arrow(ex,ey,ex+st.F*kf*Math.cos(r)*2,ey-st.F*kf*Math.sin(r)*2,CF,6)+lab(ex+st.F*kf*Math.cos(r)*2+10,ey-st.F*kf*Math.sin(r)*2,"F<tspan font-size=\"14\" dy=\"5\">t</tspan>",CF);
   if(st.al>0)t+='<path d="M'+(ex+60)+' '+ey+'A60 60 0 0 0 '+(ex+60*Math.cos(r))+' '+(ey-60*Math.sin(r))+'" fill="none" stroke="'+css("--muted")+'" stroke-width="2"/>'+lab(ex+70,ey-10,"α",css("--muted"))}
  if(c.fr>0)t+=arrow(bx,fy-14,bx-c.fr*kf*2,fy-14,CR,6)+lab(bx-c.fr*kf*2-8,fy-24,"F<tspan font-size=\"14\" dy=\"5\">ishq</tspan>",CR,"end");
  if(c.a>0)t+=arrow(cx-40,fy-bh-70,cx+40,fy-bh-70,CV,5)+lab(cx+50,fy-bh-62,"a",CV);
  sv.innerHTML=t}
 ["pF","pA","pMu","pM"].forEach(function(id){var u={pF:"N",pA:"°",pMu:"",pM:"kg"}[id];bindS(host,id,u,function(v){if(id==="pF")st.F=v;if(id==="pA")st.al=v;if(id==="pMu")st.mu=v;if(id==="pM")st.m=v;st.v=0;info()})});
 info();return loop(function(dt){var c=calc();if(c.moving){st.v=Math.min(st.v+c.a*dt,4);st.x+=st.v*dt}else st.v=0;draw()})};

/* =========================================================
   7) QIYA TEKISLIK
   ========================================================= */
S.incline=function(host,cfg){
 var lab_=!!cfg.lab,st={al:cfg.al||30,mu:cfg.mu!==undefined?cfg.mu:.2,m:cfg.m||2,l:cfg.l||1.2,mode:cfg.mode||"slide",s:0,v:0,rows:[]};
 var side=slider("iA",L("Qiyalik burchagi","Угол наклона")+" α",0,60,1,st.al,"°")+slider("iMu",L("Ishqalanish koeffitsiyenti","Коэффициент трения")+" μ",0,1,.05,st.mu,"")+slider("iM",L("Jism massasi","Масса тела")+" m",.5,10,.5,st.m,"kg")+slider("iL",L("Tekislik uzunligi","Длина плоскости")+" l",.5,3,.1,st.l,"m")+
  '<div class="chips"><button data-md="slide"'+(st.mode==="slide"?' class="on"':'')+'>'+L("O‘zi sirpanadi","Скатывается само")+'</button><button data-md="up"'+(st.mode==="up"?' class="on"':'')+'>'+L("Yuqoriga tekis tortish","Тянуть вверх равномерно")+'</button></div>'+
  '<div class="rd" id="iRd"></div><div class="sim-f" id="iF"></div><div id="iMsg"></div>'+(lab_?'<button class="pbtn gold" id="iMeas">'+ic("check")+L("O‘lchash va yozish","Измерить и записать")+'</button><div id="iTab"></div>':'');
 var sv=shell(host,side,"isv");
 function c(){var r=st.al*Math.PI/180,s=Math.sin(r),co=Math.cos(r),P=st.m*g,N=P*co,fr=st.mu*N,h=st.l*s,down=P*s,slides=down>fr+1e-9,a=slides?(down-fr)/st.m:0,Fup=P*s+fr,eta=Fup>0?P*h/(Fup*st.l):1;return {r:r,P:P,N:N,fr:fr,h:h,down:down,slides:slides,a:a,Fup:Fup,eta:eta,Au:P*h,At:Fup*st.l}}
 function info(){var k=c(),t="";
  if(st.mode==="slide"){t=rd("mg·sinα","r1")+rd("N = mg·cosα","r2")+rd(L("Ishqalanish","Трение")+" μN","r3")+rd(L("Tezlanish","Ускорение")+" a","r4",1);$("#iRd",host).innerHTML=t;setRd(host,"r1",num(k.down),"N");setRd(host,"r2",num(k.N),"N");setRd(host,"r3",num(k.slides?k.fr:k.down),"N");setRd(host,"r4",num(k.a),"m/s²");
   $("#iF",host).innerHTML="a = g(sinα − μcosα)";$("#iMsg",host).innerHTML=k.slides?'<div class="sim-msg ok">'+L("Jism tezlanish bilan sirpanadi","Тело скользит с ускорением")+'</div>':'<div class="sim-msg warn">'+L("mg·sinα ≤ μ·mg·cosα — jism tinch turadi (tgα ≤ μ)","mg·sinα ≤ μ·mg·cosα — тело покоится (tgα ≤ μ)")+'</div>'}
  else{t=rd(L("Balandlik","Высота")+" h = l·sinα","r1")+rd(L("Tortish kuchi","Сила тяги")+" F","r2")+rd(L("Foydali ish","Полезная работа")+" A<sub>f</sub> = mgh","r3")+rd(L("To‘liq ish","Полная работа")+" A<sub>t</sub> = F·l","r4")+rd(L("FIK","КПД")+" η","r5",1);$("#iRd",host).innerHTML=t;
   setRd(host,"r1",num(k.h),"m");setRd(host,"r2",num(k.Fup),"N");setRd(host,"r3",num(k.Au),"J");setRd(host,"r4",num(k.At),"J");setRd(host,"r5",num(k.eta*100),"%");
   $("#iF",host).innerHTML='η = <span class="fr"><i>A<sub>f</sub></i><i>A<sub>t</sub></i></span>·100% = <span class="fr"><i>mgh</i><i>Fl</i></span>·100%';$("#iMsg",host).innerHTML=st.mu===0?'<div class="sim-msg ok">'+L("Ishqalanishsiz: η = 100%. Kuchdan yutamiz, lekin yo‘ldan yutqazamiz.","Без трения: η = 100%. Выигрыш в силе, но проигрыш в пути.")+'</div>':""}}
 function draw(){var k=c(),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',ox=90,oy=610,r=k.r,Lp=Math.min(820,540/Math.max(.05,Math.sin(r))),tx=ox+Lp*Math.cos(r),ty=oy-Lp*Math.sin(r);
  t+='<path d="M'+ox+' '+oy+'L'+tx+' '+ty+'L'+tx+' '+oy+'Z" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="4" stroke-linejoin="round"/><line x1="0" y1="'+oy+'" x2="1000" y2="'+oy+'" stroke="'+css("--text")+'" stroke-width="4"/>';
  t+='<path d="M'+(ox+70)+' '+oy+'A70 70 0 0 0 '+(ox+70*Math.cos(r))+' '+(oy-70*Math.sin(r))+'" fill="none" stroke="'+CA+'" stroke-width="3"/>'+lab(ox+80,oy-14,"α = "+st.al+"°",CA);
  if(st.mode==="up")t+=lab(tx+14,(oy+ty)/2,"h",css("--muted"))+lab((ox+tx)/2-20,(oy+ty)/2-14,"l",css("--muted"),"end");
  var pos=st.mode==="slide"?Math.max(0,Math.min(1,1-st.s)):Math.max(0,Math.min(1,st.s)),d=.12+pos*.76,bx=ox+Lp*d*Math.cos(r),by=oy-Lp*d*Math.sin(r),bw=130,bh=92;
  t+='<g transform="translate('+bx+' '+by+') rotate('+(-st.al)+')"><rect x="'+(-bw/2)+'" y="'+(-bh)+'" width="'+bw+'" height="'+bh+'" rx="8" fill="'+CA+'"/><text y="'+(-bh/2+8)+'" text-anchor="middle" class="lbl" fill="#0b1020" style="font-size:24px">'+num(st.m)+' kg</text></g>';
  var cx=bx-Math.sin(r)*bh/2,cy=by-Math.cos(r)*bh/2,kf=170/(st.m*g);
  t+=arrow(cx,cy,cx,cy+k.P*kf,CG,6)+lab(cx+10,cy+k.P*kf+18,"mg",CG);
  t+=arrow(cx,cy,cx+Math.cos(r)*0-Math.sin(r)*0+(-Math.cos(r))*k.down*kf,cy+Math.sin(r)*k.down*kf,CG,4,"8 6");
  t+=arrow(cx,cy,cx+Math.sin(r)*k.N*kf,cy+Math.cos(r)*k.N*kf,CG,4,"8 6");
  t+=arrow(bx-Math.sin(r)*bh,by-Math.cos(r)*bh,bx-Math.sin(r)*(bh+k.N*kf),by-Math.cos(r)*(bh+k.N*kf),CN,6)+lab(bx-Math.sin(r)*(bh+k.N*kf)-10,by-Math.cos(r)*(bh+k.N*kf),"N",CN,"end");
  var fr=st.mode==="slide"?(k.slides?k.fr:k.down):k.fr,fdir=st.mode==="slide"?1:-1;
  if(fr>0)t+=arrow(bx+Math.cos(r)*bw/2*fdir,by-Math.sin(r)*bw/2*fdir,bx+Math.cos(r)*(bw/2+fr*kf)*fdir,by-Math.sin(r)*(bw/2+fr*kf)*fdir,CR,5)+lab(bx+Math.cos(r)*(bw/2+fr*kf)*fdir+10*fdir,by-Math.sin(r)*(bw/2+fr*kf)*fdir-12,"F<tspan font-size=\"14\" dy=\"5\">ishq</tspan>",CR,fdir<0?"end":null);
  if(st.mode==="up")t+=arrow(cx+Math.cos(r)*bw/2,cy-Math.sin(r)*bw/2,cx+Math.cos(r)*(bw/2+k.Fup*kf),cy-Math.sin(r)*(bw/2+k.Fup*kf),CF,6)+lab(cx+Math.cos(r)*(bw/2+k.Fup*kf)+8,cy-Math.sin(r)*(bw/2+k.Fup*kf)-10,"F",CF);
  sv.innerHTML=t}
 function step(dt){var k=c();if(st.mode==="slide"){if(k.slides){st.v+=k.a*dt;st.s+=st.v*dt/st.l;if(st.s>1.05){st.s=0;st.v=0}}else{st.s=0;st.v=0}}else{st.s+=dt*.18;if(st.s>1.05)st.s=0}}
 ["iA","iMu","iM","iL"].forEach(function(id){var u={iA:"°",iMu:"",iM:"kg",iL:"m"}[id];bindS(host,id,u,function(v){if(id==="iA")st.al=v;if(id==="iMu")st.mu=v;if(id==="iM")st.m=v;if(id==="iL")st.l=v;st.s=0;st.v=0;info()})});
 $$("[data-md]",host).forEach(function(b){b.onclick=function(){st.mode=b.dataset.md;$$("[data-md]",host).forEach(function(x){x.classList.toggle("on",x===b)});st.s=0;st.v=0;info()}});
 if(lab_){$("#iMeas",host).onclick=function(){var k=c(),F=k.Fup*(1+(Math.random()-.5)*.04),eta=k.Au/(F*st.l);st.rows.push([k.h,st.l,k.P,F,eta]);if(st.rows.length>6)st.rows.shift();U.ok();
   $("#iTab",host).innerHTML='<table class="tbl"><tr><th>h, m</th><th>l, m</th><th>P, N</th><th>F, N</th><th>η, %</th></tr>'+st.rows.map(function(r){return '<tr><td>'+num(r[0])+'</td><td>'+num(r[1])+'</td><td>'+num(r[2])+'</td><td>'+num(r[3])+'</td><td>'+num(r[4]*100)+'</td></tr>'}).join("")+'</table><p class="note">'+L("O‘rtacha η","Среднее η")+' = <b>'+num(st.rows.reduce(function(a,r){return a+r[4]},0)/st.rows.length*100)+' %</b></p>'}}
 info();return loop(function(dt){step(dt);draw()})};

/* =========================================================
   8) RICHAG: KUCH MOMENTI
   ========================================================= */
S.lever=function(host,cfg){
 var st={w:{},sel:cfg.sel||1,ang:0,piv:0};(cfg.start||[[-3,2],[2,3]]).forEach(function(p){st.w[p[0]]=(st.w[p[0]]||0)+p[1]});
 var sv=shell(host,'<h4>'+L("Yuk tanlang (N)","Выберите груз (Н)")+'</h4><div class="chips">'+[1,2,3,5].map(function(m){return '<button data-w="'+m+'"'+(m===st.sel?' class="on"':'')+'>'+m+' N</button>'}).join("")+'</div>'+
  '<p class="note">'+ic("hand")+' '+L("Richag ustidagi nuqtani bosing — yuk osiladi. Yukni bosing — olib tashlanadi. Bir bo‘linma = 10 cm.","Нажмите на точку рычага — подвесится груз. Нажмите на груз — снимется. Одно деление = 10 см.")+'</p>'+
  '<div class="rd">'+rd(L("Chap moment","Левый момент")+" ΣM<sub>1</sub>","vL")+rd(L("O‘ng moment","Правый момент")+" ΣM<sub>2</sub>","vR")+'</div><div class="sim-f">M = F·d &nbsp;·&nbsp; F<sub>1</sub>d<sub>1</sub> = F<sub>2</sub>d<sub>2</sub></div><div id="vMsg"></div><div class="chips"><button id="vClr">'+ic("reset")+L("Tozalash","Очистить")+'</button></div>','vsv');
 var CX=500,CY=330,U_=70;
 function mom(){var l=0,r=0;for(var k in st.w){var x=+k,f=st.w[k];if(x<0)l+=f*(-x)*.1;else r+=f*x*.1}return [l,r]}
 function info(){var m=mom();setRd(host,"vL",num(m[0]),"N·m");setRd(host,"vR",num(m[1]),"N·m");var bal=Math.abs(m[0]-m[1])<1e-9;
  $("#vMsg",host).innerHTML=bal?'<div class="sim-msg ok">'+L("Muvozanat! M₁ = M₂","Равновесие! M₁ = M₂")+'</div>':'<div class="sim-msg warn">'+(m[0]>m[1]?L("Chap tomon og‘ir — richag chapga og‘adi","Левый момент больше — рычаг наклоняется влево"):L("O‘ng tomon og‘ir — richag o‘ngga og‘adi","Правый момент больше — рычаг наклоняется вправо"))+'</div>'}
 function draw(){var m=mom(),tgt=Math.max(-12,Math.min(12,(m[1]-m[0])*6));st.ang+=(tgt-st.ang)*.08;var t=grid(),r=st.ang*Math.PI/180;
  t+='<path d="M'+CX+' '+CY+'L'+(CX-50)+' 600H'+(CX+50)+'Z" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="4"/><rect x="0" y="600" width="1000" height="100" fill="'+css("--panel")+'"/>';
  t+='<g transform="rotate('+st.ang+' '+CX+' '+CY+')"><rect x="'+(CX-6*U_-20)+'" y="'+(CY-14)+'" width="'+(12*U_+40)+'" height="28" rx="8" fill="#a16207"/>';
  for(var i=-6;i<=6;i++){var x=CX+i*U_;t+='<circle cx="'+x+'" cy="'+CY+'" r="'+(i?8:12)+'" fill="'+(i?"#fde68a":css("--text"))+'" data-h="'+i+'" style="cursor:pointer"/>'+(i?'<text x="'+x+'" y="'+(CY-24)+'" text-anchor="middle" class="lbl" fill="'+css("--muted")+'" style="font-size:13px">'+Math.abs(i)+'</text>':'')}
  t+='</g>';
  for(var k in st.w){var i2=+k,f=st.w[k],hx=CX+i2*U_*Math.cos(r),hy=CY+i2*U_*Math.sin(r),bh=26+f*10;
   t+='<line x1="'+hx+'" y1="'+hy+'" x2="'+hx+'" y2="'+(hy+70)+'" stroke="'+css("--text")+'" stroke-width="3"/><g data-rm="'+k+'" style="cursor:pointer"><rect x="'+(hx-28)+'" y="'+(hy+70)+'" width="56" height="'+bh+'" rx="8" fill="'+(i2<0?CV:CA)+'"/><text x="'+hx+'" y="'+(hy+70+bh/2+6)+'" text-anchor="middle" class="lbl" fill="#0b1020">'+f+' N</text></g>'}
  sv.innerHTML=t;
  $$("[data-h]",sv).forEach(function(e){e.onclick=function(){var h=+e.getAttribute("data-h");if(!h)return;st.w[h]=(st.w[h]||0)+st.sel;U.flip();info()}});
  $$("[data-rm]",sv).forEach(function(e){e.onclick=function(){delete st.w[e.getAttribute("data-rm")];U.flip();info()}})}
 $$("[data-w]",host).forEach(function(b){b.onclick=function(){st.sel=+b.dataset.w;$$("[data-w]",host).forEach(function(x){x.classList.toggle("on",x===b)})}});
 $("#vClr",host).onclick=function(){st.w={};info()};
 info();var stop=0,alive=true;(function f(){if(!alive||!host.isConnected)return;draw();stop=setTimeout(function(){requestAnimationFrame(f)},40)})();return function(){alive=false;clearTimeout(stop)}};

/* =========================================================
   9) BLOKLAR: KO‘CHMAS, KO‘CHAR, POLISPAST
   ========================================================= */
S.pulleys=function(host,cfg){
 var st={type:cfg.kind||0,P:cfg.P||200,h:0,run:false};
 var T=[[L("Ko‘chmas blok","Неподвижный блок"),1],[L("Ko‘char blok","Подвижный блок"),2],[L("Polispast (2 ko‘char)","Полиспаст (2 подвижных)"),4]];
 var sv=shell(host,'<div class="chips">'+T.map(function(x,i){return '<button data-t="'+i+'"'+(i===st.type?' class="on"':'')+'>'+x[0]+'</button>'}).join("")+'</div>'+slider("yP",L("Yuk og‘irligi","Вес груза")+" P",50,600,10,st.P,"N")+
  '<div class="chips"><button id="yGo" class="on">'+ic("play")+L("Ko‘tarish","Поднять")+'</button></div><div class="rd">'+rd(L("Kerakli kuch","Нужная сила")+" F","yF",1)+rd(L("Kuchdan yutuq","Выигрыш в силе"),"yG")+rd(L("Yuk ko‘tarilishi","Подъём груза")+" h","yH")+rd(L("Arqon tortildi","Вытянуто верёвки")+" s","yS")+'</div><div class="sim-f" id="yF2"></div><p class="note">'+L("Mexanikaning «oltin qoidasi»: kuchdan necha marta yutsak, masofadan shuncha marta yutqazamiz.","«Золотое правило» механики: во сколько раз выигрываем в силе, во столько же раз проигрываем в расстоянии.")+'</p>','ysv');
 function n(){return T[st.type][1]}
 function info(){setRd(host,"yF",num(st.P/n()),"N");setRd(host,"yG",n()+" "+L("marta","раз(а)"),"");setRd(host,"yH",num(st.h),"m");setRd(host,"yS",num(st.h*n()),"m");$("#yF2",host).innerHTML=n()===1?"F = P":"F = P / "+n()+" , s = "+n()+"h"}
 function wheel(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="5"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="'+css("--text")+'"/>'}
 function draw(){var t=grid(),K=180,dh=st.h*K,col=css("--text"),N=n();
  t+='<rect x="200" y="30" width="600" height="20" fill="'+css("--muted")+'"/><rect x="0" y="640" width="1000" height="60" fill="'+css("--panel")+'"/>';
  var ly=520-dh,hx;/* yuk holati */
  if(N===1){t+='<line x1="500" y1="50" x2="500" y2="110" stroke="'+col+'" stroke-width="6"/>'+wheel(500,150,50)+'<line x1="450" y1="150" x2="450" y2="'+ly+'" stroke="'+col+'" stroke-width="3"/><line x1="550" y1="150" x2="550" y2="'+(330+dh)+'" stroke="'+col+'" stroke-width="3"/>';hx=450}
  else if(N===2){var my=ly-60;t+='<line x1="380" y1="50" x2="380" y2="'+my+'" stroke="'+col+'" stroke-width="3"/>'+wheel(440,my,60)+'<line x1="500" y1="'+my+'" x2="500" y2="150" stroke="'+col+'" stroke-width="3"/>'+'<line x1="560" y1="50" x2="560" y2="100" stroke="'+col+'" stroke-width="6"/>'+wheel(560,150,60)+'<line x1="620" y1="150" x2="620" y2="'+(330+dh*2)+'" stroke="'+col+'" stroke-width="3"/><line x1="440" y1="'+my+'" x2="440" y2="'+ly+'" stroke="'+col+'" stroke-width="4"/>';hx=440}
  else{var my2=ly-60;t+='<line x1="500" y1="50" x2="500" y2="90" stroke="'+col+'" stroke-width="6"/>'+wheel(470,140,44)+wheel(560,140,44)+'<rect x="420" y="'+(my2-50)+'" width="190" height="16" rx="6" fill="'+css("--muted")+'"/>'+wheel(470,my2,40)+wheel(560,my2,40);
   [430,510,520,600].forEach(function(x,i){t+='<line x1="'+x+'" y1="'+(i%2?140:140)+'" x2="'+x+'" y2="'+my2+'" stroke="'+col+'" stroke-width="3"/>'});t+='<line x1="604" y1="140" x2="680" y2="'+(330+dh*4)+'" stroke="'+col+'" stroke-width="3"/><line x1="515" y1="'+(my2+40)+'" x2="515" y2="'+ly+'" stroke="'+col+'" stroke-width="4"/>';hx=515}
  t+='<rect x="'+(hx-55)+'" y="'+ly+'" width="110" height="90" rx="10" fill="'+CA+'"/><text x="'+hx+'" y="'+(ly+52)+'" text-anchor="middle" class="lbl" fill="#0b1020">P = '+st.P+' N</text>';
  var fx=N===1?550:N===2?620:680,fyy=N===1?330+dh:N===2?330+dh*2:330+dh*4;t+=arrow(fx,fyy,fx,fyy+40+st.P/N*.25,CF,6)+lab(fx+14,fyy+40,"F = "+num(st.P/N)+" N",CF);
  sv.innerHTML=t}
 $$("[data-t]",host).forEach(function(b){b.onclick=function(){st.type=+b.dataset.t;$$("[data-t]",host).forEach(function(x){x.classList.toggle("on",x===b)});st.h=0;st.run=false;info()}});
 bindS(host,"yP","N",function(v){st.P=v;info()});$("#yGo",host).onclick=function(){st.h=0;st.run=true};
 info();return loop(function(dt){if(st.run){st.h+=dt*.25;var max=n()===4?.6:n()===2?1:1.2;if(st.h>=max){st.h=max;st.run=false}info()}draw()})};
})();
