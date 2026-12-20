/* =========================================================
   Fizika simulyatorlari (10-qism) — 8-sinf, IV bob: turli muhitlarda elektr toki
     metal  — metallarda erkin elektronlar, Rikke tajribasi, tok yo‘nalishi
     baths  — Faradeyning ikkinchi qonuni: ketma-ket ulangan uch vanna
     dtype  — gaz razryadi: nomustaqil/mustaqil razryad I(U), yoy, uchqun, miltillama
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
function wire(d,col,w){return '<path d="'+d+'" fill="none" stroke="'+(col||css("--text"))+'" stroke-width="'+(w||6)+'" stroke-linejoin="round" stroke-linecap="round"/>'}
function chg(x,y,s,r){r=r||10;return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(s>0?"#fb7185":"#60a5fa")+'"/><path d="M'+(x-r*.5)+' '+y+'H'+(x+r*.5)+(s>0?'M'+x+' '+(y-r*.5)+'V'+(y+r*.5):'')+'" stroke="#fff" stroke-width="2.4"/></g>'}
function bat(x,y,flip){var tc=css("--text");return '<rect x="'+(x-30)+'" y="'+(y-16)+'" width="60" height="32" fill="'+css("--bg2")+'"/><line x1="'+(x-40)+'" y1="'+(y+(flip?12:-12))+'" x2="'+(x+40)+'" y2="'+(y+(flip?12:-12))+'" stroke="'+tc+'" stroke-width="6"/><line x1="'+(x-20)+'" y1="'+(y+(flip?-12:12))+'" x2="'+(x+20)+'" y2="'+(y+(flip?-12:12))+'" stroke="'+tc+'" stroke-width="14"/>'+lab(x-62,y+(flip?30:-6),"+","#fb7185","middle",34)+lab(x-62,y+(flip?-6:30),"−","#60a5fa","middle",34)}
var CE="#fbbf24",CW="#22d3ee",CV="#a78bfa";

/* =========================================================
   1) METALLARDA ELEKTR TOKI
   ========================================================= */
S.metal=function(host,cfg){
 var st={mode:cfg.mode||0,E:false,T:300,el:[],t:0,yr:0,run:false,pol:0,needle:0};
 for(var i=0;i<46;i++)st.el.push({x:120+Math.random()*760,y:150+Math.random()*320,vx:(Math.random()-.5)*300,vy:(Math.random()-.5)*300});
 var sv=shell(host,chips("mm",[L("Erkin elektronlar","Свободные электроны"),L("Rikke tajribasi","Опыт Рикке"),L("Tok yo‘nalishi","Направление тока")],st.mode)+'<div id="mX"></div><div class="rd" id="mRd"></div><p class="note" id="mN"></p>',"msv10");
 function ui(){var h="";
  if(st.mode===0){h='<div class="chips"><button id="mE">'+L("Elektr maydonni ulash","Включить поле")+'</button></div>'+slider("mT",L("Temperatura","Температура"),100,900,50,st.T,"K");
   $("#mRd",host).innerHTML=rd(L("Elektronlar harakati","Движение электронов"),"mA",1)+rd(L("Ionlar","Ионы"),"mB");
   $("#mN",host).innerHTML=L("Metall panjarasining tugunlarida <b>musbat ionlar</b> tebranib turadi, ular orasida <b>erkin elektronlar</b> tartibsiz harakatlanadi (1 cm³ da ~10²² ta). Maydon ulanganda elektronlar «+» qutb tomon siljiydi — tok paydo bo‘ladi. Ionlar joyida qoladi!","В узлах решётки металла колеблются <b>положительные ионы</b>, между ними хаотично движутся <b>свободные электроны</b> (~10²² в 1 см³). При включении поля электроны дрейфуют к «+» — возникает ток. Ионы остаются на местах!")}
  else if(st.mode===1){h='<div class="chips"><button id="mGo">▶ '+L("Tokni yuborish","Пустить ток")+'</button><button id="mRs">↺</button></div>';
   $("#mRd",host).innerHTML=rd(L("Vaqt","Время"),"mA")+rd(L("O‘tgan zaryad","Прошедший заряд"),"mB",1)+rd(L("Silindrlar massasi","Масса цилиндров"),"mC");
   $("#mN",host).innerHTML=L("K. Rikke (1901): Cu–Al–Cu silindrlar orqali <b>bir yil</b> tok o‘tkazildi (~3,5 MC zaryad). Massa o‘zgarmadi, metallar bir-biriga o‘tmadi. Xulosa: metallarda tokni atomlar emas, barcha metallar uchun umumiy zarralar — <b>elektronlar</b> tashiydi.","К. Рикке (1901): через цилиндры Cu–Al–Cu <b>год</b> пропускали ток (~3,5 МКл). Масса не изменилась, металлы не перешли друг в друга. Вывод: ток в металлах переносят не атомы, а общие для всех металлов частицы — <b>электроны</b>.")}
  else{h=chips("mp",[L("Odatdagi ulash","Обычное подключение"),L("Qutblar almashtirildi","Полюсы переставлены")],st.pol);
   $("#mRd",host).innerHTML=rd(L("Galvanometr","Гальванометр"),"mA",1)+rd(L("Elektronlar","Электроны"),"mB");
   $("#mN",host).innerHTML=L("Qutblar almashtirilsa, lampa baribir yonadi, ammo galvanometr strelkasi <b>boshqa tomonga</b> og‘adi — tok yo‘nalishga ega. Tok yo‘nalishi deb <b>musbat zarralar</b> harakati yo‘nalishi qabul qilingan (+ dan − ga); elektronlar esa teskari yo‘nalishda (− dan + ga) harakatlanadi.","При перестановке полюсов лампа всё равно горит, но стрелка гальванометра отклоняется <b>в другую сторону</b> — у тока есть направление. За направление тока принято направление движения <b>положительных</b> частиц (от + к −); электроны же движутся обратно (от − к +).")}
  $("#mX",host).innerHTML=h;
  var e=$("#mE",host);if(e){e.classList.toggle("on",st.E);e.onclick=function(){st.E=!st.E;e.classList.toggle("on",st.E)}}
  bindS(host,"mT","K",function(v){st.T=v});bindC(host,"mp",function(i){st.pol=i});
  var g=$("#mGo",host);if(g){g.classList.toggle("on",st.run);g.onclick=function(){st.run=!st.run;g.classList.toggle("on",st.run)};$("#mRs",host).onclick=function(){st.yr=0;st.run=false;g.classList.remove("on")}}}
 bindC(host,"mm",function(i){st.mode=i;ui()});ui();
 function draw(dt){st.t+=dt;var tc=css("--text"),mut=css("--muted"),t=bg();
  if(st.mode===0){var amp=Math.sqrt(st.T/300);
   t+='<rect x="100" y="130" width="800" height="360" rx="20" fill="#78716c" opacity=".18" stroke="'+mut+'" stroke-width="3"/>';
   for(var r=0;r<5;r++)for(var c=0;c<9;c++){var x=150+c*88+Math.sin(st.t*20+r*3+c)*3*amp,y=170+r*72+Math.cos(st.t*17+c*2+r)*3*amp;t+=chg(x,y,1,16)}
   st.el.forEach(function(p){var sp=280*amp;p.vx+=(Math.random()-.5)*1600*dt*amp;p.vy+=(Math.random()-.5)*1600*dt*amp;var v=Math.hypot(p.vx,p.vy)||1;p.vx=p.vx/v*sp;p.vy=p.vy/v*sp;if(st.E)p.x-=110*dt;p.x+=p.vx*dt*.35;p.y+=p.vy*dt*.35;if(p.y<145||p.y>475){p.vy*=-1;p.y=Math.max(145,Math.min(475,p.y))}if(p.x<110)p.x+=780;if(p.x>890)p.x-=780;t+=chg(p.x,p.y,-1,8)});
   if(st.E){t+='<path d="M200 560H800" stroke="'+CE+'" stroke-width="5"/><path d="M800 560l-20-10v20z" fill="'+CE+'"/>'+lab(500,600,L("maydon E → ; elektronlar ← (+ qutb tomon)","поле E → ; электроны ← (к «+»)"),CE,"middle",24)+lab(80,320,"+","#fb7185","middle",48)+lab(920,320,"−","#60a5fa","middle",48)}
   t+=lab(500,100,L("metall kristall panjarasi","кристаллическая решётка металла"),mut,"middle",24);
   setRd(host,"mA",st.E?L("tartibsiz + yo‘nalgan (tok)","хаотичное + направленное (ток)"):L("tartibsiz (tok yo‘q)","хаотичное (тока нет)"));setRd(host,"mB",L("joyida tebranadi","колеблются на месте"))}
  else if(st.mode===1){if(st.run)st.yr=Math.min(1,st.yr+dt/8);var months=Math.round(st.yr*12);
   var cols=["#c2410c","#cbd5e1","#c2410c"],nm=["Cu","Al","Cu"];
   t+='<rect x="482" y="575" width="36" height="50" fill="'+css("--bg2")+'"/><path d="M488 572V628" stroke="'+tc+'" stroke-width="6"/><path d="M512 586V614" stroke="'+tc+'" stroke-width="14"/>'+lab(470,560,"+","#fb7185","middle",30)+lab(530,560,"−","#60a5fa","middle",30);
   t+=wire("M150 300V600H460M540 600H850V300",tc,5);
   for(var k=0;k<3;k++){var x=200+k*200;t+='<rect x="'+x+'" y="240" width="200" height="120" rx="14" fill="'+cols[k]+'" stroke="'+tc+'" stroke-width="3"/>'+lab(x+100,310,nm[k],"#0b1220","middle",34)}
   t+=wire("M150 300H200M800 300H850",tc,5);
   if(st.run){for(var e2=0;e2<12;e2++){var px=200+((st.t*120+e2*50)%600);t+=chg(px,300+((e2%3)-1)*30,-1,7)}}
   t+=lab(500,180,months+" "+L("oy","мес."),CE,"middle",40)+'<rect x="300" y="430" width="400" height="20" rx="10" fill="'+css("--panel")+'"/><rect x="300" y="430" width="'+(400*st.yr)+'" height="20" rx="10" fill="'+CE+'"/>';
   if(st.yr>=1)t+=lab(500,510,L("Massa o‘zgarmadi! Tok tashuvchi — elektronlar","Масса не изменилась! Носители — электроны"),"#4ade80","middle",28);
   setRd(host,"mA",months+" "+L("oy","мес."));setRd(host,"mB",f2(3.5*st.yr,2)+" MC");setRd(host,"mC",L("o‘zgarmagan","не изменилась"))}
  else{var dir=st.pol?-1:1;st.needle+=(dir*35-st.needle)*dt*4;
   t+=wire("M200 300V160H460M540 160H800V540H200V340",tc,5)+bat(200,320,!!st.pol);
   t+='<circle cx="500" cy="160" r="60" fill="'+css("--panel")+'" stroke="'+CW+'" stroke-width="5"/><g transform="rotate('+st.needle+' 500 175)"><path d="M500 175L500 120" stroke="'+tc+'" stroke-width="4"/></g><text x="500" y="205" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="22" fill="'+CW+'">G</text><path d="M460 140A50 50 0 0 1 540 140" fill="none" stroke="'+css("--muted")+'" stroke-width="2"/>'+lab(500,128,"0",css("--muted"),"middle",16);
   t+='<circle cx="800" cy="350" r="130" fill="#fde68a" opacity=".2"/><circle cx="800" cy="350" r="40" fill="#fde68a" stroke="'+tc+'" stroke-width="4"/><path d="M772 322L828 378M828 322L772 378" stroke="'+tc+'" stroke-width="3"/>';
   var off=(st.t*90)%40,path=st.pol?[[200,300,200,160],[200,160,800,160],[800,160,800,540],[800,540,200,540]]:[[200,540,800,540],[800,540,800,160],[800,160,200,160],[200,160,200,300]];
   /* tok yo‘nalishi (sariq) — + dan; elektronlar (ko‘k) teskari */
   var curIcon=function(x,y,ang,col){return '<g transform="translate('+x+' '+y+') rotate('+ang+')"><path d="M-14 -10L10 0L-14 10Z" fill="'+col+'"/></g>'};
   var pathC=st.pol?"M200 540H800V160H200V300":"M200 300V160H800V540H200";
   t+='<path d="'+pathC+'" fill="none" stroke="'+CE+'" stroke-width="4" stroke-dasharray="6 34" stroke-dashoffset="'+(-off)+'"/>';
   t+=lab(500,620,"I: + → −   ·   e⁻: − → +",CE,"middle",28)+lab(500,80,st.pol?L("Strelka chapga og‘di","Стрелка отклонилась влево"):L("Strelka o‘ngga og‘di","Стрелка отклонилась вправо"),CW,"middle",26);
   setRd(host,"mA",st.pol?L("chapga","влево"):L("o‘ngga","вправо"));setRd(host,"mB",L("− qutbdan + qutbga","от − к +"))}
  sv.innerHTML=t}
 return loop(draw)};

/* =========================================================
   2) FARADEYNING IKKINCHI QONUNI — UCH VANNA
   ========================================================= */
S.baths=function(host,cfg){
 var B=[["NaCl → H₂",1,1,"#e0f2fe","H"],["CuSO₄ → Cu",63.5,2,"#c2410c","Cu"],["AgNO₃ → Ag",108,1,"#cbd5e1","Ag"]];
 var st={I:cfg.I||2,t:0,run:false,ions:[]};
 var sv=shell(host,slider("bI",L("Tok kuchi","Сила тока")+" I",.5,5,.5,st.I,"A")+'<div class="chips"><button id="bGo">▶ '+L("Elektroliz","Электролиз")+'</button><button id="bRs">↺</button></div>'+
  '<div class="rd">'+rd(L("Vaqt (1 s = 1 min)","Время (1 с = 1 мин)"),"bT")+rd(L("O‘tgan zaryad","Прошедший заряд")+" q","bQ")+rd("m(H) : m(Cu) : m(Ag)","bM",1)+'</div><p class="note">'+L("Vannalar ketma-ket — tok va zaryad hammasida bir xil. Ammo ajralgan massalar turlicha: ular <b>kimyoviy ekvivalentga A/Z</b> proporsional. Mis ikki valentli — Cu²⁺ ionlari soni Ag⁺ nikidan 2 marta kam.","Ванны соединены последовательно — ток и заряд во всех одинаковы. Но массы разные: они пропорциональны <b>химическому эквиваленту A/Z</b>. Медь двухвалентна — ионов Cu²⁺ вдвое меньше, чем Ag⁺.")+'</p>',"bsv10");
 bindS(host,"bI","A",function(v){st.I=v});
 var g=$("#bGo",host);g.onclick=function(){st.run=!st.run;g.classList.toggle("on",st.run)};$("#bRs",host).onclick=function(){st.t=0;st.run=false;g.classList.remove("on")};
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();if(st.run)st.t+=dt*60;var q=st.I*st.t,F=96500;
  t+=wire("M100 120H900",tc,5)+'<rect x="470" y="104" width="60" height="32" fill="'+css("--bg2")+'"/><path d="M482 100V140M518 108V132" stroke="'+tc+'" stroke-width="6"/>';
  var m=B.map(function(b){return b[1]/b[2]/F*q*1000});
  B.forEach(function(b,i){var x0=90+i*290,cx=x0+130;t+='<path d="M'+x0+' 260V560Q'+x0+' 590 '+(x0+30)+' 590H'+(x0+230)+'Q'+(x0+260)+' 590 '+(x0+260)+' 560V260" fill="#38bdf8" fill-opacity=".14" stroke="'+tc+'" stroke-width="4"/>';
   var th=Math.min(24,m[i]/(m[2]||1)*24*(st.t>0?1:0));
   t+='<rect x="'+(x0+40)+'" y="230" width="22" height="300" fill="#64748b"/><rect x="'+(x0+198)+'" y="230" width="22" height="300" fill="#64748b"/><rect x="'+(x0+40-th/2)+'" y="300" width="'+(22+th)+'" height="230" fill="'+b[3]+'" opacity="'+(st.t>0?.9:0)+'"/>';
   if(i===0&&st.run)for(var k=0;k<6;k++){var by=520-((st.t*3+k*40)%260);t+='<circle cx="'+(x0+52+(k%2)*10)+'" cy="'+by+'" r="6" fill="none" stroke="#e0f2fe" stroke-width="2"/>'}
   t+=lab(cx,630,b[0],b[3],"middle",24)+lab(cx,660,"A/Z = "+f2(b[1]/b[2],1),mut,"middle",20)+lab(cx,220,f2(m[i],2)+" mg",CE,"middle",26)+lab(x0+51,560,"K",tc,"middle",20)+lab(x0+209,560,"A",tc,"middle",20);
   if(i<2)t+=wire("M"+(x0+209)+" 230V180H"+(x0+290+51)+"V230",mut,4)});
  t+=wire("M141 230V120M"+(670+139)+" 230V120",tc,4);
  setRd(host,"bT",f2(st.t/60,1)+" min");setRd(host,"bQ",f2(q,0)+" C");var b0=m[0]||1;setRd(host,"bM",st.t>0?"1 : "+f2(m[1]/b0,1)+" : "+f2(m[2]/b0,0):"—");
  sv.innerHTML=t}
 return loop(draw)};

/* =========================================================
   3) GAZ RAZRYADI TURLARI
   ========================================================= */
S.dtype=function(host,cfg){
 var st={mode:cfg.mode||0,U:cfg.U||100,ion:true,t:0,pts:[]};
 var sv=shell(host,chips("dm",[L("Nomustaqil va mustaqil","Несамостоятельный и самостоятельный"),L("Yoy","Дуга"),L("Uchqun","Искра"),L("Miltillama","Тлеющий")],st.mode)+'<div id="dX"></div><div class="rd" id="dRd"></div><p class="note" id="dN"></p>',"dsv10");
 var Ui=600,Is=1;
 function I(u,ion){if(u<Ui){if(!ion)return 0;return Is*(1-Math.exp(-u/90))}return (ion?Is:0)+Math.pow((u-Ui)/120,2.2)}
 function ui(){var h="";
  if(st.mode===0){h=slider("dU",L("Kuchlanish","Напряжение")+" U",0,900,10,st.U,"V")+'<div class="chips"><button id="dI">'+L("Ionizator (alanga)","Ионизатор (пламя)")+'</button></div>';
   $("#dRd",host).innerHTML=rd(L("Tok kuchi","Сила тока")+" I","dA",1)+rd(L("Razryad turi","Вид разряда"),"dB");
   $("#dN",host).innerHTML=L("Past kuchlanishda tok U bilan ortadi, so‘ng <b>to‘yinish toki</b>ga yetadi — ionizator hosil qilgan barcha zaryadlar elektrodlarga yetib boradi. Ionizator o‘chsa, tok yo‘qoladi — <b>nomustaqil razryad</b>. U<sub>i</sub> dan yuqorida elektronlar atomlarni zarb bilan ionlaydi — tok keskin ortadi va ionizatorsiz ham davom etadi: <b>mustaqil razryad</b>.","При малом напряжении ток растёт с U, затем достигает <b>тока насыщения</b> — все заряды, созданные ионизатором, доходят до электродов. Выключим ионизатор — ток исчезнет: <b>несамостоятельный разряд</b>. Выше U<sub>i</sub> электроны ионизируют атомы ударом — ток резко растёт и идёт даже без ионизатора: <b>самостоятельный разряд</b>.")}
  else{$("#dRd",host).innerHTML=rd(L("Qo‘llanishi","Применение"),"dA",1)+rd(L("Shartlar","Условия"),"dB");
   $("#dN",host).innerHTML=[0,L("<b>Elektr yoyi</b>: 40–50 V li ko‘mir elektrodlar tekkizilib, so‘ng biroz uzoqlashtiriladi — ko‘zni qamashtiruvchi yorug‘lik, juda yuqori temperatura. Projektor, mayoq, metallarni eritish va payvandlash, yuqori navli po‘lat olish.","<b>Электрическая дуга</b>: угольные электроды под 40–50 В соприкасают и немного раздвигают — ослепительный свет, очень высокая температура. Прожекторы, маяки, плавка и сварка металлов, получение качественной стали."),
    L("<b>Uchqun razryad</b>: maydon ~3·10⁶ N/C ga yetganda havoda charsillab chaqnaydi. Tabiatda — chaqmoq (10⁸ V gacha, ~10 000 A, 0,001–0,02 s). Anodda chuqurcha hosil bo‘ladi — metallarga elektr uchqun bilan ishlov berish.","<b>Искровой разряд</b>: при поле ~3·10⁶ Н/Кл в воздухе с треском проскакивает искра. В природе — молния (до 10⁸ В, ~10 000 А, 0,001–0,02 с). На аноде образуется лунка — электроискровая обработка металлов."),
    L("<b>Miltillama razryad</b>: nay ichidagi havo yuzlab marta siyraklashtirilganda katod va anod orasini miltillagan yorug‘lik qoplaydi. Kunduzgi (lyuminessent) lampalar, reklama nayzalari; ichiga luminofor surtilsa — oq yorug‘lik.","<b>Тлеющий разряд</b>: при разрежении воздуха в трубке в сотни раз пространство между катодом и анодом заполняет мерцающее свечение. Лампы дневного света, рекламные трубки; с люминофором — белый свет.")][st.mode]}
  $("#dX",host).innerHTML=h;bindS(host,"dU","V",function(v){st.U=v});var b=$("#dI",host);if(b){b.classList.toggle("on",st.ion);b.onclick=function(){st.ion=!st.ion;b.classList.toggle("on",st.ion)}}}
 bindC(host,"dm",function(i){st.mode=i;ui()});ui();
 function draw(dt){st.t+=dt;var tc=css("--text"),mut=css("--muted"),t=bg();
  if(st.mode===0){var i=I(st.U,st.ion),glow=Math.min(1,Math.max(0,(st.U-Ui)/250));
   t+='<rect x="140" y="80" width="18" height="220" fill="#94a3b8"/><rect x="420" y="80" width="18" height="220" fill="#94a3b8"/>'+lab(149,330,"K",tc,"middle",22)+lab(429,330,"A",tc,"middle",22);
   if(glow>0)t+='<rect x="160" y="80" width="258" height="220" fill="#a78bfa" opacity="'+(glow*.5)+'"/>';
   var n=Math.min(40,Math.round(i*14));for(var k=0;k<n;k++){var ph=(st.t*(.6+k%5*.15)+k*.37)%1,yy=95+(k*37)%190;t+=chg(165+ph*245,yy,-1,6)+chg(410-ph*245,(yy+60)%190+95,1,6)}
   if(st.ion){for(var f=0;f<3;f++)t+='<path d="M'+(270+f*20)+' 380q-14-40 0-70q14 30 0 70z" fill="#fb923c" opacity=".85"/>';t+=lab(290,420,L("ionizator","ионизатор"),"#fb923c","middle",20)}
   /* grafik */var gx=520,gy=560,gw=430,gh=420;t+='<path d="M'+gx+' '+(gy-gh)+'V'+gy+'H'+(gx+gw)+'" stroke="'+tc+'" stroke-width="2.5" fill="none"/>'+lab(gx-6,gy-gh-8,"I",tc,null,22)+lab(gx+gw-10,gy+30,"U",tc,null,22);
   var Imax=4,pts=[],pts2=[];for(var u=0;u<=900;u+=10){pts.push((gx+u/900*gw).toFixed(1)+","+(gy-Math.min(Imax,I(u,true))/Imax*gh).toFixed(1));pts2.push((gx+u/900*gw).toFixed(1)+","+(gy-Math.min(Imax,I(u,false))/Imax*gh).toFixed(1))}
   t+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="3" opacity="'+(st.ion?1:.3)+'"/><polyline points="'+pts2.join(" ")+'" fill="none" stroke="'+CV+'" stroke-width="3" stroke-dasharray="8 6" opacity="'+(st.ion?.3:1)+'"/>';
   t+='<path d="M'+(gx+Ui/900*gw)+' '+gy+'V'+(gy-gh)+'" stroke="'+mut+'" stroke-dasharray="4 6"/>'+lab(gx+Ui/900*gw,gy+30,"U<tspan dy=\"6\" font-size=\"16\">i</tspan>",mut,"middle",22)+lab(gx+200,gy-Is/Imax*gh-12,"I<tspan dy=\"6\" font-size=\"16\">to‘y</tspan>",CE,"middle",20);
   t+='<circle cx="'+(gx+st.U/900*gw)+'" cy="'+(gy-Math.min(Imax,i)/Imax*gh)+'" r="9" fill="#fb7185"/>';
   setRd(host,"dA",f2(i,2)+" mA");setRd(host,"dB",i<.005?L("razryad yo‘q","разряда нет"):st.U<Ui?(st.U>350?L("nomustaqil (to‘yinish)","несамостоятельный (насыщение)"):L("nomustaqil","несамостоятельный")):L("mustaqil","самостоятельный"))}
  else if(st.mode===1){var fl=.7+.3*Math.sin(st.t*40);t+='<rect x="140" y="320" width="300" height="40" rx="10" fill="#334155"/><rect x="560" y="320" width="300" height="40" rx="10" fill="#334155"/><circle cx="500" cy="340" r="'+(90*fl)+'" fill="#fff7d6" opacity=".95"/><circle cx="500" cy="340" r="'+(200*fl)+'" fill="#fde68a" opacity=".35"/><path d="M440 340Q500 300 560 340Q500 380 440 340Z" fill="#fff"/>'+lab(500,520,L("ko‘mir elektrodlar · 40–50 V","угольные электроды · 40–50 В"),mut,"middle",24)+lab(500,560,"≈ 3500 °C",CE,"middle",30);
   setRd(host,"dA",L("projektor, payvandlash, po‘lat","прожектор, сварка, сталь"));setRd(host,"dB","40–50 V")}
  else if(st.mode===2){var on=(st.t%1.4)<.12;t+='<circle cx="300" cy="300" r="60" fill="#94a3b8"/><circle cx="700" cy="300" r="60" fill="#94a3b8"/>'+(on?'<path d="M360 300L420 270L470 320L530 280L580 330L640 300" stroke="#fff" stroke-width="8" fill="none"/><path d="M360 300L420 270L470 320L530 280L580 330L640 300" stroke="#a78bfa" stroke-width="20" fill="none" opacity=".4"/>'+lab(500,200,L("Charsillash!","Треск!"),CE,"middle",34):'')+lab(500,470,"E ≈ 3·10⁶ N/C",mut,"middle",28)+lab(500,520,L("tabiatda — chaqmoq","в природе — молния"),mut,"middle",24);
   setRd(host,"dA",L("chaqmoq, metallga ishlov","молния, обработка металлов"));setRd(host,"dB",L("juda yuqori kuchlanish","очень высокое напряжение"))}
  else{t+='<rect x="120" y="270" width="760" height="120" rx="60" fill="none" stroke="'+tc+'" stroke-width="5"/><rect x="128" y="300" width="30" height="60" fill="#94a3b8"/><rect x="842" y="300" width="30" height="60" fill="#94a3b8"/>';var g=.6+.4*Math.sin(st.t*6);t+='<rect x="210" y="282" width="630" height="96" rx="44" fill="#f472b6" opacity="'+(.45*g)+'"/><rect x="160" y="282" width="50" height="96" fill="'+css("--bg2")+'" opacity=".9"/>'+lab(185,430,L("qorong‘i","тёмное"),mut,"middle",20)+lab(500,470,L("bosim ~ yuzlab marta past","давление в сотни раз ниже"),mut,"middle",24)+lab(500,520,L("kunduzgi lampa, reklama","лампа дневного света, реклама"),CE,"middle",24);
   setRd(host,"dA",L("lyuminessent lampalar","люминесцентные лампы"));setRd(host,"dB",L("siyraklashgan gaz","разреженный газ"))}
  sv.innerHTML=t}
 return loop(draw)};
})();
