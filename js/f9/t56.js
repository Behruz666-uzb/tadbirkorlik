/* Fizika 9 · 56-mavzu: Masalalar yechish (darslik, 156-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:56,page:156,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/sjhoskxJzN8","https://youtu.be/4WLKAGXQgtI"),
hook:{q:L("Odam 4,5 m dan suratga olindi, tasvir balandligi 40 mm, obyektiv F = 10 cm. Odamning bo‘yi qancha?","Человека сфотографировали с 4,5 м, высота изображения 40 мм, F объектива 10 см. Каков рост человека?"),
 a:L("f = Fd/(d − F) va H = h·d/f = h(d − F)/F = 0,04·4,4/0,1 = <b>1,76 m</b>.","f = Fd/(d − F) и H = h·d/f = h(d − F)/F = 0,04·4,4/0,1 = <b>1,76 м</b>.")},
goals:[L("Optik asboblarga oid masalalar yechish","Решать задачи на оптические приборы"),L("Ko‘zoynak optik kuchini hisoblash","Вычислять оптическую силу очков"),L("Mikroskop va fotoapparat formulalarini qo‘llash","Применять формулы микроскопа и фотоаппарата")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Lupa","Лупа"),"K = D₀/F",""],[L("Mikroskop","Микроскоп"),"K = lD₀/(F₁F₂)",""],[L("Fotoapparat","Фотоаппарат"),"H = h(d − F)/F",""],[L("Ko‘zoynak","Очки"),"D = 1/D₀ − 1/d",""],[L("Linza (radiuslar)","Линза (радиусы)"),"D = (n − 1)(1/R₁ + 1/R₂)",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("1-masala. d = 4,5 m, h = 40 mm, F = 10 cm. H = ?","Задача 1. d = 4,5 м, h = 40 мм, F = 10 см. H = ?"),L("H = h(d − F)/F = 0,04·(4,5 − 0,1)/0,1 = <b>1,76 m</b>.","H = h(d − F)/F = 0,04·(4,5 − 0,1)/0,1 = <b>1,76 м</b>.")],[L("2-masala. F₁ = 0,5 cm, F₂ = 2,5 cm, l = 40 cm. K = ?","Задача 2. F₁ = 0,5 см, F₂ = 2,5 см, l = 40 см. K = ?"),L("K = lD₀/(F₁F₂) = 0,4·0,25/(0,005·0,025) = <b>800</b>.","K = lD₀/(F₁F₂) = 0,4·0,25/(0,005·0,025) = <b>800</b>.")],[L("3-masala. Yaqindan ko‘rar odam 12,5 cm dan o‘qiydi. D = ?","Задача 3. Близорукий читает с 12,5 см. D = ?"),L("D = 1/0,25 − 1/0,125 = 4 − 8 = <b>−4 dptr</b>.","D = 1/0,25 − 1/0,125 = 4 − 8 = <b>−4 дптр</b>.")]]}
],
sims:[{type:"eye",title:L("Ko‘zoynakni tekshiring","Проверьте очки"),task:L("Uzoqdan ko‘rarlik rejimida ko‘zoynak optik kuchini o‘qing va formula bilan solishtiring.","В режиме дальнозоркости прочитайте силу очков и сравните с формулой."),def:2,d:25}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Balandligi {H} m daraxt suratga olinganda tasviri {h} mm bo‘ldi. Obyektiv F = {F} cm. Surat qanday masofadan olingan?","Дерево высотой {H} м на снимке имеет высоту {h} мм. F объектива {F} см. С какого расстояния сделан снимок?"),
  v:{H:3,h:12,F:20},rnd:{H:[2,10,1],h:[8,20,1],F:[5,25,5]},calc:function(v){v.d=+(v.F/100*(v.H*1000/v.h+1)).toFixed(2)},given:[["H","{H} m",""],["h","{h} mm",""],["F","{F} cm",""]],find:"d",steps:["H/h = (d − F)/F ⇒ d = F(H/h + 1)","d = {F}·10⁻² m · ({H}·10³/{h} + 1) ≈ {d} m"],answer:"d ≈ {d} m"},
 {tag:L("2-masala","Задача 2"),text:L("Mikroskop obyektivi F₁ = {a} mm, okulyar F₂ = {b} mm, ular orasidagi masofa {l} cm. Kattalashtirish?","У микроскопа F₁ = {a} мм, F₂ = {b} мм, расстояние между ними {l} см. Увеличение?"),
  v:{a:20,b:30,l:20},rnd:{a:[5,25,5],b:[20,40,5],l:[15,30,5]},calc:function(v){v.K=Math.round(v.l*10*250/(v.a*v.b))},given:[["F₁","{a} mm",""],["F₂","{b} mm",""],["l","{l} cm",""]],find:"K",steps:["K = lD₀/(F₁F₂) = {l}0 mm · 250 mm / ({a} · {b}) mm²","K ≈ {K}"],answer:"K ≈ {K}"},
 {tag:L("3-masala","Задача 3"),text:L("Fokus masofasi {F} cm bo‘lgan botiq linzali ko‘zoynakning optik kuchi? Bunday ko‘zoynak nima uchun taqiladi?","Какова оптическая сила очков с вогнутыми линзами F = {F} см? Для чего такие очки?"),
  v:{F:50},rnd:{F:[20,100,10]},calc:function(v){v.D=+(-100/v.F).toFixed(2)},given:[["F","−{F} cm",""]],find:"D",steps:["D = 1/F = −100/{F}",L("D ≈ {D} dptr — yaqindan ko‘rarlikni tuzatish uchun","D ≈ {D} дптр — для коррекции близорукости")],answer:"D ≈ {D} dptr"},
 {tag:L("4-masala","Задача 4"),text:L("O‘quvchi ko‘zoynagini olib, kitobni {d} cm dan o‘qiydi. U taqqan ko‘zoynakning optik kuchi?","Без очков ученик читает книгу с {d} см. Какова оптическая сила его очков?"),
  v:{d:16},rnd:{d:[10,20,1]},calc:function(v){v.D=+(4-100/v.d).toFixed(2)},given:[["d","{d} cm",""],["D₀","25 cm",""]],find:"D",steps:["D = 1/D₀ − 1/d = 4 − 100/{d}","D ≈ {D} dptr"],answer:"D ≈ {D} dptr"},
 {tag:L("5-masala","Задача 5"),text:L("n = 1,5 shishadan egrilik radiuslari {R1} cm va {R2} cm bo‘lgan ikki yoqlama qavariq linza. Optik kuchi?","Двояковыпуклая линза из стекла n = 1,5 с радиусами {R1} см и {R2} см. Оптическая сила?"),
  v:{R1:25,R2:40},rnd:{R1:[10,50,5],R2:[10,50,5]},calc:function(v){v.D=+(0.5*(100/v.R1+100/v.R2)).toFixed(2)},given:[["n","1,5",""],["R₁","{R1} cm",""],["R₂","{R2} cm",""]],find:"D",steps:["D = (n − 1)(1/R₁ + 1/R₂) = 0,5 · (100/{R1} + 100/{R2})","D ≈ {D} dptr"],answer:"D ≈ {D} dptr"}
],
games:[
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Ko‘zoynak","Очки"),f:"D = 1/D₀ − {?}",opts:["1/d","d","1/F","D₀"]},{q:L("Fotoapparat","Фотоаппарат"),f:"H = h·{?}",opts:["(d − F)/F","F/(d − F)","d/F","F/d"]},{q:L("Mikroskop","Микроскоп"),f:"K = {?}·D₀/(F₁F₂)",opts:["l","F","d","h"]}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("D = −2 dptr ko‘zoynak yaqindan ko‘rarlik uchun.","Очки D = −2 дптр — для близорукости."),true,""],[L("Mikroskop kattalashtirishi l ga bog‘liq emas.","Увеличение микроскопа не зависит от l."),false,""]]}
],
test:[
 [L("D = −2 dptr ko‘zoynakli o‘quvchining d =","У ученика в очках D = −2 дптр d ="),["≈ 16,7 cm","50 cm","25 cm","12,5 cm"],""],
 [L("F₁ = 0,5 cm, F₂ = 2,5 cm, l = 40 cm. K =","F₁ = 0,5 см, F₂ = 2,5 см, l = 40 см. K ="),["800","80","400","1000"],""],
 [L("Botiq linza F = 50 cm. D =","Вогнутая линза F = 50 см. D ="),["−2 dptr","2 dptr","−0,5 dptr","50 dptr"],""]
]});
})();
