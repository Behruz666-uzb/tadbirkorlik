/* =========================================================
   Fizika simulyatorlari (14-qism) — 9-sinf, III bob: issiqlik dvigatellari
     engine — 0: to‘rt taktli ichki yonuv dvigateli (benzin/dizel) va p–V sikl
              1: issiqlik dvigateli sxemasi (isitkich–ishchi jism–sovitkich), FIK, Karno chegarasi
              2: reaktiv dvigatel (impuls saqlanishi)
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
var CB="#38bdf8",CR="#fb7185",CE="#fbbf24",CG="#4ade80",CP="#a78bfa";

S.engine=function(host,cfg){
 var st={mode:cfg.mode||0,fuel:cfg.fuel||0,rpm:cfg.rpm||30,ph:0,T1:cfg.T1||800,T2:cfg.T2||300,Q1:cfg.Q1||1000,eta:cfg.eta||30,pause:false,jet:0,jv:0};
 var sv=shell(host,chips("en",[L("To‘rt taktli dvigatel","Четырёхтактный двигатель"),L("Issiqlik dvigateli sxemasi","Схема теплового двигателя"),L("Reaktiv dvigatel","Реактивный двигатель")],st.mode)+'<div id="eX"></div><div class="rd" id="eRd"></div><p class="note" id="eN"></p>',"esv14");
 var STR=[L("1. So‘rish","1. Впуск"),L("2. Siqish","2. Сжатие"),L("3. Ish yo‘li","3. Рабочий ход"),L("4. Chiqarish","4. Выпуск")];
 function ui(){var h="",r="",n="";
  if(st.mode===0){h=chips("ef",[L("Benzinli (uchqun)","Бензиновый (искра)"),L("Dizel (siqish)","Дизель (сжатие)")],st.fuel)+slider("eR",L("Tezlik","Скорость"),5,80,5,st.rpm,L("ayl/min ×10","об/мин ×10"))+'<div class="chips"><button id="eP">⏯ '+L("Pauza","Пауза")+'</button><button id="eS">⏭ '+L("Keyingi takt","Следующий такт")+'</button></div>';
   r=rd(L("Takt","Такт"),"eA",1)+rd(L("Klapanlar","Клапаны"),"eB")+rd(L("Gaz temperaturasi","Температура газа"),"eC");
   n=L("Bir siklda porshen 4 marta yuradi (tirsakli val 2 marta aylanadi). Faqat <b>3-takt — ish yo‘li</b>da gaz kengayib, ish bajaradi; qolgan taktlar val va maxovik inersiyasi hisobiga bajariladi. Benzinli dvigatelda aralashma <b>sham uchquni</b> bilan, dizelda esa siqilib qizigan havoga purkalgan yoqilg‘i <b>o‘z-o‘zidan</b> alangalanadi.","За цикл поршень проходит 4 хода (коленвал делает 2 оборота). Только в <b>3-м такте — рабочем ходе</b> газ расширяется и совершает работу; остальные такты идут за счёт инерции вала и маховика. В бензиновом двигателе смесь поджигает <b>искра свечи</b>, в дизеле топливо, впрыснутое в сильно сжатый горячий воздух, воспламеняется <b>само</b>.")}
  else if(st.mode===1){h=slider("eT1",L("Isitkich temperaturasi","Температура нагревателя")+" T₁",400,1200,20,st.T1,"K")+slider("eT2",L("Sovitkich temperaturasi","Температура холодильника")+" T₂",250,500,10,st.T2,"K")+slider("eQ",L("Isitkichdan olingan issiqlik","Теплота от нагревателя")+" Q₁",200,2000,50,st.Q1,"J")+slider("eE",L("Real dvigatel FIK","КПД реального двигателя")+" η",5,70,1,st.eta,"%");
   r=rd(L("Foydali ish","Полезная работа")+" A = Q₁ − Q₂","eA",1)+rd(L("Sovitkichga","Холодильнику")+" Q₂","eB")+rd(L("Ideal FIK","Идеальный КПД")+" η_max = (T₁−T₂)/T₁","eC",1);
   n=L("Har qanday issiqlik dvigateli <b>isitkich</b>, <b>ishchi jism</b> (gaz) va <b>sovitkich</b>dan iborat. Isitkichdan olingan issiqlikning faqat bir qismi ishga aylanadi, qolgani sovitkichga beriladi. Real dvigatel FIKi Karno chegarasidan katta bo‘la olmaydi.","Любой тепловой двигатель состоит из <b>нагревателя</b>, <b>рабочего тела</b> (газа) и <b>холодильника</b>. Лишь часть теплоты нагревателя превращается в работу, остальное отдаётся холодильнику. КПД реального двигателя не может превышать предела Карно.")}
  else{h='<div class="chips"><button id="eJ">🚀 '+L("Yoqish / o‘chirish","Включить / выключить")+'</button><button id="eJr">↺</button></div>';
   r=rd(L("Raketa tezligi","Скорость ракеты"),"eA",1)+rd(L("Gaz oqimi","Поток газа"),"eB");
   n=L("Reaktiv dvigatelda yonish mahsulotlari soplodan katta tezlikda otilib chiqadi, raketa esa <b>qarama-qarshi tomonga</b> harakatlanadi (impulsning saqlanish qonuni). Raketa dvigatelida yoqilg‘i ham, oksidlovchi ham bortda — u havosiz kosmosda ham ishlaydi.","В реактивном двигателе продукты сгорания с большой скоростью вылетают из сопла, а ракета движется в <b>противоположную сторону</b> (закон сохранения импульса). У ракетного двигателя и топливо, и окислитель на борту — он работает и в безвоздушном космосе.")}
  $("#eX",host).innerHTML=h;$("#eRd",host).innerHTML=r;$("#eN",host).innerHTML=n;
  bindC(host,"ef",function(i){st.fuel=i});bindS(host,"eR","",function(v){st.rpm=v});
  var p=$("#eP",host);if(p)p.onclick=function(){st.pause=!st.pause};var s=$("#eS",host);if(s)s.onclick=function(){st.pause=true;st.ph=(Math.floor(st.ph/Math.PI+1e-6)+1)*Math.PI%(4*Math.PI)+.001};
  bindS(host,"eT1","K",function(v){st.T1=v});bindS(host,"eT2","K",function(v){st.T2=v});bindS(host,"eQ","J",function(v){st.Q1=v});bindS(host,"eE","%",function(v){st.eta=v});
  var j=$("#eJ",host);if(j)j.onclick=function(){st.jet=st.jet?0:1};var jr=$("#eJr",host);if(jr)jr.onclick=function(){st.jet=0;st.jv=0;st.jy=0}}
 bindC(host,"en",function(i){st.mode=i;ui()});ui();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();
  if(st.mode===0){
   if(!st.pause)st.ph=(st.ph+dt*st.rpm/10*1.2)%(4*Math.PI);
   var k=Math.floor(st.ph/Math.PI),loc=st.ph%Math.PI,ang=st.ph,cx=300,cy=520,r=70,
    pinX=cx+r*Math.sin(ang),pinY=cy-r*Math.cos(ang),rod=200,pY=pinY-Math.sqrt(rod*rod-Math.pow(pinX-cx,2));
   /* silindr */t+='<path d="M200 120V460M400 120V460" stroke="'+tc+'" stroke-width="8"/><path d="M200 120H260M340 120H400" stroke="'+tc+'" stroke-width="8"/>';
   var Vfrac=Math.max(0,Math.min(1,(pY-250)/140));/* 0 — yuqori o‘lik nuqta */
   var gasC=k===2?"#f97316":k===1?"#facc15":k===0?"#86efac":"#94a3b8",op=k===2?Math.max(.25,1-loc/Math.PI*.7):.35;
   t+='<rect x="204" y="124" width="192" height="'+Math.max(0,pY-124).toFixed(1)+'" fill="'+gasC+'" fill-opacity="'+op.toFixed(2)+'"/>';
   /* klapanlar */var vin=k===0?24:0,vex=k===3?24:0;
   t+='<path d="M230 '+(80+vin)+'V'+(118+vin)+'M212 '+(118+vin)+'H248" stroke="'+CG+'" stroke-width="8"/><path d="M370 '+(80+vex)+'V'+(118+vex)+'M352 '+(118+vex)+'H388" stroke="'+CR+'" stroke-width="8"/>';
   t+='<path d="M230 80V40H150" stroke="'+CG+'" stroke-width="14" fill="none" opacity=".5"/><path d="M370 80V40H450" stroke="'+CR+'" stroke-width="14" fill="none" opacity=".5"/>'+lab(140,30,L("aralashma","смесь"),CG,"end",20)+lab(460,30,L("chiqindi gaz","выхлоп"),CR,null,20);
   if(st.fuel===0){t+='<path d="M300 96V124" stroke="'+tc+'" stroke-width="10"/>'+lab(300,90,L("sham","свеча"),mut,"middle",18);if(k===2&&loc<.35)t+='<path d="M300 126l-16 22l20-4l-12 24" stroke="'+CE+'" stroke-width="5" fill="none"/>'}
   else{t+='<path d="M300 96V124" stroke="'+CP+'" stroke-width="10"/>'+lab(300,90,L("forsunka","форсунка"),mut,"middle",18);if(k===2&&loc<.35)for(var q=0;q<6;q++)t+='<circle cx="'+(290+q*4)+'" cy="'+(132+q*5)+'" r="3" fill="'+CE+'"/>'}
   t+='<rect x="206" y="'+(pY-6).toFixed(1)+'" width="188" height="50" rx="6" fill="#94a3b8" stroke="'+tc+'" stroke-width="3"/>';
   t+='<path d="M300 '+(pY+20).toFixed(1)+'L'+pinX.toFixed(1)+' '+pinY.toFixed(1)+'" stroke="#cbd5e1" stroke-width="16" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r+24)+'" fill="none" stroke="'+mut+'" stroke-width="6"/><circle cx="'+pinX.toFixed(1)+'" cy="'+pinY.toFixed(1)+'" r="12" fill="'+CE+'"/><circle cx="'+cx+'" cy="'+cy+'" r="10" fill="'+tc+'"/>';
   t+=lab(300,660,STR[k],[CG,CE,"#f97316",CR][k],"middle",34);
   /* p–V sikl */var gx=560,gy=560,gw=380,gh=380,V=Vfrac,p;var vc=.12,Vn=vc+(1-vc)*V,gam=1.35;
   function pc(Vn){return Math.pow(1/Vn,gam)}var pmax=st.fuel?Math.pow(1/vc,gam)*2.2:Math.pow(1/vc,gam)*3.2;
   if(k===0)p=1;else if(k===1)p=pc(Vn);else if(k===2)p=pmax*Math.pow(vc/Vn,gam);else p=1+.3*(1-loc/Math.PI);
   t+='<path d="M'+gx+' '+(gy-gh-10)+'V'+gy+'H'+(gx+gw+10)+'" fill="none" stroke="'+tc+'" stroke-width="3"/>'+lab(gx-6,gy-gh-18,"p",tc,null,22)+lab(gx+gw+10,gy+30,"V",tc,"end",22);
   var sc=gh/(pmax*1.05);function P(v,pp){return (gx+v*gw).toFixed(1)+","+(gy-pp*sc).toFixed(1)}
   var c1=[],c2=[];for(var i=0;i<=30;i++){var vv=vc+(1-vc)*i/30;c1.push(P(vv,pc(vv)));c2.push(P(vv,pmax*Math.pow(vc/vv,gam)))}
   t+='<polyline points="'+c2.join(" ")+'" fill="none" stroke="#f97316" stroke-width="3" opacity=".6"/><polyline points="'+c1.join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="3" opacity=".6"/><path d="M'+P(vc,pc(vc))+'L'+P(vc,pmax)+'M'+P(1,pc(1))+'L'+P(1,pmax*Math.pow(vc,gam))+'" stroke="'+mut+'" stroke-width="3" stroke-dasharray="6 6"/>';
   t+='<circle cx="'+(gx+Vn*gw).toFixed(1)+'" cy="'+(gy-p*sc).toFixed(1)+'" r="11" fill="'+CR+'" stroke="'+tc+'" stroke-width="2"/>'+lab(gx+gw/2,90,L("sikl diagrammasi","диаграмма цикла"),CP,"middle",24);
   setRd(host,"eA",STR[k]);setRd(host,"eB",k===0?L("so‘rish ochiq","впускной открыт"):k===3?L("chiqarish ochiq","выпускной открыт"):L("ikkalasi yopiq","оба закрыты"));
   setRd(host,"eC",k===2?(st.fuel?"≈ 1900 °C":"1600–1800 °C"):k===1?(st.fuel?"≈ 600 °C":"≈ 350 °C"):"≈ 100 °C");
  }else if(st.mode===1){
   var emax=Math.max(0,(st.T1-st.T2)/st.T1),e=Math.min(st.eta/100,emax),A=st.Q1*e,Q2=st.Q1-A,pulse=(performance.now()/600)%1;
   t+='<rect x="320" y="40" width="360" height="110" rx="16" fill="#b91c1c" fill-opacity=".85"/>'+lab(500,92,L("Isitkich","Нагреватель"),"#fff","middle",30)+lab(500,130,"T₁ = "+st.T1+" K","#fff","middle",24);
   t+='<rect x="320" y="550" width="360" height="110" rx="16" fill="#1d4ed8" fill-opacity=".85"/>'+lab(500,602,L("Sovitkich","Холодильник"),"#fff","middle",30)+lab(500,640,"T₂ = "+st.T2+" K","#fff","middle",24);
   t+='<circle cx="500" cy="350" r="90" fill="'+css("--panel2")+'" stroke="'+tc+'" stroke-width="5"/>'+lab(500,345,L("ishchi","рабочее"),tc,"middle",24)+lab(500,375,L("jism (gaz)","тело (газ)"),tc,"middle",24);
   var w1=Math.max(6,st.Q1/2000*60),w2=Math.max(4,Q2/2000*60),w3=Math.max(4,A/2000*60);
   t+='<path d="M500 150V260" stroke="'+CR+'" stroke-width="'+w1+'"/><path d="M500 440V550" stroke="'+CB+'" stroke-width="'+w2+'"/><path d="M590 350H860" stroke="'+CG+'" stroke-width="'+w3+'"/><path d="M880 350l-30-'+(w3/2+14)+'v'+(w3+28)+'z" fill="'+CG+'"/>';
   t+='<circle cx="500" cy="'+(150+pulse*110).toFixed(0)+'" r="8" fill="#fff"/><circle cx="500" cy="'+(440+pulse*110).toFixed(0)+'" r="8" fill="#fff"/><circle cx="'+(590+pulse*270).toFixed(0)+'" cy="350" r="8" fill="#fff"/>';
   t+=lab(530,215,"Q₁ = "+st.Q1+" J",CR,null,26)+lab(530,505,"Q₂ = "+Math.round(Q2)+" J",CB,null,26)+lab(730,320,"A = "+Math.round(A)+" J",CG,"middle",26);
   t+=lab(120,300,"η = "+Math.round(e*100)+" %",CE,"middle",40)+lab(120,350,"η_max = "+Math.round(emax*100)+" %",CP,"middle",26);
   if(st.eta/100>emax)t+=lab(120,410,L("Karno chegarasi!","Предел Карно!"),CR,"middle",24);
   setRd(host,"eA",Math.round(A)+" J");setRd(host,"eB",Math.round(Q2)+" J");setRd(host,"eC",Math.round(emax*100)+" %");
  }else{
   if(st.jy==null)st.jy=0;if(st.jet){st.jv+=dt*60}st.jy=(st.jy+st.jv*dt)%700;
   for(var i=0;i<40;i++){var y=(i*53+st.jy*.6)%700;t+='<circle cx="'+((i*137)%1000)+'" cy="'+y.toFixed(0)+'" r="2" fill="#fff" opacity=".6"/>'}
   t+='<g transform="translate(500,300)"><path d="M0 -170Q60 -110 60 0V120H-60V0Q-60 -110 0 -170Z" fill="#e2e8f0" stroke="'+tc+'" stroke-width="4"/><circle cy="-60" r="22" fill="'+CB+'"/><path d="M-60 60L-110 150H-60ZM60 60L110 150H60Z" fill="'+CR+'"/><path d="M-36 120L-50 160H50L36 120Z" fill="#64748b"/>';
   if(st.jet){for(var q=0;q<8;q++){var hh=120+Math.random()*80;t+='<path d="M'+(-40+q*10)+' 160Q'+(-46+q*12)+' '+(160+hh/2)+' '+(-30+q*8)+' '+(160+hh)+'" stroke="'+(q%2?"#f97316":CE)+'" stroke-width="10" fill="none" opacity=".85"/>'}}
   t+='</g>';
   if(st.jet)t+='<path d="M800 260V120" stroke="'+CG+'" stroke-width="10"/><path d="M800 100l-18 30h36z" fill="'+CG+'"/>'+lab(820,190,"υ_r",CG,null,28)+'<path d="M800 470V620" stroke="'+CE+'" stroke-width="10"/><path d="M800 640l-18-30h36z" fill="'+CE+'"/>'+lab(820,560,"υ_gaz",CE,null,28);
   setRd(host,"eA",Math.round(st.jv*10)+" m/s");setRd(host,"eB",st.jet?L("bor","есть"):L("yo‘q","нет"));
  }
  sv.innerHTML=t}
 return loop(draw)};
})();
