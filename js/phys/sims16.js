/* =========================================================
   Fizika simulyatorlari (16-qism) — 9-sinf, V bob: optika
     clight — yorug‘lik tezligini aniqlash: Ryomer (Io tutilishi) va Fizo (tishli g‘ildirak)
     ray    — qaytish (yassi ko‘zgu, diffuz), sinish (Snell), to‘la ichki qaytish (yorug‘lik o‘tkazgich)
     lens   — yupqa linza: yig‘uvchi/sochuvchi, tasvir yasash, 1/F = 1/d + 1/f, optik asboblar
     eye    — ko‘z: akkomodatsiya, yaqindan/uzoqdan ko‘rmaslik va ko‘zoynak
     solar  — quyosh paneli va kollektor: nur tushish burchagi, quvvat, FIK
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
function ray(x1,y1,x2,y2,col,w,dash){return '<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="'+col+'" stroke-width="'+(w||4)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
function arr(x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),mx=(x1+x2)/2,my=(y1+y2)/2,h=13;return ray(x1,y1,x2,y2,col,w)+'<path d="M'+(mx+h*Math.cos(a)).toFixed(1)+' '+(my+h*Math.sin(a)).toFixed(1)+'L'+(mx-h*Math.cos(a-.5)).toFixed(1)+' '+(my-h*Math.sin(a-.5)).toFixed(1)+'L'+(mx-h*Math.cos(a+.5)).toFixed(1)+' '+(my-h*Math.sin(a+.5)).toFixed(1)+'Z" fill="'+col+'"/>'}
var CB="#38bdf8",CR="#fb7185",CE="#fbbf24",CG="#4ade80",CP="#a78bfa",RAY="#facc15";
var MED=[{n:L("Havo","Воздух"),k:1},{n:L("Suv","Вода"),k:1.33},{n:L("Shisha","Стекло"),k:1.5},{n:L("Olmos","Алмаз"),k:2.42}];

/* ---------- 1. Yorug‘lik tezligi ---------- */
S.clight=function(host,cfg){
 var st={mode:cfg.mode||0,t:0,nu:cfg.nu||5,N:720,l:8.6,ang:0,earth:0};
 var sv=shell(host,chips("cm",[L("Ryomer usuli (1676)","Метод Рёмера (1676)"),L("Fizo tajribasi (1849)","Опыт Физо (1849)")],st.mode)+'<div id="cX"></div><div class="rd" id="cRd"></div><p class="note" id="cN"></p>',"csv16");
 function ui(){var h="",r="",n="";
  if(st.mode===0){h=slider("cE",L("Yerning orbitadagi o‘rni","Положение Земли на орбите"),0,180,5,st.earth,"°");r=rd(L("Io tutilishining kechikishi","Запаздывание затмения Ио"),"cA",1)+rd(L("Yer–Yupiter masofasi o‘zgarishi","Изменение расстояния Земля–Юпитер"),"cB")+rd("c = D/t","cC");
   n=L("Yer Yupiterga eng yaqin bo‘lganda Io tutilishi o‘rtachadan ~11 min oldin, eng uzoq bo‘lganda ~11 min keyin boshlangan. Farq t = 22 min — yorug‘lik Yer orbitasi diametri D ni bosib o‘tishi uchun ketgan vaqt. Ryomer c ≈ 215 000 km/s ni olgan — yorug‘lik tezligi <b>chekli</b> ekani isbotlandi.","Когда Земля ближе всего к Юпитеру, затмение Ио начиналось на ~11 мин раньше среднего, когда дальше всего — на ~11 мин позже. Разность t = 22 мин — время, за которое свет проходит диаметр орбиты Земли D. Рёмер получил c ≈ 215 000 км/с — доказано, что скорость света <b>конечна</b>.")}
  else{h=slider("cNu",L("G‘ildirak chastotasi","Частота вращения колеса")+" ν",0,30,.1,st.nu,"s⁻¹");r=rd(L("Qaytgan nur","Отражённый луч"),"cA",1)+rd(L("Nur borib-kelish vaqti","Время пути туда-обратно")+" 2l/c","cB")+rd(L("Hisoblangan","Вычисленное")+" c = 4Nlν","cC");
   n=L("Nur tishli g‘ildirak tishlari orasidan o‘tib, 8,6 km uzoqdagi ko‘zgudan qaytadi. Ma’lum chastotada (ν = 12,67 s⁻¹, N = 720 tish) qaytgan nur tishga urilib, ko‘rinmay qoladi: nur borib-kelguncha g‘ildirak yarim tish oralig‘iga buriladi. Bundan <b>c = 4Nlν ≈ 313 000 km/s</b>.","Свет проходит между зубцами колеса и отражается от зеркала в 8,6 км. При определённой частоте (ν = 12,67 с⁻¹, N = 720 зубцов) отражённый свет попадает на зубец и пропадает: пока свет идёт туда-обратно, колесо поворачивается на полпромежутка. Отсюда <b>c = 4Nlν ≈ 313 000 км/с</b>.")}
  $("#cX",host).innerHTML=h;$("#cRd",host).innerHTML=r;$("#cN",host).innerHTML=n;
  bindS(host,"cE","°",function(v){st.earth=v});bindS(host,"cNu","s⁻¹",function(v){st.nu=v})}
 bindC(host,"cm",function(i){st.mode=i;ui()});ui();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();st.t+=dt;
  if(st.mode===0){
   var sx=300,sy=350,R1=150,R2=520;t+='<circle cx="'+sx+'" cy="'+sy+'" r="'+R1+'" fill="none" stroke="'+mut+'" stroke-dasharray="6 8"/><circle cx="'+sx+'" cy="'+sy+'" r="50" fill="'+CE+'"/>'+lab(sx,sy+90,L("Quyosh","Солнце"),CE,"middle",22);
   var a=st.earth*Math.PI/180,ex=sx+R1*Math.cos(a),ey=sy+R1*Math.sin(a)*.95,jx=sx+R2,jy=sy;
   t+='<circle cx="'+ex.toFixed(1)+'" cy="'+ey.toFixed(1)+'" r="18" fill="'+CB+'"/>'+lab(ex,ey-26,L("Yer","Земля"),CB,"middle",20)+'<circle cx="'+jx+'" cy="'+jy+'" r="44" fill="#d4a373"/>'+lab(jx,jy+80,L("Yupiter","Юпитер"),"#d4a373","middle",22);
   var io=st.t*1.2%(Math.PI*2),ix=jx+90*Math.cos(io),iy=jy+40*Math.sin(io),shadow=Math.cos(io)>0&&Math.abs(iy-jy)<44;t+='<ellipse cx="'+jx+'" cy="'+jy+'" rx="90" ry="40" fill="none" stroke="'+mut+'" stroke-dasharray="3 5"/><circle cx="'+ix.toFixed(1)+'" cy="'+iy.toFixed(1)+'" r="9" fill="'+(shadow?"#334155":"#fde68a")+'"/>'+lab(ix,iy-14,"Io",mut,"middle",18);
   t+=ray(ex,ey,jx-44,jy,RAY,2,"10 8");
   var dist=Math.hypot(jx-ex,jy-ey),dmin=R2-R1,del=(dist-(R2))/(R1)*11;
   t+=lab(500,640,L("kechikish: ","запаздывание: ")+f2(del,1)+L(" min"," мин"),CR,"middle",30);
   setRd(host,"cA",f2(del,1)+L(" min"," мин"));setRd(host,"cB",f2((dist-dmin)/(2*R1)*2.84e8,0).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" km");setRd(host,"cC","2,84·10¹¹ m / 1320 s ≈ 2,15·10⁸ m/s");
  }else{
   st.ang+=st.nu*2*Math.PI*dt*.08;var c=3e8,T=2*st.l*1000/c,turn=st.nu*T*st.N,frac=turn%1,blocked=frac>.25&&frac<.75,cx=200,cy=300,R=110;
   t+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#475569" stroke="'+tc+'" stroke-width="3"/>';
   for(var k=0;k<36;k++){var a=st.ang+k/36*Math.PI*2;t+='<path d="M'+(cx+Math.cos(a)*R).toFixed(1)+' '+(cy+Math.sin(a)*R).toFixed(1)+'L'+(cx+Math.cos(a+.06)*(R+22)).toFixed(1)+' '+(cy+Math.sin(a+.06)*(R+22)).toFixed(1)+'L'+(cx+Math.cos(a+.1)*(R+22)).toFixed(1)+' '+(cy+Math.sin(a+.1)*(R+22)).toFixed(1)+'L'+(cx+Math.cos(a+.16)*R).toFixed(1)+' '+(cy+Math.sin(a+.16)*R).toFixed(1)+'" fill="#64748b" stroke="'+tc+'" stroke-width="1.5"/>'}
   t+='<rect x="60" y="'+(cy-R-60)+'" width="40" height="30" fill="'+CE+'"/>'+lab(80,cy-R-70,"S",CE,"middle",24);
   t+=arr(100,cy-R-45,cx,cy-R-45,RAY,5)+ray(cx,cy-R-45,cx,cy-R-10,RAY,5);
   t+=arr(cx,cy-R-10,900,cy-R-10,RAY,5)+'<rect x="900" y="'+(cy-R-60)+'" width="16" height="100" fill="#cbd5e1"/>'+lab(908,cy-R+80,L("ko‘zgu","зеркало"),mut,"middle",20)+lab(560,cy-R-30,"l = 8,6 km",mut,"middle",22);
   if(!blocked)t+=arr(900,cy-R+5,cx+20,cy-R+5,RAY,3);
   t+='<circle cx="'+cx+'" cy="'+(cy+R+120)+'" r="34" fill="none" stroke="'+tc+'" stroke-width="4"/><circle cx="'+cx+'" cy="'+(cy+R+120)+'" r="12" fill="'+tc+'"/>'+lab(cx+50,cy+R+128,L("kuzatuvchi","наблюдатель"),tc,null,22);
   if(!blocked)t+=ray(cx+20,cy-R+5,cx,cy+R+86,RAY,2,"6 6");
   var cc=4*st.N*st.l*1000*st.nu;t+=lab(600,500,blocked?L("nur ko‘rinmaydi!","луч не виден!"):L("nur ko‘rinadi","луч виден"),blocked?CR:CG,"middle",34)+lab(600,560,"ν = "+f2(st.nu,2)+" s⁻¹, N = 720",tc,"middle",24);
   setRd(host,"cA",blocked?L("tishga urildi","перекрыт зубцом"):L("ko‘rinadi","виден"));setRd(host,"cB",f2(T*1e6,1)+" μs");setRd(host,"cC",st.nu>0?f2(cc/1e3,0).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" km/s":"—");
  }
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 2. Qaytish, sinish, to‘la ichki qaytish ---------- */
S.ray=function(host,cfg){
 var st={mode:cfg.mode||0,a:cfg.a||40,m1:cfg.m1==null?0:cfg.m1,m2:cfg.m2==null?2:cfg.m2,rough:0,t:0};
 var sv=shell(host,chips("rm",[L("Qaytish","Отражение"),L("Sinish","Преломление"),L("To‘la ichki qaytish","Полное внутр. отражение")],st.mode)+slider("ra",L("Tushish burchagi","Угол падения")+" α",0,89,1,st.a,"°")+'<div id="rX"></div><div class="rd" id="rRd"></div><p class="note" id="rN"></p>',"rsv16");
 function ui(){var h="",r="",n="";
  if(st.mode===0){h=chips("rr",[L("Silliq (ko‘zgu)","Гладкая (зеркало)"),L("G‘adir-budur","Шероховатая")],st.rough);r=rd(L("Qaytish burchagi","Угол отражения")+" γ","rA",1)+rd(L("Qaytish turi","Вид отражения"),"rB");
   n=L("<b>Qaytish qonuni:</b> 1) tushgan nur, qaytgan nur va tushish nuqtasiga o‘tkazilgan perpendikular bir tekislikda yotadi; 2) qaytish burchagi γ tushish burchagi α ga teng. G‘adir-budur sirtdan yorug‘lik <b>diffuz</b> (tarqoq) qaytadi.","<b>Закон отражения:</b> 1) падающий луч, отражённый луч и перпендикуляр в точке падения лежат в одной плоскости; 2) угол отражения γ равен углу падения α. От шероховатой поверхности свет отражается <b>диффузно</b> (рассеянно).")}
  else if(st.mode===1){h='<label class="note">'+L("1-muhit","1-я среда")+'</label>'+chips("r1",MED.map(function(m){return m.n}),st.m1)+'<label class="note">'+L("2-muhit","2-я среда")+'</label>'+chips("r2",MED.map(function(m){return m.n}),st.m2);r=rd(L("Sinish burchagi","Угол преломления")+" β","rA",1)+rd("sin α / sin β","rB")+rd("n₂₁ = n₂/n₁","rC");
   n=L("<b>Sinish qonuni:</b> 1) tushgan nur, singan nur va perpendikular bir tekislikda yotadi; 2) sin α / sin β = n₂₁ — ikki muhit uchun o‘zgarmas. Optik zichroq muhitga o‘tganda nur perpendikularga yaqinlashadi.","<b>Закон преломления:</b> 1) падающий луч, преломлённый луч и перпендикуляр лежат в одной плоскости; 2) sin α / sin β = n₂₁ — постоянная для двух сред. При переходе в оптически более плотную среду луч приближается к перпендикуляру.")}
  else{h=chips("r1",[L("Suv → havo","Вода → воздух"),L("Shisha → havo","Стекло → воздух"),L("Olmos → havo","Алмаз → воздух")],Math.max(0,st.m1-1));r=rd(L("Chegaraviy burchak","Предельный угол")+" α₀","rA",1)+rd(L("Holat","Состояние"),"rB");
   n=L("Nur optik zichroq muhitdan siyrakroq muhitga o‘tganda, tushish burchagi <b>chegaraviy burchak</b> α₀ dan katta bo‘lsa, nur ikkinchi muhitga o‘tmaydi — <b>to‘la qaytadi</b>: sin α₀ = 1/n. Shisha tola (svetovod) shu hodisaga asoslangan.","Когда луч идёт из оптически более плотной среды в менее плотную и угол падения больше <b>предельного угла</b> α₀, луч во вторую среду не проходит — <b>полностью отражается</b>: sin α₀ = 1/n. На этом основан световод.");if(st.m1<1)st.m1=1}
  $("#rX",host).innerHTML=h;$("#rRd",host).innerHTML=r;$("#rN",host).innerHTML=n;
  bindC(host,"rr",function(i){st.rough=i});bindC(host,"r1",function(i){st.m1=st.mode===2?i+1:i});bindC(host,"r2",function(i){st.m2=i})}
 bindC(host,"rm",function(i){st.mode=i;if(i===2){st.m1=1;st.a=50}else if(i===1){st.m1=0;st.m2=2}ui();var s=$("#ra",host);s.value=st.a;$("#raV",host).textContent=st.a+" °"});
 bindS(host,"ra","°",function(v){st.a=v});ui();
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),cx=500,cy=380,Rl=300,a=st.a*Math.PI/180;st.t+=dt;
  var top,bot;if(st.mode===0){top=null;bot=null}else if(st.mode===1){top=MED[st.m1];bot=MED[st.m2]}else{top=MED[st.m1];bot=MED[0]}
  if(st.mode===0){t+='<rect x="100" y="'+cy+'" width="800" height="40" fill="#cbd5e1"/>';if(st.rough)for(var k=0;k<40;k++)t+='<path d="M'+(100+k*20)+' '+cy+'l10 -10l10 10" fill="#cbd5e1"/>'}
  else{t+='<rect x="0" y="0" width="1000" height="'+cy+'" fill="'+(top.k>1?CB:"none")+'" fill-opacity="'+(top.k>1?(top.k-1)*.35:0)+'"/><rect x="0" y="'+cy+'" width="1000" height="'+(700-cy)+'" fill="'+(bot.k>1?CB:"none")+'" fill-opacity="'+(bot.k>1?(bot.k-1)*.35:0)+'"/><path d="M0 '+cy+'H1000" stroke="'+tc+'" stroke-width="3"/>'+lab(40,60,top.n+" (n = "+top.k+")",tc,null,24)+lab(40,cy+50,bot.n+" (n = "+bot.k+")",tc,null,24)}
  t+=ray(cx,cy-320,cx,cy+300,mut,2,"8 8");
  var sx=cx-Rl*Math.sin(a),sy=cy-Rl*Math.cos(a);t+=arr(sx,sy,cx,cy,RAY,5);
  t+='<path d="M'+cx+' '+(cy-80)+'A80 80 0 0 0 '+(cx-80*Math.sin(a)).toFixed(1)+' '+(cy-80*Math.cos(a)).toFixed(1)+'" fill="none" stroke="'+CE+'" stroke-width="3"/>'+lab(cx-60*Math.sin(a/2)-20,cy-100*Math.cos(a/2),"α",CE,"end",28);
  if(st.mode===0){
   if(!st.rough){t+=arr(cx,cy,cx+Rl*Math.sin(a),cy-Rl*Math.cos(a),RAY,5)+'<path d="M'+cx+' '+(cy-90)+'A90 90 0 0 1 '+(cx+90*Math.sin(a)).toFixed(1)+' '+(cy-90*Math.cos(a)).toFixed(1)+'" fill="none" stroke="'+CG+'" stroke-width="3"/>'+lab(cx+70*Math.sin(a/2)+20,cy-110*Math.cos(a/2),"γ",CG,null,28)}
   else for(var k=0;k<9;k++){var b=(-70+k*17.5+Math.sin(st.t*3+k)*4)*Math.PI/180;t+=arr(cx,cy,cx+220*Math.sin(b),cy-220*Math.cos(b),RAY,2)}
   setRd(host,"rA",st.rough?"—":st.a+"°");setRd(host,"rB",st.rough?L("diffuz (tarqoq)","диффузное (рассеянное)"):L("ko‘zgusimon","зеркальное"));
  }else{
   var n1=top.k,n2=bot.k,sb=n1*Math.sin(a)/n2,R0=Math.pow((n1-n2)/(n1+n2),2);
   if(sb<=1){var b=Math.asin(sb);var refl=R0+(1-R0)*Math.pow(1-Math.cos(a),5);t+=arr(cx,cy,cx+Rl*Math.sin(b),cy+Rl*Math.cos(b),RAY,5)+'<path d="M'+cx+' '+(cy+90)+'A90 90 0 0 0 '+(cx+90*Math.sin(b)).toFixed(1)+' '+(cy+90*Math.cos(b)).toFixed(1)+'" fill="none" stroke="'+CG+'" stroke-width="3"/>'+lab(cx+70*Math.sin(b/2)+16,cy+120*Math.cos(b/2),"β",CG,null,28);
    t+=ray(cx,cy,cx+Rl*Math.sin(a),cy-Rl*Math.cos(a),RAY,Math.max(1,refl*8));
    setRd(host,"rA",f2(b*180/Math.PI,1)+"°");if(st.mode===1){setRd(host,"rB",st.a>0?f2(Math.sin(a)/Math.sin(b),2):"—");setRd(host,"rC",f2(n2/n1,2))}
    else{setRd(host,"rA",f2(Math.asin(1/n1)*180/Math.PI,1)+"°");setRd(host,"rB",L("nur sinib chiqadi","луч преломляется"))}}
   else{t+=arr(cx,cy,cx+Rl*Math.sin(a),cy-Rl*Math.cos(a),RAY,6)+lab(cx+160,cy-200,L("to‘la qaytish!","полное отражение!"),CR,null,30);
    setRd(host,"rA",f2(Math.asin(1/n1)*180/Math.PI,1)+"°");setRd(host,"rB",L("to‘la ichki qaytish","полное внутр. отражение"))}
   if(st.mode===1&&sb>1){setRd(host,"rA","—");setRd(host,"rB","—");setRd(host,"rC",f2(n2/n1,2))}
  }
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 3. Yupqa linza ---------- */
S.lens=function(host,cfg){
 var st={kind:cfg.kind||0,F:cfg.F||12,d:cfg.d||30,h:cfg.h||6,dev:cfg.dev==null?-1:cfg.dev};
 var DEV=[{n:L("Lupa","Лупа"),d:.6,k:0},{n:L("Fotoapparat","Фотоаппарат"),d:3.5,k:0},{n:L("Proyektor","Проектор"),d:1.3,k:0}];
 var sv=shell(host,chips("lk",[L("Yig‘uvchi","Собирающая"),L("Sochuvchi","Рассеивающая")],st.kind)+slider("lF",L("Fokus masofasi","Фокусное расстояние")+" F",5,25,1,st.F,"cm")+slider("ld",L("Buyumgacha masofa","Расстояние до предмета")+" d",2,80,1,st.d,"cm")+
  '<div class="chips" id="lDev">'+DEV.map(function(x,i){return '<button data-ldv="'+i+'">'+x.n+'</button>'}).join("")+'</div><div class="rd">'+rd(L("Tasvirgacha masofa","Расстояние до изображения")+" f","lf",1)+rd(L("Kattalashtirish","Увеличение")+" K = f/d","lG")+rd(L("Tasvir","Изображение"),"lT")+rd(L("Optik kuch","Оптическая сила")+" D = 1/F","lD")+'</div><p class="note">'+L("Yupqa linza formulasi: <b>1/F = 1/d + 1/f</b>. Tasvirni yasash uchun ikki nur yetarli: bosh optik o‘qqa parallel nur sinib fokusdan o‘tadi; optik markazdan o‘tgan nur sinmaydi. Sochuvchi linzada F, f — manfiy (mavhum).","Формула тонкой линзы: <b>1/F = 1/d + 1/f</b>. Для построения достаточно двух лучей: луч, параллельный главной оптической оси, после преломления проходит через фокус; луч через оптический центр не преломляется. У рассеивающей линзы F и f отрицательны (мнимые).")+'</p>',"lsv16");
 bindC(host,"lk",function(i){st.kind=i});bindS(host,"lF","cm",function(v){st.F=v});bindS(host,"ld","cm",function(v){st.d=v});
 $$("[data-ldv]",host).forEach(function(b){b.onclick=function(){var D=DEV[+b.dataset.ldv];st.kind=0;st.d=Math.round(st.F*D.d);var s=$("#ld",host);s.value=st.d;$("#ldV",host).textContent=st.d+" cm";$$("[data-lk]",host).forEach(function(x){x.classList.toggle("on",+x.dataset.lk===0)})}});
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),ox=500,oy=360,sc=Math.max(5,Math.min(16,460/Math.max(st.d,2*st.F))),Fs=(st.kind?-1:1)*st.F;
  var f=1/(1/Fs-1/st.d),G=f/st.d,real=f>0;
  t+=ray(20,oy,980,oy,mut,2);t+=st.kind?'<path d="M'+ox+' 120L'+(ox-14)+' 104H'+(ox+14)+'ZM'+ox+' 600L'+(ox-14)+' 616H'+(ox+14)+'Z" fill="'+CB+'"/>':'<path d="M'+ox+' 120L'+(ox-14)+' 136H'+(ox+14)+'ZM'+ox+' 600L'+(ox-14)+' 584H'+(ox+14)+'Z" fill="'+CB+'"/>';
  t+='<path d="M'+ox+' 120V600" stroke="'+CB+'" stroke-width="6"/>';
  [-1,1,-2,2].forEach(function(k){var x=ox+k*st.F*sc;if(x>10&&x<990)t+='<circle cx="'+x+'" cy="'+oy+'" r="7" fill="'+CE+'"/>'+lab(x,oy+34,(Math.abs(k)===2?"2F":"F"),CE,"middle",22)});
  var bx=ox-st.d*sc,bh=80;t+=bx>5?'<path d="M'+bx+' '+oy+'V'+(oy-bh)+'" stroke="'+CG+'" stroke-width="7"/><path d="M'+bx+' '+(oy-bh-16)+'l-12 20h24z" fill="'+CG+'"/>':"";
  var ix=ox+f*sc,ih=G*bh;
  /* nurlar */var topY=oy-bh;
  t+=ray(bx,topY,ox,topY,RAY,3);
  if(!st.kind){var sl=(oy-topY)/(st.F*sc);t+=ray(ox,topY,ox+600,topY+sl*600,RAY,3);if(!real)t+=ray(ox,topY,ox-600,topY-sl*600,RAY,2,"8 8")}
  else{var sl2=(topY-oy)/(st.F*sc);t+=ray(ox,topY,ox+600,topY+sl2*600,RAY,3)+ray(ox,topY,ox-st.F*sc,oy,RAY,2,"8 8")}
  var s2=(oy-topY)/(ox-bx);t+=ray(bx,topY,ox+500,topY+s2*(500+ox-bx),RAY,3);if(!real)t+=ray(bx,topY,ox+f*sc,oy+ih*1,RAY,2,"8 8");
  if(isFinite(f)&&Math.abs(f)<200){t+='<path d="M'+ix.toFixed(1)+' '+oy+'V'+(oy+ih).toFixed(1)+'" stroke="'+CR+'" stroke-width="7"'+(real?'':' stroke-dasharray="10 8"')+'/>'+lab(ix,oy+ih+(ih>0?40:-20),real?L("haqiqiy","действит."):L("mavhum","мнимое"),CR,"middle",22)}
  setRd(host,"lf",isFinite(f)&&Math.abs(f)<1000?f2(f,1)+" cm":"∞");setRd(host,"lG",isFinite(G)&&Math.abs(G)<1000?f2(Math.abs(G),2):"∞");
  setRd(host,"lT",!isFinite(f)||Math.abs(f)>1000?L("tasvir yo‘q (d = F)","нет изображения (d = F)"):(real?L("haqiqiy, teskari, ","действит., перевёрнутое, "):L("mavhum, to‘g‘ri, ","мнимое, прямое, "))+(Math.abs(G)>1.01?L("kattalashgan","увеличенное"):Math.abs(G)<.99?L("kichraygan","уменьшенное"):L("teng","равное")));
  setRd(host,"lD",f2(100/Fs,1)+" dptr");
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 4. Ko‘z ---------- */
S.eye=function(host,cfg){
 var st={def:cfg.def||0,d:cfg.d||200,glass:0};
 var sv=shell(host,chips("ed",[L("Normal ko‘z","Нормальный глаз"),L("Yaqindan ko‘ruvchi (miopiya)","Близорукость (миопия)"),L("Uzoqdan ko‘ruvchi (gipermetropiya)","Дальнозоркость")],st.def)+slider("eD",L("Buyumgacha masofa","Расстояние до предмета"),10,600,5,st.d,"cm")+chips("eg",[L("Ko‘zoynaksiz","Без очков"),L("Ko‘zoynak bilan","В очках")],0)+
  '<div class="rd">'+rd(L("Tasvir to‘r pardada?","Изображение на сетчатке?"),"eA",1)+rd(L("Gavhar optik kuchi","Оптическая сила хрусталика"),"eB")+rd(L("Kerakli ko‘zoynak","Нужные очки"),"eC")+'</div><p class="note">'+L("Ko‘z gavhari — yig‘uvchi linza. Buyumga qarab, mushaklar gavhar egriligini o‘zgartiradi — <b>akkomodatsiya</b>. Normal ko‘z uchun eng yaxshi ko‘rish masofasi 25 cm. Yaqindan ko‘ruvchi ko‘zda tasvir to‘r parda oldida — <b>sochuvchi</b> linzali ko‘zoynak; uzoqdan ko‘ruvchida to‘r parda orqasida — <b>yig‘uvchi</b> linzali ko‘zoynak.","Хрусталик — собирающая линза. Глядя на предмет, мышцы меняют кривизну хрусталика — <b>аккомодация</b>. Расстояние наилучшего зрения нормального глаза — 25 см. У близорукого глаза изображение перед сетчаткой — очки с <b>рассеивающими</b> линзами; у дальнозоркого — за сетчаткой — очки с <b>собирающими</b> линзами.")+'</p>',"esv16");
 bindC(host,"ed",function(i){st.def=i});bindS(host,"eD","cm",function(v){st.d=v});bindC(host,"eg",function(i){st.glass=i});
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),ex=620,ey=350,L0=2.4;/* cm: ko‘z uzunligi */
  var near=[10,25,60][st.def]?[10,10,10][st.def]:10,far=[1e9,80,1e9][st.def],nearP=[10,10,60][st.def];
  var dEff=st.d,glassD=[0,-1/(far/100),1/(.25)-1/(nearP/100)][st.def];
  if(st.glass&&st.def){var Fg=1/glassD*100;var img=1/(1/Fg-1/st.d);dEff=Math.abs(img)}
  var acc=dEff>=nearP&&dEff<=far;var D0=100/L0,Dneed=D0+100/dEff,Dmax=D0+100/nearP,Dmin=D0+100/far,Dlens=Math.max(Dmin,Math.min(Dmax,Dneed));
  var fimg=1/(Dlens/100-1/dEff);/* cm */var off=(fimg-L0)*90;
  t+='<ellipse cx="'+ex+'" cy="'+ey+'" rx="230" ry="200" fill="#f8fafc" fill-opacity=".1" stroke="'+tc+'" stroke-width="5"/><path d="M'+(ex+170)+' '+(ey-130)+'A230 200 0 0 1 '+(ex+170)+' '+(ey+130)+'" stroke="'+CR+'" stroke-width="12" fill="none"/>'+lab(ex+240,ey-140,L("to‘r parda","сетчатка"),CR,null,20);
  var lw=30+(Dlens-D0)*1.2;t+='<ellipse cx="'+(ex-160)+'" cy="'+ey+'" rx="'+Math.max(14,Math.min(46,lw/2)).toFixed(1)+'" ry="70" fill="'+CB+'" fill-opacity=".6" stroke="'+tc+'" stroke-width="3"/>'+lab(ex-160,ey-90,L("gavhar","хрусталик"),CB,"middle",20);
  var sx=Math.max(20,ex-160-Math.min(380,dEff*1.3)),fx=ex-160+(340+off);
  t+='<path d="M'+sx+' '+ey+'V'+(ey-60)+'" stroke="'+CG+'" stroke-width="6"/>';
  t+=ray(sx,ey-60,ex-160,ey-30,RAY,3)+ray(sx,ey-60,ex-160,ey+30,RAY,3)+ray(ex-160,ey-30,fx,ey,RAY,3)+ray(ex-160,ey+30,fx,ey,RAY,3);
  if(fx<ex+180)t+=ray(fx,ey,ex+190,ey+(ex+190-fx)*.18,RAY,2,"6 6")+ray(fx,ey,ex+190,ey-(ex+190-fx)*.18,RAY,2,"6 6");
  t+='<circle cx="'+fx.toFixed(1)+'" cy="'+ey+'" r="8" fill="'+(Math.abs(off)<8?CG:CR)+'"/>';
  if(st.glass&&st.def){var gx=ex-300;t+='<path d="M'+gx+' 220V480" stroke="'+CP+'" stroke-width="10"/>'+lab(gx,200,st.def===1?L("sochuvchi","рассеивающая"):L("yig‘uvchi","собирающая"),CP,"middle",20)}
  var ok=Math.abs(off)<8;setRd(host,"eA",ok?L("ha — aniq ko‘rinadi","да — видно чётко"):(off<0?L("yo‘q — oldida (xira)","нет — перед ней (размыто)"):L("yo‘q — orqasida (xira)","нет — за ней (размыто)")));
  setRd(host,"eB",f2(Dlens,1)+" dptr");setRd(host,"eC",st.def===0?L("kerak emas","не нужны"):f2(glassD,1)+" dptr");
  sv.innerHTML=t}
 return loop(draw)};

/* ---------- 5. Quyosh energiyasi ---------- */
S.solar=function(host,cfg){
 var st={mode:cfg.mode||0,h:cfg.h||50,tilt:cfg.tilt||40,S:cfg.S||2,eta:cfg.eta||18,t:0};
 var sv=shell(host,chips("sm",[L("Quyosh paneli","Солнечная панель"),L("Quyosh kollektori","Солнечный коллектор")],st.mode)+slider("sh",L("Quyosh balandligi","Высота Солнца"),5,90,1,st.h,"°")+slider("st",L("Panel qiyaligi","Наклон панели"),0,90,1,st.tilt,"°")+slider("sS",L("Yuza","Площадь")+" S",.5,10,.5,st.S,"m²")+slider("se",L("FIK","КПД")+" η",5,60,1,st.eta,"%")+
  '<div class="rd">'+rd(L("Nur tushish burchagi","Угол падения лучей"),"sA")+rd(L("Tushayotgan quvvat","Падающая мощность"),"sB")+rd(L("Foydali quvvat","Полезная мощность"),"sC",1)+'</div><p class="note">'+L("Yer sirtiga tik tushgan quyosh nurlari 1 m² ga ~1000 W quvvat beradi. Panel nurga perpendikular bo‘lganda energiya eng ko‘p olinadi: P = I·S·cos α. Fotoelement yorug‘likni bevosita elektrga (FIK 15–25 %), kollektor esa issiqlikka aylantiradi (suv isitish, FIK 40–60 %).","Солнечные лучи, падающие перпендикулярно, дают ~1000 Вт на 1 м². Больше всего энергии панель получает, когда перпендикулярна лучам: P = I·S·cos α. Фотоэлемент превращает свет прямо в электричество (КПД 15–25 %), коллектор — в теплоту (нагрев воды, КПД 40–60 %).")+'</p>',"ssv16");
 bindC(host,"sm",function(i){st.mode=i});["sh","st","sS","se"].forEach(function(id,k){bindS(host,id,["°","°","m²","%"][k],function(v){st[["h","tilt","S","eta"][k]]=v})});
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg();st.t+=dt;
  var hs=st.h*Math.PI/180,sunx=500-Math.cos(hs)*420,suny=620-Math.sin(hs)*520;
  t+='<rect x="0" y="620" width="1000" height="80" fill="#65a30d" fill-opacity=".5"/><circle cx="'+sunx.toFixed(0)+'" cy="'+suny.toFixed(0)+'" r="44" fill="'+CE+'"/>';
  var px=520,py=560,tl=st.tilt*Math.PI/180,pw=200,dx=Math.cos(hs),dy=-Math.sin(hs);
  var cosA=Math.max(0,Math.sin(tl+hs));
  for(var k=0;k<6;k++){var u=(k+.5)/6,tx=px+pw*u*Math.cos(tl),ty=py-pw*u*Math.sin(tl);t+=ray(tx-600*dx,ty+600*dy,tx,ty,RAY,2,"10 8")}
  var col=st.mode?"#b45309":"#1e3a8a";t+='<path d="M'+px+' '+py+'L'+(px+pw*Math.cos(tl)).toFixed(1)+' '+(py-pw*Math.sin(tl)).toFixed(1)+'" stroke="'+col+'" stroke-width="18"/><path d="M'+px+' '+py+'V620" stroke="'+mut+'" stroke-width="6"/>';
  if(st.mode)t+='<rect x="760" y="420" width="120" height="180" rx="12" fill="'+CR+'" fill-opacity=".5" stroke="'+tc+'" stroke-width="3"/>'+lab(820,410,L("bak","бак"),tc,"middle",20)+ray(px,py-10,760,500,CR,5);
  else t+='<rect x="780" y="500" width="100" height="60" rx="8" fill="#334155" stroke="'+tc+'" stroke-width="3"/>'+lab(830,540,"⚡",CE,"middle",30)+ray(px,py-10,780,530,CE,4);
  var P=1000*st.S*cosA,Pf=P*st.eta/100;
  setRd(host,"sA",f2(Math.acos(Math.min(1,cosA))*180/Math.PI,0)+"°");setRd(host,"sB",f2(P,0)+" W");setRd(host,"sC",f2(Pf,0)+" W");
  t+=lab(500,60,L("Foydali quvvat: ","Полезная мощность: ")+f2(Pf,0)+" W",CG,"middle",32);
  sv.innerHTML=t}
 return loop(draw)};
})();
