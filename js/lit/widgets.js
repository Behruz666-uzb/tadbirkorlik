/* =========================================================
   Литература — тренажёры (PH.SIMS) и рисунок на главной. Подключать после js/rus/widgets.js.
     citata  — чья это мысль или поступок? {who:[…], q:[[текст, номер, пояснение]…]}
     portret — узнать героя по подсказкам: [[имя, подсказка1, подсказка2…]…]
     syuzhet — дорога событий: [событие…] по порядку
     karta   — карта героев: [[от, к, связь]…]
     vesy    — весы аргументов: {q, a, b, it:[[аргумент, 0|1]…]}
     tropy   — найти средство выразительности: [[фраза, э|м|с|о|п|г|а, пояснение]…]
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,S=PH.SIMS,ic=U.ic;
function done(host,ok,n,again){host.innerHTML='<div class="g-end">'+ic("star","big")+'<h3>'+(ok/n>=.85?"Отлично!":ok/n>=.6?"Хороший результат!":"Перечитайте отрывок и попробуйте ещё!")+'</h3><div class="big-n">'+ok+' / '+n+'</div><button class="pbtn gold big" id="oAg">'+ic("reset")+'Ещё раз</button></div>';$("#oAg",host).onclick=again;if(ok/n>=.6){U.win();U.confetti()}}
function bar(i,n,ok){return '<div class="oz-top"><span>'+(i+1)+' / '+n+'</span><div class="oz-bar"><i style="width:'+(i/n*100)+'%"></i></div><span class="oz-ok">✓ '+ok+'</span></div>'}
function next(host,f,last){var x=$("#oX",host);x.innerHTML='<button class="pbtn gold" id="oNx">'+(last?"Результат":"Дальше")+ic("next")+'</button>';$("#oNx",x).onclick=function(){U.teams.next();f()}}
function shake(b){U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500)}
var CL=["#c2577a","#3f8fb5","#c98a2e","#5a9a63","#8a6bc4","#c4613c","#3d9c94","#a0567f"];
function hue(s){var h=0,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%997;return h%CL.length}
/* портрет-медальон с первой буквой имени */
function med(n,c){var L=n.replace(/[^А-Яа-яЁё ]/g,"").trim().split(" ").slice(0,1).map(function(x){return x.charAt(0).toUpperCase()}).join("");return '<svg class="li-med" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="'+c+'"/><circle cx="50" cy="50" r="41" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.500"/><circle cx="50" cy="39" r="14" fill="#fff" fill-opacity=".24"/><path d="M21 82q4-27 29-27t29 27q-13 9-29 9t-29-9z" fill="#fff" fill-opacity=".24"/><text x="50" y="66" text-anchor="middle" fill="#fff" style="font:900 42px var(--f-h)">'+L+'</text></svg>'}

/* ---------- 1) Чья это мысль? ---------- */
S.citata=function(host,cfg){var d=cfg.items,Q=d.q,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="li-q"><p>'+q[0]+'</p></div><div class="li-who n'+d.who.length+'">'+d.who.map(function(w,k){return '<button data-z="'+k+'">'+med(w,CL[k])+'<b>'+w+'</b></button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(+b.dataset.z===q[1]){U.ok();if(!miss){ok++;U.teams.add(undefined,1)}$$("[data-z]",host).forEach(function(y){y.disabled=true;y.classList.add(y===b?"yes":"off")});$("#oH",host).innerHTML=ic("bulb")+'<span>'+q[2]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}else{miss=true;shake(b)}}})}
 show();return function(){}};

/* ---------- 2) Узнайте героя ---------- */
S.portret=function(host,cfg){var Q=cfg.items,i=0,ok=0,mx=0;Q.forEach(function(q){mx+=q.length-1});
 function show(){if(i>=Q.length)return done(host,ok,mx,function(){i=ok=0;show()});
  var q=Q[i],H=q.slice(1),o=1,W=U.shuffle(Q.map(function(x){return x[0]}));
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="li-pr"><div class="fr" id="oF">'+med("?","#6a5a4a").replace(/<text.*<\/text>/,'<text x="50" y="66" text-anchor="middle" fill="#fff" style="font:900 46px var(--f-h)">?</text>')+'</div><ol id="oL"></ol></div><div class="li-more"><button class="oz-chip" id="oM">'+ic("eye")+' Ещё подсказка</button></div><div class="li-nm">'+W.map(function(w){return '<button data-z="'+(w===q[0]?1:0)+'">'+w+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  function cl(){$("#oL",host).innerHTML=H.map(function(h,k){return '<li class="'+(k<o?"on":"")+'">'+(k<o?h:"…")+'</li>'}).join("");$("#oM",host).hidden=o>=H.length}cl();
  $("#oM",host).onclick=function(){o++;U.click&&U.click();cl()};
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(b.dataset.z==="1"){U.ok();var p=H.length-o+1;ok+=p;U.teams.add(undefined,p);o=H.length;cl();$("#oF",host).innerHTML=med(q[0],CL[hue(q[0])]);$("#oF",host).classList.add("d");$$("[data-z]",host).forEach(function(y){y.disabled=true;y.classList.add(y===b?"yes":"off")});$("#oH",host).innerHTML=ic("star")+'<span>Это '+q[0]+'! Очков: +'+p+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{shake(b);if(o<H.length){o++;cl()}}}})}
 show();return function(){}};

/* ---------- 3) Дорога событий ---------- */
S.syuzhet=function(host,cfg){var E=cfg.items;
 function show(){var j=0,ok=0,miss=false,P=U.shuffle(E.map(function(_,k){return k}));if(P.every(function(x,k){return x===k}))P.reverse();
  host.innerHTML='<div class="oz"><div class="ru-ask" id="oA">Что было <b>сначала</b>?</div><div class="li-way" style="--n:'+E.length+'">'+E.map(function(_,k){return '<div class="st" data-s="'+k+'"><i>'+(k+1)+'</i><span></span></div>'}).join("")+'</div><div class="li-ev">'+P.map(function(k){return '<button data-z="'+k+'">'+E[k]+'</button>'}).join("")+'</div><div class="oz-nx" id="oX"></div></div>';
  var T=$$(".st",host);T[0].classList.add("cur");
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(+b.dataset.z===j){U.ok();if(!miss)ok++;miss=false;T[j].classList.remove("cur");T[j].classList.add("d");$("span",T[j]).textContent=E[j];b.classList.add("gone");b.disabled=true;j++;if(j<E.length){T[j].classList.add("cur");$("#oA",host).innerHTML="А что было <b>потом</b>?"}
    else{$(".li-ev",host).hidden=true;$("#oA",host).innerHTML="Дорога пройдена! Перескажите события <b>по порядку</b>.";U.teams.add(undefined,ok);var x=$("#oX",host);x.innerHTML='<button class="pbtn gold" id="oNx">Результат'+ic("next")+'</button>';$("#oNx",x).onclick=function(){done(host,ok,E.length,show)}}}
   else{miss=true;shake(b)}}})}
 show();return function(){}};

/* ---------- 4) Карта героев ---------- */
S.karta=function(host,cfg){var E=cfg.items,N=[],i=0,ok=0;E.forEach(function(e){[e[0],e[1]].forEach(function(n){if(N.indexOf(n)<0)N.push(n)})});
 var deg=function(n){return E.filter(function(e){return e[0]===n||e[1]===n}).length},H=N.slice().sort(function(a,b){return deg(b)-deg(a)}),star=deg(H[0])===E.length&&N.length>3,P={};
 if(star){P[H[0]]=[50,N.length===4?17:50];var r=N.filter(function(n){return n!==H[0]}),A=r.length===3?[[11,80],[89,80],[50,86]]:[[12,20],[88,20],[12,82],[88,82],[50,92]];r.forEach(function(n,k){P[n]=A[k]})}
 else if(N.length===6&&deg(H[0])===3){P[H[0]]=[37,50];var C1=[[11,18],[11,84],[62,50]],C2=[[89,18],[89,84]];N.forEach(function(n){if(n===H[0])return;P[n]=(E.some(function(e){return (e[0]===n&&e[1]===H[0])||(e[1]===n&&e[0]===H[0])})?C1:C2).shift()})}
 else if(N.length===6)N.forEach(function(n,k){P[n]=[k%2?86:14,[16,50,86][k>>1]]});
 else{var B=N.length===2?[[14,50],[86,50]]:N.length===3?[[14,24],[86,24],[50,86]]:N.length===4?[[14,20],[86,20],[86,82],[14,82]]:[[50,14],[88,38],[76,86],[24,86],[12,38]];N.forEach(function(n,k){P[n]=B[k%B.length]})}
 var L=[];E.forEach(function(e){if(L.indexOf(e[2])<0)L.push(e[2])});
 function pos(e,k){var a=P[e[0]],b=P[e[1]],tw=E.some(function(x,m){return m!==k&&x[0]===e[1]&&x[1]===e[0]}),t=tw?.27:.5;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
 function show(){var fin=i>=E.length,miss=false;
  host.innerHTML='<div class="oz">'+(fin?"":bar(i,E.length,ok))+'<div class="li-map"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+E.map(function(e,k){var a=P[e[0]],b=P[e[1]];return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" class="'+(k<i?"d":k===i?"cur":"")+'"/>'}).join("")+'</svg>'+E.map(function(e,k){if(k>i)return "";var p=pos(e,k);return '<em class="'+(k<i?"d":"cur")+'" style="left:'+p[0]+'%;top:'+p[1]+'%">'+(k<i?e[2]:"?")+'</em>'}).join("")+N.map(function(n,k){return '<div class="nd'+(!fin&&(E[i][0]===n||E[i][1]===n)?" on":"")+'" style="left:'+P[n][0]+'%;top:'+P[n][1]+'%">'+med(n,CL[k])+'<b>'+n+'</b></div>'}).join("")+'</div><div class="ru-ask">'+(fin?"Карта готова. Расскажите о героях по этой схеме.":'<b>'+E[i][0]+'</b> → <b>'+E[i][1]+'</b>: что их связывает?')+'</div>'+(fin?"":'<div class="li-nm">'+U.shuffle(L.slice()).map(function(l){return '<button data-z="'+(l===E[i][2]?1:0)+'">'+l+'</button>'}).join("")+'</div>')+'<div class="oz-nx" id="oX"></div></div>';
  if(fin){var x=$("#oX",host);x.innerHTML='<button class="pbtn gold" id="oNx">Результат'+ic("next")+'</button>';$("#oNx",x).onclick=function(){done(host,ok,E.length,function(){i=ok=0;show()})};return}
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(b.dataset.z==="1"){U.ok();if(!miss){ok++;U.teams.add(undefined,1)}U.teams.next();i++;show()}else{miss=true;shake(b)}}})}
 show();return function(){}};

/* ---------- 5) Весы аргументов ---------- */
S.vesy=function(host,cfg){var d=cfg.items,Q=[],i=0,ok=0,W=[[],[]];
 function start(){Q=U.shuffle(d.it.slice());i=ok=0;W=[[],[]];show()}
 function show(){var fin=i>=Q.length,miss=false,an=Math.max(-9,Math.min(9,(W[1].length-W[0].length)*4.5));
  host.innerHTML='<div class="oz">'+(fin?"":bar(i,Q.length,ok))+'<div class="li-vq">'+d.q+'</div><div class="li-ve"><div class="cup a"><h4>'+d.a+'</h4>'+W[0].map(function(x){return '<p>'+x+'</p>'}).join("")+'</div><svg viewBox="0 0 200 150" aria-hidden="true"><path d="M100 30v96M66 134h68M80 126h40" stroke="var(--gold)" stroke-width="7" stroke-linecap="round" fill="none"/><g style="transform:rotate('+an+'deg);transform-origin:100px 32px;transition:transform .7s"><path d="M24 32h152" stroke="var(--gold)" stroke-width="7" stroke-linecap="round"/><path d="M24 34L6 82h36zM176 34l-18 48h36z" fill="none" stroke="var(--gold)" stroke-width="3"/><path d="M2 82h44q-6 17-22 17T2 82zM154 82h44q-6 17-22 17t-22-17z" fill="var(--gold)"/></g><circle cx="100" cy="32" r="8" fill="var(--crim)"/></svg><div class="cup b"><h4>'+d.b+'</h4>'+W[1].map(function(x){return '<p>'+x+'</p>'}).join("")+'</div></div>'+(fin?'<div class="ru-ask">Все аргументы на весах. Что перевесило <b>для вас</b>? Проголосуйте и объясните.</div>':'<div class="li-arg">'+Q[i][0]+'</div><div class="oz-opts two li-two"><button data-z="0">'+d.a+'</button><button data-z="1">'+d.b+'</button></div>')+'<div class="oz-nx" id="oX"></div></div>';
  if(fin){var x=$("#oX",host);x.innerHTML='<button class="pbtn gold" id="oNx">Результат'+ic("next")+'</button>';$("#oNx",x).onclick=function(){done(host,ok,Q.length,start)};return}
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(+b.dataset.z===Q[i][1]){U.ok();if(!miss){ok++;U.teams.add(undefined,1)}W[Q[i][1]].push(Q[i][0]);U.teams.next();i++;show()}else{miss=true;shake(b)}}})}
 start();return function(){}};

/* ---------- 6) Средства выразительности ---------- */
var TR={"э":["эпитет","яркое определение"],"м":["метафора","скрытое сравнение"],"с":["сравнение","как, словно, будто"],"о":["олицетворение","предмет ведёт себя как человек"],"п":["повтор","слово звучит снова"],"г":["гипербола","преувеличение"],"а":["антитеза","противопоставление"]};
S.tropy=function(host,cfg){var Q=cfg.items,i=0,ok=0,K=[];Q.forEach(function(q){if(K.indexOf(q[1])<0)K.push(q[1])});["с","э","м","о"].forEach(function(k){if(K.length<4&&K.indexOf(k)<0)K.push(k)});
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="li-q tr"><p>'+q[0]+'</p><em id="oE"></em></div><div class="li-tr">'+K.map(function(k,m){return '<button data-z="'+k+'" style="--k:'+CL[m]+'"><b>'+TR[k][0]+'</b><small>'+TR[k][1]+'</small></button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(b.dataset.z===q[1]){U.ok();if(!miss){ok++;U.teams.add(undefined,1)}$$("[data-z]",host).forEach(function(y){y.disabled=true;y.classList.add(y===b?"yes":"off")});$("#oE",host).textContent=TR[q[1]][0];$("#oE",host).classList.add("d");$("#oH",host).innerHTML=ic("bulb")+'<span>'+q[2].charAt(0).toUpperCase()+q[2].slice(1)+'</span>';next(host,function(){i++;show()},i===Q.length-1)}else{miss=true;shake(b)}}})}
 show();return function(){}};

/* ---------- рисунок на главной: полка с книгами, раскрытая книга, перо и свеча ---------- */
if(window.PH_SUBJ)PH_SUBJ.hero=function(){var B=[["КАДЫРИ","#8a2f45",40],["ТОЛСТОЙ","#2f5a78",46],["ШОУ","#b07a2a",34],["АЙБЕК","#3f7a5a",42],["ШОЛОХОВ","#5a4a8a",48],["АЙТМАТОВ","#a04a2a",50],["РАСПУТИН","#2a6a6a",44],["КАФКА","#3a3a4a",36]],x=22,i,h='<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><clipPath id="lic"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath><linearGradient id="lib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a1f2e"/><stop offset="1" stop-color="#160d18"/></linearGradient><radialGradient id="lig"><stop offset="0" stop-color="#ffd890" stop-opacity=".75"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#lic)"><rect width="520" height="300" fill="url(#lib)"/><circle cx="446" cy="150" r="170" fill="url(#lig)" class="li-gl"/>';
 B.forEach(function(b,k){var H=104+(k*37%26),w=b[2];h+='<g><rect x="'+x+'" y="'+(142-H)+'" width="'+w+'" height="'+H+'" rx="3" fill="'+b[1]+'"/><rect x="'+x+'" y="'+(142-H+9)+'" width="'+w+'" height="4" fill="#ffd98a" opacity=".8"/><rect x="'+x+'" y="'+(142-14)+'" width="'+w+'" height="4" fill="#ffd98a" opacity=".8"/><text transform="translate('+(x+w/2+5)+' 122) rotate(-90)" fill="#fff4dc" style="font:800 14px var(--f-h)" textLength="'+(H-38)+'" lengthAdjust="spacingAndGlyphs">'+b[0]+'</text></g>';x+=w+5});
 h+='<rect x="8" y="142" width="504" height="13" fill="#7a4a2a"/><rect x="8" y="153" width="504" height="5" fill="#3a2214"/><g transform="translate(196 262)"><path d="M-150 8C-104-6-44-6 0 12 44-6 104-6 150 8v-92C104-98 44-98 0-80-44-98-104-98-150-84z" fill="#2a1812"/><path d="M0 4C-44-14-104-14-144 0v-86c44-13 104-13 144 8z" fill="#fbf1dc"/><path d="M0 4C44-14 104-14 144 0v-86c-44-13-104-13-144 8z" fill="#f1e4c8"/>';
 for(i=0;i<5;i++)h+='<path d="M-132 '+(-70+i*14)+'q66-13 122 6M12 '+(-64+i*14)+'q60-18 122-6" stroke="#8a6a4a" stroke-opacity=".55" stroke-width="2.200" fill="none"/>';
 h+='<path class="ru-dr" pathLength="1" d="M14-48q14-14 24-2t24-6 24 0 22-6 20 2" stroke="#a03048" stroke-width="3.500" fill="none" stroke-linecap="round"/><g class="oz-fl"><path d="M132-46C150-104 186-132 214-140 206-104 178-62 138-40z" fill="#f7efe0" stroke="#c8b090" stroke-width="1.500"/><path d="M128-38L206-132" stroke="#b89a70" stroke-width="2.500"/></g></g><g transform="translate(446 262)"><ellipse cx="0" cy="6" rx="34" ry="8" fill="#b8862a"/><rect x="-11" y="-74" width="22" height="78" rx="4" fill="#fdf2dc"/><path d="M0-74v-9" stroke="#3a2214" stroke-width="3"/><path class="oz-ik" d="M0-82c-12-14-5-26 0-38 5 12 12 24 0 38z" fill="#ffc04a"/><path class="oz-ik" d="M0-84c-5-7-3-13 0-20 3 7 5 13 0 20z" fill="#fff6d0"/></g>';
 return h+'</g><rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="#c99a4a" stroke-width="5"/></svg>'};
})();
