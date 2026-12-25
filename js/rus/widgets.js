/* =========================================================
   Русский язык — тренажёры (PH.SIMS, раздел «Практика») и рисунок на главной
     propusk — вставить букву / выбрать написание: "чита{ют|ят}#подсказка" ("_" — буквы нет)
     znaki   — расставить запятые: предложение с верными запятыми
     morfem  — разбор по составу: "п:про к:чит с:а с:вш о:ий" ("_" — нулевое окончание)
     obraz   — конструктор: [глагол, форма-основа, основа, суффикс, окончание, [ложные], пояснение]
     razbor  — морфологический разбор по шагам: [предложение, [[признак, верно, ложно…]…]]
     cepochka — пары карточек
     vybor — выбор ответа с пояснением; redaktor — найти ошибку в тексте; chleny — члены предложения; znakbsp — знак между частями
     slitno — слитно / раздельно / через дефис; fishing — опасные сообщения; dokument — собрать деловой документ
     skhema — главная и придаточная части; osnovy — найти подлежащее и сказуемое; stil — стиль речи
     svyaz — связь слов в словосочетании; punkt — поставить знаки; oborot — найти обособленный оборот
     lishnee — лишнее слово; sborka — собрать слово или число; udarenie — поставить ударение; spryag — спряжение по шагам
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,S=PH.SIMS,ic=U.ic;
function done(host,ok,n,again){host.innerHTML='<div class="g-end">'+ic("star","big")+'<h3>'+(ok/n>=.85?"Отлично!":ok/n>=.6?"Хороший результат!":"Потренируемся ещё!")+'</h3><div class="big-n">'+ok+' / '+n+'</div><button class="pbtn gold big" id="oAg">'+ic("reset")+'Ещё раз</button></div>';$("#oAg",host).onclick=again;if(ok/n>=.6){U.win();U.confetti()}}
function bar(i,n,ok){return '<div class="oz-top"><span>'+(i+1)+' / '+n+'</span><div class="oz-bar"><i style="width:'+(i/n*100)+'%"></i></div><span class="oz-ok">✓ '+ok+'</span></div>'}
function next(host,f,last){var x=$("#oX",host);x.innerHTML='<button class="pbtn gold" id="oNx">'+(last?"Результат":"Дальше")+ic("next")+'</button>';$("#oNx",x).onclick=function(){U.teams.next();f()}}

/* ---------- 1) Вставьте верно ---------- */
S.propusk=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function lab(s,o){return s===""||s==="_"?(o==="ь"?"без ь":"ничего не писать"):s.replace(/^_/,"").replace(/^ ?— /,"— ")}
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i].split("#"),m=/\{([^|}]*)\|([^}]*)\}/.exec(q[0]),A=m[1],B=m[2],miss=false,o=U.shuffle([0,1]);
  var one=(A+B).length<8&&!/ /.test(A+B);
  function txt(f){return q[0].replace(/\{[^}]*\}/g,f)}
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="oz-sent" id="oS">'+txt('<span class="oz-gap'+(one?" s":"")+'">?</span>')+'</div><div class="oz-opts two">'+o.map(function(k){return '<button data-o="'+k+'">'+lab(k?B:A,k?A:B)+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-o]",host).forEach(function(b){b.onclick=function(){if(b.dataset.o==="0"){b.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$("#oS",host).innerHTML=txt('<b class="ru-in">'+A.replace("_","")+'</b>');$$("[data-o]",host).forEach(function(y){y.disabled=true});if(q[1])$("#oH",host).innerHTML=ic("bulb")+'<span>'+q[1]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;b.classList.add("no");b.disabled=true;U.no();if(q[1])$("#oH",host).innerHTML=ic("bulb")+'<span>'+q[1]+'</span>'}}})}
 show();return function(){}};

/* ---------- 2) Расставьте запятые ---------- */
S.znaki=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var W=Q[i].split(" "),need=W.map(function(w){return /,$/.test(w)}),put=W.map(function(){return false}),n=need.filter(Boolean).length,tries=0;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-zn">'+W.map(function(w,k){return '<span class="w">'+w.replace(/,$/,"")+'</span>'+(k<W.length-1?'<button class="z" data-z="'+k+'" aria-label="запятая"></button>':'')}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"><button class="pbtn gold" id="oC">'+ic("check")+'Проверить</button></div></div>';
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){var k=+b.dataset.z;put[k]=!put[k];b.classList.toggle("on",put[k]);b.classList.remove("bad","mis");b.textContent=put[k]?",":"";U.flip()}});
  $("#oC",host).onclick=function(){var bad=0,mis=0;$$("[data-z]",host).forEach(function(b){var k=+b.dataset.z;b.classList.remove("bad","mis");if(put[k]&&!need[k]){bad++;b.classList.add("bad")}if(!put[k]&&need[k])mis++});
   if(!bad&&!mis){if(!tries){ok++;U.teams.add(undefined,1)}U.ok();$$("[data-z]",host).forEach(function(b){b.disabled=true;if(put[+b.dataset.z])b.classList.add("good")});$("#oH",host).innerHTML=ic("check")+'<span>'+(n?"Верно! Запятых: "+n:"Верно! Запятые здесь не нужны")+'</span>';next(host,function(){i++;show()},i===Q.length-1);return}
   tries++;U.no();$("#oH",host).innerHTML=ic("bulb")+'<span>'+(bad?"Лишних запятых: "+bad+". ":"")+(mis?"Не хватает запятых: "+mis+".":"")+'</span>';
   if(tries>1&&mis)$$("[data-z]",host).forEach(function(b){var k=+b.dataset.z;if(!put[k]&&need[k])b.classList.add("mis")})}}
 show();return function(){}};

/* ---------- 3) Разбор по составу ---------- */
var MF={"п":["приставка","#3d9be0"],"к":["корень","#e2574c"],"с":["суффикс","#e5a52f"],"о":["окончание","#35b27a"]};
function sign(k,w){var h=34,c=MF[k][1],p=k==="п"?"M3 30V9H"+(w-3):k==="к"?"M3 28Q"+(w/2)+" -10 "+(w-3)+" 28":k==="с"?"M4 28L"+(w/2)+" 6L"+(w-4)+" 28":"";return p?'<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'"><path d="'+(k==="п"?"M3 9H"+(w-3)+"V30":p)+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>':""}
S.morfem=function(host,cfg){var Q=cfg.items,i=0,ok=0,tot=0;
 function show(){if(i>=Q.length)return done(host,ok,tot,function(){i=ok=tot=0;show()});
  var P=Q[i].split(" ").map(function(x){return [x.charAt(0),x.slice(2)==="_"?"":x.slice(2)]}),j=0,miss=false;tot+=P.length;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-mf">'+P.map(function(p,k){return '<span class="mp" data-p="'+k+'"><i></i><b>'+(p[1]||"&nbsp;")+'</b></span>'}).join("")+'</div><div class="ru-ask" id="oA"></div><div class="oz-opts four">'+["п","к","с","о"].map(function(k){return '<button data-k="'+k+'" style="--k:'+MF[k][1]+'">'+MF[k][0]+'</button>'}).join("")+'</div><div class="oz-nx" id="oX"></div></div>';
  function ask(){$$(".mp",host).forEach(function(e,k){e.classList.toggle("cur",k===j)});$("#oA",host).innerHTML=j<P.length?(P[j][1]?'Что такое <b>-'+P[j][1]+'-</b> ?':'Пустая клетка в конце слова — это нулевое…'):'Готово! Слово разобрано.'}
  ask();
  $$("[data-k]",host).forEach(function(b){b.onclick=function(){if(j>=P.length)return;if(b.dataset.k===P[j][0]){if(!miss)ok++;miss=false;U.ok();var e=$$(".mp",host)[j],w=Math.max(34,Math.round(e.getBoundingClientRect().width));e.classList.add("d",{"п":"pr","к":"ko","с":"su","о":"en"}[P[j][0]]);$("i",e).innerHTML=sign(P[j][0],w);j++;ask();if(j>=P.length){U.teams.add(undefined,1);$$("[data-k]",host).forEach(function(y){y.disabled=true});next(host,function(){i++;show()},i===Q.length-1)}}
   else{miss=true;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500)}}})}
 show();return function(){}};

/* ---------- 4) Конструктор причастия / деепричастия ---------- */
S.obraz=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],o=U.shuffle([q[3]].concat(q[5])),miss=false,tail=q[4];
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-ob"><div class="st"><small>глагол</small><b>'+q[0]+'</b></div><em>→</em><div class="st"><small>форма</small><b>'+q[1].replace("-",'<u>-</u>')+'</b></div><em>→</em><div class="st"><small>основа</small><b class="os">'+q[2]+'</b></div></div>'+
   '<div class="ru-bl" id="oB"><span class="os">'+q[2]+'</span><span class="su">?</span>'+(tail?'<span class="en">'+tail+'</span>':'')+'</div><div class="oz-opts '+(o.length>2?"three":"two")+'">'+o.map(function(x,k){return '<button data-o="'+k+'">-'+x+'-</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-o]",host).forEach(function(b){b.onclick=function(){if(o[+b.dataset.o]===q[3]){b.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$(".su",$("#oB",host)).textContent=q[3];$("#oB",host).classList.add("done");$$("[data-o]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("check")+'<span><b>'+q[2]+q[3]+tail+'</b> — '+q[6]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;b.classList.add("no");b.disabled=true;U.no();$("#oH",host).innerHTML=ic("bulb")+'<span>Подсказка: '+q[6]+'</span>'}}})}
 show();return function(){}};

/* ---------- 5) Морфологический разбор ---------- */
S.razbor=function(host,cfg){var Q=cfg.items,i=0,ok=0,tot=0;
 function show(){if(i>=Q.length)return done(host,ok,tot,function(){i=ok=tot=0;show()});
  var q=Q[i],R=q[1],j=0;tot+=R.length;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-rs">'+q[0]+'</div><div class="ru-rz"><ol id="oL">'+R.map(function(r){return '<li><span>'+r[0]+'</span><b></b></li>'}).join("")+'</ol><div class="ru-rq" id="oQ"></div></div><div class="oz-nx" id="oX"></div></div>';
  function step(){var B=$("#oQ",host),L=$$("#oL li",host);L.forEach(function(l,k){l.classList.toggle("cur",k===j)});if(j>=R.length){B.innerHTML='<div class="ru-fin">'+ic("star","big")+'<b>Разбор готов!</b><p>Прочитайте его вслух.</p></div>';next(host,function(){i++;show()},i===Q.length-1);return}
   var r=R[j],o=U.shuffle(r.slice(1)),miss=false;B.innerHTML='<h4>'+r[0]+'?</h4><div class="oz-opts one">'+o.map(function(x,k){return '<button data-o="'+k+'">'+x+'</button>'}).join("")+'</div>';
   $$("[data-o]",B).forEach(function(b){b.onclick=function(){if(o[+b.dataset.o]===r[1]){if(!miss)ok++;U.ok();L[j].classList.add("d");$("b",L[j]).textContent=r[1];j++;step()}else{miss=true;b.classList.add("no");b.disabled=true;U.no()}}})}
  step()}
 show();return function(){}};

/* ---------- 6) Пары ---------- */
S.cepochka=function(host,cfg){var I=cfg.items;
 (function draw(){var sel=null,left=I.length,A=U.shuffle(I.map(function(_,k){return k})),B=U.shuffle(I.map(function(_,k){return k})),sh=0;
  host.innerHTML='<div class="oz"><div class="ru-pr"><div>'+A.map(function(k){return '<button data-a="'+k+'">'+I[k][0]+'</button>'}).join("")+'</div><div>'+B.map(function(k){return '<button data-b="'+k+'">'+I[k][1]+'</button>'}).join("")+'</div></div></div>';
  $$("[data-a]",host).forEach(function(b){b.onclick=function(){$$("[data-a]",host).forEach(function(x){x.classList.remove("on")});b.classList.add("on");sel=b;U.flip()}});
  $$("[data-b]",host).forEach(function(b){b.onclick=function(){if(!sel)return;if(sel.dataset.a===b.dataset.b){[sel,b].forEach(function(x){x.classList.add("ok");x.classList.remove("on");x.disabled=true});sel=null;left--;U.ok();if(!left)setTimeout(function(){if(host.isConnected)done(host,Math.max(0,I.length-sh),I.length,draw)},700)}else{sh++;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},450)}}})})();
 return function(){}};

/* ---------- 7) Выбор ответа с объяснением: [вопрос, верно, неверно, неверно, пояснение] ---------- */
S.vybor=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],o=U.shuffle([1,2,3]),miss=false,sh=q.slice(1,4).join("").length<66;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-vq">'+q[0]+'</div><div class="oz-opts '+(sh?"three":"one")+'">'+o.map(function(k){return '<button data-o="'+k+'">'+q[k]+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-o]",host).forEach(function(b){b.onclick=function(){if(b.dataset.o==="1"){b.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$$("[data-o]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=q[4]?ic("bulb")+'<span>'+q[4]+'</span>':ic("check")+'<span>Верно!</span>';next(host,function(){i++;show()},i===Q.length-1)}else{miss=true;b.classList.add("no");b.disabled=true;U.no();$("#oH",host).innerHTML=ic("reset")+'<span>Подумайте ещё раз</span>'}}})}
 show();return function(){}};

/* ---------- 8) Редактор: найти ошибку в предложении. "текст {верно|ошибка} текст#пояснение" ---------- */
S.redaktor=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i].split("#"),m=/^(.*?)\{([^|}]*)\|([^}]*)\}(.*)$/.exec(q[0]),tr=0,fin=false;
  function W(s,e){return s.split(/\s+/).filter(Boolean).map(function(w){return /^[.,!?:;—–-]+$/.test(w)?'<i>'+w+'</i>':'<button'+(e?' class="e"':'')+'>'+w+'</button>'}).join(" ")}
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-red"><div class="ru-pen">'+ic("pen")+'<span>'+(cfg.hint||'Нажмите на слово с ошибкой')+'</span></div><p>'+W(m[1])+' <span class="bad" id="oE"><em>'+m[2]+'</em>'+W(m[3],1)+'</span> '+W(m[4])+'</p></div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$(".ru-red button",host).forEach(function(b){b.onclick=function(){if(fin)return;if(b.classList.contains("e")){fin=true;if(!tr){ok++;U.teams.add(undefined,1)}U.ok();$("#oE",host).classList.add("fix");$("#oH",host).innerHTML=ic("check")+'<span>'+(q[1]||"Верно!")+'</span>';$$(".ru-red button",host).forEach(function(y){y.disabled=true});next(host,function(){i++;show()},i===Q.length-1)}
   else{tr++;U.no();b.classList.add("mis");setTimeout(function(){b.classList.remove("mis")},500);if(tr>1){$("#oH",host).innerHTML=ic("bulb")+'<span>Подсказка: '+(q[1]||"")+'</span>'}if(tr>2)$("#oE",host).classList.add("hot")}}})}
 show();return function(){}};

/* ---------- 9) Члены предложения: "p:дом s:стоит o:… d:… b:…" ("_" внутри — пробел) ---------- */
var CH={p:["подлежащее","#3d9be0"],s:["сказуемое","#e2574c"],d:["дополнение","#e5a52f"],o:["определение","#8a5fd0"],b:["обстоятельство","#35b27a"]};
S.chleny=function(host,cfg){var Q=cfg.items,i=0,ok=0,tot=0;
 function show(){if(i>=Q.length)return done(host,ok,tot,function(){i=ok=tot=0;show()});
  var P=Q[i].split(" ").map(function(x){return [x.charAt(0),x.slice(2).replace(/_/g," ")]}),j=0,miss=false,ord=P.map(function(_,k){return k}).sort(function(x,y){var r={p:0,s:1};x=[r[P[x][0]]==null?2:r[P[x][0]],x];y=[r[P[y][0]]==null?2:r[P[y][0]],y];return x[0]-y[0]||x[1]-y[1]});tot+=P.length;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-ch">'+P.map(function(p){return '<span class="cw"><b>'+p[1]+'</b><i></i></span>'}).join("")+'</div><div class="ru-ask" id="oA"></div><div class="oz-opts five">'+["p","s","d","o","b"].map(function(k){return '<button data-k="'+k+'" style="--k:'+CH[k][1]+'">'+CH[k][0]+'<i class="ln '+k+'"></i></button>'}).join("")+'</div><div class="oz-nx" id="oX"></div></div>';
  function ask(){$$(".cw",host).forEach(function(e,k){e.classList.toggle("cur",j<P.length&&k===ord[j])});$("#oA",host).innerHTML=j<P.length?'Чем является <b>«'+P[ord[j]][1]+'»</b>?':'Готово! Предложение разобрано.'}
  ask();
  $$("[data-k]",host).forEach(function(b){b.onclick=function(){if(j>=P.length)return;var p=P[ord[j]];if(b.dataset.k===p[0]){if(!miss)ok++;miss=false;U.ok();var e=$$(".cw",host)[ord[j]];e.classList.add("d");e.style.setProperty("--k",CH[p[0]][1]);$("i",e).className="ln "+p[0];j++;ask();if(j>=P.length){U.teams.add(undefined,1);$$("[data-k]",host).forEach(function(y){y.disabled=true});next(host,function(){i++;show()},i===Q.length-1)}}
   else{miss=true;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500)}}})}
 show();return function(){}};

/* ---------- 10) Знак между частями сложного предложения: [часть, часть, знак, пояснение] ---------- */
S.znakbsp=function(host,cfg){var Q=cfg.items,i=0,ok=0,Z=[",",";",":","—"],N={",":"запятая",";":"точка с запятой",":":"двоеточие","—":"тире"};
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-bsp" id="oP"><b>'+q[0]+'</b><em>?</em><b>'+q[1]+'</b></div><div class="oz-opts four zn">'+Z.map(function(z){return '<button data-z="'+z+'" style="--k:var(--pk)"><u>'+z+'</u><small>'+N[z]+'</small></button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(b.dataset.z===q[2]){b.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$("#oP em",host).textContent=q[2];$("#oP",host).classList.add("done");$$("[data-z]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("check")+'<span>'+q[3]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}else{miss=true;b.classList.add("no");b.disabled=true;U.no();$("#oH",host).innerHTML=ic("bulb")+'<span>Какой союз можно вставить: и, а, если, потому что, поэтому?</span>'}}})}
 show();return function(){}};

/* ---------- 11) Слитно, раздельно или через дефис: "текст {часть|часть} текст=с#пояснение" (с, р, д) ---------- */
S.slitno=function(host,cfg){var Q=cfg.items,i=0,ok=0,M={"с":["слитно",""],"р":["раздельно"," "],"д":["через дефис","-"]};
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var m=/^(.*?)\{([^|]+)\|([^}]+)\}(.*)=([срд])#(.*)$/.exec(Q[i]),miss=false,k=m[5];
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-sl">'+m[1]+'<span class="pr" id="oP"><b>'+m[2]+'</b><i></i><b>'+m[3]+'</b></span>'+m[4]+'</div><div class="oz-opts three">'+["с","д","р"].map(function(z){return '<button data-z="'+z+'"><span class="sl-ic '+(z==="с"?"a":z==="д"?"b":"c")+'"><u></u><i></i><u></u></span>'+M[z][0]+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(b.dataset.z===k){b.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$("#oP",host).className="pr dn "+(k==="с"?"a":k==="д"?"b":"c");$("#oP i",host).textContent=k==="д"?"-":"";$$("[data-z]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("check")+'<span>'+m[6]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;b.classList.add("no");b.disabled=true;U.no();$("#oH",host).innerHTML=ic("bulb")+'<span>Подсказка: '+m[6]+'</span>'}}})}
 show();return function(){}};

/* ---------- 12) Безопасно или опасно: сообщения в телефоне [от кого, текст, 1 — опасно, почему] ---------- */
S.fishing=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-ph"><div class="tel" id="oT"><div class="top"><span class="av">'+q[0].replace(/[«»(]/g,"").charAt(0).toUpperCase()+'</span><b>'+q[0]+'</b></div><div class="msg">'+q[1]+'</div><div class="st" id="oS"></div></div><div class="sd"><h4>Что вы сделаете?</h4><button class="ok1" data-z="0">'+ic("check")+'<span>Безопасно<small>можно ответить</small></span></button><button class="no1" data-z="1">'+ic("lock")+'<span>Опасно!<small>не нажимать, удалить</small></span></button><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div></div></div>';
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){var r=+b.dataset.z===q[2];if(r){if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$("#oT",host).classList.add(q[2]?"bad":"good");$("#oS",host).textContent=q[2]?"УДАЛЕНО":"ПРОВЕРЕНО";$$("[data-z]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("bulb")+'<span>'+(q[3]||"Верно!")+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;U.no();b.disabled=true;$("#oH",host).innerHTML=ic("bulb")+'<span>'+(q[2]?"Осторожно! Перечитайте: чего от вас хотят?":"Здесь никто не просит ни кодов, ни денег.")+'</span>'}}})}
 show();return function(){}};

/* ---------- 13) Соберите документ: [место r|c|l|bl|br, текст, что это] — части ставят на лист по порядку ---------- */
S.dokument=function(host,cfg){var I=cfg.items;
 (function draw(){var j=0,er=0,o=U.shuffle(I.map(function(_,k){return k}));
  host.innerHTML='<div class="oz"><div class="ru-dk"><div class="sheet">'+I.map(function(x,k){return '<div class="sl p-'+x[0].replace(/\d/,"")+(k?"":" cur")+'" data-s="'+k+'"><em>'+x[2]+'</em></div>'}).join("")+'</div><div class="pool"><h4 id="oA"></h4>'+o.map(function(k){return '<button data-k="'+k+'">'+I[k][1]+'</button>'}).join("")+'</div></div></div>';
  function ask(){$("#oA",host).innerHTML=j<I.length?'Найдите: <b>'+I[j][2].toLowerCase()+'</b>':'Документ готов!';$$(".sl",host).forEach(function(e,k){e.classList.toggle("cur",k===j)})}ask();
  $$("[data-k]",host).forEach(function(b){b.onclick=function(){if(+b.dataset.k===j){var s=$$(".sl",host)[j];s.classList.add("d");s.innerHTML='<span>'+I[j][1]+'</span>';b.remove();U.ok();j++;ask();if(j===I.length){U.teams.add(undefined,1);setTimeout(function(){if(host.isConnected){var p=$(".pool",host);p.innerHTML='<div class="g-end">'+ic("star","big")+'<h3>'+(er?"Документ готов!":"Отлично! Ни одной ошибки")+'</h3><p>Прочитайте его вслух: всё ли точно и вежливо?</p><button class="pbtn gold big" id="oAg">'+ic("reset")+'Ещё раз</button></div>';$("#oAg",host).onclick=draw;U.win();U.confetti()}},500)}}
   else{er++;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500)}}})})();
 return function(){}};

/* ---------- 14) Схема СПП: "г:главная,|п:придаточная.#вопрос" — для каждой части выбрать скобки ---------- */
S.skhema=function(host,cfg){var Q=cfg.items,i=0,ok=0,tot=0;
 function show(){if(i>=Q.length)return done(host,ok,tot,function(){i=ok=tot=0;show()});
  var z=Q[i].split("#"),P=z[0].split("|").map(function(x){return [x.charAt(0),x.slice(2)]}),g=P.filter(function(p){return p[0]==="г"}).length,gn=0,j=0,miss=false;tot+=P.length;
  P.forEach(function(p){if(p[0]==="п"){var u=(p[1].replace(/^и /,"").match(/^[А-Яа-яё]+/)||["…"])[0].toLowerCase();p[2]="("+u+" …)"}else{gn++;p[2]=g>1?(gn===1?"[ … ,":", … ]"):"[ … ]"}});
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-sx">'+P.map(function(p){return '<span class="pt"><b>'+p[1]+'</b><i></i></span>'}).join(" ")+'</div><div class="ru-ask" id="oA"></div><div class="oz-opts two sx"><button data-k="г"><u>[ &nbsp; ]</u>главная часть</button><button data-k="п"><u>( &nbsp; )</u>придаточная часть</button></div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  function ask(){$$(".pt",host).forEach(function(e,k){e.classList.toggle("cur",k===j)});$("#oA",host).textContent=j<P.length?"Какая это часть?":"Схема готова!"}ask();
  $$("[data-k]",host).forEach(function(b){b.onclick=function(){if(j>=P.length)return;if(b.dataset.k===P[j][0]){if(!miss)ok++;miss=false;U.ok();var e=$$(".pt",host)[j];e.classList.add("d",P[j][0]==="г"?"gl":"pd");$("i",e).textContent=P[j][2];j++;ask();if(j>=P.length){U.teams.add(undefined,1);$$("[data-k]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("bulb")+'<span>'+(z[1]||"Верно!")+'</span>';next(host,function(){i++;show()},i===Q.length-1)}}
   else{miss=true;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500);$("#oH",host).innerHTML=ic("bulb")+'<span>Есть ли в этой части союз или союзное слово? От какой части задаём вопрос?</span>'}}})}
 show();return function(){}};

/* ---------- 15) Грамматическая основа: "Солнце= взошло~, и птицы= запели~.#пояснение" (= подлежащее, ~ сказуемое) — нажать на слова ---------- */
S.osnovy=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var z=Q[i].split("#"),W=z[0].split(" ").map(function(x){var m=/[=~]/.exec(x);return [x.replace(/[=~]/,""),m?m[0]:""]}),need=W.filter(function(x){return x[1]}).length,got=0,er=0;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-os">'+W.map(function(x,k){return /[А-Яа-яё]/.test(x[0])?'<button data-w="'+k+'">'+x[0]+'</button>':'<span>'+x[0]+'</span>'}).join(" ")+'</div><div class="ru-ask" id="oA"></div><div class="ru-key"><span><i class="s"></i>подлежащее</span><span><i class="p"></i>сказуемое</span></div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  function ask(){$("#oA",host).innerHTML=got<need?'Нажмите на главные члены предложения. Найдено: <b>'+got+' из '+need+'</b>':'Все основы найдены!'}ask();
  $$("[data-w]",host).forEach(function(b){b.onclick=function(){var x=W[+b.dataset.w];if(b.classList.contains("s")||b.classList.contains("p"))return;if(x[1]){b.classList.add(x[1]==="="?"s":"p");got++;U.ok();ask();if(got===need){if(er<2){ok++;U.teams.add(undefined,1)}$$("[data-w]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("check")+'<span>'+(z[1]||"Верно!")+'</span>';next(host,function(){i++;show()},i===Q.length-1)}}
   else{er++;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500);if(er>1)$("#oH",host).innerHTML=ic("bulb")+'<span>Задайте вопросы: кто? что? — и что делает? каков?</span>'}}})}
 show();return function(){}};

/* ---------- 16) Стили речи: [текст, н|д|п|х|р, признак] ---------- */
S.stil=function(host,cfg){var Q=cfg.items,i=0,ok=0,Z=[["н","научный","#3d7fd9"],["д","деловой","#5a6a82"],["п","публицистический","#c2540c"],["х","художественный","#8a5fd0"],["р","разговорный","#17804f"]];
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-st" id="oP"><p>'+q[0]+'</p><em></em></div><div class="oz-opts st5">'+Z.map(function(z){return '<button data-z="'+z[0]+'" style="--k:'+z[2]+'">'+z[1]+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(b.dataset.z===q[1]){var z=Z.filter(function(y){return y[0]===q[1]})[0];b.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();var p=$("#oP",host);p.style.setProperty("--k",z[2]);p.classList.add("d");$("em",p).textContent=z[1];$$("[data-z]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("bulb")+'<span>'+q[2]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;b.classList.add("no");b.disabled=true;U.no();$("#oH",host).innerHTML=ic("bulb")+'<span>Где так говорят? Кому? Зачем?</span>'}}})}
 show();return function(){}};

/* ---------- 17) Связь слов: "загадочные каньоны=|с|вопрос" (= главное слово; с|у|п) — найти главное слово, затем вид связи ---------- */
S.svyaz=function(host,cfg){var Q=cfg.items,i=0,ok=0,vid=/\|[игн]\|/.test(Q[0]),Z=vid?[["и","именное","главное — имя","#3d7fd9"],["г","глагольное","главное — глагол","#c2540c"],["н","наречное","главное — наречие","#17804f"]]:[["с","согласование","какой? чей?","#3d7fd9"],["у","управление","кого? чего? чем?","#c2540c"],["п","примыкание","как? где? когда?","#17804f"]];
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var z=Q[i].split("|"),w=z[0].split(" "),g=w.filter(function(x){return /=/.test(x)})[0],first=w[0]===g,G=g.replace("=",""),D=w.filter(function(x){return x!==g}).join(" "),miss=false,st=0;
  var a='<button data-k="g" class="cw">'+G+'</button>',b='<button data-k="d" class="cw">'+D+'</button>';
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-sv" id="oP"><svg aria-hidden="true"><path/></svg><em id="oE"></em>'+(first?a+b:b+a)+'</div><div class="ru-ask" id="oA">Нажмите на <b>главное</b> слово</div><div class="oz-opts st5 sv3">'+Z.map(function(q){return '<button data-z="'+q[0]+'" disabled style="--k:'+q[3]+'">'+q[1]+'<small>'+q[2]+'</small></button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  function bad(e,t){miss=true;U.no();e.classList.remove("no");void e.offsetWidth;e.classList.add("no");setTimeout(function(){e.classList.remove("no")},500);$("#oH",host).innerHTML=ic("bulb")+'<span>'+t+'</span>'}
  function arrow(){var p=$("#oP",host),x=$("[data-k=g]",host),y=$("[data-k=d]",host),X=x.offsetLeft+x.offsetWidth/2,Y=y.offsetLeft+y.offsetWidth/2,T=x.offsetTop-6,s=$("svg",p),h=T-34;s.setAttribute("width",p.clientWidth);s.setAttribute("height",p.clientHeight);$("path",s).setAttribute("d","M"+X+" "+T+"V"+h+"H"+Y+"V"+T+"m-11 -15l11 15l11 -15");p.classList.add("d");var e=$("#oE",host);e.textContent="×";e.style.left=(X+16)+"px";e.style.top=(T-40)+"px"}
  $$("[data-k]",host).forEach(function(e){e.onclick=function(){if(st)return;if(e.dataset.k==="g"){st=1;e.classList.add("m");U.ok();arrow();$("#oA",host).innerHTML=vid?'Какое это <b>словосочетание</b>?':'Какой <b>вид связи</b>?';$("#oH",host).innerHTML="";$$("[data-z]",host).forEach(function(q){q.disabled=false})}else bad(e,"От главного слова задаём вопрос к зависимому.")}});
  $$("[data-z]",host).forEach(function(e){e.onclick=function(){if(st!==1)return;if(e.dataset.z===z[1]){st=2;e.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$$("[data-z]",host).forEach(function(q){q.disabled=true});$("#oA",host).innerHTML="Верно: <b>"+Z.filter(function(q){return q[0]===z[1]})[0][1]+"</b>";$("#oP",host).classList.add("z");$("#oH",host).innerHTML=ic("bulb")+'<span>'+z[2]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else bad(e,vid?"Какая часть речи главное слово?":"Измените главное слово. Меняется ли зависимое? Требует ли главное падежа?")}})}
 show();return function(){}};

/* ---------- 18) Поставьте знаки: "Всё{:} и лес{,} и река {—} спит.#пояснение" ("_" — знака нет) ---------- */
S.punkt=function(host,cfg){var Q=cfg.items,i=0,ok=0,tot=0;
 function show(){if(i>=Q.length)return done(host,ok,tot,function(){i=ok=tot=0;show()});
  var z=Q[i].split("#"),V=[],j=0,miss=false,h=z[0].replace(/( ?)\{([^}]*)\}/g,function(m,sp,v){V.push(v);return '<i class="sg'+(sp&&v!=="_"?" sp":"")+'">?</i>'});tot+=V.length;
  var O=[];V.concat([",","—",":","_"]).forEach(function(v){if(O.indexOf(v)<0&&(V.indexOf(v)>=0||O.length<4))O.push(v)});O=U.shuffle(O);
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-pk" id="oS">'+h+'</div><div class="ru-ask" id="oA"></div><div class="oz-opts st5 pk">'+O.map(function(v){return '<button data-z="'+O.indexOf(v)+'"'+(v==="_"?' class="nz"':'')+'>'+(v==="_"?"знак не нужен":v)+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  function ask(){$$(".sg",host).forEach(function(e,k){e.classList.toggle("cur",k===j)});$("#oA",host).textContent=j<V.length?"Какой знак здесь нужен?":"Все знаки на месте!"}ask();
  $$("[data-z]",host).forEach(function(b){b.onclick=function(){if(j>=V.length)return;var v=O[+b.dataset.z];if(v===V[j]){if(!miss)ok++;miss=false;U.ok();var e=$$(".sg",host)[j];e.classList.add("d");e.textContent=v==="_"?"":v;if(v==="_")e.classList.add("z");j++;ask();if(j>=V.length){U.teams.add(undefined,1);$$("[data-z]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("bulb")+'<span>'+(z[1]||"Верно!")+'</span>';next(host,function(){i++;show()},i===Q.length-1)}}
   else{miss=true;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500);$("#oH",host).innerHTML=ic("bulb")+'<span>Прочитайте вслух: где пауза и какой у голоса тон?</span>'}}})}
 show();return function(){}};

/* ---------- 19) Найдите оборот: "Река, [сверкая на солнце], текла.#пояснение" — нажать первое и последнее слово ---------- */
S.oborot=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var z=Q[i].split("#"),t=z[0],s=-1,e=-1,W=t.replace(/, \[/g," [").replace(/\],/g,"]").split(" ").map(function(x,k){if(/\[/.test(x))s=k;if(/\]/.test(x))e=k;return x.replace(/[\[\]]/g,"")}),pre=/, \[/.test(t),post=/\],/.test(t),st=0,er=0;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-os ru-ob">'+W.map(function(x,k){return '<button data-w="'+k+'">'+x+'</button>'}).join(" ")+'</div><div class="ru-ask" id="oA">Нажмите на <b>первое</b> слово, которое нужно выделить</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  var B=$$("[data-w]",host);
  function fin(){B.forEach(function(b,k){b.disabled=true;if(k>=s&&k<=e)b.classList.add("in")});if(pre)B[s-1].insertAdjacentHTML("beforeend",'<u>,</u>');if(post)B[e].insertAdjacentHTML("beforeend",'<u>,</u>');if(er<2){ok++;U.teams.add(undefined,1)}$("#oA",host).innerHTML="Оборот найден, запятые на месте!";$("#oH",host).innerHTML=ic("check")+'<span>'+(z[1]||"Верно!")+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
  B.forEach(function(b,k){b.onclick=function(){if(k===(st?e:s)){U.ok();b.classList.add("in");if(!st&&s!==e){st=1;$("#oA",host).innerHTML='Теперь нажмите на <b>последнее</b> слово';return}fin()}
   else{er++;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500);if(er>1)$("#oH",host).innerHTML=ic("bulb")+'<span>Прочитайте вслух: какую часть можно убрать, и предложение останется понятным?</span>'}}})}
 show();return function(){}};

/* ---------- 20) Лишнее слово: "лес, лесник, *лестница, лесной#почему" ---------- */
S.lishnee=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var z=Q[i].split("#"),W=U.shuffle(z[0].split(", ")),miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-ask">Одно слово здесь <b>лишнее</b>. Какое?</div><div class="ru-li">'+W.map(function(w){return '<button data-w="'+(w.charAt(0)==="*"?1:0)+'">'+w.replace("*","")+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-w]",host).forEach(function(b){b.onclick=function(){if(b.dataset.w==="1"){U.ok();if(!miss){ok++;U.teams.add(undefined,1)}$$("[data-w]",host).forEach(function(y){y.disabled=true;y.classList.add(y===b?"out":"in")});$("#oH",host).innerHTML=ic("bulb")+'<span>'+z[1].charAt(0).toUpperCase()+z[1].slice(1)+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500);$("#oH",host).innerHTML=ic("bulb")+'<span>Это слово на месте. Что общего у трёх других?</span>'}}})}
 show();return function(){}};

/* ---------- 21) Соберите: "под+снеж+ник ~ при+ок#подсказка"; число: "143=сто+сорок+три ~ тридцать#…" ---------- */
S.sborka=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var z=Q[i].split("#"),e=z[0].indexOf("="),num=e>0?z[0].slice(0,e):"",p=z[0].slice(e+1).split(" ~ "),A=p[0].split("+"),L=U.shuffle(A.concat(p[1].split("+"))),j=0,miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-ask">'+(num?'Запишите словами: <b class="ru-num">'+num+'</b>':'Соберите слово: <b>'+z[1]+'</b>')+'</div><div class="ru-sb'+(num?" w":"")+'" id="oS">'+A.map(function(){return '<i>?</i>'}).join("")+'</div><div class="ru-li sm">'+L.map(function(w,k){return '<button data-w="'+k+'">'+w+'</button>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  var C=$$("#oS i",host);C[0].classList.add("cur");
  $$("[data-w]",host).forEach(function(b){b.onclick=function(){if(j>=A.length)return;if(L[+b.dataset.w]===A[j]){U.ok();C[j].textContent=A[j];C[j].className="d";b.disabled=true;b.classList.add("used");j++;if(j<A.length){C[j].classList.add("cur");return}
    if(!miss){ok++;U.teams.add(undefined,1)}$("#oS",host).classList.add("fin");$$("[data-w]",host).forEach(function(y){y.disabled=true});$("#oH",host).innerHTML=ic("check")+'<span>'+(num?z[1]:"<b>"+A.join("")+"</b> — "+z[1])+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500)}}})}
 show();return function(){}};

/* ---------- 22) Ударение: "звонИт" — нажать на ударный слог ---------- */
S.udarenie=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var w=Q[i],miss=false,fin=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-ask">Нажмите на <b>ударную</b> гласную</div><div class="ru-ud">'+w.split("").map(function(l){var v=/[аеёиоуыэюя]/i.test(l);return v?'<button data-w="'+(l===l.toUpperCase()?1:0)+'">'+l.toLowerCase()+'</button>':'<span>'+l+'</span>'}).join("")+'</div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-w]",host).forEach(function(b){b.onclick=function(){if(fin)return;if(b.dataset.w==="1"){fin=true;U.ok();if(!miss){ok++;U.teams.add(undefined,1)}b.classList.add("ok");$("#oH",host).innerHTML=ic("sound")+'<span>Повторите вслух три раза: <b>'+w.replace(/[А-ЯЁ]/,function(l){return l.toLowerCase()+(l==="Ё"?"":"\u0301")})+'</b></span>';next(host,function(){i++;show()},i===Q.length-1)}
   else{miss=true;U.no();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},500)}}})}
 show();return function(){}};

/* ---------- 23) Спряжение по шагам: [инфинитив, начало, верное окончание, ложное, группа i|x|b|o] ---------- */
S.spryag=function(host,cfg){var Q=cfg.items,i=0,ok=0;
 var WHY={i:"На -ить и не исключение — II спряжение",x:"Одно из 11 исключений — II спряжение",b:"Брить, стелить — исключения I спряжения",o:"Не на -ить и не исключение — I спряжение"};
 function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){i=ok=0;show()});
  var q=Q[i],g=q[4],st=0,miss=false,it=g==="i"||g==="b",ex=g==="x"||g==="b",two=g==="i"||g==="x";
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="ru-sp"><div class="wd"><small>что делать?</small><b>'+q[0]+'</b></div><div class="st"><span>1. На <b>-ить</b>?</span><span>2. Исключение?</span><span>3. Спряжение</span><span>4. Окончание</span></div><div class="wd r"><b>'+q[1]+'<i id="oE">..</i></b></div></div><div class="ru-ask" id="oA"></div><div class="oz-opts two" id="oB"></div><div class="ru-hint" id="oH"></div><div class="oz-nx" id="oX"></div></div>';
  var P=[["Глагол заканчивается на <b>-ить</b>?","да","нет",it],[it?"Это <b>брить</b> или <b>стелить</b>?":"Это одно из <b>11 исключений</b>?","да, исключение","нет",ex],["Какое это <b>спряжение</b>?","I спряжение","II спряжение",!two],["Какое <b>окончание</b> напишем?",q[2],q[3],true]];
  function ask(){var a=P[st],o=st===3?U.shuffle([1,0]):[1,0];$$(".st span",host).forEach(function(e,k){e.className=k<st?"d":k===st?"cur":""});$("#oA",host).innerHTML=a[0];$("#oB",host).innerHTML=o.map(function(k){return '<button data-z="'+k+'">'+(st===3?"-":"")+(k?a[1]:a[2])+'</button>'}).join("");
   $$("[data-z]",host).forEach(function(b){b.onclick=function(){if((b.dataset.z==="1")===a[3]){U.ok();$$(".st span",host)[st].innerHTML=st===3?"✓ -"+q[2]:(st===2?"✓ "+(two?"II":"I")+" спряжение":(st+1)+". "+(st?"исключение":"на -ить")+": "+(a[3]?"да":"нет"));$("#oH",host).innerHTML="";st++;if(st<4)return ask();$$(".st span",host).forEach(function(e){e.className="d"});$$("[data-z]",host).forEach(function(y){y.disabled=true});b.classList.add("ok");$("#oE",host).textContent=q[2];$("#oE",host).className="d";if(!miss){ok++;U.teams.add(undefined,1)}$("#oA",host).innerHTML="Готово!";$("#oH",host).innerHTML=ic("bulb")+'<span>'+WHY[g]+'</span>';next(host,function(){i++;show()},i===Q.length-1)}
    else{miss=true;U.no();b.classList.add("no");b.disabled=true;$("#oH",host).innerHTML=ic("bulb")+'<span>'+(st===1&&!it?"Гнать, держать, дышать, слышать; смотреть, видеть, ненавидеть, обидеть, зависеть, терпеть, вертеть":st===0?"Посмотрите на конец инфинитива":st===1?"Только два глагола на -ить относятся к I спряжению":WHY[g])+'</span>'}}})}
  ask()}
 show();return function(){}};

/* ---------- рисунок на главной: школьная доска, раскрытая тетрадь, буквы ---------- */
if(window.PH_SUBJ)PH_SUBJ.hero=function(){var L=[["Щ",70,78,"#ffd75e",-8],["Ы",148,52,"#ff7a6b",6],["Ъ",404,54,"#7cc4ff",-6],["Ж",462,96,"#8fe3a8",9],["Ё",58,164,"#8fe3a8",7],["Э",470,184,"#ffd75e",-9]],i,h='<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><clipPath id="ruc"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath><linearGradient id="rub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d4a3a"/><stop offset="1" stop-color="#0d261e"/></linearGradient></defs><g clip-path="url(#ruc)"><rect width="520" height="300" fill="url(#rub)"/>';
 for(i=0;i<26;i++)h+='<path d="M'+(i*23-20)+' '+(20+i*37%260)+'q40-14 90-4" stroke="#fff" stroke-width="9" opacity=".018" fill="none" stroke-linecap="round"/>';
 h+='<text x="262" y="70" text-anchor="middle" fill="#f6fff8" opacity=".95" style="font:900 34px var(--f-h)">чита<tspan fill="#ffd75e">ющ</tspan><tspan fill="#8fe3a8">ий</tspan></text><path class="ru-dr" pathLength="1" d="M206 40q24-22 48 0" stroke="#ff7a6b" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(-14 2)"/><path class="ru-dr b" pathLength="1" d="M262 42l22-17 22 17" stroke="#ffd75e" stroke-width="4" fill="none" stroke-linecap="round"/><rect class="ru-dr c" pathLength="1" x="312" y="42" width="42" height="37" fill="none" stroke="#8fe3a8" stroke-width="4" rx="3"/>'+
 '<g transform="translate(260 262)"><path d="M-172 8C-120-8-50-8 0 14 50-8 120-8 172 8v-130C120-138 50-138 0-114-50-138-120-138-172-122z" fill="#0a1c16" opacity=".45" transform="translate(4 10)"/><path d="M0 8C-50-14-120-14-172 0v-124c52-14 122-14 172 10z" fill="#fdfcf4"/><path d="M0 8C50-14 120-14 172 0v-124c-52-14-122-14-172 10z" fill="#f3f0e2"/>';
 for(i=0;i<6;i++)h+='<path d="M-164 '+(-104+i*17)+'q80-14 158 '+6+'M6 '+(-98+i*17)+'q78-20 158-6" stroke="#8fb8e8" stroke-width="1.6" fill="none"/>';
 h+='<path d="M-140-127V-7M140-127V-7" stroke="#e2574c" stroke-width="2"/><path d="M0 8v-122" stroke="#c8c2a8" stroke-width="3"/><path class="ru-dr" pathLength="1" d="M-128-92q8-14 12 0t12 0 12 0 14 0 12 0 14 1M-128-58q8-14 12 0t12 0 12 0 14 0M22-90q8-14 12 0t12-1 12-1 14-1 12-1M22-56q8-14 12 0t12-1 12-1" stroke="#2f62c8" stroke-width="4" fill="none" stroke-linecap="round"/><g class="oz-fl"><g transform="translate(112 -44) rotate(38)"><path d="M-8-96h16V0L0 20-8 0z" fill="#e2574c"/><path d="M-8 0h16L0 20z" fill="#ffe0b0"/><path d="M-3 12h6L0 20z" fill="#2a2a3a"/><path d="M-8-96h16v-12h-16z" fill="#ffd75e"/></g></g></g>';
 L.forEach(function(t,k){h+='<g class="oz-fl" style="animation-delay:'+(-k*.7)+'s"><text x="'+t[1]+'" y="'+t[2]+'" transform="rotate('+t[4]+' '+t[1]+' '+t[2]+')" text-anchor="middle" fill="'+t[3]+'" style="font:900 46px var(--f-h)">'+t[0]+'</text></g>'});
 return h+'</g><rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="#b9824a" stroke-width="7"/></svg>'};
})();
