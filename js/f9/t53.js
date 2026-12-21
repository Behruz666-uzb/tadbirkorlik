/* Fizika 9 · 53-mavzu: Laboratoriya ishi. Linzaning optik kuchini aniqlash (darslik, 150-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:53,page:150,title:L("Laboratoriya ishi. Linzaning optik kuchini aniqlash","Лабораторная работа. Определение оптической силы линзы"),video:L("https://youtu.be/8s1HygvYnaA","https://youtu.be/upxxU6c9Oas"),
hook:{q:L("Linzada yozuv yo‘q. Lampa, ekran va chizg‘ich bilan uning optik kuchini qanday aniqlaymiz?","На линзе нет надписи. Как определить её оптическую силу с помощью лампы, экрана и линейки?"),
 a:L("Ekranda lampa tolasining aniq tasvirini olamiz, d va f ni o‘lchaymiz: <b>F = df/(d + f)</b>, <b>D = 1/F</b>. Bir necha marta takrorlab o‘rtachasini olamiz.","Получаем на экране чёткое изображение нити лампы, измеряем d и f: <b>F = df/(d + f)</b>, <b>D = 1/F</b>. Повторяем несколько раз и усредняем.")},
goals:[L("Linzaning fokus masofasi va optik kuchini tajribada aniqlash","Определить фокусное расстояние и оптическую силу линзы на опыте"),L("Tasvir turlarini buyum o‘rniga qarab kuzatish","Наблюдать виды изображений в зависимости от положения предмета"),L("O‘rtacha qiymatni hisoblash","Вычислять среднее значение")],
theory:[
 {k:"list",tag:L("Jihozlar","Оборудование"),h:L("Kerakli jihozlar","Необходимое оборудование"),items:[L("Qavariq linza","Выпуклая линза"),L("Elektr lampa","Электрическая лампа"),L("Ekran va masshtabli chizg‘ich","Экран и масштабная линейка")]},
 {k:"list",tag:L("Tartib","Порядок"),h:L("Ishni bajarish tartibi","Порядок выполнения"),items:[L("Lampa, linza va ekranni stol ustiga bir chiziqda joylashtiring.","Расположите лампу, линзу и экран на столе на одной прямой."),L("Ekranni surib, lampa tolasining eng aniq tasvirini toping. d₁ va f₁ ni o‘lchang.","Двигая экран, найдите самое чёткое изображение нити. Измерьте d₁ и f₁."),L("Lampa–linza masofasini d₂ va d₃ ga o‘zgartirib, tajribani takrorlang (f₂, f₃).","Измените расстояние лампа–линза на d₂ и d₃, повторите опыт (f₂, f₃)."),L("Har bir tajriba uchun F₁, F₂, F₃ ni linza formulasidan hisoblang.","Для каждого опыта вычислите F₁, F₂, F₃ по формуле линзы."),L("F₀ʻr = (F₁ + F₂ + F₃)/3 va D = 1/F₀ʻr ni toping; jadval: № | d, m | f, m | F, m | F₀ʻr, m | D, dptr.","Найдите F_ср = (F₁ + F₂ + F₃)/3 и D = 1/F_ср; таблица: № | d, м | f, м | F, м | F_ср, м | D, дптр.")]},
 {k:"formula",tag:L("Hisoblash","Расчёт"),h:L("Fokus masofasi","Фокусное расстояние"),f:"F = d·f / (d + f);  D = 1/F₀ʻr",vars:[["d",L("lampadan linzagacha masofa","расстояние от лампы до линзы"),"m"],["f",L("linzadan ekrangacha masofa","расстояние от линзы до экрана"),"m"],["F₀ʻr",L("fokus masofasining o‘rtacha qiymati","среднее значение фокусного расстояния"),"m"]]},
 {k:"cases",tag:L("Kuzatish","Наблюдение"),h:L("Qo‘shimcha tajribalar","Дополнительные опыты"),items:[["d = 2F",L("ekranda teng, teskari tasvir","на экране равное перевёрнутое изображение"),""],["F < d < 2F",L("kattalashgan, teskari tasvir","увеличенное перевёрнутое изображение"),""],["d < F",L("ekranda tasvir hosil bo‘lmaydi — tasvir mavhum","изображения на экране нет — оно мнимое"),""]]},
 {k:"reveal",tag:L("Savollar","Вопросы"),items:[[L("Nima uchun d < F da ekranda tasvir yo‘q?","Почему при d < F на экране нет изображения?"),L("Linzadan keyin nurlar sochilib ketadi va kesishmaydi; ularning davomlari kesishadi — tasvir mavhum, uni ekranda olib bo‘lmaydi.","После линзы лучи расходятся и не пересекаются; пересекаются их продолжения — изображение мнимое, на экране его не получить.")]]}
],
sims:[{type:"lens",title:L("Virtual tajriba","Виртуальный опыт"),task:L("d ni 20, 30 va 40 cm ga qo‘ying. Har safar f ni yozing va F = df/(d+f) ni hisoblang. O‘rtacha F simulyatordagi F bilan mosmi?","Ставьте d = 20, 30 и 40 см. Записывайте f и вычисляйте F = df/(d+f). Совпадает ли среднее F с F на симуляторе?"),kind:0,F:12,d:20}],
problems:[
 {tag:L("O‘lchash","Измерение"),text:L("Tajribada d = {d} cm, f = {f} cm olindi. Fokus masofasi va optik kuch?","В опыте получено d = {d} см, f = {f} см. Фокусное расстояние и оптическая сила?"),
  v:{d:30,f:20},rnd:{d:[20,50,1],f:[15,40,1]},calc:function(v){v.F=+(v.d*v.f/(v.d+v.f)).toFixed(1);v.D=+(100/v.F).toFixed(2)},given:[["d","{d} cm",""],["f","{f} cm",""]],find:"F, D",steps:["F = df/(d + f) = {d}·{f}/({d} + {f}) ≈ {F} cm","D = 1/F ≈ {D} dptr"],answer:"F ≈ {F} cm; D ≈ {D} dptr"},
 {tag:L("O‘rtacha","Среднее"),text:L("Uch tajribada F₁ = {a} cm, F₂ = {b} cm, F₃ = {c} cm. O‘rtacha optik kuch?","В трёх опытах F₁ = {a} см, F₂ = {b} см, F₃ = {c} см. Средняя оптическая сила?"),
  v:{a:12,b:11.6,c:12.3},rnd:{a:[11,13,.1],b:[11,13,.1],c:[11,13,.1]},calc:function(v){v.F=+((v.a+v.b+v.c)/3).toFixed(1);v.D=+(100/v.F).toFixed(2)},given:[["F₁, F₂, F₃","{a}; {b}; {c} cm",""]],find:"D",steps:["F₀ʻr = ({a} + {b} + {c})/3 ≈ {F} cm","D = 1/F₀ʻr ≈ {D} dptr"],answer:"D ≈ {D} dptr"}
],
games:[
 {type:"order",title:L("Tajriba tartibi","Порядок опыта"),rounds:[{q:L("Qadamlarni tartiblang","Расположите шаги"),items:[L("Asboblarni bir chiziqqa qo‘yish","Поставить приборы на одну прямую"),L("Aniq tasvirni topish","Найти чёткое изображение"),L("d va f ni o‘lchash","Измерить d и f"),L("F ni hisoblash","Вычислить F"),L("O‘rtacha F va D ni topish","Найти среднее F и D")],why:L("O‘lchashdan keyin hisoblash, oxirida o‘rtachalash","После измерений — расчёт, в конце усреднение")}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("d < F da ekranda kattalashgan tasvir olinadi.","При d < F на экране получается увеличенное изображение."),false,L("Tasvir mavhum","Изображение мнимое")],[L("d = 2F da tasvir buyumga teng.","При d = 2F изображение равно предмету."),true,""]]}
],
test:[
 [L("Tajribada F qanday topiladi?","Как находят F в опыте?"),["F = df/(d + f)","F = d + f","F = d − f","F = d/f"],""],
 [L("d = f = 24 cm bo‘lsa, F =","Если d = f = 24 см, то F ="),["12 cm","24 cm","48 cm","6 cm"],""],
 [L("F₀ʻr = 0,2 m bo‘lsa, D =","Если F_ср = 0,2 м, то D ="),["5 dptr","0,2 dptr","2 dptr","20 dptr"],""]
]});
})();
