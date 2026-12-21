/* =========================================================
   Fizika: umumiy yordamchilar — DOM, ovoz, konfetti, ikonlar,
   modal oyna, jamoalar hisobi.
   ========================================================= */
(function(){
"use strict";
var tr=PL.tr;
var U=window.PU={};
U.$=function(s,r){return (r||document).querySelector(s)};
U.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
U.esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
U.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
U.pad=function(n){return (n<10?"0":"")+n};
U.store=function(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
/* son formati: 3 ta muhim raqam, vergul (uz/ru) */
U.num=function(x,d){if(!isFinite(x))return "∞";if(d===undefined){var a=Math.abs(x);d=a>=100?0:a>=10?1:a>=1?2:3}var s=(+x.toFixed(d)).toString();return s.replace(".",",")};

/* ---------- ovoz ---------- */
var actx=null,muted=U.store("ph-mute")==="1";
U.muted=function(v){if(v!==undefined){muted=v;U.store("ph-mute",v?"1":"0")}return muted};
U.tone=function(f,d,type,when,vol){if(muted)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume();var t=actx.currentTime+(when||0),o=actx.createOscillator(),g=actx.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+d+.02)}catch(e){}};
U.ok=function(){U.tone(523,.12,"triangle");U.tone(659,.12,"triangle",.09);U.tone(784,.22,"triangle",.18)};
U.no=function(){U.tone(196,.18,"square",0,.07);U.tone(147,.28,"square",.14,.07)};
U.tick=function(){U.tone(1200,.03,"square",0,.05)};
U.win=function(){[523,659,784,1047].forEach(function(f,i){U.tone(f,.25,"triangle",i*.12)})};
U.flip=function(){U.tone(880,.05,"sine",0,.06)};

/* ---------- toast ---------- */
var tt=null;U.toast=function(m,err){var t=U.$("#ptoast");if(!t){t=document.createElement("div");t.id="ptoast";document.body.appendChild(t)}t.className="ptoast"+(err?" err":"");t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(function(){t.hidden=true},2600)};

/* ---------- konfetti ---------- */
U.confetti=function(){var c=document.createElement("canvas");c.className="pconf";document.body.appendChild(c);var x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,P=[],cols=["#22d3ee","#fbbf24","#a78bfa","#4ade80","#fb7185"];
 for(var i=0;i<140;i++)P.push({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,s:4+Math.random()*6,c:cols[i%5],r:Math.random()*6,vr:(Math.random()-.5)*.3});
 var n=0;(function f(){x.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++n<150)requestAnimationFrame(f);else c.remove()})()};

/* ---------- ikonlar (24×24, chiziqli) ---------- */
var I={
 pen:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',eraser:'<path d="M16 3l5 5-11 11H5l-2-2z"/><path d="M12 7l5 5"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 book:'<path d="M2 5.5Q7 3 12 6q5-3 10-.5V20q-5-2.5-10 .5Q7 17.5 2 20z"/><path d="M12 6v14.5"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',
 lib:'<path d="M4 19V5a2 2 0 012-2h3v18H6a2 2 0 01-2-2zM9 3h5v18H9zM14 5l4-1 3 15-4 1z"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
 teams:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0z"/><path d="M17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>',
 sound:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',mute:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/>',
 full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',theme:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 out:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',pause:'<path d="M7 4h4v16H7zM14 4h4v16h-4z" fill="currentColor" stroke="none"/>',
 intro:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>',
 theory:'<path d="M4 5a2 2 0 012-2h12v16H6a2 2 0 00-2 2z"/><path d="M4 19V5M8 7h6M8 11h6"/>',
 sim:'<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
 film:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M7 5v14M17 5v14M2 9h5M2 15h5M17 9h5M17 15h5"/>',
 video:'<rect x="2" y="5" width="15" height="14" rx="3"/><path d="M17 10l5-3v10l-5-3z"/>',
 calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 10h2M12 10h2M16 10v0M8 14h2M12 14h2M8 18h2M12 18h2M16 14v4"/>',
 game:'<path d="M6 9h4M8 7v4M15 10h.01M18 8h.01"/><path d="M5 5h14a4 4 0 014 4v6a4 4 0 01-4 4c-2 0-3-2-4-3H9c-1 1-2 3-4 3a4 4 0 01-4-4V9a4 4 0 014-4z"/>',
 test:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9"/>',
 flask:'<path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 001.3 2h13.4a1.5 1.5 0 001.3-2L14 9V3"/><path d="M7 15h10"/>',
 hand:'<path d="M7 11V6a2 2 0 014 0v5M11 10V4a2 2 0 014 0v6M15 10V6a2 2 0 014 0v8a7 7 0 01-7 7h-1a7 7 0 01-6-3.5L3 14a2 2 0 013.4-2L7 13"/>',
 atom:'<circle cx="12" cy="12" r="1.8" fill="currentColor"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>',
 force:'<path d="M3 12h14M13 7l5 5-5 5"/><rect x="2" y="9" width="4" height="6" rx="1"/>',wave:'<path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0 2 3 2 3"/>',drop:'<path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z"/>',
 charge:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>',battery:'<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 10v4M6 12h4M8 10v4M14 12h3"/>',
 chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',magnet:'<path d="M5 3v8a7 7 0 0014 0V3h-4v8a3 3 0 01-6 0V3z"/><path d="M5 7h4M15 7h4"/>',
 check:'<path d="M5 12l5 5 9-10"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',reset:'<path d="M4 4v6h6"/><path d="M4.5 10A8 8 0 1112 20"/>',edit:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 scroll:'<path d="M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7M7 4a2 2 0 0 1 2 2v12M11 9h4M11 13h4M11 17h2"/>',landmark:'<path d="M3 21h18M4 10h16M12 3l9 5H3zM6 10v8M10 10v8M14 10v8M18 10v8"/>',vote:'<path d="M4 13h16v8H4zM8 13V5h8v8M10 9l1.5 1.5L14 8"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 down:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',cloudoff:'<path d="M3 3l18 18M8 7.5A5.5 5.5 0 0 1 17.6 10 4 4 0 0 1 20 17.3M17 18H7a4.5 4.5 0 0 1-1.6-8.7"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',flame:'<path d="M12 3c.5 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2.6 1.6-4 2.4-6.2.9 1 1.4 2.2 1.6 3.4C11.6 8.6 12.6 6 12 3z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0012 3z"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
};
U.ic=function(n,cls){return '<svg class="i'+(cls?" "+cls:"")+'" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||I.star)+'</svg>'};

/* ---------- modal ---------- */
U.modal=function(title,html,onclose){var o=U.$("#pover"),m=document.createElement("div");m.className="pmodal";m.innerHTML='<div class="pm-card" role="dialog" aria-modal="true"><div class="pm-h"><b>'+title+'</b><button class="pbtn ghost icon" data-x aria-label="'+tr("Yopish")+'">'+U.ic("close")+'</button></div><div class="pm-b">'+html+'</div></div>';
 o.appendChild(m);function close(){m.remove();if(onclose)onclose()}m.addEventListener("click",function(e){if(e.target===m||e.target.closest("[data-x]"))close()});return {el:m,close:close}};

/* ---------- jamoalar hisobi (doska tepasida) ---------- */
var S=null;try{S=JSON.parse(U.store("ph-score")||"null")}catch(e){}
S=S||{on:false,a:0,b:0,turn:0,na:"",nb:""};
function saveS(){U.store("ph-score",JSON.stringify(S))}
U.teams={
 on:function(){return S.on},
 turn:function(){return S.turn},
 name:function(k){return (k?S.nb:S.na)||tr(k?"2-jamoa":"1-jamoa")},
 add:function(k,p){if(!S.on)return;if(k===undefined)k=S.turn;if(k)S.b+=p;else S.a+=p;saveS();draw(k)},
 next:function(){if(!S.on)return;S.turn=S.turn?0:1;saveS();draw()},
 toggle:function(v){S.on=v===undefined?!S.on:v;saveS();draw()},
 reset:function(){S.a=S.b=0;S.turn=0;saveS();draw()},
 rename:function(k,n){if(k)S.nb=n;else S.na=n;saveS();draw()}
};
function draw(bump){var el=U.$("#score");if(!el)return;el.hidden=!S.on;if(!S.on)return;
 el.innerHTML='<button class="sc-t a'+(S.turn===0?" turn":"")+'" data-st="0"><span class="sc-n">'+U.esc(U.teams.name(0))+'</span><b>'+S.a+'</b></button>'+
 '<span class="sc-vs">VS</span><button class="sc-t b'+(S.turn===1?" turn":"")+'" data-st="1"><b>'+S.b+'</b><span class="sc-n">'+U.esc(U.teams.name(1))+'</span></button>'+
 '<div class="sc-m"><button data-sp="0" aria-label="+1">+1</button><button data-sm="0" aria-label="−1">−1</button><button data-sp="1">+1</button><button data-sm="1">−1</button></div>';
 if(bump!==undefined){var b=U.$('.sc-t.'+(bump?"b":"a")+' b',el);if(b){b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}}
 U.$$("[data-st]",el).forEach(function(x){x.onclick=function(){S.turn=+x.dataset.st;saveS();draw()}});
 U.$$("[data-sp]",el).forEach(function(x){x.onclick=function(){var k=+x.dataset.sp;if(k)S.b++;else S.a++;saveS();draw(k)}});
 U.$$("[data-sm]",el).forEach(function(x){x.onclick=function(){var k=+x.dataset.sm;if(k)S.b=Math.max(0,S.b-1);else S.a=Math.max(0,S.a-1);saveS();draw()}})}
U.teams.draw=draw;
})();
