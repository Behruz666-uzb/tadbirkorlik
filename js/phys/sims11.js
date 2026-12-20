/* =========================================================
   Fizika simulyatorlari (11-qism) — 8-sinf, V bob: magnit maydon
     magnet — doimiy magnitlar: kuch chiziqlari, kompas, tortishish/itarishish, magnitni bo‘lish, Yer magniti
     emag   — elektromagnit (o‘ramlar, tok, o‘zak) va elektromagnit rele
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
function svgPt(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0}}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
function f2(x,d){if(!isFinite(x))return "∞";return num(+x.toFixed(d==null?2:d))}
function bg(){return '<rect width="1000" height="700" fill="'+css("--bg2")+'"/>'}
function wire(d,col,w){return '<path d="'+d+'" fill="none" stroke="'+(col||css("--text"))+'" stroke-width="'+(w||6)+'" stroke-linejoin="round" stroke-linecap="round"/>'}
/* darslik ranglari: N — ko‘k, S — qizil */
var CNo="#3b82f6",CSo="#ef4444",CE="#fbbf24";
function bar(x,y,w,h,ang,flip){var a=ang||0,hw=w/2;return '<g transform="translate('+x+' '+y+') rotate('+a+')"><rect x="'+(-hw)+'" y="'+(-h/2)+'" width="'+hw+'" height="'+h+'" fill="'+(flip?CNo:CSo)+'" stroke="#0b1220" stroke-width="3"/><rect x="0" y="'+(-h/2)+'" width="'+hw+'" height="'+h+'" fill="'+(flip?CSo:CNo)+'" stroke="#0b1220" stroke-width="3"/><text x="'+(-hw/2)+'" y="'+(h/4)+'" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="'+(h*.55)+'" fill="#fff">'+(flip?"N":"S")+'</text><text x="'+(hw/2)+'" y="'+(h/4)+'" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="'+(h*.55)+'" fill="#fff">'+(flip?"S":"N")+'</text></g>'}
function needle(x,y,ang,r){r=r||26;return '<g transform="translate('+x+' '+y+') rotate('+ang+')"><circle r="'+(r+6)+'" fill="'+css("--panel")+'" stroke="'+css("--muted")+'" stroke-width="2"/><path d="M0 '+(-r)+'L'+(r*.28)+' 0H'+(-r*.28)+'Z" fill="'+CNo+'"/><path d="M0 '+r+'L'+(r*.28)+' 0H'+(-r*.28)+'Z" fill="'+CSo+'"/><circle r="3" fill="#fff"/></g>'}

/* =========================================================
   1) DOIMIY MAGNITLAR VA YER MAGNITI
   ========================================================= */
S.magnet=function(host,cfg){
 var st={mode:cfg.mode||0,cf:cfg.cf||0,pieces:1,probe:{x:500,y:150},drag:false,gap:0,t:0,aur:true};
 var sv=shell(host,chips("gm",[L("Magnit maydoni","Магнитное поле"),L("Magnitni bo‘lish","Разрезание магнита"),L("Yer magniti","Магнит Земля")],st.mode)+'<div id="gX"></div><div class="rd" id="gRd"></div><p class="note" id="gN"></p>',"gsv11");
 function poles(){var P=[];/* q>0 — N (chiqadi), q<0 — S */
  if(st.mode===0){if(st.cf===0){P.push([580,350,1],[420,350,-1])}else if(st.cf===1){var g=40+st.gap;P.push([300-g,350,-1],[460-g,350,1],[540+g,350,-1],[700+g,350,1])}else{var g2=40+st.gap;P.push([300-g2,350,-1],[460-g2,350,1],[540+g2,350,1],[700+g2,350,-1])}}
  return P}
 function Bat(P,x,y){var bx=0,by=0;P.forEach(function(p){var dx=x-p[0],dy=y-p[1],r2=dx*dx+dy*dy+80,r=Math.sqrt(r2);bx+=p[2]*dx/(r2*r);by+=p[2]*dy/(r2*r)});return [bx,by]}
 function lines(P){var t="";P.forEach(function(p){if(p[2]<=0)return;for(var k=0;k<14;k++){var a=k/14*Math.PI*2,x=p[0]+14*Math.cos(a),y=p[1]+14*Math.sin(a),d="M"+x.toFixed(1)+" "+y.toFixed(1);for(var s=0;s<260;s++){var b=Bat(P,x,y),m=Math.hypot(b[0],b[1])||1;x+=b[0]/m*6;y+=b[1]/m*6;d+="L"+x.toFixed(1)+" "+y.toFixed(1);if(x<-20||x>1020||y<-20||y>720)break;var hit=false;P.forEach(function(q){if(q[2]<0&&Math.hypot(x-q[0],y-q[1])<12)hit=true});if(hit)break}t+='<path d="'+d+'" fill="none" stroke="'+css("--muted")+'" stroke-width="2" opacity=".55"/>'}});return t}
 function ui(){var h="";
  if(st.mode===0){h=chips("gc",[L("Bitta magnit","Один магнит"),L("N va S yuzma-yuz","N и S лицом к лицу"),L("N va N yuzma-yuz","N и N лицом к лицу")],st.cf)+'<p class="note">'+L("Kompasni sichqoncha bilan suring.","Перемещайте компас мышью.")+'</p>';
   $("#gRd",host).innerHTML=rd(L("Magnitlar ta’siri","Взаимодействие"),"gA",1)+rd(L("Kompas joyida maydon","Поле в точке компаса"),"gB");
   $("#gN",host).innerHTML=L("Kuch chiziqlari <b>N qutbdan chiqib, S qutbga kiradi</b> va yopiq bo‘ladi. Qutblar yonida chiziqlar zich — maydon kuchli. Bir xil qutblar itariladi, turli qutblar tortiladi. Magnit o‘rtasi — neytral.","Силовые линии <b>выходят из N и входят в S</b>, они замкнуты. У полюсов линии гуще — поле сильнее. Одноимённые полюсы отталкиваются, разноимённые притягиваются. Середина магнита — нейтральна.")}
  else if(st.mode===1){h=slider("gP",L("Bo‘laklar soni","Число частей"),1,4,1,st.pieces,"");$("#gRd",host).innerHTML=rd(L("Qutblar soni","Число полюсов"),"gA",1)+rd(L("Bitta qutbli magnit","Магнит с одним полюсом"),"gB");
   $("#gN",host).innerHTML=L("Magnit qanchalik mayda bo‘laklarga bo‘linmasin, har bir bo‘lagida <b>N va S</b> qutb bo‘ladi. Elektr zaryadlaridan farqli ravishda, magnit qutblarini ajratib bo‘lmaydi.","Как бы мелко ни разрезали магнит, у каждой части будут полюсы <b>N и S</b>. В отличие от электрических зарядов, магнитные полюсы разделить нельзя.")}
  else{h='<div class="chips"><button id="gAu" class="'+(st.aur?"on":"")+'">'+L("Qutb yog‘dusi","Полярное сияние")+'</button></div>';$("#gRd",host).innerHTML=rd(L("Kompas ko‘rsatadi","Компас указывает"),"gA",1)+rd(L("Geografik va magnit qutblar","Географические и магнитные полюсы"),"gB");
   $("#gN",host).innerHTML=L("Yer — ulkan magnit. Uning <b>janubiy magnit qutbi (S)</b> shimoliy geografik qutb yaqinida (~2100 km uzoqlikda), <b>shimoliy magnit qutbi (N)</b> — janubiy geografik qutb yaqinida. Shuning uchun kompasning N uchi shimolni ko‘rsatadi. Magnit maydon Quyosh zarralaridan himoya qiladi — qutblar yaqinida ular qutb yog‘dusini hosil qiladi.","Земля — огромный магнит. Её <b>южный магнитный полюс (S)</b> — у северного географического (~2100 км от него), <b>северный магнитный (N)</b> — у южного географического. Поэтому северный конец стрелки показывает на север. Магнитное поле защищает от частиц Солнца — у полюсов они вызывают полярные сияния.")}
  $("#gX",host).innerHTML=h;bindC(host,"gc",function(i){st.cf=i;st.gap=0});bindS(host,"gP","",function(v){st.pieces=v});var a=$("#gAu",host);if(a)a.onclick=function(){st.aur=!st.aur;a.classList.toggle("on",st.aur)}}
 bindC(host,"gm",function(i){st.mode=i;ui()});ui();
 var cache={k:"",t:""};
 function draw(dt){st.t+=dt;var tc=css("--text"),mut=css("--muted"),t=bg();
  if(st.mode===0){if(st.cf===1)st.gap=Math.max(-40,st.gap-dt*30);else if(st.cf===2)st.gap=Math.min(80,st.gap+dt*30);
   var P=poles(),key=st.cf+"|"+Math.round(st.gap);if(cache.k!==key){cache.k=key;cache.t=lines(P)}t+=cache.t;
   if(st.cf===0)t+=bar(500,350,200,60,0);else{var g=40+st.gap;t+=bar(380-g,350,200,60,0)+(st.cf===1?bar(620+g,350,200,60,0):bar(620+g,350,200,60,0,true))}
   var b=Bat(P,st.probe.x,st.probe.y),ang=Math.atan2(b[1],b[0])*180/Math.PI+90,mag=Math.hypot(b[0],b[1]);t+='<g data-pr="1" style="cursor:grab">'+needle(st.probe.x,st.probe.y,ang,30)+'</g>';
   setRd(host,"gA",st.cf===0?L("bitta magnit","один магнит"):st.cf===1?L("tortishadi","притягиваются"):L("itarishadi","отталкиваются"));setRd(host,"gB",mag>1.5e-4?L("kuchli","сильное"):mag>3e-5?L("o‘rtacha","среднее"):L("kuchsiz","слабое"))}
  else if(st.mode===1){var n=st.pieces,w=520/n,gap=24;var x0=500-(n*w+(n-1)*gap)/2;
   for(var i=0;i<n;i++)t+=bar(x0+i*(w+gap)+w/2,330,w,70,0);for(var j=0;j<n;j++){var cx=x0+j*(w+gap)+w/2;for(var k=0;k<6;k++){var a2=k/6*Math.PI*2;t+='<circle cx="'+(cx+Math.cos(a2)*(w/2+30))+'" cy="'+(330+Math.sin(a2)*70)+'" r="3" fill="'+mut+'"/>'}}
   if(n>1)for(var c=1;c<n;c++){var xc=x0+c*(w+gap)-gap/2;t+='<path d="M'+xc+' 250V410" stroke="'+CE+'" stroke-width="3" stroke-dasharray="8 6"/>'}
   t+=lab(500,480,n+" "+L("bo‘lak","частей")+" → "+(2*n)+" "+L("qutb","полюсов"),CE,"middle",32)+lab(500,540,L("har bir bo‘lakda N va S bor","у каждой части есть N и S"),mut,"middle",24);
   setRd(host,"gA",""+(2*n));setRd(host,"gB",L("yasab bo‘lmaydi","невозможен"))}
  else{var R=200,cx2=420,cy2=350,tilt=11;
   if(st.aur)for(var q=0;q<2;q++){var yy=q?cy2+R-20:cy2-R+20;t+='<ellipse cx="'+cx2+'" cy="'+yy+'" rx="'+(110+10*Math.sin(st.t*2))+'" ry="34" fill="none" stroke="#4ade80" stroke-width="10" opacity="'+(.35+.25*Math.sin(st.t*3+q))+'"/>'}
   /* maydon chiziqlari (dipol) */for(var m=1;m<=4;m++){var s=m*1.1;[1,-1].forEach(function(sg){var d="";for(var th=8;th<=172;th+=4){var r=R*s*Math.pow(Math.sin(th*Math.PI/180),2)*1.1;if(r<R)continue;var a3=(th-tilt)*Math.PI/180,x=cx2+sg*r*Math.sin(a3),y=cy2-r*Math.cos(a3);d+=(d?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}if(d)t+='<path d="'+d+'" fill="none" stroke="'+mut+'" stroke-width="2" opacity=".5"/>'})}
   t+='<circle cx="'+cx2+'" cy="'+cy2+'" r="'+R+'" fill="#1d4ed8"/><path d="M'+(cx2-120)+' '+(cy2-90)+'q60-40 110 10t80 40q-40 60-110 30t-80-80z" fill="#16a34a"/><path d="M'+(cx2+20)+' '+(cy2+60)+'q50-10 70 40t-30 50q-40-10-40-90z" fill="#16a34a"/>';
   t+='<g transform="rotate('+tilt+' '+cx2+' '+cy2+')">'+bar(cx2,cy2,240,40,-90,true)+'</g>';
   t+='<path d="M'+cx2+' '+(cy2-R-40)+'V'+(cy2+R+40)+'" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 6"/>'+lab(cx2,cy2-R-50,L("Shimoliy geografik qutb","Северный геогр. полюс"),tc,"middle",20)+lab(cx2,cy2+R+66,L("Janubiy geografik qutb","Южный геогр. полюс"),tc,"middle",20);
   for(var c2=0;c2<4;c2++){var px=780,py=170+c2*120;t+=needle(px,py,-tilt+((c2-1.5)*6),26)}
   t+=lab(780,110,L("kompaslar","компасы"),mut,"middle",22);
   setRd(host,"gA",L("shimol (S magnit qutb tomon)","на север (к магнитному S)"));setRd(host,"gB",L("mos kelmaydi","не совпадают"))}
  sv.innerHTML=t}
 sv.addEventListener("pointerdown",function(e){if(e.target.closest("[data-pr]")){st.drag=true;sv.setPointerCapture(e.pointerId)}});
 sv.addEventListener("pointermove",function(e){if(!st.drag)return;var p=svgPt(sv,e);st.probe={x:Math.max(40,Math.min(960,p.x)),y:Math.max(40,Math.min(660,p.y))}});
 sv.addEventListener("pointerup",function(){st.drag=false});
 return loop(draw)};

/* =========================================================
   2) ELEKTROMAGNIT VA RELE
   ========================================================= */
S.emag=function(host,cfg){
 var st={mode:cfg.mode||0,N:cfg.N||100,I:cfg.I||1,core:1,len:1,ctrl:false,arm:0,t:0,clips:[]};
 for(var i=0;i<14;i++)st.clips.push({x:330+i*28,y:620,pull:0});
 var sv=shell(host,chips("em11",[L("Elektromagnit","Электромагнит"),L("Elektromagnit rele","Электромагнитное реле")],st.mode)+'<div id="eX"></div><div class="rd" id="eRd"></div><p class="note" id="eN"></p>',"esv11");
 function F(){return st.N*st.I*(st.core?1:.08)/(st.len*st.len)}
 function ui(){var h="";
  if(st.mode===0){h=slider("eN11",L("O‘ramlar soni","Число витков")+" N",20,300,10,st.N,"")+slider("eI11",L("Tok kuchi","Сила тока")+" I",0,3,.1,st.I,"A")+chips("ec",[L("O‘zaksiz","Без сердечника"),L("Temir o‘zak","Железный сердечник")],st.core)+chips("el",[L("G‘altak uzun","Катушка длинная"),L("2 marta qisqa","В 2 раза короче")],st.len===1?0:1);
   $("#eRd",host).innerHTML=rd(L("Tortish kuchi (nisbiy)","Сила притяжения (относит.)"),"eA",1)+rd(L("Tortilgan to‘g‘nog‘ichlar","Притянуто скрепок"),"eB");
   $("#eN",host).innerHTML=L("Elektromagnitning tortish kuchi <b>tok kuchiga</b> va <b>o‘ramlar soniga</b> to‘g‘ri proporsional, g‘altak uzunligi kvadratiga teskari proporsional. Temir o‘zak maydonni ko‘p marta kuchaytiradi. Tok uzilsa — magnitlik yo‘qoladi!","Сила притяжения электромагнита прямо пропорциональна <b>силе тока</b> и <b>числу витков</b>, обратно пропорциональна квадрату длины катушки. Железный сердечник многократно усиливает поле. Выключили ток — магнитные свойства исчезли!")}
  else{h='<div class="chips"><button id="eK">'+L("Boshqaruv kaliti","Ключ управления")+'</button></div>';$("#eRd",host).innerHTML=rd(L("Boshqaruv zanjiri","Цепь управления"),"eA")+rd(L("Ish zanjiri (220 V)","Рабочая цепь (220 В)"),"eB",1);
   $("#eN",host).innerHTML=L("<b>Rele</b>: kichik kuchlanishli boshqaruv zanjiri (4,5 V) elektromagnitni yoqadi, u yakorni tortib, kontaktlarni tutashtiradi va quvvatli ish zanjirini (220 V) ulaydi. Shu tarzda kuchsiz tok bilan kuchli tokni masofadan va xavfsiz boshqarish mumkin.","<b>Реле</b>: цепь управления с малым напряжением (4,5 В) включает электромагнит, он притягивает якорь, замыкает контакты и включает мощную рабочую цепь (220 В). Так слабым током можно дистанционно и безопасно управлять сильным.")}
  $("#eX",host).innerHTML=h;
  bindS(host,"eN11","",function(v){st.N=v});bindS(host,"eI11","A",function(v){st.I=v});bindC(host,"ec",function(i){st.core=i});bindC(host,"el",function(i){st.len=i?.5:1});
  var k=$("#eK",host);if(k){k.classList.toggle("on",st.ctrl);k.onclick=function(){st.ctrl=!st.ctrl;k.classList.toggle("on",st.ctrl)}}}
 bindC(host,"em11",function(i){st.mode=i;ui()});ui();
 function draw(dt){st.t+=dt;var tc=css("--text"),mut=css("--muted"),t=bg();
  if(st.mode===0){var f=F(),cnt=Math.min(14,Math.round(f/25));
   var cl=st.len===1?320:160,x0=500-cl/2;
   t+='<rect x="'+(x0-10)+'" y="300" width="'+(cl+20)+'" height="80" rx="10" fill="'+(st.core?"#64748b":"none")+'" stroke="'+(st.core?"#94a3b8":mut)+'" stroke-width="3" stroke-dasharray="'+(st.core?"0":"8 6")+'"/>';
   var turns=Math.max(4,Math.round(st.N/(st.len===1?10:5)));for(var k=0;k<turns;k++){var x=x0+k*cl/turns;t+='<path d="M'+x+' 290Q'+(x+cl/turns/2)+' 340 '+x+' 390" fill="none" stroke="#ea580c" stroke-width="4"/>'}
   t+=wire("M"+x0+" 390V470H420M580 470H"+(x0+cl)+"V390",tc,4)+'<rect x="470" y="454" width="60" height="32" fill="'+css("--bg2")+'"/><path d="M482 450V490M518 460V480" stroke="'+tc+'" stroke-width="6"/>';
   if(st.I>0){t+=lab(x0-30,345,"S",CSo,"end",36)+lab(x0+cl+30,345,"N",CNo,"start",36)}
   st.clips.forEach(function(c,i){var want=i<cnt?1:0;c.pull+=(want-c.pull)*dt*5;var tx=x0+(i%7)*(cl/7)+cl/14,ty=395+Math.floor(i/7)*28,x=c.x+(tx-c.x)*c.pull,y=c.y+(ty-c.y)*c.pull;t+='<path d="M'+(x-10)+' '+(y-5)+'h18a5 5 0 0 1 0 10h-16a3 3 0 0 1 0-6h12" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>'});
   t+=lab(500,250,"F ~ I·N / l²",CE,"middle",34);
   setRd(host,"eA",f2(f,0));setRd(host,"eB",""+cnt)}
  else{st.arm+=((st.ctrl?1:0)-st.arm)*dt*8;var on=st.arm>.7;
   /* boshqaruv zanjiri */t+=lab(200,90,L("boshqaruv zanjiri · 4,5 V","цепь управления · 4,5 В"),mut,"middle",22)+wire("M80 200V120H330V220M80 240V420H330V320",tc,4)+'<rect x="56" y="204" width="48" height="32" fill="'+css("--bg2")+'"/><path d="M60 208H100M70 232H90" stroke="'+tc+'" stroke-width="6"/>';
   t+='<rect x="140" y="400" width="80" height="40" fill="'+css("--bg2")+'"/><circle cx="150" cy="420" r="7" fill="'+tc+'"/><circle cx="210" cy="420" r="7" fill="'+tc+'"/><line x1="150" y1="420" x2="'+(st.ctrl?210:200)+'" y2="'+(st.ctrl?420:385)+'" stroke="'+tc+'" stroke-width="6"/>';
   t+='<rect x="300" y="220" width="60" height="100" fill="#64748b"/>';for(var k2=0;k2<8;k2++)t+='<path d="M296 '+(226+k2*12)+'H364" stroke="#ea580c" stroke-width="4"/>';
   /* yakor */var ay=200-st.arm*14;t+='<g transform="rotate('+(-st.arm*8)+' 470 '+ay+')"><rect x="330" y="'+(ay-12)+'" width="260" height="16" fill="#94a3b8"/></g><path d="M470 '+(ay)+'V130" stroke="'+mut+'" stroke-width="3"/><path d="M590 '+(ay-8)+'q20 -30 0 -60" stroke="'+mut+'" stroke-width="3" fill="none"/>';
   t+='<circle cx="580" cy="'+(ay-14)+'" r="7" fill="'+CE+'"/><circle cx="580" cy="'+(on?ay-18:150)+'" r="7" fill="'+CE+'"/>';
   /* ish zanjiri */t+=lab(780,90,L("ish zanjiri · 220 V","рабочая цепь · 220 В"),mut,"middle",22)+wire("M580 150V110H940V500H620M580 "+(ay-14)+"V560H700",on?"#f87171":tc,4);
   var br=on?1:0;t+='<circle cx="760" cy="500" r="'+(40+br*70)+'" fill="#fde68a" opacity="'+(br*.5)+'"/><circle cx="760" cy="500" r="44" fill="'+(on?"#fde68a":css("--panel"))+'" stroke="'+tc+'" stroke-width="4"/><path d="M729 469L791 531M791 469L729 531" stroke="'+tc+'" stroke-width="3"/>'+wire("M700 560H760V544M804 500H940",tc,4);
   setRd(host,"eA",st.ctrl?L("yopiq (kichik tok)","замкнута (малый ток)"):L("ochiq","разомкнута"));setRd(host,"eB",on?L("ulangan — lampa yonadi","включена — лампа горит"):L("uzilgan","разомкнута"))}
  sv.innerHTML=t}
 return loop(draw)};
})();
