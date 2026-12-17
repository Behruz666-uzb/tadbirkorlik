/* Fizika 10 · 4-mavzu: Masalalar yechish (darslik, 17–18-betlar) · ikki tilli */
(function(){
var FM='F = <span class="fr"><i>mυ²</i><i>R</i></span>';
PH.add({bi:1,n:4,page:17,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/xvAw39i5Dow","https://youtu.be/_N-zK4rIgMo"),
hook:{q:L("Quyoshni tarozida tortib bo‘lmaydi. Unda uning massasini qanday aniqlash mumkin?","Солнце не взвесишь на весах. Как же определить его массу?"),
 a:L("Yerning orbita bo‘ylab harakatidan! Quyoshning tortishish kuchi Yer uchun markazga intilma kuch: <span class=\"fx\">GMm/R² = mυ²/R</span>, bundan <span class=\"fx\">M = υ²R/G</span>. Yer tezligi υ = 30 km/s, orbita radiusi R = 1,5·10⁸ km bo‘lsa, M ≈ 2·10³⁰ kg. Bu masalani quyida birga yechamiz.","По движению Земли по орбите! Сила притяжения Солнца для Земли — центростремительная: <span class=\"fx\">GMm/R² = mυ²/R</span>, откуда <span class=\"fx\">M = υ²R/G</span>. При υ = 30 км/с и R = 1,5·10⁸ км получаем M ≈ 2·10³⁰ кг. Эту задачу решим ниже вместе.")},
goals:[L("Markazga intilma kuchga doir masalalar","Задачи на центростремительную силу"),L("Butun olam tortishish qonuni va kosmik tezliklar","Закон всемирного тяготения и космические скорости"),L("Nyuton qonunlarini qo‘llash","Применение законов Ньютона")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Kerakli formulalar","Нужные формулы"),items:[[L("Markazga intilma kuch","Центростремительная сила"),FM+" = mω²R"],[L("Tortishish kuchi","Сила тяготения"),'F = G<span class="fr"><i>mM</i><i>r²</i></span>'],[L("Birinchi kosmik tezlik","Первая космическая скорость"),'υ<sub>I</sub> = <span class="sq"><i>gR</i></span> = <span class="sq"><i>GM/R</i></span>'],[L("Nyutonning II qonuni","Второй закон Ньютона"),"F = ma"]]},
 {k:"list",tag:L("Algoritm","Алгоритм"),h:L("Masalani qanday yechamiz?","Как решать задачу?"),items:[L("Shartni o‘qib, chizma chizamiz va kuchlarni ko‘rsatamiz","Читаем условие, делаем рисунок и показываем силы"),L("«Berilgan»ni SI birliklarida yozamiz (t → kg, km/h → m/s)","Записываем «Дано» в единицах СИ (т → кг, км/ч → м/с)"),L("Qaysi kuch markazga intilma kuch vazifasini bajarishini aniqlaymiz","Определяем, какая сила играет роль центростремительной"),L("Formulani yozib, noma’lumni ifodalaymiz","Записываем формулу и выражаем неизвестное"),L("Hisoblaymiz va javobning birligini tekshiramiz","Вычисляем и проверяем единицы ответа")]},
 {k:"reveal",tag:L("Tez hisob","Устный счёт"),h:L("Kalkulyatorsiz","Без калькулятора"),items:[[L("36 km/h necha m/s?","36 км/ч — это сколько м/с?"),"10 m/s"],[L("Tezlik 2 marta ortsa, mυ²/R necha marta ortadi?","Во сколько раз вырастет mυ²/R, если скорость увеличить вдвое?"),L("4 marta","В 4 раза")],[L("Yer sirtidan 3R balandlikda (r = 4R) birinchi kosmik tezlik qanchaga kamayadi?","Во сколько раз уменьшится первая космическая скорость на высоте 3R (r = 4R)?"),L("υ ~ 1/√r ⇒ 2 marta: ≈ 4 km/s","υ ~ 1/√r ⇒ в 2 раза: ≈ 4 км/с")]]}
],
problems:[
 {tag:L("Namuna 1","Пример 1"),text:L("Massasi {m} t bo‘lgan avtomobil radiusi {R} m bo‘lgan burilishda {kmh} km/h tezlik bilan harakatlanmoqda. U asfaltga gorizontal yo‘nalishda qanday kuch bilan ta’sir qiladi? Tezlik 2 marta ortsa-chi?","Автомобиль массой {m} т проходит поворот радиусом {R} м со скоростью {kmh} км/ч. С какой горизонтальной силой он действует на асфальт? А если скорость вдвое больше?"),
  v:{m:4,R:10,kmh:36},rnd:{m:[1,6,1],R:[10,80,10],kmh:[18,72,18]},calc:function(v){v.u=v.kmh/3.6;v.F1=v.m*1000*v.u*v.u/v.R;v.F2=4*v.F1},
  given:[["m",L("{m} t","{m} т"),""],["R","{R}","m"],["υ₁",L("{kmh} km/h = {u} m/s","{kmh} км/ч = {u} м/с"),""],["υ₂","2υ₁",""]],find:"F₁, F₂",
  steps:["F₁ = mυ₁²/R = {m}·10³ · {u}² / {R} = {F1} N","F₂ = m(2υ₁)²/R = 4F₁ = {F2} N"],answer:L("F₁ = {F1} N; F₂ = {F2} N (4 marta ortadi)","F₁ = {F1} Н; F₂ = {F2} Н (в 4 раза больше)")},
 {tag:L("Namuna 2","Пример 2"),text:L("Yer orbita bo‘ylab o‘rtacha {u} km/s tezlik bilan harakat qiladi. Orbita radiusi 1,5·10⁸ km. Quyoshning massasini toping.","Земля движется по орбите со средней скоростью {u} км/с. Радиус орбиты 1,5·10⁸ км. Найдите массу Солнца."),
  v:{u:30},rnd:{u:[28,32,1]},calc:function(v){v.M=(v.u*1e3)*(v.u*1e3)*1.5e11/6.67e-11;v.Mx=(v.M/1e30)},
  given:[["υ",L("{u} km/s","{u} км/с"),""],["R",L("1,5·10¹¹ m","1,5·10¹¹ м"),""],["G","6,67·10⁻¹¹","N·m²/kg²"]],find:"M",
  steps:["G<span class=\"fr\"><i>Mm</i><i>R²</i></span> = <span class=\"fr\"><i>mυ²</i><i>R</i></span> ⇒ M = <span class=\"fr\"><i>υ²R</i><i>G</i></span>","M = ({u}·10³)² · 1,5·10¹¹ / 6,67·10⁻¹¹ ≈ {Mx}·10³⁰ kg"],answer:"M ≈ {Mx}·10³⁰ kg"},
 {tag:L("3-mashq · 2","Упр. 3 · 2"),text:L("OX o‘qi bo‘ylab yo‘nalgan {F} N kuch ta’sir etayotgan jismning harakat tenglamasi x = 5 + 2t + {c}t² (m). Jismning massasini toping.","Уравнение движения тела под действием силы {F} Н вдоль оси OX: x = 5 + 2t + {c}t² (м). Найдите массу тела."),
  v:{F:6,c:3},rnd:{F:[2,24,2],c:[1,6,.5]},calc:function(v){v.a=2*v.c;v.m=v.F/v.a},
  given:[["F","{F}","N"],["x","5 + 2t + {c}t²","m"]],find:"m",
  steps:[L("x = x₀ + υ₀t + at²/2 bilan solishtiramiz: a/2 = {c} ⇒ a = {a} m/s²","Сравниваем с x = x₀ + υ₀t + at²/2: a/2 = {c} ⇒ a = {a} м/с²"),"m = F/a = {F} / {a} = {m} kg"],answer:"m = {m} kg"},
 {tag:L("3-mashq · 3","Упр. 3 · 3"),text:L("Massasi {m} t bo‘lgan avtomobil radiusi {R} m bo‘lgan egri yo‘lda {kmh} km/h tezlik bilan harakatlanmoqda. Markazga intilma kuchni toping.","Автомобиль массой {m} т движется по закруглению радиусом {R} м со скоростью {kmh} км/ч. Найдите центростремительную силу."),
  v:{m:1,R:100,kmh:18},rnd:{m:[1,3,.5],R:[50,200,50],kmh:[18,54,18]},calc:function(v){v.u=v.kmh/3.6;v.F=v.m*1000*v.u*v.u/v.R},
  given:[["m",L("{m} t","{m} т"),""],["R","{R}","m"],["υ",L("{kmh} km/h = {u} m/s","{kmh} км/ч = {u} м/с"),""]],find:"F",
  steps:[FM+" = {m}·10³ · {u}² / {R} = {F} N"],answer:"F = {F} N"},
 {tag:L("3-mashq · 4","Упр. 3 · 4"),text:L("Massasi {m1} kg va {m2} kg bo‘lgan ikki bola muz ustida konkida turibdi. Birinchi bola ikkinchisini {F} N kuch bilan itaradi. Bolalar qanday tezlanish oladi?","Два мальчика массами {m1} кг и {m2} кг стоят на льду на коньках. Первый толкает второго с силой {F} Н. Какие ускорения получат мальчики?"),
  v:{m1:40,m2:50,F:10},rnd:{m1:[30,60,5],m2:[35,70,5],F:[5,30,5]},calc:function(v){v.a1=v.F/v.m1;v.a2=v.F/v.m2},
  given:[["m₁","{m1}","kg"],["m₂","{m2}","kg"],["F","{F}","N"]],find:"a₁, a₂",
  steps:[L("Nyutonning III qonuniga ko‘ra ikkalasiga ham {F} N kuch ta’sir qiladi","По третьему закону Ньютона на обоих действует сила {F} Н"),"a₁ = {F}/{m1} = {a1} m/s²; a₂ = {F}/{m2} = {a2} m/s²"],answer:"a₁ = {a1} m/s²; a₂ = {a2} m/s²"},
 {tag:L("3-mashq · 5, 8","Упр. 3 · 5, 8"),text:L("Sayyora radiusi {R} km, erkin tushish tezlanishi {g} m/s². Birinchi kosmik tezlikni toping.","Радиус планеты {R} км, ускорение свободного падения {g} м/с². Найдите первую космическую скорость."),
  v:{R:13500,g:6},rnd:{R:[3000,60000,500],g:[2,12,.5]},calc:function(v){v.u=Math.sqrt(v.g*v.R*1e3)/1e3},
  given:[["R","{R}","km"],["g","{g}","m/s²"]],find:"υ<sub>I</sub>",
  steps:["υ<sub>I</sub> = √(gR) = √({g} · {R}·10³) ≈ {u} km/s"],answer:"υ<sub>I</sub> ≈ {u} km/s"},
 {tag:L("3-mashq · 6, 9","Упр. 3 · 6, 9"),text:L("Massasi Yernikidan {k} marta katta, radiusi Yer radiusiga teng sayyora uchun birinchi kosmik tezlikni toping (Yer uchun 7,9 km/s).","Найдите первую космическую скорость для планеты массой в {k} раз больше земной и радиусом, равным земному (для Земли 7,9 км/с)."),
  v:{k:4},rnd:{k:[2,16,1]},calc:function(v){v.s=Math.sqrt(v.k);v.u=7.9*v.s},
  given:[["M","{k}·M<sub>Yer</sub>",""],["R","R<sub>Yer</sub>",""]],find:"υ<sub>I</sub>",
  steps:["υ<sub>I</sub> = √(GM/R) ⇒ υ ~ √M","υ = 7,9 · √{k} ≈ 7,9 · {s} ≈ {u} km/s"],answer:"υ<sub>I</sub> ≈ {u} km/s"}
],
games:[
 {type:"match",title:L("Juftini top","Найди пару"),sub:L("Kattalik ↔ formula","Величина ↔ формула"),pairs:[[L("Markazga intilma kuch","Центростр. сила"),"mυ²/R"],[L("Tortishish kuchi","Сила тяготения"),"GmM/r²"],[L("I kosmik tezlik","I косм. скорость"),"√(gR)"],[L("II kosmik tezlik","II косм. скорость"),"√(2gR)"],[L("Burchak tezlik","Угловая скорость"),"υ/R"],[L("Nyutonning II qonuni","II закон Ньютона"),"F = ma"]]},
 {type:"order",title:L("Yechim tartibi","Порядок решения"),rounds:[
  {q:L("«Quyosh massasi» masalasini yechish ketma-ketligi","Последовательность решения задачи «масса Солнца»"),items:[L("Berilganlarni SI ga o‘tkazish","Перевести данные в СИ"),L("Tortishish kuchini markazga intilma kuchga tenglash","Приравнять силу тяготения центростремительной"),L("M = υ²R/G ni ifodalash","Выразить M = υ²R/G"),L("Hisoblash: M ≈ 2·10³⁰ kg","Вычислить: M ≈ 2·10³⁰ кг")]},
  {q:L("Birliklarni o‘tkazishni tartiblang: kichigidan kattasiga","Расположите от меньшей к большей"),items:["18 km/h","10 m/s","54 km/h","20 m/s","90 km/h"]}]},
 {type:"tf",title:L("Tezkor tekshiruv","Быстрая проверка"),qs:[
  [L("Uchta 4 N kuch (orasidagi burchaklar 60°) natijaviysi 8 N.","Равнодействующая трёх сил по 4 Н (углы по 60°) равна 8 Н."),true,L("Chetkilarining yig‘indisi 4 N, o‘rtadagi bilan birga 8 N.","Крайние дают 4 Н, вместе со средней — 8 Н.")],
  [L("Orbita radiusi 4 marta kamaysa, aylanish davri 8 marta kamayadi.","Если радиус орбиты уменьшить в 4 раза, период уменьшится в 8 раз."),true,"T ~ r<sup>3/2</sup>."],
  [L("x = 5 + 2t + 3t² tenglamada tezlanish 3 m/s².","В уравнении x = 5 + 2t + 3t² ускорение 3 м/с²."),false,"a = 6 m/s²."],
  [L("Yer sirtidan 3R balandlikda birinchi kosmik tezlik 4 km/s ga yaqin.","На высоте 3R первая космическая скорость около 4 км/с."),true,"7,9/√4."],
  [L("Konkida itarishganda yengil bola kichikroq tezlanish oladi.","При отталкивании на коньках лёгкий мальчик получит меньшее ускорение."),false,L("Kuch bir xil, a = F/m — yengili kattaroq tezlanish oladi.","Сила одинакова, a = F/m — лёгкий получит большее ускорение.")]]}
],
test:[
 [L("4 t avtomobil R = 10 m burilishda 10 m/s tezlikda. Gorizontal kuch:","Автомобиль 4 т на повороте R = 10 м при 10 м/с. Горизонтальная сила:"),[L("40 kN","40 кН"),L("4 kN","4 кН"),L("400 kN","400 кН"),L("160 kN","160 кН")],""],
 [L("Avtomobil tezligi 2 marta ortsa, burilishdagi kuch…","Если скорость авто увеличить вдвое, сила на повороте…"),[L("4 marta ortadi","увеличится в 4 раза"),L("2 marta ortadi","увеличится в 2 раза"),L("o‘zgarmaydi","не изменится"),L("2 marta kamayadi","уменьшится в 2 раза")],""],
 [L("Quyosh massasini topish formulasi:","Формула массы Солнца:"),["M = υ²R/G","M = GR/υ²","M = υR²/G","M = Gυ²R"],""],
 [L("x = 5 + 2t + 3t², F = 6 N. Massa:","x = 5 + 2t + 3t², F = 6 Н. Масса:"),[L("1 kg","1 кг"),L("2 kg","2 кг"),L("3 kg","3 кг"),L("0,5 kg","0,5 кг")],"a = 6 m/s²."],
 [L("1 t avtomobil R = 100 m da 36 km/h. Markazga intilma kuch:","Авто 1 т, R = 100 м, 36 км/ч. Центростремительная сила:"),[L("1000 N","1000 Н"),L("250 N","250 Н"),L("3600 N","3600 Н"),L("100 N","100 Н")],""],
 [L("40 kg va 50 kg bolalar 10 N bilan itarishdi. 50 kg li bolaning tezlanishi:","Мальчики 40 кг и 50 кг оттолкнулись с силой 10 Н. Ускорение 50-килограммового:"),[L("0,2 m/s²","0,2 м/с²"),L("0,25 m/s²","0,25 м/с²"),L("5 m/s²","5 м/с²"),L("0,5 m/s²","0,5 м/с²")],""],
 [L("Saturn uchun (R = 60 000 km, g = 11,44 m/s²) υ<sub>I</sub> ≈","Для Сатурна (R = 60 000 км, g = 11,44 м/с²) υ<sub>I</sub> ≈"),[L("26,2 km/s","26,2 км/с"),L("7,9 km/s","7,9 км/с"),L("11,4 km/s","11,4 км/с"),L("686 km/s","686 км/с")],""],
 [L("Sayyora: R = 13 500 km, g = 6 m/s². υ<sub>I</sub> =","Планета: R = 13 500 км, g = 6 м/с². υ<sub>I</sub> ="),[L("9 km/s","9 км/с"),L("81 km/s","81 км/с"),L("4,5 km/s","4,5 км/с"),L("13,5 km/s","13,5 км/с")],""],
 [L("Orbita radiusi 4 marta kamaysa, aylanish davri:","Радиус орбиты уменьшили в 4 раза. Период обращения:"),[L("8 marta kamayadi","уменьшится в 8 раз"),L("4 marta kamayadi","уменьшится в 4 раза"),L("2 marta kamayadi","уменьшится в 2 раза"),L("16 marta kamayadi","уменьшится в 16 раз")],"T ~ r^(3/2)."],
 [L("Yer sirtidan 3R balandlikda birinchi kosmik tezlik:","Первая космическая скорость на высоте 3R над Землёй:"),[L("≈ 4 km/s","≈ 4 км/с"),L("≈ 2,6 km/s","≈ 2,6 км/с"),L("≈ 7,9 km/s","≈ 7,9 км/с"),L("≈ 2 km/s","≈ 2 км/с")],"r = 4R."]
]
});
})();
