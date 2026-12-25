/* =========================================================
   O‘zbek tili — til mashqlari (PH.SIMS, «Mashq» bo‘limi) va bosh sahifa rasmi
     lugat   — lug‘at kartalari: aylantirish + «Tez top» viktorinasi. items: [[so‘z, ruscha, inglizcha]]
     tuslash — fe’l tuslash: qo‘shimchalar rangli, bo‘lishli/bo‘lishsiz, mashq. mode, verbs
     bosh    — nuqtalar o‘rniga so‘z tanlash. items: [[gap "___" bilan, to‘g‘ri, xato, xato]]
     gaptuz  — aralash so‘zlardan gap tuzish. items: [gap]
     dialog  — rollarga bo‘lib o‘qish: replikalar navbat bilan ochiladi. lines: [[kim, gap]]
   ========================================================= */
(function(){
"use strict";
var U=PU,$=U.$,$$=U.$$,S=PH.SIMS,G=PH.GAMES,esc=U.esc,ic=U.ic;
function done(host,ok,n,again){host.innerHTML='<div class="g-end">'+ic("star","big")+'<h3>'+(ok/n>=.85?"Barakalla!":ok/n>=.6?"Yaxshi natija!":"Yana mashq qilamiz!")+'</h3><div class="big-n">'+ok+' / '+n+'</div><button class="pbtn gold big" id="oAg">'+ic("reset")+'Qayta</button></div>';$("#oAg",host).onclick=again;if(ok/n>=.6){U.win();U.confetti()}}
function bar(i,n,ok){return '<div class="oz-top"><span>'+(i+1)+' / '+n+'</span><div class="oz-bar"><i style="width:'+(i/n*100)+'%"></i></div><span class="oz-ok">✓ '+ok+'</span></div>'}
function tabs(list,cur){return '<div class="oz-tabs">'+list.map(function(x,i){return '<button data-m="'+i+'" class="'+(i===cur?"on":"")+'">'+x+'</button>'}).join("")+'</div>'}
function bindT(host,f){$$("[data-m]",host).forEach(function(b){b.onclick=function(){f(+b.dataset.m)}})}

/* ---------- 1) Lug‘at ---------- */
S.lugat=function(host,cfg){var I=cfg.items,mode=0;
 function draw(){host.innerHTML='<div class="oz">'+tabs(["Kartalar","Tez top"],mode)+'<div id="oB"></div></div>';bindT(host,function(m){mode=m;draw()});var B=$("#oB",host);
  if(!mode){B.innerHTML='<div class="oz-cards" style="--n:'+(I.length<=4?2:3)+'">'+I.map(function(w,i){return '<button class="oz-card" data-c="'+i+'"><span class="oz-in"><span class="oz-f"><b>'+w[0]+'</b></span><span class="oz-bk"><b>'+w[1]+'</b><small>'+w[2]+'</small></span></span></button>'}).join("")+'</div>';
   $$("[data-c]",B).forEach(function(b){b.onclick=function(){b.classList.toggle("on");U.flip()}});return}
  var Q=U.shuffle(I),i=0,ok=0;(function show(){if(i>=Q.length)return done(B,ok,Q.length,draw);var w=Q[i],uz=i%2===0,o=U.shuffle([w].concat(U.shuffle(I.filter(function(x){return x!==w})).slice(0,3)));
   B.innerHTML=bar(i,Q.length,ok)+'<div class="oz-q">'+(uz?w[0]:w[1])+'</div><div class="oz-opts">'+o.map(function(x,k){return '<button data-o="'+k+'">'+(uz?x[1]:x[0])+'</button>'}).join("")+'</div>';
   $$("[data-o]",B).forEach(function(b){b.onclick=function(){var r=o[+b.dataset.o]===w;$$("[data-o]",B).forEach(function(y,k){y.disabled=true;if(o[k]===w)y.classList.add("ok")});if(r){ok++;U.ok()}else{b.classList.add("no");U.no()}setTimeout(function(){if(!B.isConnected)return;i++;show()},r?700:1700)}})})()}
 draw();return function(){}};

/* ---------- 2) Fe’l tuslash ---------- */
var P=["Men","Sen","U","Biz","Siz","Ular"],V=/[aeiou‘]$/;
/* natija: [negiz, qo‘shimcha, shaxs qo‘shimchasi, alohida so‘z] */
var M={
 yap:{t:"Hozirgi zamon davom fe’li",e:["man","san","ti","miz","siz","tilar"],f:function(s,n,i){return [s,(n?"ma":"")+"yap",this.e[i],""]}},
 a:{t:"Hozirgi-kelasi zamon fe’li",e:["man","san","di","miz","siz","dilar"],f:function(s,n,i){return [s,n?"may":(V.test(s)?"y":"a"),this.e[i],""]}},
 di:{t:"Yaqin o‘tgan zamon fe’li",e:["m","ng","","k","ngiz","lar"],f:function(s,n,i){return [s,(n?"ma":"")+"di",this.e[i],""]}},
 ar:{t:"Kelasi zamon gumon fe’li",e:["man","san","","miz","siz","lar"],f:function(s,n,i){return [s,n?"mas":(V.test(s)?"r":"ar"),this.e[i],""]}},
 aredi:{t:"O‘tgan zamon davom fe’li: -ar edi",e:["m","ng","","k","ngiz","lar"],f:function(s,n,i){return [s,n?"mas":(V.test(s)?"r":"ar"),"","edi"+this.e[i]]}},
 sa:{t:"Shart mayli",e:["m","ng","","k","ngiz","lar"],f:function(s,n,i){return [s,(n?"ma":"")+"sa",this.e[i],""]}},
 saedi:{t:"Shart mayli + edi (orzu, afsus)",e:["m","ng","","k","ngiz","lar"],f:function(s,n,i){return [s,(n?"ma":"")+"sa",this.e[i],"edi"]}},
 buy:{t:"Buyruq-istak mayli",f:function(s,n,i){var v=n||V.test(s),b=n?"ma":"",x=[v?"y":"ay","","sin",v?"ylik":"aylik",v?"ng":"ing","sinlar"][i];return [s,b,x,""]}},
 moqchi:{t:"Maqsad fe’li: -moqchi",e:["man","san","","miz","siz","lar"],f:function(s,n,i){return n?[s,"moqchi","","emas"+this.e[i]]:[s,"moqchi",this.e[i],""]}},
 gum:{t:"Xohish: -gi + keladi",e:["m","ng","si","miz","ngiz","lari"],f:function(s,n,i){return [s,"gi",this.e[i],n?"kelmaydi":"keladi"]}},
 kerak:{t:"Zarurat: -ish + kerak",e:["im","ing","i","imiz","ingiz","lari"],f:function(s,n,i){return [s,V.test(s)?"sh":"ish",this.e[i],"kerak"+(n?" emas":"")]}}};
function form(m,v,n,i){return M[m].f(v.replace(/moq$/,""),n,i)}
function plain(x){return x[0]+x[1]+x[2]+(x[3]?" "+x[3]:"")}
S.tuslash=function(host,cfg){var m=cfg.mode,v=0,neg=false,tr=0;
 function draw(){host.innerHTML='<div class="oz">'+tabs(["Jadval","Mashq"],tr)+'<div id="oB"></div></div>';bindT(host,function(x){tr=x;draw()});var B=$("#oB",host);
  if(!tr){B.innerHTML='<div class="oz-row"><b class="oz-md">'+M[m].t+'</b>'+cfg.verbs.map(function(x,i){return '<button class="oz-chip'+(i===v?" on":"")+'" data-v="'+i+'">'+x+'</button>'}).join("")+'<button class="oz-chip neg'+(neg?" on":"")+'" id="oN">'+(neg?"Bo‘lishsiz":"Bo‘lishli")+'</button></div>'+
    '<div class="oz-conj">'+P.map(function(p,i){var x=form(m,cfg.verbs[v],neg,i);return '<div style="--i:'+i+'"><small>'+p+'</small><b>'+x[0]+'<i>'+x[1]+'</i><u>'+x[2]+'</u>'+(x[3]?' <s>'+x[3]+'</s>':'')+'</b></div>'}).join("")+'</div><div class="oz-leg"><span>negiz</span><span class="a">fe’l qo‘shimchasi</span><span class="b">shaxs-son qo‘shimchasi</span></div>';
   $$("[data-v]",B).forEach(function(b){b.onclick=function(){v=+b.dataset.v;U.flip();draw()}});$("#oN",B).onclick=function(){neg=!neg;U.flip();draw()};return}
  var Q=[],i=0,ok=0,k;for(k=0;k<6;k++)Q.push([cfg.verbs[k%cfg.verbs.length],k%3===2,k]);Q=U.shuffle(Q);
  (function show(){if(i>=Q.length)return done(B,ok,Q.length,draw);var q=Q[i],a=plain(form(m,q[0],q[1],q[2])),o=[a];U.shuffle([0,1,2,3,4,5]).forEach(function(p){var x=plain(form(m,q[0],q[1],p));if(o.length<4&&o.indexOf(x)<0)o.push(x)});o=U.shuffle(o);
   B.innerHTML=bar(i,Q.length,ok)+'<div class="oz-q"><small>'+q[0]+(q[1]?" · bo‘lishsiz":"")+'</small>'+P[q[2]]+' …</div><div class="oz-opts">'+o.map(function(x,j){return '<button data-o="'+j+'">'+x+'</button>'}).join("")+'</div>';
   $$("[data-o]",B).forEach(function(b){b.onclick=function(){var r=o[+b.dataset.o]===a;$$("[data-o]",B).forEach(function(y,j){y.disabled=true;if(o[j]===a)y.classList.add("ok")});if(r){ok++;U.ok()}else{b.classList.add("no");U.no()}setTimeout(function(){if(!B.isConnected)return;i++;show()},r?700:1700)}})})()}
 draw();return function(){}};

/* ---------- 3) Nuqtalar o‘rniga ---------- */
function gap(host,d){var Q=d.items,i=0,ok=0;
 (function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){gap(host,d)});var q=Q[i],o=U.shuffle(q.slice(1)),miss=false;
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="oz-sent">'+q[0].replace(/_{2,}/,'<span class="oz-gap" id="oG">?</span>')+'</div><div class="oz-opts">'+o.map(function(x,k){return '<button data-o="'+k+'">'+x+'</button>'}).join("")+'</div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-o]",host).forEach(function(b){b.onclick=function(){if(o[+b.dataset.o]===q[1]){$("#oG",host).textContent=q[1];$("#oG",host).classList.add("ok");b.classList.add("ok");if(!miss){ok++;U.teams.add(undefined,1)}U.ok();$$("[data-o]",host).forEach(function(y){y.disabled=true});
    $("#oX",host).innerHTML='<button class="pbtn gold" id="oNx">Keyingi'+ic("next")+'</button>';$("#oNx",host).onclick=function(){i++;U.teams.next();show()}}else{miss=true;b.classList.add("no");b.disabled=true;U.no()}}})})()}
S.bosh=function(host,cfg){gap(host,cfg);return function(){}};

/* ---------- 4) Gap tuzish ---------- */
function build(host,d){var Q=d.items,i=0,ok=0;
 (function show(){if(i>=Q.length)return done(host,ok,Q.length,function(){build(host,d)});var W=Q[i].split(" "),idx=W.map(function(_,k){return k}),sh=U.shuffle(idx),got=[],miss=0;
  if(W.length>2)while(sh.join()===idx.join())sh=U.shuffle(idx);
  function low(k){return k===0?W[k].replace(/^[«"]?./,function(c){return /^(O‘zbek|Amir|Temur|Buxor|Samarq|Toshk|Xiva|Navoiy|Ibn|Beruniy)/.test(W[0])?c:c.toLowerCase()}):W[k].replace(/[.!?]$/,"")}
  host.innerHTML='<div class="oz">'+bar(i,Q.length,ok)+'<div class="oz-line" id="oL"><em>So‘zlarni tartib bilan bosing</em></div><div class="oz-pool">'+sh.map(function(k){return '<button data-w="'+k+'">'+low(k)+'</button>'}).join("")+'</div><div class="oz-nx" id="oX"></div></div>';
  $$("[data-w]",host).forEach(function(b){b.onclick=function(){var k=+b.dataset.w,n=got.length;if(low(k)===low(n)){got.push(k);b.classList.add("used");b.disabled=true;U.flip();$("#oL",host).innerHTML=got.map(function(_,j){return '<span>'+W[j]+'</span>'}).join(" ");
    if(got.length===W.length){if(miss<2){ok++;U.teams.add(undefined,1)}U.ok();$("#oL",host).classList.add("ok");$("#oX",host).innerHTML='<button class="pbtn gold" id="oNx">Keyingi'+ic("next")+'</button>';$("#oNx",host).onclick=function(){i++;U.teams.next();show()}}}
   else{miss++;b.classList.remove("no");void b.offsetWidth;b.classList.add("no");U.no()}}})})()}
S.gaptuz=function(host,cfg){build(host,cfg);return function(){}};

/* ---------- 5) Dialog ---------- */
S.dialog=function(host,cfg){var L=cfg.lines,n=1,hide=-1,R=[];L.forEach(function(x){if(R.indexOf(x[0])<0)R.push(x[0])});
 function draw(){host.innerHTML='<div class="oz oz-dl"><div class="oz-row"><b class="oz-md">'+cfg.name+'</b>'+R.map(function(r,i){return '<button class="oz-chip'+(hide===i?" on":"")+'" data-r="'+i+'">'+r+' — o‘zim</button>'}).join("")+'</div><div class="oz-talk">'+L.slice(0,n).map(function(x,i){var k=R.indexOf(x[0]);return '<div class="oz-say s'+(k%2)+(i===n-1?" new":"")+'" style="--r:'+k+'"><span class="oz-av">'+x[0].charAt(0)+'</span><div><small>'+x[0]+'</small><p'+(hide===k?' class="hid" data-h="1"':'')+'>'+x[1]+'</p></div></div>'}).join("")+'</div>'+
   '<div class="oz-nx">'+(n<L.length?'<button class="pbtn gold" id="oNx">Keyingi gap'+ic("next")+'</button><button class="pbtn ghost" id="oAll">Hammasini ochish</button>':'<button class="pbtn ghost" id="oRe">'+ic("reset")+'Boshidan</button>')+'</div></div>';
  var t=$(".oz-talk",host);t.scrollTop=t.scrollHeight;
  $$("[data-r]",host).forEach(function(b){b.onclick=function(){var k=+b.dataset.r;hide=hide===k?-1:k;draw()}});$$("[data-h]",host).forEach(function(p){p.onclick=function(){p.classList.remove("hid");U.flip()}});
  var a=$("#oNx",host),c=$("#oAll",host),r=$("#oRe",host);if(a)a.onclick=function(){n++;U.flip();draw()};if(c)c.onclick=function(){n=L.length;draw()};if(r)r.onclick=function(){n=1;draw()}}
 draw();return function(){}};
G.gap={t:"Nuqtalar o‘rniga",ic:"pen",c:"#f472b6",run:function(h,d){gap(h,d)}};
G.build={t:"Gap tuzing",ic:"theory",c:"#fbbf24",run:function(h,d){build(h,d)}};

/* ---------- bosh sahifa rasmi: ochiq kitob, harflar, atlas naqshi ---------- */
if(window.PH_SUBJ)PH_SUBJ.hero=function(){var A=["#e2574c","#f2b134","#2a9d8f","#3d6fd1","#8a4fbf"],L=["O‘","G‘","Sh","Ch","Ng","Q","H"],i,h='<svg class="hero-art" viewBox="0 0 520 300" aria-hidden="true"><defs><clipPath id="ozc"><rect x="8" y="4" width="504" height="292" rx="26"/></clipPath><linearGradient id="ozs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1440"/><stop offset="1" stop-color="#5a2a5e"/></linearGradient><radialGradient id="ozg"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#ozc)"><rect width="520" height="300" fill="url(#ozs)"/>';
 for(i=0;i<13;i++){var x=i*44-8,c=A[i%5];h+='<path class="oz-ik" style="animation-delay:'+(-i*.35)+'s" d="M'+x+' 300V190q10-24 4-50 12 10 14 36 4-30 16-44-4 30 6 58V300z" fill="'+c+'" opacity=".34"/>'}
 h+='<ellipse cx="260" cy="190" rx="230" ry="130" fill="url(#ozg)" opacity=".7"/>'+
 '<g transform="translate(260 236)"><path d="M0 14C-50-14-120-16-176 4v-96c56-18 126-16 176 12z" fill="#fff6e2"/><path d="M0 14C50-14 120-16 176 4v-96C120-110 50-108 0-80z" fill="#f6e6c4"/><path d="M-186 12v-94h10v86C-120-16-50-14 0 14 50-14 120-16 176 4v-86h10v94C120-4 50 0 0 28-50 0-120-4-186 12z" fill="#c2478a"/><path d="M0 14v-94" stroke="#c9a878" stroke-width="3"/>'+
 [0,1,2,3].map(function(k){return '<path d="M-154 '+(-74+k*18)+'q64-14 132 '+8+'M22 '+(-66+k*18)+'q66-22 132-8" stroke="#b79a72" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".75"/>'}).join("")+'</g>';
 L.forEach(function(t,k){var x=62+k*66,y=74+(k%2)*34-(k===3?22:0);h+='<g class="oz-fl" style="animation-delay:'+(-k*.7)+'s"><circle cx="'+x+'" cy="'+y+'" r="25" fill="'+A[k%5]+'"/><circle cx="'+x+'" cy="'+y+'" r="25" fill="none" stroke="#ffe9b0" stroke-opacity=".7" stroke-width="2.5"/><text x="'+x+'" y="'+(y+9)+'" text-anchor="middle" fill="#fff" style="font:800 25px var(--f-h)">'+t+'</text></g>'});
 return h+'</g><rect x="8" y="4" width="504" height="292" rx="26" fill="none" stroke="#f2b134" stroke-width="3" opacity=".6"/></svg>'};
})();
