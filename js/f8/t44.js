/* Fizika 8 · 44-mavzu: Masalalar yechish (elektroliz) (darslik, 125–126-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:44,page:125,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/zNED14Oe7zA","https://youtu.be/a5mlywkKBO4"),
hook:{q:L("Yuzi 25 cm² temir qoshiqni 0,08 mm qalinlikda kumush bilan qoplash kerak. Massani qanday topamiz?","Железную ложку площадью 25 см² нужно покрыть серебром толщиной 0,08 мм. Как найти массу?"),
 a:L("Qatlam — yupqa «plastinka»: V = S·h, m = ρV = ρSh = 10 500 · 2,5·10⁻³ · 8·10⁻⁵ = <b>2,1 g</b>. So‘ng q = m/k ≈ <b>1878 C</b>.","Слой — тонкая «пластина»: V = S·h, m = ρV = ρSh = 10 500 · 2,5·10⁻³ · 8·10⁻⁵ = <b>2,1 г</b>. Затем q = m/k ≈ <b>1878 Кл</b>.")},
goals:[L("Faradey qonunlarini qo‘llash","Применять законы Фарадея"),L("Qatlam qalinligi bo‘yicha massani topish (m = ρSh)","Находить массу по толщине слоя (m = ρSh)"),L("Energiya va quvvat bilan bog‘langan masalalar","Решать задачи с энергией и мощностью")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Formulalar","Формулы"),items:[[L("I qonun","I закон"),"m = kq = kIt",""],[L("II qonun","II закон"),"k = A/(FZ)",""],[L("Qatlam massasi","Масса слоя"),"m = ρV = ρSh",""],[L("Quvvat orqali","Через мощность"),"I = P/U;  q = A/U",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("1. Qoshiq: S = 25 cm², h = 0,08 mm, kumush (ρ = 10,5 g/cm³, k = 1,118 mg/C). q = ?","1. Ложка: S = 25 см², h = 0,08 мм, серебро (ρ = 10,5 г/см³, k = 1,118 мг/Кл). q = ?"),L("m = ρSh = 10,5·25·0,008 = 2,1 g; q = m/k = 2100/1,118 ≈ <b>1878 C</b>.","m = ρSh = 10,5·25·0,008 = 2,1 г; q = m/k = 2100/1,118 ≈ <b>1878 Кл</b>.")],[L("2. Qurilma: 42 V, 10 kW, 2 soat, mis. m = ?","2. Установка: 42 В, 10 кВт, 2 ч, медь. m = ?"),L("I = P/U ≈ 238 A; q = It ≈ 1,71·10⁶ C; m = kq = 0,329·10⁻⁶·1,71·10⁶ ≈ <b>0,56 kg</b>.","I = P/U ≈ 238 А; q = It ≈ 1,71·10⁶ Кл; m = kq = 0,329·10⁻⁶·1,71·10⁶ ≈ <b>0,56 кг</b>.")]]},
 {k:"list",tag:L("Maslahat","Совет"),h:L("Birliklar","Единицы"),items:[L("k ni mg/C da olsangiz, massa mg da chiqadi.","Если брать k в мг/Кл, масса получится в мг."),L("Yuzani cm² da, qalinlikni cm da, zichlikni g/cm³ da olsangiz, massa grammda chiqadi.","Площадь в см², толщина в см, плотность в г/см³ — масса в граммах."),L("Vaqtni sekundga o‘tkazishni unutmang!","Не забудьте перевести время в секунды!")]}
],
sims:[{type:"electro",title:L("Kumushlash","Серебрение"),task:L("Kumushni tanlang. 100 mg kumush ajralishi uchun qancha vaqt kerak? Avval m = kIt bilan hisoblang, so‘ng tekshiring.","Выберите серебро. Сколько времени нужно, чтобы выделилось 100 мг? Сначала рассчитайте по m = kIt, затем проверьте."),mode:1,metal:1}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Yuzi {S} cm² qoshiqni {h} mm qalinlikda kumush bilan qoplash uchun qancha zaryad kerak? (ρ = 10,5 g/cm³, k = 1,118 mg/C)","Какой заряд нужен, чтобы покрыть ложку площадью {S} см² слоем серебра {h} мм? (ρ = 10,5 г/см³, k = 1,118 мг/Кл)"),
  v:{S:25,h:.08},rnd:{S:[10,60,5],h:[.02,.1,.01]},calc:function(v){v.m=+(10.5*v.S*v.h/10).toFixed(3);v.q=Math.round(v.m*1000/1.118)},given:[["S","{S} cm²",""],["h","{h} mm",""],["ρ","10,5 g/cm³",""],["k","1,118 mg/C",""]],find:"q",steps:["m = ρSh = 10,5 · {S} · {h}/10 = {m} g","q = m/k = {m}000 / 1,118 ≈ {q} C"],answer:"q ≈ {q} C"},
 {tag:L("2-masala","Задача 2"),text:L("{U} V, {P} kW li qurilmada {h} soatda qancha mis yig‘iladi? (k = 0,329 mg/C)","Сколько меди выделится за {h} ч в установке {U} В, {P} кВт? (k = 0,329 мг/Кл)"),
  v:{U:42,P:10,h:2},rnd:{U:[12,60,6],P:[1,20,1],h:[1,8,1]},calc:function(v){v.I=+(v.P*1000/v.U).toFixed(1);v.q=Math.round(v.I*v.h*3600);v.m=+(.329e-3*v.q/1000).toFixed(3)},given:[["U","{U} V",""],["P","{P} kW",""],["t","{h} h",""]],find:"m",steps:["I = P/U = {P}000 / {U} = {I} A","q = It = {q} C","m = kq = 0,329·10⁻⁶ · {q} = {m} kg"],answer:"m ≈ {m} kg"},
 {tag:L("Hisob","Расчёт"),text:L("Mis kuporosi eritmasida kuchlanish {U} V. Tok {A} kJ foydali ish bajardi. Qancha mis ajraldi?","Напряжение на растворе медного купороса {U} В. Ток совершил {A} кДж полезной работы. Сколько меди выделилось?"),
  v:{U:24,A:192},rnd:{U:[6,48,6],A:[48,480,48]},calc:function(v){v.q=Math.round(v.A*1000/v.U);v.m=+(.329*v.q/1000).toFixed(2)},given:[["U","{U} V",""],["A","{A} kJ",""]],find:"m",steps:["q = A/U = {A}000 / {U} = {q} C","m = kq = 0,329 · {q} = {m} g"],answer:"m ≈ {m} g"},
 {tag:L("Hisob","Расчёт"),text:L("Yuzi {S} cm² buyum {h} soat nikellandi, tok {I} A. Nikel qatlami qalinligi? (k = 0,3 mg/C, ρ = 8,9 g/cm³)","Изделие площадью {S} см² никелировали {h} ч при токе {I} А. Толщина слоя никеля? (k = 0,3 мг/Кл, ρ = 8,9 г/см³)"),
  v:{S:300,h:2,I:17.8},rnd:{S:[50,400,50],h:[1,4,1],I:[2,20,2]},calc:function(v){v.m=+(.3*v.I*v.h*3600/1000).toFixed(2);v.d=+(v.m/(8.9*v.S)*10).toFixed(3)},given:[["S","{S} cm²",""],["t","{h} h",""],["I","{I} A",""]],find:"h<sub>q</sub>",steps:["m = kIt = 0,3 · {I} · {h}·3600 = {m} g","h = m/(ρS) = {m} / (8,9 · {S}) cm = {d} mm"],answer:"h ≈ {d} mm"}
],
games:[
 {type:"order",title:L("Qoplama masalasi","Задача на покрытие"),rounds:[{q:L("Zaryadni topish tartibi","Порядок нахождения заряда"),items:["V = S·h","m = ρV","q = m/k","t = q/I"],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Qatlam massasi m = ρSh.","Масса слоя m = ρSh."),true,""],[L("Quvvat orqali tok: I = P·U.","Ток через мощность: I = P·U."),false,"I = P/U"]]}
],
test:[
 [L("m = 2,1 g, k = 1,05 mg/C. q = ?","m = 2,1 г, k = 1,05 мг/Кл. q = ?"),[L("2000 C","2000 Кл"),L("2,2 C","2,2 Кл"),L("200 C","200 Кл"),L("0,5 C","0,5 Кл")],""],
 [L("10 A tok 0,5 min da 0,1 g mis ajratdi. k = ?","Ток 10 А за 0,5 мин выделил 0,1 г меди. k = ?"),[L("0,33·10⁻⁶ kg/C","0,33·10⁻⁶ кг/Кл"),L("0,44·10⁻⁶ kg/C","0,44·10⁻⁶ кг/Кл"),L("0,50·10⁻⁶ kg/C","0,50·10⁻⁶ кг/Кл"),L("0,40·10⁻⁶ kg/C","0,40·10⁻⁶ кг/Кл")],""],
 [L("Nikellash 50 min, 0,09 g nikel (k = 0,3 mg/C). I = ?","Никелирование 50 мин, 0,09 г никеля (k = 0,3 мг/Кл). I = ?"),[L("0,1 A","0,1 А"),L("0,3 A","0,3 А"),L("1 A","1 А"),L("0,2 A","0,2 А")],""]
]});
})();
