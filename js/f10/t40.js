/* Fizika 10 · 40-mavzu: Masalalar yechish (darslik, 128–129-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:40,page:128,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/zNED14Oe7zA","https://youtu.be/IxC9dgYoh9Q"),
hook:{q:L("Kumush qoshiq aslida kumushdanmi? Uni 0,08 mm kumush bilan qoplash uchun qancha elektr kerak?","Серебряная ложка — действительно из серебра? Сколько электричества нужно, чтобы покрыть её слоем серебра 0,08 мм?"),
 a:L("Ko‘p «kumush» buyumlar aslida mis yoki po‘latdan, ustiga elektroliz bilan yupqa kumush yugurtirilgan. 25 cm² sirt uchun bor-yo‘g‘i ≈ 1900 C zaryad kerak — 1 A tok bilan yarim soatcha. Hisob Faradey qonuniga asoslanadi: <span class=\"fx\">ρSd = kq</span>.","Многие «серебряные» вещи на самом деле из меди или стали, покрытые тонким слоем серебра методом электролиза. Для поверхности 25 см² нужен всего ≈ 1900 Кл — около получаса при токе 1 А. Расчёт основан на законе Фарадея: <span class=\"fx\">ρSd = kq</span>.")},
goals:[L("Qoplama qalinligi, yuzasi va massasi","Толщина, площадь и масса покрытия"),L("Energiya va quvvat orqali elektroliz: A = qU = Pt","Электролиз через энергию и мощность: A = qU = Pt"),L("Elektrokimyoviy ekvivalentni hisoblash","Вычисление электрохимического эквивалента")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy bog‘lanishlar","Основные связи"),items:[[L("Faradey qonuni","Закон Фарадея"),"m = kIt = MIt/(Fn)"],[L("Qatlam massasi","Масса слоя"),"m = ρV = ρSd"],[L("Energiya orqali","Через энергию"),"q = A/U = Pt/U"],[L("Ekvivalent","Эквивалент"),"k = M/(Fn)"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("S = 25 cm² qoshiqni d = 0,08 mm kumush bilan qoplash uchun zaryad? (ρ = 10,5·10³ kg/m³, k = 1,118·10⁻⁶ kg/C)","Заряд для покрытия ложки S = 25 см² слоем серебра d = 0,08 мм? (ρ = 10,5·10³ кг/м³, k = 1,118·10⁻⁶ кг/Кл)"),L("q = ρSd/k = 10,5·10³·2,5·10⁻³·8·10⁻⁵/(1,118·10⁻⁶) ≈ 1878 C.","q = ρSd/k = 10,5·10³·2,5·10⁻³·8·10⁻⁵/(1,118·10⁻⁶) ≈ 1878 Кл.")],
  [L("U = 42 V, P = 10 kW qurilmada 2 soatda qancha mis yig‘iladi?","Сколько меди соберётся за 2 ч в установке U = 42 В, P = 10 кВт?"),L("q = Pt/U ⇒ m = kPt/U = 0,329·10⁻⁶·10⁴·7200/42 ≈ 0,564 kg.","q = Pt/U ⇒ m = kPt/U = 0,329·10⁻⁶·10⁴·7200/42 ≈ 0,564 кг.")]]}
],
sims:[{type:"electro",title:L("Galvanik vanna","Гальваническая ванна"),task:L("Kumushni tanlang. Qancha vaqtda 100 mg kumush ajraladi? Javobni Faradey qonuni bilan oldindan hisoblang, keyin simulyatorda tekshiring.","Выберите серебро. За какое время выделится 100 мг серебра? Сначала рассчитайте по закону Фарадея, затем проверьте на симуляторе."),mode:1,metal:1,U:6}],
problems:[
 {tag:L("Namuna 1","Пример 1"),text:L("Sirt yuzi {S} cm² bo‘lgan qoshiqni qalinligi {d} mm kumush bilan qoplash uchun qancha zaryad kerak (ρ = 10,5·10³ kg/m³, k = 1,118·10⁻⁶ kg/C)?","Какой заряд нужен, чтобы покрыть ложку площадью {S} см² слоем серебра толщиной {d} мм (ρ = 10,5·10³ кг/м³, k = 1,118·10⁻⁶ кг/Кл)?"),
  v:{S:25,d:.08},rnd:{S:[10,100,5],d:[.01,.2,.01]},calc:function(v){v.m=+(10500*v.S*1e-4*v.d*1e-3*1000).toFixed(3);v.q=Math.round(10500*v.S*1e-4*v.d*1e-3/1.118e-6)},
  given:[["S","{S} cm²",""],["d","{d} mm",""]],find:"q",steps:["m = ρSd ≈ {m} g","q = m/k ≈ {q} C"],answer:"q ≈ {q} C"},
 {tag:L("32-mashq · 2","Упр. 32 · 2"),text:L("{U} V kuchlanishga mo‘ljallangan {P} kW quvvatli qurilmada {t} soatda qancha kumush yig‘iladi (k = 1,118·10⁻⁶ kg/C)?","Сколько серебра соберётся за {t} ч в установке мощностью {P} кВт при напряжении {U} В (k = 1,118·10⁻⁶ кг/Кл)?"),
  v:{U:12,P:6,t:2},rnd:{U:[6,48,6],P:[1,20,1],t:[1,8,1]},calc:function(v){v.I=+(v.P*1000/v.U).toFixed(1);v.m=+(1.118e-6*v.P*1000/v.U*v.t*3600).toFixed(3)},
  given:[["U","{U} V",""],["P","{P} kW",""],["t","{t} h",""]],find:"m",steps:["I = P/U = {I} A","m = kIt = 1,118·10⁻⁶·{I}·{t}·3600 ≈ {m} kg"],answer:"m ≈ {m} kg"},
 {tag:L("32-mashq · 3","Упр. 32 · 3"),text:L("Nikellashda {t} soat davomida {I} A tok o‘tdi, qatlam qalinligi {d} mm. Qoplangan yuza qancha (ρ = 8900 kg/m³, k = 0,304·10⁻⁶ kg/C)?","При никелировании {t} ч шёл ток {I} А, толщина слоя {d} мм. Какова площадь покрытия (ρ = 8900 кг/м³, k = 0,304·10⁻⁶ кг/Кл)?"),
  v:{t:3,I:5,d:.1},rnd:{t:[1,6,1],I:[1,10,1],d:[.05,.3,.05]},calc:function(v){v.m=+(.304e-6*v.I*v.t*3600*1000).toFixed(2);v.S=Math.round(.304e-6*v.I*v.t*3600/(8900*v.d*1e-3)*1e4)},
  given:[["t","{t} h",""],["I","{I} A",""],["d","{d} mm",""]],find:"S",steps:["m = kIt ≈ {m} g","S = m/(ρd) ≈ {S} cm²"],answer:"S ≈ {S} cm²"},
 {tag:L("32-mashq · 1","Упр. 32 · 1"),text:L("{t} soat davom etgan elektrolizda katodda {m} mg nikel yig‘ildi. Tok kuchi qanday bo‘lgan (k = 0,304·10⁻⁶ kg/C)?","За {t} ч электролиза на катоде собралось {m} мг никеля. Какой был ток (k = 0,304·10⁻⁶ кг/Кл)?"),
  v:{t:2,m:20},rnd:{t:[1,10,1],m:[5,100,5]},calc:function(v){v.I=+(v.m*1e-6/(.304e-6*v.t*3600)*1000).toFixed(2)},
  given:[["t","{t} h",""],["m","{m} mg",""]],find:"I",steps:["I = m/(kt) = {m}·10⁻⁶/(0,304·10⁻⁶·{t}·3600) ≈ {I} mA"],answer:"I ≈ {I} mA"},
 {tag:L("32-mashq · 5","Упр. 32 · 5"),text:L("Misning (M = 63,5 g/mol, n = 2) elektrokimyoviy ekvivalentini aniqlang. {q} C zaryad o‘tganda qancha mis ajraladi?","Определите электрохимический эквивалент меди (M = 63,5 г/моль, n = 2). Сколько меди выделится при заряде {q} Кл?"),
  v:{q:12.5},rnd:{q:[1,100,.5]},calc:function(v){v.k=+(.0635/(96500*2)*1e7).toFixed(2);v.m=+(.0635/(96500*2)*v.q*1e6).toFixed(2)},
  given:[["M","63,5 g/mol",""],["n","2",""],["q","{q} C",""]],find:"k, m",steps:["k = M/(Fn) = 0,0635/(96500·2) ≈ {k}·10⁻⁷ kg/C","m = kq ≈ {m} mg"],answer:"k ≈ {k}·10⁻⁷ kg/C; m ≈ {m} mg"}
],
games:[
 {type:"match",title:L("Juftini top","Найди пару"),sub:L("Masala ↔ javob","Задача ↔ ответ"),pairs:[[L("Kumush, 25 cm², 0,08 mm","Серебро, 25 см², 0,08 мм"),L("≈ 1878 C","≈ 1878 Кл")],[L("Mis, 42 V, 10 kW, 2 soat","Медь, 42 В, 10 кВт, 2 ч"),L("≈ 0,564 kg","≈ 0,564 кг")],[L("Nikel, 15 A, 20 min","Никель, 15 А, 20 мин"),L("≈ 5,47 g","≈ 5,47 г")],[L("Mis, 12,5 C","Медь, 12,5 Кл"),L("≈ 4,1 mg","≈ 4,1 мг")],[L("k (mis)","k (медь)"),L("3,29·10⁻⁷ kg/C","3,29·10⁻⁷ кг/Кл")]]},
 {type:"order",title:L("Yechish tartibi","Порядок решения"),rounds:[{q:L("Qoplama uchun zaryadni topish","Найти заряд для покрытия"),items:[L("Qatlam hajmi V = Sd","Объём слоя V = Sd"),L("Massa m = ρV","Масса m = ρV"),L("Zaryad q = m/k","Заряд q = m/k"),L("Vaqt t = q/I","Время t = q/I")],why:""},{q:L("Quvvat berilganda","Если дана мощность"),items:[L("Tok I = P/U","Ток I = P/U"),L("Zaryad q = It","Заряд q = It"),L("Massa m = kq","Масса m = kq")],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Bir xil zaryadda kumush misdan ko‘p ajraladi.","При одном заряде серебра выделяется больше, чем меди."),true,L("k(Ag) > k(Cu)","k(Ag) > k(Cu)")],[L("Elektroliz energiyasi A = qU.","Энергия электролиза A = qU."),true,""],[L("Qatlam qalinligi tok zichligiga bog‘liq emas.","Толщина слоя не зависит от плотности тока."),false,"d = kjt/ρ"],[L("k = M/(Fn) — ikki valentli ion uchun k ikki marta kichik.","k = M/(Fn) — для двухвалентного иона k вдвое меньше."),true,""]]}
],
test:[
 [L("Qatlam massasi:","Масса слоя:"),["m = ρSd","m = ρ/Sd","m = Sd/ρ","m = kSd"],""],
 [L("P = 6 kW, U = 12 V. I =","P = 6 кВт, U = 12 В. I ="),[L("500 A","500 А"),L("72 kA","72 кА"),L("2 A","2 А"),L("0,5 A","0,5 А")],""],
 [L("Mis uchun k ≈","Для меди k ≈"),[L("0,33·10⁻⁶ kg/C","0,33·10⁻⁶ кг/Кл"),L("1,1·10⁻⁶ kg/C","1,1·10⁻⁶ кг/Кл"),L("96 500 C/mol","96 500 Кл/моль"),L("63,5 g/mol","63,5 г/моль")],""],
 [L("Nikel, I = 15 A, t = 20 min (k = 0,304·10⁻⁶). m ≈","Никель, I = 15 А, t = 20 мин (k = 0,304·10⁻⁶). m ≈"),[L("5,5 g","5,5 г"),L("91 mg","91 мг"),L("55 g","55 г"),L("0,55 g","0,55 г")],""],
 [L("Elektroliz energiyasi:","Энергия электролиза:"),["A = qU","A = q/U","A = kq","A = mU"],""]
]
});
})();
