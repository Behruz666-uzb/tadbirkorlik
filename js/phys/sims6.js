/* =========================================================
   Fizika simulyatorlari (6-qism) — VII bob: magnit maydon va elektromagnit induksiya
     bfield   — to‘g‘ri tok, aylanma o‘ram va solenoid maydoni (kompaslar, parma qoidasi)
     ampere   — Amper kuchi: relsdagi o‘tkazgich, ikki parallel tok, ramka momenti
     lorentz  — zaryadli zarraning magnit maydondagi aylanma harakati
     motor    — o‘zgarmas tok elektr dvigateli (kollektor va cho‘tkalar)
     induct   — elektromagnit induksiya: magnit va g‘altak, harakatlanuvchi o‘tkazgich, generator, ikki g‘altak
     selfind  — o‘zinduksiya (ikki lampa tajribasi) va moddalarning magnit xossalari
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
var CP="#fb7185",CN="#60a5fa",CE="#fbbf24",CV="#22d3ee",CG="#4ade80",CR="#ef4444",CB="#3b82f6";
var MU0=4*Math.PI*1e-7;
function dotX(x,y,out,col,r){r=r||12;return out?'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="3.5" fill="'+col+'"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="3"/><path d="M'+(x-r*.6)+' '+(y-r*.6)+'L'+(x+r*.6)+' '+(y+r*.6)+'M'+(x+r*.6)+' '+(y-r*.6)+'L'+(x-r*.6)+' '+(y+r*.6)+'" stroke="'+col+'" stroke-width="3"/>'}
function compass(x,y,ang,s){s=s||1;return '<g transform="translate('+x+' '+y+') rotate('+(ang*180/Math.PI).toFixed(1)+')"><circle r="'+(17*s)+'" fill="'+css("--panel")+'" stroke="'+css("--line2")+'" stroke-width="2"/><path d="M'+(15*s)+' 0L0 '+(-4*s)+'V'+(4*s)+'Z" fill="'+CR+'"/><path d="M'+(-15*s)+' 0L0 '+(-4*s)+'V'+(4*s)+'Z" fill="#cbd5e1"/></g>'}
function bgrid(sign,col){var t="";for(var x=80;x<1000;x+=110)for(var y=70;y<700;y+=110)t+=sign>0?'<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="'+col+'" opacity=".5"/>':'<path d="M'+(x-6)+' '+(y-6)+'l12 12m0 -12l-12 12" stroke="'+col+'" stroke-width="2.5" opacity=".5"/>';return t}

/* =========================================================
   1) TOKLI O‘TKAZGICHLARNING MAGNIT MAYDONI
   ========================================================= */
S.bfield=function(host,cfg){
 var st={mode:cfg.mode||0,I:cfg.I||5,dir:1,N:cfg.N||200,R:cfg.R||5,probe:{x:700,y:250},drag:false,t:0};
 var sv=shell(host,chips("bm",[L("To‘g‘ri o‘tkazgich","Прямой проводник"),L("Aylanma o‘ram","Круговой виток"),L("Solenoid (g‘altak)","Соленоид (катушка)")],st.mode)+
  slider("bI",L("Tok kuchi","Сила тока")+" I",1,30,1,st.I,"A")+'<div id="bX"></div>'+
  '<div class="chips"><button id="bD">⇄ '+L("Tok yo‘nalishini almashtirish","Сменить направление тока")+'</button></div>'+
  '<div class="rd">'+rd(L("Magnit induksiya","Магнитная индукция")+" B","bB",1)+rd(L("Formula","Формула"),"bF")+'</div><p class="note" id="bN"></p>','bsv');
 function extra(){$("#bX",host).innerHTML=st.mode===1?slider("bR",L("O‘ram radiusi","Радиус витка")+" R",1,20,1,st.R,"cm"):st.mode===2?slider("bNN",L("O‘ramlar soni (1 m da)","Число витков (на 1 м)")+" n",50,2000,50,st.N,""):"";
  if(st.mode===1)bindS(host,"bR","cm",function(v){st.R=v});if(st.mode===2)bindS(host,"bNN","",function(v){st.N=v});
  $("#bN",host).innerHTML=[L("Parma qoidasi: parma uchi tok yo‘nalishida ilgarilasa, dastasining aylanishi induksiya chiziqlari yo‘nalishini ko‘rsatadi. Sariq kompasni sudrang.","Правило буравчика: если острие буравчика движется по току, вращение рукоятки показывает направление линий индукции. Перетащите жёлтый компас."),L("O‘ram markazida maydon o‘ram tekisligiga tik. O‘ng qo‘l qoidasi: barmoqlar tok bo‘ylab bukilsa, bosh barmoq B ni ko‘rsatadi.","В центре витка поле перпендикулярно плоскости витка. Правило правой руки: пальцы по току — большой палец показывает B."),L("Solenoid ichida maydon bir jinsli; tashqarisida u to‘g‘ri magnit maydoniga o‘xshaydi — uchlarida N va S qutblar hosil bo‘ladi.","Внутри соленоида поле однородно; снаружи оно похоже на поле полосового магнита — на концах образуются полюса N и S.")][st.mode]}
 function draw(){var tc=css("--text"),mc=css("--muted"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',B=0,F="";
  if(st.mode===0){var cx=500,cy=350;
   for(var r=70;r<420;r+=70){t+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+CB+'" stroke-width="2" opacity="'+(0.25+Math.min(.6,st.I/40))*(1-r/500)+'"/>';var a=st.t*.6;t+='<path d="M'+(cx+r)+' '+cy+'l-9 '+(st.dir>0?14:-14)+'h18z" fill="'+CB+'" transform="rotate('+(-45+r)+' '+cx+' '+cy+')"/>'}
   t+='<circle cx="'+cx+'" cy="'+cy+'" r="26" fill="#b45309" stroke="'+tc+'" stroke-width="3"/>'+dotX(cx,cy,st.dir>0,"#fff",14)+lab(cx+40,cy+70,"I = "+st.I+" A",CE,null,22);
   for(var gx=150;gx<900;gx+=140)for(var gy=110;gy<650;gy+=135){var dx=gx-cx,dy=gy-cy,d=Math.hypot(dx,dy);if(d<60)continue;var ang=Math.atan2(dy,dx)+(st.dir>0?-Math.PI/2:Math.PI/2);t+=compass(gx,gy,ang,.9)}
   var p=st.probe,dd=Math.max(30,Math.hypot(p.x-cx,p.y-cy)),rm=dd/1000;B=MU0*st.I/(2*Math.PI*rm);var ang2=Math.atan2(p.y-cy,p.x-cx)+(st.dir>0?-Math.PI/2:Math.PI/2);
   t+='<g data-pr="1" style="cursor:grab">'+compass(p.x,p.y,ang2,1.7).replace('fill="'+css("--panel")+'"','fill="#fde68a"')+'</g>'+lab(p.x+36,p.y-26,"r = "+num(+(rm*100).toFixed(1))+" cm",CE,null,20);F="B = μ₀I/(2πr)"}
  else if(st.mode===1){var R=80+st.R*12,cy2=360;t+='<ellipse cx="500" cy="'+cy2+'" rx="'+(R*.35)+'" ry="'+R+'" fill="none" stroke="#b45309" stroke-width="12"/>';
   for(var k=1;k<=4;k++){var w=R*(0.35+k*.55),h=R*(.25+k*.28);t+='<ellipse cx="500" cy="'+(cy2-R-h*0+0)+'" rx="0" ry="0"/>'}
   for(var k2=0;k2<5;k2++){var yy=cy2-R*0.7+k2*R*0.35,sp=Math.abs(k2-2);t+='<path d="M120 '+yy+'C 380 '+(yy+(yy-cy2)*0.2)+' 620 '+(yy+(yy-cy2)*0.2)+' 880 '+yy+'" fill="none" stroke="'+CB+'" stroke-width="'+(3-sp*.6)+'" opacity=".7"/>'}
   t+=arrow(st.dir>0?360:640,cy2,st.dir>0?660:340,cy2,CB,8)+lab(500,cy2-R-30,"B",CB,"middle",30);
   t+=dotX(500,cy2-R,st.dir>0,"#fff",11)+dotX(500,cy2+R,st.dir<0,"#fff",11);
   B=MU0*st.I/(2*st.R/100);F="B = μ₀I/(2R)"}
  else{var x0=260,x1=740,yc=350,n=Math.min(26,Math.round(st.N/80)+6);
   for(var k3=0;k3<7;k3++){var y=yc-120+k3*40;t+='<path d="M'+(x0-120)+' '+y+'H'+(x1+120)+'" stroke="'+CB+'" stroke-width="3" opacity=".75"/>';if(k3===0||k3===6)t+='<path d="M'+(x1+120)+' '+y+'C'+(x1+300)+' '+y+' '+(x1+300)+' '+(k3?y+180:y-180)+' 500 '+(k3?y+200:y-200)+'C'+(x0-300)+' '+(k3?y+180:y-180)+' '+(x0-300)+' '+y+' '+(x0-120)+' '+y+'" fill="none" stroke="'+CB+'" stroke-width="2" opacity=".45"/>'}
   t+=arrow(st.dir>0?430:570,yc,st.dir>0?600:400,yc,CB,9);
   for(var i=0;i<n;i++){var x=x0+i*(x1-x0)/(n-1);t+='<ellipse cx="'+x+'" cy="'+yc+'" rx="10" ry="150" fill="none" stroke="#b45309" stroke-width="7" opacity=".9"/>'}
   t+=lab(st.dir>0?x1+40:x0-70,yc-170,"N",CR,null,40)+lab(st.dir>0?x0-70:x1+40,yc-170,"S",CB,null,40);
   B=MU0*st.N*st.I;F="B = μ₀nI"}
  sv.innerHTML=t;setRd(host,"bB",sci(B*1000),"mT");setRd(host,"bF",F,"")}
 sv.addEventListener("pointerdown",function(e){if(e.target.closest("[data-pr]")){st.drag=true;sv.setPointerCapture(e.pointerId)}});
 sv.addEventListener("pointermove",function(e){if(!st.drag)return;var p=svgPt(sv,e);st.probe={x:Math.max(30,Math.min(970,p.x)),y:Math.max(30,Math.min(670,p.y))}});
 sv.addEventListener("pointerup",function(){st.drag=false});
 bindC(host,"bm",function(i){st.mode=i;extra()});bindS(host,"bI","A",function(v){st.I=v});$("#bD",host).onclick=function(){st.dir=-st.dir;U.tick()};
 extra();return loop(function(dt){st.t+=dt;draw()})};

/* =========================================================
   2) AMPER KUCHI: tokli o‘tkazgich, ikki tok, ramka
   ========================================================= */
S.ampere=function(host,cfg){
 var st={mode:cfg.mode||0,I:cfg.I||5,B:cfg.B||.5,l:cfg.l||20,a:cfg.a===undefined?90:cfg.a,dir:1,x:0,v:0,I2:cfg.I2||10,d:cfg.d||10,same:1,N:cfg.N||50,S:cfg.S||20,ph:0,w:0,work:0};
 var sv=shell(host,chips("am",[L("O‘tkazgich (relslarda)","Проводник (на рельсах)"),L("Ikki parallel tok","Два параллельных тока"),L("Ramka (aylantiruvchi moment)","Рамка (вращающий момент)")],st.mode)+
  '<div id="aX"></div><div class="chips"><button id="aD">⇄ '+L("Tokni teskari","Ток наоборот")+'</button><button id="aR">'+ic("reset")+'</button></div>'+
  '<div class="rd">'+rd(L("Kuch","Сила"),"aF",1)+rd(L("Qo‘shimcha","Дополнительно"),"aE")+'</div><p class="note" id="aN"></p>','asv');
 function ui(){var h="";if(st.mode===0)h=slider("aI","I",1,30,1,st.I,"A")+slider("aB","B",.1,1,.05,st.B,"T")+slider("aL","l",5,50,5,st.l,"cm")+slider("aA",L("B va I orasidagi burchak α","Угол α между B и I"),0,90,5,st.a,"°");
  else if(st.mode===1)h=slider("aI","I₁",1,50,1,st.I,"A")+slider("aI2","I₂",1,50,1,st.I2,"A")+slider("aDd",L("Oraliq","Расстояние")+" d",2,40,1,st.d,"cm")+'<div class="chips"><button id="aS" class="on">'+L("Bir tomonga / qarama-qarshi","Сонаправлены / противоположны")+'</button></div>';
  else h=slider("aI","I",.5,10,.5,st.I,"A")+slider("aB","B",.05,1,.05,st.B,"T")+slider("aN2",L("O‘ramlar","Витки")+" N",1,200,1,st.N,"")+slider("aS2","S",5,100,5,st.S,"cm²");
  $("#aX",host).innerHTML=h;
  [["aI","A","I"],["aB","T","B"],["aL","cm","l"],["aA","°","a"],["aI2","A","I2"],["aDd","cm","d"],["aN2","","N"],["aS2","cm²","S"]].forEach(function(q){if($("#"+q[0],host))bindS(host,q[0],q[1],function(v){st[q[2]]=v})});
  var sb=$("#aS",host);if(sb)sb.onclick=function(){st.same=-st.same;sb.classList.toggle("on",st.same>0)};
  $("#aN",host).innerHTML=[L("Chap qo‘l qoidasi: B chiziqlari kaftga kirsa, 4 barmoq tok bo‘ylab bo‘lsa, bosh barmoq Amper kuchini ko‘rsatadi. Kuch o‘tkazgichni relslar bo‘ylab suradi — magnit maydon ish bajaradi: A = F·Δx.","Правило левой руки: линии B входят в ладонь, 4 пальца по току — большой палец показывает силу Ампера. Сила катит проводник по рельсам — поле совершает работу: A = F·Δx."),L("Bir tomonga oqayotgan toklar tortishadi, qarama-qarshi toklar itarishadi. Bu hodisa asosida 1 amper ta’riflangan.","Сонаправленные токи притягиваются, противоположные — отталкиваются. На этом основано определение 1 ампера."),L("Ramkaning qarama-qarshi tomonlariga teng va qarama-qarshi kuchlar ta’sir qiladi — ular juft kuch hosil qilib ramkani aylantiradi. Elektr dvigatel va o‘lchov asboblari shu asosda ishlaydi.","На противоположные стороны рамки действуют равные противоположные силы — пара сил вращает рамку. На этом работают электродвигатели и стрелочные приборы.")][st.mode]}
 function draw(dt){var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';
  if(st.mode===0){var F=st.B*st.I*st.l/100*Math.sin(st.a*Math.PI/180)*st.dir;
   st.v+=F/0.05*dt*.15;st.v*=.98;st.x+=st.v*dt*60;if(st.x>330){st.x=330;st.v=0}if(st.x<-330){st.x=-330;st.v=0}st.work=Math.abs(F*st.x/1000);
   t+=bgrid(1,CB);t+='<rect x="60" y="200" width="880" height="16" fill="#94a3b8"/><rect x="60" y="484" width="880" height="16" fill="#94a3b8"/><path d="M60 208H30V492H60" fill="none" stroke="'+tc+'" stroke-width="4"/><rect x="10" y="320" width="40" height="60" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/>';
   var rx=500+st.x;t+='<rect x="'+(rx-14)+'" y="190" width="28" height="320" rx="6" fill="#d97706" stroke="'+tc+'" stroke-width="3"/>';
   t+=arrow(rx,st.dir>0?470:230,rx,st.dir>0?250:450,CE,5)+lab(rx+20,350,"I",CE,null,26);
   if(Math.abs(F)>.001)t+=arrow(rx,350,rx+Math.sign(F)*Math.min(200,40+Math.abs(F)*120),350,CP,9)+lab(rx+Math.sign(F)*Math.min(200,40+Math.abs(F)*120),330,"F",CP,"middle",28);
   t+=lab(80,100,"B ⊙ ("+L("bizga qarab","к нам")+")",CB,null,22)+lab(80,640,"α = "+st.a+"°",css("--muted"),null,22);
   sv.innerHTML=t;setRd(host,"aF",num(+Math.abs(F).toFixed(3)),"N");setRd(host,"aE",L("Ish A = FΔx ≈ ","Работа A = FΔx ≈ ")+num(+st.work.toFixed(4))+" J","")}
  else if(st.mode===1){var d=st.d/100,f=MU0*st.I*st.I2/(2*Math.PI*d),att=st.same>0,gap=120+st.d*8;
   var x1=500-gap/2,x2=500+gap/2;t+='<rect x="'+(x1-10)+'" y="80" width="20" height="540" fill="#d97706"/><rect x="'+(x2-10)+'" y="80" width="20" height="540" fill="#d97706"/>';
   t+=arrow(x1-40,560,x1-40,140,CE,5)+arrow(x2+40,att?560:140,x2+40,att?140:560,CE,5)+lab(x1-80,350,"I₁",CE,null,26)+lab(x2+55,350,"I₂",CE,null,26);
   for(var k=0;k<3;k++){var y=200+k*150,L2=Math.min(140,30+f*2e5);t+=arrow(x1,y,x1+(att?L2:-L2),y,CP,6)+arrow(x2,y,x2+(att?-L2:L2),y,CP,6)}
   t+=lab(500,660,att?L("Tortishadi","Притягиваются"):L("Itarishadi","Отталкиваются"),att?CG:CP,"middle",30)+lab(500,60,"d = "+st.d+" cm",css("--muted"),"middle",22);
   sv.innerHTML=t;setRd(host,"aF",sci(f),"N/m");setRd(host,"aE","F/l = μ₀I₁I₂/(2πd)","")}
  else{var M=st.N*st.I*st.B*st.S*1e-4;var tq=-M*Math.sin(st.ph)*st.dir;st.w+=tq*dt*60-st.w*.8*dt;st.ph+=st.w*dt;
   t+='<rect x="60" y="170" width="160" height="360" rx="20" fill="'+CR+'"/><rect x="780" y="170" width="160" height="360" rx="20" fill="'+CB+'"/>'+lab(140,365,"N",'#fff',"middle",60)+lab(860,365,"S",'#fff',"middle",60);
   for(var k4=0;k4<5;k4++)t+='<path d="M220 '+(220+k4*65)+'H780" stroke="'+css("--muted")+'" stroke-width="2" opacity=".5" stroke-dasharray="10 8"/>';
   var c=Math.cos(st.ph),hw=200*Math.abs(c)+6;t+='<rect x="'+(500-hw)+'" y="200" width="'+(2*hw)+'" height="300" fill="none" stroke="#d97706" stroke-width="12"/><line x1="500" y1="150" x2="500" y2="560" stroke="'+tc+'" stroke-width="4" stroke-dasharray="8 6"/>';
   var fl=Math.min(130,30+M*800);t+=arrow(500-hw,350,500-hw,350-fl*st.dir*Math.sign(c||1),CP,7)+arrow(500+hw,350,500+hw,350+fl*st.dir*Math.sign(c||1),CP,7);
   sv.innerHTML=t;setRd(host,"aF",num(+(M*1000).toFixed(3))+" mN·m",L(" (maks.)"," (макс.)"));setRd(host,"aE","M = NIBS·sinα","")}}
 bindC(host,"am",function(i){st.mode=i;st.x=0;st.v=0;st.ph=.6;st.w=0;ui()});$("#aD",host).onclick=function(){st.dir=-st.dir;U.tick()};$("#aR",host).onclick=function(){st.x=0;st.v=0;st.ph=.6;st.w=0};
 ui();return loop(function(dt){draw(dt)})};

/* =========================================================
   3) LORENS KUCHI: zaryadli zarra magnit maydonda
   ========================================================= */
S.lorentz=function(host,cfg){
 var P=[[L("Elektron","Электрон"),-1,9.1e-31,CV],[L("Proton","Протон"),1,1.67e-27,CP],[L("Alfa-zarra","Альфа-частица"),2,6.64e-27,CE]];
 var st={Rpx:150,p:cfg.p===undefined?1:cfg.p,v:cfg.v||2,B:cfg.B||.2,run:true,pos:{x:120,y:350},vel:{x:1,y:0},path:[],into:1,t:0};
 var sv=shell(host,chips("lp",P.map(function(p){return p[0]}),st.p)+slider("lv",L("Tezlik","Скорость")+" υ",.5,10,.5,st.v,"Mm/s")+slider("lB","B",.01,1,.01,st.B,"T")+
  '<div class="chips"><button id="lG" class="on">'+ic("play")+L("Uchirish","Запустить")+'</button><button id="lI">⊙/⊗ B</button></div>'+
  '<div class="rd">'+rd(L("Lorens kuchi","Сила Лоренца")+" F = |q|υB","lF")+rd(L("Radius","Радиус")+" R = mυ/(|q|B)","lR",1)+rd(L("Aylanish davri","Период обращения")+" T = 2πm/(|q|B)","lT")+'</div><p class="note">'+L("Lorens kuchi tezlikka doim tik — u tezlik kattaligini o‘zgartirmaydi, faqat yo‘nalishini buradi. Shuning uchun zarra aylana chizadi. Davr tezlikka bog‘liq emas — siklotron shunga asoslangan.","Сила Лоренца всегда перпендикулярна скорости — она не меняет величину скорости, а лишь поворачивает её. Поэтому частица движется по окружности. Период не зависит от скорости — на этом основан циклотрон.")+'</p>','lsv');
 function phys(){var p=P[st.p],q=Math.abs(p[1])*1.6e-19,v=st.v*1e6;return {R:p[2]*v/(q*st.B),T:2*Math.PI*p[2]/(q*st.B),F:q*v*st.B}}
 function reset(){st.pos={x:120,y:350};st.vel={x:1,y:0};st.path=[];st.t=0}
 function draw(){var tc=css("--text"),f=phys(),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>'+bgrid(st.into>0?-1:1,CB);
  var Rpx=Math.max(30,Math.min(600,Math.log10(f.R*1e4+1)*120));st.Rpx=Rpx;
  if(st.path.length>1)t+='<polyline points="'+st.path.map(function(q){return q.x.toFixed(1)+","+q.y.toFixed(1)}).join(" ")+'" fill="none" stroke="'+P[st.p][3]+'" stroke-width="3" opacity=".7"/>';
  var p=st.pos,c=P[st.p][3];t+=arrow(p.x,p.y,p.x+st.vel.x*80,p.y+st.vel.y*80,CG,5)+lab(p.x+st.vel.x*90,p.y+st.vel.y*90,"υ",CG,null,22);
  var sg=P[st.p][1]>0?1:-1,fx=-st.vel.y*sg*st.into,fy=st.vel.x*sg*st.into;t+=arrow(p.x,p.y,p.x+fx*70,p.y+fy*70,CP,5)+lab(p.x+fx*80,p.y+fy*80,"F",CP,null,22);
  t+='<circle cx="'+p.x+'" cy="'+p.y+'" r="14" fill="'+c+'"/><text x="'+p.x+'" y="'+(p.y+5)+'" text-anchor="middle" class="lbl" fill="#0b1020" style="font-size:16px">'+(P[st.p][1]>0?"+":"−")+'</text>';
  t+=lab(30,40,"B "+(st.into>0?L("⊗ bizdan","⊗ от нас"):L("⊙ bizga","⊙ к нам")),CB,null,22)+lab(30,680,L("Ekranda: radius logarifmik masshtabda","На экране: радиус в логарифмическом масштабе"),css("--muted"),null,16);
  sv.innerHTML=t;setRd(host,"lF",sci(f.F),"N");setRd(host,"lR",sci(f.R),"m");setRd(host,"lT",sci(f.T),"s")}
 function step(dt){if(!st.run)return;var sg=P[st.p][1]>0?1:-1,w=200/st.Rpx*sg*st.into,a=w*dt;var vx=st.vel.x,vy=st.vel.y;st.vel.x=vx*Math.cos(a)-vy*Math.sin(a);st.vel.y=vx*Math.sin(a)+vy*Math.cos(a);
  st.pos.x+=st.vel.x*200*dt;st.pos.y+=st.vel.y*200*dt;st.path.push({x:st.pos.x,y:st.pos.y});if(st.path.length>700)st.path.shift();if(st.pos.x<-50||st.pos.x>1050||st.pos.y<-50||st.pos.y>750)reset()}
 bindC(host,"lp",function(i){st.p=i;reset()});bindS(host,"lv","Mm/s",function(v){st.v=v;reset()});bindS(host,"lB","T",function(v){st.B=v;reset()});
 $("#lG",host).onclick=function(){reset();st.run=true};$("#lI",host).onclick=function(){st.into=-st.into;reset()};
 return loop(function(dt){step(dt);draw()})};

/* =========================================================
   4) O‘ZGARMAS TOK ELEKTR DVIGATELI
   ========================================================= */
S.motor=function(host,cfg){
 var st={U:cfg.U||6,B:cfg.B||.5,load:0,ph:.3,w:0,on:true,dir:1};
 var sv=shell(host,slider("mU",L("Kuchlanish","Напряжение")+" U",0,12,.5,st.U,"V")+slider("mB",L("Magnit induksiyasi","Магнитная индукция")+" B",.1,1,.05,st.B,"T")+slider("mL",L("Valdagi yuk","Нагрузка на валу"),0,100,5,0,"%")+
  '<div class="chips"><button id="mK" class="on">'+L("Kalit","Ключ")+'</button><button id="mD">⇄ '+L("Qutblarni almashtirish","Сменить полярность")+'</button></div>'+
  '<div class="rd">'+rd(L("Aylanish chastotasi","Частота вращения"),"mN",1)+rd(L("Tok","Ток"),"mI")+'</div><p class="note">'+L("Kollektor (yarim halqalar) va cho‘tkalar har yarim aylanishda ramkadagi tok yo‘nalishini almashtiradi — shu tufayli ramka doim bir tomonga aylanadi. Elektr energiya mexanik energiyaga aylanadi.","Коллектор (полукольца) и щётки каждые пол-оборота меняют направление тока в рамке — поэтому рамка всё время вращается в одну сторону. Электрическая энергия превращается в механическую.")+'</p>','msv');
 function draw(){var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',c=Math.cos(st.ph),s=Math.sin(st.ph);
  t+='<path d="M80 130H260V570H80Z" fill="'+CR+'"/><path d="M740 130H920V570H740Z" fill="'+CB+'"/>'+lab(170,365,"N","#fff","middle",64)+lab(830,365,"S","#fff","middle",64);
  for(var k=0;k<5;k++)t+='<path d="M260 '+(190+k*80)+'H740" stroke="'+css("--muted")+'" stroke-width="2" opacity=".35" stroke-dasharray="10 8"/>';
  var hw=190*c,dep=50*s;t+='<path d="M'+(500-hw)+' '+(190+dep*.3)+'L'+(500+hw)+' '+(190-dep*.3)+'L'+(500+hw)+' '+(470-dep*.3)+'L'+(500-hw)+' '+(470+dep*.3)+'Z" fill="none" stroke="#d97706" stroke-width="12" stroke-linejoin="round"/>';
  /* kollektor */var cr=34;t+='<g transform="translate(500 590) rotate('+(st.ph*57.3)+')"><path d="M0 -'+cr+'A'+cr+' '+cr+' 0 0 1 0 '+cr+'" fill="none" stroke="#f59e0b" stroke-width="14"/><path d="M0 '+cr+'A'+cr+' '+cr+' 0 0 1 0 -'+cr+'" fill="none" stroke="#a16207" stroke-width="14"/></g>';
  t+='<rect x="'+(500-cr-38)+'" y="575" width="30" height="30" fill="#334155"/><rect x="'+(500+cr+8)+'" y="575" width="30" height="30" fill="#334155"/><path d="M'+(500-cr-38)+' 590H380V660H620V590H'+(500+cr+38)+'" fill="none" stroke="'+tc+'" stroke-width="3"/><rect x="455" y="640" width="90" height="40" rx="8" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/>'+lab(500,668,num(st.U)+" V",CE,"middle",20);
  if(st.on&&st.U>0){var f=Math.min(110,20+st.B*st.U*12);t+=arrow(500-hw,260,500-hw,260-f*Math.sign(c||1)*st.dir,CP,7)+arrow(500+hw,400,500+hw,400+f*Math.sign(c||1)*st.dir,CP,7)}
  sv.innerHTML=t;setRd(host,"mN",num(+(Math.abs(st.w)/(2*Math.PI)).toFixed(1)),L("ayl/s","об/с"));setRd(host,"mI",num(+(st.on?Math.max(0,st.U-Math.abs(st.w)*st.B*.08)/2:0).toFixed(2)),"A")}
 function step(dt){var M=st.on?st.B*Math.max(0,st.U-Math.abs(st.w)*st.B*.08)*st.dir*Math.abs(Math.sin(st.ph)+.15):0;st.w+=(M*8-st.w*(.4+st.load/40))*dt;st.ph+=st.w*dt}
 bindS(host,"mU","V",function(v){st.U=v});bindS(host,"mB","T",function(v){st.B=v});bindS(host,"mL","%",function(v){st.load=v});
 $("#mK",host).onclick=function(){st.on=!st.on;this.classList.toggle("on",st.on);U.tick()};$("#mD",host).onclick=function(){st.dir=-st.dir};
 return loop(function(dt){step(dt);draw()})};

/* =========================================================
   5) ELEKTROMAGNIT INDUKSIYA: magnit va g‘altak, harakatlanuvchi o‘tkazgich, generator
   ========================================================= */
S.induct=function(host,cfg){
 var st={mode:cfg.mode||0,N:cfg.N||200,x:120,vx:0,drag:false,flip:1,ind:0,needle:0,B:cfg.B||.5,l:cfg.l||20,v:0,rx:200,f:cfg.f||1,ph:0,hist:[],core:0,U1:3,sw:0,coilIn:0};
 var sv=shell(host,chips("im",[L("Magnit va g‘altak","Магнит и катушка"),L("Harakatlanuvchi o‘tkazgich","Движущийся проводник"),L("Generator (aylanuvchi ramka)","Генератор (вращающаяся рамка)"),L("Ikki g‘altak","Две катушки")],st.mode)+
  '<div id="iX"></div><div class="rd">'+rd(L("Induksiya EYK","ЭДС индукции")+" ℰ","iE",1)+rd(L("Formula","Формула"),"iF")+'</div><p class="note" id="iN"></p>','isv');
 function ui(){var h="";if(st.mode===0)h=slider("iNN",L("O‘ramlar soni","Число витков")+" N",50,1000,50,st.N,"")+'<div class="chips"><button id="iFl">⇅ '+L("Magnitni aylantirish","Перевернуть магнит")+'</button></div>';
  else if(st.mode===1)h=slider("iB","B",.1,1,.05,st.B,"T")+slider("iL","l",5,50,5,st.l,"cm");
  else if(st.mode===2)h=slider("iB","B",.1,1,.05,st.B,"T")+slider("iFq",L("Aylanish chastotasi","Частота вращения"),0,5,.25,st.f,"Hz")+slider("iNN","N",10,500,10,st.N,"");
  else h=slider("iU1",L("1-g‘altakka kuchlanish","Напряжение на 1-й катушке"),3,12,3,st.U1,"V")+'<div class="chips"><button id="iSw">'+L("Kalit","Ключ")+'</button><button id="iIn">'+L("1-g‘altakni ichiga/tashqariga","1-ю катушку внутрь/наружу")+'</button><button id="iC">'+L("Temir o‘zak","Железный сердечник")+'</button></div>';
  $("#iX",host).innerHTML=h;[["iNN","","N"],["iB","T","B"],["iL","cm","l"],["iFq","Hz","f"],["iU1","V","U1"]].forEach(function(q){if($("#"+q[0],host))bindS(host,q[0],q[1],function(v){st[q[2]]=v})});
  var b=$("#iFl",host);if(b)b.onclick=function(){st.flip=-st.flip};var s1=$("#iSw",host);if(s1)s1.onclick=function(){st.sw=st.sw?0:1;s1.classList.toggle("on",!!st.sw);st.kick=(st.sw?1:-1)*st.coilIn};
  var s2=$("#iIn",host);if(s2)s2.onclick=function(){st.coilIn=st.coilIn?0:1;st.kick=(st.coilIn?1:-1)*st.sw};var s3=$("#iC",host);if(s3)s3.onclick=function(){st.core=st.core?0:1;s3.classList.toggle("on",!!st.core);st.kick=(st.core?1:-1)*st.sw*st.coilIn*.7};
  $("#iN",host).innerHTML=[L("Magnitni sichqoncha bilan g‘altakka kiriting va chiqaring. Magnit tinch tursa, tok yo‘q! Tezroq harakatlantirsangiz — galvanometr ko‘proq og‘adi. Lens qoidasi: induksion tok o‘zini hosil qilgan o‘zgarishga qarshilik qiladi.","Вводите и выводите магнит из катушки мышью. Если магнит неподвижен — тока нет! Быстрее — стрелка отклоняется сильнее. Правило Ленца: индукционный ток противодействует вызвавшему его изменению."),L("O‘tkazgichni relslar bo‘ylab sudrang. Harakatlanuvchi o‘tkazgichda ℰ = Blυ hosil bo‘ladi.","Тащите проводник по рельсам. В движущемся проводнике возникает ℰ = Blυ."),L("Ramka aylanganda magnit oqimi Φ = BS·cosωt o‘zgaradi, unda o‘zgaruvchan EYK hosil bo‘ladi — elektr stansiyalardagi generatorlar shu tarzda ishlaydi.","При вращении рамки поток Φ = BS·cosωt меняется, и в ней возникает переменная ЭДС — так работают генераторы электростанций."),L("Amaliy mashg‘ulot: 1-g‘altakdagi tok o‘zgarganda (kalit ulanganda/uzilganda, g‘altak kiritilganda, o‘zak qo‘yilganda) 2-g‘altakda induksion tok paydo bo‘ladi.","Практическое занятие: при изменении тока в 1-й катушке (замыкание/размыкание, ввод катушки, введение сердечника) во 2-й катушке возникает индукционный ток.")][st.mode]}
 function galv(x,y,v,lbl){var a=Math.max(-60,Math.min(60,v));return '<g transform="translate('+x+' '+y+')"><rect x="-80" y="-70" width="160" height="110" rx="14" fill="'+css("--panel")+'" stroke="'+css("--text")+'" stroke-width="3"/><path d="M-55 -5A60 60 0 0 1 55 -5" fill="none" stroke="'+css("--muted")+'" stroke-width="2"/><line x1="0" y1="25" x2="'+(55*Math.sin(a*Math.PI/180))+'" y2="'+(25-55*Math.cos(a*Math.PI/180))+'" stroke="'+CR+'" stroke-width="4" stroke-linecap="round"/><text x="0" y="35" text-anchor="middle" class="lbl" fill="'+css("--muted")+'" style="font-size:16px">'+(lbl||"G")+'</text></g>'}
 function draw(dt){var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>',E=0,F="";
  if(st.mode===0){var cx=620,cw=260;for(var i=0;i<14;i++){var xx=cx-cw/2+i*cw/13;t+='<ellipse cx="'+xx+'" cy="330" rx="16" ry="110" fill="none" stroke="#b45309" stroke-width="6"/>'}
   var mx=st.x,flux=function(x){var d=(x+130)-(cx-cw/2);return 1/(1+Math.exp(-d/50))};var dPhi=(flux(mx)-flux(mx-st.vx*dt))*st.flip;E=st.N*dPhi/(dt||.016)*.004;
   t+='<g transform="translate('+mx+' 330)" data-mg="1" style="cursor:grab"><rect x="-130" y="-40" width="130" height="80" fill="'+(st.flip>0?CB:CR)+'"/><rect x="0" y="-40" width="130" height="80" fill="'+(st.flip>0?CR:CB)+'"/><text x="-65" y="14" text-anchor="middle" class="lbl" fill="#fff" style="font-size:40px">'+(st.flip>0?"S":"N")+'</text><text x="65" y="14" text-anchor="middle" class="lbl" fill="#fff" style="font-size:40px">'+(st.flip>0?"N":"S")+'</text></g>';
   t+='<path d="M'+(cx-cw/2)+' 440V560H520M680 560H'+(cx+cw/2)+'V440" fill="none" stroke="'+tc+'" stroke-width="3"/>'+galv(600,560,E*12);F="ℰ = −N·ΔΦ/Δt";st.vx*=.85}
  else if(st.mode===1){t+=bgrid(-1,CB)+'<rect x="80" y="170" width="860" height="14" fill="#94a3b8"/><rect x="80" y="516" width="860" height="14" fill="#94a3b8"/><path d="M80 177H50V523H80" fill="none" stroke="'+tc+'" stroke-width="3"/>';
   E=st.B*st.l/100*st.v;var gv=E*40;t+=galv(140,350,gv);t+='<rect x="'+(st.rx-12)+'" y="160" width="24" height="380" rx="6" fill="#d97706" stroke="'+tc+'" stroke-width="3" data-rod="1" style="cursor:grab"/>';
   if(Math.abs(st.v)>.05)t+=arrow(st.rx,350,st.rx+Math.sign(st.v)*120,350,CG,7)+lab(st.rx+Math.sign(st.v)*130,330,"υ",CG,null,26);
   t+=lab(500,100,L("Sariq o‘tkazgichni sudrang","Тащите жёлтый проводник"),css("--muted"),"middle",20);F="ℰ = Blυ";st.v*=.9}
  else if(st.mode===2){st.ph+=2*Math.PI*st.f*dt;var c=Math.cos(st.ph),S=.01;E=st.N*st.B*S*2*Math.PI*st.f*Math.sin(st.ph);st.hist.push(E);if(st.hist.length>300)st.hist.shift();
   t+='<path d="M60 90H200V430H60Z" fill="'+CR+'"/><path d="M500 90H640V430H500Z" fill="'+CB+'"/>'+lab(130,270,"N","#fff","middle",50)+lab(570,270,"S","#fff","middle",50);
   var hw=130*c;t+='<rect x="'+(350-Math.abs(hw))+'" y="140" width="'+(2*Math.abs(hw)+4)+'" height="240" fill="none" stroke="#d97706" stroke-width="10"/><line x1="350" y1="110" x2="350" y2="420" stroke="'+tc+'" stroke-width="3" stroke-dasharray="8 6"/>';
   var gx=680,gy=260,gw=290,mx2=Math.max(.01,st.N*st.B*S*2*Math.PI*Math.max(st.f,.25));t+='<rect x="'+gx+'" y="120" width="'+gw+'" height="280" rx="12" fill="'+css("--panel")+'"/><path d="M'+gx+' '+gy+'H'+(gx+gw)+'" stroke="'+css("--muted")+'"/>';
   t+='<polyline points="'+st.hist.map(function(e,i){return (gx+i*gw/300).toFixed(1)+","+(gy-e/mx2*120).toFixed(1)}).join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="3"/>'+lab(gx+10,145,"ℰ(t)",CE,null,20);
   var br=Math.min(1,Math.abs(E)/Math.max(.5,mx2));t+='<circle cx="350" cy="560" r="'+(30+br*60)+'" fill="#fde68a" opacity="'+(br*.5)+'"/><circle cx="350" cy="560" r="26" fill="'+(br>.1?"#fef3c7":css("--panel"))+'" stroke="'+tc+'" stroke-width="3"/>';F="ℰ = NBSω·sinωt"}
  else{var k=st.sw*st.coilIn;var target=k*st.U1*(st.core?8:1)*.05;st.kick=st.kick||0;E=st.kick*st.U1*(st.core?3:1)*.12;st.kick*=Math.pow(.02,dt);
   t+='<g transform="translate(560 330)">'+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return '<ellipse cx="'+(-160+i*29)+'" cy="0" rx="18" ry="120" fill="none" stroke="#1d4ed8" stroke-width="7"/>'}).join("")+'</g>';
   var ox=st.coilIn?560:200;t+='<g transform="translate('+ox+' 330)">'+(st.core?'<rect x="-190" y="-22" width="380" height="44" rx="8" fill="#64748b"/>':'')+[0,1,2,3,4,5,6,7,8].map(function(i){return '<ellipse cx="'+(-110+i*27)+'" cy="0" rx="12" ry="60" fill="none" stroke="#b45309" stroke-width="6"/>'}).join("")+'</g>';
   t+=lab(ox,250,L("1-g‘altak","1-я катушка"),"#f59e0b","middle",20)+lab(560,190,L("2-g‘altak","2-я катушка"),"#60a5fa","middle",20)+galv(560,580,E*25,"mA")+lab(150,600,(st.sw?L("Kalit: yopiq","Ключ: замкнут"):L("Kalit: ochiq","Ключ: разомкнут")),st.sw?CG:css("--muted"),null,22);F="ℰ₂ ~ ΔI₁/Δt"}
  sv.innerHTML=t;setRd(host,"iE",num(+E.toFixed(3)),"V");setRd(host,"iF",F,"")}
 sv.addEventListener("pointerdown",function(e){if(e.target.closest("[data-mg],[data-rod]")){st.drag=true;st.last=svgPt(sv,e).x;sv.setPointerCapture(e.pointerId)}});
 sv.addEventListener("pointermove",function(e){if(!st.drag)return;var x=svgPt(sv,e).x,dx=x-st.last;st.last=x;if(st.mode===0){st.x=Math.max(140,Math.min(900,st.x+dx));st.vx=dx/(1/60)}else if(st.mode===1){st.rx=Math.max(100,Math.min(920,st.rx+dx));st.v=dx/(1/60)/100}});
 sv.addEventListener("pointerup",function(){st.drag=false});
 bindC(host,"im",function(i){st.mode=i;st.hist=[];ui()});ui();
 return loop(function(dt){draw(dt||.016)})};

/* =========================================================
   6) O‘ZINDUKSIYA va MAGNIT XOSSALAR
   ========================================================= */
S.selfind=function(host,cfg){
 var MAT=[[L("Vakuum / havo","Вакуум / воздух"),1,"#94a3b8"],[L("Mis (diamagnetik)","Медь (диамагнетик)"),.99999,"#c2410c"],[L("Alyuminiy (paramagnetik)","Алюминий (парамагнетик)"),1.00002,"#cbd5e1"],[L("Nikel (ferromagnetik)","Никель (ферромагнетик)"),800,"#64748b"],[L("Po‘lat (ferromagnetik)","Сталь (ферромагнетик)"),6000,"#475569"]];
 var st={mode:cfg.mode||0,L:cfg.L||2,on:false,I1:0,I2:0,R:4,E:6,spark:0,m:0,B0:2e-4};
 var sv=shell(host,chips("sm",[L("O‘zinduksiya tajribasi","Опыт самоиндукции"),L("Moddalarning magnit xossalari","Магнитные свойства веществ")],st.mode)+'<div id="sX"></div><div class="rd" id="sRd"></div><p class="note" id="sN"></p>','ssv');
 function ui(){if(st.mode===0){$("#sX",host).innerHTML=slider("sL",L("Induktivlik","Индуктивность")+" L",.1,5,.1,st.L,"H")+'<div class="chips"><button id="sK">'+L("Kalit","Ключ")+'</button></div>';$("#sRd",host).innerHTML=rd(L("1-lampa toki (g‘altak bilan)","Ток лампы 1 (с катушкой)"),"sI1")+rd(L("2-lampa toki (rezistor bilan)","Ток лампы 2 (с резистором)"),"sI2")+rd(L("Magnit maydon energiyasi","Энергия магнитного поля")+" W = LI²/2","sW",1)+rd(L("Vaqt doimiysi","Постоянная времени")+" τ = L/R","sTau");
   bindS(host,"sL","H",function(v){st.L=v});$("#sK",host).onclick=function(){st.on=!st.on;this.classList.toggle("on",st.on);if(!st.on&&st.I1>.3)st.spark=1;U.tick()};
   $("#sN",host).innerHTML=L("Kalit ulanganda g‘altakli lampa kechroq yonadi: o‘zinduksiya EYK tok o‘sishiga qarshilik qiladi. Uzilganda g‘altakda to‘plangan W = LI²/2 energiya uchqun beradi.","При замыкании лампа с катушкой загорается позже: ЭДС самоиндукции препятствует росту тока. При размыкании энергия W = LI²/2, запасённая в катушке, даёт искру.")}
  else{$("#sX",host).innerHTML=chips("sM",MAT.map(function(x){return x[0]}),st.m);$("#sRd",host).innerHTML=rd(L("Magnit singdiruvchanlik","Магнитная проницаемость")+" μ","sMu")+rd(L("Induksiya","Индукция")+" B = μB₀","sB",1);
   bindC(host,"sM",function(i){st.m=i});$("#sN",host).innerHTML=L("Diamagnetiklar (μ < 1) maydonni biroz susaytiradi, paramagnetiklar (μ > 1) biroz kuchaytiradi, ferromagnetiklar (μ ≫ 1) yuzlab va minglab marta kuchaytiradi. G‘altak ichidagi B₀ = 2·10⁻⁴ T.","Диамагнетики (μ < 1) немного ослабляют поле, парамагнетики (μ > 1) немного усиливают, ферромагнетики (μ ≫ 1) усиливают в сотни и тысячи раз. Поле в катушке B₀ = 2·10⁻⁴ Т.")}}
 function lamp(x,y,I,max){var b=Math.min(1,I/max);return '<circle cx="'+x+'" cy="'+y+'" r="'+(28+b*60)+'" fill="#fde68a" opacity="'+(b*.5)+'"/><circle cx="'+x+'" cy="'+y+'" r="28" fill="'+(b>.08?"#fef3c7":css("--panel"))+'" stroke="'+css("--text")+'" stroke-width="3"/><path d="M'+(x-12)+' '+(y+8)+'q6 -20 12 0q6 -20 12 0" fill="none" stroke="'+(b>.08?"#f59e0b":css("--muted"))+'" stroke-width="3"/>'}
 function draw(dt){var tc=css("--text"),t='<rect width="1000" height="700" fill="'+css("--bg2")+'"/>';
  if(st.mode===0){var Imax=st.E/st.R,tau=st.L/st.R;if(st.on){st.I1+=(Imax-st.I1)*(1-Math.exp(-dt/tau));st.I2=Imax}else{st.I1*=Math.exp(-dt/(tau*.15));st.I2=0}st.spark=Math.max(0,st.spark-dt*2);
   t+='<path d="M150 120H850M150 120V600H850V120M150 360H850" fill="none" stroke="'+tc+'" stroke-width="4"/>';
   t+='<rect x="322" y="112" width="196" height="16" fill="'+css("--bg2")+'"/><g>'+[0,1,2,3,4,5].map(function(i){return '<path d="M'+(330+i*30)+' 120a15 22 0 0 1 30 0" fill="none" stroke="#d97706" stroke-width="8"/>'}).join("")+'</g>'+lab(425,78,"L = "+num(st.L)+" H","#f59e0b","middle",22);
   t+='<rect x="360" y="345" width="130" height="30" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="3"/>'+lab(425,330,"R",tc,"middle",22);
   t+=lamp(700,120,st.I1,Imax)+lamp(700,360,st.I2,Imax)+lab(760,90,"1",CE,null,24)+lab(760,330,"2",CE,null,24);
   t+='<rect x="120" y="440" width="60" height="80" fill="'+css("--bg2")+'"/><path d="M135 460H165M128 480H172" stroke="'+tc+'" stroke-width="5"/>'+lab(80,490,"ℰ",CE,null,26);
   t+='<rect x="440" y="585" width="120" height="30" fill="'+css("--bg2")+'"/><circle cx="440" cy="600" r="7" fill="'+tc+'"/><circle cx="560" cy="600" r="7" fill="'+tc+'"/><line x1="440" y1="600" x2="'+(st.on?560:540)+'" y2="'+(st.on?600:550)+'" stroke="'+(st.on?CG:CP)+'" stroke-width="6"/>';
   if(st.spark>0)t+='<path d="M545 560l14 18-10 4 16 22" stroke="#fde047" stroke-width="5" fill="none" opacity="'+st.spark+'"/><circle cx="553" cy="585" r="'+(20*st.spark)+'" fill="#fde047" opacity="'+(st.spark*.4)+'"/>';
   sv.innerHTML=t;setRd(host,"sI1",num(+st.I1.toFixed(2)),"A");setRd(host,"sI2",num(+st.I2.toFixed(2)),"A");setRd(host,"sW",num(+(st.L*st.I1*st.I1/2).toFixed(2)),"J");setRd(host,"sTau",num(+tau.toFixed(3)),"s")}
  else{var M=MAT[st.m],mu=M[1],lines=Math.max(4,Math.min(40,Math.round(5*Math.log10(mu*10)+4)));
   for(var i=0;i<lines;i++){var y=170+i*(360/lines);t+='<path d="M60 '+y+'H940" stroke="'+CB+'" stroke-width="2" opacity=".7"/>'}
   t+=[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(function(i){return '<ellipse cx="'+(270+i*36)+'" cy="350" rx="16" ry="200" fill="none" stroke="#b45309" stroke-width="7" opacity=".85"/>'}).join("");
   t+='<rect x="250" y="300" width="500" height="100" rx="12" fill="'+M[2]+'" opacity=".92"/><text x="500" y="360" text-anchor="middle" class="lbl" fill="#0b1020" style="font-size:24px">'+M[0]+'</text>';
   sv.innerHTML=t;setRd(host,"sMu",mu>10?num(mu):num(mu),"");setRd(host,"sB",sci(mu*st.B0),"T")}}
 bindC(host,"sm",function(i){st.mode=i;ui()});ui();return loop(function(dt){draw(dt||.016)})};

})();
