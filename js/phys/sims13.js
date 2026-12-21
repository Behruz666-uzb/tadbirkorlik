/* =========================================================
   Fizika simulyatorlari (13-qism) — 9-sinf, II bob: ichki energiya va termodinamika
     heat — issiqlik muvozanati, kalorimetr (issiqlik balansi), yoqilg‘ining yonish issiqligi
     law1 — termodinamikaning birinchi qonuni: Q = ΔU + A, p–V grafigida ish (yuza)
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,RU=PL.ru,num=U.num,S=PH.SIMS;
function L(u,r){return RU?r:u}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#22d3ee"}
function lab(x,y,t,col,anchor,size){return '<text x="'+x+'" y="'+y+'" class="lblx" fill="'+col+'"'+(anchor?' text-anchor="'+anchor+'"':'')+' style="font-size:'+(size||26)+'px" paint-order="stroke" stroke="'+css("--bg2")+'" stroke-width="6" stroke-linejoin="round">'+t+'</text>'}
function slider(id,label,min,max,step,val,unit){return '<div class="sl"><label for="'+id+'">'+label+' <b id="'+id+'V">'+num(val)+' '+unit+'</b></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function rd(lbl,id,hl){return '<div class="rd-i'+(hl?" hl":"")+'"><span>'+lbl+'</span><b id="'+id+'">—</b></div>'}
function setRd(host,id,v){var e=$("#"+id,host);if(e)e.innerHTML=v}
function bindS(host,id,unit,fn){var s=$("#"+id,host);if(!s)return;s.oninput=function(){$("#"+id+"V",host).textContent=num(+s.value)+" "+unit;fn(+s.value)}}
function chips(name,list,cur){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(i===cur?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
function f2(x,d){if(!isFinite(x))return "∞";return num(+x.toFixed(d==null?2:d))}
function bg(){return '<rect width="1000" height="700" fill="'+css("--bg2")+'"/>'}
function tcol(t){var h=Math.max(0,Math.min(1,(t)/100));return "hsl("+(220-h*220)+",80%,55%)"}
var CB="#38bdf8",CR="#fb7185",CE="#fbbf24",CG="#4ade80",CP="#a78bfa",RG=8.31;
var MAT=[{n:L("Alyuminiy","Алюминий"),c:920},{n:L("Temir","Железо"),c:460},{n:L("Mis","Медь"),c:400},{n:L("Qo‘rg‘oshin","Свинец"),c:140}];
var FUEL=[{n:L("O‘tin","Дрова"),q:1.0e7},{n:L("Toshko‘mir","Каменный уголь"),q:2.7e7},{n:L("Spirt","Спирт"),q:2.7e7},{n:L("Tabiiy gaz","Природный газ"),q:4.4e7},{n:L("Benzin","Бензин"),q:4.6e7}];
function graph(x,y,w,h,series,tmax,tc,mut){var t='<path d="M'+x+' '+(y-h-10)+'V'+y+'H'+(x+w+10)+'" fill="none" stroke="'+tc+'" stroke-width="3"/>';
 for(var k=0;k<=4;k++){var yy=y-h*k/4;t+='<path d="M'+(x-6)+' '+yy+'H'+x+'" stroke="'+tc+'" stroke-width="2"/>'+lab(x-10,yy+7,Math.round(tmax*k/4),mut,"end",18)}
 series.forEach(function(s){if(s.pts.length>1)t+='<polyline points="'+s.pts.map(function(p,i){return (x+i/(s.n||300)*w).toFixed(1)+","+(y-p/tmax*h).toFixed(1)}).join(" ")+'" fill="none" stroke="'+s.c+'" stroke-width="4"/>'});
 return t+lab(x-12,y-h-20,"t, °C",tc,null,20)+lab(x+w+10,y+30,"τ",tc,"end",22)}

/* ---------- 1. Issiqlik muvozanati / kalorimetr / yoqilg‘i ---------- */
S.heat=function(host,cfg){
 var st={mode:cfg.mode||0,m1:cfg.m1||1,t1:cfg.t1||80,m2:cfg.m2||1,t2:cfg.t2||20,c1:4200,c2:4200,mat:cfg.mat||0,mb:cfg.mb||.5,tb:100,fuel:cfg.fuel||4,mf:cfg.mf||10,mw:cfg.mw||2,eta:cfg.eta||40,run:false,T1:0,T2:0,hA:[],hB:[],burn:0,tw:20};
 var sv=shell(host,chips("hm",[L("Issiqlik muvozanati","Тепловое равновесие"),L("Kalorimetr","Калориметр"),L("Yoqilg‘i","Топливо")],st.mode)+'<div id="hX"></div><div class="chips"><button id="hGo">▶ '+L("Boshlash","Начать")+'</button><button id="hRs">↺ '+L("Qaytadan","Заново")+'</button></div><div class="rd" id="hRd"></div><p class="note" id="hN"></p>',"hsv13");
 function reset(){st.run=false;st.hA=[];st.hB=[];st.burn=0;
  if(st.mode===0){st.T1=st.t1;st.T2=st.t2}else if(st.mode===1){st.T1=st.tb;st.T2=st.t2}else{st.tw=20}}
 function ui(){var h="",r="",n="";
  if(st.mode===0){h=slider("hm1",L("Issiq suv massasi","Масса горячей воды")+" m₁",.2,3,.1,st.m1,"kg")+slider("ht1",L("Issiq suv temperaturasi","Температура горячей воды")+" t₁",40,100,1,st.t1,"°C")+slider("hm2",L("Sovuq suv massasi","Масса холодной воды")+" m₂",.2,3,.1,st.m2,"kg")+slider("ht2",L("Sovuq suv temperaturasi","Температура холодной воды")+" t₂",0,40,1,st.t2,"°C");
   r=rd(L("Issiq suv berdi","Горячая вода отдала")+" Q₁","hA")+rd(L("Sovuq suv oldi","Холодная вода получила")+" Q₂","hB")+rd(L("Muvozanat temperaturasi","Температура равновесия")+" θ","hC",1);
   n=L("Issiq va sovuq suv aralashtirildi. Issiqlik <b>faqat issiq jismdan sovuq jismga</b> o‘tadi va temperaturalar tenglashguncha davom etadi. Issiqlik balansi: <b>Q₁ = Q₂</b>, ya’ni c·m₁(t₁ − θ) = c·m₂(θ − t₂).","Смешали горячую и холодную воду. Теплота переходит <b>только от горячего тела к холодному</b> и до тех пор, пока температуры не выравняются. Уравнение теплового баланса: <b>Q₁ = Q₂</b>, то есть c·m₁(t₁ − θ) = c·m₂(θ − t₂).")}
  else if(st.mode===1){h=chips("hmt",MAT.map(function(m){return m.n}),st.mat)+slider("hmb",L("Jism massasi","Масса тела")+" m",.1,1,.05,st.mb,"kg")+slider("hm2",L("Kalorimetrdagi suv","Вода в калориметре")+" m_s",.1,1,.05,st.m2>1?.4:st.m2,"kg")+slider("ht2",L("Suv temperaturasi","Температура воды")+" t₂",10,30,1,st.t2,"°C");
   r=rd(L("Jism berdi","Тело отдало")+" Q₁","hA")+rd(L("Suv oldi","Вода получила")+" Q₂","hB")+rd(L("Muvozanat","Равновесие")+" θ","hC",1)+rd(L("Solishtirma issiqlik sig‘imi","Удельная теплоёмкость")+" c","hD");
   n=L("Qaynoq suvda 100 °C gacha isitilgan jism kalorimetrdagi suvga tushiriladi. Muvozanat temperaturasini o‘lchab, jismning solishtirma issiqlik sig‘imini topamiz: <b>c = c_s·m_s(θ − t₂) / (m(t₁ − θ))</b>.","Тело, нагретое в кипятке до 100 °C, опускают в воду калориметра. Измерив температуру равновесия, находим удельную теплоёмкость тела: <b>c = c_в·m_в(θ − t₂) / (m(t₁ − θ))</b>.");
   if(st.m2>1)st.m2=.4}
  else{h=chips("hf",FUEL.map(function(f){return f.n}),st.fuel)+slider("hmf",L("Yoqilg‘i massasi","Масса топлива")+" m",2,50,1,st.mf,"g")+slider("hmw",L("Suv massasi","Масса воды"),.5,5,.5,st.mw,"kg")+slider("het",L("Qurilma FIK","КПД установки")+" η",10,90,5,st.eta,"%");
   r=rd(L("Yonishda ajralgan","Выделилось при сгорании")+" Q = qm","hA",1)+rd(L("Suvga o‘tgan","Передано воде")+" ηQ","hB")+rd(L("Suv temperaturasi","Температура воды"),"hC");
   n=L("Yoqilg‘i to‘liq yonganda ajralgan issiqlik <b>Q = q·m</b>, bu yerda q — solishtirma yonish issiqligi. Issiqlikning faqat bir qismi (η) suvni isitishga ketadi, qolgani atrofga tarqaladi.","При полном сгорании топлива выделяется теплота <b>Q = q·m</b>, где q — удельная теплота сгорания. Лишь часть теплоты (η) идёт на нагрев воды, остальное рассеивается.")}
  $("#hX",host).innerHTML=h;$("#hRd",host).innerHTML=r;$("#hN",host).innerHTML=n;
  bindS(host,"hm1","kg",function(v){st.m1=v;reset()});bindS(host,"ht1","°C",function(v){st.t1=v;reset()});bindS(host,"hm2","kg",function(v){st.m2=v;reset()});bindS(host,"ht2","°C",function(v){st.t2=v;reset()});
  bindS(host,"hmb","kg",function(v){st.mb=v;reset()});bindC(host,"hmt",function(i){st.mat=i;reset()});
  bindC(host,"hf",function(i){st.fuel=i;reset()});bindS(host,"hmf","g",function(v){st.mf=v;reset()});bindS(host,"hmw","kg",function(v){st.mw=v;reset()});bindS(host,"het","%",function(v){st.eta=v;reset()});
  reset()}
 bindC(host,"hm",function(i){st.mode=i;ui()});ui();
 $("#hGo",host).onclick=function(){reset();st.run=true};$("#hRs",host).onclick=function(){reset()};
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();
  if(st.mode<2){
   var C1=st.mode===0?4200*st.m1:MAT[st.mat].c*st.mb,C2=4200*st.m2,ti1=st.mode===0?st.t1:st.tb,th=(C1*ti1+C2*st.t2)/(C1+C2);
   if(st.run){var k=1.2*(1/C1+1/C2)*1500,dT=(st.T1-st.T2)*(1-Math.exp(-k*dt));var q=dT*C1*C2/(C1+C2);st.T1-=q/C1;st.T2+=q/C2;
    if(st.hA.length<300){st.hA.push(st.T1);st.hB.push(st.T2)}}
   if(st.mode===0){
    t+='<rect x="80" y="140" width="170" height="260" rx="10" fill="'+tcol(st.T1)+'" fill-opacity=".85" stroke="'+tc+'" stroke-width="4"/><rect x="250" y="140" width="170" height="260" rx="10" fill="'+tcol(st.T2)+'" fill-opacity=".85" stroke="'+tc+'" stroke-width="4"/>';
    t+=lab(165,130,"m₁ = "+num(st.m1)+" kg",tc,"middle",22)+lab(335,130,"m₂ = "+num(st.m2)+" kg",tc,"middle",22)+lab(165,280,f2(st.T1,1)+" °C","#fff","middle",30)+lab(335,280,f2(st.T2,1)+" °C","#fff","middle",30);
    if(st.run&&Math.abs(st.T1-st.T2)>.3)t+='<path d="M200 440H330" stroke="'+CE+'" stroke-width="10"/><path d="M345 440l-22-14v28z" fill="'+CE+'"/>'+lab(265,480,"Q",CE,"middle",30);
   }else{
    t+='<rect x="140" y="200" width="300" height="300" rx="14" fill="none" stroke="'+tc+'" stroke-width="6"/><rect x="160" y="220" width="260" height="270" rx="8" fill="none" stroke="'+mut+'" stroke-width="3"/><rect x="163" y="300" width="254" height="187" fill="'+tcol(st.T2)+'" fill-opacity=".6"/>';
    var by=st.run?380:110;t+='<rect x="250" y="'+by+'" width="80" height="80" rx="6" fill="'+tcol(st.T1)+'" stroke="'+tc+'" stroke-width="3"/>'+lab(290,by+52,f2(st.T1,0)+"°",tc,"middle",22);
    if(!st.run)t+='<path d="M290 40V110" stroke="'+mut+'" stroke-width="3"/>';
    t+='<rect x="380" y="150" width="14" height="300" rx="7" fill="'+css("--panel2")+'" stroke="'+tc+'" stroke-width="2"/><rect x="383" y="'+(440-st.T2*2.6).toFixed(0)+'" width="8" height="'+(st.T2*2.6).toFixed(0)+'" fill="'+CR+'"/>'+lab(410,200,f2(st.T2,1)+" °C",CR,null,26)+lab(290,560,L("kalorimetr","калориметр"),mut,"middle",22);
   }
   t+=graph(560,620,390,380,[{pts:st.hA,c:CR},{pts:st.hB,c:CB}],100,tc,mut);
   var yth=620-th/100*380;t+='<path d="M560 '+yth.toFixed(1)+'H950" stroke="'+CE+'" stroke-width="2" stroke-dasharray="8 8"/>'+lab(950,yth-10,"θ = "+f2(th,1)+" °C",CE,"end",22);
   setRd(host,"hA",f2(C1*(ti1-th)/1000,1)+" kJ");setRd(host,"hB",f2(C2*(th-st.t2)/1000,1)+" kJ");setRd(host,"hC",f2(th,1)+" °C");
   if(st.mode===1)setRd(host,"hD",MAT[st.mat].c+" J/(kg·K)");
  }else{
   var F=FUEL[st.fuel],Q=F.q*st.mf/1000,tgt=Math.min(100,20+st.eta/100*Q/(4200*st.mw));
   if(st.run){st.burn=Math.min(1,st.burn+dt/4);st.tw=20+(tgt-20)*st.burn}
   t+='<rect x="300" y="170" width="300" height="230" rx="16" fill="none" stroke="'+tc+'" stroke-width="6"/><rect x="306" y="'+(400-200*Math.min(1,st.mw/5)).toFixed(0)+'" width="288" height="'+(200*Math.min(1,st.mw/5)-6).toFixed(0)+'" fill="'+tcol(st.tw)+'" fill-opacity=".7"/>';
   if(st.tw>=99.5)for(var k=0;k<8;k++)t+='<circle cx="'+(330+k*35)+'" cy="'+(320-((performance.now()/6+k*40)%120)).toFixed(0)+'" r="7" fill="none" stroke="#fff" stroke-width="2"/>';
   t+='<rect x="320" y="400" width="260" height="20" fill="'+mut+'"/><rect x="330" y="560" width="240" height="40" rx="8" fill="#475569"/>';
   var fl=st.run&&st.burn<1;if(fl){for(var k=0;k<6;k++){var x=350+k*40,hh=60+30*Math.sin(performance.now()/120+k);t+='<path d="M'+x+' 560Q'+(x-22)+' '+(560-hh/2)+' '+x+' '+(560-hh)+'Q'+(x+22)+' '+(560-hh/2)+' '+x+' 560Z" fill="#f97316"/>'}}
   t+=lab(450,640,F.n+": q = "+f2(F.q/1e7,1)+"·10⁷ J/kg",CE,"middle",26)+lab(450,150,f2(st.tw,1)+" °C",tcol(st.tw),"middle",34);
   t+='<g transform="translate(700,170)"><rect width="230" height="'+(st.run?st.burn*0:0)+'"/>';
   var hq=Math.min(330,Q/1e6*110);t+='<rect x="20" y="'+(360-hq).toFixed(0)+'" width="80" height="'+hq.toFixed(0)+'" fill="'+CE+'"/><rect x="130" y="'+(360-hq*st.eta/100).toFixed(0)+'" width="80" height="'+(hq*st.eta/100).toFixed(0)+'" fill="'+CB+'"/>'+lab(60,395,"Q",CE,"middle",24)+lab(170,395,"ηQ",CB,"middle",24)+'</g>';
   setRd(host,"hA",f2(Q/1e6,2)+" MJ");setRd(host,"hB",f2(Q*st.eta/100/1e6,2)+" MJ");setRd(host,"hC",f2(st.tw,1)+" °C"+(tgt>=100&&st.burn>=1?" — "+L("qaynadi!","кипит!"):""));
  }
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 2. Termodinamikaning birinchi qonuni ---------- */
S.law1=function(host,cfg){
 var NU=.4,T1=300,V1=10,st={p:cfg.proc||0,x:0,auto:false,dir:1};
 function state(x){var T,V,p,A,dU,Q;
  if(st.p===0){T=T1*(1+x);V=V1*(1+x);p=NU*RG*T1/V1/1e-3;A=p*(V-V1)*1e-3;dU=1.5*NU*RG*(T-T1);Q=dU+A}
  else if(st.p===1){T=T1*(1+x);V=V1;p=NU*RG*T/(V*1e-3);A=0;dU=1.5*NU*RG*(T-T1);Q=dU}
  else if(st.p===2){T=T1;V=V1*(1+x);p=NU*RG*T/(V*1e-3);A=NU*RG*T*Math.log(V/V1);dU=0;Q=A}
  else{V=V1*(1-.5*x);T=T1*Math.pow(V1/V,2/3);p=NU*RG*T/(V*1e-3);dU=1.5*NU*RG*(T-T1);A=-dU;Q=0}
  return {T:T,V:V,p:p,A:A,dU:dU,Q:Q}}
 var names=[L("Izobarik","Изобарный"),L("Izoxorik","Изохорный"),L("Izotermik","Изотермический"),L("Adiabatik siqish","Адиабатное сжатие")];
 var sv=shell(host,chips("lp",names,st.p)+slider("lx",L("Jarayon bosqichi","Ход процесса"),0,1,.01,0,"")+'<div class="chips"><button id="lAu">▶ '+L("Avtomatik","Автоматически")+'</button></div>'+
  '<div class="rd">'+rd(L("Berilgan issiqlik","Подведённая теплота")+" Q","lQ",1)+rd(L("Ichki energiya o‘zgarishi","Изменение внутренней энергии")+" ΔU","lU")+rd(L("Gazning ishi","Работа газа")+" A","lA")+rd("p, V, T","lS")+'</div><p class="note" id="lN"></p>',"lsv13");
 function note(){$("#lN",host).innerHTML=[L("<b>Izobarik</b> kengayish: issiqlik ham ichki energiyani oshirishga, ham ish bajarishga ketadi: Q = ΔU + pΔV. Ish p–V grafigidagi to‘g‘ri to‘rtburchak yuzasiga teng.","<b>Изобарное</b> расширение: теплота идёт и на увеличение внутренней энергии, и на работу: Q = ΔU + pΔV. Работа равна площади прямоугольника на графике p–V."),
  L("<b>Izoxorik</b> isitish: hajm o‘zgarmaydi — gaz ish bajarmaydi (A = 0). Barcha issiqlik ichki energiyaga aylanadi: Q = ΔU.","<b>Изохорное</b> нагревание: объём не меняется — газ работы не совершает (A = 0). Вся теплота идёт на внутреннюю энергию: Q = ΔU."),
  L("<b>Izotermik</b> kengayish: T o‘zgarmaydi — ichki energiya o‘zgarmaydi (ΔU = 0). Berilgan barcha issiqlik ishga aylanadi: Q = A.","<b>Изотермическое</b> расширение: T не меняется — внутренняя энергия постоянна (ΔU = 0). Вся теплота превращается в работу: Q = A."),
  L("<b>Adiabatik</b> jarayonda issiqlik almashinuvi yo‘q (Q = 0). Gaz tez siqilganda tashqi kuchlar ishi ichki energiyani oshiradi — gaz qiziydi (dizel dvigatelida yoqilg‘i shu tarzda alangalanadi).","В <b>адиабатном</b> процессе теплообмена нет (Q = 0). При быстром сжатии работа внешних сил увеличивает внутреннюю энергию — газ нагревается (так воспламеняется топливо в дизеле).")][st.p]}
 bindC(host,"lp",function(i){st.p=i;st.x=0;$("#lx",host).value=0;$("#lxV",host).textContent="0 ";note()});note();
 bindS(host,"lx","",function(v){st.x=v;st.auto=false});
 $("#lAu",host).onclick=function(){st.auto=!st.auto;if(st.x>=1)st.x=0};
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();
  if(st.auto){st.x=Math.min(1,st.x+dt*.25);$("#lx",host).value=st.x;$("#lxV",host).textContent=num(+st.x.toFixed(2))+" ";if(st.x>=1)st.auto=false}
  var s=state(st.x);
  /* silindr */var cx=60,cw=280,cb=600,h=s.V/20*420,top=cb-h;
  t+='<path d="M'+cx+' 150V'+cb+'H'+(cx+cw)+'V150" fill="none" stroke="'+tc+'" stroke-width="6"/>';
  var heat=Math.max(0,Math.min(1,(s.T-250)/450));t+='<rect x="'+(cx+3)+'" y="'+top.toFixed(1)+'" width="'+(cw-6)+'" height="'+(cb-top-3).toFixed(1)+'" fill="hsl('+(210-heat*200)+',80%,55%)" fill-opacity=".3"/>';
  t+='<rect x="'+(cx+4)+'" y="'+(top-24).toFixed(1)+'" width="'+(cw-8)+'" height="24" fill="#94a3b8"/>';
  if(st.p===0)t+='<rect x="'+(cx+cw/2-50)+'" y="'+(top-64).toFixed(1)+'" width="100" height="40" rx="6" fill="#475569"/>';
  if(st.p===1)t+='<path d="M'+(cx-14)+' '+(top-12)+'h28M'+(cx+cw-14)+' '+(top-12)+'h28" stroke="'+CR+'" stroke-width="10"/>';
  if(st.p===3){t+='<rect x="'+(cx+cw/2-8)+'" y="'+(top-160).toFixed(1)+'" width="16" height="136" fill="#94a3b8"/><path d="M'+(cx+cw/2)+' '+(top-200).toFixed(1)+'v34" stroke="'+CE+'" stroke-width="8"/><path d="M'+(cx+cw/2)+' '+(top-160).toFixed(1)+'l-14 -20h28z" fill="'+CE+'"/>'+lab(cx+cw/2+20,top-180,"F",CE,null,26);
   t+='<rect x="'+(cx-14)+'" y="140" width="'+(cw+28)+'" height="'+(cb-140+14)+'" rx="10" fill="none" stroke="'+mut+'" stroke-width="10" stroke-dasharray="4 10"/>'+lab(cx+cw/2,cb+50,L("issiqlik izolyatsiyasi","теплоизоляция"),mut,"middle",20)}
  else if(st.p===2)t+='<rect x="'+(cx-10)+'" y="'+(cb+6)+'" width="'+(cw+20)+'" height="36" rx="6" fill="#0e7490" fill-opacity=".5"/>'+lab(cx+cw/2,cb+32,L("termostat","термостат"),tc,"middle",20);
  else if(st.x>0&&st.x<1){for(var k=0;k<5;k++){var fx=cx+35+k*52,hh=40+16*Math.sin(performance.now()/110+k);t+='<path d="M'+fx+' 680Q'+(fx-14)+' '+(680-hh/2)+' '+fx+' '+(680-hh)+'Q'+(fx+14)+' '+(680-hh/2)+' '+fx+' 680Z" fill="#f97316"/>'}}
  t+=lab(cx+cw/2,top+60,Math.round(s.T)+" K","#fff","middle",28);
  /* p–V grafik */var gx=430,gy=360,gw=300,gh=280,pmax=340,vmax=22;
  t+='<path d="M'+gx+' '+(gy-gh-10)+'V'+gy+'H'+(gx+gw+10)+'" fill="none" stroke="'+tc+'" stroke-width="3"/>'+lab(gx-8,gy-gh-18,"p, kPa",tc,null,20)+lab(gx+gw+10,gy+32,"V, L",tc,"end",20);
  for(var k=1;k<=4;k++){t+=lab(gx+gw*k/4,gy+26,Math.round(vmax*k/4),mut,"middle",16)+lab(gx-8,gy-gh*k/4+6,Math.round(pmax*k/4),mut,"end",16)}
  var pts=[],N=40;for(var i=0;i<=N;i++){var q=state(st.x*i/N);pts.push([gx+q.V/vmax*gw,gy-q.p/1000/pmax*gh])}
  if(st.p!==1&&st.x>0){var poly=pts.map(function(a){return a[0].toFixed(1)+","+a[1].toFixed(1)}).join(" ")+" "+pts[pts.length-1][0].toFixed(1)+","+gy+" "+pts[0][0].toFixed(1)+","+gy;t+='<polygon points="'+poly+'" fill="'+CE+'" fill-opacity=".3"/>'+lab((pts[0][0]+pts[pts.length-1][0])/2,gy-20,"A",CE,"middle",26)}
  t+='<polyline points="'+pts.map(function(a){return a[0].toFixed(1)+","+a[1].toFixed(1)}).join(" ")+'" fill="none" stroke="'+CR+'" stroke-width="5"/><circle cx="'+pts[N][0].toFixed(1)+'" cy="'+pts[N][1].toFixed(1)+'" r="9" fill="'+CR+'"/>';
  /* energiya ustunlari */var bx=440,by=640,sc=.045,bars=[["Q",s.Q,CE],["ΔU",s.dU,CR],["A",s.A,CB]];
  t+='<path d="M'+(bx-10)+' '+(by-130)+'H'+(bx+500)+'" stroke="'+mut+'" stroke-width="2"/>';
  bars.forEach(function(b,i){var x=bx+30+i*170,v=b[1]*sc,y0=by-130,hgt=Math.max(-120,Math.min(120,v));t+='<rect x="'+x+'" y="'+(hgt>=0?y0-hgt:y0).toFixed(1)+'" width="90" height="'+Math.abs(hgt).toFixed(1)+'" fill="'+b[2]+'"/>'+lab(x+45,by+40,b[0],b[2],"middle",26)});
  t+=lab(950,70,"Q = ΔU + A",CE,"end",30);
  setRd(host,"lQ",f2(s.Q,0)+" J");setRd(host,"lU",f2(s.dU,0)+" J");setRd(host,"lA",f2(s.A,0)+" J");setRd(host,"lS",f2(s.p/1000,0)+" kPa; "+f2(s.V,1)+" L; "+Math.round(s.T)+" K");
  sv.innerHTML=t}
 return loop(draw)};
})();
