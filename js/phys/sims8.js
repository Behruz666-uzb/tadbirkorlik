/* =========================================================
   Fizika simulyatorlari (8-qism) — 8-sinf, II bob: elektr toki
     flow   — elektr toki: elektrometr razryadi, elektrofor mashina, tok ta’sirlari
     cell   — tok manbalari: Volta elementi, quruq element, elementlarni ulash, akkumulyator
     meter  — ampermetr va voltmetr: to‘g‘ri va xato ulash, q = It, A = qU
     wire   — o‘tkazgich qarshiligi R = ρl/S
     rheo   — reostat va potensiometr
     ohm    — Om qonuni laboratoriyasi: I(U), I(R) grafiklari
     combo  — ketma-ket, parallel va aralash ulash
     caps   — kondensatorlarni ketma-ket va parallel ulash
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,RU=PL.ru,num=U.num,S=PH.SIMS;
function L(u,r){return RU?r:u}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#22d3ee"}
function lab(x,y,t,col,anchor,size){return '<text x="'+x+'" y="'+y+'" class="lblx" fill="'+col+'"'+(anchor?' text-anchor="'+anchor+'"':'')+' style="font-size:'+(size||26)+'px" paint-order="stroke" stroke="'+css("--bg2")+'" stroke-width="6" stroke-linejoin="round">'+t+'</text>'}
function slider(id,label,min,max,step,val,unit){return '<div class="sl"><label for="'+id+'">'+label+' <b id="'+id+'V">'+num(val)+' '+unit+'</b></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function rd(lbl,id,hl){return '<div class="rd-i'+(hl?" hl":"")+'"><span>'+lbl+'</span><b id="'+id+'">—</b></div>'}
function setRd(host,id,v,unit){var e=$("#"+id,host);if(e)e.innerHTML=v+(unit?'<small>'+unit+'</small>':'')}
function bindS(host,id,unit,fn){var s=$("#"+id,host);if(!s)return;s.oninput=function(){$("#"+id+"V",host).textContent=num(+s.value)+" "+unit;fn(+s.value)}}
function setS(host,id,v,unit){var s=$("#"+id,host);if(!s)return;s.value=v;$("#"+id+"V",host).textContent=num(v)+" "+unit}
function chips(name,list,cur){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(i===cur?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function shell(host,side,id){host.innerHTML='<div class="sim"><div class="sim-stage"><svg id="'+id+'" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function svgPt(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0}}
function loop(fn){var raf=0,last=0,alive=true;function f(ts){if(!alive)return;var dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;fn(dt);raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f);return function(){alive=false;cancelAnimationFrame(raf)}}
function f2(x,d){if(!isFinite(x))return "∞";return num(+x.toFixed(d==null?2:d))}
var CP="#fb7185",CN="#60a5fa",CE="#fbbf24",CG="#4ade80",CW="#22d3ee",CV="#a78bfa";

/* ---------- umumiy chizish bo‘laklari ---------- */
function bg(){return '<rect width="1000" height="700" fill="'+css("--bg2")+'"/>'}
function glowDef(id){return '<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="#fde68a" stop-opacity="1"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs>'}
/* tok oqimi: nuqtali chiziq; off — siljish */
function flow(d,off,on,col){return on?'<path d="'+d+'" fill="none" stroke="'+(col||CE)+'" stroke-width="6" stroke-dasharray="2 26" stroke-linecap="round" stroke-dashoffset="'+(-off).toFixed(1)+'"/>':''}
function wire(d,col,w){return '<path d="'+d+'" fill="none" stroke="'+(col||css("--text"))+'" stroke-width="'+(w||6)+'" stroke-linejoin="round" stroke-linecap="round"/>'}
/* vertikal batareya: + tepada */
function batV(x,y,lbl){var tc=css("--text");return '<rect x="'+(x-30)+'" y="'+(y-16)+'" width="60" height="32" fill="'+css("--bg2")+'"/><line x1="'+(x-40)+'" y1="'+(y-12)+'" x2="'+(x+40)+'" y2="'+(y-12)+'" stroke="'+tc+'" stroke-width="6"/><line x1="'+(x-20)+'" y1="'+(y+12)+'" x2="'+(x+20)+'" y2="'+(y+12)+'" stroke="'+tc+'" stroke-width="14"/>'+
 lab(x-62,y-6,"+",CP,"middle",34)+lab(x-62,y+30,"−",CN,"middle",34)+(lbl?lab(x+52,y+10,lbl,tc,null,24):'')}
function lamp(x,y,br,gid,r){r=r||34;var tc=css("--text");br=Math.max(0,Math.min(1,br));return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.6+br*r*2.4)+'" fill="url(#'+gid+')" opacity="'+br+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(br>.04?"#fde68a":css("--panel"))+'" fill-opacity="'+(.3+br*.7)+'" stroke="'+tc+'" stroke-width="5"/><path d="M'+(x-r*.7)+' '+(y-r*.7)+'L'+(x+r*.7)+' '+(y+r*.7)+'M'+(x+r*.7)+' '+(y-r*.7)+'L'+(x-r*.7)+' '+(y+r*.7)+'" stroke="'+tc+'" stroke-width="4"/>'}
/* rezistor: gorizontal yoki vertikal to‘rtburchak */
function resH(x,y,w,col){return '<rect x="'+(x-w/2)+'" y="'+(y-18)+'" width="'+w+'" height="36" rx="4" fill="'+css("--panel")+'" stroke="'+(col||CE)+'" stroke-width="5"/>'}
function resV(x,y,h,col){return '<rect x="'+(x-18)+'" y="'+(y-h/2)+'" width="36" height="'+h+'" rx="4" fill="'+css("--panel")+'" stroke="'+(col||CE)+'" stroke-width="5"/>'}
/* strelkali o‘lchov asbobi */
function meter(x,y,letter,col,frac,val,valPos){var tc=css("--text"),a=(-55+110*Math.max(0,Math.min(1.08,frac)))*Math.PI/180,R=44;
 var t='<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="'+css("--panel")+'" stroke="'+col+'" stroke-width="5"/><path d="M'+(x-R*.78*Math.sin(55*Math.PI/180))+' '+(y-R*.78*Math.cos(55*Math.PI/180)+8)+'A'+(R*.78)+' '+(R*.78)+' 0 0 1 '+(x+R*.78*Math.sin(55*Math.PI/180))+' '+(y-R*.78*Math.cos(55*Math.PI/180)+8)+'" fill="none" stroke="'+css("--muted")+'" stroke-width="2.5"/>'+
  '<line x1="'+x+'" y1="'+(y+8)+'" x2="'+(x+R*.8*Math.sin(a))+'" y2="'+(y+8-R*.8*Math.cos(a))+'" stroke="'+(frac>1?"#ef4444":tc)+'" stroke-width="3.5" stroke-linecap="round"/><circle cx="'+x+'" cy="'+(y+8)+'" r="4" fill="'+tc+'"/>'+
  '<text x="'+x+'" y="'+(y+36)+'" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="22" fill="'+col+'">'+letter+'</text>';
 if(val!=null){var vp=valPos||[x,y-R-14,"middle"];t+=lab(vp[0],vp[1],val,col,vp[2],24)}return t}
function keySw(x,y,on,id){var tc=css("--text");return '<rect x="'+(x-46)+'" y="'+(y-12)+'" width="92" height="24" fill="'+css("--bg2")+'"/><circle cx="'+(x-38)+'" cy="'+y+'" r="8" fill="'+tc+'"/><circle cx="'+(x+38)+'" cy="'+y+'" r="8" fill="'+tc+'"/><line x1="'+(x-38)+'" y1="'+y+'" x2="'+(on?x+38:x+26)+'" y2="'+(on?y:y-44)+'" stroke="'+tc+'" stroke-width="7" stroke-linecap="round"/><rect x="'+(x-56)+'" y="'+(y-64)+'" width="112" height="90" fill="transparent" data-key="'+(id||1)+'" style="cursor:pointer"/>'}
function ground(x,y){var tc=css("--text");return '<path d="M'+(x-34)+' '+y+'H'+(x+34)+'M'+(x-22)+' '+(y+12)+'H'+(x+22)+'M'+(x-10)+' '+(y+24)+'H'+(x+10)+'" stroke="'+tc+'" stroke-width="5"/>'}

/* =========================================================
   1) ELEKTR TOKI HAQIDA TUSHUNCHA
   ========================================================= */
S.flow=function(host,cfg){
 var st={mode:cfg.mode||0,q:1,touch:false,flash:0,sp:1.2,ang:0,off:0,eff:0,I:2,t:0,e:[]};
 var sv=shell(host,chips("fm",[L("Elektrometr razryadi","Разряд электрометра"),L("Elektrofor mashina","Электрофорная машина"),L("Tok ta’sirlari","Действия тока")],st.mode)+'<div id="fX"></div>'+
  '<div class="rd" id="fRd"></div><p class="note" id="fN"></p>',"fsv");
 function ui(){var h="";
  if(st.mode===0)h='<div class="chips"><button id="fT">⚡ '+L("Simni tekkizish","Коснуться проводом")+'</button><button id="fC">↺ '+L("Qayta zaryadlash","Зарядить снова")+'</button></div>';
  if(st.mode===1)h=slider("fS",L("Disklarni aylantirish tezligi","Скорость вращения дисков"),0,3,.1,st.sp,L("ayl/s","об/с"));
  if(st.mode===2)h=chips("fe",[L("Issiqlik","Тепловое"),L("Kimyoviy","Химическое"),L("Magnit","Магнитное")],st.eff)+slider("fI",L("Tok kuchi","Сила тока"),0,5,.1,st.I,"A");
  $("#fX",host).innerHTML=h;
  $("#fRd",host).innerHTML=st.mode===0?rd(L("Elektrometr zaryadi","Заряд электрометра"),"fQ",1)+rd(L("O‘tkazgichdagi tok","Ток в проводнике"),"fW"):st.mode===1?rd(L("Sharlardagi zaryad","Заряд шаров"),"fQ",1)+rd(L("Neon lampa","Неоновая лампа"),"fW"):rd(L("Ta’sir","Действие"),"fQ",1)+rd(L("Natija","Результат"),"fW");
  $("#fN",host).innerHTML=[L("Zaryadlangan elektrometr sharchasiga yerga ulangan simni tekkizing: elektronlar sim bo‘ylab <b>bir tomonga</b> harakatlanadi — bu elektr toki. Neon lampa bir zum chaqnaydi, chunki maydon tez yo‘qoladi.","Коснитесь заряженного шарика электрометра заземлённым проводом: электроны движутся по проводу <b>в одну сторону</b> — это электрический ток. Неоновая лампа вспыхивает на миг: поле быстро исчезает."),
   L("Disklar aylanib tursa, sharlar uzluksiz zaryadlanadi, maydon saqlanadi va tok to‘xtamaydi. Tok uzoq davom etishi uchun elektr maydonni saqlab turuvchi <b>manba</b> kerak.","Пока диски вращаются, шары непрерывно заряжаются, поле сохраняется и ток не прекращается. Для длительного тока нужен <b>источник</b>, поддерживающий поле."),
   L("Tokni bevosita ko‘rmaymiz, lekin uning ta’sirlarini sezamiz: o‘tkazgich <b>qiziydi</b>, elektrolit tarkibi <b>o‘zgaradi</b>, atrofda <b>magnit maydon</b> paydo bo‘ladi.","Ток мы не видим, но замечаем его действия: проводник <b>нагревается</b>, состав электролита <b>меняется</b>, вокруг возникает <b>магнитное поле</b>.")][st.mode];
  if(st.mode===0){$("#fT",host).onclick=function(){if(st.q>0.02){st.touch=true}};$("#fC",host).onclick=function(){st.q=1;st.touch=false;st.e=[]}}
  bindS(host,"fS",L("ayl/s","об/с"),function(v){st.sp=v});bindS(host,"fI","A",function(v){st.I=v});bindC(host,"fe",function(i){st.eff=i})}
 bindC(host,"fm",function(i){st.mode=i;st.q=1;st.touch=false;st.e=[];ui()});ui();
 function draw(dt){st.t+=dt;var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("fgl");
  if(st.mode===0){
   if(st.touch&&st.q>0){var dq=Math.min(st.q,dt*1.4*st.q+dt*.05);st.q-=dq;if(Math.random()<dt*40*st.q)st.e.push({s:0});st.flash=Math.min(1,st.q*2)}else st.flash=Math.max(0,st.flash-dt*3);
   st.e.forEach(function(p){p.s+=dt*1.1});st.e=st.e.filter(function(p){return p.s<1});
   /* elektrometr */var ex=230,ey=330;t+='<rect x="'+(ex-90)+'" y="'+(ey-60)+'" width="180" height="240" rx="18" fill="'+css("--panel")+'" stroke="'+mut+'" stroke-width="4"/><rect x="'+(ex-60)+'" y="'+(ey+180)+'" width="120" height="30" fill="'+mut+'"/>';
   t+='<line x1="'+ex+'" y1="'+(ey-60)+'" x2="'+ex+'" y2="'+(ey+120)+'" stroke="'+tc+'" stroke-width="8"/><circle cx="'+ex+'" cy="'+(ey-90)+'" r="34" fill="#cbd5e1" stroke="'+tc+'" stroke-width="4"/>';
   var an=st.q*55;t+='<g transform="rotate('+an+' '+ex+' '+(ey+40)+')"><line x1="'+ex+'" y1="'+(ey-30)+'" x2="'+ex+'" y2="'+(ey+110)+'" stroke="'+CE+'" stroke-width="6" stroke-linecap="round"/></g>';
   t+='<path d="M'+(ex-70)+' '+(ey+100)+'A90 90 0 0 1 '+(ex+70)+' '+(ey+100)+'" fill="none" stroke="'+mut+'" stroke-width="2" stroke-dasharray="4 8" transform="translate(0 -110)"/>';
   for(var k=0;k<Math.round(st.q*8);k++){var a=k/8*Math.PI*2;t+=ch(ex+24*Math.cos(a),ey-90+24*Math.sin(a),-1,7)}
   /* sim: sharchadan neon orqali yerga */var wx0=st.touch?ex+34:ex+120,wy0=ey-90;
   t+=wire("M"+wx0+" "+wy0+"H560M660 "+wy0+"H860V560",tc,5)+ground(860,560);
   t+='<rect x="560" y="'+(wy0-30)+'" width="100" height="60" rx="30" fill="'+(st.flash>.05?"#fb923c":css("--panel"))+'" fill-opacity="'+(.3+.7*st.flash)+'" stroke="'+tc+'" stroke-width="4"/><circle cx="610" cy="'+wy0+'" r="'+(60+st.flash*60)+'" fill="#fb923c" opacity="'+(st.flash*.35)+'"/>'+lab(610,wy0+68,L("neon lampa","неон. лампа"),mut,"middle",22);
   st.e.forEach(function(p){var Lx=860-wx0,Ly=560-wy0,tot=Lx+Ly,d=p.s*tot,x=d<Lx?wx0+d:860,y=d<Lx?wy0:wy0+(d-Lx);t+=ch(x,y,-1,8)});
   t+=lab(ex,ey+250,L("elektrometr","электрометр"),mut,"middle",22)+lab(860,600,L("yer","земля"),mut,"middle",22);
   if(!st.touch)t+=lab(560,wy0+140,L("← simni sharchaga tekkizing","← коснитесь шарика проводом"),CE,"middle",24);
   setRd(host,"fQ",Math.round(st.q*100)+" %","");setRd(host,"fW",st.touch&&st.q>.02?L("bor (qisqa)","есть (кратко)"):L("yo‘q","нет"),"")}
  else if(st.mode===1){st.ang+=dt*st.sp*360;st.q+=(st.sp/3-st.q)*dt*1.5;var on=st.sp>.05;st.off+=dt*st.sp*90;
   /* disklar */[[220,300],[220,300]].forEach(function(){});
   for(var d=0;d<2;d++){var cx=200+d*30,cy=330;t+='<g transform="rotate('+(d?-st.ang:st.ang)+' '+cx+' '+cy+')"><circle cx="'+cx+'" cy="'+cy+'" r="130" fill="'+(d?"#1e3a8a":"#334155")+'" fill-opacity=".55" stroke="'+tc+'" stroke-width="4"/>';for(var s2=0;s2<12;s2++){var a2=s2/12*Math.PI*2;t+='<rect x="'+(cx+100*Math.cos(a2)-9)+'" y="'+(cy+100*Math.sin(a2)-9)+'" width="18" height="18" fill="#cbd5e1" transform="rotate('+(a2*180/Math.PI)+' '+(cx+100*Math.cos(a2))+' '+(cy+100*Math.sin(a2))+')"/>'}t+='</g>'}
   t+='<path d="M215 330l-60 230h120z" fill="'+mut+'" opacity=".5"/><circle cx="215" cy="330" r="16" fill="'+tc+'"/>';
   /* sharlar */var b1=[480,200],b2=[480,470];t+=wire("M330 230L"+(b1[0]-40)+" "+b1[1]+"M330 430L"+(b2[0]-40)+" "+b2[1],mut,4);
   [[b1,1],[b2,-1]].forEach(function(o){var b=o[0];t+='<line x1="'+b[0]+'" y1="'+(b[1]+40)+'" x2="'+b[0]+'" y2="'+(b[1]+(o[1]>0?150:120))+'" stroke="'+mut+'" stroke-width="10"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="44" fill="#cbd5e1" stroke="'+tc+'" stroke-width="4"/>';var n=Math.round(st.q*7);for(var k2=0;k2<n;k2++){var a3=k2/7*Math.PI*2;t+=ch(b[0]+30*Math.cos(a3),b[1]+30*Math.sin(a3),o[1],7)}});
   /* neon zanjiri */var P="M524 200H820V300M820 400V470H524";t+=wire(P,tc,5)+flow("M524 200H820V300",st.off,on)+flow("M820 400V470H524",st.off,on);
   var g=Math.min(1,st.q*1.3);t+='<circle cx="820" cy="350" r="'+(50+g*70)+'" fill="#fb923c" opacity="'+(g*.35)+'"/><rect x="790" y="300" width="60" height="100" rx="30" fill="'+(g>.05?"#fb923c":css("--panel"))+'" fill-opacity="'+(.3+.7*g)+'" stroke="'+tc+'" stroke-width="4"/>'+lab(880,356,L("neon","неон"),mut,null,22);
   t+=lab(215,620,L("elektrofor mashina","электрофорная машина"),mut,"middle",22);
   setRd(host,"fQ",Math.round(st.q*100)+" %","");setRd(host,"fW",g>.1?L("yonib turibdi","горит"):L("o‘chiq","не горит"),"")}
  else{var I=st.I;st.off+=dt*I*60;
   if(st.eff===0){var T=20+I*I*28,hot=Math.min(1,I*I/20),col=hot<.1?"#94a3b8":"rgb("+Math.round(150+105*hot)+","+Math.round(90+90*hot*hot)+","+Math.round(60*hot*hot)+")";
    t+=batV(150,350,"")+wire("M150 334V150H380M620 150H850V550H150V366",tc,6)+flow("M150 334V150H380",st.off,I>0)+flow("M620 150H850V550H150V366",st.off,I>0);
    var sp="M380 150";for(var k3=0;k3<12;k3++){sp+="Q"+(390+k3*20)+" "+(k3%2?110:190)+" "+(400+k3*20)+" 150"}sp+="L620 150";t+='<circle cx="500" cy="150" r="'+(80+hot*120)+'" fill="url(#fgl)" opacity="'+(hot*.8)+'"/>'+wire(sp,col,9);
    t+='<rect x="460" y="300" width="40" height="230" rx="20" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="4"/><rect x="470" y="'+(520-Math.min(200,T/2))+'" width="20" height="'+Math.min(200,T/2)+'" rx="10" fill="#ef4444"/>'+lab(520,420,num(Math.round(T))+" °C","#ef4444",null,28);
    setRd(host,"fQ",L("issiqlik","тепловое"),"");setRd(host,"fW",hot>.5?L("sim cho‘g‘lanmoqda","проволока раскалена"):hot>.1?L("sim isiyapti","проволока нагревается"):L("sezilarsiz","незаметно"),"")}
   else if(st.eff===1){if(Math.random()<dt*I*14)st.e.push({x:600+Math.random()*40,y:520,v:40+Math.random()*40});st.e.forEach(function(b){b.y-=b.v*dt});st.e=st.e.filter(function(b){return b.y>260});st.ang=Math.min(1,st.ang+dt*I*.02);
    t+=batV(150,350,"")+wire("M150 334V150H380V300M620 300V150H850V550H150V366",tc,6)+flow("M150 334V150H380V300",st.off,I>0)+flow("M620 300V150H850V550H150V366",st.off,I>0);
    t+='<path d="M300 260V580Q300 600 320 600H680Q700 600 700 580V260" fill="#38bdf8" fill-opacity=".18" stroke="'+tc+'" stroke-width="5"/><rect x="300" y="300" width="400" height="300" fill="#38bdf8" opacity=".15"/>';
    t+='<rect x="362" y="290" width="36" height="250" fill="#b45309"/><rect x="'+(362-st.ang*8)+'" y="380" width="'+(36+st.ang*16)+'" height="160" fill="#c2410c" opacity="'+(.3+st.ang*.7)+'"/><rect x="602" y="290" width="36" height="250" fill="#64748b"/>';
    st.e.forEach(function(b){t+='<circle cx="'+b.x+'" cy="'+b.y+'" r="7" fill="none" stroke="#e0f2fe" stroke-width="2.5"/>'});
    t+=lab(380,640,L("katod: mis o‘tiradi","катод: оседает медь"),"#c2410c","middle",22)+lab(620,640,L("anod: gaz pufakchalari","анод: пузырьки газа"),"#7dd3fc","middle",22)+lab(500,286,"CuSO₄",mut,"middle",24);
    setRd(host,"fQ",L("kimyoviy","химическое"),"");setRd(host,"fW",I>0?L("eritma tarkibi o‘zgarmoqda","состав раствора меняется"):L("yo‘q","нет"),"")}
   else{var def=Math.atan(I/1.2)*180/Math.PI;
    t+=batV(150,350,"")+wire("M150 334V200H850V550H150V366",tc,6)+flow("M150 334V200H850V550H150V366",st.off,I>0);
    t+='<circle cx="500" cy="330" r="100" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="5"/>';for(var m=0;m<16;m++){var a4=m/16*Math.PI*2;t+='<line x1="'+(500+86*Math.cos(a4))+'" y1="'+(330+86*Math.sin(a4))+'" x2="'+(500+96*Math.cos(a4))+'" y2="'+(330+96*Math.sin(a4))+'" stroke="'+mut+'" stroke-width="3"/>'}
    t+=wire("M150 334V200H850",tc,8);
    t+='<g transform="rotate('+def+' 500 330)"><path d="M500 250L516 330H484Z" fill="#ef4444"/><path d="M500 410L516 330H484Z" fill="#e2e8f0"/></g><circle cx="500" cy="330" r="8" fill="'+tc+'"/>'+lab(500,470,L("kompas strelkasi sim ostida","стрелка компаса под проводом"),mut,"middle",22)+lab(620,190,"I →",CE,null,26);
    setRd(host,"fQ",L("magnit","магнитное"),"");setRd(host,"fW",L("strelka burildi: ","стрелка повернулась: ")+Math.round(def)+"°","")}
  }
  sv.innerHTML=t}
 function ch(x,y,s,r){return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(s>0?CP:CN)+'"/><path d="M'+(x-r*.5)+' '+y+'H'+(x+r*.5)+(s>0?'M'+x+' '+(y-r*.5)+'V'+(y+r*.5):'')+'" stroke="#fff" stroke-width="2.2"/></g>'}
 return loop(draw)};

/* =========================================================
   2) TOK MANBALARI
   ========================================================= */
S.cell=function(host,cfg){
 var st={mode:cfg.mode||0,on:true,n:cfg.n||2,par:0,R:cfg.R||6,lvl:.35,chg:1,off:0,ions:[],t:0,dry:0};
 var E1=1.5,r1=.5;
 var sv=shell(host,chips("cm",[L("Galvanik element","Гальванический элемент"),L("Elementlarni ulash","Соединение элементов"),L("Akkumulyator","Аккумулятор")],st.mode)+'<div id="cX"></div><div class="rd" id="cRd"></div><p class="note" id="cN"></p>',"csv8");
 function ui(){var h="";
  if(st.mode===0)h=chips("cd",[L("Volta elementi (Zn–Cu)","Элемент Вольты (Zn–Cu)"),L("Quruq element (kesimi)","Сухой элемент (разрез)")],st.dry)+'<div class="chips"><button id="cK">'+L("Kalit","Ключ")+'</button></div>';
  if(st.mode===1)h=chips("cp",[L("Ketma-ket","Последовательно"),L("Parallel","Параллельно")],st.par)+slider("cn",L("Elementlar soni","Число элементов")+" n",1,6,1,st.n,"")+slider("cR",L("Iste’molchi qarshiligi","Сопротивление потребителя")+" R",1,30,1,st.R,"Ω");
  if(st.mode===2)h=chips("ca",[L("Zaryadlash","Зарядка"),L("Ishlatish (lampa)","Работа (лампа)")],st.chg?0:1);
  $("#cX",host).innerHTML=h;
  $("#cRd",host).innerHTML=st.mode===0?rd(L("Kuchlanish","Напряжение"),"cU",1)+rd(L("Energiya","Энергия"),"cE"):st.mode===1?rd(L("Batareya kuchlanishi","Напряжение батареи"),"cU",1)+rd(L("Tok kuchi","Сила тока")+" I","cI")+rd(L("Lampa","Лампа"),"cE"):rd(L("Zaryad darajasi","Уровень заряда"),"cU",1)+rd(L("Energiya aylanishi","Превращение энергии"),"cE");
  $("#cN",host).innerHTML=[L("Rux kislotada eriydi: musbat ionlar eritmaga o‘tadi, rux plastinka manfiy, mis plastinka musbat zaryadlanadi. Tashqi zanjirda elektronlar ruxdan misga oqadi. <b>Kimyoviy energiya → elektr energiya.</b>","Цинк растворяется в кислоте: положительные ионы уходят в раствор, цинк заряжается отрицательно, медь — положительно. Во внешней цепи электроны текут от цинка к меди. <b>Химическая энергия → электрическая.</b>"),
   L("Ketma-ket ulanganda kuchlanishlar qo‘shiladi: U = n·1,5 V. Parallel ulanganda kuchlanish o‘zgarmaydi (1,5 V), lekin batareya uzoqroq ishlaydi. Har element ichki qarshiligi r = 0,5 Ω.","При последовательном соединении напряжения складываются: U = n·1,5 В. При параллельном напряжение не меняется (1,5 В), но батарея работает дольше. Внутреннее сопротивление элемента r = 0,5 Ом."),
   L("Akkumulyatorni zaryadlashda + qutb manbaning + qutbiga, − qutb − qutbiga ulanadi: <b>elektr energiya → kimyoviy</b>. Ishlatganda aksincha: <b>kimyoviy → elektr</b>. Uni yuzlab marta qayta zaryadlash mumkin.","При зарядке аккумулятора его «+» соединяют с «+» источника, «−» с «−»: <b>электрическая энергия → химическая</b>. При работе наоборот: <b>химическая → электрическая</b>. Его можно перезаряжать сотни раз.")][st.mode];
  var k=$("#cK",host);if(k){k.classList.toggle("on",st.on);k.onclick=function(){st.on=!st.on;k.classList.toggle("on",st.on)}}
  bindC(host,"cd",function(i){st.dry=i});bindC(host,"cp",function(i){st.par=i});bindS(host,"cn","",function(v){st.n=v});bindS(host,"cR","Ω",function(v){st.R=v});bindC(host,"ca",function(i){st.chg=i?0:1})}
 bindC(host,"cm",function(i){st.mode=i;ui()});ui();
 function draw(dt){st.t+=dt;var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("cgl");
  if(st.mode===0&&!st.dry){var on=st.on;st.off+=dt*(on?50:0);
   if(on&&Math.random()<dt*6)st.ions.push({x:330,y:360+Math.random()*180,vx:40+Math.random()*40,vy:(Math.random()-.5)*30});st.ions.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt});st.ions=st.ions.filter(function(p){return p.x<640});
   t+='<path d="M240 260V600Q240 620 260 620H740Q760 620 760 600V260" fill="none" stroke="'+tc+'" stroke-width="5"/><rect x="243" y="330" width="514" height="287" fill="#a3e635" opacity=".16"/>'+lab(500,600,"H₂SO₄ + H₂O",mut,"middle",24);
   t+='<rect x="300" y="200" width="34" height="370" fill="#94a3b8" stroke="'+tc+'" stroke-width="3"/><rect x="666" y="200" width="34" height="370" fill="#c2410c" stroke="'+tc+'" stroke-width="3"/>'+lab(317,190,"Zn  −",CN,"middle",28)+lab(683,190,"Cu  +",CP,"middle",28);
   st.ions.forEach(function(p){t+='<g><circle cx="'+p.x+'" cy="'+p.y+'" r="9" fill="'+CP+'"/><path d="M'+(p.x-4)+' '+p.y+'h8M'+p.x+' '+(p.y-4)+'v8" stroke="#fff" stroke-width="2"/></g>'});
   t+=wire("M317 200V90H460M540 90H683V200",tc,5)+flow("M317 200V90H460M540 90H683V200",st.off,on,CN)+(on?'':'<rect x="560" y="80" width="80" height="20" fill="'+css("--bg2")+'"/>');
   t+=lamp(500,90,on?.85:0,"cgl",30)+lab(500,668,on?L("e⁻ → (rux → lampa → mis)","e⁻ → (цинк → лампа → медь)"):L("kalit ochiq","ключ разомкнут"),on?CN:mut,"middle",22);
   setRd(host,"cU","≈ 1,1 V","");setRd(host,"cE",L("kimyoviy → elektr","химическая → электрическая"),"")}
  else if(st.mode===0){
   t+='<rect x="380" y="120" width="240" height="480" rx="20" fill="#94a3b8" stroke="'+tc+'" stroke-width="5"/><rect x="410" y="150" width="180" height="420" rx="12" fill="#1f2937"/><rect x="430" y="170" width="140" height="380" rx="10" fill="#57534e"/><rect x="482" y="90" width="36" height="460" rx="8" fill="#0f172a" stroke="'+tc+'" stroke-width="3"/><rect x="474" y="76" width="52" height="24" rx="8" fill="#e2e8f0"/>';
   t+=lab(500,62,"+",CP,"middle",40)+lab(500,640,"−",CN,"middle",40)+lab(640,180,L("rux idish (−)","цинковый стакан (−)"),"#cbd5e1",null,22)+lab(640,330,"MnO₂ + "+L("ko‘mir","уголь"),"#d6d3d1",null,22)+lab(640,460,L("elektrolit pastasi","паста электролита"),"#cbd5e1",null,22)+lab(250,200,L("ko‘mir sterjen (+)","угольный стержень (+)"),tc,"end",22);
   t+='<path d="M260 200H478M630 176H600M630 326H560M630 456H580" stroke="'+mut+'" stroke-width="2"/>';setRd(host,"cU","1,5 V","");setRd(host,"cE",L("kimyoviy → elektr","химическая → электрическая"),"")}
  else if(st.mode===1){var n=st.n,E=st.par?E1:n*E1,r=st.par?r1/n:n*r1,I=E/(st.R+r),Ul=I*st.R;st.off+=dt*I*70;
   var w=Math.min(110,560/n),x0=500-n*w/2;
   if(!st.par){for(var i=0;i<n;i++){var cx=x0+i*w+w/2;t+=cellH(cx,560,w*.8)}t+=wire("M"+(x0+w*.1)+" 560H150V150H850V560H"+(x0+n*w-w*.1),tc,6)+flow("M"+(x0+n*w-w*.1)+" 560H850V150H150V560H"+(x0+w*.1),st.off,true)}
   else{var yy=[];for(var j=0;j<n;j++)yy.push(420+j*Math.min(46,200/n));yy.forEach(function(y){t+=cellH(500,y,80)+wire("M300 "+y+"H455M545 "+y+"H700",tc,4)});t+=wire("M300 "+yy[0]+"V"+yy[n-1]+"M700 "+yy[0]+"V"+yy[n-1],tc,5)+wire("M300 "+yy[0]+"H150V150H850V"+yy[0]+"H700",tc,6)+flow("M700 "+yy[0]+"H850V150H150V"+yy[0]+"H300",st.off,true)}
   var Pl=I*I*st.R,br=Math.min(1,Pl/8);t+=lamp(500,150,br,"cgl",38)+lab(500,96,"R = "+num(st.R)+" Ω",CE,"middle",24)+lab(500,660,(st.par?L("parallel: ","параллельно: "):L("ketma-ket: ","последовательно: "))+"U = "+f2(E,1)+" V",CE,"middle",28);
   setRd(host,"cU",f2(E,1)+" V","");setRd(host,"cI",f2(I,2)+" A","");setRd(host,"cE",br>.6?L("yorqin","ярко"):br>.15?L("o‘rtacha","средне"):L("xira","тускло"),"")}
  else{var ch2=st.chg;st.lvl=Math.max(0,Math.min(1,st.lvl+(ch2?.08:-.06)*dt));st.off+=dt*45;var live=ch2?st.lvl<1:st.lvl>0;
   t+='<rect x="380" y="260" width="240" height="300" rx="16" fill="'+css("--panel")+'" stroke="'+tc+'" stroke-width="5"/><rect x="410" y="236" width="40" height="26" fill="'+CP+'"/><rect x="550" y="236" width="40" height="26" fill="'+CN+'"/>'+lab(430,226,"+",CP,"middle",34)+lab(570,226,"−",CN,"middle",34);
   t+='<rect x="420" y="'+(530-230*st.lvl)+'" width="160" height="'+(230*st.lvl)+'" rx="8" fill="'+(st.lvl>.25?CG:"#ef4444")+'" opacity=".85"/>'+lab(500,420,Math.round(st.lvl*100)+" %",tc,"middle",40)+lab(500,600,L("akkumulyator","аккумулятор"),mut,"middle",24);
   if(ch2){t+='<rect x="700" y="300" width="200" height="140" rx="14" fill="'+css("--panel")+'" stroke="'+CW+'" stroke-width="4"/>'+lab(800,360,L("zaryadlovchi","зарядное"),CW,"middle",24)+lab(800,400,L("tarmoq ~","сеть ~"),mut,"middle",22)+
     wire("M430 236V150H740V300M570 236V190H860V300",tc,5)+flow("M740 300V150H430V236",st.off,live)+lab(740,140,"+",CP,"middle",30)+lab(860,180,"−",CN,"middle",30)}
   else{t+=wire("M430 236V150H660M740 150H860V620H570V262",tc,5)+flow("M430 236V150H660M740 150H860V620H570V262",st.off,live)+lamp(700,150,live?Math.min(1,st.lvl*2):0,"cgl",32)}
   setRd(host,"cU",Math.round(st.lvl*100)+" %","");setRd(host,"cE",ch2?L("elektr → kimyoviy","электрическая → химическая"):L("kimyoviy → elektr","химическая → электрическая"),"")}
  sv.innerHTML=t}
 function cellH(x,y,w){var tc=css("--text");return '<rect x="'+(x-w/2)+'" y="'+(y-26)+'" width="'+w+'" height="52" rx="8" fill="#334155" stroke="'+tc+'" stroke-width="3"/><rect x="'+(x+w/2)+'" y="'+(y-10)+'" width="8" height="20" fill="'+tc+'"/><rect x="'+(x-w/2)+'" y="'+(y-26)+'" width="'+(w*.3)+'" height="52" rx="8" fill="#fbbf24" opacity=".8"/><text x="'+x+'" y="'+(y+8)+'" text-anchor="middle" font-family="Exo 2" font-weight="800" font-size="20" fill="#fff">1,5V</text>'}
 return loop(draw)};

/* =========================================================
   3) AMPERMETR VA VOLTMETR
   ========================================================= */
S.meter=function(host,cfg){
 var st={U:cfg.U||4.5,R2:cfg.R2||3,R1:6,apos:0,vat:cfg.vat||1,err:0,on:true,ts:cfg.ts||10,off:0};
 var sv=shell(host,slider("mU",L("Manba kuchlanishi","Напряжение источника")+" U",1.5,12,.5,st.U,"V")+slider("mR",L("Rezistor","Резистор")+" R₂",0,20,1,st.R2,"Ω")+
  '<h4>'+L("Ampermetr joyi","Место амперметра")+'</h4>'+chips("ma",["1","2","3"],st.apos)+'<h4>'+L("Voltmetr ulangan","Вольтметр подключён к")+'</h4>'+chips("mv",[L("Manba","Источник"),L("Lampa","Лампа"),L("Rezistor","Резистор")],st.vat)+
  '<h4>'+L("Ulash usuli","Способ подключения")+'</h4>'+chips("me",[L("To‘g‘ri","Правильно"),L("Ampermetr parallel ✗","Амперметр параллельно ✗"),L("Voltmetr ketma-ket ✗","Вольтметр последовательно ✗")],st.err)+
  slider("mT",L("Vaqt","Время")+" t",1,60,1,st.ts,"s")+'<div class="rd">'+rd(L("Tok kuchi","Сила тока")+" I","mI",1)+rd(L("Kuchlanish","Напряжение")+" U","mV")+rd("q = I·t","mQ")+rd("A = q·U","mA")+'</div><p class="note" id="mN"></p>',"msv");
 function solve(){var R1=st.R1,R2=st.R2,U=st.U,o={};if(!st.on){o.I=0;o.U1=0;o.U2=0;o.Vr=st.vat===0?U:0;return o}
  if(st.err===1){var Rs=R2+.05;o.I=U/Rs;o.U1=0;o.U2=o.I*R2;o.short=true}else if(st.err===2){o.I=U/(R1+R2+2000);o.U1=o.I*R1;o.U2=o.I*R2;o.Vr=U-o.U1-o.U2}else{o.I=U/(R1+R2);o.U1=o.I*R1;o.U2=o.I*R2}
  if(st.err!==2)o.Vr=[U,o.U1,o.U2][st.vat];return o}
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("mgl"),o=solve();st.off+=dt*Math.min(6,o.I)*40;var on=o.I>.01;
  var X0=140,X1=700,Y0=130,Y1=570,AP=[[420,Y0],[X1,350],[420,Y1]];
  t+=wire("M"+X0+" "+(350-16)+"V"+Y0+"H"+X1+"V"+Y1+"H"+X0+"V"+(350+16),tc,6);
  t+=flow("M"+X0+" "+(350-20)+"V"+Y0+"H"+X1+"V"+Y1+"H"+X0+"V"+(350+20),st.off,on);
  t+=batV(X0,350,"")+lab(X0+30,355,"U = "+num(st.U)+" V",tc,null,24);
  var br=st.err===1?0:Math.min(1,o.U1*o.U1/st.R1/6);t+='<rect x="'+(X1-40)+'" y="200" width="80" height="100" fill="'+css("--bg2")+'"/>'+wire("M"+X1+" 200V300",tc,6)+lamp(X1,250,br,"mgl",34)+lab(X1-56,256,"L",mut,"end",26);
  t+='<rect x="'+(X1-30)+'" y="400" width="60" height="100" fill="'+css("--bg2")+'"/>'+wire("M"+X1+" 400V500",tc,6)+resV(X1,450,90)+lab(X1-34,458,"R₂",CE,"end",26);
  t+=keySw(300,Y1,st.on);
  /* ampermetr */
  var amFrac=o.I/3;
  if(st.err===0){var p=AP[st.apos];t+=meter(p[0],p[1],"A",CW,amFrac,f2(o.I)+" A",st.apos===1?[p[0]-60,p[1]+6,"end"]:[p[0],p[1]-58,"middle"])}
  else if(st.err===1){t+=wire("M"+X1+" 190H870V230M870 310V320H"+X1,CW,4)+meter(870,270,"A",CW,Math.min(1.1,amFrac),f2(o.I)+" A",[870,200,"middle"])+lab(500,660,L("⚠ Qisqa tutashuv! Ampermetr kuyishi mumkin","⚠ Короткое замыкание! Амперметр может сгореть"),"#ef4444","middle",28)}
  else{t+=meter(420,Y0,"V",CV,st.U/12,f2(o.Vr)+" V",[420,Y0-58,"middle"])+lab(420,660,L("Voltmetr qarshiligi juda katta — tok deyarli yo‘q, lampa yonmaydi","Сопротивление вольтметра очень велико — тока почти нет, лампа не горит"),"#ef4444","middle",24)}
  /* voltmetr (parallel) */
  if(st.err!==2){if(st.vat===0)t+=wire("M"+X0+" 290H290V310M"+X0+" 410H290V390",CV,4)+meter(290,350,"V",CV,o.Vr/12,f2(o.Vr)+" V",[350,356,null]);
   else{var yc=st.vat===1?250:450;t+=wire("M"+X1+" "+(yc-56)+"H870V"+(yc-44)+"M"+X1+" "+(yc+56)+"H870V"+(yc+44),CV,4)+meter(870,yc,"V",CV,o.Vr/12,f2(o.Vr)+" V",[870,yc-62,"middle"])}}
  if(st.err===1&&st.vat!==0){}
  /* raqamli belgilar */if(st.err===0)AP.forEach(function(p,i){if(i!==st.apos)t+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="18" fill="'+css("--panel")+'" stroke="'+mut+'" stroke-width="3"/>'+lab(p[0],p[1]+9,""+(i+1),mut,"middle",22)});
  sv.innerHTML=t;
  var Vshow=st.err===2?o.Vr:o.Vr;setRd(host,"mI",f2(o.I,st.err===2?4:2)+" A","");setRd(host,"mV",f2(Vshow)+" V","");var q=o.I*st.ts;setRd(host,"mQ",f2(q,1)+" C","");setRd(host,"mA",f2(q*(st.err===2?st.U:o.Vr),1)+" J","");
  $("#mN",host).innerHTML=st.err===1?L("Ampermetr qarshiligi juda kichik. Uni iste’molchiga parallel ulasangiz, tok lampani chetlab ampermetrdan o‘tadi — qisqa tutashuv!","Сопротивление амперметра очень мало. Подключённый параллельно потребителю, он «закорачивает» лампу — короткое замыкание!"):st.err===2?L("Voltmetr ketma-ket ulansa, u manba kuchlanishini ko‘rsatadi, ammo zanjirdagi tok deyarli nolga tushadi.","Вольтметр, включённый последовательно, покажет напряжение источника, но ток в цепи почти исчезнет."):
   L("Ampermetr — <b>ketma-ket</b>, voltmetr — <b>parallel</b>. Ampermetrni 1, 2, 3-joylarga qo‘yib ko‘ring: ketma-ket zanjirning hamma joyida tok kuchi bir xil. U<sub>L</sub> + U<sub>R</sub> = U.","Амперметр — <b>последовательно</b>, вольтметр — <b>параллельно</b>. Ставьте амперметр в места 1, 2, 3: в последовательной цепи сила тока везде одинакова. U<sub>L</sub> + U<sub>R</sub> = U.")}
 bindS(host,"mU","V",function(v){st.U=v});bindS(host,"mR","Ω",function(v){st.R2=v});bindS(host,"mT","s",function(v){st.ts=v});bindC(host,"ma",function(i){st.apos=i});bindC(host,"mv",function(i){st.vat=i});bindC(host,"me",function(i){st.err=i});
 sv.addEventListener("click",function(e){if(e.target.closest("[data-key]"))st.on=!st.on});
 return loop(draw)};

/* =========================================================
   4) O‘TKAZGICH QARSHILIGI  R = ρl/S
   ========================================================= */
S.wire=function(host,cfg){
 var M=[[L("Mis","Медь"),.017,"#ea580c"],[L("Alyuminiy","Алюминий"),.028,"#cbd5e1"],[L("Volfram","Вольфрам"),.055,"#94a3b8"],[L("Temir","Железо"),.098,"#78716c"],[L("Nikelin","Никелин"),.4,"#d6d3d1"],[L("Nixrom","Нихром"),1.1,"#a3a3a3"]];
 var st={m:cfg.m==null?0:cfg.m,l:cfg.l||2,S:cfg.S||.5,U:4.5,off:0};
 var sv=shell(host,chips("wm",M.map(function(m){return m[0]}),st.m)+slider("wl",L("Uzunlik","Длина")+" l",.5,10,.5,st.l,"m")+slider("wS",L("Ko‘ndalang kesim yuzi","Площадь сечения")+" S",.1,2,.1,st.S,"mm²")+
  '<div class="rd">'+rd(L("Solishtirma qarshilik","Удельное сопротивление")+" ρ","wr")+rd(L("Qarshilik","Сопротивление")+" R = ρl/S","wR",1)+rd(L("Tok kuchi","Сила тока")+" (4,5 V; r = 1 Ω)","wI")+'</div><p class="note">'+L("Uzunlik 2 marta ortsa — qarshilik 2 marta ortadi; kesim yuzi 2 marta ortsa — 2 marta kamayadi. Mis va alyuminiy simlar yaxshi o‘tkazadi, nixrom — qizdirgich spirallari uchun.","Длина в 2 раза больше — сопротивление в 2 раза больше; площадь сечения в 2 раза больше — в 2 раза меньше. Медь и алюминий хорошо проводят, нихром — для спиралей нагревателей.")+'</p>',"wsv");
 function R(){return M[st.m][1]*st.l/st.S}
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),r=R(),I=st.U/(r+1);st.off+=dt*Math.min(8,I)*30;
  var X0=180,X1=840,len=80+st.l/10*560,xs=510-len/2,xe=510+len/2,th=4+st.S*14,m=M[st.m];
  t+=wire("M"+X0+" 334V160H460M560 160H"+X1+"V450H"+xe+"M"+xs+" 450H"+X0+"V366",tc,6)+flow("M"+X0+" 334V160H460M560 160H"+X1+"V450H"+xe,st.off,true)+flow("M"+xs+" 450H"+X0+"V366",st.off,true);
  t+=batV(X0,350,"4,5 V")+meter(510,160,"A",CW,I/3,f2(I)+" A",[510,100,"middle"]);
  t+='<rect x="'+xs+'" y="'+(450-th/2)+'" width="'+len+'" height="'+th+'" rx="'+(th/2)+'" fill="'+m[2]+'" stroke="'+tc+'" stroke-width="1.5"/>';
  t+='<path d="M'+xs+' 520V540M'+xe+' 520V540M'+xs+' 530H'+xe+'" stroke="'+mut+'" stroke-width="2"/>'+lab(510,566,"l = "+num(st.l)+" m",mut,"middle",24);
  /* kesim */t+='<circle cx="880" cy="600" r="'+(8+st.S*30)+'" fill="'+m[2]+'" stroke="'+tc+'" stroke-width="2"/>'+lab(880,670,"S = "+num(st.S)+" mm²",mut,"middle",22)+lab(510,420-th/2,m[0],m[2],"middle",26);
  sv.innerHTML=t;setRd(host,"wr",num(m[1])+" Ω·mm²/m","");setRd(host,"wR",f2(r,r<1?3:2)+" Ω","");setRd(host,"wI",f2(I)+" A","")}
 bindC(host,"wm",function(i){st.m=i});bindS(host,"wl","m",function(v){st.l=v});bindS(host,"wS","mm²",function(v){st.S=v});
 return loop(draw)};

/* =========================================================
   5) REOSTAT VA POTENSIOMETR
   ========================================================= */
S.rheo=function(host,cfg){
 var st={mode:cfg.mode||0,x:cfg.x==null?.5:cfg.x,Rmax:cfg.Rmax||20,U:cfg.U||6,Rl:6,drag:false,off:0};
 var sv=shell(host,chips("rm8",[L("Reostat","Реостат"),L("Potensiometr","Потенциометр")],st.mode)+slider("rU",L("Manba kuchlanishi","Напряжение источника")+" U",2,12,.5,st.U,"V")+slider("rX8",L("Surgich holati","Положение ползунка"),0,100,1,Math.round(st.x*100),"%")+
  '<div class="rd" id="rRd8"></div><p class="note" id="rN8"></p>',"rsv8");
 function ui(){$("#rRd8",host).innerHTML=st.mode===0?rd(L("Reostat qarshiligi","Сопротивление реостата"),"rR",1)+rd(L("Tok kuchi","Сила тока")+" I","rI")+rd(L("Lampadagi kuchlanish","Напряжение на лампе"),"rUl"):rd(L("Chiqish kuchlanishi","Выходное напряжение")+" U<sub>ch</sub>","rR",1)+rd(L("Ulush","Доля"),"rI")+rd(L("Lampa","Лампа"),"rUl");
  $("#rN8",host).innerHTML=st.mode===0?L("Surgichni suring (yoki chizmada torting): ulangan o‘ramlar soni o‘zgaradi, demak qarshilik va tok kuchi ham o‘zgaradi. Reostat ketma-ket ulanadi va tokni rostlaydi.","Двигайте ползунок (или тяните на рисунке): меняется число включённых витков, а значит сопротивление и сила тока. Реостат включают последовательно для регулировки тока."):
   L("Potensiometr — kuchlanish bo‘lgich: manba butun o‘ramga ulanadi, chiqish esa bir uchi va surgich orasidan olinadi. U<sub>ch</sub> 0 dan U gacha silliq o‘zgaradi (radio ovozi, yorug‘lik rostlagichi).","Потенциометр — делитель напряжения: источник подключён ко всей обмотке, а выход снимают между концом и ползунком. U<sub>вых</sub> плавно меняется от 0 до U (громкость радио, регулятор яркости).")}
 bindC(host,"rm8",function(i){st.mode=i;ui()});ui();bindS(host,"rU","V",function(v){st.U=v});bindS(host,"rX8","%",function(v){st.x=v/100});
 var CX0=300,CX1=700,CY=420;
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("rgl8"),sx=CX0+st.x*(CX1-CX0);
  /* g‘altak */t+='<rect x="'+(CX0-20)+'" y="'+(CY-40)+'" width="'+(CX1-CX0+40)+'" height="80" rx="40" fill="#78350f" opacity=".55"/>';for(var k=0;k<=40;k++){var xx=CX0+k*(CX1-CX0)/40;t+='<line x1="'+xx+'" y1="'+(CY-38)+'" x2="'+(xx+6)+'" y2="'+(CY+38)+'" stroke="'+(st.mode===0&&xx>sx?"#fde68a":"#b45309")+'" stroke-width="4"/>'}
  t+='<rect x="'+(CX0-20)+'" y="'+(CY-80)+'" width="'+(CX1-CX0+40)+'" height="10" rx="5" fill="'+mut+'"/>';
  t+='<g data-sl="1" style="cursor:grab"><rect x="'+(sx-22)+'" y="'+(CY-100)+'" width="44" height="40" rx="8" fill="'+CE+'"/><path d="M'+(sx-8)+' '+(CY-60)+'L'+sx+' '+(CY-38)+'L'+(sx+8)+' '+(CY-60)+'Z" fill="'+CE+'"/></g>';
  if(st.mode===0){var Rr=st.Rmax*(1-st.x),I=st.U/(st.Rl+Rr),Ul=I*st.Rl,br=Math.min(1,Ul*Ul/st.Rl/6);st.off+=dt*I*40;
   t+=wire("M150 334V160H460M540 160H850V"+CY+"H"+(CX1+20)+"M"+(CX0-20)+" "+(CY-75)+"H230V600H150V366",tc,5)+flow("M150 334V160H460M540 160H850V"+CY+"H"+(CX1+20),st.off,true)+flow("M"+(CX0-20)+" "+(CY-75)+"H230V600H150V366",st.off,true);
   t+=batV(150,350,"")+lamp(500,160,br,"rgl8",36)+lab(500,100,"I = "+f2(I)+" A",CW,"middle",26)+lab(500,560,L("Reostat: R = ","Реостат: R = ")+f2(Rr,1)+" Ω",CE,"middle",28);
   setRd(host,"rR",f2(Rr,1)+" Ω","");setRd(host,"rI",f2(I)+" A","");setRd(host,"rUl",f2(Ul)+" V","")}
  else{var Uo=st.U*(1-st.x),br2=Math.min(1,Uo*Uo/st.Rl/6);st.off+=dt*20;
   t+=wire("M150 334V200H"+(CX0-20)+"V"+CY+"M150 366V600H780M"+(CX1+20)+" 600V"+CY,tc,5)+batV(150,350,"U = "+num(st.U)+" V");
   t+=wire("M"+sx+" "+(CY-100)+"V"+(CY-160)+"H780V250M780 330V600",CV,4)+'<circle cx="780" cy="600" r="7" fill="'+CV+'"/>'+lamp(780,290,br2,"rgl8",34)+lab(800,190,"U<tspan dy=\"6\" font-size=\"18\">"+L("ch","вых")+"</tspan><tspan dy=\"-6\"> = "+f2(Uo)+" V</tspan>",CV,null,26);
   setRd(host,"rR",f2(Uo)+" V","");setRd(host,"rI",Math.round((1-st.x)*100)+" %","");setRd(host,"rUl",br2>.6?L("yorqin","ярко"):br2>.1?L("o‘rtacha","средне"):L("xira / o‘chiq","тускло / не горит"),"")}
  sv.innerHTML=t}
 sv.addEventListener("pointerdown",function(e){if(e.target.closest("[data-sl]")){st.drag=true;sv.setPointerCapture(e.pointerId)}});
 sv.addEventListener("pointermove",function(e){if(!st.drag)return;var p=svgPt(sv,e);st.x=Math.max(0,Math.min(1,(p.x-CX0)/(CX1-CX0)));setS(host,"rX8",Math.round(st.x*100),"%")});
 sv.addEventListener("pointerup",function(){st.drag=false});
 return loop(draw)};

/* =========================================================
   6) OM QONUNI LABORATORIYASI
   ========================================================= */
S.ohm=function(host,cfg){
 var st={U:cfg.U||4,R:cfg.R||8,g:cfg.g||0,pts:[],off:0};
 var sv=shell(host,chips("og",[L("I(U) grafigi","График I(U)"),L("I(R) grafigi","График I(R)")],st.g)+slider("oU",L("Kuchlanish","Напряжение")+" U",0,12,.5,st.U,"V")+slider("oR",L("Qarshilik","Сопротивление")+" R",2,30,1,st.R,"Ω")+
  '<div class="rd">'+rd(L("Tok kuchi","Сила тока")+" I = U/R","oI",1)+'</div><div class="chips"><button id="oAdd">＋ '+L("Natijani yozish","Записать результат")+'</button><button id="oClr">↺ '+L("Tozalash","Очистить")+'</button></div>'+
  '<table class="otab" id="oTb" style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.4rem"></table><p class="note">'+L("R ni o‘zgartirmay U ni bir necha marta o‘zgartirib natijalarni yozing — nuqtalar koordinata boshidan o‘tuvchi to‘g‘ri chiziqda yotadi: I ~ U. U o‘zgarmas bo‘lsa, R ortganda I kamayadi: I ~ 1/R.","Не меняя R, несколько раз измените U и запишите результаты — точки лягут на прямую через начало координат: I ~ U. При постоянном U с ростом R ток уменьшается: I ~ 1/R.")+'</p>',"osv");
 function table(){var h='<tr><th>№</th><th>U, V</th><th>R, Ω</th><th>I, A</th></tr>'+st.pts.map(function(p,i){return '<tr><td>'+(i+1)+'</td><td>'+num(p.U)+'</td><td>'+num(p.R)+'</td><td>'+f2(p.U/p.R)+'</td></tr>'}).join("");$("#oTb",host).innerHTML=h;$$("#oTb td,#oTb th",host).forEach(function(c){c.style.cssText="border:1px solid var(--line,#334155);padding:.2rem .35rem;text-align:center"})}
 $("#oAdd",host).onclick=function(){if(st.pts.length>=8)st.pts.shift();st.pts.push({U:st.U,R:st.R});table()};$("#oClr",host).onclick=function(){st.pts=[];table()};table();
 bindC(host,"og",function(i){st.g=i});bindS(host,"oU","V",function(v){st.U=v});bindS(host,"oR","Ω",function(v){st.R=v});
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg(),I=st.U/st.R;st.off+=dt*I*60;
  /* kichik zanjir */t+=wire("M90 254V120H300M380 120H470V380H90V286",tc,5)+flow("M90 254V120H300M380 120H470V380H90V286",st.off,I>0)+batV(90,270,"")+meter(340,120,"A",CW,I/3,f2(I)+" A",[340,62,"middle"])+resV(470,250,90)+lab(500,258,num(st.R)+" Ω",CE,null,24)+
   wire("M470 190H560V215M470 310H560V285",CV,3)+meter(560,250,"V",CV,st.U/12,num(st.U)+" V",[610,256,null]);
  /* grafik */var gx=110,gy=650,gw=820,gh=210;t+='<path d="M'+gx+' '+(gy-gh)+'V'+gy+'H'+(gx+gw)+'" stroke="'+tc+'" stroke-width="2.5" fill="none"/>';
  if(st.g===0){var Im=Math.max(1,12/2);t+=lab(gx-8,gy-gh-10,"I, A",tc,null,20)+lab(gx+gw-40,gy+28,"U, V",tc,null,20);
   for(var u=0;u<=12;u+=2)t+=lab(gx+u/12*gw,gy+24,""+u,mut,"middle",16);for(var ii=1;ii<=6;ii++)t+='<line x1="'+gx+'" y1="'+(gy-ii/Im*gh)+'" x2="'+(gx+gw)+'" y2="'+(gy-ii/Im*gh)+'" stroke="'+mut+'" stroke-width="1" opacity=".25"/>'+lab(gx-12,gy-ii/Im*gh+6,""+ii,mut,"end",16);
   var x2=12,y2=12/st.R;if(y2>Im){y2=Im;x2=Im*st.R}t+='<line x1="'+gx+'" y1="'+gy+'" x2="'+(gx+x2/12*gw)+'" y2="'+(gy-y2/Im*gh)+'" stroke="'+CE+'" stroke-width="3" opacity=".7"/>';
   st.pts.forEach(function(p){var yy=Math.min(Im,p.U/p.R);t+='<circle cx="'+(gx+p.U/12*gw)+'" cy="'+(gy-yy/Im*gh)+'" r="8" fill="'+CG+'"/>'});t+='<circle cx="'+(gx+st.U/12*gw)+'" cy="'+(gy-Math.min(Im,I)/Im*gh)+'" r="10" fill="'+CP+'"/>'}
  else{var Im2=6;t+=lab(gx-8,gy-gh-10,"I, A",tc,null,20)+lab(gx+gw-40,gy+28,"R, Ω",tc,null,20);for(var rr=0;rr<=30;rr+=5)t+=lab(gx+rr/30*gw,gy+24,""+rr,mut,"middle",16);
   var pts=[];for(var R2=1;R2<=30;R2+=.5)pts.push((gx+R2/30*gw).toFixed(1)+","+(gy-Math.min(Im2,st.U/R2)/Im2*gh).toFixed(1));t+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+CE+'" stroke-width="3"/>';
   st.pts.forEach(function(p){t+='<circle cx="'+(gx+p.R/30*gw)+'" cy="'+(gy-Math.min(Im2,p.U/p.R)/Im2*gh)+'" r="8" fill="'+CG+'"/>'});t+='<circle cx="'+(gx+st.R/30*gw)+'" cy="'+(gy-Math.min(Im2,I)/Im2*gh)+'" r="10" fill="'+CP+'"/>'}
  t+=lab(760,150,"I = U / R",CE,"middle",44)+lab(760,210,f2(I)+" A = "+num(st.U)+" V / "+num(st.R)+" Ω",tc,"middle",24);
  sv.innerHTML=t;setRd(host,"oI",f2(I)+" A","")}
 return loop(draw)};

/* =========================================================
   7) KETMA-KET, PARALLEL, ARALASH ULASH
   ========================================================= */
S.combo=function(host,cfg){
 var st={mode:cfg.mode||0,U:cfg.U||12,R:[cfg.R1||4,cfg.R2||6,cfg.R3||12],br:[0,0,0],off:[0,0,0,0]};
 var sv=shell(host,chips("km8",[L("Ketma-ket","Последовательно"),L("Parallel","Параллельно"),L("Aralash","Смешанно")],st.mode)+slider("kU","U",1,24,1,st.U,"V")+slider("k1","R₁",1,30,1,st.R[0],"Ω")+slider("k2","R₂",1,30,1,st.R[1],"Ω")+slider("k3","R₃",1,30,1,st.R[2],"Ω")+
  '<div class="chips"><button data-kb="0">✂ L₁</button><button data-kb="1">✂ L₂</button><button data-kb="2">✂ L₃</button></div>'+
  '<div class="rd">'+rd(L("Umumiy qarshilik","Общее сопротивление")+" R","kR",1)+rd(L("Umumiy tok","Общий ток")+" I","kI")+'</div><div id="kT"></div><p class="note" id="kN"></p>',"ksv8");
 $$("[data-kb]",host).forEach(function(b){b.onclick=function(){var i=+b.getAttribute("data-kb");st.br[i]=st.br[i]?0:1;b.classList.toggle("on",!!st.br[i])}});
 bindC(host,"km8",function(i){st.mode=i});bindS(host,"kU","V",function(v){st.U=v});[1,2,3].forEach(function(k){bindS(host,"k"+k,"Ω",function(v){st.R[k-1]=v})});
 function par(a,b){if(!isFinite(a))return b;if(!isFinite(b))return a;return a*b/(a+b)}
 function solve(){var R=st.R.map(function(r,i){return st.br[i]?Infinity:r}),U=st.U,o={I:[0,0,0],Uk:[0,0,0]};
  if(st.mode===0){o.R=R[0]+R[1]+R[2];o.Itot=isFinite(o.R)?U/o.R:0;o.I=[o.Itot,o.Itot,o.Itot];o.Uk=R.map(function(r){return isFinite(r)?o.Itot*r:(isFinite(o.R)?0:0)});if(!isFinite(o.R))o.Uk=st.br.map(function(b){return b&&st.br.filter(Boolean).length===1?U:0})}
  else if(st.mode===1){var g=0;R.forEach(function(r){if(isFinite(r))g+=1/r});o.R=g?1/g:Infinity;o.Itot=g?U*g:0;o.I=R.map(function(r){return isFinite(r)?U/r:0});o.Uk=[U,U,U]}
  else{var R23=par(R[1],R[2]);o.R=R[0]+R23;o.Itot=isFinite(o.R)?U/o.R:0;o.Uk[0]=isFinite(R[0])?o.Itot*R[0]:0;var U23=isFinite(R23)?o.Itot*R23:0;if(!isFinite(R[0])){o.Uk[0]=isFinite(R23)?U:0}o.Uk[1]=o.Uk[2]=U23;o.I[0]=o.Itot;o.I[1]=isFinite(R[1])?U23/R[1]:0;o.I[2]=isFinite(R[2])?U23/R[2]:0}
  return o}
 function draw(dt){var tc=css("--text"),mut=css("--muted"),t=bg()+glowDef("kgl8"),o=solve(),P=[0,1,2].map(function(i){return o.I[i]*o.Uk[i]});
  for(var i=0;i<3;i++)st.off[i]+=dt*Math.min(5,o.I[i])*50;st.off[3]+=dt*Math.min(5,o.Itot)*50;
  function L3(x,y,i){var b=st.br[i];return lamp(x,y,b?0:Math.min(1,P[i]/12),"kgl8",32)+(b?'<path d="M'+(x-40)+' '+(y-40)+'L'+(x+40)+' '+(y+40)+'" stroke="#ef4444" stroke-width="7"/>':'')+'<text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" font-family="Exo 2" font-weight="900" font-size="20" fill="'+css("--bg2")+'" opacity="0">L</text>'}
  function info(x,y,i,anc){return '<rect x="'+(x-82)+'" y="'+(y-26)+'" width="164" height="94" rx="10" fill="'+css("--panel")+'" opacity=".92"/>'+lab(x,y,"L"+"₁₂₃"[i]+": "+num(st.R[i])+" Ω",CE,anc||"middle",22)+lab(x,y+28,"I = "+f2(o.I[i])+" A",CW,anc||"middle",22)+lab(x,y+56,"U = "+f2(o.Uk[i])+" V",CV,anc||"middle",22)}
  if(st.mode===0){var X=[330,530,730];t+=wire("M120 334V150H880V560H120V366",tc,6)+flow("M120 334V150H880V560H120V366",st.off[3],o.Itot>.01);X.forEach(function(x,i){t+='<rect x="'+(x-40)+'" y="130" width="80" height="40" fill="'+css("--bg2")+'"/>'+L3(x,150,i)+info(x,230,i)})}
  else if(st.mode===1){var X2=[420,620,820];t+=wire("M120 334V150H"+X2[2]+"M120 366V560H"+X2[2],tc,6)+flow("M120 334V150H"+X2[0],st.off[3],o.Itot>.01)+flow("M"+X2[0]+" 560H120V366",st.off[3],o.Itot>.01);
   X2.forEach(function(x,i){t+=wire("M"+x+" 150V560",tc,5)+flow("M"+x+" 150V310M"+x+" 390V560",st.off[i],o.I[i]>.01)+'<rect x="'+(x-40)+'" y="312" width="80" height="76" fill="'+css("--bg2")+'"/>'+L3(x,350,i)+info(x,430,i)})}
  else{t+=wire("M120 334V150H560V280H860V560H120V366M560 280V440H860",tc,6)+flow("M120 334V150H560V280",st.off[3],o.Itot>.01)+flow("M860 560H120V366",st.off[3],o.Itot>.01)+flow("M560 280H860",st.off[1],o.I[1]>.01)+flow("M560 440H860V560",st.off[2],o.I[2]>.01);
   t+='<rect x="300" y="130" width="80" height="40" fill="'+css("--bg2")+'"/>'+L3(340,150,0)+info(340,230,0)+'<rect x="670" y="260" width="80" height="40" fill="'+css("--bg2")+'"/>'+L3(710,280,1)+'<rect x="670" y="420" width="80" height="40" fill="'+css("--bg2")+'"/>'+L3(710,440,2)+
    lab(700,110,"L₂: "+num(st.R[1])+" Ω · "+f2(o.I[1])+" A · "+f2(o.Uk[1])+" V",CE,"middle",22)+lab(700,640,"L₃: "+num(st.R[2])+" Ω · "+f2(o.I[2])+" A · "+f2(o.Uk[2])+" V",CE,"middle",22)}
  t+=batV(120,350,"")+lab(120,630,"U = "+num(st.U)+" V",tc,"middle",26);
  sv.innerHTML=t;setRd(host,"kR",isFinite(o.R)?f2(o.R)+" Ω":"∞ ("+L("zanjir uzilgan","цепь разорвана")+")","");setRd(host,"kI",f2(o.Itot)+" A","");
  $("#kN",host).innerHTML=[L("Ketma-ket: I bir xil, U = U₁+U₂+U₃, R = R₁+R₂+R₃. Bitta lampani uzib ko‘ring — hammasi o‘chadi!","Последовательно: I одинаков, U = U₁+U₂+U₃, R = R₁+R₂+R₃. Отключите одну лампу — погаснут все!"),
   L("Parallel: U bir xil, I = I₁+I₂+I₃, 1/R = 1/R₁+1/R₂+1/R₃. Bitta lampani uzing — qolganlari yonaveradi (uydagi tarmoq shunday).","Параллельно: U одинаково, I = I₁+I₂+I₃, 1/R = 1/R₁+1/R₂+1/R₃. Отключите лампу — остальные горят (так устроена домашняя сеть)."),
   L("Aralash: avval parallel qism R₂₃ = R₂R₃/(R₂+R₃), so‘ng ketma-ket R = R₁ + R₂₃. L₂ va L₃ dagi kuchlanish bir xil.","Смешанно: сначала параллельный участок R₂₃ = R₂R₃/(R₂+R₃), затем последовательно R = R₁ + R₂₃. Напряжение на L₂ и L₃ одинаково.")][st.mode]}
 return loop(draw)};

/* =========================================================
   8) KONDENSATORLARNI ULASH
   ========================================================= */
S.caps=function(host,cfg){
 var st={mode:cfg.mode||0,U:cfg.U||12,C:[cfg.C1||2,cfg.C2||3,cfg.C3||6]};
 var sv=shell(host,chips("cp8",[L("Parallel","Параллельно"),L("Ketma-ket","Последовательно")],st.mode)+slider("pU","U",1,24,1,st.U,"V")+slider("p1","C₁",1,20,1,st.C[0],"μF")+slider("p2","C₂",1,20,1,st.C[1],"μF")+slider("p3","C₃",1,20,1,st.C[2],"μF")+
  '<div class="rd">'+rd(L("Umumiy sig‘im","Общая ёмкость")+" C","pC",1)+rd(L("Umumiy zaryad","Общий заряд")+" q","pQ")+'</div><p class="note" id="pN"></p>',"psv8");
 bindC(host,"cp8",function(i){st.mode=i;draw()});bindS(host,"pU","V",function(v){st.U=v;draw()});[1,2,3].forEach(function(k){bindS(host,"p"+k,"μF",function(v){st.C[k-1]=v;draw()})});
 function cap(x,y,c,q,vert){var tc=css("--text"),h=40+c*3,n=Math.max(1,Math.min(9,Math.round(q/6)));var t='';
  if(vert){t+='<rect x="'+(x-h/2-6)+'" y="'+(y-18)+'" width="'+(h+12)+'" height="36" fill="'+css("--bg2")+'"/><line x1="'+(x-h/2)+'" y1="'+(y-14)+'" x2="'+(x+h/2)+'" y2="'+(y-14)+'" stroke="'+tc+'" stroke-width="7"/><line x1="'+(x-h/2)+'" y1="'+(y+14)+'" x2="'+(x+h/2)+'" y2="'+(y+14)+'" stroke="'+tc+'" stroke-width="7"/>';
   for(var i=0;i<n;i++){var xx=x-h/2+(i+.5)*h/n;t+='<text x="'+xx+'" y="'+(y-24)+'" text-anchor="middle" font-size="18" font-weight="900" fill="'+CP+'">+</text><text x="'+xx+'" y="'+(y+40)+'" text-anchor="middle" font-size="20" font-weight="900" fill="'+CN+'">−</text>'}}
  else{t+='<rect x="'+(x-18)+'" y="'+(y-h/2-6)+'" width="36" height="'+(h+12)+'" fill="'+css("--bg2")+'"/><line x1="'+(x-14)+'" y1="'+(y-h/2)+'" x2="'+(x-14)+'" y2="'+(y+h/2)+'" stroke="'+tc+'" stroke-width="7"/><line x1="'+(x+14)+'" y1="'+(y-h/2)+'" x2="'+(x+14)+'" y2="'+(y+h/2)+'" stroke="'+tc+'" stroke-width="7"/>';
   for(var j=0;j<n;j++){var yy=y-h/2+(j+.5)*h/n;t+='<text x="'+(x-30)+'" y="'+(yy+6)+'" text-anchor="middle" font-size="18" font-weight="900" fill="'+CP+'">+</text><text x="'+(x+30)+'" y="'+(yy+6)+'" text-anchor="middle" font-size="20" font-weight="900" fill="'+CN+'">−</text>'}}
  return t}
 function draw(){var tc=css("--text"),t=bg(),C=st.C,Ct,q=[],Uk=[];
  if(st.mode===0){Ct=C[0]+C[1]+C[2];q=C.map(function(c){return c*st.U});Uk=[st.U,st.U,st.U];var X=[380,580,780];
   t+=wire("M120 334V150H780M120 366V560H780",tc,6);X.forEach(function(x,i){t+=wire("M"+x+" 150V560",tc,5)+cap(x,350,C[i],q[i],true)+lab(x+16,250,"C"+"₁₂₃"[i]+" = "+C[i]+" μF",CE,null,22)+lab(x+16,470,"q = "+q[i]+" μC",CW,null,22)+lab(x+16,500,"U = "+st.U+" V",CV,null,22)})}
  else{var inv=1/C[0]+1/C[1]+1/C[2];Ct=1/inv;var Q=Ct*st.U;q=[Q,Q,Q];Uk=C.map(function(c){return Q/c});var X2=[330,530,730];
   t+=wire("M120 334V150H880V560H120V366",tc,6);X2.forEach(function(x,i){t+=cap(x,150,C[i],Q,false)+lab(x,260,"C"+"₁₂₃"[i]+" = "+C[i]+" μF",CE,"middle",22)+lab(x,292,"q = "+f2(Q,1)+" μC",CW,"middle",22)+lab(x,324,"U = "+f2(Uk[i],2)+" V",CV,"middle",22)})}
  t+=batV(120,350,"")+lab(120,630,"U = "+st.U+" V",tc,"middle",26)+lab(560,660,st.mode===0?"C = C₁ + C₂ + C₃":"1/C = 1/C₁ + 1/C₂ + 1/C₃",CE,"middle",30);
  sv.innerHTML=t;setRd(host,"pC",f2(Ct,2)+" μF","");setRd(host,"pQ",f2(Ct*st.U,1)+" μC","");
  $("#pN",host).innerHTML=st.mode===0?L("Parallel: kuchlanish hammasida bir xil, zaryadlar qo‘shiladi — umumiy sig‘im eng kattasidan ham katta.","Параллельно: напряжение у всех одинаково, заряды складываются — общая ёмкость больше наибольшей."):L("Ketma-ket: zaryad hammasida bir xil, kuchlanishlar qo‘shiladi — umumiy sig‘im eng kichigidan ham kichik.","Последовательно: заряд у всех одинаков, напряжения складываются — общая ёмкость меньше наименьшей.")}
 draw();return function(){}};
})();
