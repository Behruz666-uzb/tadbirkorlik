/* =========================================================
   Fizika simulyatorlari (12-qism) — 9-sinf, I bob: MKN asoslari
     brown  — Broun harakati, diffuziya, moddaning uch holati
     oil    — moy tomchisining suv sirtida yoyilishi (molekula o‘lchami)
     gasbox — idishdagi ideal gaz: bosim, temperatura, tezliklar taqsimoti
     iso    — izojarayonlar: porshenli silindr + p(V), V(T), p(T) grafiklari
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
function setS(host,id,unit,v){var s=$("#"+id,host);if(!s)return;s.value=v;$("#"+id+"V",host).textContent=num(+v)+" "+unit}
function chips(name,list,cur){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(i===cur?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
function f2(x,d){if(!isFinite(x))return "∞";return num(+x.toFixed(d==null?2:d))}
function sci(x,d){if(!x)return "0";var e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);return num(+m.toFixed(d==null?2:d))+"·10"+sup(e)}
function sup(n){var m={"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};return String(n).split("").map(function(c){return m[c]||c}).join("")}
function bg(){return '<rect width="1000" height="700" fill="'+css("--bg2")+'"/>'}
function rnd(a,b){return a+Math.random()*(b-a)}
function gauss(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(2*Math.PI*Math.random())}
var CB="#38bdf8",CR="#fb7185",CE="#fbbf24",CG="#4ade80",CP="#a78bfa";
var RG=8.31,KB=1.38e-23,NA=6.02e23;

/* ---------- 1. Broun harakati / diffuziya / uch holat ---------- */
S.brown=function(host,cfg){
 var st={mode:cfg.mode||0,T:cfg.T||300,R:cfg.R||34,mols:[],big:{x:500,y:350,vx:0,vy:0},trail:[],wall:true,state:cfg.state||0,parts:[],t:0};
 var sv=shell(host,chips("bm",[L("Broun harakati","Броуновское движение"),L("Diffuziya","Диффузия"),L("Uch holat","Три состояния")],st.mode)+'<div id="bX"></div><div class="rd" id="bRd"></div><p class="note" id="bN"></p>',"bsv12");
 function initMols(n){st.mols=[];for(var i=0;i<n;i++){var a=rnd(0,6.283),v=1;st.mols.push({x:rnd(60,940),y:rnd(60,640),vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:i<n/2?0:1})}}
 function initParts(){st.parts=[];for(var i=0;i<6;i++)for(var j=0;j<6;j++)st.parts.push({hx:380+i*48,hy:230+j*48,x:380+i*48,y:230+j*48,vx:rnd(-1,1),vy:rnd(-1,1)})}
 function ui(){var h="",rdh="",note="";
  if(st.mode===0){h=slider("bT",L("Temperatura","Температура")+" T",100,600,10,st.T,"K")+slider("bR",L("Zarra radiusi","Радиус частицы"),14,90,2,st.R,"")+'<div class="chips"><button id="bClr">↺ '+L("Izni tozalash","Очистить след")+'</button></div>';
   rdh=rd(L("Zarra yo‘li (iz nuqtalari)","Путь частицы (точек следа)"),"bA")+rd(L("Zarraga urilishlar / s","Ударов о частицу / с"),"bB",1);
   note=L("Suvdagi mayda zarraga (gul changi) suv molekulalari har tomondan to‘xtovsiz urilib turadi. Zarra kichik bo‘lsa, turli tomondan urilishlar soni teng bo‘lmaydi — natijaviy kuch uni <b>tartibsiz siniq chiziq</b> bo‘ylab harakatlantiradi. Zarrani kattalashtiring — harakati deyarli to‘xtaydi; temperaturani oshiring — tezlashadi.","На мелкую частицу (спору) непрерывно со всех сторон налетают молекулы воды. Если частица мала, удары с разных сторон не уравновешиваются — равнодействующая двигает её по <b>беспорядочной ломаной</b>. Увеличьте частицу — движение почти прекратится; повысьте температуру — оно ускорится.")}
  else if(st.mode===1){h=slider("bT",L("Temperatura","Температура")+" T",100,600,10,st.T,"K")+'<div class="chips"><button id="bW">'+(st.wall?L("To‘siqni olish","Убрать перегородку"):L("To‘siqni qo‘yish","Поставить перегородку"))+'</button><button id="bRs">↺ '+L("Qaytadan","Заново")+'</button></div>';
   rdh=rd(L("Chap yarmida qizil","Красных в левой половине"),"bA")+rd(L("O‘ng yarmida ko‘k","Синих в правой половине"),"bB")+rd(L("Aralashish darajasi","Степень перемешивания"),"bC",1);
   note=L("<b>Diffuziya</b> — bir modda molekulalarining ikkinchi modda molekulalari orasiga o‘z-o‘zidan kirib borishi. To‘siqni oling: gazlar aralashadi. Temperatura qancha yuqori bo‘lsa, diffuziya shuncha tez boradi.","<b>Диффузия</b> — самопроизвольное проникновение молекул одного вещества между молекулами другого. Уберите перегородку: газы перемешаются. Чем выше температура, тем быстрее идёт диффузия.")}
  else{h=chips("bs",[L("Qattiq","Твёрдое"),L("Suyuq","Жидкое"),L("Gaz","Газ")],st.state)+slider("bT",L("Temperatura","Температура")+" T",100,600,10,st.T,"K");
   rdh=rd(L("Holat","Состояние"),"bA",1)+rd(L("Molekulalar joylashuvi","Расположение молекул"),"bB");
   note=L("<b>Qattiq jismda</b> molekulalar muvozanat vaziyati atrofida tebranadi. <b>Suyuqlikda</b> ular zich joylashgan, lekin bir joydan ikkinchisiga «sakrab» o‘tadi — suyuqlik oquvchan. <b>Gazda</b> molekulalar orasidagi masofa ularning o‘lchamidan ancha katta — gaz butun idishni egallaydi.","В <b>твёрдом теле</b> молекулы колеблются около положений равновесия. В <b>жидкости</b> они расположены плотно, но «перескакивают» с места на место — жидкость текуча. В <b>газе</b> расстояния между молекулами много больше их размеров — газ занимает весь сосуд.")}
  $("#bX",host).innerHTML=h;$("#bRd",host).innerHTML=rdh;$("#bN",host).innerHTML=note;
  bindS(host,"bT","K",function(v){st.T=v});bindS(host,"bR","",function(v){st.R=v});
  var c=$("#bClr",host);if(c)c.onclick=function(){st.trail=[]};
  var w=$("#bW",host);if(w)w.onclick=function(){st.wall=!st.wall;ui()};
  var r=$("#bRs",host);if(r)r.onclick=function(){st.wall=true;initMols(160);st.mols.forEach(function(m){m.x=m.c?rnd(510,940):rnd(60,490)});ui()};
  bindC(host,"bs",function(i){st.state=i;st.T=[200,350,550][i];setS(host,"bT","K",st.T);initParts()});
 }
 function setMode(m){st.mode=m;st.trail=[];st.big={x:500,y:350,vx:0,vy:0};
  if(m===0)initMols(300);else if(m===1){initMols(160);st.wall=true;st.mols.forEach(function(mm){mm.x=mm.c?rnd(510,940):rnd(60,490)})}else initParts();ui()}
 bindC(host,"bm",function(i){setMode(i)});setMode(st.mode);
 var hits=0,hitT=0,hitRate=0;
 function draw(dt){st.t+=dt;var tc=css("--text"),mut=css("--muted"),t=bg(),sp=Math.sqrt(st.T/300)*260;
  if(st.mode===0){
   t+='<rect x="40" y="40" width="920" height="620" rx="24" fill="#0e7490" fill-opacity=".18" stroke="'+mut+'" stroke-width="2"/>';
   var B=st.big,M=Math.pow(st.R/10,2.3)*.35;
   st.mols.forEach(function(m){m.x+=m.vx*sp*dt;m.y+=m.vy*sp*dt;
    if(m.x<50){m.x=50;m.vx=Math.abs(m.vx)}if(m.x>950){m.x=950;m.vx=-Math.abs(m.vx)}if(m.y<50){m.y=50;m.vy=Math.abs(m.vy)}if(m.y>650){m.y=650;m.vy=-Math.abs(m.vy)}
    var dx=m.x-B.x,dy=m.y-B.y,d=Math.hypot(dx,dy);
    if(d<st.R+5&&d>0){var nx=dx/d,ny=dy/d,vn=(m.vx*sp-B.vx)*nx+(m.vy*sp-B.vy)*ny;if(vn<0){var J=-2*vn/(1+1/M);m.vx+=J*nx/sp;m.vy+=J*ny/sp;B.vx-=J*nx/M;B.vy-=J*ny/M;hits++}m.x=B.x+nx*(st.R+5);m.y=B.y+ny*(st.R+5);
     var vv=Math.hypot(m.vx,m.vy)||1;m.vx/=vv;m.vy/=vv}
    t+='<circle cx="'+m.x.toFixed(1)+'" cy="'+m.y.toFixed(1)+'" r="4" fill="'+CB+'" fill-opacity=".85"/>'});
   B.x+=B.vx*dt;B.y+=B.vy*dt;B.vx*=Math.pow(.35,dt);B.vy*=Math.pow(.35,dt);
   if(B.x<60+st.R){B.x=60+st.R;B.vx=Math.abs(B.vx)}if(B.x>940-st.R){B.x=940-st.R;B.vx=-Math.abs(B.vx)}if(B.y<60+st.R){B.y=60+st.R;B.vy=Math.abs(B.vy)}if(B.y>640-st.R){B.y=640-st.R;B.vy=-Math.abs(B.vy)}
   if(!st.trail.length||Math.hypot(st.trail[st.trail.length-1][0]-B.x,st.trail[st.trail.length-1][1]-B.y)>14){st.trail.push([B.x,B.y]);if(st.trail.length>400)st.trail.shift()}
   if(st.trail.length>1)t+='<polyline points="'+st.trail.map(function(p){return p[0].toFixed(0)+","+p[1].toFixed(0)}).join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="3" stroke-linejoin="round" opacity=".9"/>';
   t+='<circle cx="'+B.x.toFixed(1)+'" cy="'+B.y.toFixed(1)+'" r="'+st.R+'" fill="#a16207" stroke="'+CE+'" stroke-width="3"/>'+lab(B.x,B.y-st.R-12,L("Broun zarrasi","броуновская частица"),CE,"middle",22);
   hitT+=dt;if(hitT>1){hitRate=hits/hitT;hits=0;hitT=0}
   setRd(host,"bA",st.trail.length);setRd(host,"bB",Math.round(hitRate));
  }else if(st.mode===1){
   t+='<rect x="40" y="40" width="920" height="620" rx="20" fill="none" stroke="'+mut+'" stroke-width="3"/>';
   if(st.wall)t+='<rect x="494" y="40" width="12" height="620" fill="'+mut+'"/>';
   var aL=0,bR=0;
   st.mols.forEach(function(m){m.x+=m.vx*sp*dt;m.y+=m.vy*sp*dt;
    if(Math.random()<dt*2){var a=rnd(0,6.283);m.vx=Math.cos(a);m.vy=Math.sin(a)}
    if(m.x<52){m.x=52;m.vx=Math.abs(m.vx)}if(m.x>948){m.x=948;m.vx=-Math.abs(m.vx)}if(m.y<52){m.y=52;m.vy=Math.abs(m.vy)}if(m.y>648){m.y=648;m.vy=-Math.abs(m.vy)}
    if(st.wall){if(m.c===0&&m.x>488){m.x=488;m.vx=-Math.abs(m.vx)}if(m.c===1&&m.x<512){m.x=512;m.vx=Math.abs(m.vx)}}
    if(m.c===1&&m.x<500)aL++;if(m.c===0&&m.x>500)bR++;
    t+='<circle cx="'+m.x.toFixed(1)+'" cy="'+m.y.toFixed(1)+'" r="7" fill="'+(m.c?CR:CB)+'"/>'});
   setRd(host,"bA",aL+" / 80");setRd(host,"bB",bR+" / 80");setRd(host,"bC",Math.min(100,Math.round((aL+bR)/80*100))+" %");
  }else{
   var amp=[4,10,0][st.state]*Math.sqrt(st.T/300);
   t+='<rect x="300" y="150" width="400" height="400" rx="12" fill="none" stroke="'+mut+'" stroke-width="3"/>';
   st.parts.forEach(function(p,i){
    if(st.state===0){p.x=p.hx+amp*Math.sin(st.t*17+i*1.7);p.y=p.hy+amp*Math.cos(st.t*13+i*2.3)}
    else if(st.state===1){p.vx+=gauss()*dt*40;p.vy+=gauss()*dt*40+dt*30;p.vx*=.96;p.vy*=.96;p.x+=p.vx*dt*20*Math.sqrt(st.T/300);p.y+=p.vy*dt*20*Math.sqrt(st.T/300);
      st.parts.forEach(function(q){if(q===p)return;var dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);if(d<38&&d>0){var f=(38-d)/2;p.x+=dx/d*f;p.y+=dy/d*f}});
      if(p.x<322)p.x=322;if(p.x>678)p.x=678;if(p.y>528)p.y=528;if(p.y<300)p.y+=(300-p.y)*dt*3}
    else{if(!p.g){var a=rnd(0,6.283);p.vx=Math.cos(a);p.vy=Math.sin(a);p.g=1}var s=Math.sqrt(st.T/300)*230;p.x+=p.vx*s*dt;p.y+=p.vy*s*dt;
      if(p.x<322){p.x=322;p.vx=Math.abs(p.vx)}if(p.x>678){p.x=678;p.vx=-Math.abs(p.vx)}if(p.y<172){p.y=172;p.vy=Math.abs(p.vy)}if(p.y>528){p.y=528;p.vy=-Math.abs(p.vy)}}
    if(st.state!==2)p.g=0;
    t+='<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="17" fill="'+[CB,CG,CR][st.state]+'" stroke="#0f172a" stroke-width="2"/>'});
   if(st.state===0)for(var i=0;i<6;i++){t+='<path d="M380 '+(230+i*48)+'H620M'+(380+i*48)+' 230V470" stroke="'+mut+'" stroke-width="1" stroke-dasharray="3 6" opacity=".5"/>'}
   t+=lab(500,610,[L("kristall panjara — tebranish","кристаллическая решётка — колебания"),L("zich, lekin oquvchan","плотно, но текуче"),L("erkin harakat, butun idish","свободное движение, весь сосуд")][st.state],[CB,CG,CR][st.state],"middle",28);
   setRd(host,"bA",[L("qattiq","твёрдое"),L("suyuq","жидкое"),L("gaz","газ")][st.state]);
   setRd(host,"bB",[L("tartibli","упорядоченное"),L("yaqin tartib","ближний порядок"),L("tartibsiz","беспорядочное")][st.state]);
  }
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 2. Moy tomchisi: molekula o‘lchami ---------- */
S.oil=function(host,cfg){
 var st={V:cfg.V||1,r:0,drop:false,t:0,dots:[]};
 for(var i=0;i<260;i++){var a=rnd(0,6.283),q=Math.sqrt(Math.random())*300;st.dots.push({a:a,q:q,x:500+Math.cos(a)*q,y:370+Math.sin(a)*q*.55})}
 var sv=shell(host,slider("oV",L("Tomchi hajmi","Объём капли")+" V",.5,3,.1,st.V,"mm³")+'<div class="chips"><button id="oGo">💧 '+L("Tomizish","Капнуть")+'</button><button id="oRs">↺ '+L("Qaytadan","Заново")+'</button></div>'+
  '<div class="rd">'+rd(L("Dog‘ yuzasi","Площадь пятна")+" S","oS")+rd(L("Qatlam qalinligi","Толщина слоя")+" d = V/S","oD",1)+'</div><p class="note">'+L("Suvga likopodiy kukuni sepilgan. Moy tomchisi suv sirtida <b>bir molekula qalinligidagi</b> qatlam hosil qilguncha yoyiladi. 1 mm³ moy ≈ 0,6 m² yuzaga yoyiladi, demak d = V/S ≈ 1,7·10⁻⁹ m — taxminan molekula diametri.","Вода посыпана ликоподием. Капля масла растекается по воде, пока не образует слой <b>толщиной в одну молекулу</b>. 1 мм³ масла растекается примерно на 0,6 м², значит d = V/S ≈ 1,7·10⁻⁹ м — примерно диаметр молекулы.")+'</p>',"osv12");
 bindS(host,"oV","mm³",function(v){st.V=v;st.r=0;st.drop=false});
 $("#oGo",host).onclick=function(){st.drop=true;st.t=0;st.r=0};$("#oRs",host).onclick=function(){st.drop=false;st.r=0};
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),Smax=.6*st.V,Rmax=Math.sqrt(Smax/.6/3)*260;
  if(st.drop){st.t+=dt;if(st.t>.8)st.r+=(Rmax-st.r)*Math.min(1,dt*1.4)}
  t+='<ellipse cx="500" cy="370" rx="440" ry="250" fill="#64748b"/><ellipse cx="500" cy="360" rx="420" ry="232" fill="#0e7490"/>';
  st.dots.forEach(function(d){var q=d.q;if(st.r>0&&q<st.r*1.06)q=st.r*1.06+(q/300)*10;var x=500+Math.cos(d.a)*q,y=360+Math.sin(d.a)*q*.55;if(Math.abs(x-500)<410&&Math.abs(y-360)<225)t+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="2.6" fill="#fde68a"/>'});
  if(st.r>1)t+='<ellipse cx="500" cy="360" rx="'+st.r.toFixed(1)+'" ry="'+(st.r*.55).toFixed(1)+'" fill="#facc15" fill-opacity=".35" stroke="#facc15" stroke-width="3"/>';
  if(st.drop&&st.t<.8){var y=60+st.t/.8*300;t+='<path d="M500 '+(y-26)+'Q512 '+(y-4)+' 500 '+(y+8)+'Q488 '+(y-4)+' 500 '+(y-26)+'Z" fill="#facc15"/>'}
  t+='<path d="M470 20H530L515 60H485Z" fill="'+mut+'"/>';
  var S=st.r>1?Smax*Math.pow(st.r/Rmax,2):0;
  t+=lab(500,660,st.r>1?"S ≈ "+f2(S,2)+" m²":L("tomchini tomizing","капните каплю"),CE,"middle",30);
  setRd(host,"oS",S?f2(S,2)+" m²":"—");setRd(host,"oD",S>Smax*.97?sci(st.V*1e-9/S,1)+" m":"—");
  /* masshtab: qatlam qirqimi */
  if(S>Smax*.97){t+='<g transform="translate(760,70)"><rect width="200" height="110" rx="10" fill="'+css("--panel2")+'" stroke="'+mut+'"/>'+lab(100,28,L("qirqim","разрез"),mut,"middle",20);for(var k=0;k<8;k++)t+='<circle cx="'+(30+k*20)+'" cy="62" r="9" fill="#facc15"/>';t+='<rect x="15" y="72" width="170" height="24" fill="#0e7490"/>'+lab(100,108,"d ≈ "+L("1 molekula","1 молекула"),CE,"middle",18)+'</g>'}
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 3. Idishdagi ideal gaz ---------- */
var GASES=[{n:"H₂",M:.002},{n:"He",M:.004},{n:"N₂",M:.028},{n:"O₂",M:.032},{n:"CO₂",M:.044}];
S.gasbox=function(host,cfg){
 var st={mode:cfg.mode||0,T:cfg.T||300,N:cfg.N||80,Vx:cfg.Vx||1,g:cfg.g==null?2:cfg.g,mols:[],imp:0,it:0,P:0,hist:[]};
 function vrms(){return Math.sqrt(3*RG*st.T/GASES[st.g].M)}
 function initM(){st.mols=[];var s=vrms()/500;for(var i=0;i<st.N;i++){var v=Math.abs(gauss())*.6+ .5,a=rnd(0,6.283);st.mols.push({x:rnd(110,100+520*st.Vx),y:rnd(110,590),vx:Math.cos(a)*v,vy:Math.sin(a)*v})}}
 var sv=shell(host,chips("gm",[L("Gaz bosimi","Давление газа"),L("Tezliklar taqsimoti","Распределение скоростей")],st.mode)+chips("gg",GASES.map(function(g){return g.n}),st.g)+
  slider("gT",L("Temperatura","Температура")+" T",100,800,10,st.T,"K")+slider("gN",L("Molekulalar soni","Число молекул")+" N",20,200,10,st.N,"")+slider("gV",L("Idish hajmi","Объём сосуда")+" V",.5,1,.05,st.Vx,"V₀")+
  '<div class="rd">'+rd(L("O‘rtacha kvadratik tezlik","Средняя квадратичная скорость")+" υ","gA",1)+rd(L("Devorga zarbalar / s","Ударов о стенки / с"),"gB")+rd(L("Bosim (nisbiy)","Давление (относит.)")+" p ~ nT","gC",1)+rd(L("O‘rtacha kinetik energiya","Средняя кинетическая энергия")+" Ē","gD")+'</div><p class="note" id="gNt"></p>',"gsv12");
 function note(){$("#gNt",host).innerHTML=st.mode===0?L("Gaz bosimi — molekulalarning idish devorlariga <b>urilishi</b> natijasi. Temperatura oshsa, molekulalar tezlashib, devorga tez-tez va kuchliroq uriladi — bosim ortadi. Hajm kamaysa yoki molekulalar ko‘paysa (konsentratsiya n ortsa) ham bosim ortadi: <b>p = nkT</b>.","Давление газа — результат <b>ударов</b> молекул о стенки. При нагревании молекулы движутся быстрее и бьют о стенки чаще и сильнее — давление растёт. При уменьшении объёма или увеличении числа молекул (растёт концентрация n) давление тоже растёт: <b>p = nkT</b>."):
  L("Molekulalar turli tezlikda harakatlanadi: ba’zilari sekin, ba’zilari juda tez. Ko‘pchiligining tezligi o‘rtacha qiymat atrofida. Temperatura oshsa, taqsimot «cho‘ziladi» va o‘ng tomonga siljiydi. Yengil gaz (H₂) molekulalari og‘ir gaznikidan (CO₂) tezroq: <b>υ = √(3RT/M)</b>.","Молекулы движутся с разными скоростями: одни медленно, другие очень быстро. У большинства скорость близка к средней. С ростом температуры распределение «растягивается» и сдвигается вправо. Молекулы лёгкого газа (H₂) быстрее, чем тяжёлого (CO₂): <b>υ = √(3RT/M)</b>.")}
 bindC(host,"gm",function(i){st.mode=i;note()});bindC(host,"gg",function(i){st.g=i});
 bindS(host,"gT","K",function(v){var k=Math.sqrt(v/st.T);st.T=v;st.mols.forEach(function(m){m.vx*=k;m.vy*=k})});
 bindS(host,"gN","",function(v){st.N=v;initM()});bindS(host,"gV","V₀",function(v){st.Vx=v});
 initM();note();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),scale=vrms()/1900*480,W=100+520*st.Vx;
  if(st.mode===0){
   t+='<rect x="100" y="100" width="'+(W-100)+'" height="500" fill="'+CB+'" fill-opacity=".06" stroke="'+tc+'" stroke-width="5"/>';
   t+='<rect x="'+W+'" y="96" width="26" height="508" fill="#94a3b8"/><rect x="'+(W+26)+'" y="335" width="'+(900-W)+'" height="30" fill="#64748b"/>';
   st.mols.forEach(function(m){m.x+=m.vx*scale*dt;m.y+=m.vy*scale*dt;var v=Math.hypot(m.vx,m.vy);
    if(m.x<106){m.x=106;m.vx=Math.abs(m.vx);st.imp+=v}if(m.x>W-6){m.x=W-6;m.vx=-Math.abs(m.vx);st.imp+=v}if(m.y<106){m.y=106;m.vy=Math.abs(m.vy);st.imp+=v}if(m.y>594){m.y=594;m.vy=-Math.abs(m.vy);st.imp+=v}
    var h=Math.min(1,v/2);t+='<circle cx="'+m.x.toFixed(1)+'" cy="'+m.y.toFixed(1)+'" r="7" fill="hsl('+(220-h*220)+',85%,60%)"/>'});
   st.it+=dt;if(st.it>.7){st.P=st.imp/st.it;st.imp=0;st.it=0}
   /* manometr */var pr=st.N/80*st.T/300/st.Vx,ang=-120+Math.min(240,pr*80);
   t+='<g transform="translate(840,180)"><circle r="70" fill="'+css("--panel2")+'" stroke="'+tc+'" stroke-width="4"/>';for(var k=0;k<=6;k++){var a=(-120+k*40-90)*Math.PI/180;t+='<path d="M'+(Math.cos(a)*52).toFixed(1)+' '+(Math.sin(a)*52).toFixed(1)+'L'+(Math.cos(a)*64).toFixed(1)+' '+(Math.sin(a)*64).toFixed(1)+'" stroke="'+tc+'" stroke-width="3"/>'}
   var aa=(ang-90)*Math.PI/180;t+='<path d="M0 0L'+(Math.cos(aa)*56).toFixed(1)+' '+(Math.sin(aa)*56).toFixed(1)+'" stroke="'+CR+'" stroke-width="5" stroke-linecap="round"/><circle r="7" fill="'+tc+'"/></g>'+lab(840,290,"p",tc,"middle",28);
   /* termometr */var th=Math.min(1,(st.T-100)/700);t+='<g transform="translate(840,380)"><rect x="-12" y="0" width="24" height="200" rx="12" fill="'+css("--panel2")+'" stroke="'+tc+'" stroke-width="3"/><rect x="-6" y="'+(190-180*th).toFixed(1)+'" width="12" height="'+(10+180*th).toFixed(1)+'" fill="'+CR+'"/><circle cy="210" r="20" fill="'+CR+'"/></g>'+lab(890,500,num(st.T)+" K",CR,null,26);
   setRd(host,"gC",f2(pr,2)+" p₀");
  }else{
   /* gistogramma */var bins=24,vmax=2600,cnt=new Array(bins).fill(0),Nn=4000,s=vrms()/Math.sqrt(3);
   for(var i=0;i<Nn;i++){var v=Math.hypot(gauss()*s,gauss()*s,gauss()*s);var b=Math.floor(v/vmax*bins);if(b<bins)cnt[b]++}
   st.hist=st.hist.length?st.hist.map(function(h,i){return h+(cnt[i]-h)*.15}):cnt;
   var gx=110,gy=600,gw=820,gh=440,mx=Math.max.apply(null,st.hist)||1,bw=gw/bins;mx=Math.max(mx,Nn*.12);
   t+='<path d="M'+gx+' '+(gy-gh-10)+'V'+gy+'H'+(gx+gw+10)+'" fill="none" stroke="'+tc+'" stroke-width="3"/>';
   st.hist.forEach(function(h,i){var hh=h/mx*gh;t+='<rect x="'+(gx+i*bw+2).toFixed(1)+'" y="'+(gy-hh).toFixed(1)+'" width="'+(bw-4).toFixed(1)+'" height="'+hh.toFixed(1)+'" fill="'+CB+'" fill-opacity=".75"/>'});
   for(var k=0;k<=vmax;k+=500){var x=gx+k/vmax*gw;t+='<path d="M'+x+' '+gy+'v10" stroke="'+tc+'" stroke-width="2"/>'+lab(x,gy+38,k,mut,"middle",20)}
   var xv=gx+vrms()/vmax*gw;if(xv<gx+gw)t+='<path d="M'+xv.toFixed(1)+' '+(gy-gh)+'V'+gy+'" stroke="'+CE+'" stroke-width="4" stroke-dasharray="10 8"/>'+lab(xv+8,gy-gh+20,"υ = "+Math.round(vrms())+" m/s",CE,null,24);
   t+=lab(gx+gw,gy+70,"υ, m/s",tc,"end",24)+lab(gx+10,gy-gh-20,L("molekulalar ulushi","доля молекул"),tc,null,22)+lab(gx+gw,gy-gh-20,GASES[st.g].n+", T = "+st.T+" K",CR,"end",26);
  }
  var E=1.5*KB*st.T;
  setRd(host,"gA",Math.round(vrms())+" m/s");setRd(host,"gB",st.mode===0?Math.round(st.P*10)+"":"—");setRd(host,"gD",sci(E,2)+" J");
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 4. Izojarayonlar ---------- */
S.iso=function(host,cfg){
 var NU=.4;/* mol */
 var st={p:cfg.proc||0,T:cfg.T||300,V:cfg.V||10,P:0,trace:[],mols:[],sel:cfg.proc||0};
 for(var i=0;i<46;i++){var a=rnd(0,6.283);st.mols.push({x:rnd(0,1),y:rnd(0,1),vx:Math.cos(a),vy:Math.sin(a)})}
 function pr(){return NU*RG*st.T/(st.V/1000)/1000}/* kPa */
 var names=[L("Izotermik (T = const)","Изотермический (T = const)"),L("Izobarik (p = const)","Изобарный (p = const)"),L("Izoxorik (V = const)","Изохорный (V = const)")];
 var sv=shell(host,chips("ip",names,st.p)+'<div id="iX"></div><div class="rd">'+rd("p","iP",1)+rd("V","iV")+rd("T","iT")+rd(L("Qonun","Закон"),"iL")+'</div><div class="chips"><button id="iClr">↺ '+L("Grafikni tozalash","Очистить график")+'</button></div><p class="note" id="iN"></p>',"isv12");
 var P0=0;
 function ui(){var h;
  if(st.p===0)h=slider("iVs",L("Hajm","Объём")+" V",4,30,.5,st.V,"L");
  else h=slider("iTs",L("Temperatura","Температура")+" T",150,600,5,st.T,"K");
  $("#iX",host).innerHTML=h;
  bindS(host,"iVs","L",function(v){st.V=v});
  bindS(host,"iTs","K",function(v){if(st.p===1){st.V=st.V*v/st.T}st.T=v});
  P0=pr();st.trace=[];
  $("#iN",host).innerHTML=[L("<b>Boyl–Mariott qonuni</b>: o‘zgarmas temperaturada berilgan massali gazning bosimi hajmiga teskari proporsional — <b>pV = const</b>. Grafigi (izoterma) — giperbola. Porshenni sekin suring.","<b>Закон Бойля–Мариотта</b>: при постоянной температуре давление данной массы газа обратно пропорционально объёму — <b>pV = const</b>. График (изотерма) — гипербола. Двигайте поршень медленно."),
   L("<b>Gey-Lyussak qonuni</b>: o‘zgarmas bosimda gaz hajmi absolyut temperaturaga to‘g‘ri proporsional — <b>V/T = const</b>. Porshen ustidagi yuk o‘zgarmaydi, gaz qizdirilsa kengayadi. Izobara — koordinata boshidan o‘tuvchi to‘g‘ri chiziq.","<b>Закон Гей-Люссака</b>: при постоянном давлении объём газа прямо пропорционален абсолютной температуре — <b>V/T = const</b>. Груз на поршне не меняется, при нагревании газ расширяется. Изобара — прямая через начало координат."),
   L("<b>Sharl qonuni</b>: o‘zgarmas hajmda gaz bosimi absolyut temperaturaga to‘g‘ri proporsional — <b>p/T = const</b>. Porshen mahkamlangan. Izoxora — koordinata boshidan o‘tuvchi to‘g‘ri chiziq.","<b>Закон Шарля</b>: при постоянном объёме давление газа прямо пропорционально абсолютной температуре — <b>p/T = const</b>. Поршень закреплён. Изохора — прямая через начало координат.")][st.p];
  setRd(host,"iL",["pV = const","V/T = const","p/T = const"][st.p])}
 bindC(host,"ip",function(i){st.p=i;st.T=300;st.V=10;ui()});ui();
 $("#iClr",host).onclick=function(){st.trace=[]};
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),p=pr();
  /* silindr */var cx=70,cw=300,cy0=120,cb=600,hFull=480,h=st.V/30*hFull,top=cb-h;
  t+='<path d="M'+cx+' '+(cy0-20)+'V'+cb+'H'+(cx+cw)+'V'+(cy0-20)+'" fill="none" stroke="'+tc+'" stroke-width="6"/>';
  var heat=Math.min(1,(st.T-150)/450);t+='<rect x="'+(cx+3)+'" y="'+top.toFixed(1)+'" width="'+(cw-6)+'" height="'+(cb-top-3).toFixed(1)+'" fill="hsl('+(210-heat*200)+',80%,55%)" fill-opacity=".18"/>';
  var spd=Math.sqrt(st.T/300)*.9;
  st.mols.forEach(function(m){m.x+=m.vx*spd*dt;m.y+=m.vy*spd*dt*(30/st.V)*.6;if(m.x<0){m.x=0;m.vx=Math.abs(m.vx)}if(m.x>1){m.x=1;m.vx=-Math.abs(m.vx)}if(m.y<0){m.y=0;m.vy=Math.abs(m.vy)}if(m.y>1){m.y=1;m.vy=-Math.abs(m.vy)}
   t+='<circle cx="'+(cx+14+m.x*(cw-28)).toFixed(1)+'" cy="'+(top+12+m.y*(cb-top-24)).toFixed(1)+'" r="6" fill="'+CB+'"/>'});
  t+='<rect x="'+(cx+4)+'" y="'+(top-24).toFixed(1)+'" width="'+(cw-8)+'" height="24" fill="#94a3b8"/><rect x="'+(cx+cw/2-8)+'" y="'+(top-110).toFixed(1)+'" width="16" height="86" fill="#94a3b8"/>';
  if(st.p===1)t+='<rect x="'+(cx+cw/2-55)+'" y="'+(top-150).toFixed(1)+'" width="110" height="44" rx="6" fill="#475569"/>'+lab(cx+cw/2,top-120,"m",tc,"middle",24);
  if(st.p===2)t+='<path d="M'+(cx-14)+' '+(top-12)+'h28M'+(cx+cw-14)+' '+(top-12)+'h28" stroke="'+CR+'" stroke-width="10"/>';
  if(st.p!==0){var fl=Math.min(1,(st.T-150)/450);for(var k=0;k<5;k++){var fx=cx+40+k*55;t+='<path d="M'+fx+' 680Q'+(fx-14)+' '+(650-fl*30)+' '+fx+' '+(625-fl*40)+'Q'+(fx+14)+' '+(650-fl*30)+' '+fx+' 680Z" fill="#f97316" opacity="'+(.3+fl*.7)+'"/>'}}
  else t+='<rect x="'+(cx-10)+'" y="'+(cb+6)+'" width="'+(cw+20)+'" height="40" rx="6" fill="#0e7490" fill-opacity=".5"/>'+lab(cx+cw/2,cb+34,L("termostat","термостат"),tc,"middle",20);
  /* grafik */var gx=470,gy=600,gw=470,gh=430,ax,ay,xs,ys,xmax,ymax,xl,yl;
  if(st.p===0){xmax=32;ymax=Math.max(400,P0*3.2);xl="V, L";yl="p, kPa";xs=st.V;ys=p}
  else if(st.p===1){xmax=650;ymax=Math.max(25,st.V*2.5);xl="T, K";yl="V, L";xs=st.T;ys=st.V;if(!st.vm)st.vm=ymax}
  else{xmax=650;ymax=Math.max(300,P0*2.4);xl="T, K";yl="p, kPa";xs=st.T;ys=p}
  if(st.p===1)ymax=25;
  t+='<path d="M'+gx+' '+(gy-gh-10)+'V'+gy+'H'+(gx+gw+10)+'" fill="none" stroke="'+tc+'" stroke-width="3"/>'+lab(gx+gw,gy+40,xl,tc,"end",24)+lab(gx-10,gy-gh-20,yl,tc,null,24);
  for(var k=1;k<=4;k++){var xx=gx+gw*k/4,yy=gy-gh*k/4;t+='<path d="M'+xx.toFixed(1)+' '+gy+'v8M'+gx+' '+yy.toFixed(1)+'h-8" stroke="'+tc+'" stroke-width="2"/>'+lab(xx,gy+30,Math.round(xmax*k/4),mut,"middle",18)+lab(gx-12,yy+6,Math.round(ymax*k/4),mut,"end",18)}
  /* nazariy egri chiziq */var pts=[];
  for(var q=1;q<=60;q++){var X,Y;if(st.p===0){X=2+q/60*30;Y=P0*10/X}else if(st.p===1){X=q/60*xmax;Y=st.V/st.T*X}else{X=q/60*xmax;Y=p/st.T*X}
   if(Y<=ymax*1.05)pts.push((gx+X/xmax*gw).toFixed(1)+","+(gy-Y/ymax*gh).toFixed(1))}
  if(st.p===0){pts=[];for(var q=0;q<=60;q++){var X=2+q/60*30,Y=P0*10/X;if(Y<=ymax)pts.push((gx+X/xmax*gw).toFixed(1)+","+(gy-Y/ymax*gh).toFixed(1))}}
  t+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+CP+'" stroke-width="3" stroke-dasharray="'+(st.p===0?"0":"8 8")+'"/>';
  var px=gx+xs/xmax*gw,py=gy-ys/ymax*gh;
  var last=st.trace[st.trace.length-1];if(!last||Math.hypot(last[0]-px,last[1]-py)>4){st.trace.push([px,py]);if(st.trace.length>300)st.trace.shift()}
  if(st.trace.length>1)t+='<polyline points="'+st.trace.map(function(a){return a[0].toFixed(1)+","+a[1].toFixed(1)}).join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="5" stroke-linecap="round"/>';
  t+='<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="10" fill="'+CR+'" stroke="'+tc+'" stroke-width="2"/>';
  t+=lab(gx+gw/2,70,[L("izoterma","изотерма"),L("izobara","изобара"),L("izoxora","изохора")][st.p],CP,"middle",30);
  setRd(host,"iP",f2(p,1)+" kPa");setRd(host,"iV",f2(st.V,1)+" L");setRd(host,"iT",Math.round(st.T)+" K");
  sv.innerHTML=t}
 return loop(draw)};
})();
