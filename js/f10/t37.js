/* Fizika 10 · 37-mavzu: Masalalar yechish (darslik, 115–116-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:37,page:115,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/1D9vh8pcY4c","https://youtu.be/f3Lk9-SM6Fs"),
hook:{q:L("Termometrsiz lampa tolasining temperaturasini bilish mumkinmi? Faqat ampermetr va voltmetr bor.","Можно ли узнать температуру нити лампы без термометра? Есть только амперметр и вольтметр."),
 a:L("Ha! Sovuq tolaning qarshiligini past kuchlanishda o‘lchaymiz (R₀), yonayotganinikini — ish kuchlanishida (R = U/I). Keyin <span class=\"fx\">t = (R/R₀ − 1)/α</span>. Masalan, 220 V, 100 W lampa tolasi ≈ 2500 °C gacha qiziydi!","Да! Измеряем сопротивление холодной нити при малом напряжении (R₀), а горящей — при рабочем (R = U/I). Затем <span class=\"fx\">t = (R/R₀ − 1)/α</span>. Например, нить лампы 220 В, 100 Вт раскаляется до ≈ 2500 °C!")},
goals:[L("R = R₀(1 + αt) formulasiga masalalar","Задачи на формулу R = R₀(1 + αt)"),L("Om qonuni bilan birgalikda: R = U/I","Совместно с законом Ома: R = U/I"),L("α ni tajriba natijalaridan topish","Нахождение α по данным опыта")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Qarshilik","Сопротивление"),"R = R₀(1 + αt)"],[L("0 °C ga keltirish","Приведение к 0 °C"),"R₀ = R₁/(1 + αt₁)"],[L("Temperatura","Температура"),"t = (R/R₀ − 1)/α"],[L("Ikki o‘lchashdan α","α по двум измерениям"),"α = (R₂ − R₁)/(R₁t₂ − R₂t₁)"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("Volfram: 20 °C da R₁ = 40 Ω; 120 V da I = 0,3 A; α = 4,6·10⁻³ °C⁻¹. R₀, R₂, t₂?","Вольфрам: при 20 °C R₁ = 40 Ом; при 120 В I = 0,3 А; α = 4,6·10⁻³ °C⁻¹. R₀, R₂, t₂?"),L("R₀ = 40/1,092 ≈ 36,63 Ω; R₂ = 120/0,3 = 400 Ω; t₂ = (400 − 36,63)/(36,63·4,6·10⁻³) ≈ 2157 °C.","R₀ = 40/1,092 ≈ 36,63 Ом; R₂ = 120/0,3 = 400 Ом; t₂ = (400 − 36,63)/(36,63·4,6·10⁻³) ≈ 2157 °C.")],
  [L("20 °C da 35,8 Ω; 120 V da 0,33 A. t₂ = ?","При 20 °C 35,8 Ом; при 120 В 0,33 А. t₂ = ?"),L("t₂ = [U(1 + αt₁) − IR₁]/(αIR₁) ≈ 1935 °C.","t₂ = [U(1 + αt₁) − IR₁]/(αIR₁) ≈ 1935 °C.")]]}
],
sims:[{type:"rtemp",title:L("Lampa tolasi","Нить лампы"),task:L("Volframni tanlang, R₀ = 30 Ω qiling. Temperaturani 2000 °C gacha oshiring — R necha marta ortdi? Lampa yorqinligi qanday o‘zgaryapti? Tokni 20 °C dagi tok bilan solishtiring.","Выберите вольфрам, R₀ = 30 Ом. Поднимите температуру до 2000 °C — во сколько раз выросло R? Как меняется яркость лампы? Сравните ток с током при 20 °C."),metal:1,t:20,R0:30}],
problems:[
 {tag:L("30-mashq · 1","Упр. 30 · 1"),text:L("Volfram tolasining 0 °C dagi qarshiligi {R0} Ω, lampa yonganda {R} Ω. Cho‘g‘lanish temperaturasini toping (α = 0,005 °C⁻¹).","Сопротивление вольфрамовой нити при 0 °C — {R0} Ом, в горящей лампе — {R} Ом. Найдите температуру накала (α = 0,005 °C⁻¹)."),
  v:{R0:300,R:2400},rnd:{R0:[50,400,10],R:[1000,4000,100]},ok:function(v){return v.R>v.R0*4},calc:function(v){v.t=Math.round((v.R/v.R0-1)/.005)},
  given:[["R₀","{R0} Ω",""],["R","{R} Ω",""]],find:"t",steps:["t = (R/R₀ − 1)/α = ({R}/{R0} − 1)/0,005 ≈ {t} °C"],answer:"t ≈ {t} °C"},
 {tag:L("30-mashq · 6","Упр. 30 · 6"),text:L("Lampada «{U} V, {P} W» yozuvi bor. Sovuq (0 °C) tolaga {u} V berilganda tok {i} mA bo‘ldi. Cho‘g‘lanish temperaturasini toping (α = 4,8·10⁻³ °C⁻¹).","На лампе написано «{U} В, {P} Вт». При подаче {u} В на холодную (0 °C) нить ток {i} мА. Найдите температуру накала (α = 4,8·10⁻³ °C⁻¹)."),
  v:{U:220,P:100,u:2,i:54},rnd:{U:[127,240,1],P:[25,150,5],u:[1,4,.5],i:[30,120,1]},ok:function(v){return v.U*v.U/v.P>v.u/v.i*1000*3},calc:function(v){v.R=+(v.U*v.U/v.P).toFixed(1);v.R0=+(v.u/(v.i/1000)).toFixed(2);v.t=Math.round((v.R/v.R0-1)/.0048)},
  given:[["U","{U} V",""],["P","{P} W",""],["u","{u} V",""],["i","{i} mA",""]],find:"t",steps:["R = U²/P = {R} Ω","R₀ = u/i = {R0} Ω","t = (R/R₀ − 1)/α ≈ {t} °C"],answer:"t ≈ {t} °C"},
 {tag:L("30-mashq · 7","Упр. 30 · 7"),text:L("Platina sim qarshiligi {t1} °C da {R1} Ω, {t2} °C da {R2} Ω. Platina uchun α ni toping.","Сопротивление платиновой проволоки при {t1} °C — {R1} Ом, при {t2} °C — {R2} Ом. Найдите α платины."),
  v:{t1:20,R1:20,t2:500,R2:59},rnd:{t1:[0,40,10],R1:[10,50,5],t2:[200,800,50],R2:[30,150,1]},ok:function(v){return v.R2>v.R1*1.3&&v.R2<v.R1*5},calc:function(v){v.a=+((v.R2-v.R1)/(v.R1*v.t2-v.R2*v.t1)*1000).toFixed(2)},
  given:[["R₁","{R1} Ω",""],["t₁","{t1} °C",""],["R₂","{R2} Ω",""],["t₂","{t2} °C",""]],find:"α",steps:["R₁ = R₀(1 + αt₁), R₂ = R₀(1 + αt₂)","α = (R₂ − R₁)/(R₁t₂ − R₂t₁) ≈ {a}·10⁻³ °C⁻¹"],answer:"α ≈ {a}·10⁻³ °C⁻¹"},
 {tag:L("30-mashq · 5","Упр. 30 · 5"),text:L("Mis g‘altak qarshiligi {t1} °C da {R1} Ω, tokka ulangandan keyin {R2} Ω. Chulg‘am qancha temperaturagacha qiziydi (α = 4,15·10⁻³ °C⁻¹)?","Сопротивление медной катушки при {t1} °C — {R1} Ом, после включения — {R2} Ом. До какой температуры нагрелась обмотка (α = 4,15·10⁻³ °C⁻¹)?"),
  v:{t1:14,R1:10,R2:12.2},rnd:{t1:[0,30,1],R1:[5,20,1],R2:[21,30,.1]},calc:function(v){v.R0=+(v.R1/(1+.00415*v.t1)).toFixed(3);v.t=+((v.R2/v.R0-1)/.00415).toFixed(1)},
  given:[["t₁","{t1} °C",""],["R₁","{R1} Ω",""],["R₂","{R2} Ω",""]],find:"t₂",steps:["R₀ = R₁/(1 + αt₁) ≈ {R0} Ω","t₂ = (R₂/R₀ − 1)/α ≈ {t} °C"],answer:"t₂ ≈ {t} °C"},
 {tag:L("30-mashq · 3","Упр. 30 · 3"),text:L("Temir reostat (0 °C da {R} Ω), milliampermetr ({r} Ω) va manba ketma-ket ulangan; I₀ = {I0} mA. Reostat {t} °C gacha qizdirilsa, milliampermetr nimani ko‘rsatadi (α = 6·10⁻³ °C⁻¹, manba ichki qarshiligi hisobga olinmaydi)?","Железный реостат ({R} Ом при 0 °C), миллиамперметр ({r} Ом) и источник соединены последовательно; I₀ = {I0} мА. Что покажет миллиамперметр, если нагреть реостат до {t} °C (α = 6·10⁻³ °C⁻¹, внутренним сопротивлением источника пренебречь)?"),
  v:{R:200,r:20,I0:30,t:50},rnd:{R:[100,300,10],r:[10,50,5],I0:[10,50,5],t:[20,100,10]},calc:function(v){v.U=+(v.I0/1000*(v.R+v.r)).toFixed(2);v.Rt=+(v.R*(1+.006*v.t)).toFixed(1);v.I=+(v.U/(v.Rt+v.r)*1000).toFixed(2)},
  given:[["R₀","{R} Ω",""],["r","{r} Ω",""],["I₀","{I0} mA",""],["t","{t} °C",""]],find:"I",steps:["U = I₀(R₀ + r) = {U} V","R = R₀(1 + αt) = {Rt} Ω","I = U/(R + r) ≈ {I} mA"],answer:"I ≈ {I} mA"}
],
games:[
 {type:"match",title:L("Juftini top","Найди пару"),sub:L("Masala ↔ javob","Задача ↔ ответ"),pairs:[[L("R₀ = 300 Ω → 2400 Ω (α = 0,005)","R₀ = 300 Ом → 2400 Ом (α = 0,005)"),"1400 °C"],[L("Al qarshiligi 3 marta (α = 0,004)","Сопротивление Al в 3 раза (α = 0,004)"),"500 °C"],[L("Platina: 20 Ω (20 °C), 59 Ω (500 °C)","Платина: 20 Ом (20 °C), 59 Ом (500 °C)"),"α ≈ 4,4·10⁻³ °C⁻¹"],[L("220 V, 100 W lampa","Лампа 220 В, 100 Вт"),L("R = 484 Ω","R = 484 Ом")],[L("Al qarshiligi 2 marta","Сопротивление Al в 2 раза"),"250 °C"]]},
 {type:"formula",title:L("Formulani yig‘","Собери формулу"),qs:[{q:L("Temperatura","Температура"),f:"t = (R/R₀ − 1)/{?}",opts:["α","R₀","αR","1 + α"],why:""},{q:L("0 °C ga keltirish","Приведение к 0 °C"),f:"R₀ = R₁/{?}",opts:["(1 + αt₁)","(1 − αt₁)","αt₁","(R₁ + α)"],why:""},{q:L("Lampa qarshiligi","Сопротивление лампы"),f:"R = {?}/P",opts:["U²","U","I²","P²"],why:""}]},
 {type:"order",title:L("Yechish tartibi","Порядок решения"),rounds:[{q:L("Yonayotgan lampa tolasi temperaturasini topish","Найти температуру горящей нити"),items:[L("R₁ va t₁ dan R₀ ni topish","Найти R₀ по R₁ и t₁"),L("R = U/I ni hisoblash","Вычислить R = U/I"),L("R/R₀ nisbatni topish","Найти отношение R/R₀"),L("t = (R/R₀ − 1)/α","t = (R/R₀ − 1)/α")],why:""}]}
],
test:[
 [L("R₀ = 300 Ω, R = 2400 Ω, α = 0,005. t =","R₀ = 300 Ом, R = 2400 Ом, α = 0,005. t ="),[L("1400 °C","1400 °C"),L("1600 °C","1600 °C"),L("700 °C","700 °C"),L("2400 °C","2400 °C")],""],
 [L("Al (α = 0,004) qarshiligini 3 marta oshirish uchun:","Чтобы увеличить сопротивление Al (α = 0,004) в 3 раза:"),[L("500 °C","500 °C"),L("750 °C","750 °C"),L("250 °C","250 °C"),L("1000 °C","1000 °C")],""],
 [L("220 V, 100 W lampaning ish holatidagi qarshiligi:","Рабочее сопротивление лампы 220 В, 100 Вт:"),[L("484 Ω","484 Ом"),L("2,2 Ω","2,2 Ом"),L("22 kΩ","22 кОм"),L("0,45 Ω","0,45 Ом")],""],
 [L("Ikki o‘lchashdan α:","α по двум измерениям:"),["α = (R₂ − R₁)/(R₁t₂ − R₂t₁)","α = R₂/R₁","α = (R₂ + R₁)/(t₂ + t₁)","α = R₁t₁/R₂t₂"],""],
 [L("Qizigan reostatli zanjirda tok:","Ток в цепи с нагретым реостатом:"),[L("kamayadi","уменьшается"),L("ortadi","увеличивается"),L("o‘zgarmaydi","не меняется"),L("nolga tushadi","падает до нуля")],""]
]
});
})();
