/* Fizika 10 · 14-mavzu: Masalalar yechish (darslik, 43–47-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:14,page:43,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/hBAWPKM9nzU","https://youtu.be/A0aNm__VRUo"),
hook:{q:L("Sayohatda avtomobil balloni teshildi, domkrat esa yo‘q. Yo‘l chetida uzun xoda va katta tosh bor. Avtomobilni qanday ko‘tarish mumkin?","В поездке пробило колесо, а домкрата нет. У дороги лежат длинное бревно и большой камень. Как поднять автомобиль?"),
 a:L("Richag yasash kerak! Toshni tayanch qilib, xodaning qisqa uchini avtomobil ostiga tiqamiz va uzun uchidan bosamiz. Yelkalar nisbati 1 : 6 bo‘lsa, kuch 6 marta kam kerak bo‘ladi.","Нужно сделать рычаг! Камень — опора, короткий конец бревна подсовываем под машину и давим на длинный конец. При отношении плеч 1 : 6 сила нужна в 6 раз меньше.")},
goals:[L("Richag va bloklarga doir masalalar","Задачи на рычаг и блоки"),L("I bob bo‘yicha takrorlash","Повторение главы I")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Statika formulalari","Формулы статики"),items:[[L("Richag","Рычаг"),"F₁l₁ = F₂l₂"],[L("Ko‘char blok","Подвижный блок"),"F = P/2"],[L("Polispast","Полиспаст"),"F = P/2ⁿ"],[L("Chig‘iriq","Ворот"),"n = R/r"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("Richagning A nuqtasida 200 g yuk osilgan, AO = 5 cm, OB = 2 cm. B dagi dinamometr nimani ko‘rsatadi?","В точке A рычага висит груз 200 г, AO = 5 см, OB = 2 см. Что покажет динамометр в точке B?"),"F₂ = mg·l₁/l₂ = 0,2·10·5/2 = 5 N"],
  [L("Bir ko‘char va bir ko‘chmas blokdan iborat uch bosqichli tizimda P = 400 N yukni ko‘tarish uchun kuch?","Какая сила нужна в трёхступенчатой системе подвижных блоков для груза P = 400 Н?"),"400 → 200 → 100 → 50 N"]]}
],
problems:[
 {tag:L("11-mashq · 2","Упр. 11 · 2"),text:L("Richagning kichik yelkasi {a} cm, kattasi {b} cm. Kichik yelkaga {F} N kuch ta’sir qiladi. Muvozanat uchun katta yelkaga qanday kuch qo‘yish kerak?","Малое плечо рычага {a} см, большое {b} см. На малое плечо действует сила {F} Н. Какую силу приложить к большому плечу для равновесия?"),
  v:{a:5,b:30,F:12},rnd:{a:[2,10,1],b:[20,60,5],F:[6,60,6]},calc:function(v){v.F2=v.F*v.a/v.b},
  given:[["l₁","{a} cm",""],["l₂","{b} cm",""],["F₁","{F}","N"]],find:"F₂",
  steps:["F₂ = F₁l₁/l₂ = {F}·{a}/{b} = {F2} N"],answer:"F₂ = {F2} N"},
 {tag:L("11-mashq · 4","Упр. 11 · 4"),text:L("Richagning kichik yelkasiga {F1} N, katta yelkasiga {F2} N kuch ta’sir qiladi. Kichik yelka {a} cm. Katta yelka uzunligini toping.","На малое плечо рычага действует сила {F1} Н, на большое — {F2} Н. Малое плечо {a} см. Найдите длину большого плеча."),
  v:{F1:300,F2:20,a:5},rnd:{F1:[100,500,50],F2:[10,50,10],a:[2,10,1]},calc:function(v){v.b=v.F1*v.a/v.F2/100},
  given:[["F₁","{F1}","N"],["F₂","{F2}","N"],["l₁","{a} cm",""]],find:"l₂",
  steps:["l₂ = F₁l₁/F₂ = {F1}·{a}/{F2} cm = {b} m"],answer:"l₂ = {b} m"},
 {tag:L("11-mashq · 6","Упр. 11 · 6"),text:L("Uzunligi {L} cm bo‘lgan vaznsiz richag chetlariga {m1} g va {m2} g yuklar osildi. Muvozanat uchun tayanchni katta yukdan qancha masofaga qo‘yish kerak?","На концах невесомого рычага длиной {L} см подвешены грузы {m1} г и {m2} г. На каком расстоянии от большего груза поставить опору?"),
  v:{L:80,m1:200,m2:600},rnd:{L:[40,120,10],m1:[100,400,100],m2:[500,900,100]},calc:function(v){v.x=v.L*v.m1/(v.m1+v.m2);v.y=v.L-v.x},
  given:[["L","{L} cm",""],["m₁","{m1} g",""],["m₂","{m2} g",""]],find:"x",
  steps:["m₁(L − x) = m₂x ⇒ x = m₁L/(m₁ + m₂)","x = {m1}·{L}/({m1} + {m2}) = {x} cm",L("Kichik yukdan: {y} cm","От меньшего груза: {y} см")],answer:"x = {x} cm"},
 {tag:L("Mustaqil · 2","Самост. · 2"),text:L("Qanday balandlikda erkin tushish tezlanishi Yer sirtidagining {p} foizini tashkil etadi? R = 6400 km.","На какой высоте ускорение свободного падения составляет {p}% от земного? R = 6400 км."),
  v:{k:2,p:25},rnd:{k:[1.2,5,.2]},calc:function(v){v.p=+(100/(v.k*v.k)).toFixed(1);v.h=6400*(v.k-1)},
  given:[["g<sub>h</sub>/g₀","{p} %",""],["R",L("6400 km","6400 км"),""]],find:"h",
  steps:["g ~ 1/r² ⇒ (R + h)/R = √(g₀/g<sub>h</sub>) = {k}","h = R({k} − 1) = {h} km"],answer:"h = {h} km"},
 {tag:L("Mustaqil · 3","Самост. · 3"),text:L("Uzunligi 1 m bo‘lgan richag uchlariga {F1} N va {F2} N kuchlar ta’sir qiladi. Richag muvozanatda bo‘lsa, tayanch qayerda?","К концам рычага длиной 1 м приложены силы {F1} Н и {F2} Н. Где находится опора, если рычаг в равновесии?"),
  v:{F1:2,F2:18},rnd:{F1:[1,10,1],F2:[10,40,2]},calc:function(v){v.x=v.F2/(v.F1+v.F2);v.y=1-v.x},
  given:[["F₁","{F1}","N"],["F₂","{F2}","N"],["L","1","m"]],find:"x",
  steps:["F₁x = F₂(1 − x) ⇒ x = F₂/(F₁ + F₂) = {x} m",L("Ya’ni katta kuchdan {y} m masofada","То есть на расстоянии {y} м от большей силы")],answer:L("katta kuchdan {y} m","{y} м от большей силы")},
 {tag:L("Mustaqil · 4","Самост. · 4"),text:L("Oy radiusi {R} km, erkin tushish tezlanishi {g} m/s². Oy uchun birinchi kosmik tezlikni toping.","Радиус Луны {R} км, ускорение свободного падения {g} м/с². Найдите первую космическую скорость для Луны."),
  v:{R:1700,g:1.6},rnd:{R:[1700,1700,1],g:[1.6,1.6,1]},calc:function(v){v.u=Math.sqrt(v.g*v.R*1e3)/1e3},
  given:[["R","{R}","km"],["g","{g}","m/s²"]],find:"υ<sub>I</sub>",
  steps:["υ<sub>I</sub> = √(gR) = √({g}·{R}·10³) ≈ {u} km/s"],answer:"υ<sub>I</sub> ≈ {u} km/s"},
 {tag:L("Mustaqil · 5","Самост. · 5"),text:L("Lift Yerga nisbatan {a} m/s² tezlanish bilan tushmoqda. Lift shiftidan bolt tushdi. Lift balandligi {h} m. Boltning tushish vaqtini toping (g = 10 m/s²).","Лифт опускается с ускорением {a} м/с². С потолка лифта упал болт. Высота лифта {h} м. Найдите время падения болта (g = 10 м/с²)."),
  v:{a:5,h:2.5},rnd:{a:[1,8,1],h:[2,3,.5]},calc:function(v){v.ar=10-v.a;v.t=Math.sqrt(2*v.h/v.ar)},
  given:[["a","{a}","m/s²"],["h","{h}","m"]],find:"t",
  steps:[L("Lift bilan bog‘liq sistemada boltning tezlanishi g − a = {ar} m/s²","В системе лифта ускорение болта g − a = {ar} м/с²"),"t = √(2h/(g − a)) = √(2·{h}/{ar}) ≈ {t} s"],answer:"t ≈ {t} s"}
],
games:[
 {type:"tf",title:L("I bob bo‘yicha tezkor savollar","Быстрые вопросы по главе I"),n:10,qs:[
  [L("10 N va 14 N kuchlarning natijaviysi 2 N bo‘lishi mumkin.","Равнодействующая сил 10 Н и 14 Н может быть 2 Н."),false,L("4 N dan 24 N gacha bo‘ladi.","От 4 Н до 24 Н.")],
  [L("10 N va 14 N kuchlarning natijaviysi 24 N bo‘lishi mumkin.","Равнодействующая сил 10 Н и 14 Н может быть 24 Н."),true,L("Bir yo‘nalishda.","Если сонаправлены.")],
  [L("Jism qiyalikda μ = tgα bo‘lganda tekis sirpanadi.","Тело скользит равномерно при μ = tgα."),true,""],
  [L("Oy uchun birinchi kosmik tezlik ≈ 1,65 km/s.","Первая космическая скорость для Луны ≈ 1,65 км/с."),true,"√(1,6·1,7·10⁶)."],
  [L("Erkin tushayotgan liftda bolt pol tomon tezlanish bilan tushadi.","В свободно падающем лифте болт падает на пол с ускорением."),false,L("Vaznsizlik — bolt lift bilan birga tushadi.","Невесомость — болт падает вместе с лифтом.")],
  [L("Richag uchlariga 2 N va 18 N ta’sir qilsa, tayanch 18 N ga yaqinroq.","Если на концы рычага действуют 2 Н и 18 Н, опора ближе к 18 Н."),true,""],
  [L("Erkin tushish tezlanishi Yer radiusiga teng balandlikda 4 marta kamayadi.","На высоте, равной радиусу Земли, g уменьшается в 4 раза."),true,"g ~ 1/r²."],
  [L("Ko‘char blok ishdan 2 marta yutuq beradi.","Подвижный блок даёт выигрыш в работе в 2 раза."),false,""],
  [L("Qavariq ko‘prikda og‘irlik kamayadi.","На выпуклом мосту вес уменьшается."),true,""],
  [L("Markazga intilma kuch tezlik modulini o‘zgartiradi.","Центростремительная сила меняет модуль скорости."),false,""],
  [L("Turg‘unmas muvozanatdagi jism qo‘yib yuborilsa, vaziyatiga qaytadi.","Тело в неустойчивом равновесии возвращается в исходное положение."),false,""],
  [L("Sun’iy yo‘ldosh uchun markazga intilma kuch — tortishish kuchi.","Для спутника центростремительной силой служит сила тяготения."),true,""]]},
 {type:"match",title:L("I bob: juftini top","Глава I: найди пару"),pairs:[[L("Richag","Рычаг"),"F₁l₁ = F₂l₂"],[L("Qiya tekislik","Накл. плоскость"),"a = g(sinα − μcosα)"],[L("Lift yuqoriga","Лифт вверх"),"P = m(g + a)"],[L("Markazga intilma","Центростремительная"),"mυ²/R"],[L("I kosmik","I космическая"),"√(gR)"],[L("Polispast","Полиспаст"),"P/2ⁿ"]]}
],
test:[
 [L("AO = 5 cm, OB = 2 cm, A da 200 g yuk. B dagi kuch (g = 10):","AO = 5 см, OB = 2 см, в A груз 200 г. Сила в B (g = 10):"),[L("5 N","5 Н"),L("0,8 N","0,8 Н"),L("2 N","2 Н"),L("10 N","10 Н")],""],
 [L("10 N va 14 N kuchlarning natijaviysi qaysi qiymatni qabul qila olmaydi?","Какое значение не может принять равнодействующая сил 10 Н и 14 Н?"),[L("2 N","2 Н"),L("4 N","4 Н"),L("10 N","10 Н"),L("24 N","24 Н")],""],
 [L("Qanday balandlikda g Yer sirtidagining 25% iga teng?","На какой высоте g составляет 25% от земного?"),[L("h = R","h = R"),L("h = 2R","h = 2R"),L("h = 4R","h = 4R"),L("h = R/2","h = R/2")],""],
 [L("Kichik yelka 5 cm, katta 30 cm, kichigiga 12 N. Katta yelkaga:","Малое плечо 5 см, большое 30 см, на малое 12 Н. На большое:"),[L("2 N","2 Н"),L("72 N","72 Н"),L("6 N","6 Н"),L("60 N","60 Н")],""],
 [L("80 cm richagda 200 g va 600 g yuklar. Tayanch katta yukdan:","Рычаг 80 см, грузы 200 г и 600 г. Опора от большего груза:"),[L("20 cm","20 см"),L("60 cm","60 см"),L("40 cm","40 см"),L("10 cm","10 см")],""],
 [L("Lift 5 m/s² bilan tushmoqda, balandligi 2,5 m. Bolt tushish vaqti (g = 10):","Лифт опускается с 5 м/с², высота 2,5 м. Время падения болта (g = 10):"),[L("1 s","1 с"),L("0,5 s","0,5 с"),L("0,7 s","0,7 с"),L("2 s","2 с")],""],
 [L("Polispastda 3 ko‘char blok. Kuchdan yutuq:","В полиспасте 3 подвижных блока. Выигрыш в силе:"),[L("8 marta","в 8 раз"),L("3 marta","в 3 раза"),L("6 marta","в 6 раз"),L("9 marta","в 9 раз")],""],
 [L("Qiyalikdagi jism tekis sirpanishi uchun:","Для равномерного скольжения по наклону:"),["μ = tgα","μ > tgα","μ < tgα","μ = sinα"],""]
]
});
})();
