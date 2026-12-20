/* =========================================================
   Fizika simulyatorlari (9-qism) — 8-sinf, III bob: elektr tokining ishi va quvvati
     power  — maishiy asboblar quvvati, elektr hisoblagich va to‘lov; lampaning quvvatini o‘lchash
     joule  — Joul–Lens qonuni: kalorimetr; ketma-ket/parallel simlarning qizishi
     home   — xonadon elektr tarmog‘i (avtomat, sim kesimi, qisqa tutashuv) va elektr xavfsizligi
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
function tchips(name,list,on){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(on[i]?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function bindT(host,name,arr,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){var i=+b.getAttribute("data-"+name);arr[i]=!arr[i];b.classList.toggle("on",!!arr[i]);if(fn)fn(i)}})}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
function f2(x,d){if(!isFinite(x))return "∞";return num(+x.toFixed(d==null?2:d))}
function bg(){return '<rect width="1000" height="700" fill="'+css("--bg2")+'"/>'}
function glowDef(id){return '<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="#fde68a" stop-opacity="1"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs>'}
function wire(d,col,w){return '<path d="'+d+'" fill="none" stroke="'+(col||css("--text"))+'" stroke-width="'+(w||6)+'" stroke-linejoin="round" stroke-linecap="round"/>'}
function flow(d,off,on,col){return on?'<path d="'+d+'" fill="none" stroke="'+(col||"#fbbf24")+'" stroke-width="6" stroke-dasharray="2 26" stroke-linecap="round" stroke-dashoffset="'+(-off).toFixed(1)+'"/>':''}
function lamp(x,y,br,gid,r){r=r||30;var tc=css("--text");br=Math.max(0,Math.min(1,br));return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.4+br*r*2)+'" fill="url(#'+gid+')" opacity="'+br+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(br>.04?"#fde68a":css("--panel"))+'" fill-opacity="'+(.3+br*.7)+'" stroke="'+tc+'" stroke-width="4"/><path d="M'+(x-r*.7)+' '+(y-r*.7)+'L'+(x+r*.7)+' '+(y+r*.7)+'M'+(x+r*.7)+' '+(y-r*.7)+'L'+(x-r*.7)+' '+(y+r*.7)+'" stroke="'+tc+'" stroke-width="3.5"/>'}
function meter(x,y,letter,col,frac,val){var tc=css("--text"),a=(-55+110*Math.max(0,Math.min(1.08,frac)))*Math.PI/180,R=40;
 return '<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="'+css("--panel")+'" stroke="'+col+'" stroke-width="5"/><line x1="'+x+'" y1="'+(y+8)+'" x2="'+(x+R*.8*Math.sin(a))+'" y2="'+(y+8-R*.8*Math.cos(a))+'" stroke="'+tc+'" stroke-width="3.5" stroke-linecap="round"/><circle cx="'+x+'" cy="'+(y+8)+'" r="4" fill="'+tc+'"/><text x="'+x+'" y="'+(y+32)+'" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="20" fill="'+col+'">'+letter+'</text>'+(val!=null?lab(x,y-R-12,val,col,"middle",22):'')}
var CE="#fbbf24",CW="#22d3ee",CV="#a78bfa",CG="#4ade80",CR="#ef4444";

/* ---------- maishiy asbob ikonkalari (cx, cy markazda, ~90 px) ---------- */
function icon(k,x,y,on){var tc=css("--text"),f=on?"#fde68a":css("--panel"),s='';
 if(k===0||k===1)s='<circle cx="'+x+'" cy="'+(y-8)+'" r="26" fill="'+(on?"#fde68a":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/><rect x="'+(x-12)+'" y="'+(y+18)+'" width="24" height="16" fill="'+tc+'"/>'+(k===0?'<path d="M'+(x-10)+' '+(y-8)+'h20" stroke="'+tc+'" stroke-width="3"/>':'<path d="M'+(x-8)+' '+(y-4)+'q4-14 8 0t8 0" stroke="'+tc+'" stroke-width="2.5" fill="none"/>');
 else if(k===2)s='<rect x="'+(x-38)+'" y="'+(y-28)+'" width="76" height="50" rx="6" fill="'+(on?"#38bdf8":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/><path d="M'+(x-14)+' '+(y+34)+'h28M'+x+' '+(y+22)+'v12" stroke="'+tc+'" stroke-width="3"/>';
 else if(k===3)s='<rect x="'+(x-24)+'" y="'+(y-40)+'" width="48" height="80" rx="6" fill="'+(on?"#e0f2fe":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/><path d="M'+(x-24)+' '+(y-10)+'h48M'+(x+14)+' '+(y-30)+'v12M'+(x+14)+' '+y+'v14" stroke="'+tc+'" stroke-width="3"/>';
 else if(k===4)s='<rect x="'+(x-34)+'" y="'+(y-32)+'" width="68" height="44" rx="4" fill="'+(on?"#a78bfa":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/><path d="M'+(x-40)+' '+(y+26)+'h80l-8-10h-64z" fill="'+tc+'"/>';
 else if(k===5)s='<rect x="'+(x-32)+'" y="'+(y-38)+'" width="64" height="76" rx="6" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/><circle cx="'+x+'" cy="'+(y+6)+'" r="20" fill="'+(on?"#7dd3fc":"none")+'" stroke="'+tc+'" stroke-width="3"/>';
 else if(k===6)s='<path d="M'+(x-42)+' '+(y+16)+'Q'+(x-30)+' '+(y-22)+' '+(x+30)+' '+(y-22)+'L'+(x+42)+' '+(y+16)+'Z" fill="'+(on?"#fb923c":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/><path d="M'+(x-10)+' '+(y-22)+'q10-20 30 0" stroke="'+tc+'" stroke-width="4" fill="none"/>';
 else if(k===7)s='<path d="M'+(x-26)+' '+(y+34)+'L'+(x-20)+' '+(y-26)+'H'+(x+20)+'L'+(x+26)+' '+(y+34)+'Z" fill="'+(on?"#f87171":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/><path d="M'+(x+20)+' '+(y-14)+'q22 4 14 30" stroke="'+tc+'" stroke-width="4" fill="none"/>'+(on?'<path d="M'+(x-8)+' '+(y-34)+'q-6-10 0-18M'+(x+6)+' '+(y-34)+'q-6-10 0-18" stroke="#e2e8f0" stroke-width="2.5" fill="none"/>':'');
 else s='<rect x="'+(x-40)+'" y="'+(y-30)+'" width="80" height="60" rx="8" fill="'+(on?"#fb7185":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/>'+[0,1,2,3].map(function(i){return '<path d="M'+(x-28+i*18)+' '+(y-20)+'v40" stroke="'+tc+'" stroke-width="3"/>'}).join("");
 return s}

/* =========================================================
   1) QUVVAT VA ELEKTR ENERGIYA
   ========================================================= */
S.power=function(host,cfg){
 var AP=[[L("LED lampa","LED-лампа"),10,0],[L("Cho‘g‘lanma lampa","Лампа накаливания"),60,1],[L("Televizor","Телевизор"),150,2],[L("Sovitgich","Холодильник"),150,3],[L("Kompyuter","Компьютер"),200,4],[L("Kir yuvish mashinasi","Стиральная машина"),500,5],[L("Dazmol","Утюг"),1000,6],[L("Elektr choynak","Электрочайник"),2000,7]];
 var st={mode:cfg.mode||0,on:[true,false,true,true,false,false,false,false],h:cfg.h||5,price:cfg.price||1000,kwh:0,ang:0,U:cfg.U||3.5,pts:[]};
 var sv=shell(host,chips("pm",[L("Maishiy asboblar","Бытовые приборы"),L("Lampa quvvati","Мощность лампы")],st.mode)+'<div id="pX"></div><div class="rd" id="pRd"></div><div id="pT"></div><p class="note" id="pN"></p>',"psv9");
 function Rl(u){return 4+8.5*Math.sqrt(Math.max(0,u)/3.5)}
 function ui(){var h;
  if(st.mode===0){h=tchips("pa",AP.map(function(a){return a[0]+" · "+a[1]+" W"}),st.on)+slider("pH",L("Kuniga ishlash vaqti","Работа в сутки"),1,24,1,st.h,L("soat","ч"))+slider("pP",L("1 kW·h narxi (taxminiy)","Цена 1 кВт·ч (примерно)"),200,2000,50,st.price,L("so‘m","сум"));
   $("#pRd",host).innerHTML=rd(L("Umumiy quvvat","Общая мощность")+" P","pPw",1)+rd(L("Tarmoqdagi tok","Ток в сети")+" I = P/U","pI")+rd(L("Bir oyda (30 kun)","За месяц (30 дней)"),"pE")+rd(L("To‘lov","Оплата"),"pC");
   $("#pN",host).innerHTML=L("Asboblarni yoqing: quvvatlar qo‘shiladi, hisoblagich tezroq aylanadi. A = P·t — energiya kW·h da hisoblanadi: 1 kW·h = 3,6 MJ. Narx — namuna uchun, uydagi tarif bilan solishtiring.","Включайте приборы: мощности складываются, счётчик крутится быстрее. A = P·t — энергию считают в кВт·ч: 1 кВт·ч = 3,6 МДж. Цена — для примера, сравните с домашним тарифом.");$("#pT",host).innerHTML=""}
  else{h=slider("pU",L("Lampadagi kuchlanish","Напряжение на лампе")+" U",0,6,.25,st.U,"V")+'<div class="chips"><button id="pAdd">＋ '+L("Natijani yozish","Записать результат")+'</button><button id="pClr">↺ '+L("Tozalash","Очистить")+'</button></div>';
   $("#pRd",host).innerHTML=rd(L("Tok kuchi","Сила тока")+" I","pI",0)+rd(L("Quvvat","Мощность")+" P = IU","pPw",1)+rd(L("Qarshilik","Сопротивление")+" R = U/I","pE");
   $("#pN",host).innerHTML=L("Lampa 3,5 V ga mo‘ljallangan. Kuchlanishni oshirgan sari I va P ortadi, spiral qiziydi va uning qarshiligi ham ortadi (R o‘zgarmas emas!).","Лампа рассчитана на 3,5 В. С ростом напряжения растут I и P, спираль нагревается, и её сопротивление тоже растёт (R не постоянно!).");table()}
  $("#pX",host).innerHTML=h;
  bindT(host,"pa",st.on);bindS(host,"pH",L("soat","ч"),function(v){st.h=v});bindS(host,"pP",L("so‘m","сум"),function(v){st.price=v});bindS(host,"pU","V",function(v){st.U=v});
  var a=$("#pAdd",host);if(a){a.onclick=function(){if(st.pts.length>=7)st.pts.shift();st.pts.push(st.U);table()};$("#pClr",host).onclick=function(){st.pts=[];table()}}}
 function table(){var t=$("#pT",host);if(!t)return;if(!st.pts.length){t.innerHTML="";return}t.innerHTML='<table style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.4rem"><tr><th>U, V</th><th>I, A</th><th>P, W</th></tr>'+st.pts.map(function(u){var i=u/Rl(u);return '<tr><td>'+num(u)+'</td><td>'+f2(i,3)+'</td><td>'+f2(i*u,3)+'</td></tr>'}).join("")+'</table>';$$("td,th",t).forEach(function(c){c.style.cssText="border:1px solid var(--line,#334155);padding:.2rem .35rem;text-align:center"})}
 bindC(host,"pm",function(i){st.mode=i;ui()});ui();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("pgl9");
  if(st.mode===0){var P=0;AP.forEach(function(a,i){if(st.on[i])P+=a[1]});var I=P/220,E=P*st.h*30/1000,C=E*st.price;st.ang+=dt*P/60;st.kwh+=dt*P/3600*20;
   /* uy */t+='<path d="M60 250L330 90L600 250V640H60Z" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="4"/>';
   AP.forEach(function(a,i){var x=130+(i%4)*125,y=320+Math.floor(i/4)*170;t+=icon(a[2],x,y,st.on[i])+lab(x,y+70,a[1]+" W",st.on[i]?CE:mut,"middle",20)});
   /* hisoblagich */t+='<rect x="680" y="110" width="260" height="330" rx="18" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="4"/>'+lab(810,150,L("hisoblagich","счётчик"),mut,"middle",22);
   var dig=("00000"+Math.floor(st.kwh*10)).slice(-6);t+='<rect x="710" y="175" width="200" height="56" rx="6" fill="#0b1220" stroke="'+mut+'" stroke-width="2"/>';for(var d=0;d<6;d++)t+='<text x="'+(728+d*31)+'" y="216" text-anchor="middle" font-family="monospace" font-weight="700" font-size="34" fill="'+(d===5?CR:CG)+'">'+dig[d]+'</text>';
   t+=lab(810,262,"kW·h",mut,"middle",20)+'<circle cx="810" cy="350" r="60" fill="none" stroke="'+mut+'" stroke-width="3"/><g transform="rotate('+(st.ang%360)+' 810 350)"><path d="M810 350L810 296" stroke="'+CR+'" stroke-width="10" stroke-linecap="round"/></g><circle cx="810" cy="350" r="8" fill="'+tc+'"/>';
   t+=wire("M680 520H940",tc,5)+lab(810,500,"U = 220 V",tc,"middle",24)+lab(810,580,"P = "+num(P)+" W",CE,"middle",34)+lab(810,630,"I = "+f2(I)+" A",CW,"middle",28);
   setRd(host,"pPw",num(P)+" W");setRd(host,"pI",f2(I)+" A");setRd(host,"pE",f2(E,1)+" kW·h");setRd(host,"pC",num(Math.round(C))+" "+L("so‘m","сум"))}
  else{var u=st.U,R=Rl(u),i=u/R,Pw=i*u,br=Math.min(1,Pw/1);
   t+=wire("M150 334V160H420M500 160H820V540H150V366",tc,5)+'<rect x="120" y="334" width="60" height="32" fill="'+css("--bg2")+'"/><path d="M110 338H190M130 362H170" stroke="'+tc+'" stroke-width="7"/>'+lab(80,330,"+","#fb7185","middle",34)+lab(80,380,"−","#60a5fa","middle",34);
   t+=meter(460,160,"A",CW,i/.4,f2(i,3)+" A")+lamp(820,350,br,"pgl9",44)+wire("M820 290H930V320M820 410H930V380",CV,4)+meter(930,350,"V",CV,u/6,num(u)+" V");
   t+=lab(500,640,"P = I·U = "+f2(i,3)+" · "+num(u)+" = "+f2(Pw,3)+" W",CE,"middle",30)+lab(820,450,L("3,5 V; 0,28 A","3,5 В; 0,28 А"),mut,"middle",20);
   setRd(host,"pI",f2(i,3)+" A");setRd(host,"pPw",f2(Pw,3)+" W");setRd(host,"pE",f2(R,2)+" Ω")}
  sv.innerHTML=t}
 return loop(draw)};

/* =========================================================
   2) JOUL–LENS QONUNI
   ========================================================= */
S.joule=function(host,cfg){
 var MAT=[[L("Mis","Медь"),.017,"#ea580c"],[L("Alyuminiy","Алюминий"),.028,"#cbd5e1"],[L("Nixrom","Нихром"),1.1,"#a3a3a3"]];
 var st={mode:cfg.mode||0,I:cfg.I||3,R:cfg.R||10,m:.2,Q:0,run:false,t:0,par:0,Uw:6,heat:[0,0,0],off:0};
 var sv=shell(host,chips("jm",[L("Kalorimetr","Калориметр"),L("Uch xil sim","Три проволоки")],st.mode)+'<div id="jX"></div><div class="rd" id="jRd"></div><p class="note" id="jN"></p>',"jsv9");
 function ui(){var h;
  if(st.mode===0){h=slider("jI",L("Tok kuchi","Сила тока")+" I",.5,5,.1,st.I,"A")+slider("jR",L("Spiral qarshiligi","Сопротивление спирали")+" R",2,20,1,st.R,"Ω")+'<div class="chips"><button id="jGo">▶ '+L("Tokni ulash","Включить ток")+'</button><button id="jRs">↺ '+L("Qaytadan","Заново")+'</button></div>';
   $("#jRd",host).innerHTML=rd(L("Quvvat","Мощность")+" P = I²R","jP")+rd(L("Vaqt","Время")+" t","jT")+rd(L("Issiqlik","Теплота")+" Q = I²Rt","jQ",1)+rd(L("Suv temperaturasi (200 g)","Температура воды (200 г)"),"jW");
   $("#jN",host).innerHTML=L("Tokni 2 marta oshiring — issiqlik 4 marta tez ajraladi (Q ~ I²). Qarshilikni 2 marta oshiring — 2 marta tez (Q ~ R).","Увеличьте ток в 2 раза — теплота выделяется в 4 раза быстрее (Q ~ I²). Увеличьте сопротивление в 2 раза — в 2 раза быстрее (Q ~ R).")}
  else{h=chips("jp",[L("Ketma-ket","Последовательно"),L("Parallel","Параллельно")],st.par)+slider("jU",L("Manba kuchlanishi","Напряжение источника"),1,12,.5,st.Uw,"V");
   $("#jRd",host).innerHTML=rd(L("Eng ko‘p qiziydi","Сильнее всего греется"),"jP",1)+rd(L("Mis : alyuminiy : nixrom (Q)","Медь : алюминий : нихром (Q)"),"jQ");
   $("#jN",host).innerHTML=st.par?L("Parallel ulanganda kuchlanish bir xil: Q = U²t/R — qarshiligi <b>kichik</b> sim (mis) ko‘proq qiziydi!","При параллельном соединении напряжение одинаково: Q = U²t/R — сильнее греется проволока с <b>меньшим</b> сопротивлением (медь)!"):L("Ketma-ket ulanganda tok bir xil: Q = I²Rt — qarshiligi <b>katta</b> sim (nixrom) ko‘proq qiziydi. Simlar uzunligi va kesimi bir xil.","При последовательном соединении ток одинаков: Q = I²Rt — сильнее греется проволока с <b>большим</b> сопротивлением (нихром). Длина и сечение одинаковы.")}
  $("#jX",host).innerHTML=h;
  bindS(host,"jI","A",function(v){st.I=v});bindS(host,"jR","Ω",function(v){st.R=v});bindS(host,"jU","V",function(v){st.Uw=v});bindC(host,"jp",function(i){st.par=i;ui()});
  var g=$("#jGo",host);if(g){g.classList.toggle("on",st.run);g.onclick=function(){st.run=!st.run;g.classList.toggle("on",st.run)};$("#jRs",host).onclick=function(){st.Q=0;st.t=0;st.run=false;g.classList.remove("on")}}}
 bindC(host,"jm",function(i){st.mode=i;ui()});ui();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("jgl9");
  if(st.mode===0){var P=st.I*st.I*st.R,SP=20;if(st.run){st.t+=dt*SP;st.Q+=P*dt*SP;st.off+=dt*st.I*40}var T=Math.min(100,20+st.Q/(4200*st.m)),hot=st.run?Math.min(1,P/150):0;
   t+='<path d="M300 200V560Q300 600 340 600H620Q660 600 660 560V200" fill="none" stroke="'+tc+'" stroke-width="6"/><rect x="306" y="260" width="348" height="334" rx="10" fill="#38bdf8" opacity="'+(.18+(T-20)/80*.2)+'"/>';
   if(T>=99.5)for(var b=0;b<8;b++){var by=560-((st.t*40+b*60)%300);t+='<circle cx="'+(340+b*40)+'" cy="'+by+'" r="8" fill="none" stroke="#e0f2fe" stroke-width="2"/>'}
   var sp="M420 150V420";for(var k=0;k<7;k++)sp+="Q"+(440+k*0)+" "+(430+k*20)+" "+(470)+" "+(440+k*20)+"T"+(540)+" "+(440+k*20);t+='<circle cx="480" cy="480" r="'+(60+hot*80)+'" fill="#fb923c" opacity="'+(hot*.35)+'"/>';
   var coil="M420 160V430";for(var c=0;c<6;c++){coil+="C380 "+(440+c*22)+" 580 "+(440+c*22)+" 540 "+(452+c*22)}coil+="V160";t+=wire(coil,hot>.05?"rgb(255,"+Math.round(170-hot*90)+","+Math.round(60-hot*60)+")":"#94a3b8",5);
   t+=wire("M420 160V100H160V330M540 160V60H840V260M160 370V640H840V340",tc,5)+flow("M160 330V100H420V160",st.off,st.run)+flow("M540 160V60H840V260",st.off,st.run);
   t+='<rect x="130" y="330" width="60" height="40" fill="'+css("--bg2")+'"/><path d="M120 336H200M140 362H180" stroke="'+tc+'" stroke-width="7"/>'+meter(840,300,"A",CW,st.I/5,num(st.I)+" A");
   /* termometr */t+='<rect x="700" y="180" width="34" height="380" rx="17" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/><circle cx="717" cy="570" r="26" fill="'+CR+'"/><rect x="708" y="'+(560-(T-0)/100*360)+'" width="18" height="'+((T-0)/100*360)+'" fill="'+CR+'"/>'+lab(760,560-(T)/100*360+8,f2(T,1)+" °C",CR,null,26);
   t+=lab(480,40,"Q = I²Rt = "+f2(st.Q/1000,2)+" kJ",CE,"middle",30);
   setRd(host,"jP",f2(P,1)+" W");setRd(host,"jT",f2(st.t,0)+" s");setRd(host,"jQ",f2(st.Q/1000,2)+" kJ");setRd(host,"jW",f2(T,1)+" °C"+(T>=99.5?L(" (qaynayapti)"," (кипит)"):""))}
  else{var Rk=MAT.map(function(m){return m[1]*2/0.5}),Qk;if(!st.par){var Is=st.Uw/(Rk[0]+Rk[1]+Rk[2]+.5);Qk=Rk.map(function(r){return Is*Is*r})}else Qk=Rk.map(function(r){var I=st.Uw/(r+.5);return I*I*r});
   var mx=Math.max.apply(null,Qk);st.off+=dt*30;
   for(var i=0;i<3;i++){st.heat[i]+=(Qk[i]/Math.max(mx,1e-9)*Math.min(1,mx/20)-st.heat[i])*dt*2}
   var ys=[200,350,500];
   if(!st.par){t+=wire("M120 334V120H880V600H120V366",tc,5);ys.forEach(function(y,i){var x0=250+i*0;});
    MAT.forEach(function(m,i){var x0=260+i*220,h=st.heat[i];t+='<rect x="'+x0+'" y="106" width="180" height="28" fill="'+css("--bg2")+'"/><circle cx="'+(x0+90)+'" cy="120" r="'+(40+h*70)+'" fill="#fb923c" opacity="'+(h*.35)+'"/><rect x="'+x0+'" y="112" width="180" height="16" rx="8" fill="'+(h>.15?"rgb(255,"+Math.round(200-h*120)+","+Math.round(80-h*80)+")":m[2])+'"/>'+lab(x0+90,190,m[0],m[2],"middle",24)+lab(x0+90,228,"R = "+f2(Rk[i],3)+" Ω",mut,"middle",20)+lab(x0+90,264,"Q ~ "+f2(Qk[i],2),CE,"middle",22)})}
   else{t+=wire("M120 334V120H800M120 366V600H800",tc,5);MAT.forEach(function(m,i){var x=320+i*230,h=st.heat[i];t+=wire("M"+x+" 120V260M"+x+" 460V600",tc,5)+'<circle cx="'+x+'" cy="360" r="'+(40+h*70)+'" fill="#fb923c" opacity="'+(h*.35)+'"/><rect x="'+(x-8)+'" y="260" width="16" height="200" rx="8" fill="'+(h>.15?"rgb(255,"+Math.round(200-h*120)+","+Math.round(80-h*80)+")":m[2])+'"/>'+lab(x+20,300,m[0],m[2],null,24)+lab(x+20,336,"R = "+f2(Rk[i],3)+" Ω",mut,null,20)+lab(x+20,372,"Q ~ "+f2(Qk[i],1),CE,null,22)})}
   t+='<rect x="90" y="334" width="60" height="32" fill="'+css("--bg2")+'"/><path d="M80 338H160M100 362H140" stroke="'+tc+'" stroke-width="7"/>'+lab(120,660,"U = "+num(st.Uw)+" V · l = 2 m · S = 0,5 mm²",mut,"start",22);
   var best=Qk.indexOf(mx);setRd(host,"jP",MAT[best][0]);setRd(host,"jQ",Qk.map(function(q){return f2(q/mx*100,0)}).join(" : "))}
  sv.innerHTML=t}
 return loop(draw)};

/* =========================================================
   3) XONADON TARMOG‘I VA ELEKTR XAVFSIZLIGI
   ========================================================= */
S.home=function(host,cfg){
 var AP=[[L("Lampa","Лампа"),100,0],[L("Lampa","Лампа"),100,1],[L("Sovitgich","Холодильник"),100,3],[L("Televizor","Телевизор"),300,2],[L("Dazmol","Утюг"),1000,6],[L("Choynak","Чайник"),2000,7],[L("Isitgich","Обогреватель"),2000,8]];
 var WR=[[L("Al 1,5 mm²","Al 1,5 мм²"),7],[L("Cu 1,5 mm²","Cu 1,5 мм²"),10],[L("Cu 4 mm²","Cu 4 мм²"),20]];
 var AV=[6,10,16,25];
 var st={mode:cfg.mode||0,on:[true,false,true,true,false,false,false],w:1,av:2,trip:false,warm:0,sc:0,sc2:0,sc3:false,flash:0,why:"",off:0};
 var sv=shell(host,chips("hm",[L("Xonadon tarmog‘i","Сеть квартиры"),L("Xavfsizlik","Безопасность")],st.mode)+'<div id="hX"></div><div class="rd" id="hRd"></div><p class="note" id="hN"></p>',"hsv9");
 function ui(){var h;
  if(st.mode===0){h=tchips("ha",AP.map(function(a){return a[0]+" "+a[1]+" W"}),st.on)+'<h4>'+L("Sim","Провод")+'</h4>'+chips("hw",WR.map(function(w){return w[0]+" ≤ "+w[1]+" A"}),st.w)+'<h4>'+L("Avtomat (saqlagich)","Автомат (предохранитель)")+'</h4>'+chips("hv",AV.map(function(a){return a+" A"}),st.av)+
    '<div class="chips"><button id="hSc">⚡ '+L("Qisqa tutashuv","Короткое замыкание")+'</button><button id="hRs">↺ '+L("Avtomatni yoqish","Включить автомат")+'</button></div>';
   $("#hRd",host).innerHTML=rd(L("Umumiy quvvat","Общая мощность"),"hP")+rd(L("Umumiy tok","Общий ток")+" I","hI",1)+rd(L("Holat","Состояние"),"hS");
   $("#hN",host).innerHTML=L("Xonadondagi barcha iste’molchilar <b>parallel</b> ulangan (220 V). Ko‘p quvvatli asboblar birga yoqilsa, tok sim chidaydigan qiymatdan oshadi — sim qiziydi. Avtomat sim uchun mos tanlanishi kerak: avtomat simdan «kuchsizroq» bo‘lsin!","Все потребители в квартире соединены <b>параллельно</b> (220 В). При одновременном включении мощных приборов ток превышает допустимый для провода — провод греется. Автомат выбирают под провод: он должен быть «слабее» провода!")}
  else{h=chips("hs",[L("Qush simda","Птица на проводе"),L("Faza simi + yer","Фазный провод + земля"),L("Ikki simni ushlash","Касание двух проводов"),L("Otvyortka-indikator","Отвёртка-индикатор")],st.sc2)+'<div class="chips"><button id="hBoot" class="'+(st.sc3?"on":"")+'">'+L("Rezina etik / gilam","Резиновые сапоги / коврик")+'</button></div>';
   $("#hRd",host).innerHTML=rd(L("Tana orqali tok","Ток через тело"),"hI",1)+rd(L("Xulosa","Вывод"),"hS");
   $("#hN",host).innerHTML=L("Odam tanasining qarshiligi ~1 kΩ (ho‘l terida kamroq). <b>42 V dan yuqori kuchlanish xavfli</b>; tanadan 50 mA dan ortiq tok o‘tishi hayot uchun xavfli. Tok faqat zanjir yopilganda o‘tadi!","Сопротивление тела человека ~1 кОм (у влажной кожи меньше). <b>Напряжение выше 42 В опасно</b>; ток через тело более 50 мА опасен для жизни. Ток идёт только по замкнутой цепи!")}
  $("#hX",host).innerHTML=h;
  bindT(host,"ha",st.on);bindC(host,"hw",function(i){st.w=i});bindC(host,"hv",function(i){st.av=i});bindC(host,"hs",function(i){st.sc2=i});
  var s=$("#hSc",host);if(s){s.onclick=function(){st.sc=1};$("#hRs",host).onclick=function(){st.trip=false;st.sc=0;st.warm=0;st.why=""}}
  var bt=$("#hBoot",host);if(bt)bt.onclick=function(){st.sc3=!st.sc3;bt.classList.toggle("on",st.sc3)}}
 bindC(host,"hm",function(i){st.mode=i;ui()});ui();
 function person(x,y,col){return '<g fill="'+col+'" transform="translate('+x+' '+y+') scale(1.7) translate('+(-x)+' '+(-y)+')"><circle cx="'+x+'" cy="'+(y-150)+'" r="24"/><rect x="'+(x-22)+'" y="'+(y-122)+'" width="44" height="80" rx="14"/><rect x="'+(x-20)+'" y="'+(y-46)+'" width="16" height="46" rx="6"/><rect x="'+(x+4)+'" y="'+(y-46)+'" width="16" height="46" rx="6"/></g>'}
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("hgl9");st.flash=Math.max(0,st.flash-dt*2);
  if(st.mode===0){var P=0;AP.forEach(function(a,i){if(st.on[i])P+=a[1]});var I=st.sc?400:P/220,Iw=WR[st.w][1],Ia=AV[st.av];
   if(!st.trip){if(st.sc){st.trip=true;st.flash=1;st.why=L("qisqa tutashuv — avtomat uzdi","короткое замыкание — автомат отключил")}else if(I>Ia*1.05){st.warm+=dt*(I/Ia);if(st.warm>2){st.trip=true;st.why=L("ortiqcha yuklama — avtomat uzdi","перегрузка — автомат отключил")}}else st.warm=Math.max(0,st.warm-dt)}
   var live=!st.trip,Ion=live?I:0,wireHot=live&&Ion>Iw?Math.min(1,(Ion-Iw)/Iw):0;st.off+=dt*Math.min(30,Ion)*6;
   /* ustun */t+='<rect x="40" y="80" width="16" height="560" fill="#78350f"/><path d="M10 110H90M10 150H90" stroke="'+tc+'" stroke-width="4"/>'+lab(100,116,"L (220 V)",CR,null,20)+lab(100,156,"N (0)",CW,null,20);
   /* hisoblagich + avtomat */t+=wire("M90 110H200M90 150H200",mut,4)+'<rect x="200" y="80" width="110" height="100" rx="10" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/>'+lab(255,140,"kW·h",mut,"middle",20);
   t+='<rect x="330" y="80" width="70" height="100" rx="8" fill="'+(st.trip?"#7f1d1d":css("--panel"))+'" stroke="'+(st.trip?CR:CG)+'" stroke-width="4"/><rect x="352" y="'+(st.trip?128:96)+'" width="26" height="36" rx="4" fill="'+(st.trip?CR:CG)+'"/>'+lab(365,205,Ia+" A",st.trip?CR:CG,"middle",20);
   var phase="M400 110H950",neut="M400 150H950";t+=wire("M310 110H330M310 150H330",mut,4)+wire(phase,wireHot>0?"rgb(255,"+Math.round(160-wireHot*120)+",60)":CR,wireHot>0?7:5)+wire(neut,CW,5)+flow(phase,st.off,live&&Ion>0.05,"#fde68a");
   AP.forEach(function(a,i){var x=470+i*72,y=360,on=st.on[i]&&live;t+=wire("M"+x+" 110V"+(y-56)+"M"+(x+14)+" 150V"+(y-56),mut,3)+'<g transform="translate('+x+' '+y+') scale(.62) translate('+(-x)+' '+(-y)+')">'+icon(a[2],x+7,y,on)+'</g>'+lab(x+7,y+60,a[1]+"",st.on[i]?CE:mut,"middle",18)});
   if(st.flash>0)t+='<circle cx="700" cy="130" r="'+(40+st.flash*200)+'" fill="#fde68a" opacity="'+(st.flash*.8)+'"/>';
   t+=lab(500,520,"I = P/U = "+(st.sc?"∞":num(P)+" / 220 = "+f2(P/220))+" A",tc,"middle",28)+lab(500,570,L("sim chidaydi: ≤ ","провод выдерживает: ≤ ")+Iw+" A · "+L("avtomat: ","автомат: ")+Ia+" A",mut,"middle",22);
   if(wireHot>0)t+=lab(500,620,L("⚠ Sim qizimoqda! Izolyatsiya erishi mumkin","⚠ Провод перегревается! Изоляция может расплавиться"),CR,"middle",24);
   if(st.trip)t+=lab(500,660,st.why,CR,"middle",24);
   setRd(host,"hP",num(P)+" W");setRd(host,"hI",(st.sc&&!st.trip?"∞":f2(Ion))+" A");setRd(host,"hS",st.trip?L("o‘chiq","отключено"):Ion>Iw?L("xavfli!","опасно!"):L("normal","норма"))}
  else{var sc=st.sc2,Rb=1000,Rsh=st.sc3?1e6:0,I2=0,txt="";
   t+=wire("M40 120H960",CR,5)+wire("M40 170H960",CW,5)+lab(60,108,"L 220 V",CR,null,20)+lab(60,200,"N",CW,null,20)+'<rect x="0" y="600" width="1000" height="100" fill="#3f2a14"/>'+lab(940,660,L("yer","земля"),mut,"end",22);
   if(sc===0){t+='<g transform="translate(500 120)"><ellipse cx="0" cy="-30" rx="40" ry="26" fill="#94a3b8"/><circle cx="34" cy="-48" r="16" fill="#94a3b8"/><path d="M48 -50l14 4-14 4z" fill="'+CE+'"/><path d="M-10 -6v8M10 -6v8" stroke="'+tc+'" stroke-width="4"/></g>';I2=0;txt=L("Qushning ikki oyog‘i orasida kuchlanish ≈ 0 — tok o‘tmaydi. Ammo ikki simga yoki sim va ustunga tegsa — xavfli!","Между лапками птицы напряжение ≈ 0 — тока нет. Но коснувшись двух проводов или провода и опоры — опасно!")}
   else if(sc===1){I2=220/(Rb+Rsh);t+=person(500,600,I2>0.01?"#fca5a5":"#94a3b8")+wire("M535 120L535 380",I2>0.001?CE:mut,6)+(st.sc3?'<rect x="460" y="590" width="80" height="16" fill="#111"/>':'')+(I2>0.001?'<path d="M500 600V640" stroke="'+CE+'" stroke-width="6" stroke-dasharray="4 8"/>':'');txt=st.sc3?L("Rezina tokni o‘tkazmaydi: zanjir yopilmadi — tok juda kichik.","Резина не проводит ток: цепь не замкнута — ток очень мал."):L("Zanjir: faza → odam → yer. Tok tana orqali yerga o‘tadi — HAYOT UCHUN XAVFLI!","Цепь: фаза → человек → земля. Ток идёт через тело в землю — ОПАСНО ДЛЯ ЖИЗНИ!")}
   else if(sc===2){I2=220/Rb;t+=person(500,600,"#fca5a5")+wire("M465 120L462 380M535 170L538 380",CE,6);txt=L("Ikki sim orasida 220 V: tok bir qo‘ldan ikkinchisiga, yurak orqali o‘tadi — rezina etik ham qutqarmaydi!","Между проводами 220 В: ток идёт из руки в руку через сердце — резиновые сапоги не спасут!")}
   else{var Rn=1e6;I2=220/(Rn+Rb+Rsh);t+=person(560,600,"#94a3b8")+'<path d="M430 140L520 400" stroke="#f59e0b" stroke-width="16" stroke-linecap="round"/><rect x="470" y="250" width="22" height="50" rx="8" fill="#fb923c" opacity="'+(st.sc3?.3:1)+'" transform="rotate(-20 481 275)"/><circle cx="481" cy="275" r="'+(st.sc3?0:40)+'" fill="#fb923c" opacity=".35"/>';txt=L("Indikator ichida neon lampa va ~1 MΩ rezistor bor: tok bir necha o‘nlab mikroamper — xavfsiz, lampa esa yonadi. Lampa yonsa — simda kuchlanish bor (faza).","Внутри индикатора неоновая лампа и резистор ~1 МОм: ток — десятки микроампер, безопасно, а лампа светится. Светится — на проводе есть напряжение (фаза).")}
   var mA=I2*1000,verdict=mA<1?L("sezilmaydi","не ощущается"):mA<10?L("og‘riqli","болезненно"):mA<50?L("muskullar tortishadi — qo‘yib yubora olmaydi","судороги — не отпустить провод"):L("HAYOT UCHUN XAVFLI","ОПАСНО ДЛЯ ЖИЗНИ");
   t+=lab(500,300-0,"",tc,"middle",0)+'<foreignObject x="625" y="220" width="360" height="360"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 26px \'Exo 2\',sans-serif;color:'+tc+';line-height:1.35">'+txt+'</div></foreignObject>';
   setRd(host,"hI",mA<0.001?"0":mA<1?f2(mA*1000,0)+" μA":f2(mA,0)+" mA");setRd(host,"hS",verdict)}
  sv.innerHTML=t}
 return loop(draw)};
})();
