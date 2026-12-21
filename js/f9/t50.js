/* Fizika 9 · 50-mavzu: Linzalar (darslik, 144–145-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:50,page:144,title:L("Linzalar","Линзы"),video:L("https://youtu.be/kEglTrn9Kjk","https://youtu.be/N5R2u2c2F10"),
hook:{q:L("Quyoshli kunda kattalashtiruvchi oyna bilan qog‘ozni yondirish mumkin. Oddiy shisha bo‘lagi buni qanday qiladi?","В солнечный день лупой можно поджечь бумагу. Как это делает простой кусок стекла?"),
 a:L("Qavariq linza parallel nurlarni sinishi tufayli bitta nuqtaga — <b>fokusga</b> yig‘adi. Quyosh energiyasi kichik dog‘ga to‘planadi va qog‘oz qiziydi. Ibn Sino ham buni «Donishnoma»da tushuntirgan.","Выпуклая линза за счёт преломления собирает параллельные лучи в одну точку — <b>фокус</b>. Энергия Солнца концентрируется в маленьком пятне, и бумага нагревается. Ибн Сина объяснял это в «Донишнаме».")},
goals:[L("Linza turlarini farqlash","Различать виды линз"),L("Bosh optik o‘q, fokus, fokus masofasi tushunchalarini bilish","Знать понятия главная оптическая ось, фокус, фокусное расстояние"),L("Optik kuchni hisoblash","Вычислять оптическую силу")],
theory:[
 {k:"def",tag:L("1. Linza","1. Линза"),h:L("Ta’rif","Определение"),term:L("Linza","Линза"),d:L("bir yoki ikki tomoni sferik sirt bilan chegaralangan shaffof jism.","прозрачное тело, ограниченное с одной или двух сторон сферическими поверхностями.")},
 {k:"cases",tag:L("2. Turlari","2. Виды"),h:L("Qavariq va botiq linzalar","Выпуклые и вогнутые линзы"),items:[[L("Qavariq (yig‘uvchi)","Выпуклая (собирающая)"),L("o‘rtasi chetlaridan qalin: ikki yoqlama qavariq, yassi-qavariq, botiq-qavariq","середина толще краёв: двояковыпуклая, плосковыпуклая, вогнуто-выпуклая"),""],[L("Botiq (sochuvchi)","Вогнутая (рассеивающая)"),L("o‘rtasi chetlaridan yupqa: ikki yoqlama botiq, yassi-botiq, qavariq-botiq","середина тоньше краёв: двояковогнутая, плосковогнутая, выпукло-вогнутая"),""]]},
 {k:"def",tag:L("3. Bosh optik o‘q","3. Главная оптическая ось"),h:L("Linza elementlari","Элементы линзы"),term:L("Bosh optik o‘q","Главная оптическая ось"),d:L("linza sirtlarini hosil qilgan sferalarning O₁ va O₂ markazlaridan o‘tkazilgan to‘g‘ri chiziq; linzaning o‘rtasidagi O nuqta — optik markaz.","прямая, проходящая через центры O₁ и O₂ сфер, образующих поверхности линзы; точка O в середине линзы — оптический центр."),
  p:L("R₁ va R₂ — linzaning egrilik radiuslari. Optik markazdan o‘tgan nur sinmaydi.","R₁ и R₂ — радиусы кривизны линзы. Луч, проходящий через оптический центр, не преломляется.")},
 {k:"def",tag:L("4. Fokus","4. Фокус"),h:L("Bosh fokus va mavhum fokus","Главный фокус и мнимый фокус"),term:L("Bosh fokus","Главный фокус"),d:L("qavariq linzaga bosh optik o‘qqa parallel tushgan nurlar sinib o‘tgach yig‘iladigan nuqta F.","точка F, в которой собираются после преломления лучи, падающие на выпуклую линзу параллельно главной оптической оси."),
  p:L("Botiq linzadan o‘tgan nurlar sochiladi; ularning teskari davomlari kesishgan nuqta — <b>mavhum fokus</b>. Linzaning ikki fokusi markazdan bir xil masofada yotadi. Markazdan fokusgacha masofa — <b>fokus masofasi F</b>.","Лучи после вогнутой линзы рассеиваются; точка пересечения их обратных продолжений — <b>мнимый фокус</b>. Два фокуса лежат на одинаковом расстоянии от центра. Расстояние от центра до фокуса — <b>фокусное расстояние F</b>.")},
 {k:"formula",tag:L("5. Optik kuch","5. Оптическая сила"),h:L("D = 1/F","D = 1/F"),f:"D = 1/F",vars:[["D",L("linzaning optik kuchi","оптическая сила линзы"),"dptr"],["F",L("fokus masofasi","фокусное расстояние"),"m"]],
  p:L("1 dptr — fokus masofasi 1 m bo‘lgan linzaning optik kuchi: 1 dptr = 1/m. Yig‘uvchi linzada F va D musbat, sochuvchi linzada ikkisi ham manfiy.","1 дптр — оптическая сила линзы с фокусным расстоянием 1 м: 1 дптр = 1/м. У собирающей линзы F и D положительны, у рассеивающей — отрицательны.")},
 {k:"formula",tag:L("6. Linza yasovchi formula","6. Формула тонкой линзы через радиусы"),h:L("Egrilik radiuslari orqali","Через радиусы кривизны"),f:"1/F = (n − 1)·(1/R₁ + 1/R₂)",vars:[["n",L("linza moddasining havoga nisbatan sindirish ko‘rsatkichi","показатель преломления материала линзы относительно воздуха"),""],["R₁, R₂",L("sirtlarning egrilik radiuslari (botiq sirt uchun manfiy)","радиусы кривизны поверхностей (для вогнутой — отрицательны)"),"m"]],
  p:L("Sirtlar qancha qavariqroq (R kichik) va n qancha katta bo‘lsa, linza nurni shuncha kuchli sindiradi.","Чем сильнее выпуклость (меньше R) и больше n, тем сильнее линза преломляет свет.")}
],
sims:[{type:"lens",title:L("Yig‘uvchi va sochuvchi linza","Собирающая и рассеивающая линзы"),task:L("Linza turini almashtiring. F ni o‘zgartirib, optik kuch D qanday o‘zgarishini kuzating.","Переключайте вид линзы. Меняйте F и следите за оптической силой D."),kind:0,F:12,d:30}],
problems:[
 {tag:L("Namuna","Образец"),text:L("Fokus masofasi {F} cm bo‘lgan linzaning optik kuchi qancha?","Какова оптическая сила линзы с фокусным расстоянием {F} см?"),
  v:{F:40},rnd:{F:[-50,50,5]},ok:function(v){return Math.abs(v.F)>=10},calc:function(v){v.Fm=+(v.F/100).toFixed(2);v.D=+(100/v.F).toFixed(2)},given:[["F","{F} cm = {Fm} m",""]],find:"D",steps:["D = 1/F = 1/{Fm}","D = {D} dptr"],answer:"D = {D} dptr"},
 {tag:L("Hisob","Расчёт"),text:L("Optik kuchi {D} dptr bo‘lgan linzaning fokus masofasi qancha? Linza qanday?","Каково фокусное расстояние линзы с оптической силой {D} дптр? Какая это линза?"),
  v:{D:4},rnd:{D:[-8,8,1]},ok:function(v){return v.D!==0},calc:function(v){v.F=+(100/v.D).toFixed(1);v.T=v.D>0?L("yig‘uvchi","собирающая"):L("sochuvchi","рассеивающая")},given:[["D","{D} dptr",""]],find:"F",steps:["F = 1/D = 1/({D}) m","F ≈ {F} cm — {T}"],answer:"F ≈ {F} cm ({T})"},
 {tag:L("Murakkab","Сложная"),text:L("n = 1,5 shishadan egrilik radiuslari {R1} cm va {R2} cm bo‘lgan ikki yoqlama qavariq linza yasalgan. Optik kuchi?","Двояковыпуклая линза из стекла n = 1,5, радиусы кривизны {R1} см и {R2} см. Оптическая сила?"),
  v:{R1:20,R2:25},rnd:{R1:[10,40,5],R2:[10,40,5]},calc:function(v){v.D=+(0.5*(100/v.R1+100/v.R2)).toFixed(2);v.F=+(100/v.D).toFixed(1)},given:[["n","1,5",""],["R₁","{R1} cm",""],["R₂","{R2} cm",""]],find:"D",steps:["D = (n − 1)(1/R₁ + 1/R₂) = 0,5·(1/{R1} + 1/{R2})·100","D ≈ {D} dptr (F ≈ {F} cm)"],answer:"D ≈ {D} dptr"}
],
games:[
 {type:"bins",title:L("Qaysi linza?","Какая линза?"),bins:[[L("Yig‘uvchi","Собирающая"),"#4ade80"],[L("Sochuvchi","Рассеивающая"),"#fb7185"]],items:[[L("Ikki yoqlama qavariq","Двояковыпуклая"),0,""],[L("Ikki yoqlama botiq","Двояковогнутая"),1,""],[L("D = +5 dptr","D = +5 дптр"),0,""],[L("F = −20 cm","F = −20 см"),1,""],[L("Yassi-qavariq","Плосковыпуклая"),0,""],[L("Mavhum fokusli","С мнимым фокусом"),1,""]]},
 {type:"match",title:L("Tushuncha va ta’rif","Понятие и определение"),pairs:[[L("Bosh fokus","Главный фокус"),L("parallel nurlar yig‘iladigan nuqta","точка схождения параллельных лучей")],[L("Optik markaz","Оптический центр"),L("nur sinmay o‘tadigan nuqta","точка, где луч не преломляется")],[L("Fokus masofasi","Фокусное расстояние"),L("markazdan fokusgacha masofa","расстояние от центра до фокуса")],[L("Dioptriya","Диоптрия"),"1/m"]]}
],
test:[
 [L("Optik kuch formulasi:","Формула оптической силы:"),["D = 1/F","D = F","D = F²","D = 1/F²"],""],
 [L("F = 25 cm bo‘lsa, D =","Если F = 25 см, то D ="),["4 dptr","0,25 dptr","25 dptr","40 dptr"],""],
 [L("Sochuvchi linzada D:","У рассеивающей линзы D:"),[L("manfiy","отрицательна"),L("musbat","положительна"),L("nolga teng","равна нулю"),L("cheksiz","бесконечна")],""],
 [L("O‘rtasi chetlaridan qalin linza:","Линза, середина которой толще краёв:"),[L("qavariq","выпуклая"),L("botiq","вогнутая"),L("yassi","плоская"),L("sochuvchi","рассеивающая")],""],
 [L("1 dptr =","1 дптр ="),["1/m","1 m","1 cm","1/cm"],""]
]});
})();
