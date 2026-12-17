/* Fizika 10 · 31-mavzu: Masalalar yechish (darslik, 95–97-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:31,page:95,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/K5TEyBcnmYQ","https://youtu.be/XiMXoSnjxf0"),
hook:{q:L("Yer sharining elektr sig‘imi qancha? Katta-ku — faradlab bo‘lsa kerak?","Какова электроёмкость земного шара? Он же огромный — наверное, фарады?"),
 a:L("Ajablanarli, lekin atigi <b>≈ 711 μF</b>! Yakkalangan shar sig‘imi C = R/k = 4πε₀R. R = 6400 km bo‘lsa ham, k = 9·10⁹ juda katta son. Bugungi superkondensatorlar esa bir necha ming faradga yetadi — Yerdan millionlab marta ko‘p!","Удивительно, но всего <b>≈ 711 мкФ</b>! Ёмкость уединённого шара C = R/k = 4πε₀R. Даже при R = 6400 км число k = 9·10⁹ огромно. А современные суперконденсаторы достигают тысяч фарад — в миллионы раз больше Земли!")},
goals:[L("Maydonda zaryadli zarra harakati: qU = Δ(mυ²/2)","Движение заряженной частицы в поле: qU = Δ(mυ²/2)"),L("Muallaq zarra: qE = mg","Взвешенная частица: qE = mg"),L("Sig‘im: C = ε₀εS/d, C<sub>shar</sub> = 4πε₀εR","Ёмкость: C = ε₀εS/d, C<sub>шара</sub> = 4πε₀εR")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Energetik formulalar","Энергетические формулы"),items:[[L("Ish va kuchlanish","Работа и напряжение"),"A = q(φ₁ − φ₂) = qU"],[L("Kinetik energiya teoremasi","Теорема о кинетической энергии"),"qU = mυ₂²/2 − mυ₁²/2"],[L("Shar potensiali","Потенциал шара"),"φ = kq/R = σR/ε₀"],[L("Sig‘imlar","Ёмкости"),"C = q/U ; C = ε₀εS/d ; C = 4πε₀εR"]]},
 {k:"reveal",tag:L("Namuna","Пример"),h:L("Darslikdagi namuna","Пример из учебника"),items:[
  [L("m = 10 g, q = 10 nC sharcha φ_A = 100 V nuqtadan φ_B = 0 nuqtaga ko‘chirilmoqda, υ_A = 2 cm/s. υ_B = ? (Maydon harakatga qarshi)","Шарик m = 10 г, q = 10 нКл переносят из точки φ_A = 100 В в точку φ_B = 0, υ_A = 2 см/с. υ_B = ? (поле тормозит)"),L("mυ_A²/2 − q(φ_A − φ_B) = mυ_B²/2 ⇒ υ_B = √(υ_A² − 2qU/m) = √(4·10⁻⁴ − 2·10⁻⁴) ≈ 1,4 cm/s.","mυ_A²/2 − q(φ_A − φ_B) = mυ_B²/2 ⇒ υ_B = √(υ_A² − 2qU/m) = √(4·10⁻⁴ − 2·10⁻⁴) ≈ 1,4 см/с.")],
  [L("Elektron 10 Mm/s dan 30 Mm/s gacha tezlashdi. U = ?","Электрон разогнался с 10 до 30 Мм/с. U = ?"),L("U = m(υ₂² − υ₁²)/(2e) = 9,1·10⁻³¹·8·10¹⁴/(3,2·10⁻¹⁹) ≈ 2275 V.","U = m(υ₂² − υ₁²)/(2e) = 9,1·10⁻³¹·8·10¹⁴/(3,2·10⁻¹⁹) ≈ 2275 В.")]]}
],
sims:[{type:"capac",title:L("Kondensator sig‘imi","Ёмкость конденсатора"),task:L("Qoplama yuzini 4 marta oshiring — sig‘im qanday o‘zgaradi? Qoplamalar orasini 2 marta kamaytiring. Qaysi dielektrik sig‘imni eng ko‘p oshiradi?","Увеличьте площадь пластин в 4 раза — как изменится ёмкость? Уменьшите зазор вдвое. Какой диэлектрик сильнее всего увеличивает ёмкость?"),S:200,d:1.5,U:100}],
problems:[
 {tag:L("25-mashq · 1","Упр. 25 · 1"),text:L("{q}·10⁻¹⁰ C zaryadli sovun pufakchasi gorizontal yassi kondensator maydonida muallaq turibdi. Pufakcha massasi {m} g, plastinkalar oralig‘i {d} cm. Potensiallar farqini toping (g = 10 m/s²).","Мыльный пузырь с зарядом {q}·10⁻¹⁰ Кл висит в поле горизонтального плоского конденсатора. Масса пузыря {m} г, зазор {d} см. Найдите разность потенциалов (g = 10 м/с²)."),
  v:{q:2.22,m:.01,d:5},rnd:{q:[1,5,.01],m:[.005,.05,.005],d:[2,10,1]},calc:function(v){v.U=+(v.m/1000*10*v.d/100/(v.q*1e-10)/1000).toFixed(2)},
  given:[["q","{q}·10⁻¹⁰ C",""],["m","{m} g",""],["d","{d} cm",""]],find:"U",steps:["qE = mg ; E = U/d ⇒ U = mgd/q","U = {m}·10⁻³·10·{d}·10⁻²/({q}·10⁻¹⁰) ≈ {U} kV"],answer:"U ≈ {U} kV"},
 {tag:L("25-mashq · 2","Упр. 25 · 2"),text:L("{p} V potensialgacha zaryadlangan sharcha zaryadining sirt zichligi {s}·10⁻⁷ C/m². Sharcha radiusini aniqlang.","Шарик заряжен до потенциала {p} В, поверхностная плотность заряда {s}·10⁻⁷ Кл/м². Найдите радиус шарика."),
  v:{p:792,s:3.33},rnd:{p:[200,2000,4],s:[1,9,.01]},calc:function(v){v.R=+(v.p*8.85e-12/(v.s*1e-7)*100).toFixed(2)},
  given:[["φ","{p} V",""],["σ","{s}·10⁻⁷ C/m²",""]],find:"R",steps:["φ = kq/R = σ·4πR²/(4πε₀R) = σR/ε₀","R = φε₀/σ = {p}·8,85·10⁻¹²/({s}·10⁻⁷) ≈ {R} cm"],answer:"R ≈ {R} cm"},
 {tag:L("25-mashq · 3","Упр. 25 · 3"),text:L("Elektron maydon ta’sirida tezligini {v1} Mm/s dan {v2} Mm/s gacha oshirdi. Potensiallar farqini toping (mₑ = 9,1·10⁻³¹ kg, e = 1,6·10⁻¹⁹ C).","Электрон под действием поля увеличил скорость с {v1} до {v2} Мм/с. Найдите разность потенциалов (mₑ = 9,1·10⁻³¹ кг, e = 1,6·10⁻¹⁹ Кл)."),
  v:{v1:10,v2:30},rnd:{v1:[1,20,1],v2:[21,50,1]},calc:function(v){v.U=Math.round(9.1e-31*(v.v2*v.v2-v.v1*v.v1)*1e12/3.2e-19)},
  given:[["υ₁","{v1} Mm/s",""],["υ₂","{v2} Mm/s",""]],find:"U",steps:["eU = m(υ₂² − υ₁²)/2 ⇒ U = m(υ₂² − υ₁²)/(2e)","U = 9,1·10⁻³¹·({v2}² − {v1}²)·10¹²/(3,2·10⁻¹⁹) ≈ {U} V"],answer:"U ≈ {U} V"},
 {tag:L("25-mashq · 4","Упр. 25 · 4"),text:L("Plastinkalari yuzi {S} m², orasidagi masofa {d} mm bo‘lgan yassi havo kondensatorining sig‘imini aniqlang.","Найдите ёмкость плоского воздушного конденсатора с площадью пластин {S} м² и зазором {d} мм."),
  v:{S:1,d:1.5},rnd:{S:[.1,2,.1],d:[.5,5,.5]},calc:function(v){v.C=+(8.85e-12*v.S/(v.d/1000)*1e9).toFixed(2)},
  given:[["S","{S} m²",""],["d","{d} mm",""]],find:"C",steps:["C = ε₀S/d = 8,85·10⁻¹²·{S}/({d}·10⁻³) ≈ {C} nF"],answer:"C ≈ {C} nF"},
 {tag:L("25-mashq · 5","Упр. 25 · 5"),text:L("Radiusi {R} km bo‘lgan shar (masalan, sayyora) sig‘imini toping.","Найдите ёмкость шара (например, планеты) радиусом {R} км."),
  v:{R:6400},rnd:{R:[1000,70000,100]},calc:function(v){v.C=+(v.R*1000/9e9*1e6).toFixed(1)},
  given:[["R","{R} km",""]],find:"C",steps:["C = 4πε₀R = R/k = {R}·10³/(9·10⁹) ≈ {C} μF"],answer:"C ≈ {C} μF"}
],
games:[
 {type:"match",title:L("Juftini top","Найди пару"),sub:L("Masala ↔ javob","Задача ↔ ответ"),pairs:[[L("Yer sig‘imi","Ёмкость Земли"),L("≈ 711 μF","≈ 711 мкФ")],[L("S = 1 m², d = 1,5 mm","S = 1 м², d = 1,5 мм"),L("≈ 5,9 nF","≈ 5,9 нФ")],[L("Elektron 10→30 Mm/s","Электрон 10→30 Мм/с"),L("≈ 2,3 kV","≈ 2,3 кВ")],[L("Muallaq zarra","Взвешенная частица"),"qU/d = mg"],[L("Shar potensiali","Потенциал шара"),"φ = σR/ε₀"]]},
 {type:"order",title:L("Kattadan kichikka","От большего к меньшему"),rounds:[{q:L("Sig‘imlarni kattadan kichikka tartiblang","Расположите ёмкости от большей к меньшей"),items:[L("Superkondensator (3000 F)","Суперконденсатор (3000 Ф)"),L("Elektrolit kondensator (1000 μF)","Электролитический (1000 мкФ)"),L("Yer shari (711 μF)","Земной шар (711 мкФ)"),L("Havo kondensatori 1 m², 1,5 mm (5,9 nF)","Воздушный 1 м², 1,5 мм (5,9 нФ)"),L("R = 10 cm shar (11 pF)","Шар R = 10 см (11 пФ)")],why:L("Yer — ulkan, lekin sig‘imi atigi ~0,7 mF!","Земля огромна, но её ёмкость всего ~0,7 мФ!")}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Maydon musbat zaryadni φ kamayadigan tomonga tezlashtiradi.","Поле разгоняет положительный заряд в сторону убывания φ."),true,""],[L("Elektron potensial kattaroq tomonga tezlashadi.","Электрон ускоряется в сторону большего потенциала."),true,L("Manfiy zaryad","Отрицательный заряд")],[L("Shar sig‘imi uning zaryadiga bog‘liq.","Ёмкость шара зависит от его заряда."),false,"C = 4πε₀εR"],[L("1 F — juda katta sig‘im.","1 Ф — очень большая ёмкость."),true,""]]}
],
test:[
 [L("Yer sharining elektr sig‘imi taxminan:","Электроёмкость Земли примерно:"),[L("711 μF","711 мкФ"),L("711 F","711 Ф"),L("7 pF","7 пФ"),L("71 kF","71 кФ")],""],
 [L("Yakkalangan shar sig‘imi:","Ёмкость уединённого шара:"),["C = 4πε₀εR","C = ε₀S/d","C = kR²","C = q·U"],""],
 [L("Zarraning maydondagi tezlanishi uchun energetik tenglama:","Энергетическое уравнение для частицы в поле:"),["qU = Δ(mυ²/2)","qU = mυ","qE = mυ²","U = qm"],""],
 [L("Muallaq turgan zarra uchun:","Для взвешенной частицы:"),["qE = mg","qE = 0","mg = 0","qU = mg"],""],
 [L("S = 1 m², d = 1,5 mm, havo. C ≈","S = 1 м², d = 1,5 мм, воздух. C ≈"),[L("5,9 nF","5,9 нФ"),L("5,9 μF","5,9 мкФ"),L("1,3 pF","1,3 пФ"),L("59 F","59 Ф")],""]
]
});
})();
