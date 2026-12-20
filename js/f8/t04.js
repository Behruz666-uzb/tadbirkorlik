/* Fizika 8 · 4-mavzu: Masalalar yechish (Kulon qonuni) (darslik, 15–17-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:4,page:15,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/pT0qq0ptxx8","https://youtu.be/4RDzDLeYPxo"),
hook:{q:L("Ikki bir xil metall sharcha tekkizilib, keyin ajratilsa, zaryadlar qanday taqsimlanadi?","Как распределятся заряды, если два одинаковых металлических шарика соприкоснуть и развести?"),
 a:L("Bir xil sharchalarda umumiy zaryad <b>teng ikkiga</b> bo‘linadi: q′ = (q₁ + q₂)/2. Ishoralar hisobga olinadi! Masalan, +20 μC va −8 μC → har biri +6 μC.","У одинаковых шариков общий заряд делится <b>поровну</b>: q′ = (q₁ + q₂)/2. Знаки учитываются! Например, +20 мкКл и −8 мкКл → по +6 мкКл.")},
goals:[L("Kulon qonuni bo‘yicha kuch, zaryad va masofani topish","Нахождение силы, заряда и расстояния по закону Кулона"),L("Ortiqcha elektronlar sonini hisoblash","Расчёт числа избыточных электронов"),L("Tegishda zaryadlarning taqsimlanishi","Распределение зарядов при касании")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Kulon qonuni","Закон Кулона"),"F = k|q₁||q₂|/r²",""],[L("Zaryad (q₁ = q₂)","Заряд (q₁ = q₂)"),"q = r√(F/k)",""],[L("Masofa","Расстояние"),"r = √(k|q₁||q₂|/F)",""],[L("Elektronlar soni","Число электронов"),"N = |q|/e",""]],
  p:L("k = 9·10⁹ N·m²/C²; e = 1,6·10⁻¹⁹ C. Prefikslar: 1 mC = 10⁻³ C, 1 μC = 10⁻⁶ C, 1 nC = 10⁻⁹ C, 1 pC = 10⁻¹² C; 1 cm = 10⁻² m.","k = 9·10⁹ Н·м²/Кл²; e = 1,6·10⁻¹⁹ Кл. Приставки: 1 мКл = 10⁻³ Кл, 1 мкКл = 10⁻⁶ Кл, 1 нКл = 10⁻⁹ Кл, 1 пКл = 10⁻¹² Кл; 1 см = 10⁻² м.")},
 {k:"formula",tag:L("Tegish qoidasi","Правило касания"),h:L("Bir xil sharlar","Одинаковые шары"),f:"q′ = (q₁ + q₂ + … + q<sub>n</sub>)/n",vars:[["q′",L("tegishdan keyin har bir sharcha zaryadi","заряд каждого шарика после касания"),"C"],["n",L("tegishgan bir xil sharchalar soni","число соприкоснувшихся одинаковых шариков"),""]],
  p:L("Zaryadning saqlanish qonuni: yopiq sistemadagi zaryadlarning algebraik yig‘indisi o‘zgarmaydi. Ishorani unutmang!","Закон сохранения заряда: алгебраическая сумма зарядов в замкнутой системе не меняется. Не забывайте про знак!")},
 {k:"list",tag:L("Yechish tartibi","Порядок решения"),h:L("Qadamlar","Шаги"),items:[L("«Berilgan»ga yozing, birliklarni XBSga o‘tkazing.","Запишите «Дано», переведите единицы в СИ."),L("Zaryadlarning ishorasidan kuch yo‘nalishini aniqlang (tortish/itarish).","По знакам зарядов определите направление силы (притяжение/отталкивание)."),L("Kerakli formulani yozib, noma’lumni ifodalang.","Запишите формулу и выразите неизвестное."),L("Hisoblang va javobni tekshiring (birlik, tartib).","Вычислите и проверьте ответ (единицы, порядок величины).")]},
 {k:"fact",tag:L("Nisbatlar usuli","Метод отношений"),h:L("Hisoblashsiz javob","Ответ без вычислений"),p:L("«Necha marta o‘zgaradi?» savolida formulalarni bo‘lib yuboring: F₂/F₁ = (q₁′q₂′/q₁q₂)·(r₁/r₂)². Masalan, masofa 20 cm ga oshirilganda kuch 9 marta kamaysa: (r + 20)/r = 3 ⇒ r = 10 cm.","В вопросах «во сколько раз изменится?» делите формулы: F₂/F₁ = (q₁′q₂′/q₁q₂)·(r₁/r₂)². Например, если при увеличении расстояния на 20 см сила уменьшилась в 9 раз: (r + 20)/r = 3 ⇒ r = 10 см.")}
],
sims:[{type:"coulomb",title:L("Javobingizni tekshiring","Проверьте ответ"),task:L("Masaladagi zaryadlar va masofani qo‘yib, kuchni tekshiring. Masalan: q₁ = q₂ = 1 nC, r = 3 cm → F = ?","Задайте заряды и расстояние из задачи и проверьте силу. Например: q₁ = q₂ = 1 нКл, r = 3 см → F = ?"),q1:1,q2:1,r:3}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Bir xil manfiy zaryadli ikki metall sharcha {r} cm masofada {F} μN kuch bilan ta’sirlashmoqda. Har bir sharchada nechta ortiqcha elektron bor?","Два одинаковых отрицательно заряженных шарика на расстоянии {r} см взаимодействуют с силой {F} мкН. Сколько избыточных электронов на каждом?"),
  v:{r:8,F:14.4},rnd:{r:[2,30,1],F:[1,40,.4]},calc:function(v){var q=v.r/100*Math.sqrt(v.F*1e-6/9e9);v.q=+(q*1e9).toPrecision(3);v.N=+(q/1.6e-19/1e10).toPrecision(3)},
  given:[["r","{r} cm",""],["F","{F} μN",""]],find:"N",steps:["q = r√(F/k) = {r}·10⁻²·√({F}·10⁻⁶/9·10⁹) ≈ {q}·10⁻⁹ C","N = q/e ≈ {N}·10¹⁰"],answer:"N ≈ {N}·10¹⁰"},
 {tag:L("2-masala","Задача 2"),text:L("Zaryadlari q₁ = q₂ = {q} nC bo‘lgan nuqtaviy zaryadlar {r} cm masofada turibdi. Birining yarim zaryadi ikkinchisiga o‘tkazilsa, kuch qanday o‘zgaradi?","Точечные заряды q₁ = q₂ = {q} нКл находятся на расстоянии {r} см. Как изменится сила, если половину заряда одного перенести на другой?"),
  v:{q:8,r:4},rnd:{q:[2,20,2],r:[2,20,1]},calc:function(v){v.F1=+(90*v.q*v.q/(v.r*v.r)).toPrecision(3);v.F2=+(90*v.q*v.q*.75/(v.r*v.r)).toPrecision(3);v.d=+(v.F1-v.F2).toPrecision(3)},
  given:[["q₁ = q₂","{q} nC",""],["r","{r} cm",""]],find:"ΔF",steps:["F₁ = kq²/r² = {F1} μN","q₁′ = q/2, q₂′ = 3q/2 ⇒ F₂ = k·(3q²/4)/r² = {F2} μN","ΔF = F₁ − F₂ = {d} μN"],answer:L("{d} μN ga kamayadi","уменьшится на {d} мкН")},
 {tag:L("4-mashq · 1","Упр. 4 · 1"),text:L("Massalari {m} g bo‘lgan ikki bir xil sharcha vakuumda turibdi. Gravitatsion tortishishni muvozanatlash uchun har biriga qanday zaryad berish kerak?","Два одинаковых шарика массой {m} г находятся в вакууме. Какой одинаковый заряд нужно сообщить каждому, чтобы уравновесить гравитационное притяжение?"),
  v:{m:60},rnd:{m:[10,200,10]},calc:function(v){v.q=+(v.m/1000*Math.sqrt(6.67e-11/9e9)*1e12).toPrecision(3)},
  given:[["m","{m} g",""],["G","6,67·10⁻¹¹ N·m²/kg²",""]],find:"q",steps:["kq²/r² = Gm²/r² ⇒ q = m√(G/k)","q = {m}·10⁻³·√(6,67·10⁻¹¹/9·10⁹) ≈ {q}·10⁻¹² C"],answer:"q ≈ {q} pC"},
 {tag:L("4-mashq · 3","Упр. 4 · 3"),text:L("Uchta bir xil metall sharning biri +{a} μC, ikkinchisi −{b} μC, uchinchisi zaryadsiz. Ular birga tekkizildi. Har biri qanday zaryad oladi?","Три одинаковых металлических шара: первый +{a} мкКл, второй −{b} мкКл, третий не заряжен. Их соприкоснули. Какой заряд у каждого?"),
  v:{a:20,b:8},rnd:{a:[3,60,3],b:[3,30,3]},calc:function(v){v.q=+((v.a-v.b)/3).toFixed(2)},
  given:[["q₁","+{a} μC",""],["q₂","−{b} μC",""],["q₃","0",""]],find:"q′",steps:["q′ = (q₁ + q₂ + q₃)/3 = ({a} − {b} + 0)/3 = {q} μC"],answer:"q′ = {q} μC"},
 {tag:L("4-mashq · 5","Упр. 4 · 5"),text:L("Ikki nuqtaviy zaryad orasidagi masofa {d} cm ga orttirilganda kuch {n} marta kamaydi. Dastlabki masofa qanday bo‘lgan?","При увеличении расстояния между двумя точечными зарядами на {d} см сила уменьшилась в {n} раз. Каким было начальное расстояние?"),
  v:{d:20,n:9},rnd:{d:[5,60,5]},calc:function(v){var k=Math.sqrt(v.n);v.k=+k.toFixed(2);v.r=+(v.d/(k-1)).toFixed(2)},
  given:[["Δr","{d} cm",""],["F₁/F₂","{n}",""]],find:"r",steps:["F₁/F₂ = (r + Δr)²/r² = {n} ⇒ (r + Δr)/r = √{n} = {k}","r = Δr/({k} − 1) = {r} cm"],answer:"r = {r} cm"},
 {tag:L("4-mashq · 7","Упр. 4 · 7"),text:L("Bir-biridan {r} cm masofada turgan, har biri {q} nC dan bo‘lgan ikki zaryad qanday kuch bilan ta’sirlashadi?","С какой силой взаимодействуют два заряда по {q} нКл на расстоянии {r} см?"),
  v:{r:3,q:1},rnd:{r:[1,20,1],q:[1,10,1]},calc:function(v){v.F=+(90*v.q*v.q/(v.r*v.r)).toPrecision(3)},
  given:[["q₁ = q₂","{q} nC",""],["r","{r} cm",""]],find:"F",steps:["F = kq²/r² = 9·10⁹·({q}·10⁻⁹)²/({r}·10⁻²)² = {F}·10⁻⁶ N"],answer:"F = {F} μN"}
],
games:[
 {type:"formula",title:L("Formulani yig‘","Собери формулу"),qs:[{q:L("Elektronlar soni","Число электронов"),f:"N = {?}",opts:["|q|/e","q·e","e/q","q + e"],why:""},{q:L("Tegishdan keyin (2 shar)","После касания (2 шара)"),f:"q′ = {?}",opts:["(q₁ + q₂)/2","q₁·q₂","(q₁ − q₂)","2(q₁ + q₂)"],why:""},{q:L("Kuchlar tengligi","Равенство сил"),f:"kq²/r² = {?}",opts:["Gm²/r²","mg","ma","Gm/r"],why:""}]},
 {type:"match",title:L("Prefiks ↔ qiymat","Приставка ↔ значение"),pairs:[["1 mC","10⁻³ C"],["1 μC","10⁻⁶ C"],["1 nC","10⁻⁹ C"],["1 pC","10⁻¹² C"],["1 cm","10⁻² m"]]},
 {type:"updown",title:L("Nisbatlar","Отношения"),sub:"F₂/F₁",qs:[[L("Sharlar (2q va 10q) tekkizilib qaytarildi. Kuch…","Шарики (2q и 10q) соприкоснули и вернули. Сила…"),"up",L("6q·6q/20q² = 1,8 marta","6q·6q/20q² = 1,8 раза")],[L("+q va −q sharlar tekkizilib qaytarildi. Kuch…","Шарики +q и −q соприкоснули и вернули. Сила…"),"down",L("nolga tushadi","станет нулевой")],[L("Bir xil +q va +q tekkizildi. Kuch…","Одинаковые +q и +q соприкоснули. Сила…"),"same",""]]}
],
test:[
 [L("+20 μC va −8 μC zaryadli bir xil sharlar tekkizildi. Har biri:","Одинаковые шары +20 мкКл и −8 мкКл соприкоснули. У каждого:"),["+6 μC","+14 μC","+12 μC","−6 μC"],""],
 [L("1 nC necha C?","1 нКл — это сколько Кл?"),["10⁻⁹ C","10⁻⁶ C","10⁻³ C","10⁻¹² C"],""],
 [L("−3,2 nC zaryadda nechta ortiqcha elektron bor?","Сколько избыточных электронов в заряде −3,2 нКл?"),["2·10¹⁰","2·10⁹","5·10¹⁰","3,2·10¹⁹"],""],
 [L("1 nC va 1 nC, r = 3 cm. F =","1 нКл и 1 нКл, r = 3 см. F ="),[L("10 μN","10 мкН"),L("1 μN","1 мкН"),L("3 μN","3 мкН"),L("90 μN","90 мкН")],""],
 [L("Masofa 20 cm ga ortib, kuch 9 marta kamaydi. r₀ =","Расстояние увеличили на 20 см, сила уменьшилась в 9 раз. r₀ ="),["10 cm","20 cm","5 cm","40 cm"],""],
 [L("Zaryadning saqlanish qonuni:","Закон сохранения заряда:"),[L("yopiq sistemada zaryadlar yig‘indisi o‘zgarmaydi","в замкнутой системе сумма зарядов не меняется"),L("zaryad har doim musbat","заряд всегда положителен"),L("zaryadlar teng bo‘ladi","заряды всегда равны"),L("zaryad yo‘q bo‘lishi mumkin","заряд может исчезнуть")],""]
]});
})();
