/* Fizika 10 · 58-mavzu: Tokning magnit maydon energiyasi. Moddalarning magnit xossalari (darslik, 180–183-betlar) · ikki tilli */
(function(){
var DOM='<svg viewBox="0 0 360 200">'+[0,1,2].map(function(r){return [0,1,2,3].map(function(c){var a=[30,150,250,80,200,320,10,120,290,60,170,230][r*4+c];return '<g transform="translate('+(60+c*80)+' '+(40+r*60)+') rotate('+a+')"><path d="M-20 0H14" stroke="#ef4444" stroke-width="5"/><path d="M22 0l-10-6v12z" fill="#ef4444"/></g>'}).join("")}).join("")+'<text x="20" y="196" font-family="Exo 2" font-weight="700" font-size="12" fill="currentColor">'+(PL.ru?'домены ферромагнетика':'ferromagnetik domenlari')+'</text></svg>';
PH.add({bi:1,n:58,page:180,title:L("Tokning magnit maydon energiyasi. Moddalarning magnit xossalari","Энергия магнитного поля тока. Магнитные свойства веществ"),video:L("https://youtu.be/mD90_ZyvnBU","https://youtu.be/EqBAxjdWJC4"),
hook:{q:L("Nega magnit temirni tortadi, lekin mis, alyuminiy yoki yog‘ochni deyarli sezmaydi?","Почему магнит притягивает железо, но почти не замечает медь, алюминий или дерево?"),
 a:L("Temir — <b>ferromagnetik</b>: uning ichida tayyor magnitlangan sohalar (<b>domenlar</b>) bor. Tashqi maydonda ular bir tomonga burilib, maydonni yuzlab–minglab marta kuchaytiradi (μ ≫ 1). Mis (diamagnetik) va alyuminiy (paramagnetik) uchun μ ≈ 1 — ularning ta’siri juda zaif.","Железо — <b>ферромагнетик</b>: внутри него есть уже намагниченные области (<b>домены</b>). Во внешнем поле они поворачиваются в одну сторону и усиливают поле в сотни–тысячи раз (μ ≫ 1). У меди (диамагнетик) и алюминия (парамагнетик) μ ≈ 1 — их действие очень слабое.")},
goals:[L("G‘altak magnit maydon energiyasi: W = LI²/2","Энергия магнитного поля катушки: W = LI²/2"),L("Magnit singdiruvchanlik: B = μB₀","Магнитная проницаемость: B = μB₀"),L("Dia-, para- va ferromagnetiklar","Диа-, пара- и ферромагнетики")],
theory:[
 {k:"formula",tag:L("1. Magnit maydon energiyasi","1. Энергия магнитного поля"),h:L("G‘altakda to‘plangan energiya","Энергия, запасённая в катушке"),f:"W<sub>m</sub> = L·I²/2 ;  w = B²/(2μμ₀)",vars:[["L",L("induktivlik","индуктивность"),"H"],["I",L("tok kuchi","сила тока"),"A"],["w",L("energiya zichligi","плотность энергии"),"J/m³"]],
  p:L("Tok o‘rnatilayotganda manba o‘zinduksiya EYKga qarshi ish bajaradi — bu ish magnit maydon energiyasi sifatida to‘planadi. Tok uzilganda energiya qaytib ajraladi (uchqun, lampaning chaqnashi).","При установлении тока источник совершает работу против ЭДС самоиндукции — она запасается как энергия магнитного поля. При размыкании энергия выделяется обратно (искра, вспышка лампы).")},
 {k:"def",tag:L("2. Magnit singdiruvchanlik","2. Магнитная проницаемость"),h:L("Modda maydonni qanday o‘zgartiradi?","Как вещество меняет поле?"),term:L("Magnit singdiruvchanlik μ","Магнитная проницаемость μ"),d:L("moddadagi magnit induksiyasi vakuumdagidan necha marta katta ekanligini ko‘rsatuvchi kattalik: μ = B/B₀.","величина, показывающая, во сколько раз магнитная индукция в веществе больше, чем в вакууме: μ = B/B₀.")},
 {k:"cases",tag:L("3. Moddalar turlari","3. Виды веществ"),h:L("Magnit xossalari bo‘yicha","По магнитным свойствам"),svg:DOM,items:[[L("Diamagnetiklar (μ < 1)","Диамагнетики (μ < 1)"),L("mis, kumush, suv, vismut — maydondan itariladi","медь, серебро, вода, висмут — выталкиваются из поля")],[L("Paramagnetiklar (μ > 1)","Парамагнетики (μ > 1)"),L("alyuminiy, platina, kislorod — zaif tortiladi","алюминий, платина, кислород — слабо втягиваются")],[L("Ferromagnetiklar (μ ≫ 1)","Ферромагнетики (μ ≫ 1)"),L("temir, nikel, kobalt — kuchli tortiladi, μ ~ 10²–10⁴","железо, никель, кобальт — сильно втягиваются, μ ~ 10²–10⁴")]]},
 {k:"fact",tag:L("Kyuri nuqtasi","Точка Кюри"),h:L("Qizdirilgan magnit","Нагретый магнит"),p:L("Ferromagnetik ma’lum temperaturadan (temir uchun 770 °C) yuqori qizdirilsa, domenlar tartibi buziladi va u paramagnetikka aylanadi — magnit xossasini yo‘qotadi.","Если ферромагнетик нагреть выше определённой температуры (для железа 770 °C), порядок доменов разрушается, и он становится парамагнетиком — теряет магнитные свойства.")},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("L = 0,6 H, I = 5 A. W = ?","L = 0,6 Гн, I = 5 А. W = ?"),L("W = LI²/2 = 0,6·25/2 = 7,5 J.","W = LI²/2 = 0,6·25/2 = 7,5 Дж.")],
  [L("B₀ = 2·10⁻⁴ T, po‘lat o‘zakda B = 1,2 T. μ = ?","B₀ = 2·10⁻⁴ Тл, со стальным сердечником B = 1,2 Тл. μ = ?"),L("μ = B/B₀ = 1,2/(2·10⁻⁴) = 6000.","μ = B/B₀ = 1,2/(2·10⁻⁴) = 6000.")]]}
],
sims:[{type:"selfind",title:L("Moddalarning magnit xossalari","Магнитные свойства веществ"),task:L("G‘altak ichiga turli moddalarni qo‘ying. Induksiya chiziqlari zichligi va B qanday o‘zgaradi? Qaysi moddalar maydonni deyarli o‘zgartirmaydi?","Вставляйте в катушку разные вещества. Как меняются густота линий и B? Какие вещества почти не меняют поле?"),mode:1},{type:"selfind",title:L("Maydon energiyasi","Энергия поля"),task:L("Kalitni ulang va W = LI²/2 qiymatini kuzating. L ni 2 marta oshiring — energiya necha marta ortdi?","Замкните ключ и следите за W = LI²/2. Удвойте L — во сколько раз выросла энергия?"),mode:0,L:2}],
problems:[
 {tag:L("43-mashq · 1","Упр. 43 · 1"),text:L("G‘altakdan {I} A tok o‘tganda magnit maydon energiyasi {W} J bo‘lsa, induktivlik necha genri?","Если при токе {I} А энергия магнитного поля катушки {W} Дж, какова индуктивность?"),
  v:{I:2,W:2},rnd:{I:[1,10,1],W:[.5,20,.5]},calc:function(v){v.L=+(2*v.W/(v.I*v.I)).toFixed(3)},
  given:[["I","{I} A",""],["W","{W} J",""]],find:"L",steps:["W = LI²/2 ⇒ L = 2W/I² = {L} H"],answer:"L = {L} H"},
 {tag:L("43-mashq · 2","Упр. 43 · 2"),text:L("L = {L} H drossel maydon energiyasi {W} J bo‘lishi uchun tok qancha bo‘lishi kerak?","Какой ток нужен, чтобы энергия поля дросселя L = {L} Гн была {W} Дж?"),
  v:{L:.5,W:1},rnd:{L:[.1,5,.1],W:[.1,10,.1]},calc:function(v){v.I=+Math.sqrt(2*v.W/v.L).toFixed(3)},
  given:[["L","{L} H",""],["W","{W} J",""]],find:"I",steps:["I = √(2W/L) ≈ {I} A"],answer:"I ≈ {I} A"},
 {tag:L("Singdiruvchanlik","Проницаемость"),text:L("O‘zaksiz g‘altak ichida B₀ = {B0}·10⁻⁴ T. Ichiga μ = {m} bo‘lgan o‘zak kiritildi, kesim {S} cm². B va Φ ni toping.","Внутри катушки без сердечника B₀ = {B0}·10⁻⁴ Тл. Вставили сердечник с μ = {m}, сечение {S} см². Найдите B и Φ."),
  v:{B0:2,m:800,S:10},rnd:{B0:[1,5,1],m:[100,6000,100],S:[2,50,2]},calc:function(v){v.B=+(v.m*v.B0*1e-4).toFixed(3);v.F=+(v.B*v.S*1e-4*1e5).toFixed(2)},
  given:[["B₀","{B0}·10⁻⁴ T",""],["μ","{m}",""],["S","{S} cm²",""]],find:"B, Φ",steps:["B = μB₀ = {B} T","Φ = BS ≈ {F}·10⁻⁵ Wb"],answer:"B = {B} T; Φ ≈ {F}·10⁻⁵ Wb"}
],
games:[
 {type:"bins",title:L("Qaysi turga?","К какому типу?"),bins:[[L("Diamagnetik","Диамагнетик"),"#60a5fa"],[L("Paramagnetik","Парамагнетик"),"#a78bfa"],[L("Ferromagnetik","Ферромагнетик"),"#fb7185"]],items:[[L("Temir","Железо"),2,""],[L("Mis","Медь"),0,""],[L("Alyuminiy","Алюминий"),1,""],[L("Nikel","Никель"),2,""],[L("Suv","Вода"),0,""],[L("Platina","Платина"),1,""],[L("Kobalt","Кобальт"),2,""],[L("Kumush","Серебро"),0,""]]},
 {type:"updown",title:L("Nima o‘zgaradi?","Что изменится?"),sub:"W = LI²/2 ; B = μB₀",qs:[[L("Tok 2 marta oshdi. W…","Ток удвоили. W…"),"up",L("4 marta","В 4 раза")],[L("G‘altakka temir o‘zak qo‘yildi. B…","В катушку вставили железо. B…"),"up",""],[L("Mis o‘zak qo‘yildi. B…","Вставили медный сердечник. B…"),"same",L("Deyarli o‘zgarmaydi","Почти не меняется")],[L("Temir Kyuri nuqtasidan yuqori qizdirildi. μ…","Железо нагрели выше точки Кюри. μ…"),"down",""]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Diamagnetiklar maydondan itariladi.","Диамагнетики выталкиваются из поля."),true,""],[L("Ferromagnetiklarda μ ≈ 1.","У ферромагнетиков μ ≈ 1."),false,"μ ≫ 1"],[L("Magnit maydon energiyasi W = LI²/2.","Энергия магнитного поля W = LI²/2."),true,""],[L("Domenlar — ferromagnetikdagi o‘z-o‘zidan magnitlangan sohalar.","Домены — самопроизвольно намагниченные области ферромагнетика."),true,""]]}
],
test:[
 [L("G‘altak maydon energiyasi:","Энергия поля катушки:"),["W = LI²/2","W = CU²/2","W = LI","W = Φ/I"],""],
 [L("L = 0,6 H, I = 5 A. W =","L = 0,6 Гн, I = 5 А. W ="),[L("7,5 J","7,5 Дж"),L("15 J","15 Дж"),L("3 J","3 Дж"),L("1,5 J","1,5 Дж")],""],
 [L("Ferromagnetik:","Ферромагнетик:"),[L("temir","железо"),L("mis","медь"),L("alyuminiy","алюминий"),L("suv","вода")],""],
 [L("μ = B/B₀; B₀ = 2·10⁻⁴ T, B = 1,2 T. μ =","μ = B/B₀; B₀ = 2·10⁻⁴ Тл, B = 1,2 Тл. μ ="),["6000","600","2,4","0,6"],""],
 [L("Diamagnetiklar uchun:","Для диамагнетиков:"),["μ < 1","μ ≫ 1","μ = 0","μ > 1000"],""]
]
});
})();
