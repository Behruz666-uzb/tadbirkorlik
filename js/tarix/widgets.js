/* =========================================================
   O‘zbekiston tarixi — interaktiv mashg‘ulotlar (PH.SIMS ichida, «Interaktiv» bo‘limi)
     timeline — xronologiya: voqealar lentasi, tafsilotlar, «Sanani top» viktorinasi
     flag     — Davlat bayrog‘i: har bir element ma’nosi + davlat ramzlari sanalari
     power    — davlat hokimiyati tizimi: Prezident va uch hokimiyat tarmog‘i
     parl     — parlament rivojlanish bosqichlari (o‘rinlar diagrammasi)
     ballot   — referendum va saylov: byulleten, ovoz berish, tarixiy natija
   Matnlar mavzu faylidan (cfg) olinadi — vidjetlar faqat ko‘rsatish va o‘zaro ta’sir uchun.
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,S=PH.SIMS,esc=U.esc,T=function(x){return window.PL?PL.tr(x):x};
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#f0a64a"}
function shell(host,side,id,vb){host.innerHTML='<div class="sim tx"><div class="sim-stage"><svg id="'+id+'" viewBox="'+(vb||"0 0 1000 700")+'" preserveAspectRatio="xMidYMid meet"></svg></div><div class="sim-side">'+side+'</div></div>';return $("#"+id,host)}
function chips(name,list,cur){return '<div class="chips">'+list.map(function(x,i){return '<button data-'+name+'="'+i+'"'+(i===cur?' class="on"':'')+'>'+x+'</button>'}).join("")+'</div>'}
function bindC(host,name,fn){$$("[data-"+name+"]",host).forEach(function(b){b.onclick=function(){$$("[data-"+name+"]",host).forEach(function(x){x.classList.toggle("on",x===b)});fn(+b.getAttribute("data-"+name))}})}
function txt(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'"'+(o.a?' text-anchor="'+o.a+'"':'')+' fill="'+(o.c||css("--text"))+'" style="font:'+(o.w||700)+' '+(o.s||22)+'px '+(o.f||"var(--f-b)")+'"'+(o.attr||"")+'>'+t+'</text>'}
/* matnni qatorlarga bo‘lish (SVG uchun) */
function wrap(s,n){var w=String(s).split(" "),L=[],c="";w.forEach(function(x){if((c+" "+x).trim().length>n&&c){L.push(c);c=x}else c=(c+" "+x).trim()});if(c)L.push(c);return L}
var GOLD="#d9a441",TER="#38c3d3",SKY="#38bdf8",GRN="#4ade80",VIO="#a78bfa",RED="#fb7185";

/* =========================================================
   1. XRONOLOGIYA
   cfg.events: [[sana, qisqa nom, to‘liq matn, (ixtiyoriy) "key"]]
   ========================================================= */
S.timeline=function(host,cfg){
 var E=cfg.events,cur=0,mode=0,q=null,score=[0,0];
 var sv=shell(host,chips("tm",[T("Voqealar"),T("Sanani top")],0)+'<div id="tlSide"></div>',"tlsv","0 0 1000 520");
 var n=E.length,x0=70,x1=930,Y=230;
 function X(i){return n<2?500:x0+(x1-x0)*i/(n-1)}
 function draw(){var c=css("--c")||GOLD,h='<defs><linearGradient id="tlg" x1="0" x2="1"><stop offset="0" stop-color="'+TER+'"/><stop offset="1" stop-color="'+GOLD+'"/></linearGradient></defs>';
  h+='<rect x="40" y="'+(Y-6)+'" width="920" height="12" rx="6" fill="url(#tlg)" opacity=".85"/>';
  E.forEach(function(e,i){var x=X(i),up=i%2===0,on=i===cur&&mode===0,ly=up?Y-62:Y+70,L=wrap(e[1],15).slice(0,3);
   h+='<g class="tl-ev" data-ev="'+i+'" style="cursor:pointer">';
   h+='<path d="M'+x+' '+(Y+(up?-14:14))+'V'+(up?ly+12:ly-34)+'" stroke="'+(on?GOLD:css("--line2"))+'" stroke-width="'+(on?4:2)+'"/>';
   h+='<circle cx="'+x+'" cy="'+Y+'" r="'+(on?22:15)+'" fill="'+(on?GOLD:css("--panel"))+'" stroke="'+(e[3]?TER:GOLD)+'" stroke-width="5"/>';
   if(e[3])h+='<circle cx="'+x+'" cy="'+Y+'" r="6" fill="'+(on?css("--panel"):TER)+'"/>';
   var dy=up?ly-(L.length)*24:ly+30;
   h+=txt(x,up?ly:ly-6,mode===1&&q&&q.i===i?"?":esc(e[0]),{a:"middle",s:23,w:800,c:on?GOLD:TER,f:"var(--f-m)"});
   L.forEach(function(l,k){h+=txt(x,up?ly-30-(L.length-1-k)*24:ly+24+k*24,esc(l),{a:"middle",s:20,w:on?800:600,c:on?css("--text"):css("--muted")})});
   h+='<rect x="'+(x-60)+'" y="'+(up?ly-110:Y)+'" width="120" height="'+(up?Y-ly+110:ly-Y+110)+'" fill="transparent"/>';
   h+='</g>'});
  if(mode===0){var e=E[cur],L2=wrap(e[1],38).slice(0,2);
   h+='<g>'+txt(500,440,esc(e[0]),{a:"middle",s:32,w:800,c:GOLD,f:"var(--f-m)"})+L2.map(function(l,k){return txt(500,478+k*30,esc(l),{a:"middle",s:25,w:700})}).join("")+'</g>'}
  sv.innerHTML=h;
  $$("[data-ev]",sv).forEach(function(g){g.onclick=function(){if(mode===0){cur=+g.getAttribute("data-ev");U.flip();draw();side()}}})}
 function side(){var s=$("#tlSide",host);
  if(mode===0){var e=E[cur];
   s.innerHTML='<div class="tl-card"><div class="tl-d">'+esc(e[0])+'</div><h3>'+e[1]+'</h3><p>'+e[2]+'</p></div>'+
    '<div class="tl-nav"><button class="pbtn ghost" id="tlP"'+(cur?'':' disabled')+'>‹ '+T("Oldingi")+'</button><span>'+(cur+1)+' / '+n+'</span><button class="pbtn" id="tlN"'+(cur<n-1?'':' disabled')+'>'+T("Keyingi")+' ›</button></div>'+
    (cfg.note?'<p class="note">'+cfg.note+'</p>':'');
   $("#tlP",host).onclick=function(){if(cur>0){cur--;U.flip();draw();side()}};
   $("#tlN",host).onclick=function(){if(cur<n-1){cur++;U.flip();draw();side()}}}
  else{if(!q)newQ();
   s.innerHTML='<div class="tl-card"><div class="tl-d">'+T("Savol")+'</div><h3>'+(window.PL&&PL.ru?'Когда произошло событие «'+E[q.i][1]+'»?':'«'+E[q.i][1]+'» qachon bo‘lgan?')+'</h3></div><div class="tl-opts">'+q.o.map(function(k){return '<button class="pbtn ghost" data-qo="'+k+'">'+esc(E[k][0])+'</button>'}).join("")+'</div>'+
    '<div class="rd-i hl"><span>'+T("To‘g‘ri javoblar")+'</span><b>'+score[0]+' / '+score[1]+'</b></div><p class="note" id="tlFb"></p>';
   $$("[data-qo]",host).forEach(function(b){b.onclick=function(){if(q.done)return;q.done=true;var k=+b.getAttribute("data-qo"),ok=k===q.i;score[1]++;if(ok){score[0]++;U.ok()}else U.no();
    $$("[data-qo]",host).forEach(function(x){var kk=+x.getAttribute("data-qo");x.classList.add(kk===q.i?"good":(kk===k?"bad":"dim"))});
    $("#tlFb",host).innerHTML=(ok?"<b>"+T("To‘g‘ri!")+"</b> ":"<b>"+T("Aslida:")+"</b> ")+esc(E[q.i][0])+" — "+E[q.i][2]+'<br><button class="pbtn" id="tlQn" style="margin-top:.6rem">'+T("Keyingi savol")+' ›</button>';
    $(".rd-i b",host).textContent=score[0]+" / "+score[1];
    $("#tlQn",host).onclick=function(){newQ();draw();side()};draw()}})}}
 function newQ(){var i=Math.floor(Math.random()*n),o=[i];while(o.length<Math.min(4,n)){var k=Math.floor(Math.random()*n);if(o.indexOf(k)<0&&E[k][0]!==E[i][0])o.push(k)}q={i:i,o:U.shuffle(o),done:false}}
 bindC(host,"tm",function(m){mode=m;q=null;draw();side()});
 draw();side();
 function key(e){if(mode)return;if(e.key==="ArrowRight"&&cur<n-1){cur++;draw();side()}if(e.key==="ArrowLeft"&&cur>0){cur--;draw();side()}}
 return function(){}};

/* =========================================================
   2. DAVLAT BAYROG‘I (1991-yil 18-noyabr)
   Nisbat 1:2; moviy, oq, yashil yo‘llar orasida ingichka qizil hoshiyalar;
   moviy yo‘lda — yangi oy va 12 yulduz (3 + 4 + 5).
   ========================================================= */
S.flag=function(host,cfg){
 var P=cfg.parts,cur=-1;
 var sv=shell(host,'<h4>Davlat bayrog‘i</h4><div id="flS"></div>'+(cfg.dates?'<h4>Davlat ramzlari</h4><div class="rd">'+cfg.dates.map(function(d){return '<div class="rd-i"><span>'+d[1]+'</span><b style="font-size:1rem">'+d[0]+'</b></div>'}).join("")+'</div>':''),"flsv");
 var W=900,H=450,X0=50,Y0=110,bl=H*0.32,rd=H*0.02,wt=H-2*bl-2*rd;
 function star(cx,cy,r){var p="";for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;p+=(i?"L":"M")+(cx+rr*Math.cos(a)).toFixed(1)+" "+(cy+rr*Math.sin(a)).toFixed(1)}return p+"Z"}
 function draw(){var h='',sel=function(i){return cur===i?' stroke="'+GOLD+'" stroke-width="6"':''};
  h+='<rect x="'+X0+'" y="'+Y0+'" width="'+W+'" height="'+bl+'" fill="#0099b5" data-p="0"'+sel(0)+'/>';
  h+='<rect x="'+X0+'" y="'+(Y0+bl)+'" width="'+W+'" height="'+rd+'" fill="#ce1126" data-p="3"/>';
  h+='<rect x="'+X0+'" y="'+(Y0+bl+rd)+'" width="'+W+'" height="'+wt+'" fill="#ffffff" data-p="1"'+sel(1)+'/>';
  h+='<rect x="'+X0+'" y="'+(Y0+bl+rd+wt)+'" width="'+W+'" height="'+rd+'" fill="#ce1126" data-p="3"/>';
  h+='<rect x="'+X0+'" y="'+(Y0+bl+2*rd+wt)+'" width="'+W+'" height="'+bl+'" fill="#1eb53a" data-p="2"'+sel(2)+'/>';
  if(cur===3)h+='<rect x="'+X0+'" y="'+(Y0+bl-8)+'" width="'+W+'" height="'+(rd+16)+'" fill="none" stroke="'+GOLD+'" stroke-width="5"/><rect x="'+X0+'" y="'+(Y0+bl+rd+wt-8)+'" width="'+W+'" height="'+(rd+16)+'" fill="none" stroke="'+GOLD+'" stroke-width="5"/>';
  /* yangi oy */
  var cx=X0+105,cy=Y0+bl/2,R=bl*0.36;
  h+='<g data-p="4" style="cursor:pointer"><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#fff"/><circle cx="'+(cx+R*0.32)+'" cy="'+cy+'" r="'+(R*0.86)+'" fill="#0099b5"/>'+(cur===4?'<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+10)+'" fill="none" stroke="'+GOLD+'" stroke-width="5"/>':'')+'</g>';
  /* 12 yulduz: yuqorida 3, o‘rtada 4, pastda 5 (o‘ngga tekislangan) */
  var sx=X0+330,dx=40,r=12,rows=[3,4,5];h+='<g data-p="5" style="cursor:pointer">';
  rows.forEach(function(k,j){for(var i=0;i<k;i++){h+='<path d="'+star(sx-i*dx,Y0+bl*0.22+j*bl*0.28,r)+'" fill="#fff"/>'}});
  h+='<rect x="'+(sx-4*dx-20)+'" y="'+(Y0+8)+'" width="'+(4*dx+40)+'" height="'+(bl-16)+'" fill="transparent"'+(cur===5?' stroke="'+GOLD+'" stroke-width="5" rx="10"':'')+'/></g>';
  h+='<rect x="'+X0+'" y="'+Y0+'" width="'+W+'" height="'+H+'" fill="none" stroke="'+css("--line2")+'" stroke-width="2"/>';
  h+=txt(500,70,cur<0?"Bayroqning istalgan qismini bosing":esc(P[cur][0]),{a:"middle",s:30,w:800,c:cur<0?css("--muted"):GOLD,f:"var(--f-h)"});
  h+=txt(500,630,"Nisbati 1 : 2 · 1991-yil 18-noyabrda qabul qilingan",{a:"middle",s:20,w:600,c:css("--muted")});
  sv.innerHTML=h;
  $$("[data-p]",sv).forEach(function(e){e.style.cursor="pointer";e.addEventListener("click",function(ev){ev.stopPropagation();cur=+e.getAttribute("data-p");U.flip();draw();side()})})}
 function side(){var s=$("#flS",host);
  s.innerHTML=cur<0?'<p class="note">Rasmda moviy, oq, yashil yo‘llarni, qizil hoshiyalarni, yangi oyni yoki yulduzlarni bosing.</p>'+P.map(function(p,i){return '<button class="pbtn ghost fl-b" data-fp="'+i+'">'+p[0]+'</button>'}).join(""):
   '<div class="tl-card"><div class="tl-d">'+P[cur][0]+'</div><p>'+P[cur][1]+'</p></div><div class="fl-list">'+P.map(function(p,i){return '<button class="pbtn ghost fl-b'+(i===cur?" on":"")+'" data-fp="'+i+'">'+p[0]+'</button>'}).join("")+'</div>';
  $$("[data-fp]",host).forEach(function(b){b.onclick=function(){cur=+b.getAttribute("data-fp");U.flip();draw();side()}})}
 draw();side();return function(){}};

/* =========================================================
   3. DAVLAT HOKIMIYATI TIZIMI
   cfg.nodes: {id:[nom, izoh]} — pres, leg, lh, sen, exe, jud
   ========================================================= */
S.power=function(host,cfg){
 var N=cfg.nodes,cur="pres";
 var sv=shell(host,'<h4>Davlat hokimiyati</h4><div id="pwS"></div>',"pwsv");
 var B={pres:[350,40,300,96,GOLD],leg:[40,230,290,90,SKY],exe:[355,230,290,90,GRN],jud:[670,230,290,90,VIO],lh:[40,400,138,120,SKY],sen:[192,400,138,120,SKY],pm:[355,400,290,120,GRN],sud:[670,400,290,120,VIO]};
 function box(id){var b=B[id],on=cur===id,L=wrap(N[id][0],id==="lh"||id==="sen"?11:22);
  return '<g data-n="'+id+'" style="cursor:pointer"><rect x="'+b[0]+'" y="'+b[1]+'" width="'+b[2]+'" height="'+b[3]+'" rx="16" fill="'+(on?b[4]:css("--panel"))+'" stroke="'+b[4]+'" stroke-width="'+(on?0:4)+'"/>'+
   L.map(function(l,k){return txt(b[0]+b[2]/2,b[1]+b[3]/2+8+(k-(L.length-1)/2)*26,esc(l),{a:"middle",s:21,w:800,c:on?"#1a120c":css("--text")})}).join("")+'</g>'}
 function line(a,b2){var A=B[a],Bb=B[b2];return '<path d="M'+(A[0]+A[2]/2)+' '+(A[1]+A[3])+'V'+((A[1]+A[3]+Bb[1])/2)+'H'+(Bb[0]+Bb[2]/2)+'V'+Bb[1]+'" fill="none" stroke="'+css("--line2")+'" stroke-width="3"/>'}
 function draw(){var h=line("pres","leg")+line("pres","exe")+line("pres","jud")+line("leg","lh")+line("leg","sen")+line("exe","pm")+line("jud","sud");
  h+=txt(185,215,"QONUN CHIQARUVCHI",{a:"middle",s:15,w:800,c:SKY,f:"var(--f-m)"})+txt(500,215,"IJRO ETUVCHI",{a:"middle",s:15,w:800,c:GRN,f:"var(--f-m)"})+txt(815,215,"SUD",{a:"middle",s:15,w:800,c:VIO,f:"var(--f-m)"});
  ["pres","leg","exe","jud","lh","sen","pm","sud"].forEach(function(id){h+=box(id)});
  h+=txt(500,600,"Uch hokimiyat mustaqil, lekin o‘zaro bog‘liq",{a:"middle",s:24,w:700,c:css("--muted")});
  h+=txt(500,640,"Prezident ularning faoliyatini muvofiqlashtiradi",{a:"middle",s:24,w:700,c:css("--muted")});
  sv.innerHTML=h;$$("[data-n]",sv).forEach(function(g){g.onclick=function(){cur=g.getAttribute("data-n");U.flip();draw();side()}})}
 function side(){$("#pwS",host).innerHTML='<div class="tl-card"><div class="tl-d">'+N[cur][0]+'</div><p>'+N[cur][1]+'</p></div><p class="note">Sxemadagi istalgan bo‘g‘inni bosing.</p>'}
 draw();side();return function(){}};

/* =========================================================
   4. PARLAMENT BOSQICHLARI — o‘rinlar diagrammasi (yarim doira)
   cfg.stages: [[yillar, nomi, [[palata, o‘rin, rang], ...], izoh]]
   ========================================================= */
S.parl=function(host,cfg){
 var ST=cfg.stages,cur=0,raf=0;
 var sv=shell(host,chips("pa",ST.map(function(s){return s[0]}),0)+'<div id="paS"></div>',"pasv");
 function seats(total){/* yarim doira bo‘ylab qatorlar */var rows=Math.max(4,Math.round(Math.sqrt(total/2.2))),R0=150,R1=400,pts=[],len=0,rr=[];
  for(var j=0;j<rows;j++){var r=R0+(R1-R0)*j/(rows-1);rr.push(r);len+=r}
  var left=total;rr.forEach(function(r,j){var k=j===rows-1?left:Math.round(total*r/len);left-=k;
   for(var i=0;i<k;i++){var a=Math.PI-(k===1?Math.PI/2:Math.PI*i/(k-1));pts.push([500+r*Math.cos(a),560-r*Math.sin(a),a])}});
  pts.sort(function(p,q){return q[2]-p[2]});return pts}
 function draw(){var s=ST[cur],tot=s[2].reduce(function(a,c){return a+c[1]},0),P=seats(tot),rad=Math.max(4,Math.min(13,1400/Math.sqrt(tot)/4.2)),h='',k=0;
  s[2].forEach(function(c){for(var i=0;i<c[1];i++,k++){var p=P[k];h+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+rad.toFixed(1)+'" fill="'+c[2]+'" style="animation:txpop .5s '+(k/tot*.6).toFixed(2)+'s both"/>'}});
  h+=txt(500,520,String(tot),{a:"middle",s:64,w:900,c:css("--text"),f:"var(--f-h)"})+txt(500,555,"o‘rin",{a:"middle",s:22,w:600,c:css("--muted")});
  h+=txt(500,615,esc(s[1]),{a:"middle",s:30,w:800,c:GOLD,f:"var(--f-h)"});
  var lx=500-s[2].length*150+(s[2].length>1?0:0);
  s[2].forEach(function(c,i){var x=s[2].length>1?330+i*340:500;h+='<circle cx="'+(x-110)+'" cy="657" r="10" fill="'+c[2]+'"/>'+txt(x-92,665,esc(c[0])+" — "+c[1],{s:22,w:700})});
  sv.innerHTML=h}
 function side(){var s=ST[cur];$("#paS",host).innerHTML='<div class="tl-card"><div class="tl-d">'+s[0]+'</div><h3>'+s[1]+'</h3><p>'+s[3]+'</p></div>'+s[2].map(function(c){return '<div class="rd-i"><span><i class="dot" style="background:'+c[2]+'"></i>'+c[0]+'</span><b>'+c[1]+'</b></div>'}).join("")}
 bindC(host,"pa",function(i){cur=i;U.flip();draw();side()});
 draw();side();return function(){}};

/* =========================================================
   5. REFERENDUM VA SAYLOV — byulleten
   cfg.refs: [[sana, savol, natija matni]]; cfg.election: {title, cands:[...], note}
   ========================================================= */
S.ballot=function(host,cfg){
 var R=cfg.refs,mode=0,cur=0,voted=null;
 var sv=shell(host,chips("bm",["Referendum byulleteni","Saylov byulleteni"],0)+'<div id="baX"></div><div id="baS"></div>',"basv");
 function paper(inner,title){return '<g><rect x="230" y="40" width="540" height="600" rx="10" fill="#fbf7ee" stroke="#cdbb98" stroke-width="3"/>'+
  '<rect x="230" y="40" width="540" height="70" rx="10" fill="#efe5cf"/>'+txt(500,85,title,{a:"middle",s:24,w:800,c:"#4a3520",f:"var(--f-h)"})+inner+'</g>'}
 function draw(){var h='';
  if(mode===0){var r=R[cur],L=wrap(r[1],34);
   var inner=txt(500,150,esc(r[0]),{a:"middle",s:20,w:700,c:"#8a6a45",f:"var(--f-m)"})+L.map(function(l,k){return txt(500,200+k*32,esc(l),{a:"middle",s:24,w:700,c:"#2a1c10"})}).join("");
   var y=230+L.length*32;
   ["HA","YO‘Q"].forEach(function(o,i){var x=330+i*220;inner+='<g data-v="'+i+'" style="cursor:pointer"><rect x="'+x+'" y="'+y+'" width="120" height="70" rx="10" fill="#fff" stroke="#8a6a45" stroke-width="3"/>'+txt(x+60,y+45,o,{a:"middle",s:26,w:900,c:"#2a1c10",f:"var(--f-h)"})+(voted===i?'<path d="M'+(x+25)+' '+(y+35)+'l25 22 45-50" stroke="#ce1126" stroke-width="9" fill="none" stroke-linecap="round"/>':'')+'</g>'});
   if(voted!=null){var RL=wrap(r[2],44);inner+=RL.map(function(l,k){return txt(500,y+120+k*28,esc(l),{a:"middle",s:20,w:700,c:"#1e6b3a"})}).join("")}
   h=paper(inner,"REFERENDUM BYULLETENI")}
  else{var E=cfg.election,inner=txt(500,150,esc(E.title),{a:"middle",s:20,w:700,c:"#8a6a45"});
   E.cands.forEach(function(c,i){var y=185+i*86;inner+='<g data-v="'+i+'" style="cursor:pointer"><rect x="270" y="'+y+'" width="460" height="70" rx="8" fill="#fff" stroke="#cdbb98" stroke-width="2"/>'+txt(300,y+44,esc(c),{s:22,w:700,c:"#2a1c10"})+'<rect x="660" y="'+(y+15)+'" width="40" height="40" rx="4" fill="none" stroke="#8a6a45" stroke-width="3"/>'+(voted===i?'<path d="M666 '+(y+35)+'l12 12 20-24" stroke="#ce1126" stroke-width="6" fill="none" stroke-linecap="round"/>':'')+'</g>'});
   h=paper(inner,"SAYLOV BYULLETENI")}
  sv.innerHTML=h;
  $$("[data-v]",sv).forEach(function(g){g.onclick=function(){voted=+g.getAttribute("data-v");U.tick&&U.tick();U.ok();draw();side()}})}
 function side(){var x=$("#baX",host),s=$("#baS",host);
  if(mode===0){x.innerHTML='<h4>Referendumlar</h4>'+chips("br",R.map(function(r){return r[0]}),cur);
   bindC(host,"br",function(i){cur=i;voted=null;U.flip();draw();side()});
   s.innerHTML='<p class="note">'+(voted==null?"Byulletendagi savolni o‘qing va «HA» yoki «YO‘Q» ni belgilang — so‘ng tarixiy natija ochiladi.":"<b>Tarixiy natija:</b> "+R[cur][2])+'</p><p class="note">'+cfg.refNote+'</p>'}
  else{x.innerHTML='';s.innerHTML='<p class="note">'+cfg.election.note+'</p>'}}
 bindC(host,"bm",function(m){mode=m;voted=null;draw();side()});
 draw();side();return function(){}};


/* =========================================================
   6. KARTALAR — mavzu tarkibiy qismlari (yo‘nalishlar, tashkilotlar, shaxslar)
   cfg.items: [[sarlavha, qisqa izoh, batafsil matn, (ixtiyoriy) yil/belgi]]
   ========================================================= */
S.cards=function(host,cfg){
 var I=cfg.items,cur=-1,seen={},n=I.length,cols=cfg.cols||(n<=4?2:n<=6?3:4),rows=Math.ceil(n/cols);
 var sv=shell(host,'<div id="cdS"></div>',"cdsv","0 0 1000 620");
 var PAL=[GOLD,TER,GRN,"#e07a5f","#6f9cf0",RED,VIO,"#e9c46a"];
 function draw(){var gx=30,gy=cfg.title?80:30,W=(940-(cols-1)*20)/cols,H=Math.min(170,(560-gy+30-(rows-1)*20)/rows),h='';
  if(cfg.title)h+=txt(500,52,esc(cfg.title),{a:"middle",s:28,w:800,c:GOLD,f:"var(--f-h)"});
  I.forEach(function(it,i){var x=gx+(i%cols)*(W+20),y=gy+Math.floor(i/cols)*(H+20),c=PAL[i%PAL.length],on=i===cur,L=wrap(it[0],Math.floor(W/14)).slice(0,3);
   h+='<g data-cd="'+i+'" style="cursor:pointer"><rect x="'+x+'" y="'+y+'" width="'+W+'" height="'+H+'" rx="18" fill="'+(on?c:css("--panel2"))+'" stroke="'+c+'" stroke-width="'+(on?0:3)+'"/>'+
    '<rect x="'+(x+6)+'" y="'+(y+6)+'" width="'+(W-12)+'" height="'+(H-12)+'" rx="13" fill="none" stroke="'+(on?"#1a120c":c)+'" stroke-opacity=".35"/>'+
    (it[3]?txt(x+18,y+34,esc(it[3]),{s:20,w:800,c:on?"#1a120c":c,f:"var(--f-m)"}):txt(x+18,y+38,String(i+1),{s:30,w:900,c:on?"#1a120c":c,f:"var(--f-h)"}))+
    (seen[i]&&!on?'<path d="M'+(x+W-34)+' '+(y+26)+'l7 7 13-14" stroke="'+GRN+'" stroke-width="4" fill="none" stroke-linecap="round"/>':'')+
    L.map(function(l,k){return txt(x+W/2,y+H/2+14+(k-(L.length-1)/2)*26,esc(l),{a:"middle",s:21,w:800,c:on?"#1a120c":css("--text")})}).join("")+'</g>'});
  var done=Object.keys(seen).length;h+=txt(500,605,done<n?T("Ochilgan:")+" "+done+" / "+n:T("Barcha kartalar ochildi")+" ✓",{a:"middle",s:20,w:700,c:done<n?css("--muted"):GRN});
  sv.innerHTML=h;$$("[data-cd]",sv).forEach(function(g){g.onclick=function(){cur=+g.getAttribute("data-cd");if(!seen[cur]){seen[cur]=1;if(Object.keys(seen).length===n)U.ok();else U.flip()}draw();side()}})}
 function side(){$("#cdS",host).innerHTML=cur<0?'<p class="note">'+(cfg.hint||T("Kartalarni birma-bir bosing va har birining mazmunini o‘qing."))+'</p>':
  '<div class="tl-card">'+(I[cur][3]?'<div class="tl-d">'+esc(I[cur][3])+'</div>':'')+'<h3>'+I[cur][0]+'</h3><p><b>'+I[cur][1]+'</b></p>'+(I[cur][2]?'<p>'+I[cur][2]+'</p>':'')+'</div>'}
 draw();side();return function(){}};

/* =========================================================
   7. DIAGRAMMA — darslikdagi raqamlar bo‘yicha ustunli diagramma
   cfg.sets: [[nomi, birlik, [[yorliq, qiymat], ...], izoh]]
   ========================================================= */
S.bars=function(host,cfg){
 var SE=cfg.sets,cur=0;
 var sv=shell(host,(SE.length>1?chips("bs",SE.map(function(x){return x[0]}),0):'')+'<div id="bsS"></div>',"bssv","0 0 1000 620");
 function fmt(v){return U.num(v)}
 function draw(){var s=SE[cur],D=s[2],mx=Math.max.apply(null,D.map(function(d){return d[1]})),n=D.length,x0=90,x1=960,y0=520,top=110,bw=Math.min(120,(x1-x0)/n*0.62),h='';
  h+=txt(500,50,esc(s[0]),{a:"middle",s:28,w:800,c:GOLD,f:"var(--f-h)"})+txt(500,84,esc(s[1]),{a:"middle",s:18,w:600,c:css("--muted")});
  for(var g=0;g<=4;g++){var yy=y0-(y0-top)*g/4;h+='<path d="M'+x0+' '+yy+'H'+x1+'" stroke="'+css("--line")+'" stroke-width="'+(g?1:2)+'"/>'}
  D.forEach(function(d,i){var cx=x0+(x1-x0)*(i+.5)/n,hh=(y0-top)*d[1]/mx,c=i===n-1?GOLD:TER;
   h+='<rect x="'+(cx-bw/2)+'" y="'+(y0-hh)+'" width="'+bw+'" height="'+hh+'" rx="8" fill="'+c+'" style="transform-origin:'+cx+'px '+y0+'px;animation:txbar .8s '+(i*.08)+'s both"/>'+
    txt(cx,y0-hh-12,fmt(d[1]),{a:"middle",s:22,w:800,c:css("--text"),f:"var(--f-m)"})+wrap(d[0],12).slice(0,2).map(function(l,k){return txt(cx,y0+30+k*22,esc(l),{a:"middle",s:18,w:700,c:css("--muted")})}).join("")});
  sv.innerHTML=h}
 function side(){$("#bsS",host).innerHTML='<div class="tl-card"><h3>'+SE[cur][0]+'</h3><p>'+SE[cur][3]+'</p></div>'}
 bindC(host,"bs",function(i){cur=i;U.flip();draw();side()});
 draw();side();return function(){}};

/* =========================================================
   Kutubxona sahifasi uchun bezak (tarix.html)
   ========================================================= */
if(window.PH_SUBJ&&PH_SUBJ.id==="tarix")PH_SUBJ.hero=function(){
 var dc=document.documentElement.getAttribute("data-course");return dc==="t5r"?heroT5r():dc==="t10"?heroT10():dc==="t8"?heroT8():dc==="t7r"?heroT7().replace(">ASRLAR<",">ВЕКА<").replace("BUYUK IPAK YO‘LI","ШЁЛКОВЫЙ ПУТЬ"):dc==="t7"?heroT7():dc==="t6"?heroT6():heroT11()};
/* 6-sinf: piramidalar va Sfinks, yunon ibodatxonasi, Quyosh diski — «Qadimgi dunyo» */
/* 5-sinf (rus): ochiq kitob — undan tarix sahifalari: qoyatosh rasmi, minora, kema, globus */
function heroT5r(){var G="#f0a848",T="#2a9d8f",R="#d1495b",i;
 var stars="";for(i=0;i<26;i++){stars+='<circle cx="'+((i*163)%500+10)+'" cy="'+((i*47)%100+8)+'" r="'+(i%4?1:1.6)+'" fill="#fdf3dc" opacity="'+(i%3?.35:.8)+'"/>'}
 var sparks="";for(i=0;i<12;i++){var a=-Math.PI*(0.12+0.76*i/11),r=118+(i%3)*14;sparks+='<circle class="h5-sp" style="animation-delay:'+(i*.25)+'s" cx="'+(260+Math.cos(a)*r).toFixed(1)+'" cy="'+(214+Math.sin(a)*r*.82).toFixed(1)+'" r="'+(i%2?2:3)+'" fill="'+(i%3?G:"#fff3c4")+'"/>'}
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><linearGradient id="h5s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071a1d"/><stop offset=".7" stop-color="#123a3c"/><stop offset="1" stop-color="#2a5b55"/></linearGradient><radialGradient id="h5g"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient><clipPath id="h5c"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath></defs>'+
 '<style>.h5-sp{animation:h5tw 3s ease-in-out infinite}@keyframes h5tw{0%,100%{opacity:.2}50%{opacity:1}}@media (prefers-reduced-motion:reduce){.h5-sp{animation:none}}</style>'+
 '<g clip-path="url(#h5c)"><rect width="520" height="300" fill="url(#h5s)"/>'+stars+'<ellipse cx="260" cy="200" rx="200" ry="120" fill="url(#h5g)"/>'+
 /* qoyatosh: ovchi va kiyik */'<g transform="translate(70 120)"><rect x="-8" y="-6" width="96" height="70" rx="10" fill="#8a5a3a"/><path d="M10 44l10-18 10 18M20 26v-12m0 4l-8 6m8-6l10-4" stroke="#f3d1a0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M48 40q8-12 22-8l6-8 2 8q4 6-2 10l2 10M56 40l-2 12M66 42l2 10" stroke="#f3d1a0" stroke-width="3" fill="none" stroke-linecap="round"/></g>'+
 /* minora (Kalon) */'<g transform="translate(212 64)"><path d="M14 0h20l6 124H8z" fill="#d9a35a"/><path d="M10 30h28M9 60h30M8 90h32" stroke="#a8713a" stroke-width="3"/><rect x="10" y="-8" width="28" height="10" rx="3" fill="#e9c07a"/><path d="M14 -8l10-14 10 14" fill="'+T+'"/></g>'+
 /* globus */'<g transform="translate(318 74)"><circle cx="40" cy="40" r="38" fill="'+T+'"/><path d="M18 22q14 6 10 18t8 22M52 10q-8 14 6 22t14 18" stroke="#9ad8c8" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="40" rx="38" ry="14" fill="none" stroke="#fdf3dc" stroke-opacity=".4"/><path d="M40 78v14M24 94h32" stroke="'+G+'" stroke-width="5" stroke-linecap="round"/></g>'+
 /* kema */'<g transform="translate(392 150)"><path d="M0 30h76l-12 18H12z" fill="#7a4a2a"/><path d="M36 30V-6" stroke="#5a3a20" stroke-width="3"/><path d="M38 -4q26 14 0 30z" fill="#fdf3dc"/><path d="M34 0q-22 12 0 26z" fill="#efe0c0"/><path d="M38 -6l12 -4-12-4z" fill="'+R+'"/></g>'+
 sparks+
 /* ochiq kitob */'<g transform="translate(260 222)"><path d="M0 0q-70-26-170-10v58q100-14 170 10z" fill="#fdf3dc"/><path d="M0 0q70-26 170-10v58q-100-14-170 10z" fill="#f4e6c6"/><path d="M0 0v58" stroke="#c9a46a" stroke-width="2"/><path d="M-150 8q70-10 140 6M-150 22q70-10 140 6M-150 36q70-10 140 6M10 14q70-16 140-6M10 28q70-16 140-6M10 42q70-16 140-6" stroke="#c9b48a" stroke-width="1.6" fill="none"/><path d="M-174 52q90-12 174 12 84-24 174-12v8q-90-10-174 12-84-22-174-12z" fill="'+R+'"/></g>'+
 '<text x="260" y="38" text-anchor="middle" fill="'+G+'" style="font:900 24px var(--f-h);letter-spacing:.1em">РАССКАЗЫ ПО ИСТОРИИ</text>'+
 '<text x="260" y="292" text-anchor="middle" fill="#fdf3dc" opacity=".85" style="font:700 10px var(--f-m);letter-spacing:.28em">5 КЛАСС · ОТ ДРЕВНОСТИ ДО XXI ВЕКА</text></g>'+
 '<rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="'+G+'" stroke-width="3" opacity=".75"/><rect x="16" y="12" width="488" height="276" rx="20" fill="none" stroke="'+T+'" stroke-width="1.5" opacity=".6"/></svg>'}
function heroT6(){var G="#e8b54a",L="#3b6fd6",i;
 var stars="";for(i=0;i<30;i++){stars+='<circle cx="'+((i*149)%500+10)+'" cy="'+((i*53)%110+8)+'" r="'+(i%4?1:1.7)+'" fill="#f4ead2" opacity="'+(i%3?.35:.75)+'"/>'}
 var cols="";for(i=0;i<6;i++){var x=330+i*28;cols+='<rect x="'+x+'" y="150" width="14" height="86" fill="#e9dcc0"/><path d="M'+(x+3)+' 152v82M'+(x+7)+' 152v82M'+(x+11)+' 152v82" stroke="#b8a77f" stroke-width="1"/>'}
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><linearGradient id="h6s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1736"/><stop offset=".65" stop-color="#2c2a4a"/><stop offset="1" stop-color="#c98a45"/></linearGradient><radialGradient id="h6sun"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><clipPath id="h6c"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath></defs>'+
 '<g clip-path="url(#h6c)"><rect width="520" height="300" fill="url(#h6s)"/>'+stars+'<circle cx="250" cy="96" r="60" fill="url(#h6sun)"/><circle cx="250" cy="96" r="22" fill="#ffd98a" class="h6-sun"/>'+
 /* piramidalar */'<path d="M40 250L120 120 200 250z" fill="#d9a35a"/><path d="M120 120L200 250H150z" fill="#b07a3a"/><path d="M170 250L222 168 274 250z" fill="#cf9a52"/><path d="M222 168L274 250H246z" fill="#a8713a"/>'+
 /* sfinks */'<path d="M70 250v-22h40l8-14q10-6 16 2v34z" fill="#8a5a2e"/><path d="M118 214q2-12 10-12t10 12" fill="#8a5a2e"/>'+
 /* yunon ibodatxonasi */'<g><path d="M318 150l88-34 88 34z" fill="#e9dcc0" stroke="'+G+'" stroke-width="2"/><rect x="318" y="142" width="176" height="10" fill="#d8c9a6"/>'+cols+'<rect x="314" y="236" width="184" height="8" fill="#d8c9a6"/><rect x="306" y="244" width="200" height="8" fill="#c9b893"/></g>'+
 /* qum */'<path d="M0 252q130-14 260-2t260-4v54H0z" fill="#b97d3e"/><path d="M0 270q160-12 300 0t220-6v36H0z" fill="#8f5a2a"/>'+
 '<text x="260" y="40" text-anchor="middle" fill="'+G+'" style="font:900 26px var(--f-h);letter-spacing:.12em">QADIMGI DUNYO</text>'+
 '<text x="260" y="287" text-anchor="middle" fill="#f4ead2" opacity=".9" style="font:700 11px var(--f-m);letter-spacing:.3em">MISR · BOBIL · YUNON · RIM</text></g>'+
 '<rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="'+G+'" stroke-width="3" opacity=".75"/><rect x="16" y="12" width="488" height="276" rx="20" fill="none" stroke="'+L+'" stroke-width="1.5" opacity=".6"/></svg>'}
/* 7-sinf: Somoniylar maqbarasi, Ipak yo‘li karvoni, cho‘l va yulduzli osmon */
function heroT7(){var G="#e0a35a",T="#3fb6a8",R="#c75b39",i,k;
 var stars="";for(i=0;i<34;i++){var x=(i*137.5)%500+10,y=(i*61.3)%120+8;stars+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(i%5?1:1.8)+'" fill="#f6ead6" opacity="'+(i%3?.35:.7)+'"/>'}
 /* maqbara g‘isht terimi */
 var br="";for(var y=0;y<6;y++)for(var x=0;x<6;x++){var X=206+x*18,Y=148+y*16,v=(x+y)%2;for(k=0;k<3;k++)br+=v?'<rect x="'+(X+1+k*5.6).toFixed(1)+'" y="'+(Y+1)+'" width="4" height="13" fill="'+G+'" opacity=".55"/>':'<rect x="'+(X+1)+'" y="'+(Y+1+k*5).toFixed(1)+'" width="15" height="3.6" fill="'+G+'" opacity=".55"/>'}
 var camel=function(x,y,s,d){return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="#0d0805"><g class="h7-cam" style="animation-delay:'+d+'s"><path d="M0 0q2-10 10-9 5-12 13-3 4-8 10-4 4-1 6-8l5-9q4-3 6 1l-3 6q-3 4-1 9 0 8-8 12v17h-3l-2-14q-6 2-13 1l-2 13h-3l-1-15q-8-4-11-6z"/><path d="M8 8v14h-3v-13zM14 9v13h-3v-12z"/></g></g>'};
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><linearGradient id="h7s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a33"/><stop offset=".62" stop-color="#3a2a22"/><stop offset="1" stop-color="#c7743f"/></linearGradient><radialGradient id="h7m"><stop offset="0" stop-color="#ffe6b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe6b0" stop-opacity="0"/></radialGradient><clipPath id="h7c"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath></defs>'+
 '<g clip-path="url(#h7c)"><rect x="0" y="0" width="520" height="300" fill="url(#h7s)"/>'+stars+'<circle cx="420" cy="62" r="46" fill="url(#h7m)"/><circle cx="420" cy="62" r="17" fill="#ffe6b0"/>'+
 /* uzoq tog‘lar */'<path d="M0 214l60-40 40 22 56-48 50 38 40-20 70 44 60-36 64 30 80-30v126H0z" fill="#2a1a12" opacity=".8"/>'+
 /* maqbara */'<g><path d="M196 252V146h128v106z" fill="#5a3320"/>'+br+'<path d="M196 146h128" stroke="'+G+'" stroke-width="3"/><path d="M200 146q0-46 60-50 60 4 60 50z" fill="#6b3d26" stroke="'+G+'" stroke-width="2.5"/><path d="M252 96q8-14 16 0" fill="none" stroke="'+G+'" stroke-width="2"/>'+
 [196,324].map(function(x){return '<path d="M'+(x-6)+' 146q6-14 12 0z" fill="#6b3d26" stroke="'+G+'" stroke-width="1.6"/>'}).join("")+
 '<path d="M244 252v-40q16-22 32 0v40z" fill="#120a06" stroke="'+G+'" stroke-width="2.5"/><path d="M236 252v-46q24-34 48 0v46" fill="none" stroke="'+T+'" stroke-width="2" opacity=".8"/></g>'+
 /* cho‘l qumtepalari */'<path d="M0 250q90-22 170-4t180-6 170 2v60H0z" fill="#b7652f"/><path d="M0 268q120-18 260 0t260-4v36H0z" fill="#8f4a22"/>'+
 /* Ipak yo‘li */'<path class="h7-road" d="M18 286q120-40 240-30t250-30" fill="none" stroke="#ffe6b0" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round" opacity=".8"/>'+
 camel(40,232,.95,0)+camel(92,236,.85,.3)+camel(138,240,.75,.6)+
 '<text x="420" y="160" text-anchor="middle" fill="'+G+'" style="font:900 34px var(--f-h);letter-spacing:.04em">IV–XIII</text><text x="420" y="182" text-anchor="middle" fill="#f6ead6" opacity=".85" style="font:700 11px var(--f-m);letter-spacing:.3em">ASRLAR</text>'+
 '<text x="420" y="214" text-anchor="middle" fill="'+T+'" style="font:800 12px var(--f-m);letter-spacing:.22em">BUYUK IPAK YO‘LI</text></g>'+
 '<rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="'+G+'" stroke-width="3" opacity=".7"/><rect x="16" y="12" width="488" height="276" rx="20" fill="none" stroke="'+R+'" stroke-width="1.5" opacity=".6"/></svg>'}
/* 8-sinf: Go‘ri Amir qovurg‘ali feruza gumbazi, Registon peshtoqlari, lojuvard osmon */
function heroT8(){var G="#e3b45a",T="#3cc0c8",L="#2f5fb8",i;
 var stars="";for(i=0;i<36;i++){var x=(i*131.7)%500+10,y=(i*47.9)%118+8;stars+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(i%5?1:1.8)+'" fill="#eef3ff" opacity="'+(i%3?.35:.75)+'"/>'}
 /* qovurg‘ali gumbaz */
 var rib="";for(i=-5;i<=5;i++){var x=260+i*9.5;rib+='<path d="M'+(260+i*2)+' 58Q'+(260+i*12.5)+' 72 '+x.toFixed(1)+' 132" fill="none" stroke="#1d6f86" stroke-width="2" opacity=".85"/>'}
 /* peshtoq */
 var portal=function(cx,w,h,c){var x=cx-w/2,y=250-h,aw=w*.5,ax=cx-aw/2;
  return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#1b2b55" stroke="'+G+'" stroke-width="2"/>'+
  '<rect x="'+(x+5)+'" y="'+(y+5)+'" width="'+(w-10)+'" height="'+(h-10)+'" fill="none" stroke="'+c+'" stroke-width="2.5" stroke-dasharray="5 3" opacity=".9"/>'+
  '<path d="M'+ax+' 250V'+(y+h*.42)+'Q'+cx+' '+(y+h*.12)+' '+(ax+aw)+' '+(y+h*.42)+'V250z" fill="#0b1430" stroke="'+G+'" stroke-width="2"/>'+
  '<path d="M'+(ax+6)+' 250V'+(y+h*.46)+'Q'+cx+' '+(y+h*.2)+' '+(ax+aw-6)+' '+(y+h*.46)+'" fill="none" stroke="'+c+'" stroke-width="1.6" opacity=".8"/>'+
  '<circle cx="'+cx+'" cy="'+(y+h*.27)+'" r="5" fill="none" stroke="'+G+'" stroke-width="1.5"/></g>'};
 var minaret=function(x,h){return '<g><rect x="'+(x-7)+'" y="'+(250-h)+'" width="14" height="'+h+'" fill="#21386c" stroke="'+G+'" stroke-width="1.4"/>'+
  [0.25,0.5,0.75].map(function(k){return '<rect x="'+(x-7)+'" y="'+(250-h*k).toFixed(0)+'" width="14" height="4" fill="'+T+'"/>'}).join("")+
  '<path d="M'+(x-10)+' '+(250-h)+'h20l-3-8h-14z" fill="'+G+'"/><path d="M'+(x-6)+' '+(258-h-8)+'q6-12 12 0z" fill="'+T+'"/></g>'};
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><linearGradient id="h8s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1433"/><stop offset=".6" stop-color="#1d2c63"/><stop offset="1" stop-color="#5b4a7a"/></linearGradient><radialGradient id="h8m"><stop offset="0" stop-color="#fff1c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></radialGradient><linearGradient id="h8d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f8ea3"/><stop offset=".45" stop-color="#5fe0e6"/><stop offset="1" stop-color="#16708a"/></linearGradient><clipPath id="h8c"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath></defs>'+
 '<g clip-path="url(#h8c)"><rect width="520" height="300" fill="url(#h8s)"/>'+stars+'<circle cx="96" cy="64" r="44" fill="url(#h8m)"/><path class="h8-moon" d="M96 46a18 18 0 1 0 14 30 15 15 0 1 1-14-30z" fill="#fff1c4"/>'+
 /* yon peshtoqlar */portal(92,92,118,T)+portal(428,92,118,T)+minaret(40,150)+minaret(480,150)+
 /* markaziy baraban va gumbaz */'<rect x="214" y="132" width="92" height="40" fill="#21386c" stroke="'+G+'" stroke-width="2"/><path d="M214 146h92" stroke="'+T+'" stroke-width="3"/><path d="M214 158h92" stroke="'+G+'" stroke-width="1" opacity=".7"/>'+
 '<path class="h8-dome" d="M208 134Q206 70 260 56Q314 70 312 134z" fill="url(#h8d)" stroke="'+G+'" stroke-width="2.2"/>'+rib+'<path d="M260 56v-16" stroke="'+G+'" stroke-width="2.5"/><circle cx="260" cy="36" r="4" fill="'+G+'"/>'+
 portal(260,128,96,G)+
 /* zamin */'<path d="M0 250h520v50H0z" fill="#121c3d"/><path d="M0 250h520" stroke="'+G+'" stroke-width="2"/>'+
 '<text x="260" y="276" text-anchor="middle" fill="'+G+'" style="font:900 15px var(--f-h);letter-spacing:.22em">XIII–XV ASRLAR</text>'+
 '<text x="260" y="292" text-anchor="middle" fill="#eef3ff" opacity=".85" style="font:700 9.5px var(--f-m);letter-spacing:.32em">AMIR TEMUR VA TEMURIYLAR</text></g>'+
 '<rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="'+G+'" stroke-width="3" opacity=".75"/><rect x="16" y="12" width="488" height="276" rx="20" fill="none" stroke="'+T+'" stroke-width="1.5" opacity=".6"/></svg>'}
/* 10-sinf: arxiv va jadid gazetasi — Kalon minorasi, bug‘ parovozi, gazeta sahifasi, siyoh va zang qizil */
function heroT10(){var S="#e8d2a6",R="#b5543a",I="#2a1d14",i;
 var lines="";for(i=0;i<7;i++){lines+='<rect x="'+(350+(i%2)*62)+'" y="'+(112+Math.floor(i/2)*16)+'" width="54" height="3.5" fill="#6a5338" opacity=".7"/><rect x="'+(350+(i%2)*62)+'" y="'+(119+Math.floor(i/2)*16)+'" width="40" height="3" fill="#8a7352" opacity=".6"/>'}
 var bands="";for(i=0;i<9;i++){var y=88+i*16;bands+='<rect x="'+(130-i*.6).toFixed(1)+'" y="'+y+'" width="'+(28+i*1.2).toFixed(1)+'" height="4" fill="'+R+'" opacity=".55"/>'}
 var puffs="";for(i=0;i<3;i++)puffs+='<circle class="h10-puff" style="animation-delay:'+(i*.8)+'s" cx="246" cy="196" r="12" fill="#efe2c4" opacity=".55"/>';
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><linearGradient id="h10s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1e"/><stop offset=".6" stop-color="#6e4a30"/><stop offset="1" stop-color="#c88a52"/></linearGradient><clipPath id="h10c"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath></defs>'+
 '<g clip-path="url(#h10c)"><rect width="520" height="300" fill="url(#h10s)"/><circle cx="420" cy="70" r="40" fill="#f3d9a0" opacity=".18"/><circle cx="420" cy="70" r="20" fill="#f3d9a0" opacity=".55"/>'+
 /* Kalon minorasi */'<g><path d="M124 250L130 70h40l6 180z" fill="#a87a4a"/>'+bands+'<path d="M122 70h56l-6-14h-44z" fill="#8a5a33"/><path d="M128 56q22-26 44 0z" fill="#8a5a33"/><path d="M150 30v-8" stroke="#8a5a33" stroke-width="3"/></g>'+
 /* gumbaz */'<path d="M40 250v-50h70v50z" fill="#9a6e44"/><path d="M42 200q33-50 66 0z" fill="#3f8a8a"/>'+
 /* gazeta */'<g class="h10-paper"><g transform="rotate(4 400 150)"><rect x="336" y="64" width="140" height="170" fill="'+S+'" stroke="'+I+'" stroke-width="2"/><text x="406" y="92" text-anchor="middle" fill="'+I+'" style="font:900 19px var(--f-h)">Oyina</text><path d="M344 100h124" stroke="'+I+'" stroke-width="2"/>'+lines+'<rect x="350" y="176" width="116" height="46" fill="'+R+'" opacity=".25"/><text x="408" y="205" text-anchor="middle" fill="'+R+'" style="font:900 14px var(--f-h)">1913</text></g></g>'+
 /* temiryo‘l va parovoz */'<path d="M0 252h520" stroke="'+I+'" stroke-width="4"/><path d="M0 259h520" stroke="'+I+'" stroke-width="2" stroke-dasharray="10 10"/>'+
 '<g class="h10-train"><rect x="190" y="212" width="46" height="36" rx="4" fill="'+I+'"/><path d="M236 222h40a10 10 0 0 1 10 10v16h-50z" fill="#3a2a20"/><rect x="240" y="198" width="12" height="24" fill="'+I+'"/><circle cx="204" cy="250" r="9" fill="#1a120c" stroke="#8a6a4a" stroke-width="2.5"/><circle cx="228" cy="250" r="9" fill="#1a120c" stroke="#8a6a4a" stroke-width="2.5"/><circle cx="266" cy="251" r="6" fill="#1a120c"/><rect x="198" y="218" width="18" height="14" fill="#f3d9a0" opacity=".8"/>'+
 '<rect x="120" y="220" width="64" height="28" rx="3" fill="'+R+'"/><circle cx="134" cy="251" r="6" fill="#1a120c"/><circle cx="170" cy="251" r="6" fill="#1a120c"/></g>'+puffs+
 '<path d="M0 262h520v38H0z" fill="#2a1d14"/>'+
 '<text x="260" y="282" text-anchor="middle" fill="'+S+'" style="font:900 15px var(--f-h);letter-spacing:.22em">XIX–XX ASRLAR</text>'+
 '<text x="260" y="294" text-anchor="middle" fill="'+S+'" opacity=".8" style="font:700 8.5px var(--f-m);letter-spacing:.32em">MUSTAMLAKADAN MUSTAQILLIKKA</text></g>'+
 '<rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="'+S+'" stroke-width="3" opacity=".75"/><rect x="16" y="12" width="488" height="276" rx="20" fill="none" stroke="'+R+'" stroke-width="1.5" opacity=".7"/></svg>'}
function heroT11(){
 var G="#d9a441",st="";for(var j=0;j<3;j++)for(var i=0;i<3+j;i++){var cx=96-i*13,cy=12+j*11,p="";for(var k=0;k<10;k++){var a=-Math.PI/2+k*Math.PI/5,r=k%2?2.1:5;p+=(k?"L":"M")+(cx+r*Math.cos(a)).toFixed(1)+" "+(cy+r*Math.sin(a)).toFixed(1)}st+='<path d="'+p+'Z" fill="#fff"/>'}
 var rays="";for(var k=0;k<24;k++){var a=Math.PI+k*Math.PI/23,x=260+Math.cos(a)*175,y=176+Math.sin(a)*175;rays+='<path d="M260 176L'+x.toFixed(0)+' '+y.toFixed(0)+'" stroke="'+G+'" stroke-opacity="'+(k%2?.18:.32)+'" stroke-width="'+(k%2?2:4)+'"/>'}
 var tile="";for(var y=0;y<3;y++)for(var x=0;x<16;x++){var cx=36+x*30,cy=214+y*30;tile+='<path d="M'+cx+' '+(cy-11)+'L'+(cx+11)+' '+cy+'L'+cx+' '+(cy+11)+'L'+(cx-11)+' '+cy+'Z" fill="none" stroke="'+G+'" stroke-opacity=".35"/><rect x="'+(cx-7.5)+'" y="'+(cy-7.5)+'" width="15" height="15" fill="none" stroke="'+G+'" stroke-opacity=".35" transform="rotate(45 '+cx+' '+cy+') rotate(45 '+cx+' '+cy+')"/>'}
 var arch='M120 290V150Q120 70 200 44Q240 30 260 6Q280 30 320 44Q400 70 400 150V290';
 return '<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><clipPath id="tha"><path d="'+arch+'Z"/></clipPath><radialGradient id="thr"><stop offset="0" stop-color="#f3c96b" stop-opacity=".55"/><stop offset="1" stop-color="#f3c96b" stop-opacity="0"/></radialGradient><linearGradient id="thg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e4c7a"/><stop offset="1" stop-color="#0a2140"/></linearGradient></defs>'+
 '<g clip-path="url(#tha)"><rect x="100" y="0" width="320" height="300" fill="url(#thg)"/>'+rays+'<circle cx="260" cy="176" r="70" fill="url(#thr)"/></g>'+
 '<path d="'+arch+'" fill="none" stroke="'+G+'" stroke-width="5"/><path d="M134 290V152Q134 82 206 58Q244 45 260 24Q276 45 314 58Q386 82 386 152V290" fill="none" stroke="'+G+'" stroke-opacity=".5" stroke-width="2"/>'+
 '<path d="M40 290V120h56v170M424 290V120h56v170" fill="none" stroke="'+G+'" stroke-opacity=".55" stroke-width="3"/><path d="M34 120h68M418 120h68" stroke="'+G+'" stroke-width="4"/><circle cx="68" cy="104" r="10" fill="none" stroke="'+G+'" stroke-width="3"/><circle cx="452" cy="104" r="10" fill="none" stroke="'+G+'" stroke-width="3"/>'+
 '<g transform="translate(196 92)"><path d="M0 0v120" stroke="'+G+'" stroke-width="4"/><g transform="translate(2 2)"><path d="M0 0h126c-8 14 8 30 0 44 8 14-8 30 0 44H0z" fill="#0099b5"/><path d="M0 29h126v3H0zM0 57h126v3H0z" fill="#ce1126"/><path d="M0 32h126v25H0z" fill="#fff"/><path d="M0 60h126c-6 9 6 19 0 28H0z" fill="#1eb53a"/><circle cx="20" cy="14" r="9" fill="#fff"/><circle cx="24" cy="14" r="7.8" fill="#0099b5"/>'+st+'</g></g>'+
 '<text x="260" y="262" text-anchor="middle" fill="'+G+'" style="font:900 40px var(--f-h);letter-spacing:.06em">1991</text><text x="260" y="286" text-anchor="middle" fill="#f5eedc" opacity=".8" style="font:700 13px var(--f-m);letter-spacing:.35em">MUSTAQILLIK</text></svg>'};
})();
