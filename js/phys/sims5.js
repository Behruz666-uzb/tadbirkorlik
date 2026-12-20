/* =========================================================
   Fizika simulyatorlari (5-qism) — VI bob: turli muhitlarda elektr toki
     electro — elektrolitlar va elektroliz (Faradey qonunlari)
     gas     — gaz razryadlari, vakuumda tok (termoelektron emissiya)
     semi    — yarimo‘tkazgichlar: xususiy, n- va p-tur o‘tkazuvchanlik
     diode   — p–n o‘tish, diod, volt-amper tavsifi (laboratoriya rejimi)
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,RU=PL.ru,num=U.num,ic=U.ic,S=PH.SIMS;
function L(u,r){return RU?r:u}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#22d3ee"}
function arrow(x1,y1,x2,y2,col,w){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<3)return "";w=w||6;var ux=dx/l,uy=dy/l,h=Math.min(24,l*.45),hw=h*.55,bx=x2-ux*h,by=y2-uy*h;
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/><path d="M'+x2+' '+y2+'L'+(bx-uy*hw)+' '+(by+ux*hw)+'L'+(bx+uy*hw)+' '+(by-ux*hw)+'Z" fill="'+col+'"/>'}
function lab(x,y,t,col,anchor,size){return '<text x="'+x+'" y="'+y+'" class="lblx" fill="'+col+'"'+(anchor?' text-anchor="'+anchor+'"':'')+' style="font-size:'+(size||26)+'px" paint-order="stroke" stroke="'+css("--bg2")+'" stroke-width="6" stroke-linejoin="round">'+t+'</text>'}
function slider(id,label,min,max,step,val,unit){return '<div class="sl"><label for="'+id+'">'+label+' <b id="'+id+'V">'+num(val)+' '+unit+'</b></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function rd(lbl,id,hl){return '<div class="rd-i'+(hl?" hl":"")+'"><span>'+lbl+'</span><b id="'+id+'">—</b></div>'}
function setRd(host,id,v,unit){var e=$("#"+id,host);if(e)e.innerHTML=v+(unit?'<small>'+unit+'</small>':'')}
function bindS(host,id,unit,fn){var s=$("#"+id,host);s.oninput=function(){$("#"+id+"V",host).textContent=num(+s.value)+" "+unit;fn(+s.value)}}
function chips(name,list,cur){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(i===cur?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function svgPt(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0}}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
function sci(x,u){if(!isFinite(x))return "∞";if(x===0)return "0"+(u?" "+u:"");var e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<4)return num(x)+(u?" "+u:"");var m=x/Math.pow(10,e);return num(+m.toFixed(2))+"·10<sup>"+e+"</sup>"+(u?" "+u:"")}
var CP="#fb7185",CN="#60a5fa",CE="#fbbf24",CV="#22d3ee",CG="#4ade80",CU="#c2410c";

/* =========================================================
   1) ELEKTROLIZ: ionlar harakati, Faradey qonunlari
   ========================================================= */
S.electro=function(host,cfg){
 var MET=[[L("Mis (CuSO₄)","Медь (CuSO₄)"),.329,2,"Cu²⁺","SO₄²⁻","#c2410c",8900],[L("Kumush (AgNO₃)","Серебро (AgNO₃)"),1.118,1,"Ag⁺","NO₃⁻","#cbd5e1",10500],[L("Nikel (NiSO₄)","Никель (NiSO₄)"),.304,2,"Ni²⁺","SO₄²⁻","#94a3b8",8900],[L("Rux (ZnSO₄)","Цинк (ZnSO₄)"),.338,2,"Zn²⁺","SO₄²⁻","#a5b4fc",7100]];
 var st={mode:cfg.mode||0,m:cfg.metal||0,salt:cfg.mode?6:0,U:cfg.U||6,t:0,run:false,mass:0,ions:[],speed:60};
 for(var i=0;i<40;i++)st.ions.push({x:Math.random(),y:Math.random(),s:i%2?1:-1,vx:0,vy:0});
 var side=(st.mode===0?'<h4>'+L("Eritma","Раствор")+'</h4>'+slider("eS",L("Osh tuzi miqdori","Количество соли"),0,10,1,st.salt,L("qoshiq","ложек")):chips("em",MET.map(function(x){return x[0]}),st.m))+
  slider("eU",L("Manba kuchlanishi","Напряжение источника"),1,12,.5,st.U,"V")+
  (st.mode?'<div class="chips"><button id="eGo" class="on">'+ic("play")+L("Elektrolizni boshlash","Начать электролиз")+'</button><button id="eRs">'+ic("reset")+'</button></div>':"")+
  '<div class="rd">'+rd(L("Tok kuchi","Сила тока")+" I","eI",st.mode===0)+(st.mode?rd(L("Vaqt","Время")+" t","eT")+rd(L("O‘tgan zaryad","Прошедший заряд")+" q = It","eQ")+rd(L("Ajralgan massa","Выделившаяся масса")+" m = kIt","eM",1)+rd(L("Elektrokimyoviy ekvivalent","Электрохим. эквивалент")+" k","eK"):"")+'</div><div id="eMsg"></div>';
 var sv=shell(host,side,"elsv");
 function cur(){var c=st.mode?3:st.salt*.35;return st.mode?st.U/2:c*st.U/12}
 function n(){return st.mode?40:st.salt*4}
 function draw(){var tc=css("--text"),I=cur(),M=MET[st.m],t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';
  t+='<path d="M200 220V620Q200 650 230 650H770Q800 650 800 620V220" fill="#60a5fa" fill-opacity=".14" stroke="'+tc+'" stroke-width="5"/><rect x="203" y="260" width="594" height="388" fill="#38bdf8" opacity="'+(.12+(st.mode?.1:st.salt*.01))+'"/>';
  var th=Math.min(40,st.mass*4000);
  t+='<rect x="300" y="190" width="40" height="400" rx="6" fill="#475569" stroke="'+tc+'" stroke-width="3"/>'+(st.mode?'<rect x="'+(300-th/2)+'" y="260" width="'+(40+th)+'" height="330" rx="8" fill="'+M[5]+'" opacity=".9"/>':'')+
   '<rect x="'+(660+(st.mode?Math.min(20,th/2):0))+'" y="190" width="'+(40-(st.mode?Math.min(20,th/2):0))+'" height="400" rx="6" fill="'+(st.mode?M[5]:"#475569")+'" stroke="'+tc+'" stroke-width="3"/>';
  t+=lab(320,175,L("katod −","катод −"),CN,"middle",22)+lab(680,175,L("anod +","анод +"),CP,"middle",22);
  t+='<path d="M320 190V90H440M560 90H680V190" fill="none" stroke="'+tc+'" stroke-width="4"/><rect x="440" y="60" width="120" height="60" rx="10" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/>'+lab(500,100,num(st.U)+" V",CE,"middle",24);
  if(!st.mode){var br=Math.min(1,I/2.5);t+='<circle cx="860" cy="90" r="'+(30+br*70)+'" fill="#fde68a" opacity="'+(br*.5)+'"/><circle cx="860" cy="90" r="26" fill="'+(br>.05?"#fef3c7":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/><path d="M560 90H834M886 90H930V20H70V90H440" fill="none" stroke="'+tc+'" stroke-width="3" stroke-dasharray="0"/>'}
  var N=n();for(var k=0;k<N&&k<st.ions.length;k++){var p=st.ions[k],x=360+p.x*280,y=270+p.y*360,pos=p.s>0;
   t+='<g><circle cx="'+x+'" cy="'+y+'" r="15" fill="'+(pos?CP:CN)+'"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" class="lbl" fill="#fff" style="font-size:15px">'+(pos?"+":"−")+'</text></g>'}
  if(st.mode){t+=lab(380,690,M[3]+" → "+L("katodga","к катоду"),CP,null,22)+lab(620,690,M[4]+" → "+L("anodga","к аноду"),CN,null,22)}
  else t+=lab(500,690,st.salt?L("Na⁺ → katodga · Cl⁻ → anodga","Na⁺ → к катоду · Cl⁻ → к аноду"):L("Distillangan suv: ionlar yo‘q","Дистиллированная вода: ионов нет"),css("--muted"),"middle",22);
  sv.innerHTML=t;
  setRd(host,"eI",num(+I.toFixed(2)),"A");
  if(st.mode){var q=I*st.t;setRd(host,"eT",num(Math.round(st.t)),"s");setRd(host,"eQ",num(Math.round(q)),"C");setRd(host,"eM",num(+(st.mass*1e6).toFixed(1)),"mg");setRd(host,"eK",num(M[1])+"·10⁻⁶","kg/C")}
  else $("#eMsg",host).innerHTML=st.salt?'<div class="sim-msg ok">'+L("Tuz ionlarga ajraldi — eritma tok o‘tkazadi!","Соль распалась на ионы — раствор проводит ток!")+'</div>':'<div class="sim-msg">'+L("Lampa yonmayapti — toza suv tok o‘tkazmaydi","Лампа не горит — чистая вода не проводит ток")+'</div>'}
 function step(dt){var I=cur(),on=st.mode?st.run:st.salt>0;
  st.ions.forEach(function(p){p.vx+=(Math.random()-.5)*2*dt*3;p.vy+=(Math.random()-.5)*2*dt*3;if(on)p.vx+=-p.s*I*.05*dt;p.vx*=.96;p.vy*=.96;p.x+=p.vx*dt;p.y+=p.vy*dt;
   if(p.y<0||p.y>1){p.vy=-p.vy;p.y=Math.max(0,Math.min(1,p.y))}
   if(p.x<0||p.x>1){if(on){p.x=p.x<0?1:0;p.y=Math.random();p.vx=0}else{p.vx=-p.vx;p.x=Math.max(0,Math.min(1,p.x))}}});
  if(st.mode&&st.run){var sp=st.speed;st.t+=dt*sp;st.mass+=MET[st.m][1]*1e-6*I*dt*sp}}
 if(st.mode){bindC(host,"em",function(i){st.m=i;st.t=0;st.mass=0});$("#eGo",host).onclick=function(){st.run=!st.run;this.innerHTML=st.run?ic("pause")+L("To‘xtatish","Стоп"):ic("play")+L("Davom ettirish","Продолжить")};$("#eRs",host).onclick=function(){st.t=0;st.mass=0;st.run=false;$("#eGo",host).innerHTML=ic("play")+L("Elektrolizni boshlash","Начать электролиз")}}
 else bindS(host,"eS",L("qoshiq","ложек"),function(v){st.salt=v});
 bindS(host,"eU","V",function(v){st.U=v});
 return loop(function(dt){step(dt);draw()})};

/* =========================================================
   2) GAZ RAZRYADI va VAKUUMDA TOK
   ========================================================= */
S.gas=function(host,cfg){
 var GAS=[["Neon","Неон","#ff5a36"],["Argon","Аргон","#b37cff"],[L("Geliy","Гелий"),"Гелий","#ffb3e0"],[L("Azot","Азот"),"Азот","#7c8cff"],[L("Simob bug‘i","Пары ртути"),"Пары ртути","#9fd8ff"]];
 var st={mode:cfg.mode||0,g:0,p:cfg.p||100,U:cfg.U||600,heat:cfg.heat||0,Ua:cfg.Ua||100,el:[],t:0};
 for(var i=0;i<30;i++)st.el.push({x:Math.random(),y:Math.random()});
 var sv=shell(host,chips("gm",[L("Gaz razryadi","Газовый разряд"),L("Vakuum (termoelektron emissiya)","Вакуум (термоэлектронная эмиссия)")],st.mode)+
  '<div id="gA">'+chips("gg",GAS.map(function(g){return RU?g[1]:g[0]}),0)+slider("gP",L("Nay ichidagi bosim","Давление в трубке"),10,100000,10,st.p,"Pa")+slider("gU",L("Kuchlanish","Напряжение"),0,1500,10,st.U,"V")+'</div>'+
  '<div id="gB">'+slider("gH",L("Katod qizishi","Накал катода"),0,100,1,st.heat,"%")+slider("gUa",L("Anod kuchlanishi","Анодное напряжение"),-50,200,5,st.Ua,"V")+'</div>'+
  '<div class="rd">'+rd(L("Holat","Состояние"),"gS",1)+rd(L("Tok","Ток"),"gI")+'</div><div id="gMsg"></div>','gsv');
 function state(){if(st.mode){var ne=st.heat/100;if(st.Ua<=0)return {s:L("Tok yo‘q (anod manfiy)","Тока нет (анод отрицателен)"),I:0};var I=Math.min(ne*20,ne*20*Math.min(1,Math.pow(st.Ua/150,1.5)));return {s:ne<.2?L("Katod sovuq — elektronlar chiqmaydi","Катод холодный — электроны не вылетают"):L("Termoelektron emissiya","Термоэлектронная эмиссия"),I:I}}
  var p=st.p,U=st.U;if(p>20000){return U>1200?{s:L("Uchqun razryad!","Искровой разряд!"),I:5,k:"spark"}:{s:L("Tok yo‘q — gaz dielektrik","Тока нет — газ диэлектрик"),I:0}}
  if(U<150)return {s:L("Kuchlanish yetarli emas","Напряжения недостаточно"),I:0};
  if(p>3000)return {s:L("Shu’lalanuvchi shnur","Светящийся шнур"),I:U/600,k:"cord"};return {s:L("Miltillama razryad","Тлеющий разряд"),I:U/300,k:"glow"}}
 function draw(){var tc=css("--text"),s=state(),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';
  if(!st.mode){var c=GAS[st.g][2];t+='<rect x="120" y="250" width="760" height="200" rx="100" fill="#0b1220" stroke="'+tc+'" stroke-width="5" opacity=".95"/>';
   if(s.k==="glow")t+='<rect x="160" y="270" width="680" height="160" rx="80" fill="'+c+'" opacity="'+Math.min(.85,.3+st.U/2000)+'" filter="url(#gbl)"/><rect x="260" y="290" width="580" height="120" rx="60" fill="'+c+'" opacity=".55"/><rect x="170" y="275" width="60" height="150" rx="20" fill="#1e293b"/>';
   else if(s.k==="cord")t+='<path d="M180 350Q350 '+(330+Math.sin(st.t*8)*20)+' 500 350T820 350" stroke="'+c+'" stroke-width="22" fill="none" opacity=".85" filter="url(#gbl)"/>';
   else if(s.k==="spark"){var d="M150 350";for(var k=1;k<12;k++)d+="L"+(150+k*60)+" "+(350+(Math.random()-.5)*90);t+='<path d="'+d+'L850 350" stroke="#fff" stroke-width="7" fill="none"/><path d="'+d+'L850 350" stroke="#a5b4fc" stroke-width="18" fill="none" opacity=".4"/>'}
   t+='<defs><filter id="gbl"><feGaussianBlur stdDeviation="8"/></filter></defs><rect x="100" y="300" width="50" height="100" rx="8" fill="#94a3b8"/><rect x="850" y="300" width="50" height="100" rx="8" fill="#94a3b8"/>'+lab(125,470,L("katod −","катод −"),CN,"middle",22)+lab(875,470,L("anod +","анод +"),CP,"middle",22);
   t+='<path d="M100 350H40V600H960V350H900" fill="none" stroke="'+tc+'" stroke-width="4"/><rect x="440" y="570" width="120" height="60" rx="10" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/>'+lab(500,610,num(st.U)+" V",CE,"middle",24);
   t+='<path d="M500 250V170H600" stroke="'+tc+'" stroke-width="4" fill="none"/><rect x="600" y="130" width="140" height="80" rx="14" fill="#475569"/>'+lab(670,180,L("nasos","насос"),"#fff","middle",22)+lab(500,120,"p = "+num(st.p)+" Pa",css("--muted"),"middle",24)}
  else{var hot=st.heat/100;t+='<ellipse cx="500" cy="350" rx="380" ry="220" fill="#0b1220" stroke="'+tc+'" stroke-width="5"/>'+lab(500,100,L("vakuum","вакуум"),css("--muted"),"middle",24);
   t+='<path d="M220 260V440" stroke="rgb('+(120+135*hot|0)+','+(80+100*hot*hot|0)+',60)" stroke-width="16"/>'+(hot>.2?'<path d="M220 260V440" stroke="#fb923c" stroke-width="40" opacity="'+(hot*.35)+'"/>':'')+'<rect x="740" y="240" width="40" height="220" rx="6" fill="#94a3b8"/>';
   t+=lab(220,500,L("katod (qizdiriladi)","катод (накал)"),CN,"middle",20)+lab(760,500,L("anod","анод"),CP,"middle",20);
   st.el.forEach(function(e,i){if(i/st.el.length<hot)t+='<circle cx="'+(240+e.x*490)+'" cy="'+(270+e.y*160)+'" r="6" fill="'+CV+'"/>'});
   t+='<path d="M220 440V620H500M560 620H760V460" fill="none" stroke="'+tc+'" stroke-width="4"/><rect x="500" y="595" width="60" height="50" rx="8" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/>'+lab(530,628,"mA",CV,"middle",18)}
  sv.innerHTML=t;setRd(host,"gS",s.s,"");setRd(host,"gI",num(+s.I.toFixed(2)),"mA")}
 function vis(){$("#gA",host).style.display=st.mode?"none":"";$("#gB",host).style.display=st.mode?"":"none";
  $("#gMsg",host).innerHTML=st.mode?'<p class="note">'+L("Vakuumda tok tashuvchilar yo‘q. Ularni qizdirilgan katod «bug‘latadi» — bu termoelektron emissiya. Tok faqat bir yo‘nalishda o‘tadi (vakuum diodi).","В вакууме нет носителей тока. Их «испаряет» нагретый катод — термоэлектронная эмиссия. Ток идёт только в одну сторону (вакуумный диод).")+'</p>':'<p class="note">'+L("Atmosfera bosimida havo — dielektrik. Havoni so‘rib oling yoki kuchlanishni juda oshiring.","При атмосферном давлении воздух — диэлектрик. Откачайте воздух или сильно поднимите напряжение.")+'</p>'}
 bindC(host,"gm",function(i){st.mode=i;vis()});bindC(host,"gg",function(i){st.g=i});
 bindS(host,"gP","Pa",function(v){st.p=v});bindS(host,"gU","V",function(v){st.U=v});bindS(host,"gH","%",function(v){st.heat=v});bindS(host,"gUa","V",function(v){st.Ua=v});
 vis();return loop(function(dt){st.t+=dt;var s=state();var dir=st.mode&&st.Ua>0?1:0;st.el.forEach(function(e){if(dir){e.x+=dt*(.2+st.Ua/300);if(e.x>1){e.x=0;e.y=Math.random()}}else{e.x=Math.max(0,Math.min(.15,e.x+(Math.random()-.5)*.02))}});draw()})};

/* =========================================================
   3) YARIMO‘TKAZGICH: xususiy va kirishmali o‘tkazuvchanlik
   ========================================================= */
S.semi=function(host,cfg){
 var st={dop:cfg.dop||0,T:cfg.T||20,light:0,pairs:[],E:cfg.E||0,cmp:cfg.cmp||0};
 var sv=shell(host,chips("sd",[L("Toza kremniy (Si)","Чистый кремний (Si)"),L("n-tur (+ fosfor P)","n-тип (+ фосфор P)"),L("p-tur (+ bor B)","p-тип (+ бор B)")],st.dop)+
  slider("sT",L("Temperatura","Температура"),-50,200,1,st.T,"°C")+slider("sL",L("Yoritilganlik","Освещённость"),0,100,1,0,"%")+
  '<div class="chips"><button id="sE">'+L("Elektr maydon qo‘yish","Приложить поле")+'</button></div>'+
  '<div class="rd">'+rd(L("Erkin elektronlar","Свободные электроны"),"sNe")+rd(L("Kovaklar","Дырки"),"sNh")+rd(L("Qarshilik (nisbiy)","Сопротивление (отн.)"),"sR",1)+'</div><div id="sMsg"></div>','ssv');
 var NX=8,NY=5,G=100;
 function conc(){var base=Math.min(18,.5+Math.exp((st.T-20)/45)*1.5+st.light/12);var ne=base,nh=base;if(st.dop===1)ne+=10;if(st.dop===2)nh+=10;return {ne:Math.round(ne),nh:Math.round(nh)}}
 var parts=[];function sync(){var c=conc(),e=parts.filter(function(p){return p.t==="e"}),h=parts.filter(function(p){return p.t==="h"});
  while(e.length<c.ne){var p={t:"e",x:Math.random()*800+100,y:Math.random()*400+120};parts.push(p);e.push(p)}while(e.length>c.ne){parts.splice(parts.indexOf(e.pop()),1)}
  while(h.length<c.nh){var q={t:"h",i:Math.floor(Math.random()*NX),j:Math.floor(Math.random()*NY),k:0};parts.push(q);h.push(q)}while(h.length>c.nh){parts.splice(parts.indexOf(h.pop()),1)}}
 function draw(){var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',c=conc();
  for(var i=0;i<NX;i++)for(var j=0;j<NY;j++){var x=150+i*G,y=140+j*G;if(i<NX-1)t+='<path d="M'+(x+22)+' '+(y-4)+'H'+(x+G-22)+'M'+(x+22)+' '+(y+4)+'H'+(x+G-22)+'" stroke="'+css("--muted")+'" stroke-width="3" opacity=".5"/>';if(j<NY-1)t+='<path d="M'+(x-4)+' '+(y+22)+'V'+(y+G-22)+'M'+(x+4)+' '+(y+22)+'V'+(y+G-22)+'" stroke="'+css("--muted")+'" stroke-width="3" opacity=".5"/>'}
  for(i=0;i<NX;i++)for(j=0;j<NY;j++){var x2=150+i*G,y2=140+j*G,dop=(st.dop&&(i*7+j*3)%9===4),lb=dop?(st.dop===1?"P":"B"):"Si";t+='<circle cx="'+x2+'" cy="'+y2+'" r="22" fill="'+(dop?(st.dop===1?"#16a34a":"#9333ea"):"#334155")+'" stroke="'+tc+'" stroke-width="2"/><text x="'+x2+'" y="'+(y2+7)+'" text-anchor="middle" class="lbl" fill="#fff" style="font-size:18px">'+lb+'</text>'}
  parts.forEach(function(p){if(p.t==="e")t+='<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="8" fill="'+CV+'"/><text x="'+p.x.toFixed(1)+'" y="'+(p.y+4).toFixed(1)+'" text-anchor="middle" fill="#0b1220" style="font:800 12px sans-serif">−</text>';
   else{var hx=150+p.i*G+G/2,hy=140+p.j*G;t+='<circle cx="'+hx+'" cy="'+hy+'" r="11" fill="none" stroke="'+CP+'" stroke-width="4"/><text x="'+hx+'" y="'+(hy+5)+'" text-anchor="middle" fill="'+CP+'" style="font:800 14px sans-serif">+</text>'}});
  if(st.E)t+=arrow(140,640,860,640,CE,6)+lab(500,625,L("E → : elektronlar ←, kovaklar →","E → : электроны ←, дырки →"),CE,"middle",20);
  sv.innerHTML=t;setRd(host,"sNe",c.ne,"");setRd(host,"sNh",c.nh,"");setRd(host,"sR",num(+(100/(c.ne+c.nh)).toFixed(2)),"");
  var m=st.dop===1?L("n-tur: asosiy tashuvchilar — elektronlar (donor P beshinchi elektronini beradi)","n-тип: основные носители — электроны (донор P отдаёт пятый электрон)"):st.dop===2?L("p-tur: asosiy tashuvchilar — kovaklar (akseptor B bitta elektron yetishmaydi)","p-тип: основные носители — дырки (акцептору B не хватает электрона)"):L("Qizdirsangiz yoki yoritsangiz, bog‘lanishlar uziladi: elektron + kovak juftlari paydo bo‘ladi, qarshilik kamayadi.","При нагреве или освещении связи рвутся: появляются пары электрон + дырка, сопротивление падает.");
  $("#sMsg",host).innerHTML='<p class="note">'+m+'</p>'}
 var acc=0;function step(dt){sync();acc+=dt;parts.forEach(function(p){if(p.t==="e"){p.x+=(Math.random()-.5)*160*dt+(st.E?-120*dt:0);p.y+=(Math.random()-.5)*160*dt;if(p.x<100)p.x=900;if(p.x>900)p.x=100;p.y=Math.max(110,Math.min(560,p.y))}});
  if(acc>.35){acc=0;parts.forEach(function(p){if(p.t==="h"&&Math.random()<.5){var d=st.E?(Math.random()<.75?1:-1):(Math.random()<.5?1:-1);if(Math.random()<.5||st.E)p.i=(p.i+d+NX)%NX;else p.j=Math.max(0,Math.min(NY-1,p.j+(Math.random()<.5?1:-1)))}})}}
 bindC(host,"sd",function(i){st.dop=i;parts=[]});bindS(host,"sT","°C",function(v){st.T=v});bindS(host,"sL","%",function(v){st.light=v});
 $("#sE",host).onclick=function(){st.E=!st.E;this.classList.toggle("on",!!st.E)};
 return loop(function(dt){step(dt);draw()})};

/* =========================================================
   4) p–n O‘TISH, DIOD va VOLT-AMPER TAVSIF
   ========================================================= */
S.diode=function(host,cfg){
 var st={U:cfg.U||0,lab:!!cfg.lab,rows:[],t:0,led:cfg.led||0};
 var sv=shell(host,slider("dU",L("Diodga kuchlanish","Напряжение на диоде"),-10,1.2,.05,st.U,"V")+
  (st.lab?'<div class="chips"><button id="dW">'+ic("check")+L("O‘lchashni yozish","Записать измерение")+'</button><button id="dC">'+ic("reset")+'</button></div><div id="dT"></div>':chips("dl",[L("Kremniy diod","Кремниевый диод"),L("Yorug‘lik diodi (LED)","Светодиод (LED)")],st.led))+
  '<div class="rd">'+rd(L("Ulanish","Включение"),"dS")+rd(L("Tok kuchi","Сила тока")+" I","dI",1)+rd(L("Qarshilik","Сопротивление")+" R = U/I","dR")+'</div>','dsv');
 function I(U){var u0=st.led?1.7:.6;if(U>=0)return Math.min(60,.000002*(Math.exp(U/(st.led?.09:.045))-1)*(st.led?.00004:1));return -.0008*(1-Math.exp(U/2))}
 function Ima(U){var u=st.led?U+1.1:U;var v=u>=0?Math.min(60,2e-6*(Math.exp(u/.045)-1)):-.0008*(1-Math.exp(u/2));return v}
 function X(U){return U<0?gx+gw*.45*(U+10)/10:gx+gw*(.45+.55*U/1.2)}var gx=120,gw=760;
 function draw(){var tc=css("--text"),i=Ima(st.U),fw=st.U>0,t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';
  /* p-n kristall */var dep=Math.max(14,40-st.U*30);
  t+='<rect x="80" y="70" width="380" height="170" rx="10" fill="#9333ea" opacity=".25" stroke="#a855f7" stroke-width="3"/><rect x="460" y="70" width="380" height="170" rx="10" fill="#16a34a" opacity=".25" stroke="#22c55e" stroke-width="3"/>';
  t+='<rect x="'+(460-dep)+'" y="70" width="'+(2*dep)+'" height="170" fill="'+css("--panel")+'" opacity=".9"/>'+lab(270,262,"p",CP,"middle",28)+lab(650,262,"n",CV,"middle",28)+lab(460,58,L("berkituvchi qatlam","запирающий слой"),css("--muted"),"middle",18);
  for(var k=0;k<14;k++){var ph=(st.t*(fw?Math.min(3,i/5+.3):.05)+k/14)%1,yy=90+(k%5)*34;
   var hx=fw?100+ph*(360+dep*0):100+(k*27)%(340-dep),ex=fw?820-ph*360:480+dep+(k*29)%(340-dep);
   t+='<circle cx="'+hx+'" cy="'+yy+'" r="9" fill="none" stroke="'+CP+'" stroke-width="3"/><circle cx="'+ex+'" cy="'+(yy+14)+'" r="7" fill="'+CV+'"/>'}
  /* sxema belgisi */t+='<path d="M80 330H420M500 330H840" stroke="'+tc+'" stroke-width="4"/><path d="M420 300V360L500 330Z" fill="'+(fw&&i>1?CE:tc)+'"/><path d="M500 300V360" stroke="'+tc+'" stroke-width="6"/>'+lab(395,300,"+",CP,"middle",24).replace(">+<",">"+(st.U>=0?"+":"−")+"<");
  if(st.led&&i>1){t+='<circle cx="460" cy="330" r="'+(40+Math.min(60,i*2))+'" fill="#f87171" opacity=".35"/>'}
  /* VAX grafigi */var gx=120,gy=400,gw=760,gh=260,ox=gx+gw*.45,oy=gy+gh-40;
  t+='<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="12" fill="'+css("--panel")+'"/><path d="M'+gx+' '+oy+'H'+(gx+gw)+'M'+ox+' '+gy+'V'+(gy+gh)+'" stroke="'+css("--muted")+'" stroke-width="2"/>';
  var p="";for(var s=0;s<=220;s++){var U=-10+s*11.2/220,v=Ima(U);var y=v>=0?oy-Math.min(1,v/60)*(gh-60):oy-v*20000/1000*0+(-v)/.0008*30;p+=(s?"L":"M")+X(U).toFixed(1)+" "+y.toFixed(1)}
  t+='<path d="'+p+'" stroke="'+CE+'" stroke-width="4" fill="none"/>';
  st.rows.forEach(function(r){var y=r.I>=0?oy-Math.min(1,r.I/60)*(gh-60):oy+(-r.I)/.0008*30;t+='<circle cx="'+X(r.U)+'" cy="'+y+'" r="7" fill="'+CG+'"/>'});
  var cy=i>=0?oy-Math.min(1,i/60)*(gh-60):oy+(-i)/.0008*30;t+='<circle cx="'+X(st.U)+'" cy="'+cy+'" r="10" fill="'+CP+'"/>'+lab(gx+gw-10,oy-8,"U, V",css("--muted"),"end",18)+lab(ox+8,gy+24,"I, mA",css("--muted"),null,18)+lab(gx+12,oy+30,L("teskari: I ≈ μA","обратное: I ≈ мкА"),css("--muted"),null,16);
  sv.innerHTML=t;setRd(host,"dS",st.U>0?L("to‘g‘ri (o‘tkazadi)","прямое (пропускает)"):L("teskari (berk)","обратное (заперт)"),"");
  setRd(host,"dI",Math.abs(i)<.01?num(+(i*1000).toFixed(2))+" μA":num(+i.toFixed(2))+" mA","");setRd(host,"dR",Math.abs(i)<1e-6?"∞":(Math.abs(st.U/(i/1000))>1e5?num(+(st.U/(i/1000)/1e6).toFixed(2))+" MΩ":num(+(st.U/(i/1000)).toFixed(1))+" Ω"),"")}
 function table(){if(!st.lab)return;var h='<table class="tbl"><tr><th>U (V)</th><th>I (mA)</th></tr>';st.rows.slice().sort(function(a,b){return a.U-b.U}).forEach(function(r){h+='<tr><td>'+num(r.U)+'</td><td>'+(Math.abs(r.I)<.01?num(+(r.I*1000).toFixed(2))+" μA":num(+r.I.toFixed(2)))+'</td></tr>'});$("#dT",host).innerHTML=h+'</table>'+(st.rows.length>=6?'<div class="sim-msg ok">'+L("Grafik chiziqli emas: diod tokni bir tomonga o‘tkazadi!","График нелинейный: диод пропускает ток в одну сторону!")+'</div>':"")}
 bindS(host,"dU","V",function(v){st.U=v});
 if(st.lab){$("#dW",host).onclick=function(){st.rows=st.rows.filter(function(r){return r.U!==st.U});st.rows.push({U:st.U,I:+Ima(st.U).toFixed(4)});U.flip();table()};$("#dC",host).onclick=function(){st.rows=[];table()}}
 else bindC(host,"dl",function(i){st.led=i});
 table();return loop(function(dt){st.t+=dt;draw()})};

})();
