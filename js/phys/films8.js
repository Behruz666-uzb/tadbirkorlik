/* =========================================================
   8-sinf fizika multfilmlari. Har biri o‘z uslubida:
     amber   — vitraj (rangli oyna) uslubi: kahrabodan elektrgacha (T1)
   ========================================================= */
(function(){
"use strict";
var U=PU,F=PH.FILMS,VB='viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"';

/* =========================================================
   VITRAJ: kahrabo va elektrlanish (T1)
   ========================================================= */
var GL="#1b1b2f";
function glass(inner,title){return '<svg class="glS" '+VB+'><defs><style>.glS .gt{font-family:"Cinzel","Georgia",serif;font-weight:700;letter-spacing:.04em}.glS .ap{animation:gla .9s ease both}.glS .d1{animation-delay:.8s}.glS .d2{animation-delay:1.8s}.glS .d3{animation-delay:2.8s}.glS .pc{stroke:'+GL+';stroke-width:7;stroke-linejoin:round}'+
 '@keyframes gla{from{opacity:0;transform:translateY(20px)}}@keyframes glrub{0%,100%{transform:translateX(-40px)}50%{transform:translateX(40px)}}@keyframes glfly{0%{transform:translate(0,0)}60%,100%{transform:translate(var(--dx),var(--dy))}}@keyframes glshine{0%,100%{opacity:.25}50%{opacity:.8}}@keyframes glrep{0%,100%{transform:translateX(0)}50%{transform:translateX(var(--dx))}}</style>'+
 '<radialGradient id="glsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7d6"/><stop offset="1" stop-color="#fbbf24" stop-opacity="0"/></radialGradient></defs>'+
 '<rect width="1600" height="900" fill="#0f0f1e"/>'+
 /* fon: vitraj bo‘laklari */
 [[0,0,400,300,"#1e3a5f"],[400,0,400,260,"#274b7a"],[800,0,420,300,"#1e3a5f"],[1220,0,380,260,"#2c5282"],[0,300,260,340,"#233e66"],[1340,260,260,380,"#233e66"]].map(function(r){return '<rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" fill="'+r[4]+'" class="pc"/>'}).join("")+
 '<rect x="0" y="640" width="1600" height="260" fill="#3b2a1a" class="pc"/><path d="M0 760H1600M400 640V900M800 640V900M1200 640V900" class="pc" fill="none"/>'+
 (title?'<g><rect x="'+(800-(80+title.length*30)/2)+'" y="40" width="'+(80+title.length*30)+'" height="96" rx="18" fill="#7c2d12" class="pc"/><text x="800" y="104" text-anchor="middle" class="gt" font-size="50" fill="#fde68a">'+title+'</text></g>':'')+inner+
 '<rect x="10" y="10" width="1580" height="880" rx="30" fill="none" stroke="#a16207" stroke-width="18"/></svg>'}
function sage(x,y,robe,hat){return '<g><path d="M'+(x-90)+' '+(y+260)+'L'+(x-60)+' '+(y+60)+'Q'+x+' '+(y+20)+' '+(x+60)+' '+(y+60)+'L'+(x+90)+' '+(y+260)+'Z" fill="'+robe+'" class="pc"/><circle cx="'+x+'" cy="'+(y+10)+'" r="48" fill="#f2c79a" class="pc"/>'+
 (hat?'<path d="M'+(x-56)+' '+(y-14)+'Q'+x+' '+(y-110)+' '+(x+56)+' '+(y-14)+'Z" fill="'+hat+'" class="pc"/>':'<path d="M'+(x-50)+' '+(y-6)+'Q'+x+' '+(y-60)+' '+(x+50)+' '+(y-6)+'" fill="#e5e7eb" class="pc"/>')+
 '<path d="M'+(x-30)+' '+(y+38)+'Q'+x+' '+(y+110)+' '+(x+30)+' '+(y+38)+'Z" fill="#e5e7eb" class="pc"/><circle cx="'+(x-16)+'" cy="'+(y+6)+'" r="5" fill="'+GL+'"/><circle cx="'+(x+16)+'" cy="'+(y+6)+'" r="5" fill="'+GL+'"/></g>'}
function amber(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-60 -20L-20 -60L50 -45L70 10L30 55L-40 50Z" fill="#f59e0b" class="pc"/><path d="M-30 -30L10 -40L30 0" fill="none" stroke="#fde68a" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="0" r="80" fill="url(#glsun)" style="animation:glshine 1.6s infinite"/></g>'}
function straws(x,y,anim){var t="";for(var i=0;i<7;i++){var dx=(Math.random()<.5?-1:1)*0,px=x+i*46-140,py=y+(i%2)*20;t+='<rect x="'+px+'" y="'+py+'" width="34" height="8" rx="3" fill="#fde047" class="pc" style="'+(anim?'--dx:'+(800-px-60+i*6)+'px;--dy:'+(-180-(i%3)*14)+'px;animation:glfly 2.4s '+(i*.15)+'s ease-out both':'')+'"/>'}return t}
function ch(x,y,s,anim){return '<g style="'+(anim||"")+'"><circle cx="'+x+'" cy="'+y+'" r="70" fill="'+(s>0?"#dc2626":"#2563eb")+'" class="pc"/><path d="M'+(x-34)+' '+y+'H'+(x+34)+(s>0?'M'+x+' '+(y-34)+'V'+(y+34):'')+'" stroke="#fff" stroke-width="14" stroke-linecap="round"/></g>'}
F.amber=function(host,fd){var R=PL.ru;
 var S=[
  {svg:glass('<g><rect x="1180" y="330" width="80" height="310" fill="#e7e5e4" class="pc"/><rect x="1150" y="300" width="140" height="40" fill="#d6d3d1" class="pc"/><rect x="1420" y="330" width="80" height="310" fill="#e7e5e4" class="pc"/><rect x="1390" y="300" width="140" height="40" fill="#d6d3d1" class="pc"/></g>'+sage(640,330,"#1d4ed8")+
    '<g style="animation:glrub 1s ease-in-out infinite">'+amber(520,520)+'</g><path d="M690 470Q790 520 760 600Q700 560 640 600Z" fill="#92400e" class="pc"/>',R?"Милет, VI век до н. э.":"Milet, mil. avv. VI asr")},
  {svg:glass(amber(820,380,1.4)+'<g class="ap d1">'+straws(800,600,true)+'</g><g class="ap d2"><text x="820" y="230" text-anchor="middle" class="gt" font-size="56" fill="#fde68a">«ἤλεκτρον»</text></g>',R?"Янтарь притягивает солому":"Kahrabo somonni tortadi")},
  {svg:glass(sage(560,300,"#065f46","#f8fafc")+'<g class="ap d1"><rect x="760" y="360" width="360" height="250" fill="#fef3c7" class="pc"/><path d="M800 420H1080M800 470H1080M800 520H1040M800 570H1000" stroke="#92400e" stroke-width="6"/></g><g class="ap d2" transform="translate(1260 470)"><circle r="110" fill="#d97706" class="pc"/><circle r="70" fill="none" stroke="'+GL+'" stroke-width="6"/><path d="M-100 0H100M0 -100V100" stroke="'+GL+'" stroke-width="5"/></g>',R?"Беруни (973–1048)":"Beruniy (973–1048)")},
  {svg:glass('<g><path d="M420 330Q520 230 620 330Q660 380 640 450L400 450Q380 380 420 330Z" fill="#7c2d12" class="pc"/><circle cx="520" cy="470" r="130" fill="#f2c79a" class="pc"/><circle cx="480" cy="460" r="10" fill="'+GL+'"/><circle cx="560" cy="460" r="10" fill="'+GL+'"/><path d="M480 520Q520 550 560 520" fill="none" stroke="'+GL+'" stroke-width="8"/></g>'+
    '<g style="animation:glrub .8s ease-in-out infinite"><rect x="560" y="270" width="300" height="56" rx="10" fill="#7c3aed" class="pc"/>'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<rect x="'+(580+i*30)+'" y="320" width="12" height="40" fill="#7c3aed" class="pc"/>'}).join("")+'</g>'+
    '<g class="ap d2">'+[0,1,2,3].map(function(i){return '<circle cx="'+(720+i*50)+'" cy="230" r="16" fill="#2563eb" class="pc"/>'}).join("")+'<text x="1000" y="250" class="gt" font-size="46" fill="#93c5fd">e⁻ →</text></g>',R?"Расчёска забирает электроны":"Taroq elektronlarni oladi")},
  {svg:glass(ch(480,330,1,"--dx:-60px;animation:glrep 1.4s ease-in-out infinite")+ch(760,330,1,"--dx:60px;animation:glrep 1.4s ease-in-out infinite")+ch(860,600,1,"--dx:60px;animation:glrep 1.4s ease-in-out infinite")+ch(1140,600,-1,"--dx:-60px;animation:glrep 1.4s ease-in-out infinite")+
    '<g class="ap d1"><text x="1080" y="345" class="gt" font-size="52" fill="#fde68a">'+(R?"отталкиваются":"itariladi")+'</text></g><g class="ap d2"><text x="240" y="615" class="gt" font-size="52" fill="#fde68a">'+(R?"притягиваются":"tortishadi")+'</text></g>',null)}
 ];
 S[1].sfx=function(){U.tone(880,.15,"sine",.4,.04)};
 return F._player(host,S,fd,"amber")};
/* =========================================================
   KOMIKS (halftone): momaqaldiroq va Franklin varragi (T8)
   ========================================================= */
var KI="#111827",KY="#fde047",KB="#38bdf8",KR="#ef4444",KS="#93c5fd";
function comic(inner,title,sky){return '<svg class="kiS" '+VB+'><defs><pattern id="kidot" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3.2" fill="#000" opacity=".18"/></pattern>'+
 '<style>.kiS .kt{font-family:"Bangers","Impact","Arial Black",sans-serif;letter-spacing:.04em}.kiS .ln{stroke:'+KI+';stroke-width:8;stroke-linejoin:round}.kiS .ap{animation:kia .5s cubic-bezier(.3,1.8,.5,1) both}.kiS .d1{animation-delay:.8s}.kiS .d2{animation-delay:1.8s}.kiS .d3{animation-delay:2.8s}'+
 '@keyframes kia{from{opacity:0;transform:scale(.3)}}@keyframes kijit{0%,100%{transform:translate(0,0)}25%{transform:translate(6px,-4px)}75%{transform:translate(-6px,4px)}}@keyframes kiflash{0%,40%,100%{opacity:0}45%,60%{opacity:1}}@keyframes kisky{0%,40%,100%{fill:'+(sky||"#1e3a8a")+'}45%,60%{fill:#e0f2fe}}@keyframes kifloat{0%,100%{transform:translate(0,0) rotate(-3deg)}50%{transform:translate(20px,-14px) rotate(4deg)}}@keyframes kidown{from{transform:translateY(-40px);opacity:0}to{transform:translateY(0);opacity:1}}</style></defs>'+
 '<rect width="1600" height="900" fill="'+(sky||"#1e3a8a")+'" style="animation:kisky 3s infinite"/><rect width="1600" height="900" fill="url(#kidot)"/>'+inner+
 (title?'<g class="ap"><path d="M60 40H'+(160+title.length*33)+'L'+(140+title.length*33)+' 130H40Z" fill="'+KY+'" class="ln"/><text x="90" y="110" class="kt" font-size="60" fill="'+KI+'">'+title+'</text></g>':'')+
 '<rect x="12" y="12" width="1576" height="876" fill="none" stroke="'+KI+'" stroke-width="22"/></svg>'}
function kcloud(x,y,s,anim){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')" style="'+(anim||"")+'"><path d="M-260 60Q-300 -20 -200 -40Q-180 -120 -60 -100Q20 -170 120 -100Q250 -120 260 -20Q330 20 260 70Z" fill="#475569" class="ln"/></g>'}
function kq(x,y,sgn,r){r=r||22;return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(sgn>0?KR:KB)+'" stroke="'+KI+'" stroke-width="5"/><path d="M'+(x-r*.5)+' '+y+'H'+(x+r*.5)+(sgn>0?'M'+x+' '+(y-r*.5)+'V'+(y+r*.5):'')+'" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>'}
function kbolt(pts,anim){return '<g style="'+(anim||"")+'"><polyline points="'+pts+'" fill="none" stroke="'+KY+'" stroke-width="26" stroke-linejoin="miter"/><polyline points="'+pts+'" fill="none" stroke="#fff" stroke-width="9"/></g>'}
function kground(){return '<path d="M0 610Q400 585 800 610T1600 600V900H0Z" fill="#15803d" class="ln"/>'}
function khouse(x,rod){var B=615;return '<g><path d="M'+(x-140)+' '+B+'V'+(B-150)+'L'+x+' '+(B-260)+'L'+(x+140)+' '+(B-150)+'V'+B+'Z" fill="#f59e0b" class="ln"/><rect x="'+(x-40)+'" y="'+(B-100)+'" width="80" height="100" fill="#7c2d12" class="ln"/>'+(rod?'<path d="M'+x+' '+(B-260)+'V'+(B-370)+'" class="ln"/><path d="M'+(x-14)+' '+(B-350)+'L'+x+' '+(B-390)+'L'+(x+14)+' '+(B-350)+'Z" fill="#e5e7eb" class="ln"/><path d="M'+(x+8)+' '+(B-320)+'H'+(x+220)+'V'+(B+20)+'" fill="none" stroke="'+KY+'" stroke-width="12"/><path d="M'+(x+180)+' '+(B+30)+'h80M'+(x+195)+' '+(B+48)+'h50" stroke="'+KI+'" stroke-width="10"/>':'')+'</g>'}
F.kite=function(host,fd){var R=PL.ru;
 var S=[
  {svg:comic(kcloud(800,360,1.6)+'<g style="animation:kijit .3s infinite">'+[[560,340],[700,300],[860,360],[1000,320],[760,420],[920,430]].map(function(p,i){return i%2?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="18" fill="#bfdbfe" class="ln"/>':'<path d="M'+(p[0]-20)+' '+p[1]+'L'+p[0]+' '+(p[1]-24)+'L'+(p[0]+20)+' '+p[1]+'L'+p[0]+' '+(p[1]+24)+'Z" fill="#e0f2fe" class="ln"/>'}).join("")+'</g>'+
    '<g class="ap d1"><text x="1190" y="240" class="kt" font-size="72" fill="'+KY+'" stroke="'+KI+'" stroke-width="3">'+(R?"ТРЕСК!":"SHIQ!")+'</text></g>'+kground(),R?"Внутри облака":"Bulut ichida")},
  {svg:comic(kcloud(800,250,1.6)+[0,1,2,3,4,5,6].map(function(i){return kq(560+i*80,330,-1)}).join("")+[0,1,2,3].map(function(i){return kq(680+i*80,170,1,18)}).join("")+kground()+'<g class="ap d1">'+[0,1,2,3,4,5,6,7,8].map(function(i){return kq(240+i*140,640,1)}).join("")+'</g><g class="ap d2"><path d="M800 410V590" stroke="#fff" stroke-width="6" stroke-dasharray="20 14"/><text x="830" y="520" class="kt" font-size="58" fill="#fff">E</text></g>',R?"Облако и земля":"Bulut va yer")},
  {svg:comic(kcloud(820,330,1.15)+kground()+kbolt("760,410 720,480 790,490 740,560 810,575 780,615","animation:kiflash 3s infinite")+
    '<g class="ap d1"><circle cx="1330" cy="440" r="125" fill="#fff" class="ln"/><text x="1330" y="425" text-anchor="middle" class="kt" font-size="50" fill="'+KI+'">1, 2, 3…</text><text x="1330" y="495" text-anchor="middle" class="kt" font-size="54" fill="'+KR+'">≈ 1 km</text></g><g class="ap d2"><text x="1040" y="200" class="kt" font-size="96" fill="'+KY+'" stroke="'+KI+'" stroke-width="3" style="animation:kijit .2s infinite">'+(R?"БА-БАХ!":"GUMBUR!")+'</text></g>',R?"Вспышка и гром":"Chaqnash va gumburlash")},
  {svg:comic(kcloud(560,260,1.1)+kground()+'<g style="animation:kifloat 2.6s ease-in-out infinite"><path d="M560 330L640 250L720 330L640 430Z" fill="#fef3c7" class="ln"/><path d="M640 250V430M560 330H720" stroke="'+KI+'" stroke-width="5"/></g><path d="M640 430Q820 520 985 470" fill="none" stroke="#fff" stroke-width="5"/>'+
    '<g><circle cx="1060" cy="400" r="44" fill="#f2c79a" class="ln"/><path d="M1016 380Q1060 310 1104 380" fill="#e5e7eb" class="ln"/><path d="M990 610V500Q1060 440 1130 500V610Z" fill="#1d4ed8" class="ln"/><circle cx="1046" cy="400" r="5" fill="'+KI+'"/><circle cx="1074" cy="400" r="5" fill="'+KI+'"/></g>'+
    '<g><circle cx="985" cy="470" r="16" fill="none" stroke="#fbbf24" stroke-width="7"/><path d="M985 486V515" stroke="#fbbf24" stroke-width="8"/></g><g class="ap d2"><path d="M955 505l-24 14 18 4-20 16" stroke="'+KY+'" stroke-width="7" fill="none"/><text x="1160" y="300" class="kt" font-size="64" fill="'+KY+'" stroke="'+KI+'" stroke-width="3">'+(R?"ИСКРА!":"UCHQUN!")+'</text></g>',R?"Франклин, 1752":"Franklin, 1752")},
  {svg:comic(kcloud(800,60,1.1)+kground()+khouse(800,true)+kbolt("790,150 770,190 810,200 800,225","animation:kiflash 2.4s infinite")+'<g class="ap d1"><path d="M1020 380V600" stroke="'+KY+'" stroke-width="14" style="animation:kidown .8s 1s infinite"/><text x="1070" y="470" class="kt" font-size="60" fill="#fff" stroke="'+KI+'" stroke-width="3">'+(R?"В ЗЕМЛЮ!":"YERGA!")+'</text></g><g class="ap d2"><circle cx="420" cy="420" r="80" fill="#4ade80" class="ln"/><path d="M380 420l30 30 50-60" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/></g>',null)}
 ];
 S[2].sfx=function(){U.tone(70,1.4,"sawtooth",0,.22)};S[3].sfx=function(){U.tone(1400,.08,"square",.8,.04)};
 return F._player(host,S,fd,"kite")};

})();
