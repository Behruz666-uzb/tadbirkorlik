/* =========================================================
   Fizika simulyatorlari (4-qism) — IV–V bob: elektrostatika va o‘zgarmas tok
     efield — zaryadlar maydoni: kuch chiziqlari, ekvipotensiallar, sinov zaryadi, zaryadlangan shar
     ework  — bir jinsli maydonda zaryadni ko‘chirishda ish (trayektoriyaga bog‘liq emas)
     capac  — yassi kondensator: sig‘im, zaryad, maydon energiyasi
     drift  — o‘tkazgichdagi elektronlar: tok kuchi, tok zichligi, dreyf tezligi
     rtemp  — qarshilikning temperaturaga bog‘liqligi va o‘ta o‘tkazuvchanlik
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
var CP="#fb7185",CN="#60a5fa",CE="#fbbf24",CV="#22d3ee",CG="#4ade80";
var K=9e9,PX=.01;/* 1 px = 1 cm */

/* =========================================================
   1) ZARYADLAR MAYDONI
   ========================================================= */
S.efield=function(host,cfg){
 var PRE=[[L("Bitta +q","Один +q"),[[500,350,1]]],[L("Dipol","Диполь"),[[380,350,1],[620,350,-1]]],[L("Ikki +q","Два +q"),[[380,350,1],[620,350,1]]],[L("+q va −4q","+q и −4q"),[[400,350,1],[600,350,-4]]],[L("Zaryadlangan shar","Заряженный шар"),"sphere"]];
 var st={Q:[],sel:cfg.pre||0,eq:!!cfg.eq,probe:{x:500,y:180},nq:cfg.nq||2,sphere:false,R:90,drag:-1,sign:1};
 var sv=shell(host,'<h4>'+L("Tayyor holatlar","Готовые случаи")+'</h4>'+chips("ep",PRE.map(function(p){return p[0]}),st.sel)+
  '<div class="chips"><button id="eAddP">+ q</button><button id="eAddN">− q</button><button id="eClr">'+ic("reset")+L("Tozalash","Очистить")+'</button><button id="eEq"'+(cfg.eq?' class="on"':"")+'>'+L("Ekvipotensiallar","Эквипотенциали")+'</button></div>'+
  slider("eQ",L("Zaryad birligi","Единица заряда")+" q",1,10,1,st.nq,"nC")+
  '<h4>'+L("Sinov zaryadi nuqtasida","В точке пробного заряда")+'</h4><div class="rd">'+rd("E","eE",1)+rd("φ","eF")+rd(L("Masofa (1-zaryadgacha)","Расстояние (до 1-го заряда)")+" r","eR")+'</div>'+
  '<p class="note">'+ic("hand")+' '+L("Sariq sinov zaryadini va zaryadlarni sudrang. 1 katak = 1 m.","Перетаскивайте жёлтый пробный заряд и сами заряды. 1 клетка = 1 м.")+'</p><div id="eMsg"></div>','esv');
 function load(i){st.sel=i;st.sphere=PRE[i][1]==="sphere";st.Q=st.sphere?[]:PRE[i][1].map(function(c){return {x:c[0],y:c[1],q:c[2]}});draw()}
 function field(x,y){var Ex=0,Ey=0,ph=0,q0=st.nq*1e-9;
  if(st.sphere){var dx=x-500,dy=y-350,r=Math.hypot(dx,dy),rm=r*PX,Rm=st.R*PX,Q=4*q0;if(r<st.R){return {x:0,y:0,p:K*Q/Rm}}return {x:K*Q/(rm*rm)*dx/r,y:K*Q/(rm*rm)*dy/r,p:K*Q/rm}}
  st.Q.forEach(function(c){var dx=x-c.x,dy=y-c.y,r=Math.max(6,Math.hypot(dx,dy)),rm=r*PX,q=c.q*q0,e=K*q/(rm*rm);Ex+=e*dx/r;Ey+=e*dy/r;ph+=K*q/rm});return {x:Ex,y:Ey,p:ph}}
 function lines(){var t="";var src=st.sphere?[{x:500,y:350,q:4,r:st.R}]:st.Q.filter(function(c){return c.q>0});
  if(!src.length&&!st.sphere)src=st.Q.filter(function(c){return c.q<0}).map(function(c){return {x:c.x,y:c.y,q:c.q,rev:true}});
  src.forEach(function(c){var n=Math.min(32,14*Math.abs(c.q)),r0=c.r||16;for(var i=0;i<n;i++){var a=2*Math.PI*i/n,x=c.x+r0*Math.cos(a),y=c.y+r0*Math.sin(a),d="M"+x.toFixed(1)+" "+y.toFixed(1),ok=true,mid=null;
   for(var s=0;s<500&&ok;s++){var f=field(x,y),m=Math.hypot(f.x,f.y);if(m===0)break;var sg=c.rev?-1:1;x+=sg*f.x/m*6;y+=sg*f.y/m*6;d+="L"+x.toFixed(1)+" "+y.toFixed(1);if(s===40)mid=[x,y,f.x/m*sg,f.y/m*sg];
    if(x<-20||x>1020||y<-20||y>720)ok=false;st.Q.forEach(function(q2){if(q2!==c&&Math.hypot(x-q2.x,y-q2.y)<14&&q2.q*(c.rev?-1:1)<0)ok=false})}
   t+='<path d="'+d+'" fill="none" stroke="'+css("--muted")+'" stroke-width="2" opacity=".65"/>';if(mid)t+='<path d="M'+(mid[0]+mid[2]*9)+' '+(mid[1]+mid[3]*9)+'L'+(mid[0]-mid[2]*5-mid[3]*6)+' '+(mid[1]-mid[3]*5+mid[2]*6)+'L'+(mid[0]-mid[2]*5+mid[3]*6)+' '+(mid[1]-mid[3]*5-mid[2]*6)+'Z" fill="'+css("--muted")+'" opacity=".8"/>'}});return t}
 function equip(){var t="",cell=20;for(var x=0;x<1000;x+=cell)for(var y=0;y<700;y+=cell){var p=field(x+cell/2,y+cell/2).p,v=Math.tanh(p/40);if(Math.abs(v)<.02)continue;t+='<rect x="'+x+'" y="'+y+'" width="'+cell+'" height="'+cell+'" fill="'+(v>0?CP:CN)+'" opacity="'+(Math.abs(v)*.35).toFixed(2)+'"/>'}return t}
 function draw(){var gc=css("--line"),t='<defs><pattern id="eg" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="'+gc+'" stroke-width="1.5"/></pattern></defs><rect width="1000" height="700" fill="url(#eg)"/>';
  if(st.eq)t+=equip();t+=lines();
  if(st.sphere){t+='<circle cx="500" cy="350" r="'+st.R+'" fill="'+css("--panel")+'" stroke="'+CP+'" stroke-width="5"/>';for(var i=0;i<16;i++){var a=i/16*2*Math.PI;t+='<text x="'+(500+(st.R-16)*Math.cos(a))+'" y="'+(358+(st.R-16)*Math.sin(a))+'" text-anchor="middle" class="lbl" fill="'+CP+'" style="font-size:20px">+</text>'}t+=lab(500,360,"E = 0",CG,"middle",24)}
  st.Q.forEach(function(c,i){t+='<g data-q="'+i+'" style="cursor:grab"><circle cx="'+c.x+'" cy="'+c.y+'" r="'+(16+Math.min(10,Math.abs(c.q)*2))+'" fill="'+(c.q>0?CP:CN)+'" stroke="'+css("--bg2")+'" stroke-width="3"/><text x="'+c.x+'" y="'+(c.y+7)+'" text-anchor="middle" class="lbl" fill="#fff" style="font-size:18px">'+(c.q>0?"+":"−")+(Math.abs(c.q)>1?Math.abs(c.q):"")+'</text></g>'});
  var p=st.probe,f=field(p.x,p.y),m=Math.hypot(f.x,f.y);if(m>0){var Lr=Math.min(140,20+12*Math.log10(1+m));t+=arrow(p.x,p.y,p.x+f.x/m*Lr,p.y+f.y/m*Lr,CE,6)+lab(p.x+f.x/m*Lr+10,p.y+f.y/m*Lr,"E",CE)}
  t+='<circle cx="'+p.x+'" cy="'+p.y+'" r="12" fill="'+CE+'" stroke="#0b1020" stroke-width="3" data-pr="1" style="cursor:grab"/>';
  sv.innerHTML=t;setRd(host,"eE",sci(m),"V/m");setRd(host,"eF",sci(f.p),"V");
  var r0=st.sphere?Math.hypot(p.x-500,p.y-350)*PX:(st.Q[0]?Math.hypot(p.x-st.Q[0].x,p.y-st.Q[0].y)*PX:0);setRd(host,"eR",num(r0),"m");
  $("#eMsg",host).innerHTML=st.sphere?'<div class="sim-msg ok">'+L("Shar ichida E = 0; sirtdan tashqarida E = kQ/r² — xuddi nuqtaviy zaryaddek.","Внутри шара E = 0; снаружи E = kQ/r² — как у точечного заряда.")+'</div>':""}
 sv.addEventListener("pointerdown",function(e){var tg=e.target.closest("[data-q],[data-pr]");if(!tg)return;st.drag=tg.hasAttribute("data-pr")?-2:+tg.getAttribute("data-q");sv.setPointerCapture(e.pointerId)});
 sv.addEventListener("pointermove",function(e){if(st.drag===-1)return;var p=svgPt(sv,e),x=Math.max(10,Math.min(990,p.x)),y=Math.max(10,Math.min(690,p.y));if(st.drag===-2){st.probe={x:x,y:y}}else{st.Q[st.drag].x=x;st.Q[st.drag].y=y}draw()});
 sv.addEventListener("pointerup",function(){st.drag=-1});
 bindC(host,"ep",load);
 $("#eAddP",host).onclick=function(){if(st.sphere){st.sphere=false;st.Q=[]}st.Q.push({x:300+Math.random()*400,y:200+Math.random()*300,q:1});draw()};
 $("#eAddN",host).onclick=function(){if(st.sphere){st.sphere=false;st.Q=[]}st.Q.push({x:300+Math.random()*400,y:200+Math.random()*300,q:-1});draw()};
 $("#eClr",host).onclick=function(){st.Q=[];st.sphere=false;draw()};$("#eEq",host).onclick=function(){st.eq=!st.eq;this.classList.toggle("on",st.eq);draw()};
 bindS(host,"eQ","nC",function(v){st.nq=v;draw()});load(st.sel);return function(){}};

/* =========================================================
   2) BIR JINSLI MAYDONDA ISH
   ========================================================= */
S.ework=function(host,cfg){
 var st={E:cfg.E||4000,q:cfg.q||100,path:0,t:0,run:false,A:0,trail:[]};
 var P=[[[180,420],[700,420]],[[180,420],[180,200],[700,200],[700,420]],[[180,420],[440,250],[700,420]],[[180,420],[700,420],[700,200],[180,200],[180,420]]];
 var sv=shell(host,chips("wp",[L("To‘g‘ri yo‘l 1→2","Прямо 1→2"),L("Aylanma yo‘l","Обходной путь"),L("Egri yo‘l","Кривой путь"),L("Yopiq kontur","Замкнутый контур")],0)+
  slider("wE",L("Maydon kuchlanganligi","Напряжённость поля")+" E",500,8000,500,st.E,"V/m")+slider("wQ",L("Zaryad","Заряд")+" q",10,200,10,st.q,"μC")+
  '<div class="chips"><button id="wGo" class="on">'+ic("play")+L("Ko‘chirish","Переместить")+'</button></div><div class="rd">'+rd(L("Maydon yo‘nalishidagi ko‘chish","Перемещение вдоль поля")+" Δd","wD")+rd(L("Maydon bajargan ish","Работа поля")+" A = qEΔd","wA",1)+'</div><div id="wMsg"></div>','wsv');
 function pts(){return P[st.path]}
 function len(p){var l=0;for(var i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l}
 function pos(s){var p=pts(),acc=0;for(var i=1;i<p.length;i++){var l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(acc+l>=s){var k=(s-acc)/l;return [p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]}acc+=l}return p[p.length-1]}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/><rect x="60" y="80" width="24" height="520" rx="6" fill="'+CP+'"/><rect x="900" y="80" width="24" height="520" rx="6" fill="'+CN+'"/>';
  for(var i=0;i<9;i++){var y=110+i*60;t+='<line x1="100" y1="'+y+'" x2="880" y2="'+y+'" stroke="'+css("--muted")+'" stroke-width="2" opacity=".45"/><path d="M500 '+(y-7)+'l14 7-14 7z" fill="'+css("--muted")+'" opacity=".6"/>'}
  for(var j=0;j<8;j++)t+='<text x="72" y="'+(120+j*66)+'" text-anchor="middle" class="lbl" fill="#fff">+</text><text x="912" y="'+(120+j*66)+'" text-anchor="middle" class="lbl" fill="#fff">−</text>';
  var p=pts();t+='<polyline points="'+p.map(function(a){return a.join(",")}).join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="4" stroke-dasharray="12 10"/>';
  t+=lab(p[0][0]-14,p[0][1]+40,"1",css("--text"),"middle")+lab(700,452,"2",css("--text"),"middle");
  var c=st.run||st.t>0?pos(st.t*len(p)):p[0];t+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="18" fill="'+CP+'" stroke="#fff" stroke-width="3"/><text x="'+c[0]+'" y="'+(c[1]+7)+'" text-anchor="middle" class="lbl" fill="#fff">+</text>'+arrow(c[0]+20,c[1],c[0]+90,c[1],CE,5)+lab(c[0]+96,c[1]+8,"F = qE",CE,null,20);
  t+=lab(500,660,"E →",css("--muted"),"middle");sv.innerHTML=t;
  var dx=(c[0]-p[0][0])*.001;setRd(host,"wD",num(dx),"m");setRd(host,"wA",sci(st.q*1e-6*st.E*dx),"J")}
 function step(dt){if(!st.run)return;st.t+=dt/3;if(st.t>=1){st.t=1;st.run=false;var p=pts(),dx=(p[p.length-1][0]-p[0][0])*.001;U.ok();
  $("#wMsg",host).innerHTML='<div class="sim-msg ok">'+(st.path===3?L("Yopiq konturda ish nolga teng! A = 0","На замкнутом контуре работа равна нулю! A = 0"):L("Har qanday yo‘lda ish bir xil: A = qEΔd — trayektoriyaga bog‘liq emas!","По любому пути работа одинакова: A = qEΔd — не зависит от траектории!"))+'</div>'}}
 bindC(host,"wp",function(i){st.path=i;st.t=0;st.run=false;$("#wMsg",host).innerHTML="";draw()});
 bindS(host,"wE","V/m",function(v){st.E=v;draw()});bindS(host,"wQ","μC",function(v){st.q=v;draw()});
 $("#wGo",host).onclick=function(){st.t=0;st.run=true;$("#wMsg",host).innerHTML=""};
 draw();return loop(function(dt){if(st.run){step(dt);draw()}})};

/* =========================================================
   3) YASSI KONDENSATOR
   ========================================================= */
S.capac=function(host,cfg){
 var DI=[[L("Havo","Воздух"),1],[L("Parafin","Парафин"),2],[L("Shisha","Стекло"),7],[L("Slyuda","Слюда"),6],[L("Suv","Вода"),81]];
 var st={S:cfg.S||100,d:cfg.d||2,eps:0,U:cfg.U||200,flash:0};
 var sv=shell(host,slider("cS",L("Qoplama yuzi","Площадь пластин")+" S",20,400,10,st.S,"cm²")+slider("cD",L("Qoplamalar orasi","Расстояние между пластинами")+" d",.5,10,.5,st.d,"mm")+slider("cU",L("Kuchlanish","Напряжение")+" U",10,1000,10,st.U,"V")+
  '<h4>'+L("Dielektrik","Диэлектрик")+'</h4>'+chips("cd",DI.map(function(x){return x[0]+" (ε = "+x[1]+")"}),0)+
  '<div class="rd">'+rd(L("Sig‘im","Ёмкость")+" C = ε₀εS/d","cC")+rd(L("Zaryad","Заряд")+" q = CU","cQ")+rd(L("Kuchlanganlik","Напряжённость")+" E = U/d","cE")+rd(L("Energiya","Энергия")+" W = CU²/2","cW",1)+rd(L("Energiya zichligi","Плотность энергии")+" w = ε₀εE²/2","cw")+'</div>'+
  '<div class="chips"><button id="cFl">⚡ '+L("Lampa orqali razryadlash","Разрядить через лампу")+'</button></div>','csv');
 function k(){var e=DI[st.eps][1],C=8.85e-12*e*st.S*1e-4/(st.d*1e-3),q=C*st.U,E=st.U/(st.d*1e-3),W=C*st.U*st.U/2,w=8.85e-12*e*E*E/2;return {e:e,C:C,q:q,E:E,W:W,w:w}}
 function info(){var c=k();setRd(host,"cC",sci(c.C*1e12),"pF");setRd(host,"cQ",sci(c.q*1e9),"nC");setRd(host,"cE",sci(c.E),"V/m");setRd(host,"cW",sci(c.W*1e6),"μJ");setRd(host,"cw",sci(c.w),"J/m³")}
 function draw(){var c=k(),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',w=120+Math.sqrt(st.S)*24,gap=30+st.d*36,cx=420,cy=350,x1=cx-gap/2,x2=cx+gap/2,h=w;
  if(c.e>1)t+='<rect x="'+x1+'" y="'+(cy-h/2)+'" width="'+gap+'" height="'+h+'" fill="'+CV+'" opacity="'+(.08+Math.min(.3,c.e/300))+'"/>';
  var nl=Math.max(3,Math.min(22,Math.round(c.E/4e4)));for(var i=0;i<nl;i++){var y=cy-h/2+(i+.5)*h/nl;t+='<line x1="'+(x1+8)+'" y1="'+y+'" x2="'+(x2-8)+'" y2="'+y+'" stroke="'+CE+'" stroke-width="2" opacity=".75"/><path d="M'+(cx+4)+' '+(y-5)+'l10 5-10 5z" fill="'+CE+'"/>'}
  t+='<rect x="'+(x1-14)+'" y="'+(cy-h/2)+'" width="14" height="'+h+'" fill="'+CP+'"/><rect x="'+x2+'" y="'+(cy-h/2)+'" width="14" height="'+h+'" fill="'+CN+'"/>';
  var nq=Math.max(2,Math.min(14,Math.round(c.q*1e9/3)));for(var j=0;j<nq;j++){var yy=cy-h/2+(j+.5)*h/nq;t+='<text x="'+(x1-28)+'" y="'+(yy+6)+'" text-anchor="middle" class="lbl" fill="'+CP+'">+</text><text x="'+(x2+30)+'" y="'+(yy+6)+'" text-anchor="middle" class="lbl" fill="'+CN+'">−</text>'}
  t+='<path d="M'+(x1-14)+' '+cy+'H120V600H760V'+cy+'H'+(x2+14)+'" fill="none" stroke="'+css("--text")+'" stroke-width="4"/>';
  t+='<g transform="translate(440 600)"><circle r="34" fill="'+(st.flash>0?"#fde68a":css("--panel"))+'" stroke="'+css("--text")+'" stroke-width="4"/>'+(st.flash>0?'<circle r="'+(60+st.flash*80)+'" fill="#fde68a" opacity="'+(st.flash*.5)+'"/>':'')+'</g>';
  t+='<rect x="220" y="580" width="60" height="40" rx="6" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="3"/><text x="250" y="608" text-anchor="middle" class="lbl" fill="'+css("--text")+'">U</text>';
  t+=lab(cx,cy-h/2-20,"d = "+num(st.d)+" mm",css("--muted"),"middle",20)+lab(800,cy,"ε = "+c.e,CV,null,26);sv.innerHTML=t}
 ["cS","cD","cU"].forEach(function(id){var u={cS:"cm²",cD:"mm",cU:"V"}[id];bindS(host,id,u,function(v){if(id==="cS")st.S=v;if(id==="cD")st.d=v;if(id==="cU")st.U=v;info();draw()})});
 bindC(host,"cd",function(i){st.eps=i;info();draw()});
 $("#cFl",host).onclick=function(){st.flash=1;U.tone(1200,.15,"square",0,.05)};
 info();draw();return loop(function(dt){if(st.flash>0){st.flash=Math.max(0,st.flash-dt*1.5);draw()}})};

/* =========================================================
   4) O‘TKAZGICHDAGI ELEKTRONLAR
   ========================================================= */
S.drift=function(host,cfg){
 var st={I:cfg.I||1,S:cfg.S||1,n:cfg.n||8.5,e:[],t:0,count:0,sig:0};
 for(var i=0;i<90;i++)st.e.push({x:Math.random()*1000,y:Math.random(),vx:(Math.random()-.5)*400,vy:(Math.random()-.5)*400});
 var sv=shell(host,slider("dI",L("Tok kuchi","Сила тока")+" I",.1,10,.1,st.I,"A")+slider("dS",L("Kesim yuzi","Сечение")+" S",.2,5,.1,st.S,"mm²")+slider("dN",L("Elektronlar konsentratsiyasi","Концентрация электронов")+" n",1,15,.5,st.n,"·10²⁸ m⁻³")+
  '<div class="rd">'+rd(L("Tok zichligi","Плотность тока")+" j = I/S","dJ")+rd(L("Dreyf tezligi","Скорость дрейфа")+" υ = I/(enS)","dV",1)+rd(L("1 sekundda o‘tgan elektronlar","Электронов за 1 с")+" N = It/e","dNn")+'</div>'+
  '<p class="note">'+L("Elektronlar tartibsiz «yugurib», asta-sekin chapga siljiydi. Tok yo‘nalishi esa ularga qarama-qarshi (o‘ngga). Signal deyarli yorug‘lik tezligida tarqaladi!","Электроны хаотически мечутся и медленно смещаются влево. Направление тока — противоположное (вправо). А сигнал распространяется почти со скоростью света!")+'</p>','dsv');
 function k(){var Sm=st.S*1e-6,n=st.n*1e28,v=st.I/(1.6e-19*n*Sm);return {j:st.I/Sm,v:v,N:st.I/1.6e-19}}
 function info(){var c=k();setRd(host,"dJ",sci(c.j),"A/m²");setRd(host,"dV",sci(c.v*1000),"mm/s");setRd(host,"dNn",sci(c.N),"")}
 function draw(){var c=k(),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',h=80+st.S*50,cy=330;
  t+='<rect x="0" y="'+(cy-h/2)+'" width="1000" height="'+h+'" fill="#b45309" opacity=".35"/><rect x="0" y="'+(cy-h/2)+'" width="1000" height="'+h+'" fill="none" stroke="#f59e0b" stroke-width="4"/>';
  for(var x=40;x<1000;x+=70)for(var y=cy-h/2+30;y<cy+h/2;y+=56)t+='<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+css("--muted")+'" opacity=".55"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" class="lbl" fill="'+css("--bg2")+'" style="font-size:13px">+</text>';
  st.e.forEach(function(p){t+='<circle cx="'+p.x.toFixed(1)+'" cy="'+(cy-h/2+8+p.y*(h-16)).toFixed(1)+'" r="6" fill="'+CV+'"/>'});
  t+='<line x1="500" y1="'+(cy-h/2-20)+'" x2="500" y2="'+(cy+h/2+20)+'" stroke="'+CE+'" stroke-width="3" stroke-dasharray="8 6"/>'+lab(500,cy-h/2-30,L("kesim S","сечение S"),CE,"middle",20);
  t+=arrow(760,cy+h/2+70,920,cy+h/2+70,CG,7)+lab(840,cy+h/2+110,L("tok yo‘nalishi","направление тока"),CG,"middle",20)+arrow(240,cy+h/2+70,80,cy+h/2+70,CV,7)+lab(160,cy+h/2+110,L("elektronlar dreyfi","дрейф электронов"),CV,"middle",20);
  /* signal va dreyf taqqoslash */var sx=(st.sig%1)*1000;t+='<rect x="0" y="80" width="1000" height="6" fill="'+css("--line")+'"/><circle cx="'+sx+'" cy="83" r="9" fill="'+CE+'"/>'+lab(20,70,L("signal ≈ 3·10⁸ m/s","сигнал ≈ 3·10⁸ м/с"),CE,null,20);
  sv.innerHTML=t}
 ["dI","dS","dN"].forEach(function(id){var u={dI:"A",dS:"mm²",dN:"·10²⁸ m⁻³"}[id];bindS(host,id,u,function(v){if(id==="dI")st.I=v;if(id==="dS")st.S=v;if(id==="dN")st.n=v;info()})});
 info();return loop(function(dt){var c=k(),drift=-Math.min(260,c.v*1000*40);st.sig+=dt*1.5;
  st.e.forEach(function(p){p.x+=(p.vx+drift)*dt;p.y+=p.vy*dt/300;if(Math.random()<.03){p.vx=(Math.random()-.5)*400;p.vy=(Math.random()-.5)*400}if(p.y<0){p.y=0;p.vy=-p.vy}if(p.y>1){p.y=1;p.vy=-p.vy}if(p.x<0)p.x+=1000;if(p.x>1000)p.x-=1000});draw()})};

/* =========================================================
   5) QARSHILIK VA TEMPERATURA
   ========================================================= */
S.rtemp=function(host,cfg){
 var MET=[[L("Mis","Медь"),.0043,0],[L("Volfram","Вольфрам"),.005,0],[L("Alyuminiy","Алюминий"),.0042,0],[L("Simob (o‘ta o‘tkazuvchan)","Ртуть (сверхпроводник)"),.0009,4.1]];
 var st={m:cfg.metal||0,t:cfg.t||20,R0:cfg.R0||10};
 var sv=shell(host,chips("rm",MET.map(function(m){return m[0]}),st.m)+slider("rT",L("Temperatura","Температура")+" t",-272,3000,1,st.t,"°C")+slider("rR",L("0 °C dagi qarshilik","Сопротивление при 0 °C")+" R₀",1,50,1,st.R0,"Ω")+
  '<div class="rd">'+rd("α","rA")+rd(L("Qarshilik","Сопротивление")+" R = R₀(1 + αt)","rR2",1)+rd(L("Tok (U = 12 V)","Ток (U = 12 В)")+" I","rI")+rd(L("Absolyut temperatura","Абсолютная температура")+" T","rK")+'</div><div id="rMsg"></div>','rsv');
 function R(t){var m=MET[st.m];if(m[2]&&t+273.15<=m[2])return 0;return Math.max(.02*st.R0,st.R0*(1+m[1]*t))}
 function info(){var r=R(st.t),m=MET[st.m];setRd(host,"rA",num(m[1]),"°C⁻¹");setRd(host,"rR2",num(r),"Ω");setRd(host,"rI",r?num(12/r):"∞","A");setRd(host,"rK",num(st.t+273.15),"K");
  $("#rMsg",host).innerHTML=r===0?'<div class="sim-msg ok">'+L("O‘ta o‘tkazuvchanlik! R = 0 (Kamerling-Onnes, 1911, T<sub>k</sub> = 4,1 K)","Сверхпроводимость! R = 0 (Камерлинг-Оннес, 1911, T<sub>к</sub> = 4,1 К)")+'</div>':""}
 function draw(){var t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',r=R(st.t),heat=Math.max(0,Math.min(1,(st.t-20)/2400));
  /* sim va olov */var wc=heat>.05?"rgb("+(180+75*heat|0)+","+(90+120*heat*heat|0)+","+(40*heat|0)+")":st.t<-100?"#93c5fd":"#d97706";
  var d="M80 200";for(var i=0;i<14;i++)d+="q15 -40 30 0t30 0";t+='<path d="'+d+'" fill="none" stroke="'+wc+'" stroke-width="10" stroke-linecap="round"/>';
  if(heat>.02)for(var k=0;k<6;k++)t+='<path d="M'+(140+k*120)+' 300q-30 -40 0 -80q30 40 0 80z" fill="#f97316" opacity="'+(.3+heat*.6)+'"/>';
  if(st.t<-150)t+=lab(500,300,L("suyuq geliy bilan sovutish","охлаждение жидким гелием"),"#93c5fd","middle",22);
  /* lampa */var br=r?Math.min(1,1.2/r):1;t+='<circle cx="920" cy="200" r="'+(30+br*50)+'" fill="#fde68a" opacity="'+(br*.5)+'"/><circle cx="920" cy="200" r="28" fill="'+(br>.1?"#fef3c7":css("--panel"))+'" stroke="'+css("--text")+'" stroke-width="3"/>';
  /* grafik R(t) */var gx=80,gy=380,gw=840,gh=260;t+='<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="12" fill="'+css("--panel")+'"/>';
  var maxR=st.R0*(1+MET[st.m][1]*3000),p="";for(var i2=0;i2<=200;i2++){var tt=-272+i2/200*3272,rr=R(tt);p+=(i2?"L":"M")+(gx+gw*i2/200).toFixed(1)+" "+(gy+gh-rr/maxR*(gh-20)).toFixed(1)}
  t+='<path d="'+p+'" fill="none" stroke="'+CP+'" stroke-width="4"/><circle cx="'+(gx+gw*(st.t+272)/3272)+'" cy="'+(gy+gh-r/maxR*(gh-20))+'" r="10" fill="'+CE+'"/>';
  t+='<line x1="'+(gx+gw*272/3272)+'" y1="'+gy+'" x2="'+(gx+gw*272/3272)+'" y2="'+(gy+gh)+'" stroke="'+css("--muted")+'" stroke-dasharray="6 6"/>'+lab(gx+gw*272/3272+6,gy+gh-8,"0 °C",css("--muted"),null,18)+lab(gx+12,gy+28,"R(t)",css("--muted"),null,20);
  sv.innerHTML=t}
 bindC(host,"rm",function(i){st.m=i;info();draw()});bindS(host,"rT","°C",function(v){st.t=v;info();draw()});bindS(host,"rR","Ω",function(v){st.R0=v;info();draw()});
 info();draw();return function(){}};
/* =========================================================
   6) LABORATORIYA: EYK VA ICHKI QARSHILIK (noma'lum manba)
   ========================================================= */
S.emflab=function(host,cfg){
 var BATS=[[4.5,1.2],[6,2],[3,.6],[9,1.5],[12,2.5]];
 var st={b:Math.floor(Math.random()*BATS.length),R:10,on:false,rows:[]};
 var sv=shell(host,'<h4>'+L("1. Manbani tanlang (EYK va r noma’lum!)","1. Выберите источник (ЭДС и r неизвестны!)")+'</h4>'+chips("lb",BATS.map(function(_,i){return L("Manba ","Источник ")+String.fromCharCode(65+i)}),st.b)+
  '<h4>'+L("2. Rezistor","2. Резистор")+'</h4>'+chips("lr",["10 Ω","20 Ω"],0)+
  '<div class="chips"><button id="lK">'+L("Kalit: ochiq","Ключ: разомкнут")+'</button><button id="lW">'+ic("check")+L("Jadvalga yozish","Записать в таблицу")+'</button><button id="lC">'+ic("reset")+'</button></div>'+
  '<div id="lT"></div><p class="note">'+L("Kalit ochiq: voltmetr ℰ ni ko‘rsatadi. Kalit yopiq: U₂ va I ni yozing. r = (ℰ − U₂)/I.","Ключ разомкнут: вольтметр показывает ℰ. Ключ замкнут: запишите U₂ и I. r = (ℰ − U₂)/I.")+'</p>','lsv');
 function noise(x){return x*(1+(Math.random()-.5)*.01)}
 function vals(){var b=BATS[st.b],I=st.on?b[0]/(st.R+b[1]):0,U=st.on?I*st.R:b[0];return {I:+noise(I).toFixed(2),U:+noise(U).toFixed(2)}}
 function meter(x,y,lbl,val,unit,col){return '<g transform="translate('+x+' '+y+')"><circle r="78" fill="'+css("--panel")+'" stroke="'+col+'" stroke-width="6"/><text y="-30" text-anchor="middle" class="lbl" fill="'+col+'" style="font-size:34px">'+lbl+'</text><text y="20" text-anchor="middle" class="lblx" fill="'+css("--text")+'" style="font-size:34px">'+num(val)+'</text><text y="52" text-anchor="middle" class="lbl" fill="'+css("--muted")+'" style="font-size:20px">'+unit+'</text></g>'}
 function draw(){var v=vals(),tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';
  t+='<path d="M200 150H800V550H200Z" fill="none" stroke="'+tc+'" stroke-width="5"/>';
  t+='<rect x="150" y="290" width="100" height="120" rx="16" fill="#334155" stroke="'+tc+'" stroke-width="4"/><text x="200" y="345" text-anchor="middle" class="lblx" fill="#fbbf24" style="font-size:40px">'+String.fromCharCode(65+st.b)+'</text><text x="200" y="385" text-anchor="middle" class="lbl" fill="#fff" style="font-size:18px">ℰ, r = ?</text>';
  t+='<rect x="420" y="520" width="160" height="60" rx="8" fill="#b45309" stroke="'+tc+'" stroke-width="4"/><text x="500" y="560" text-anchor="middle" class="lblx" fill="#fff" style="font-size:28px">'+st.R+' Ω</text>';
  /* kalit */t+='<rect x="440" y="130" width="120" height="40" fill="'+css("--bg2")+'"/><circle cx="440" cy="150" r="9" fill="'+tc+'"/><circle cx="560" cy="150" r="9" fill="'+tc+'"/><line x1="440" y1="150" x2="'+(st.on?560:540)+'" y2="'+(st.on?150:90)+'" stroke="'+(st.on?CG:CP)+'" stroke-width="7" stroke-linecap="round" id="lKs" style="cursor:pointer"/>'+lab(600,110,"K",css("--muted"),"middle",24);
  t+=meter(800,350,"A",v.I,"A",CV);t+='<path d="M200 230H70V280M70 420V470H200" fill="none" stroke="'+tc+'" stroke-width="3" stroke-dasharray="8 6"/><circle cx="200" cy="230" r="6" fill="'+tc+'"/><circle cx="200" cy="470" r="6" fill="'+tc+'"/>'+meter(70,350,"V",v.U,"V",CE).replace('r="78"','r="66"');
  if(st.on){for(var i=0;i<10;i++){var k=((Date.now()/1000*.4+i/10)%1),per=1200,d=k*per,x,y;if(d<600){x=200+d;y=150}else if(d<1000){x=800;y=150+(d-600)}else{x=800-(d-1000)*3;y=550}if(x>=200)t+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+CE+'"/>'}}
  sv.innerHTML=t;$("#lKs",host).onclick=toggle}
 function table(){var h='<table class="tbl"><tr><th>R</th><th>ℰ (V)</th><th>U₂ (V)</th><th>I (A)</th><th>r (Ω)</th></tr>';st.rows.forEach(function(r){h+='<tr><td>'+r.R+'</td><td>'+num(r.E)+'</td><td>'+num(r.U)+'</td><td>'+num(r.I)+'</td><td><b>'+(r.I?num(+((r.E-r.U)/r.I).toFixed(2)):"—")+'</b></td></tr>'});
  $("#lT",host).innerHTML=h+'</table>'+(st.rows.length>=2&&st.rows.every(function(r){return r.I})?'<div class="sim-msg ok">'+L("Haqiqiy qiymatlar: ℰ = ","Истинные значения: ℰ = ")+BATS[st.b][0]+" V, r = "+num(BATS[st.b][1])+' Ω</div>':"")}
 var lastE=null;
 function toggle(){st.on=!st.on;$("#lK",host).textContent=st.on?L("Kalit: yopiq","Ключ: замкнут"):L("Kalit: ochiq","Ключ: разомкнут");U.tick();draw()}
 $("#lK",host).onclick=toggle;
 $("#lW",host).onclick=function(){var v=vals();if(!st.on){lastE=v.U;U.flip();table();$("#lT",host).insertAdjacentHTML("afterbegin",'<div class="sim-msg">ℰ ≈ '+num(v.U)+' V '+L("yozib olindi. Endi kalitni yoping va yana yozing.","записано. Теперь замкните ключ и запишите снова.")+'</div>');return}
  if(lastE===null){$("#lT",host).insertAdjacentHTML("afterbegin",'<div class="sim-msg warn">'+L("Avval kalit ochiq holda ℰ ni yozing!","Сначала запишите ℰ при разомкнутом ключе!")+'</div>');U.no();return}
  st.rows.push({R:st.R,E:lastE,U:v.U,I:v.I});U.ok();table()};
 $("#lC",host).onclick=function(){st.rows=[];lastE=null;table()};
 bindC(host,"lb",function(i){st.b=i;st.rows=[];lastE=null;table();draw()});bindC(host,"lr",function(i){st.R=i?20:10;draw()});
 table();draw();return loop(function(){if(st.on)draw()})};

/* =========================================================
   7) ENERGIYA AYLANISHI: qo‘lda aylantiriladigan generator
   ========================================================= */
S.dynamo=function(host,cfg){
 var st={w:0,ang:0,hold:false,ratio:cfg.ratio||4,load:0,E:[0,0,0,0]};
 var sv=shell(host,'<div class="chips"><button id="yH" class="on">'+ic("hand")+L("Bosib turing — aylantirish","Удерживайте — вращать")+'</button></div>'+
  chips("yl",[L("Yorug‘lik diodi","Светодиод"),L("Cho‘g‘lanma lampa","Лампа накаливания"),L("Ventilyator","Вентилятор")],0)+slider("yR",L("Uzatish soni (disk/shkiv)","Передаточное число (диск/шкив)"),1,8,1,st.ratio,"")+
  '<div class="rd">'+rd(L("Disk aylanish chastotasi","Частота вращения диска"),"yN")+rd(L("Dvigatel o‘qi chastotasi","Частота вала двигателя"),"yM")+rd(L("Hosil bo‘lgan kuchlanish","Полученное напряжение"),"yU",1)+'</div><div id="yMsg"></div>','ysv');
 var LD=[[1.8,.02],[2.5,.3],[1.2,.15]];
 function draw(){var tc=css("--text"),n=st.w/(2*Math.PI),m=n*st.ratio,U=Math.min(6,m*.12),ld=LD[st.load],P=U>ld[0]?(U-ld[0])/(6-ld[0]):0,t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';
  t+='<rect x="60" y="560" width="880" height="40" rx="8" fill="#a16207"/>';
  /* disk */t+='<g transform="translate(260 340) rotate('+(st.ang*57.3%360)+')"><circle r="170" fill="#cbd5e1" opacity=".85" stroke="'+tc+'" stroke-width="4"/><circle r="170" fill="url(#cdg)" opacity=".6"/><circle r="110" fill="#d97706" stroke="'+tc+'" stroke-width="3"/><circle r="26" fill="#64748b"/><circle cx="130" cy="0" r="16" fill="#ef4444" stroke="'+tc+'" stroke-width="3"/></g>';
  t+='<defs><linearGradient id="cdg" x1="0" x2="1"><stop offset="0" stop-color="#f0abfc"/><stop offset=".5" stop-color="#67e8f9"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs>';
  /* tasma */t+='<path d="M260 230L640 312M260 450L640 368" stroke="#1f2937" stroke-width="8"/>';
  /* motor */t+='<rect x="620" y="290" width="150" height="100" rx="18" fill="#475569" stroke="'+tc+'" stroke-width="4"/><g transform="translate(640 340) rotate('+(st.ang*st.ratio*57.3%360)+')"><circle r="28" fill="#94a3b8" stroke="'+tc+'" stroke-width="3"/><path d="M0 -28V28" stroke="'+tc+'" stroke-width="4"/></g>'+lab(695,420,L("dvigatel","двигатель"),css("--muted"),"middle",20);
  t+='<path d="M770 320H860V200M770 360H900V200" fill="none" stroke="'+tc+'" stroke-width="4"/>';
  /* yuk */if(st.load===2){t+='<g transform="translate(880 170) rotate('+(P*st.ang*200%360)+')">'+[0,1,2].map(function(k){return '<path d="M0 0L-10 -60Q0 -70 10 -60Z" fill="'+CV+'" transform="rotate('+k*120+')"/>'}).join("")+'</g>'}
  else{var col=st.load?"#fde68a":"#f87171";t+='<circle cx="880" cy="170" r="'+(30+P*120)+'" fill="'+col+'" opacity="'+(P*.45)+'"/><circle cx="880" cy="170" r="'+(st.load?30:18)+'" fill="'+(P>0?col:css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/>'}
  /* energiya zanjiri */var lbls=[L("Mexanik","Механич."),L("Elektr","Электр."),st.load===2?L("Mexanik","Механич."):L("Yorug‘lik","Световая"),L("Issiqlik","Тепловая")],cols=[CG,CE,st.load===2?CV:"#fde68a",CP],vals=[Math.min(1,st.w/30),Math.min(1,U/6),P*(st.load===1?.1:.8),P*(st.load===1?.9:.2)+Math.min(.3,st.w/100)];
  lbls.forEach(function(l,i){var x=80+i*230;t+='<rect x="'+x+'" y="630" width="200" height="20" rx="10" fill="'+css("--panel")+'"/><rect x="'+x+'" y="630" width="'+(200*vals[i])+'" height="20" rx="10" fill="'+cols[i]+'"/>'+lab(x,622,l,cols[i],null,20)+(i<3?'<text x="'+(x+212)+'" y="647" class="lbl" fill="'+css("--muted")+'">→</text>':"")});
  sv.innerHTML=t;setRd(host,"yN",num(+n.toFixed(2)),L("ayl/s","об/с"));setRd(host,"yM",num(+m.toFixed(2)),L("ayl/s","об/с"));setRd(host,"yU",num(+U.toFixed(2)),"V");
  $("#yMsg",host).innerHTML=P>0?'<div class="sim-msg ok">'+L("Mexanik energiya → elektr energiya → ","Механическая энергия → электрическая → ")+(st.load===2?L("yana mexanik (parrak aylanmoqda)","снова механическая (крутится вентилятор)"):L("yorug‘lik va issiqlik","свет и тепло"))+'</div>':(st.w>1?'<div class="sim-msg">'+L("Kuchlanish yetarli emas — tezroq aylantiring!","Напряжения не хватает — вращайте быстрее!")+'</div>':"")}
 var hb=$("#yH",host);["pointerdown"].forEach(function(e){hb.addEventListener(e,function(){st.hold=true})});["pointerup","pointerleave","pointercancel"].forEach(function(e){hb.addEventListener(e,function(){st.hold=false})});
 sv.addEventListener("pointerdown",function(){st.hold=true});sv.addEventListener("pointerup",function(){st.hold=false});sv.addEventListener("pointerleave",function(){st.hold=false});
 bindC(host,"yl",function(i){st.load=i});bindS(host,"yR","",function(v){st.ratio=v});
 return loop(function(dt){st.w+=(st.hold?25:0)*dt-st.w*.6*dt;if(st.w<.01)st.w=0;st.ang+=st.w*dt;draw()})};

})();
