/* =========================================================
   Fizika simulyatorlari (15-qism) — 9-sinf, IV bob: suyuqlik va qattiq jismlarning xossalari
     liquid — sirt taranglik (molekulaga kuchlar, tomchi uzilishi), ho‘llash va kapillyarlik
     solid  — kristall panjara va amorf jism, cho‘zilish diagrammasi (Guk qonuni, plastiklik, uzilish)
     phase  — isitish egri chizig‘i: erish, qaynash; kristall va amorf jism
     humid  — bug‘lanish/kondensatsiya, to‘yingan bug‘, psixrometr, shudring nuqtasi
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
function arrow(x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),h=12;return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+col+'" stroke-width="'+(w||4)+'"/><path d="M'+x2+' '+y2+'L'+(x2-h*Math.cos(a-.45)).toFixed(1)+' '+(y2-h*Math.sin(a-.45)).toFixed(1)+'L'+(x2-h*Math.cos(a+.45)).toFixed(1)+' '+(y2-h*Math.sin(a+.45)).toFixed(1)+'Z" fill="'+col+'"/>'}
var CB="#38bdf8",CR="#fb7185",CE="#fbbf24",CG="#4ade80",CP="#a78bfa";
var LIQ=[{n:L("Suv","Вода"),s:.073,r:1000,w:1},{n:L("Spirt","Спирт"),s:.022,r:790,w:1},{n:L("Sovunli suv","Мыльный раствор"),s:.04,r:1000,w:1},{n:L("Simob","Ртуть"),s:.47,r:13600,w:0}];

/* ---------- 1. Sirt taranglik va kapillyarlik ---------- */
S.liquid=function(host,cfg){
 var st={mode:cfg.mode||0,liq:cfg.liq||0,d:cfg.d||2,drip:0,drops:0,t:0,r:cfg.r||.5};
 var sv=shell(host,chips("lm",[L("Molekulalarga kuchlar","Силы на молекулы"),L("Tomchi uzilishi","Отрыв капли"),L("Kapillyarlik","Капиллярность")],st.mode)+chips("ll",LIQ.map(function(l){return l.n}),st.liq)+'<div id="lX"></div><div class="rd" id="lRd"></div><p class="note" id="lN"></p>',"lsv15");
 function ui(){var h="",r="",n="";
  if(st.mode===0){r=rd(L("Ichkaridagi molekulaga natijaviy kuch","Равнодействующая на молекулу внутри"),"lA")+rd(L("Sirtdagi molekulaga","На молекулу на поверхности"),"lB",1);
   n=L("Suyuqlik ichidagi A molekulaga hamma tomondan ta’sir qiluvchi kuchlar bir-birini muvozanatlaydi. Sirtdagi B molekulaga esa faqat pastdan va yondan kuch ta’sir qiladi — u <b>suyuqlik ichiga tortiladi</b>. Shu sababli suyuqlik sirti tarang parda kabi bo‘ladi.","На молекулу A внутри жидкости силы со всех сторон уравновешиваются. На молекулу B на поверхности силы действуют только снизу и сбоку — её <b>втягивает внутрь</b> жидкости. Поэтому поверхность жидкости ведёт себя как натянутая плёнка.")}
  else if(st.mode===1){h=slider("ld",L("Naycha diametri","Диаметр трубки")+" d",.5,4,.1,st.d,"mm")+'<div class="chips"><button id="lGo">💧 '+L("Oqizish","Пустить")+'</button></div>';
   r=rd(L("Sirt taranglik kuchi","Сила поверхностного натяжения")+" F = σπd","lA")+rd(L("Uzilgan tomchi massasi","Масса оторвавшейся капли")+" m","lB",1)+rd(L("Tomchilar soni","Число капель"),"lC");
   n=L("Tomchi naycha uchida sirt taranglik kuchi bilan ushlanib turadi. Uning og‘irligi sirt taranglik kuchiga tenglashganda tomchi uziladi: <b>mg = σπd</b>. Bundan <b>σ = mg/(πd)</b>.","Капля держится на конце трубки силой поверхностного натяжения. Когда её вес сравнивается с этой силой, капля отрывается: <b>mg = σπd</b>. Отсюда <b>σ = mg/(πd)</b>.")}
  else{h=slider("lr",L("Kapillyar radiusi","Радиус капилляра")+" r",.1,1.5,.05,st.r,"mm");
   r=rd(L("Ko‘tarilish balandligi","Высота подъёма")+" h = 2σ/(ρgr)","lA",1)+rd(L("Ho‘llaydimi?","Смачивает?"),"lB");
   n=L("Ho‘llovchi suyuqlik kapillyarda <b>ko‘tariladi</b> (sirti botiq), ho‘llamaydigani (simob) <b>pasayadi</b> (sirti qavariq). Balandlik sirt taranglik koeffitsiyentiga to‘g‘ri, zichlik va radiusga teskari proporsional.","Смачивающая жидкость в капилляре <b>поднимается</b> (мениск вогнутый), несмачивающая (ртуть) <b>опускается</b> (мениск выпуклый). Высота прямо пропорциональна коэффициенту поверхностного натяжения и обратно — плотности и радиусу.")}
  $("#lX",host).innerHTML=h;$("#lRd",host).innerHTML=r;$("#lN",host).innerHTML=n;
  bindS(host,"ld","mm",function(v){st.d=v;st.drip=0;st.drops=0});bindS(host,"lr","mm",function(v){st.r=v});
  var g=$("#lGo",host);if(g)g.onclick=function(){st.on=!st.on}}
 bindC(host,"lm",function(i){st.mode=i;ui()});bindC(host,"ll",function(i){st.liq=i;st.drip=0;st.drops=0});ui();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),Lq=LIQ[st.liq],col=st.liq===3?"#cbd5e1":CB;st.t+=dt;
  if(st.mode===0){
   t+='<rect x="80" y="260" width="840" height="400" fill="'+col+'" fill-opacity=".25"/><path d="M80 260H920" stroke="'+col+'" stroke-width="5"/>'+lab(900,240,L("havo","воздух"),mut,"end",22);
   for(var i=0;i<12;i++)for(var j=0;j<6;j++){var x=120+i*70,y=290+j*62,jx=Math.sin(st.t*7+i*3+j)*4;t+='<circle cx="'+(x+jx).toFixed(1)+'" cy="'+y+'" r="14" fill="'+col+'" fill-opacity=".55"/>'}
   var A=[540,480],B=[400,290];t+='<circle cx="'+A[0]+'" cy="'+A[1]+'" r="18" fill="'+CE+'"/>'+lab(A[0]+26,A[1]-20,"A",CE,null,30)+'<circle cx="'+B[0]+'" cy="'+B[1]+'" r="18" fill="'+CR+'"/>'+lab(B[0]-26,B[1]-24,"B",CR,"end",30);
   [[0,-1],[0,1],[-1,0],[1,0],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].forEach(function(d){t+=arrow(A[0]+d[0]*22,A[1]+d[1]*22,A[0]+d[0]*78,A[1]+d[1]*78,CE,4)});
   [[0,1],[-1,0],[1,0],[.7,.7],[-.7,.7]].forEach(function(d){t+=arrow(B[0]+d[0]*22,B[1]+d[1]*22,B[0]+d[0]*78,B[1]+d[1]*78,CR,4)});
   t+=arrow(B[0]+120,B[1]+10,B[0]+120,B[1]+130,"#f97316",9)+lab(B[0]+140,B[1]+90,"F",'#f97316',null,32);
   setRd(host,"lA","0");setRd(host,"lB",L("ichkariga","внутрь"));
  }else if(st.mode===1){
   var d=st.d/1000,mdrop=Lq.s*Math.PI*d/9.8,Rd=Math.cbrt(3*mdrop/(4*Math.PI*Lq.r))*1000*40,cx=500,ty=200;
   if(st.on){st.drip+=dt*.5;if(st.drip>=1){st.drip=0;st.drops++;st.fall=0}}
   t+='<rect x="'+(cx-st.d*12)+'" y="40" width="'+(st.d*24)+'" height="'+(ty-40)+'" fill="'+mut+'" fill-opacity=".5" stroke="'+tc+'" stroke-width="3"/>';
   var rr=Rd*Math.cbrt(Math.max(.05,st.drip));t+='<path d="M'+(cx-st.d*12)+' '+ty+'Q'+(cx-rr*1.1)+' '+(ty+rr*.6)+' '+(cx-rr)+' '+(ty+rr*1.2)+'A'+rr+' '+rr+' 0 1 0 '+(cx+rr)+' '+(ty+rr*1.2)+'Q'+(cx+rr*1.1)+' '+(ty+rr*.6)+' '+(cx+st.d*12)+' '+ty+'Z" fill="'+col+'" fill-opacity=".8"/>';
   if(st.fall!=null){st.fall+=dt;var fy=ty+Rd*2+st.fall*st.fall*900;if(fy<650)t+='<circle cx="'+cx+'" cy="'+fy.toFixed(0)+'" r="'+Rd.toFixed(1)+'" fill="'+col+'"/>'}
   t+=arrow(cx+rr+40,ty+rr*1.2,cx+rr+40,ty+rr*1.2+70*st.drip+10,CR,5)+lab(cx+rr+56,ty+rr*1.2+60,"mg",CR,null,26)+arrow(cx-rr-40,ty+rr*1.2+60,cx-rr-40,ty+rr*1.2-20,CG,5)+lab(cx-rr-56,ty+rr*1.2+20,"F",CG,"end",26);
   t+='<rect x="380" y="600" width="240" height="70" fill="none" stroke="'+tc+'" stroke-width="4"/>'+lab(500,690,L("tomchilar: ","капель: ")+st.drops,tc,"middle",22);
   setRd(host,"lA",f2(Lq.s*Math.PI*d*1000,2)+" mN");setRd(host,"lB",f2(mdrop*1e6,1)+" mg");setRd(host,"lC",st.drops);
  }else{
   var h=2*Lq.s/(Lq.r*9.8*st.r/1000)*(Lq.w?1:-.5),hp=Math.max(-150,Math.min(380,h*1000*6));
   t+='<rect x="100" y="420" width="800" height="230" fill="'+col+'" fill-opacity=".35" stroke="'+tc+'" stroke-width="4"/>';
   var tubes=[st.r,st.r*2,st.r*4];tubes.forEach(function(r0,k){var x=260+k*240,w=Math.max(8,r0*40),hh=Math.max(-150,Math.min(380,2*Lq.s/(Lq.r*9.8*r0/1000)*1000*6*(Lq.w?1:-.5))),top=420-hh;
    t+='<rect x="'+(x-w/2)+'" y="'+Math.min(top,420)+'" width="'+w+'" height="'+(650-Math.min(top,420))+'" fill="'+col+'" fill-opacity=".6"/>';
    t+='<path d="M'+(x-w/2)+' '+top+'Q'+x+' '+(top+(Lq.w?10:-10))+' '+(x+w/2)+' '+top+'" stroke="'+tc+'" stroke-width="3" fill="none"/>';
    t+='<rect x="'+(x-w/2-4)+'" y="40" width="'+(w+8)+'" height="610" fill="none" stroke="'+tc+'" stroke-width="3"/>'+lab(x,30,"r = "+f2(r0,2)+" mm",mut,"middle",20)+lab(x+w/2+10,top+8,f2(hh/6,0)+" mm",CE,null,20)});
   setRd(host,"lA",f2(h*1000,1)+" mm");setRd(host,"lB",Lq.w?L("ha — ko‘tariladi","да — поднимается"):L("yo‘q — pasayadi","нет — опускается"));
  }
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 2. Qattiq jismlar ---------- */
var MATS=[{n:L("Po‘lat","Сталь"),E:200,sp:250,sb:500,eb:.25},{n:L("Mis","Медь"),E:110,sp:70,sb:220,eb:.45},{n:L("Alyuminiy","Алюминий"),E:70,sp:40,sb:100,eb:.35},{n:L("Cho‘yan (mo‘rt)","Чугун (хрупкий)"),E:120,sp:150,sb:160,eb:.003}];
S.solid=function(host,cfg){
 var st={mode:cfg.mode||0,mat:cfg.mat||0,e:0,broken:false,heat:0,t:0,amorph:0};
 var sv=shell(host,chips("sm",[L("Kristall va amorf","Кристалл и аморфное"),L("Cho‘zilish diagrammasi","Диаграмма растяжения")],st.mode)+'<div id="sX"></div><div class="rd" id="sRd"></div><p class="note" id="sN"></p>',"ssv15");
 function ui(){var h="",r="",n="";
  if(st.mode===0){h=chips("sa",[L("Kristall (NaCl)","Кристалл (NaCl)"),L("Amorf (shisha)","Аморфное (стекло)")],st.amorph);r=rd(L("Tartib","Порядок"),"sA",1)+rd(L("Xossalar","Свойства"),"sB");
   n=L("<b>Kristallarda</b> zarralar fazoda qat’iy tartib bilan — kristall panjara tugunlarida joylashadi (uzoq tartib); ular <b>anizotrop</b> va aniq erish temperaturasiga ega. <b>Amorf</b> jismlarda faqat yaqin tartib bor — ular <b>izotrop</b>, qizdirilganda asta yumshaydi.","В <b>кристаллах</b> частицы расположены в строгом порядке — в узлах кристаллической решётки (дальний порядок); они <b>анизотропны</b> и имеют определённую температуру плавления. В <b>аморфных</b> телах только ближний порядок — они <b>изотропны</b> и при нагреве постепенно размягчаются.")}
  else{h=chips("sx",MATS.map(function(m){return m.n}),st.mat)+slider("se",L("Nisbiy uzayish","Относительное удлинение")+" ε",0,50,.1,st.e*100,"%")+'<div class="chips"><button id="sR">↺ '+L("Yangi namuna","Новый образец")+'</button></div>';
   r=rd(L("Mexanik kuchlanish","Механическое напряжение")+" σ","sA",1)+rd(L("Deformatsiya turi","Вид деформации"),"sB")+rd(L("Yung moduli","Модуль Юнга")+" E","sC");
   n=L("Kichik deformatsiyada <b>Guk qonuni</b> bajariladi: σ = E·ε (elastik deformatsiya — yuk olinsa jism tiklanadi). Proporsionallik chegarasidan keyin deformatsiya <b>plastik</b> bo‘ladi, mustahkamlik chegarasida namuna uziladi. Mo‘rt jismlar (cho‘yan, shisha) plastik deformatsiyasiz sinadi.","При малых деформациях выполняется <b>закон Гука</b>: σ = E·ε (упругая деформация — после снятия нагрузки тело восстанавливается). За пределом пропорциональности деформация становится <b>пластической</b>, на пределе прочности образец разрушается. Хрупкие тела (чугун, стекло) разрушаются без пластической деформации.")}
  $("#sX",host).innerHTML=h;$("#sRd",host).innerHTML=r;$("#sN",host).innerHTML=n;
  bindC(host,"sa",function(i){st.amorph=i});bindC(host,"sx",function(i){st.mat=i;st.e=0;st.broken=false;var s=$("#se",host);if(s){s.value=0;$("#seV",host).textContent="0 %"}});
  bindS(host,"se","%",function(v){st.e=v/100});var R=$("#sR",host);if(R)R.onclick=function(){st.e=0;st.broken=false;var s=$("#se",host);s.value=0;$("#seV",host).textContent="0 %"}}
 bindC(host,"sm",function(i){st.mode=i;ui()});ui();
 function sig(m,e){var ep=m.sp/(m.E*1000);if(e<=ep)return m.E*1000*e;var x=(e-ep)/(m.eb-ep);return m.sp+(m.sb-m.sp)*Math.sin(Math.min(1,x)*Math.PI/2)*(x>.85?1-(x-.85)*1.2:1)}
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();st.t+=dt;
  if(st.mode===0){
   var n=7;for(var i=0;i<n;i++)for(var j=0;j<n;j++){var x,y;if(!st.amorph){x=260+i*80;y=120+j*75}else{var sd=(i*7+j*13)%17;x=260+i*80+((sd*37)%50-25);y=120+j*75+((sd*53)%46-23)}
     var jx=Math.sin(st.t*9+i+j*2)*3;var c=((i+j)%2)?CR:CB;if(i<n-1&&!st.amorph)t+='<path d="M'+x+' '+y+'h80" stroke="'+mut+'" stroke-width="2"/>';if(j<n-1&&!st.amorph)t+='<path d="M'+x+' '+y+'v75" stroke="'+mut+'" stroke-width="2"/>';
     t+='<circle cx="'+(x+jx).toFixed(1)+'" cy="'+y+'" r="'+(((i+j)%2)?22:14)+'" fill="'+(st.amorph?CP:c)+'"/>'}
   t+=lab(500,660,st.amorph?L("amorf — faqat yaqin tartib","аморфное — только ближний порядок"):L("kristall panjara — uzoq tartib (Na⁺ va Cl⁻)","кристаллическая решётка — дальний порядок (Na⁺ и Cl⁻)"),st.amorph?CP:CE,"middle",26);
   setRd(host,"sA",st.amorph?L("yaqin","ближний"):L("uzoq","дальний"));setRd(host,"sB",st.amorph?L("izotrop, aniq erish temperaturasi yo‘q","изотропно, нет точки плавления"):L("anizotrop, aniq erish temperaturasi","анизотропно, точная t плавления"));
  }else{
   var m=MATS[st.mat];if(st.e>=m.eb)st.broken=true;var e=Math.min(st.e,m.eb),s=st.broken?0:sig(m,e);
   /* namuna */var L0=220,len=L0*(1+e*.8),neck=st.e>m.eb*.8&&m.eb>.01?Math.min(1,(e-m.eb*.8)/(m.eb*.2)):0;
   t+='<rect x="90" y="60" width="140" height="30" fill="'+mut+'"/><rect x="90" y="'+(100+len+40)+'" width="140" height="30" fill="'+mut+'"/>';
   if(!st.broken)t+='<path d="M140 90H180V'+(100+len/2-30)+'Q'+(180-neck*14)+' '+(100+len/2)+' 180 '+(100+len/2+30)+'V'+(100+len+40)+'H140V'+(100+len/2+30)+'Q'+(140+neck*14)+' '+(100+len/2)+' 140 '+(100+len/2-30)+'Z" fill="#94a3b8" stroke="'+tc+'" stroke-width="3"/>';
   else t+='<path d="M140 90H180V'+(100+len/2-10)+'L170 '+(100+len/2)+'L150 '+(100+len/2-6)+'L140 '+(100+len/2)+'Z" fill="#94a3b8"/><path d="M140 '+(100+len+40)+'H180V'+(100+len/2+20)+'L170 '+(100+len/2+12)+'L150 '+(100+len/2+18)+'L140 '+(100+len/2+12)+'Z" fill="#94a3b8"/>'+lab(260,100+len/2,L("uzildi!","разрыв!"),CR,null,30);
   t+=arrow(160,(100+len+70),160,(100+len+130),CR,6)+lab(180,100+len+120,"F",CR,null,28);
   /* diagramma */var gx=380,gy=620,gw=560,gh=500,smax=520,emax=.5;
   t+='<path d="M'+gx+' '+(gy-gh-10)+'V'+gy+'H'+(gx+gw+10)+'" fill="none" stroke="'+tc+'" stroke-width="3"/>'+lab(gx-6,gy-gh-20,"σ, MPa",tc,null,22)+lab(gx+gw+10,gy+34,"ε",tc,"end",24);
   var pts=[];for(var k=0;k<=120;k++){var ee=m.eb*k/120;pts.push((gx+ee/emax*gw).toFixed(1)+","+(gy-sig(m,ee)/smax*gh).toFixed(1))}
   t+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+mut+'" stroke-width="3" stroke-dasharray="6 6"/>';
   var ep=m.sp/(m.E*1000);t+='<path d="M'+gx+' '+gy+'L'+(gx+ep/emax*gw).toFixed(1)+' '+(gy-m.sp/smax*gh).toFixed(1)+'" stroke="'+CG+'" stroke-width="6"/>'+lab(gx+ep/emax*gw+10,gy-m.sp/smax*gh+30,L("Guk qonuni","закон Гука"),CG,null,20);
   if(!st.broken)t+='<circle cx="'+(gx+e/emax*gw).toFixed(1)+'" cy="'+(gy-s/smax*gh).toFixed(1)+'" r="10" fill="'+CR+'"/>';
   t+='<path d="M'+gx+' '+(gy-m.sb/smax*gh).toFixed(1)+'H'+(gx+gw)+'" stroke="'+CR+'" stroke-width="2" stroke-dasharray="4 8"/>'+lab(gx+gw,gy-m.sb/smax*gh-8,"σ_must = "+m.sb+" MPa",CR,"end",20);
   setRd(host,"sA",f2(s,0)+" MPa");setRd(host,"sB",st.broken?L("uzilish","разрушение"):e<=ep?L("elastik","упругая"):L("plastik","пластическая"));setRd(host,"sC",m.E+" GPa");
  }
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 3. Isitish egri chizig‘i ---------- */
var SUB=[{n:L("Muz → suv → bug‘","Лёд → вода → пар"),c1:2100,c2:4200,c3:2000,tm:0,lam:3.4e5,tb:100,r:2.3e6,t0:-30},{n:L("Qo‘rg‘oshin","Свинец"),c1:140,c2:170,c3:0,tm:327,lam:.25e5,tb:0,r:0,t0:20},{n:L("Shisha (amorf)","Стекло (аморфное)"),amorph:true,t0:20}];
S.phase=function(host,cfg){
 var st={sub:cfg.sub||0,P:cfg.P||2000,m:cfg.m||.5,Q:0,run:false,hist:[]};
 var sv=shell(host,chips("ph",SUB.map(function(s){return s.n}),st.sub)+slider("pP",L("Isitkich quvvati","Мощность нагревателя")+" P",500,5000,100,st.P,"W")+slider("pm",L("Massa","Масса")+" m",.1,2,.1,st.m,"kg")+'<div class="chips"><button id="pGo">▶ '+L("Isitish","Нагревать")+'</button><button id="pRs">↺</button></div><div class="rd">'+rd(L("Temperatura","Температура"),"pA",1)+rd(L("Holat","Состояние"),"pB")+rd(L("Berilgan issiqlik","Подведённая теплота")+" Q","pC")+'</div><p class="note" id="pN"></p>',"psv15");
 function note(){$("#pN",host).innerHTML=SUB[st.sub].amorph?L("Amorf jism (shisha, smola, plastilin) aniq erish temperaturasiga ega emas: qizdirilganda asta-sekin yumshab, suyuqlikka aylanadi — grafikda gorizontal qism yo‘q.","У аморфного тела (стекло, смола, пластилин) нет определённой температуры плавления: при нагреве оно постепенно размягчается — на графике нет горизонтального участка."):
  L("Kristall jism erish temperaturasigacha isiydi, so‘ng erish davomida temperatura <b>o‘zgarmaydi</b> (gorizontal qism) — issiqlik kristall panjarani buzishga sarflanadi: Q = λm. Qaynashda ham temperatura o‘zgarmaydi: Q = rm.","Кристаллическое тело нагревается до температуры плавления, затем во время плавления температура <b>не меняется</b> (горизонтальный участок) — теплота идёт на разрушение решётки: Q = λm. При кипении температура тоже постоянна: Q = rm.")}
 function state(Q){var s=SUB[st.sub],m=st.m;if(s.amorph){var t=s.t0+Q/(840*m);return {t:Math.min(t,1400),s:t<500?L("qattiq","твёрдое"):t<900?L("yumshamoqda","размягчается"):L("suyuq","жидкое"),f:Math.min(1,Math.max(0,(t-500)/400))}}
  var q1=s.c1*m*(s.tm-s.t0),q2=q1+s.lam*m;if(Q<q1)return {t:s.t0+Q/(s.c1*m),s:L("qattiq","твёрдое"),f:0};if(Q<q2)return {t:s.tm,s:L("erish","плавление"),f:(Q-q1)/(s.lam*m)};
  if(!s.r){return {t:Math.min(s.tm+(Q-q2)/(s.c2*m),800),s:L("suyuq","жидкое"),f:1}}
  var q3=q2+s.c2*m*(s.tb-s.tm),q4=q3+s.r*m;if(Q<q3)return {t:s.tm+(Q-q2)/(s.c2*m),s:L("suyuq","жидкое"),f:1};if(Q<q4)return {t:s.tb,s:L("qaynash","кипение"),f:1,g:(Q-q3)/(s.r*m)};return {t:Math.min(s.tb+(Q-q4)/(s.c3*m),160),s:L("bug‘","пар"),f:1,g:1}}
 bindC(host,"ph",function(i){st.sub=i;st.Q=0;st.hist=[];st.run=false;note()});bindS(host,"pP","W",function(v){st.P=v});bindS(host,"pm","kg",function(v){st.m=v;st.Q=0;st.hist=[]});
 $("#pGo",host).onclick=function(){st.run=!st.run};$("#pRs",host).onclick=function(){st.Q=0;st.hist=[];st.run=false};note();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),s=SUB[st.sub];var sp=s.amorph?6:(st.sub===0?60:4);
  if(st.run){st.Q+=st.P*dt*sp;var x=state(st.Q);if(st.hist.length<600)st.hist.push([st.Q,x.t]);var lim=s.amorph?1100:st.sub===0?140:600;if(x.t>=lim)st.run=false}
  var x=state(st.Q);
  /* idish */t+='<rect x="80" y="240" width="220" height="240" rx="10" fill="none" stroke="'+tc+'" stroke-width="5"/>';
  var solidH=180*(1-x.f),liqH=180*x.f*(1-(x.g||0));
  if(solidH>1)t+='<rect x="'+(120+(1-x.f)*0)+'" y="'+(470-solidH)+'" width="140" height="'+solidH+'" fill="'+(s.amorph?"#94a3b8":st.sub===0?"#bae6fd":"#71717a")+'" rx="6"/>';
  if(liqH>1)t+='<rect x="86" y="'+(474-liqH)+'" width="208" height="'+liqH+'" fill="'+(st.sub===0?CB:s.amorph?"#f97316":"#a1a1aa")+'" fill-opacity=".7"/>';
  if(x.g>0&&x.g<1)for(var k=0;k<6;k++)t+='<circle cx="'+(110+k*32)+'" cy="'+(450-((performance.now()/5+k*50)%160)).toFixed(0)+'" r="7" fill="none" stroke="#fff" stroke-width="2"/>';
  if(st.run)for(var k=0;k<5;k++){var fx=110+k*40,hh=40+14*Math.sin(performance.now()/100+k);t+='<path d="M'+fx+' 560Q'+(fx-12)+' '+(560-hh/2)+' '+fx+' '+(560-hh)+'Q'+(fx+12)+' '+(560-hh/2)+' '+fx+' 560Z" fill="#f97316"/>'}
  t+=lab(190,220,f2(x.t,1)+" °C",CE,"middle",30);
  /* grafik */var gx=380,gy=620,gw=570,gh=520,Qmax=st.hist.length?Math.max(st.hist[st.hist.length-1][0]*1.1,1):1,tmin=s.t0<0?-50:0,tmax=s.amorph?1150:st.sub===0?150:650;
  t+='<path d="M'+gx+' '+(gy-gh-10)+'V'+gy+'H'+(gx+gw+10)+'" fill="none" stroke="'+tc+'" stroke-width="3"/>'+lab(gx-6,gy-gh-18,"t, °C",tc,null,20)+lab(gx+gw+10,gy+34,"Q (τ)",tc,"end",22);
  for(var k=0;k<=4;k++){var tv=tmin+(tmax-tmin)*k/4,yy=gy-gh*k/4;t+=lab(gx-10,yy+6,Math.round(tv),mut,"end",18)}
  if(st.hist.length>1)t+='<polyline points="'+st.hist.map(function(p){return (gx+p[0]/Qmax*gw).toFixed(1)+","+(gy-(p[1]-tmin)/(tmax-tmin)*gh).toFixed(1)}).join(" ")+'" fill="none" stroke="'+CR+'" stroke-width="5"/>';
  if(!s.amorph){[s.tm,s.tb].forEach(function(tt,k){if(!tt&&k)return;var yy=gy-(tt-tmin)/(tmax-tmin)*gh;t+='<path d="M'+gx+' '+yy.toFixed(1)+'H'+(gx+gw)+'" stroke="'+(k?CB:CG)+'" stroke-width="2" stroke-dasharray="6 8"/>'+lab(gx+gw,yy-8,(k?L("qaynash ","кипение "):L("erish ","плавление "))+tt+" °C",k?CB:CG,"end",20)})}
  setRd(host,"pA",f2(x.t,1)+" °C");setRd(host,"pB",x.s);setRd(host,"pC",f2(st.Q/1000,1)+" kJ");
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 4. Bug‘lanish va namlik ---------- */
function psat(t){return .6112*Math.exp(17.62*t/(243.12+t))}/* kPa */
function rhoSat(t){return psat(t)*1000*.018/(8.31*(t+273))*1000}/* g/m³ */
S.humid=function(host,cfg){
 var st={mode:cfg.mode||0,t:cfg.t||20,rh:cfg.rh||60,lid:true,V:1,tt:0,mol:[]};
 for(var i=0;i<40;i++)st.mol.push({x:Math.random(),y:Math.random(),vx:Math.random()-.5,vy:Math.random()-.5,up:Math.random()<.5});
 var sv=shell(host,chips("hm",[L("To‘yingan bug‘","Насыщенный пар"),L("Psixrometr","Психрометр"),L("Shudring nuqtasi","Точка росы")],st.mode)+slider("ht",L("Havo temperaturasi","Температура воздуха")+" t",0,40,1,st.t,"°C")+'<div id="hX"></div><div class="rd" id="hRd"></div><p class="note" id="hN"></p>',"hsv15");
 function ui(){var h="",r="",n="";
  if(st.mode===0){h='<div class="chips"><button id="hL">'+(st.lid?L("Qopqoqni ochish","Открыть крышку"):L("Qopqoqni yopish","Закрыть крышку"))+'</button></div>';r=rd(L("Bug‘lanayotgan / kondensatsiyalanayotgan","Испаряется / конденсируется"),"hA")+rd(L("To‘yingan bug‘ zichligi","Плотность насыщенного пара")+" ρ₀","hB",1);
   n=L("Berk idishda bug‘lanish va kondensatsiya tenglashadi: suyuqlikdan qancha molekula chiqsa, shuncha qaytadi — <b>dinamik muvozanat</b>. Bunday bug‘ <b>to‘yingan bug‘</b> deyiladi. Uning zichligi faqat temperaturaga bog‘liq. Qopqoq ochilsa, bug‘ ketadi va bug‘lanish ustun keladi.","В закрытом сосуде испарение и конденсация уравниваются: сколько молекул вылетает из жидкости, столько возвращается — <b>динамическое равновесие</b>. Такой пар называется <b>насыщенным</b>. Его плотность зависит только от температуры. Если открыть крышку, пар уходит и испарение преобладает.")}
  else if(st.mode===1){h=slider("hr",L("Nisbiy namlik (haqiqiy)","Относительная влажность (истинная)")+" φ",10,100,1,st.rh,"%");r=rd(L("Quruq termometr","Сухой термометр"),"hA")+rd(L("Nam termometr","Влажный термометр"),"hB")+rd(L("Farq","Разность")+" Δt","hC")+rd(L("Nisbiy namlik","Относительная влажность")+" φ","hD",1);
   n=L("Psixrometr ikki termometrdan iborat. Nam termometr rezervuari ho‘l mato bilan o‘ralgan: suv bug‘langanda uni sovitadi. Havo qancha quruq bo‘lsa, bug‘lanish shuncha tez va ko‘rsatkichlar farqi Δt shuncha katta. Namlik psixrometrik jadvaldan topiladi.","Психрометр состоит из двух термометров. Резервуар влажного обёрнут мокрой тканью: испаряясь, вода охлаждает его. Чем суше воздух, тем быстрее испарение и тем больше разность показаний Δt. Влажность находят по психрометрической таблице.")}
  else{h=slider("hr",L("Nisbiy namlik","Относительная влажность")+" φ",10,100,1,st.rh,"%")+slider("hc",L("Stakan temperaturasi","Температура стакана"),-5,40,.5,st.tc==null?st.t:st.tc,"°C");r=rd(L("Absolyut namlik","Абсолютная влажность")+" ρ","hA")+rd(L("Shudring nuqtasi","Точка росы"),"hB",1)+rd(L("Stakan terlaydimi?","Запотевает стакан?"),"hC");
   n=L("<b>Shudring nuqtasi</b> — havodagi suv bug‘i to‘yingan bo‘lib qoladigan temperatura. Sovuq stakan sirti shudring nuqtasidan pastga sovisa, unda suv tomchilari hosil bo‘ladi. Kechasi o‘t sovib, shudring tushishi shu bilan tushuntiriladi.","<b>Точка росы</b> — температура, при которой водяной пар в воздухе становится насыщенным. Если поверхность холодного стакана охладится ниже точки росы, на ней выступают капли. Так объясняется выпадение росы ночью.")}
  $("#hX",host).innerHTML=h;$("#hRd",host).innerHTML=r;$("#hN",host).innerHTML=n;
  var l=$("#hL",host);if(l)l.onclick=function(){st.lid=!st.lid;ui()};bindS(host,"hr","%",function(v){st.rh=v});bindS(host,"hc","°C",function(v){st.tc=v})}
 bindC(host,"hm",function(i){st.mode=i;ui()});bindS(host,"ht","°C",function(v){st.t=v});ui();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();st.tt+=dt;var rs=rhoSat(st.t);
  if(st.mode===0){
   t+='<rect x="250" y="120" width="500" height="480" fill="none" stroke="'+tc+'" stroke-width="6"/>'+(st.lid?'<rect x="240" y="100" width="520" height="22" rx="6" fill="#94a3b8"/>':'')+'<rect x="256" y="420" width="488" height="174" fill="'+CB+'" fill-opacity=".45"/>';
   var up=0,dn=0,sp=.25*Math.sqrt((st.t+273)/293);
   st.mol.forEach(function(m){m.x+=m.vx*dt*sp*2;m.y+=m.vy*dt*sp*2;if(m.x<0||m.x>1){m.vx*=-1;m.x=Math.max(0,Math.min(1,m.x))}
    if(m.y<0){if(st.lid){m.vy=Math.abs(m.vy);m.y=0}else{m.y=1;m.vy=-Math.abs(m.vy)}}if(m.y>1){if(Math.random()<.5){m.vy=-Math.abs(m.vy);m.y=1;up++}else{m.vy=-Math.abs(m.vy);m.y=1;dn++}}
    t+='<circle cx="'+(260+m.x*480).toFixed(1)+'" cy="'+(130+m.y*285).toFixed(1)+'" r="7" fill="#e2e8f0" fill-opacity=".85"/>'});
   setRd(host,"hA",st.lid?L("teng — muvozanat","поровну — равновесие"):L("bug‘lanish ustun","испарение преобладает"));setRd(host,"hB",f2(rs,1)+" g/m³");
  }else if(st.mode===1){
   var tw=st.t-(1-st.rh/100)*(st.t+5)*.35;if(st.rh>=100)tw=st.t;
   [[380,st.t,L("quruq","сухой")],[620,tw,L("nam","влажный")]].forEach(function(a){var h=(a[1]+5)/50*380;t+='<rect x="'+(a[0]-16)+'" y="150" width="32" height="420" rx="16" fill="'+css("--panel2")+'" stroke="'+tc+'" stroke-width="3"/><rect x="'+(a[0]-7)+'" y="'+(560-h).toFixed(1)+'" width="14" height="'+h.toFixed(1)+'" fill="'+CR+'"/><circle cx="'+a[0]+'" cy="585" r="26" fill="'+CR+'"/>'+lab(a[0],130,f2(a[1],1)+" °C",tc,"middle",26)+lab(a[0],640,a[2],mut,"middle",22)});
   t+='<path d="M600 570q20 40 40 0" stroke="'+CB+'" stroke-width="10" fill="none"/><path d="M620 610V680" stroke="'+CB+'" stroke-width="6"/><rect x="580" y="660" width="80" height="30" fill="'+CB+'" fill-opacity=".5"/>';
   setRd(host,"hA",f2(st.t,1)+" °C");setRd(host,"hB",f2(tw,1)+" °C");setRd(host,"hC",f2(st.t-tw,1)+" °C");setRd(host,"hD",st.rh+" %");
  }else{
   var rho=rs*st.rh/100,td=st.t;for(var k=0;k<400;k++){if(rhoSat(td)<=rho)break;td-=.1}var tcup=st.tc==null?st.t:st.tc,fog=tcup<=td;
   t+='<path d="M380 220L410 580H590L620 220Z" fill="'+CB+'" fill-opacity=".25" stroke="'+tc+'" stroke-width="5"/><rect x="400" y="300" width="200" height="270" fill="'+CB+'" fill-opacity=".35"/>';
   for(var k=0;k<5;k++)t+='<rect x="'+(420+k*30)+'" y="'+(310+(k%2)*40)+'" width="28" height="28" rx="4" fill="#e0f2fe" opacity=".8"/>';
   if(fog)for(var k=0;k<36;k++){var x=392+(k*53)%230,y=240+(k*97)%330;t+='<circle cx="'+x+'" cy="'+y+'" r="'+(3+(k%3))+'" fill="#e2e8f0"/>'}
   t+=lab(500,640,L("stakan: ","стакан: ")+f2(tcup,1)+" °C",tc,"middle",24)+lab(500,190,fog?L("terladi — shudring!","запотел — роса!"):L("quruq","сухой"),fog?CB:mut,"middle",28);
   setRd(host,"hA",f2(rho,1)+" g/m³");setRd(host,"hB",f2(td,1)+" °C");setRd(host,"hC",fog?L("ha","да"):L("yo‘q","нет"));
  }
  sv.innerHTML=t}
 return loop(draw)};
})();
