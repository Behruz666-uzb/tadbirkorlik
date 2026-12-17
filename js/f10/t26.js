/* Fizika 10 · 26-mavzu: Masalalar yechish (darslik, 84-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:26,page:84,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/D_-KVoLQnHA","https://youtu.be/g6nsLSouQvw"),
hook:{q:L("Ikki zaryad orasida maydon nolga teng bo‘lgan nuqta doim o‘rtada bo‘ladimi?","Всегда ли точка, где поле двух зарядов равно нулю, находится посередине?"),
 a:L("Yo‘q! Faqat zaryadlar teng bo‘lsa. Aks holda nol nuqta <b>kichik zaryadga yaqinroq</b> bo‘ladi: k·q₁/x² = k·q₂/(d − x)² ⇒ x/(d − x) = √(q₁/q₂). Turli ishorali zaryadlar uchun esa bunday nuqta ular orasida emas, tashqarida yotadi.","Нет! Только если заряды равны. Иначе нулевая точка <b>ближе к меньшему заряду</b>: k·q₁/x² = k·q₂/(d − x)² ⇒ x/(d − x) = √(q₁/q₂). А для разноимённых зарядов такая точка лежит не между ними, а снаружи.")},
goals:[L("Superpozitsiya prinsipiga doir masalalar","Задачи на принцип суперпозиции"),L("Maydon nolga teng nuqtani topish","Нахождение точки, где поле равно нулю"),L("Muhitdagi maydon va zaryadli zarra harakati","Поле в среде и движение заряженной частицы")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("IV bob formulalari","Формулы главы IV"),items:[[L("Kuchlanganlik","Напряжённость"),"E = F/q ; E = k|q|/(εr²)"],[L("Superpozitsiya","Суперпозиция"),"E = E₁ + E₂ + … (vektor)"],[L("Natijaviy modul","Модуль результирующей"),"E = √(E₁² + E₂² + 2E₁E₂cosα)"],[L("Zarra tezlanishi","Ускорение частицы"),"a = qE/m"]]},
 {k:"list",tag:L("Algoritm","Алгоритм"),h:L("Superpozitsiya masalasini yechish tartibi","Порядок решения задачи на суперпозицию"),items:[L("Chizma chizing: zaryadlar va berilgan nuqta.","Сделайте чертёж: заряды и данная точка."),L("Har bir zaryadning E vektorini chizing (+ dan chiqadi, − ga kiradi).","Изобразите вектор E каждого заряда (от + и к −)."),L("Har birining modulini E = k|q|/r² bilan toping.","Найдите модуль каждого по E = k|q|/r²."),L("Vektorlar orasidagi burchakni aniqlang va qo‘shing.","Определите угол между векторами и сложите их.")]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("Tomoni a bo‘lgan teng tomonli uchburchak uchlarida uchta bir xil q zaryad. Biror tomon o‘rtasida E = ?","В вершинах равностороннего треугольника со стороной a — три одинаковых заряда q. E в середине стороны?"),L("Tomon uchlaridagi ikki zaryad maydonlari bir-birini yo‘qotadi. Qolgan zaryadgacha masofa a√3/2: E = kq/(3a²/4) = 4kq/(3a²), tomonga tik va tashqariga yo‘nalgan.","Поля двух зарядов на концах стороны компенсируются. До третьего заряда расстояние a√3/2: E = kq/(3a²/4) = 4kq/(3a²), перпендикулярно стороне наружу.")],
  [L("3q va 16q zaryadlar: K nuqtagacha d va 2d, vektorlar tik. E = ?","Заряды 3q и 16q: до точки K расстояния d и 2d, векторы перпендикулярны. E = ?"),L("E₁ = k·3q/d² = 3E, E₂ = k·16q/(2d)² = 4E. E = √(9E² + 16E²) = 5E.","E₁ = k·3q/d² = 3E, E₂ = k·16q/(2d)² = 4E. E = √(9E² + 16E²) = 5E.")]]}
],
sims:[{type:"efield",title:L("Nol nuqtani toping","Найдите нулевую точку"),task:L("«Ikki +q» holatida zaryad birligini o‘zgartirmay, birinchi zaryad yoniga yana bitta +q qo‘shing va ularni ustma-ust qo‘ying (2q). E = 0 nuqta qayerga siljiydi? «+q va −4q» holatida esa nol nuqtani zaryadlar orasidan tashqarida qidiring.","В случае «Два +q» добавьте ещё один +q и наложите его на первый (2q). Куда сместится точка E = 0? В случае «+q и −4q» ищите нулевую точку снаружи, а не между зарядами."),pre:2}],
problems:[
 {tag:L("21-mashq · 2","Упр. 21 · 2"),text:L("{q1} nC va {q2} nC zaryadlar bir-biridan {d} cm masofada joylashgan. Ularni tutashtiruvchi kesmada maydon kuchlanganligi nolga teng bo‘lgan nuqta birinchi zaryaddan qancha masofada?","Заряды {q1} нКл и {q2} нКл находятся на расстоянии {d} см. На каком расстоянии от первого заряда на соединяющем их отрезке напряжённость равна нулю?"),
  v:{q1:16,q2:36,d:4},rnd:{q1:[1,49,1],q2:[1,49,1],d:[2,20,1]},calc:function(v){v.s=+Math.sqrt(v.q1/v.q2).toFixed(3);v.x=+(v.d*v.s/(1+v.s)).toFixed(2)},
  given:[["q₁","{q1} nC",""],["q₂","{q2} nC",""],["d","{d} cm",""]],find:"x",steps:["kq₁/x² = kq₂/(d − x)² ⇒ x/(d − x) = √(q₁/q₂) = {s}","x = d·{s}/(1 + {s}) ≈ {x} cm"],answer:"x ≈ {x} cm"},
 {tag:L("21-mashq · 3","Упр. 21 · 3"),text:L("Suvdagi (ε = 81) nuqtaviy zaryaddan {r} m masofada kuchlanganlik {E} N/C ga teng. Zaryad miqdorini aniqlang.","На расстоянии {r} м от точечного заряда в воде (ε = 81) напряжённость {E} Н/Кл. Найдите заряд."),
  v:{r:10,E:1},rnd:{r:[1,20,1],E:[1,10,1]},calc:function(v){v.q=+(v.E*81*v.r*v.r/9e9*1e7).toFixed(2)},
  given:[["r","{r} m",""],["E","{E} N/C",""],["ε","81",""]],find:"q",steps:["E = kq/(εr²) ⇒ q = Eεr²/k","q = {E}·81·{r}²/(9·10⁹) ≈ {q}·10⁻⁷ C"],answer:"q ≈ {q}·10⁻⁷ C"},
 {tag:L("21-mashq · 4","Упр. 21 · 4"),text:L("Elektron bir jinsli elektr maydon ta’sirida {a}·10¹³ m/s² tezlanish oldi. Maydon kuchlanganligini toping (mₑ = 9,1·10⁻³¹ kg, e = 1,6·10⁻¹⁹ C).","Электрон в однородном электрическом поле получил ускорение {a}·10¹³ м/с². Найдите напряжённость поля (mₑ = 9,1·10⁻³¹ кг, e = 1,6·10⁻¹⁹ Кл)."),
  v:{a:1.6},rnd:{a:[.5,9,.1]},calc:function(v){v.E=+(9.1e-31*v.a*1e13/1.6e-19).toFixed(1)},
  given:[["a","{a}·10¹³ m/s²",""]],find:"E",steps:["ma = eE ⇒ E = ma/e","E = 9,1·10⁻³¹·{a}·10¹³/(1,6·10⁻¹⁹) ≈ {E} V/m"],answer:"E ≈ {E} V/m"},
 {tag:L("Namuna 2","Пример 2"),text:L("Ikki zaryad hosil qilgan maydon kuchlanganliklari K nuqtada o‘zaro tik: E₁ = {a} kV/m, E₂ = {b} kV/m. Natijaviy E ni toping.","Напряжённости полей двух зарядов в точке K перпендикулярны: E₁ = {a} кВ/м, E₂ = {b} кВ/м. Найдите результирующую E."),
  v:{a:3,b:4},rnd:{a:[1,20,1],b:[1,20,1]},calc:function(v){v.E=+Math.sqrt(v.a*v.a+v.b*v.b).toFixed(2)},
  given:[["E₁","{a} kV/m",""],["E₂","{b} kV/m",""],["α","90°",""]],find:"E",steps:["E = √(E₁² + E₂²) = √({a}² + {b}²) ≈ {E} kV/m"],answer:"E ≈ {E} kV/m"},
 {tag:L("Mustaqil · 3","Самост. · 3"),text:L("Tomoni {a} cm bo‘lgan muntazam uchburchakning ikki uchida −{q} nC va +{q} nC zaryadlar. Uchinchi uchdagi E ni toping.","В двух вершинах правильного треугольника со стороной {a} см находятся заряды −{q} нКл и +{q} нКл. Найдите E в третьей вершине."),
  v:{a:10,q:4},rnd:{a:[5,20,1],q:[1,10,1]},calc:function(v){v.E1=+(9*v.q/Math.pow(v.a/100,2)/1000).toFixed(2)},
  given:[["a","{a} cm",""],["q","±{q} nC",""]],find:"E",steps:["E₁ = E₂ = kq/a² = {E1} kV/m",L("Vektorlar orasidagi burchak 120° ⇒ E = E₁ (teng tomonli uchburchak)","Угол между векторами 120° ⇒ E = E₁ (равносторонний треугольник)")],answer:"E = {E1} kV/m"}
],
games:[
 {type:"order",title:L("Yechish tartibi","Порядок решения"),rounds:[{q:L("Superpozitsiya masalasini qanday yechamiz?","Как решаем задачу на суперпозицию?"),items:[L("Zaryadlar va nuqtani chizish","Начертить заряды и точку"),L("Har bir E vektorini yo‘naltirish","Направить каждый вектор E"),L("E₁, E₂ modullarini hisoblash","Вычислить модули E₁, E₂"),L("Vektorlar orasidagi burchakni topish","Найти угол между векторами"),L("Vektorlarni qo‘shish","Сложить векторы")],why:""},
  {q:L("Nol nuqtani topish (bir xil ishorali zaryadlar)","Поиск нулевой точки (одноимённые заряды)"),items:[L("Nuqta zaryadlar orasida ekanini aniqlash","Понять, что точка между зарядами"),"kq₁/x² = kq₂/(d − x)²","x/(d − x) = √(q₁/q₂)",L("x ni hisoblash","Вычислить x")],why:""}]},
 {type:"match",title:L("Juftini top","Найди пару"),sub:L("Masala ↔ javob","Задача ↔ ответ"),pairs:[[L("16 nC va 36 nC, 4 cm. Nol nuqta","16 нКл и 36 нКл, 4 см. Нулевая точка"),L("1,6 cm","1,6 см")],["E₁ = 3E, E₂ = 4E, α = 90°","5E"],[L("Suvda, 10 m, 1 N/C","В воде, 10 м, 1 Н/Кл"),L("9·10⁻⁷ C","9·10⁻⁷ Кл")],[L("Elektron, a = 1,6·10¹³ m/s²","Электрон, a = 1,6·10¹³ м/с²"),L("91 V/m","91 В/м")],[L("Ikki bir xil zaryad o‘rtasi","Середина между двумя одинаковыми зарядами"),"E = 0"]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[
  [L("Nol nuqta kichik zaryadga yaqinroq yotadi.","Нулевая точка лежит ближе к меньшему заряду."),true,""],
  [L("Turli ishorali zaryadlar orasida E = 0 nuqta bor.","Между разноимёнными зарядами есть точка E = 0."),false,L("Ular orasida E vektorlari bir tomonga.","Между ними векторы E сонаправлены.")],
  [L("Musbat sharcha ip bilan o‘ngga og‘di ⇒ E o‘ngga yo‘nalgan.","Положительный шарик на нити отклонился вправо ⇒ E направлено вправо."),true,""],
  [L("Muhitda zarraga ta’sir kuchi F = qE.","В среде на частицу действует сила F = qE."),true,""]]}
],
test:[
 [L("16 nC va 36 nC orasi 4 cm. Nol nuqta birinchidan:","16 нКл и 36 нКл на расстоянии 4 см. Нулевая точка от первого:"),[L("1,6 cm","1,6 см"),L("2 cm","2 см"),L("2,4 cm","2,4 см"),L("1 cm","1 см")],""],
 [L("Teng tomonli uchburchak uchlarida 3 ta q. Markazda E =","Три заряда q в вершинах равностороннего треугольника. В центре E ="),["0","3kq/a²","kq/a²","√3·kq/a²"],""],
 [L("E₁ = 3E va E₂ = 4E tik. E =","E₁ = 3E и E₂ = 4E перпендикулярны. E ="),["5E","7E","E","12E"],""],
 [L("Elektronning maydondagi tezlanishi:","Ускорение электрона в поле:"),["a = eE/m","a = mE/e","a = eEm","a = E/(em)"],""],
 [L("Musbat sharcha vertikaldan o‘ngga og‘di. E yo‘nalishi:","Положительный шарик отклонился от вертикали вправо. Направление E:"),[L("o‘ngga","вправо"),L("chapga","влево"),L("yuqoriga","вверх"),L("pastga","вниз")],""]
]
});
})();
