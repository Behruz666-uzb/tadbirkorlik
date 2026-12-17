/* =========================================================
   Fizika o‘yinlari. PH.GAMES[type] = {t, ic, c, run(host, data, topic)}
     match   — juftini top (xotira kartalari)
     bins    — saralash (sudrab qutilarga)
     updown  — oshadimi, kamayadimi, o‘zgarmaydimi?
     estimate— ko‘z bilan taxmin (slider), yaqinlik bo‘yicha ochko
     pickvec — natijaviy kuch vektorini top
   Jamoa rejimi yoqilsa, ochkolar navbatdagi jamoaga yoziladi.
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,esc=U.esc,tr=PL.tr,ic=U.ic,num=U.num,G=PH.GAMES;
function turnTag(){return U.teams.on()?'<span class="g-turn t'+U.teams.turn()+'">'+esc(U.teams.name(U.teams.turn()))+' — '+tr("navbat")+'</span>':''}
function endScreen(host,title,big,sub,again){host.innerHTML='<div class="g-end">'+ic("star","big")+'<h3>'+title+'</h3><div class="big-n">'+big+'</div><p>'+(sub||"")+'</p><button class="pbtn gold big" id="gAg">'+ic("reset")+tr("Qayta")+'</button></div>';$("#gAg",host).onclick=again;U.win();U.confetti()}

/* ---------- 1) Juftini top ---------- */
G.match={t:"Juftini top",ic:"grid",c:"#22d3ee",run:function(host,d){
 function start(){var cards=[];d.pairs.forEach(function(p,i){cards.push({k:i,h:p[0]});cards.push({k:i,h:p[1]})});cards=U.shuffle(cards);var open=[],found=0,moves=0,lock=false;
  host.innerHTML='<div class="g-top"><h3>'+(d.title||tr("Juftini top"))+'</h3>'+turnTag()+'<div class="g-stat"><span>'+tr("Topildi")+' <b id="mF">0</b>/'+d.pairs.length+'</span><span>'+tr("Yurishlar")+' <b id="mM">0</b></span></div></div>'+
  '<div class="mem" style="--cols:'+(cards.length>12?5:4)+'">'+cards.map(function(c,i){return '<button class="mc" data-i="'+i+'"><div class="back">?</div><div class="face">'+c.h+'</div></button>'}).join("")+'</div>';
  $$(".mc",host).forEach(function(b){b.onclick=function(){if(lock||b.classList.contains("open")||b.classList.contains("done"))return;b.classList.add("open");U.flip();open.push(b);
   if(open.length===2){moves++;$("#mM",host).textContent=moves;lock=true;var a=cards[+open[0].dataset.i],c=cards[+open[1].dataset.i],pair=open;
    if(a.k===c.k){setTimeout(function(){pair.forEach(function(x){x.classList.add("done")});U.ok();U.teams.add(undefined,1);found++;$("#mF",host).textContent=found;open=[];lock=false;
     if(found===d.pairs.length)setTimeout(function(){endScreen(host,tr("Barakalla!"),moves,tr("Yurishlar"),start)},700)},400)}
    else{setTimeout(function(){pair.forEach(function(x){x.classList.add("bad")});U.no()},500);setTimeout(function(){pair.forEach(function(x){x.classList.remove("open","bad")});open=[];lock=false;U.teams.next();var tt=$(".g-turn",host);if(tt)tt.outerHTML=turnTag()},1300)}}}})}
 start()}};

/* ---------- 2) Saralash ---------- */
G.bins={t:"Saralash",ic:"sim",c:"#a78bfa",run:function(host,d){
 function start(){var items=U.shuffle(d.items),done=0,err=0,sel=null,cols=["#22d3ee","#f472b6","#fbbf24","#4ade80"];
  host.innerHTML='<div class="g-top"><h3>'+(d.title||tr("Saralash"))+'</h3>'+turnTag()+'<div class="g-stat"><span>'+ic("check")+' <b id="bD">0</b>/'+items.length+'</span><span>'+ic("close")+' <b id="bE">0</b></span></div></div>'+
  '<p class="g-hint">'+tr("Sudrab qo‘ying yoki kartani bosib, so‘ng qutini tanlang")+'</p><div class="pool" id="bPool">'+items.map(function(it,i){return '<div class="card" data-i="'+i+'">'+it[0]+'</div>'}).join("")+'</div>'+
  '<div class="bins" style="--n:'+d.bins.length+'">'+d.bins.map(function(b,i){return '<div class="bin" data-b="'+i+'" style="--bc:'+(b[1]||cols[i])+'"><h4>'+b[0]+'</h4></div>'}).join("")+'</div><div id="bFb"></div>';
  function put(card,bin){var it=items[+card.dataset.i],bi=+bin.dataset.b;
   if(it[1]===bi){card.classList.remove("sel");card.remove();var c=document.createElement("div");c.className="chip";c.innerHTML=it[0];bin.appendChild(c);done++;$("#bD",host).textContent=done;U.ok();U.teams.add(undefined,1);
    if(it[2])$("#bFb",host).innerHTML='<p class="g-hint">'+ic("bulb")+' '+it[2]+'</p>';
    if(done===items.length)setTimeout(function(){endScreen(host,tr("Barakalla!"),done+"/"+items.length,tr("Noto‘g‘ri")+": "+err,start)},600)}
   else{err++;$("#bE",host).textContent=err;card.classList.remove("no");void card.offsetWidth;card.classList.add("no");U.no();U.teams.next();var tt=$(".g-turn",host);if(tt)tt.outerHTML=turnTag()}
   sel=null}
  $$(".card",host).forEach(function(c){var sx,sy,dragging=false,ghost=null;
   c.addEventListener("pointerdown",function(e){sx=e.clientX;sy=e.clientY;dragging=false;c.setPointerCapture(e.pointerId)});
   c.addEventListener("pointermove",function(e){if(sx===undefined)return;if(!dragging&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){dragging=true;var r=c.getBoundingClientRect();ghost=c.cloneNode(true);ghost.classList.add("drag-on");ghost.style.width=r.width+"px";document.body.appendChild(ghost);c.style.opacity=".3"}
    if(dragging){ghost.style.left=(e.clientX-ghost.offsetWidth/2)+"px";ghost.style.top=(e.clientY-ghost.offsetHeight/2)+"px";$$(".bin",host).forEach(function(b){var r=b.getBoundingClientRect();b.classList.toggle("over",e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)})}});
   c.addEventListener("pointerup",function(e){if(sx===undefined)return;sx=undefined;if(dragging){ghost.remove();c.style.opacity="";var hit=null;$$(".bin",host).forEach(function(b){if(b.classList.contains("over"))hit=b;b.classList.remove("over")});if(hit)put(c,hit)}
    else{$$(".card.sel",host).forEach(function(x){x.classList.remove("sel")});if(sel===c)sel=null;else{sel=c;c.classList.add("sel");U.flip()}}})});
  $$(".bin",host).forEach(function(b){b.addEventListener("click",function(){if(sel)put(sel,b)})})}
 start()}};

/* ---------- 3) Oshadimi, kamayadimi? ---------- */
G.updown={t:"Oshadimi, kamayadimi?",ic:"wave",c:"#fbbf24",run:function(host,d){
 var A={up:["↑","Oshadi","#4ade80"],down:["↓","Kamayadi","#fb7185"],same:["=","O‘zgarmaydi","#60a5fa"]};
 function start(){var Q=U.shuffle(d.qs),i=0,ok=0;
  function show(){if(i>=Q.length){endScreen(host,tr("Natija"),ok+" / "+Q.length,"",start);return}var q=Q[i];
   host.innerHTML='<div class="g-top"><h3>'+(d.title||tr("Oshadimi, kamayadimi?"))+'</h3>'+turnTag()+'<div class="g-stat"><span>'+tr("Raund")+' <b>'+(i+1)+'</b>/'+Q.length+'</span><span>'+tr("Ochko")+' <b>'+ok+'</b></span></div></div>'+
   '<div class="ud"><div class="ud-q">'+q[0]+'</div><div class="ud-b">'+["up","down","same"].map(function(k){return '<button data-a="'+k+'" style="--bc:'+A[k][2]+'"><span class="ar">'+A[k][0]+'</span>'+tr(A[k][1])+'</button>'}).join("")+'</div><div id="udE"></div></div>';
   $$("[data-a]",host).forEach(function(b){b.onclick=function(){var r=b.dataset.a===q[1];$$("[data-a]",host).forEach(function(x){x.disabled=true;x.classList.add(x.dataset.a===q[1]?"ok":"no")});
    if(r){ok++;U.ok();U.teams.add(undefined,1)}else U.no();
    $("#udE",host).innerHTML='<div class="ud-e'+(r?"":" bad")+'">'+(r?"<b>"+tr("To‘g‘ri!")+"</b> ":"<b>"+tr("Noto‘g‘ri")+".</b> ")+(q[2]||"")+'</div><button class="pbtn" id="udN" style="margin-top:1rem">'+tr("Keyingi")+ic("next")+'</button>';
    $("#udN",host).onclick=function(){i++;U.teams.next();show()}}})}
  show()}
 start()}};

/* ---------- 4) Ko‘z bilan taxmin ---------- */
G.estimate={t:"Taxmin qil",ic:"timer",c:"#4ade80",run:function(host,d){
 function start(){var R=U.shuffle(d.rounds).slice(0,d.n||5),i=0,pts=0,anim=0;
  function show(){cancelAnimationFrame(anim);if(i>=R.length){endScreen(host,tr("Natija"),pts+" "+tr("Ochko"),"",start);return}var r=R[i],v=r.start!==undefined?r.start:(r.min+r.max)/2;
   host.innerHTML='<div class="g-top"><h3>'+(d.title||tr("Taxmin qil"))+'</h3>'+turnTag()+'<div class="g-stat"><span>'+tr("Raund")+' <b>'+(i+1)+'</b>/'+R.length+'</span><span>'+tr("Ochko")+' <b>'+pts+'</b></span></div></div>'+
   '<div class="est"><div class="est-art" id="eArt"></div><div><div class="est-q">'+r.q+'</div><div class="est-v" id="eV"></div><input type="range" id="eS" min="'+r.min+'" max="'+r.max+'" step="'+r.step+'" value="'+v+'"><button class="pbtn gold big" id="eGo" style="width:100%;margin-top:.6rem">'+ic("check")+tr("Tekshirish")+'</button><div id="eR"></div></div></div>';
   var s=$("#eS",host);function sv(){$("#eV",host).textContent=num(+s.value)+" "+r.unit}s.oninput=sv;sv();
   if(r.art&&ART[r.art])anim=ART[r.art]($("#eArt",host),r);else if(r.svg){var ea=$("#eArt",host);ea.innerHTML=r.svg;ea.style.color="var(--text)"}
   $("#eGo",host).onclick=function(){var g=+s.value,e=Math.abs(g-r.ans)/Math.abs(r.ans||1),p=e<=.05?3:e<=.15?2:e<=.3?1:0;pts+=p;if(p)U.teams.add(undefined,p);(p>=2?U.ok:p?U.flip:U.no)();
    s.disabled=true;this.disabled=true;var pos=Math.max(0,Math.min(100,100-e*250));
    $("#eR",host).innerHTML='<div class="meter"><i style="left:'+pos+'%"></i></div><div class="est-r"><b>'+tr(p>=3?"Juda yaqin!":p>=1?"Yaqin":"Uzoq")+'</b> (+'+p+') — '+tr("Haqiqiy qiymat")+': <b>'+num(r.ans)+' '+r.unit+'</b>'+(r.why?'<br>'+r.why:'')+'</div><button class="pbtn" id="eN" style="margin-top:.8rem">'+tr("Keyingi")+ic("next")+'</button>';
    $("#eN",host).onclick=function(){i++;U.teams.next();show()}}}
  show();PH.onCleanup(function(){cancelAnimationFrame(anim)})}
 start()}};
/* taxmin uchun jonli rasmlar */
var ART={
 pend:function(el,r){el.innerHTML='<svg viewBox="0 0 400 320"><rect x="120" y="14" width="160" height="10" fill="#94a3b8"/><g id="pg"><line x1="200" y1="24" x2="200" y2="'+(24+r.l*100)+'" stroke="currentColor" stroke-width="3"/><circle cx="200" cy="'+(34+r.l*100)+'" r="14" fill="#22d3ee"/></g><text x="16" y="300" font-family="JetBrains Mono" font-weight="700" font-size="20" fill="#94a3b8">l = '+num(r.l)+' m'+(r.g&&r.g!==9.81?' · g = '+num(r.g)+' m/s²':'')+'</text></svg>';
  el.style.color="var(--text)";var g=$("#pg",el),w=Math.sqrt((r.g||9.81)/r.l),t0=performance.now(),id=0;(function f(ts){if(!el.isConnected)return;var a=14*Math.cos(w*(ts-t0)/1000*(r.slow?1:1));g.setAttribute("transform","rotate("+a+" 200 24)");id=requestAnimationFrame(f)})(t0);return id},
 spring:function(el,r){el.innerHTML='<svg viewBox="0 0 400 320"><rect x="140" y="10" width="120" height="10" fill="#94a3b8"/><path id="sp" fill="none" stroke="currentColor" stroke-width="3"/><rect id="sb" x="170" width="60" height="50" rx="6" fill="#a78bfa"/><text x="16" y="300" font-family="JetBrains Mono" font-weight="700" font-size="20" fill="#94a3b8">k = '+r.k+' N/m · m = '+num(r.m)+' kg</text></svg>';
  el.style.color="var(--text)";var sp=$("#sp",el),sb=$("#sb",el),w=Math.sqrt(r.k/r.m),t0=performance.now();(function f(ts){if(!el.isConnected)return;var y=150+45*Math.cos(w*(ts-t0)/1000),d="M200 20";for(var c=1;c<=12;c++)d+="L"+(200+(c%2?16:-16))+" "+(20+(y-30)*c/12);d+="L200 "+y;sp.setAttribute("d",d);sb.setAttribute("y",y);requestAnimationFrame(f)})(t0);return 0},
 circ:function(el,r){var sc=!r.R,L='font-family="Lora" font-style="italic" font-weight="700"';
  el.innerHTML='<svg viewBox="0 0 400 320">'+
  /* simlar */'<path d="M70 70H270V250H70Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>'+
  /* manba: chap tomonda, ichki qarshilik bilan */'<rect x="40" y="118" width="60" height="84" rx="10" style="fill:var(--bg2)" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/><line x1="52" y1="140" x2="88" y2="140" stroke="currentColor" stroke-width="5"/><line x1="61" y1="154" x2="79" y2="154" stroke="currentColor" stroke-width="9"/><rect x="58" y="170" width="24" height="22" fill="none" stroke="#f472b6" stroke-width="3"/>'+
  /* iste’molchi: o‘ng tomonda */(sc?'<path d="M270 110V210" stroke="#ef4444" stroke-width="7"/><path d="M256 150l14-14 14 14M256 172l14 14 14-14" stroke="#ef4444" stroke-width="3" fill="none"/>':'<rect x="252" y="118" width="36" height="84" rx="4" style="fill:var(--panel)" stroke="#fbbf24" stroke-width="5"/>')+
  /* yozuvlar — zanjir ichida, ustma-ust tushmaydi */'<text x="116" y="140" '+L+' font-size="23" fill="currentColor">ℰ = '+num(r.E)+' V</text><text x="116" y="188" '+L+' font-size="23" fill="#f472b6">r = '+num(r.r)+' Ω</text>'+
  '<text x="300" y="168" '+L+' font-size="23" fill="'+(sc?'#ef4444':'#fbbf24')+'">R = '+num(r.R)+(sc?'':' Ω')+'</text>'+(sc?'<text x="300" y="196" font-family="Onest,sans-serif" font-size="14" fill="#ef4444">'+PL.tr("qisqa tutashuv")+'</text>':'')+
  '<path d="M140 70h50" stroke="#22d3ee" stroke-width="4"/><path d="M198 70l-12-7v14z" fill="#22d3ee"/><text x="164" y="56" text-anchor="middle" '+L+' font-size="22" fill="#22d3ee">I</text></svg>';el.style.color="var(--text)";return 0}
};

/* ---------- 5) Natijaviy kuchni top ---------- */
G.pickvec={t:"Natijaviy kuchni top",ic:"force",c:"#f472b6",run:function(host,d){
 var K=11,C=200;
 function arr(x,y,col,w,dash){var L=Math.hypot(x,y);if(L<1)return "";var ux=x/L,uy=y/L,h=Math.min(20,L*.4),bx=C+x-ux*h,by=C-y+uy*h;return '<line x1="'+C+'" y1="'+C+'" x2="'+bx+'" y2="'+by+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"'+(dash?' stroke-dasharray="10 6"':'')+'/><path d="M'+(C+x)+' '+(C-y)+'L'+(bx-uy*h*.55)+' '+(by-ux*h*.55)+'L'+(bx+uy*h*.55)+' '+(by+ux*h*.55)+'Z" fill="'+col+'"/>'}
 function grid(){var t='<rect width="400" height="400" fill="none"/>';for(var i=0;i<=400;i+=40)t+='<path d="M'+i+' 0V400M0 '+i+'H400" style="stroke:var(--line)" stroke-width="1"/>';return t+'<circle cx="'+C+'" cy="'+C+'" r="9" style="fill:var(--text)"/>'}
 function round(){var n=Math.random()<.35?3:2,F=[],R={x:0,y:0};for(var k=0;k<n;k++){var a=Math.round(Math.random()*8)*45,m=(2+Math.round(Math.random()*4))*2;F.push({x:m*Math.cos(a*Math.PI/180),y:m*Math.sin(a*Math.PI/180)})}
  F.forEach(function(f){R.x+=f.x;R.y+=f.y});if(Math.hypot(R.x,R.y)<2)return round();
  var cand=[R,{x:F[0].x-F[1].x,y:F[0].y-F[1].y},{x:-R.x,y:-R.y},{x:R.y,y:-R.x}];
  for(var a1=0;a1<4;a1++){if(Math.hypot(cand[a1].x,cand[a1].y)<2)return round();for(var b1=0;b1<a1;b1++)if(Math.hypot(cand[a1].x-cand[b1].x,cand[a1].y-cand[b1].y)<2)return round()}
  var opts=[R,{x:F[0].x-F[1].x,y:F[0].y-F[1].y},{x:-R.x,y:-R.y},{x:R.y,y:-R.x}].map(function(o,i){return {v:o,ok:!i}});
  return {F:F,R:R,o:U.shuffle(opts)}}
 function start(){var N=d.rounds||8,i=0,pts=0;
  function show(){if(i>=N){endScreen(host,tr("Natija"),pts+" / "+N,"",start);return}var r=round(),cols=["#22d3ee","#a78bfa","#4ade80"];
   host.innerHTML='<div class="g-top"><h3>'+(d.title||tr("Natijaviy kuchni top"))+'</h3>'+turnTag()+'<div class="g-stat"><span>'+tr("Raund")+' <b>'+(i+1)+'</b>/'+N+'</span><span>'+tr("Ochko")+' <b>'+pts+'</b></span></div></div>'+
   '<div class="pv"><div class="pv-st"><svg viewBox="0 0 400 400">'+grid()+r.F.map(function(f,k){return arr(f.x*K,f.y*K,cols[k],6)}).join("")+'</svg></div><div><p class="est-q">'+(d.q||"")+'</p><div class="pv-o">'+r.o.map(function(o,k){return '<button data-o="'+k+'"><svg viewBox="0 0 400 400">'+grid()+arr(o.v.x*K*.8,o.v.y*K*.8,"#fbbf24",9)+'</svg></button>'}).join("")+'</div><div id="pvR"></div></div></div>';
   $$("[data-o]",host).forEach(function(b){b.onclick=function(){var o=r.o[+b.dataset.o];$$("[data-o]",host).forEach(function(x){x.disabled=true;x.classList.add(r.o[+x.dataset.o].ok?"ok":"no")});
    if(o.ok){pts++;U.ok();U.teams.add(undefined,1)}else U.no();
    var st=$(".pv-st svg",host);st.innerHTML+=arr(r.R.x*K,r.R.y*K,"#fbbf24",8,1);
    $("#pvR",host).innerHTML='<p class="g-hint" style="margin-top:.8rem">F = '+num(Math.hypot(r.R.x,r.R.y))+' N</p><button class="pbtn" id="pvN">'+tr("Keyingi")+ic("next")+'</button>';$("#pvN",host).onclick=function(){i++;U.teams.next();show()}}})}
  show()}
 start()}};
})();
