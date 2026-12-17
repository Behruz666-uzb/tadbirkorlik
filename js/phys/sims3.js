/* =========================================================
   Fizika simulyatorlari (3-qism) — II–III bob: tebranishlar, to‘lqinlar, suyuqliklar
     oscill — erkin, so‘nuvchi va majburiy tebranishlar, rezonans egri chizig‘i
     wave   — ko‘ndalang va bo‘ylama to‘lqinlar, λ = υ/ν
     sound  — tovush: balandlik, qattiqlik, muhitdagi tezlik, aks sado
     pipe   — oqim uzluksizligi va Bernulli tenglamasi (manometr naychalari)
     aero   — qanot ko‘taruvchi kuchi, Magnus effekti, Torrichelli formulasi
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,RU=PL.ru,num=U.num,ic=U.ic,S=PH.SIMS;
function L(u,r){return RU?r:u}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#22d3ee"}
function arrow(x1,y1,x2,y2,col,w){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<3)return "";w=w||7;var ux=dx/l,uy=dy/l,h=Math.min(28,l*.45),hw=h*.55,bx=x2-ux*h,by=y2-uy*h;
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/><path d="M'+x2+' '+y2+'L'+(bx-uy*hw)+' '+(by+ux*hw)+'L'+(bx+uy*hw)+' '+(by-ux*hw)+'Z" fill="'+col+'"/>'}
function lab(x,y,t,col,anchor,size){return '<text x="'+x+'" y="'+y+'" class="lblx" fill="'+col+'"'+(anchor?' text-anchor="'+anchor+'"':'')+' style="font-size:'+(size||26)+'px" paint-order="stroke" stroke="'+css("--bg2")+'" stroke-width="6" stroke-linejoin="round">'+t+'</text>'}
function slider(id,label,min,max,step,val,unit){return '<div class="sl"><label for="'+id+'">'+label+' <b id="'+id+'V">'+num(val)+' '+unit+'</b></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function rd(lbl,id,hl){return '<div class="rd-i'+(hl?" hl":"")+'"><span>'+lbl+'</span><b id="'+id+'">—</b></div>'}
function setRd(host,id,v,unit){var e=$("#"+id,host);if(e)e.innerHTML=v+(unit?'<small>'+unit+'</small>':'')}
function bindS(host,id,unit,fn){var s=$("#"+id,host);s.oninput=function(){$("#"+id+"V",host).textContent=num(+s.value)+" "+unit;fn(+s.value)}}
function chips(name,list,cur){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(i===cur?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
var CV="#22d3ee",CF="#f472b6",CG="#60a5fa",CN="#4ade80",CA="#fbbf24",CR="#fb7185",CP="#a78bfa";

/* =========================================================
   1) TEBRANISHLAR VA REZONANS
   ========================================================= */
S.oscill=function(host,cfg){
 var st={mode:cfg.mode||0,k:cfg.k||40,m:cfg.m||1,b:cfg.b!==undefined?cfg.b:.4,fd:cfg.fd||1,x:.12,v:0,t:0,hist:[],F0:4};
 var sv=shell(host,chips("om",[L("Erkin","Свободные"),L("So‘nuvchi","Затухающие"),L("Majburiy","Вынужденные")],st.mode)+
  slider("oK",L("Bikrlik","Жёсткость")+" k",10,100,1,st.k,"N/m")+slider("oM",L("Massa","Масса")+" m",.2,3,.1,st.m,"kg")+'<div id="oB">'+slider("oBb",L("Qarshilik","Сопротивление")+" b",.05,2,.05,st.b,"kg/s")+'</div><div id="oD">'+slider("oF",L("Tashqi kuch chastotasi","Частота внешней силы")+" ν<sub>t</sub>",.2,2.5,.01,st.fd,"Hz")+'</div>'+
  '<div class="rd">'+rd(L("Xususiy chastota","Собственная частота")+" ν₀","oN0")+rd(L("Davr","Период")+" T₀","oT0")+rd(L("Amplituda","Амплитуда")+" A","oA",1)+'</div><div id="oMsg"></div>'+
  '<div class="chips"><button id="oRs">'+ic("reset")+L("Qayta boshlash","Сначала")+'</button></div>','osv');
 function w0(){return Math.sqrt(st.k/st.m)}
 function info(){setRd(host,"oN0",num(w0()/(2*Math.PI)),"Hz");setRd(host,"oT0",num(2*Math.PI/w0()),"s");$("#oB",host).style.display=st.mode?"":"none";$("#oD",host).style.display=st.mode===2?"":"none";
  var m="";if(st.mode===2){var r=Math.abs(st.fd*2*Math.PI-w0())/w0();m=r<.04?'<div class="sim-msg warn">'+L("REZONANS! ν<sub>t</sub> ≈ ν₀ — amplituda keskin ortdi","РЕЗОНАНС! ν<sub>в</sub> ≈ ν₀ — амплитуда резко выросла")+'</div>':""}else if(st.mode===0)m='<div class="sim-msg ok">'+L("Qarshilik yo‘q — tebranish so‘nmaydi","Сопротивления нет — колебания не затухают")+'</div>';$("#oMsg",host).innerHTML=m}
 function ampTh(fd){var w=fd*2*Math.PI,a=st.F0/st.m/Math.sqrt(Math.pow(w0()*w0()-w*w,2)+Math.pow(st.b/st.m*w,2));return a}
 function reset(){st.x=st.mode===2?0:.12;st.v=0;st.t=0;st.hist=[]}
 function step(dt){var n=8,h=dt/n;for(var i=0;i<n;i++){var b=st.mode?st.b:0,F=st.mode===2?st.F0*Math.cos(2*Math.PI*st.fd*st.t):0,a=(-st.k*st.x-b*st.v+F)/st.m;st.v+=a*h;st.x+=st.v*h;st.t+=h}
  st.hist.push([st.t,st.x]);while(st.hist.length&&st.t-st.hist[0][0]>8)st.hist.shift()}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',K=620,X=Math.max(-.3,Math.min(.3,st.x)),bx=480+X*K;
  /* prujina va yuk */t+='<rect x="40" y="110" width="20" height="120" fill="'+css("--muted")+'"/><line x1="40" y1="230" x2="760" y2="230" stroke="'+css("--line2")+'" stroke-width="4"/>';
  var d="M60 170";for(var c=1;c<=14;c++)d+="L"+(60+(bx-110-60)*c/14)+" "+(170+(c%2?-22:22));d+="L"+(bx-60)+" 170";t+='<path d="'+d+'" fill="none" stroke="'+CP+'" stroke-width="5" stroke-linejoin="round"/>';
  t+='<rect x="'+(bx-60)+'" y="120" width="120" height="110" rx="12" fill="'+CA+'"/><text x="'+bx+'" y="185" text-anchor="middle" class="lbl" fill="#0b1020" style="font-size:24px">'+num(st.m)+' kg</text><line x1="480" y1="100" x2="480" y2="250" stroke="'+css("--muted")+'" stroke-dasharray="6 6" stroke-width="2"/>';
  if(st.mode===2){var F=st.F0*Math.cos(2*Math.PI*st.fd*st.t);t+=arrow(bx+60,175,bx+60+F*18,175,CF,6)}
  /* x(t) grafigi */var gx=60,gy=330,gw=560,gh=300,mid=gy+gh/2;t+='<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="12" fill="'+css("--panel")+'"/><line x1="'+gx+'" y1="'+mid+'" x2="'+(gx+gw)+'" y2="'+mid+'" stroke="'+css("--line2")+'"/>';
  if(st.hist.length>1){var t0=st.t-8,pts=st.hist.map(function(p){return (gx+(p[0]-t0)/8*gw).toFixed(1)+","+(mid-Math.max(-.3,Math.min(.3,p[1]))/.3*gh*.45).toFixed(1)}).join(" ");t+='<polyline points="'+pts+'" fill="none" stroke="'+CV+'" stroke-width="4"/>'}
  t+='<text x="'+(gx+10)+'" y="'+(gy+28)+'" class="lbl" fill="'+css("--muted")+'">x(t)</text>';
  /* rezonans egri chizig‘i */if(st.mode===2){var rx=660,ry=330,rw=300,rh=300,max=.3,p="";for(var i=0;i<=60;i++){var f=.2+2.3*i/60,a=Math.min(max,ampTh(f));p+=(i?"L":"M")+(rx+rw*i/60).toFixed(1)+" "+(ry+rh-a/max*(rh-20)).toFixed(1)}
   var cx=rx+rw*(st.fd-.2)/2.3,ca=Math.min(max,ampTh(st.fd));t+='<rect x="'+rx+'" y="'+ry+'" width="'+rw+'" height="'+rh+'" rx="12" fill="'+css("--panel")+'"/><path d="'+p+'" fill="none" stroke="'+CR+'" stroke-width="4"/><circle cx="'+cx+'" cy="'+(ry+rh-ca/max*(rh-20))+'" r="10" fill="'+CA+'"/>'+
   '<line x1="'+(rx+rw*(w0()/(2*Math.PI)-.2)/2.3)+'" y1="'+ry+'" x2="'+(rx+rw*(w0()/(2*Math.PI)-.2)/2.3)+'" y2="'+(ry+rh)+'" stroke="'+css("--muted")+'" stroke-dasharray="6 6"/><text x="'+(rx+10)+'" y="'+(ry+28)+'" class="lbl" fill="'+css("--muted")+'">A(ν<tspan font-size="12" dy="4">t</tspan>)</text>'}
  sv.innerHTML=t;var amp=0;st.hist.forEach(function(p){if(st.t-p[0]<2.5)amp=Math.max(amp,Math.abs(p[1]))});setRd(host,"oA",num(amp*100),"cm")}
 bindC(host,"om",function(i){st.mode=i;reset();info()});
 bindS(host,"oK","N/m",function(v){st.k=v;info()});bindS(host,"oM","kg",function(v){st.m=v;info()});bindS(host,"oBb","kg/s",function(v){st.b=v});bindS(host,"oF","Hz",function(v){st.fd=v;info()});
 $("#oRs",host).onclick=function(){reset()};info();var acc=0;return loop(function(dt){step(dt);acc+=dt;if(acc>.4){acc=0;info()}draw()})};

/* =========================================================
   2) TO‘LQINLAR
   ========================================================= */
S.wave=function(host,cfg){
 var st={type:cfg.wtype||0,nu:cfg.nu||1,v:cfg.v||2,A:cfg.A||40,t:0,run:true};
 var sv=shell(host,chips("wt",[L("Ko‘ndalang","Поперечная"),L("Bo‘ylama","Продольная")],st.type)+slider("wN",L("Chastota","Частота")+" ν",.2,3,.1,st.nu,"Hz")+slider("wV",L("Tarqalish tezligi","Скорость распространения")+" υ",.5,5,.1,st.v,"m/s")+slider("wA",L("Amplituda","Амплитуда")+" A",10,60,1,st.A,"px")+
  '<div class="rd">'+rd(L("Davr","Период")+" T = 1/ν","wT")+rd(L("To‘lqin uzunligi","Длина волны")+" λ = υ/ν","wL",1)+'</div><div class="chips"><button id="wP">'+ic("pause")+L("To‘xtatish","Пауза")+'</button></div>'+
  '<p class="note">'+L("Qizil zarra o‘z joyida tebranadi — to‘lqin moddani emas, energiyani tashiydi.","Красная частица колеблется на месте — волна переносит энергию, а не вещество.")+'</p>','wsv');
 var K=180;/* 1 m = 180 px */
 function info(){setRd(host,"wT",num(1/st.nu),"s");setRd(host,"wL",num(st.v/st.nu),"m")}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',lam=st.v/st.nu*K,k=2*Math.PI/lam,w=2*Math.PI*st.nu,y0=330,N=st.type?90:60;
  for(var g=0;g<=1000;g+=K){t+='<line x1="'+g+'" y1="90" x2="'+g+'" y2="600" stroke="'+css("--line")+'"/>';t+='<text x="'+(g+4)+'" y="630" class="lbl" fill="'+css("--muted")+'">'+(g/K)+' m</text>'}
  if(!st.type){var d="";for(var x=0;x<=1000;x+=5){var y=y0-st.A*Math.sin(w*st.t-k*x);d+=(x?"L":"M")+x+" "+y.toFixed(1)}t+='<path d="'+d+'" fill="none" stroke="'+CV+'" stroke-width="3" opacity=".5"/>';
   for(var i=0;i<N;i++){var x2=i*1000/(N-1),y2=y0-st.A*Math.sin(w*st.t-k*x2);t+='<circle cx="'+x2+'" cy="'+y2+'" r="'+(i===20?13:8)+'" fill="'+(i===20?CR:CV)+'"/>'}}
  else{for(var r=0;r<6;r++)for(var j=0;j<N;j++){var x0=j*1000/(N-1),xx=x0+st.A*.6*Math.sin(w*st.t-k*x0),yy=y0-110+r*44,hl=(j===30&&r===2);t+='<circle cx="'+xx.toFixed(1)+'" cy="'+yy+'" r="'+(hl?11:6)+'" fill="'+(hl?CR:CV)+'" opacity="'+(hl?1:.8)+'"/>'}}
  /* λ o‘lchagichi */var lx=60;if(lam<900){t+='<line x1="'+lx+'" y1="140" x2="'+(lx+lam)+'" y2="140" stroke="'+CA+'" stroke-width="4"/><line x1="'+lx+'" y1="126" x2="'+lx+'" y2="154" stroke="'+CA+'" stroke-width="4"/><line x1="'+(lx+lam)+'" y1="126" x2="'+(lx+lam)+'" y2="154" stroke="'+CA+'" stroke-width="4"/>'+lab(lx+lam/2,124,"λ = "+num(st.v/st.nu)+" m",CA,"middle")}
  t+=arrow(820,560,960,560,CN,6)+lab(820,545,"υ",CN);
  sv.innerHTML=t}
 bindC(host,"wt",function(i){st.type=i});bindS(host,"wN","Hz",function(v){st.nu=v;info()});bindS(host,"wV","m/s",function(v){st.v=v;info()});bindS(host,"wA","px",function(v){st.A=v});
 $("#wP",host).onclick=function(){st.run=!st.run;this.innerHTML=st.run?ic("pause")+L("To‘xtatish","Пауза"):ic("play")+L("Davom etish","Продолжить")};
 info();return loop(function(dt){if(st.run)st.t+=dt;draw()})};

/* =========================================================
   3) TOVUSH
   ========================================================= */
S.sound=function(host,cfg){
 var MED=[[L("Havo (20 °C)","Воздух (20 °C)"),343],[L("Suv","Вода"),1480],[L("Po‘lat","Сталь"),5100],[L("Havo (0 °C)","Воздух (0 °C)"),330]];
 var st={f:cfg.f||440,db:cfg.db||60,med:0,d:cfg.d||170,t:0,play:false,echo:false,et:0},ac=null,osc=null,gn=null;
 var sv=shell(host,slider("sF",L("Chastota (balandlik)","Частота (высота)")+" ν",50,2000,10,st.f,"Hz")+slider("sD",L("Qattiqlik","Громкость"),20,120,5,st.db,"dB")+
  '<div class="chips"><button id="sPl" class="on">'+ic("sound")+L("Eshitish","Послушать")+'</button></div><div id="sLv"></div>'+
  '<h4>'+L("Muhit va aks sado","Среда и эхо")+'</h4>'+chips("sm",MED.map(function(m){return m[0]}),0)+slider("sX",L("To‘siqqacha masofa","Расстояние до преграды")+" s",20,1500,10,st.d,"m")+
  '<div class="rd">'+rd(L("Tovush tezligi","Скорость звука")+" υ","sV")+rd(L("To‘lqin uzunligi","Длина волны")+" λ","sL")+rd(L("Aks sado vaqti","Время эха")+" t = 2s/υ","sE",1)+'</div><div class="chips"><button id="sEc">'+L("Aks sadoni tekshirish","Проверить эхо")+'</button></div>','ssv');
 function v(){return MED[st.med][1]}
 function level(){var d=st.db,t=d<30?L("shivirlash","шёпот"):d<50?L("sekin suhbat","тихий разговор"):d<70?L("odatiy suhbat","обычный разговор"):d<90?L("ko‘cha shovqini","шум улицы"):d<115?L("samolyot","самолёт"):L("og‘riq chegarasi!","болевой порог!");return t}
 function info(){setRd(host,"sV",num(v()),"m/s");setRd(host,"sL",num(v()/st.f),"m");setRd(host,"sE",num(2*st.d/v()),"s");
  $("#sLv",host).innerHTML='<div class="sim-msg '+(st.db>=120?"warn":"ok")+'">'+num(st.db)+' dB — '+level()+(st.f<200?L(" · past (bas) tovush"," · низкий звук"):st.f>1000?L(" · baland (ingichka) tovush"," · высокий звук"):"")+'</div>'}
 function tone(){if(!st.play||U.muted()){stopT();return}try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(!osc){osc=ac.createOscillator();gn=ac.createGain();osc.connect(gn);gn.connect(ac.destination);osc.start()}osc.frequency.value=st.f;gn.gain.value=Math.min(.25,Math.pow(10,(st.db-120)/40))}catch(e){}}
 function stopT(){try{if(osc){osc.stop();osc.disconnect()}}catch(e){}osc=null}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',sx=120,y0=300,lam=Math.max(30,Math.min(300,120*440/st.f)),amp=Math.min(1,(st.db-20)/100);
  /* karnay */t+='<rect x="40" y="'+(y0-60)+'" width="50" height="120" rx="8" fill="'+css("--muted")+'"/><path d="M90 '+(y0-40)+'L'+sx+' '+(y0-110)+'V'+(y0+110)+'L90 '+(y0+40)+'Z" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="4"/>';
  /* siqilish-siyraklanish (bo‘ylama to‘lqin) */for(var x=sx+10;x<940;x+=7){var ph=(x-sx)/lam*2*Math.PI-st.t*2*Math.PI*Math.min(st.f,5);var dens=.5+.5*amp*Math.cos(ph);t+='<line x1="'+x+'" y1="'+(y0-100)+'" x2="'+x+'" y2="'+(y0+100)+'" stroke="'+CV+'" stroke-width="3" opacity="'+(.08+.6*dens*dens).toFixed(2)+'"/>'}
  /* devor va aks sado */t+='<rect x="940" y="'+(y0-160)+'" width="40" height="320" fill="'+css("--muted")+'"/>';
  if(st.echo){var p=Math.min(1,st.et/(2*st.d/v())),hx=p<.5?sx+p*2*(940-sx):940-(p-.5)*2*(940-sx);t+='<circle cx="'+hx+'" cy="'+(y0+160)+'" r="16" fill="'+CA+'"/>'+lab(hx,y0+200,num(st.et)+" s",CA,"middle")}
  t+=lab(sx+20,y0-130,"λ ≈ "+num(v()/st.f)+" m",CA)+'<text x="40" y="650" class="lbl" fill="'+css("--muted")+'">'+MED[st.med][0]+' · υ = '+v()+' m/s · s = '+st.d+' m</text>';
  sv.innerHTML=t}
 bindS(host,"sF","Hz",function(x){st.f=x;info();tone()});bindS(host,"sD","dB",function(x){st.db=x;info();tone()});bindS(host,"sX","m",function(x){st.d=x;info()});
 bindC(host,"sm",function(i){st.med=i;info()});
 $("#sPl",host).onclick=function(){st.play=!st.play;this.innerHTML=st.play?ic("pause")+L("To‘xtatish","Стоп"):ic("sound")+L("Eshitish","Послушать");tone()};
 $("#sEc",host).onclick=function(){st.echo=true;st.et=0;U.tone(880,.08,"square",0,.06)};
 info();var stop=loop(function(dt){st.t+=dt*.05;if(st.echo){var te=2*st.d/v();st.et+=dt*te/2.5;if(st.et>=te){st.et=te;st.echo=false;U.tone(880,.08,"square",0,.03)}}draw()});
 return function(){stop();stopT();try{if(ac)ac.close()}catch(e){}}};

/* =========================================================
   4) OQIM UZLUKSIZLIGI VA BERNULLI
   ========================================================= */
S.pipe=function(host,cfg){
 var st={v1:cfg.v1||2,S1:cfg.S1||50,S2:cfg.S2||20,rho:1000,parts:[],t:0};
 for(var i=0;i<140;i++)st.parts.push({x:Math.random()*1000,y:Math.random()});
 var sv=shell(host,slider("pV",L("Keng qismdagi tezlik","Скорость в широкой части")+" υ₁",.5,5,.1,st.v1,"m/s")+slider("pS1",L("Keng kesim","Широкое сечение")+" S₁",20,80,5,st.S1,"cm²")+slider("pS2",L("Tor kesim","Узкое сечение")+" S₂",5,60,5,st.S2,"cm²")+
  chips("pr",[L("Suv","Вода"),L("Havo","Воздух")],0)+'<div class="rd">'+rd("υ₂ = S₁υ₁/S₂","pV2",1)+rd(L("Bosimlar farqi","Разность давлений")+" p₁ − p₂","pDp")+'</div><div class="sim-f">S₁υ₁ = S₂υ₂ &nbsp;·&nbsp; p + ρυ²/2 = const</div>'+
  '<p class="note">'+L("Naychalardagi suyuqlik ustuni — statik bosim. Tor joyda tezlik katta, bosim kichik!","Столбики в трубках — статическое давление. В узком месте скорость больше, давление меньше!")+'</p>','psv');
 function v2(){return st.v1*st.S1/st.S2}
 function info(){var d=st.rho*(v2()*v2()-st.v1*st.v1)/2;setRd(host,"pV2",num(v2()),"m/s");setRd(host,"pDp",num(d>=1000?d/1000:d),d>=1000?"kPa":"Pa")}
 function half(x){/* x bo‘yicha nay yarim kengligi */var h1=30+st.S1*1.6,h2=30+st.S2*1.6;if(x<330)return h1;if(x>670)return h1;if(x<420)return h1+(h2-h1)*(x-330)/90;if(x>580)return h2+(h1-h2)*(x-580)/90;return h2}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',cy=420,top="",bot="";for(var x=0;x<=1000;x+=10){top+=(x?"L":"M")+x+" "+(cy-half(x));bot+="L"+(1000-x)+" "+(cy+half(1000-x))}
  var fl=st.rho>1?"#38bdf8":"#e2e8f0";t+='<path d="'+top+bot+'Z" fill="'+fl+'" opacity=".18"/><path d="'+top+'" fill="none" stroke="'+css("--text")+'" stroke-width="5"/><path d="M0 '+(cy+half(0))+(function(){var s="";for(var x=0;x<=1000;x+=10)s+="L"+x+" "+(cy+half(x));return s})()+'" fill="none" stroke="'+css("--text")+'" stroke-width="5"/>';
  st.parts.forEach(function(p){var h=half(p.x),y=cy+(p.y-.5)*2*(h-8);t+='<circle cx="'+p.x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4" fill="'+(st.rho>1?"#38bdf8":"#f8fafc")+'"/>'});
  /* manometr naychalari */var P0=st.rho*(v2()*v2())/2,scale=st.rho>1?260/Math.max(1,P0+st.rho*.5):260/Math.max(1,P0+.6);
  [[180,st.v1],[500,v2()],[820,st.v1]].forEach(function(m){var p=P0-st.rho*m[1]*m[1]/2+(st.rho>1?st.rho*.5:.6),hh=Math.max(6,p*scale),ty=cy-half(m[0]);t+='<rect x="'+(m[0]-12)+'" y="'+(ty-300)+'" width="24" height="300" fill="none" stroke="'+css("--muted")+'" stroke-width="3"/><rect x="'+(m[0]-10)+'" y="'+(ty-hh)+'" width="20" height="'+hh+'" fill="'+fl+'" opacity=".8"/>'});
  t+=lab(180,cy+half(180)+44,"υ₁ = "+num(st.v1),CV,"middle")+lab(500,cy+half(500)+44,"υ₂ = "+num(v2()),CA,"middle")+lab(180,cy+16,"S₁",css("--text"),"middle")+lab(500,cy+16,"S₂",css("--text"),"middle");
  sv.innerHTML=t}
 bindS(host,"pV","m/s",function(v){st.v1=v;info()});bindS(host,"pS1","cm²",function(v){st.S1=Math.max(v,st.S2);info()});bindS(host,"pS2","cm²",function(v){st.S2=Math.min(v,st.S1);info()});
 bindC(host,"pr",function(i){st.rho=i?1.29:1000;info()});
 info();return loop(function(dt){st.parts.forEach(function(p){var sp=st.v1*st.S1/(half(p.x)-30)*1.6*40;p.x+=sp*dt*.9;if(p.x>1000){p.x-=1000;p.y=Math.random()}});draw()})};

/* =========================================================
   5) AERODINAMIKA: qanot, Magnus effekti, Torrichelli
   ========================================================= */
S.aero=function(host,cfg){
 var st={mode:cfg.amode||0,v:cfg.v||60,al:cfg.al||5,spin:cfg.spin||8,h:cfg.h||.8,t:0,lines:[]};
 for(var i=0;i<16;i++)st.lines.push(i);
 var sv=shell(host,chips("am",[L("Samolyot qanoti","Крыло самолёта"),L("Magnus effekti","Эффект Магнуса"),L("Torrichelli","Торричелли")],st.mode)+'<div id="aCtl"></div><div class="rd" id="aRd"></div><div class="sim-f" id="aF"></div><div id="aMsg"></div>','asv');
 function ctl(){var c="";if(st.mode===0)c=slider("aV",L("Havo oqimi tezligi","Скорость потока")+" υ",10,100,5,st.v,"m/s")+slider("aA",L("Hujum burchagi","Угол атаки")+" α",-5,15,1,st.al,"°");
  else if(st.mode===1)c=slider("aV",L("To‘p tezligi","Скорость мяча")+" υ",5,35,1,st.v>35?20:st.v,"m/s")+slider("aS",L("Aylanish","Вращение")+" n",-15,15,1,st.spin,L("ayl/s","об/с"));
  else c=slider("aH",L("Tirqishgacha chuqurlik","Глубина до отверстия")+" h",.1,1.5,.05,st.h,"m");
  $("#aCtl",host).innerHTML=c;if(st.mode===1&&st.v>35)st.v=20;
  if($("#aV",host))bindS(host,"aV","m/s",function(v){st.v=v;info()});if($("#aA",host))bindS(host,"aA","°",function(v){st.al=v;info()});if($("#aS",host))bindS(host,"aS",L("ayl/s","об/с"),function(v){st.spin=v;info()});if($("#aH",host))bindS(host,"aH","m",function(v){st.h=v;info()});info()}
 function info(){var r="",f="",m="";
  if(st.mode===0){var cl=Math.max(0,.3+.1*st.al),Fk=.5*1.29*st.v*st.v*cl*30;r='<div class="rd-i hl"><span>'+L("Ko‘taruvchi kuch","Подъёмная сила")+' F<sub>k</sub></span><b>'+num(Fk/1000)+'<small>kN</small></b></div>';f="F<sub>k</sub> = p₂S − p₁S";m='<p class="note">'+L("Hisob: qanot yuzi 30 m² (namuna).","Расчёт: площадь крыла 30 м² (пример).")+'</p>'}
  else if(st.mode===1){r='<div class="rd-i hl"><span>'+L("Og‘ish tomoni","Сторона отклонения")+'</span><b>'+(st.spin===0?"—":st.spin>0?L("chapga","влево"):L("o‘ngga","вправо"))+'</b></div>';f=L("Aylanish oqim bilan bir tomonda — tezlik katta, bosim kichik","Где вращение совпадает с потоком — скорость больше, давление меньше")}
  else{var u=Math.sqrt(2*9.81*st.h);r='<div class="rd-i hl"><span>'+L("Oqib chiqish tezligi","Скорость истечения")+' υ</span><b>'+num(u)+'<small>m/s</small></b></div>';f='υ = <span class="sq"><i>2gh</i></span>';m='<p class="note">'+L("Tezlik tirqish yuzasiga bog‘liq emas — faqat chuqurlik h ga.","Скорость не зависит от площади отверстия — только от глубины h.")+'</p>'}
  $("#aRd",host).innerHTML=r;$("#aF",host).innerHTML=f;$("#aMsg",host).innerHTML=m}
 function wing(t){var a=st.al*Math.PI/180,cx=500,cy=360,s="";s+='<g transform="rotate('+(-st.al)+' '+cx+' '+cy+')"><path d="M300 360C330 300 470 280 700 350C560 372 380 380 300 360Z" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="5"/></g>';
  for(var i=0;i<12;i++){var y=150+i*38,above=y<cy,d="M0 "+y;for(var x=0;x<=1000;x+=20){var near=Math.exp(-Math.pow((x-500)/220,2)),dy=above?-(cy-y<160?40*near*(1+st.al*.08):0):(y-cy<140?14*near:0);d+="L"+x+" "+(y+dy)}var sp=above?1.4+st.al*.04:.8;
   s+='<path d="'+d+'" fill="none" stroke="'+(above?CV:CG)+'" stroke-width="3" stroke-dasharray="24 18" stroke-dashoffset="'+(-(st.t*st.v*sp*3)%42)+'" opacity=".8"/>'}
  var L1=Math.max(0,(.3+.1*st.al))*st.v*2.2;s+=arrow(500,330,500,330-L1,CN,9)+lab(520,330-L1+20,"F<tspan font-size=\"16\" dy=\"6\">k</tspan>",CN)+lab(780,180,"p₁ ↓",CV)+lab(780,560,"p₂ ↑",CG);return s}
 function magnus(t){var cx=380,cy=360,R=80,s="",ang=st.t*st.spin*60;for(var i=0;i<12;i++){var y=140+i*40,d="M0 "+y,side=y<cy?1:-1;for(var x=0;x<=1000;x+=20){var dd=Math.hypot(x-cx,y-cy),push=dd<R+120?(R+120-dd)*.4*side:0;d+="L"+x+" "+(y-push)}
   var fast=(side>0)===(st.spin>0);s+='<path d="'+d+'" fill="none" stroke="'+(st.spin===0?CV:fast?CR:CG)+'" stroke-width="3" stroke-dasharray="24 18" stroke-dashoffset="'+(-(st.t*st.v*(st.spin===0?1:fast?1.5:.7)*8)%42)+'" opacity=".8"/>'}
  s+='<g transform="rotate('+ang+' '+cx+' '+cy+')"><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#f8fafc"/><path d="M'+cx+' '+(cy-R)+'L'+cx+' '+(cy+R)+'M'+(cx-R)+' '+cy+'L'+(cx+R)+' '+cy+'" stroke="#0f172a" stroke-width="6"/></g>';
  if(st.spin)s+=arrow(cx,cy,cx,cy-(st.spin>0?1:-1)*(60+Math.abs(st.spin)*8),CN,8)+lab(cx+20,cy-(st.spin>0?1:-1)*90,"F",CN);
  s+=lab(820,650,L("yuqoridan ko‘rinish · oqim → o‘ngga","вид сверху · поток → вправо"),css("--muted"),"middle",18);return s}
 function torr(t){var s="",top=150,hx=420,hy=top+st.h*300,u=Math.sqrt(2*9.81*st.h);s+='<rect x="200" y="'+(top-20)+'" width="240" height="'+(470-top+20)+'" fill="none" stroke="'+css("--text")+'" stroke-width="5"/><rect x="205" y="'+top+'" width="230" height="'+(470-top)+'" fill="#38bdf8" opacity=".35"/>';
  var d="M440 "+hy,vx=u*60;for(var i=1;i<=30;i++){var tt=i*.02;d+="L"+(440+vx*tt*5)+" "+(hy+4.9*tt*tt*600)}s+='<path d="'+d+'" fill="none" stroke="#38bdf8" stroke-width="10" stroke-linecap="round"/>';
  for(var k=0;k<5;k++){var tt2=((st.t*1.2+k*.12)%.6);s+='<circle cx="'+(440+vx*tt2*5)+'" cy="'+(hy+4.9*tt2*tt2*600)+'" r="7" fill="#e0f2fe"/>'}
  s+='<line x1="460" y1="'+top+'" x2="520" y2="'+top+'" stroke="'+CA+'" stroke-width="3"/><line x1="490" y1="'+top+'" x2="490" y2="'+hy+'" stroke="'+CA+'" stroke-width="3"/>'+lab(500,(top+hy)/2+8,"h",CA);return s}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';t+=st.mode===0?wing():st.mode===1?magnus():torr();sv.innerHTML=t}
 bindC(host,"am",function(i){st.mode=i;ctl()});ctl();return loop(function(dt){st.t+=dt;draw()})};
})();
