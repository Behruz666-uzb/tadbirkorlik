/* Fizika 9 · 52-mavzu: Masalalar yechish (darslik, 148-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:52,page:148,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/nWjAYblvWGw","https://youtu.be/fdbgP4O-M5U"),
hook:{q:L("Linzadan 50 cm uzoqdagi jismning mavhum tasviri 2 marta kichraygan. Bu qanday linza va optik kuchi qancha?","Мнимое изображение предмета на расстоянии 50 см от линзы уменьшено в 2 раза. Какая это линза и какова её сила?"),
 a:L("Mavhum kichraygan tasvirni faqat <b>sochuvchi</b> linza beradi: f = −dK = −25 cm, D = 1/d + 1/f = 2 − 4 = <b>−2 dptr</b>.","Мнимое уменьшенное изображение даёт только <b>рассеивающая</b> линза: f = −dK = −25 см, D = 1/d + 1/f = 2 − 4 = <b>−2 дптр</b>.")},
goals:[L("Linza formulasiga oid masalalar yechish","Решать задачи на формулу линзы"),L("Ishoralar qoidasini to‘g‘ri qo‘llash","Правильно применять правило знаков"),L("Optik kuch va kattalashtirishni hisoblash","Вычислять оптическую силу и увеличение")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Linza formulasi","Формула линзы"),"1/F = 1/d + 1/f",""],[L("Optik kuch","Оптическая сила"),"D = 1/F = 1/d + 1/f",""],[L("Tasvirgacha masofa","Расстояние до изображения"),"f = dF/(d − F)",""],[L("Kattalashtirish","Увеличение"),"K = f/d = F/(d − F)",""],[L("Egrilik radiuslari","Радиусы кривизны"),"D = (n − 1)(1/R₁ + 1/R₂)",""]]},
 {k:"list",tag:L("Ishoralar","Знаки"),h:L("Ishoralar qoidasi","Правило знаков"),items:[L("Yig‘uvchi linza: F > 0, D > 0; sochuvchi: F < 0, D < 0.","Собирающая линза: F > 0, D > 0; рассеивающая: F < 0, D < 0."),L("Haqiqiy tasvir: f > 0; mavhum tasvir: f < 0.","Действительное изображение: f > 0; мнимое: f < 0."),L("Masofalarni metrga aylantirib, D ni dioptriyada oling.","Переводите расстояния в метры, чтобы получить D в диоптриях.")]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("1-masala. F = 7,5 cm, d = 10 cm. f, K = ?","Задача 1. F = 7,5 см, d = 10 см. f, K = ?"),L("f = dF/(d − F) = 10·7,5/2,5 = <b>30 cm</b>; K = f/d = <b>3</b>.","f = dF/(d − F) = 10·7,5/2,5 = <b>30 см</b>; K = f/d = <b>3</b>.")],[L("2-masala. d = 3F. Tasvir necha marta kichik?","Задача 2. d = 3F. Во сколько раз изображение меньше?"),L("K = F/(d − F) = F/(2F) = <b>1/2</b> — 2 marta kichik.","K = F/(d − F) = F/(2F) = <b>1/2</b> — в 2 раза меньше.")],[L("3-masala. d = 0,5 m, mavhum tasvir, K = 0,5. D = ?","Задача 3. d = 0,5 м, мнимое изображение, K = 0,5. D = ?"),L("f = −dK = −0,25 m; D = 1/0,5 − 1/0,25 = <b>−2 dptr</b>.","f = −dK = −0,25 м; D = 1/0,5 − 1/0,25 = <b>−2 дптр</b>.")]]}
],
sims:[{type:"lens",title:L("Javobni tekshiring","Проверьте ответ"),task:L("F = 10 cm, d = 15 cm qo‘ying. Simulyatordagi f va K ni hisobingiz bilan solishtiring.","Поставьте F = 10 см, d = 15 см. Сравните f и K на симуляторе со своим расчётом."),kind:0,F:10,d:15}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("F = {F} cm bo‘lgan linzadan {d} cm beriga qo‘yilgan buyum tasviri qayerda? Kattalashtirish?","Где изображение предмета, поставленного на {d} см от линзы с F = {F} см? Увеличение?"),
  v:{F:10,d:15},rnd:{F:[5,25,1],d:[8,60,1]},ok:function(v){return v.d>v.F*1.15},calc:function(v){v.f=+(v.d*v.F/(v.d-v.F)).toFixed(1);v.K=+(v.F/(v.d-v.F)).toFixed(2)},given:[["F","{F} cm",""],["d","{d} cm",""]],find:"f, K",steps:["f = dF/(d − F) ≈ {f} cm","K = F/(d − F) ≈ {K}"],answer:"f ≈ {f} cm; K ≈ {K}"},
 {tag:L("2-masala","Задача 2"),text:L("Ekranda sham tasviri olindi: d = {d} cm, f = {f} cm. Linzaning fokus masofasi va optik kuchi?","На экране получено изображение свечи: d = {d} см, f = {f} см. Фокусное расстояние и оптическая сила?"),
  v:{d:15,f:60},rnd:{d:[12,40,1],f:[20,90,5]},calc:function(v){v.F=+(v.d*v.f/(v.d+v.f)).toFixed(1);v.D=+(100/v.F).toFixed(2)},given:[["d","{d} cm",""],["f","{f} cm",""]],find:"F, D",steps:["F = df/(d + f) = {d}·{f}/({d} + {f}) ≈ {F} cm","D = 1/F ≈ {D} dptr"],answer:"F ≈ {F} cm; D ≈ {D} dptr"},
 {tag:L("3-masala","Задача 3"),text:L("F = {F} cm yig‘uvchi linzada {K} marta kattalashgan haqiqiy tasvir olish uchun buyumni qayerga qo‘yish kerak?","Где поставить предмет перед собирающей линзой F = {F} см, чтобы получить действительное изображение, увеличенное в {K} раз?"),
  v:{F:50,K:4},rnd:{F:[10,60,5],K:[2,6,1]},calc:function(v){v.d=+(v.F*(v.K+1)/v.K).toFixed(1);v.f=+(v.K*v.d).toFixed(1)},given:[["F","{F} cm",""],["K","{K}",""]],find:"d",steps:["f = Kd ⇒ 1/F = 1/d + 1/(Kd) = (K + 1)/(Kd)","d = F(K + 1)/K ≈ {d} cm (f ≈ {f} cm)"],answer:"d ≈ {d} cm"},
 {tag:L("4-masala","Задача 4"),text:L("Buyum linzadan {d} cm masofada, mavhum tasvir linzadan {f} cm da hosil bo‘ldi (tasvir kattalashgan). Optik kuch?","Предмет на {d} см от линзы, мнимое увеличенное изображение на {f} см. Оптическая сила?"),
  v:{d:20,f:50},rnd:{d:[10,30,5],f:[40,100,10]},calc:function(v){v.D=+(100/v.d-100/v.f).toFixed(2)},given:[["d","{d} cm",""],["f","−{f} cm",""]],find:"D",steps:["D = 1/d + 1/f = 100/{d} − 100/{f}","D ≈ {D} dptr"],answer:"D ≈ {D} dptr"},
 {tag:L("5-masala","Задача 5"),text:L("Sochuvchi linzadan {d} m uzoqdagi buyumning mavhum tasviri linzadan {f} cm da hosil bo‘ldi. Optik kuch?","Мнимое изображение предмета, стоящего в {d} м от рассеивающей линзы, получилось в {f} см от неё. Оптическая сила?"),
  v:{d:1,f:25},rnd:{d:[1,3,.5],f:[15,40,5]},calc:function(v){v.D=+(1/v.d-100/v.f).toFixed(2)},given:[["d","{d} m",""],["f","−{f} cm",""]],find:"D",steps:["D = 1/d + 1/f = 1/{d} − 100/{f}","D ≈ {D} dptr"],answer:"D ≈ {D} dptr"}
],
games:[
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Tasvirgacha masofa","Расстояние до изображения"),f:"f = {?}",opts:["dF/(d − F)","dF/(d + F)","d − F","(d − F)/dF"]},{q:L("Fokus masofasi","Фокусное расстояние"),f:"F = {?}",opts:["df/(d + f)","d + f","df/(d − f)","(d + f)/df"]},{q:L("Kattalashtirish","Увеличение"),f:"K = {?}",opts:["F/(d − F)","d/F","F/d","(d − F)/F"]}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Mavhum tasvir uchun f manfiy olinadi.","Для мнимого изображения f берут отрицательным."),true,""],[L("Sochuvchi linza haqiqiy tasvir beradi.","Рассеивающая линза даёт действительное изображение."),false,""],[L("D ni topishda masofalar metrda olinadi.","При расчёте D расстояния берут в метрах."),true,""]]}
],
test:[
 [L("F = 7,5 cm, d = 10 cm. f =","F = 7,5 см, d = 10 см. f ="),["30 cm","17,5 cm","2,5 cm","75 cm"],""],
 [L("d = 3F bo‘lsa, K =","Если d = 3F, то K ="),["1/2","3","1/3","2"],""],
 [L("F = −25 cm, D =","F = −25 см, D ="),["−4 dptr","4 dptr","−0,25 dptr","25 dptr"],""],
 [L("d = 15 cm, f = 60 cm. F =","d = 15 см, f = 60 см. F ="),["12 cm","75 cm","45 cm","4 cm"],""]
]});
})();
