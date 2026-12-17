/* =========================================================
   Fizika o‘yinlari (2-qism)
     order   — «Tartibga sol»: elementlarni to‘g‘ri ketma-ketlikda bosish
     tf      — «Rost yoki yolg‘on»: vaqtga qarshi tezkor savollar
     formula — «Formulani yig‘»: formuladagi bo‘sh joyga to‘g‘ri bo‘lakni qo‘yish
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,esc=U.esc,tr=PL.tr,ic=U.ic,num=U.num,G=PH.GAMES,RU=PL.ru;
function L(u,r){return RU?r:u}
function turnTag(){return U.teams.on()?'<span class="g-turn t'+U.teams.turn()+'">'+esc(U.teams.name(U.teams.turn()))+' — '+tr("navbat")+'</span>':''}
function endScreen(host,title,big,sub,again){host.innerHTML='<div class="g-end">'+ic("star","big")+'<h3>'+title+'</h3><div class="big-n">'+big+'</div><p>'+(sub||"")+'</p><button class="pbtn gold big" id="gAg">'+ic("reset")+tr("Qayta")+'</button></div>';$("#gAg",host).onclick=again;U.win();U.confetti()}
function top(d,def,i,n,pts){return '<div class="g-top"><h3>'+(d.title||def)+'</h3>'+turnTag()+'<div class="g-stat"><span>'+tr("Raund")+' <b>'+(i+1)+'</b>/'+n+'</span><span>'+tr("Ochko")+' <b>'+pts+'</b></span></div></div>'}

/* ---------- Tartibga sol ---------- */
G.order={t:"Tartibga sol",ic:"theory",c:"#38bdf8",run:function(host,d){
 function start(){var R=d.rounds,i=0,pts=0;
  function show(){if(i>=R.length){endScreen(host,tr("Natija"),pts+" / "+R.length,"",start);return}var r=R[i],idx=U.shuffle(r.items.map(function(_,k){return k})),got=[],err=0;
   host.innerHTML=top(d,L("Tartibga sol","Расставь по порядку"),i,R.length,pts)+'<div class="ord"><div class="ud-q">'+r.q+'</div><div class="ord-slots">'+r.items.map(function(_,k){return '<div class="ord-s" data-s="'+k+'"><b>'+(k+1)+'</b><span></span></div>'}).join("")+'</div>'+
    '<div class="pool">'+idx.map(function(k){return '<button class="card" data-k="'+k+'">'+r.items[k]+'</button>'}).join("")+'</div><div id="oE"></div></div>';
   $$("[data-k]",host).forEach(function(b){b.onclick=function(){var k=+b.dataset.k;if(k===got.length){got.push(k);var s=$$(".ord-s",host)[k];s.classList.add("ok");s.querySelector("span").innerHTML=r.items[k];b.remove();U.ok();
     if(got.length===r.items.length){var p=err===0?1:0;pts+=p;if(p)U.teams.add(undefined,1);$("#oE",host).innerHTML='<div class="ud-e'+(err?" bad":"")+'"><b>'+(err?L("Bajarildi","Готово")+" ("+L("xatolar","ошибок")+": "+err+")":tr("To‘g‘ri!"))+'</b> '+(r.why||"")+'</div><button class="pbtn" id="oN" style="margin-top:1rem">'+tr("Keyingi")+ic("next")+'</button>';$("#oN",host).onclick=function(){i++;U.teams.next();show()}}}
    else{err++;b.classList.remove("no");void b.offsetWidth;b.classList.add("no");U.no()}}})}
  show()}
 start()}};

/* ---------- Rost yoki yolg‘on ---------- */
G.tf={t:"Rost yoki yolg‘on",ic:"check",c:"#4ade80",run:function(host,d){
 var T=d.time||12;
 function start(){var Q=U.shuffle(d.qs).slice(0,d.n||10),i=0,pts=0,tm=0;
  function show(){clearInterval(tm);if(i>=Q.length){endScreen(host,tr("Natija"),pts+" / "+Q.length,"",start);return}var q=Q[i],left=T,done=false;
   host.innerHTML=top(d,L("Rost yoki yolg‘on?","Правда или ложь?"),i,Q.length,pts)+'<div class="ud"><div class="tf-bar"><i id="tfB"></i></div><div class="ud-q">'+q[0]+'</div><div class="ud-b tf-b"><button data-a="1" style="--bc:#4ade80"><span class="ar">✓</span>'+L("Rost","Правда")+'</button><button data-a="0" style="--bc:#fb7185"><span class="ar">✗</span>'+L("Yolg‘on","Ложь")+'</button></div><div id="tfE"></div></div>';
   function finish(ans){if(done)return;done=true;clearInterval(tm);var r=ans===(q[1]?1:0);$$("[data-a]",host).forEach(function(x){x.disabled=true;x.classList.add(+x.dataset.a===(q[1]?1:0)?"ok":"no")});
    if(r){pts++;U.ok();U.teams.add(undefined,1)}else U.no();
    $("#tfE",host).innerHTML='<div class="ud-e'+(r?"":" bad")+'"><b>'+(ans<0?L("Vaqt tugadi!","Время вышло!"):r?tr("To‘g‘ri!"):tr("Noto‘g‘ri")+".")+'</b> '+(q[2]||"")+'</div><button class="pbtn" id="tfN" style="margin-top:1rem">'+tr("Keyingi")+ic("next")+'</button>';$("#tfN",host).onclick=function(){i++;U.teams.next();show()}}
   $$("[data-a]",host).forEach(function(b){b.onclick=function(){finish(+b.dataset.a)}});
   var bar=$("#tfB",host);tm=setInterval(function(){if(!host.isConnected){clearInterval(tm);return}left-=.1;bar.style.width=Math.max(0,left/T*100)+"%";if(left<=3&&Math.abs(left-Math.round(left))<.05)U.tick();if(left<=0)finish(-1)},100)}
  show();PH.onCleanup(function(){clearInterval(tm)})}
 start()}};

/* ---------- Formulani yig‘ ---------- */
G.formula={t:"Formulani yig‘",ic:"calc",c:"#f472b6",run:function(host,d){
 function start(){var Q=U.shuffle(d.qs),i=0,pts=0;
  function show(){if(i>=Q.length){endScreen(host,tr("Natija"),pts+" / "+Q.length,"",start);return}var q=Q[i],opts=U.shuffle(q.opts.map(function(o,k){return {h:o,k:k}}));
   host.innerHTML=top(d,L("Formulani yig‘","Собери формулу"),i,Q.length,pts)+'<div class="ud"><div class="g-hint">'+q.q+'</div><div class="fx-q">'+q.f.replace("{?}",'<span class="fx-slot" id="fxS">?</span>')+'</div><div class="fx-opts">'+opts.map(function(o){return '<button class="card" data-k="'+o.k+'">'+o.h+'</button>'}).join("")+'</div><div id="fxE"></div></div>';
   $$("[data-k]",host).forEach(function(b){b.onclick=function(){var r=+b.dataset.k===0;$$("[data-k]",host).forEach(function(x){x.disabled=true;x.classList.add(+x.dataset.k===0?"ok":"dim")});var s=$("#fxS",host);s.innerHTML=q.opts[0];s.classList.add(r?"ok":"bad");
     if(r){pts++;U.ok();U.teams.add(undefined,1)}else U.no();
     $("#fxE",host).innerHTML='<div class="ud-e'+(r?"":" bad")+'"><b>'+(r?tr("To‘g‘ri!"):tr("Noto‘g‘ri")+".")+'</b> '+(q.why||"")+'</div><button class="pbtn" id="fxN" style="margin-top:1rem">'+tr("Keyingi")+ic("next")+'</button>';$("#fxN",host).onclick=function(){i++;U.teams.next();show()}}})}
  show()}
 start()}};
})();
