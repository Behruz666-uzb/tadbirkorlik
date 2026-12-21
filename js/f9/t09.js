/* Fizika 9 · 9-mavzu: Ideal gaz holat tenglamasi (darslik, 30–32-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:9,page:30,title:L("Ideal gaz holatining tenglamalari","Уравнение состояния идеального газа"),video:L("https://youtu.be/8_XmkR3Y6wU","https://youtu.be/eUaI5WWAVns"),
hook:{q:L("Havo shari yuqoriga ko‘tarilgani sari kattalashib boradi, garchi atrof sovuqroq bo‘lsa ham. Nega?","Воздушный шарик по мере подъёма раздувается, хотя наверху холоднее. Почему?"),
 a:L("Gaz holatini <b>uchta parametr</b> — p, V, T birgalikda belgilaydi. Yuqorida tashqi bosim ancha kamayadi, temperatura esa nisbatan kam pasayadi. pV/T = const bo‘lgani uchun bosim kamaysa, hajm ortadi.","Состояние газа определяют <b>три параметра</b> — p, V, T вместе. Наверху внешнее давление падает сильно, а температура — относительно мало. Так как pV/T = const, при уменьшении давления объём растёт.")},
goals:[L("Gaz holat parametrlarini bilish","Знать параметры состояния газа"),L("Mendeleyev–Klapeyron tenglamasini qo‘llash","Применять уравнение Менделеева–Клапейрона"),L("Klapeyron tenglamasi bilan ikki holatni bog‘lash","Связывать два состояния уравнением Клапейрона")],
theory:[
 {k:"def",tag:L("1. Parametrlar","1. Параметры"),h:L("p, V, T","p, V, T"),term:L("Makroskopik (termodinamik) parametrlar","Макроскопические (термодинамические) параметры"),d:L("gaz holatini tavsiflovchi bosim p, hajm V va temperatura T.","давление p, объём V и температура T, описывающие состояние газа."),p:L("Bu parametrlar bir-biriga bog‘liq: bittasi o‘zgarsa, boshqalari ham o‘zgaradi. Ularni bog‘lovchi tenglama <b>holat tenglamasi</b> deyiladi.","Эти параметры связаны: изменение одного меняет другие. Уравнение, связывающее их, называется <b>уравнением состояния</b>.")},
 {k:"formula",tag:L("2. Keltirib chiqarish","2. Вывод"),h:L("p = nkT dan","Из p = nkT"),f:"p = (N/V)·kT,  N = (m/M)·N_A",vars:[["N",L("molekulalar soni","число молекул"),""],["V",L("hajm","объём"),"m³"]],
  p:L("n = N/V va N = (m/M)N_A ni p = nkT ga qo‘yamiz: pV = (m/M)·N_A·k·T. kN_A = R ekanini hisobga olamiz.","Подставим n = N/V и N = (m/M)N_A в p = nkT: pV = (m/M)·N_A·k·T. Учтём, что kN_A = R.")},
 {k:"law",tag:L("3. Holat tenglamasi","3. Уравнение состояния"),h:L("Mendeleyev–Klapeyron tenglamasi","Уравнение Менделеева–Клапейрона"),q:L("Ideal gaz bosimi va hajmi ko‘paytmasi gaz massasi va absolyut temperaturasiga to‘g‘ri, molyar massasiga teskari proporsional: pV = (m/M)RT.","Произведение давления и объёма идеального газа прямо пропорционально массе и абсолютной температуре и обратно пропорционально молярной массе: pV = (m/M)RT."),src:"pV = νRT",
  p:L("Bu tenglama istalgan holatdagi gazning p, V, T, m orasidagi bog‘lanishni beradi. ν = m/M — modda miqdori.","Уравнение связывает p, V, T, m газа в любом состоянии. ν = m/M — количество вещества.")},
 {k:"formula",tag:L("4. Klapeyron tenglamasi","4. Уравнение Клапейрона"),h:L("Massa o‘zgarmasa","При постоянной массе"),f:"p₁V₁/T₁ = p₂V₂/T₂",vars:[["p₁, V₁, T₁",L("boshlang‘ich holat","начальное состояние"),""],["p₂, V₂, T₂",L("oxirgi holat","конечное состояние"),""]],
  p:L("Berilgan massali gaz uchun m/M·R o‘zgarmas, demak <b>pV/T = const</b>. Bu tenglamani fransuz fizigi B. Klapeyron chiqargan (1834).","Для данной массы газа (m/M)R постоянно, значит <b>pV/T = const</b>. Это уравнение получил французский физик Б. Клапейрон (1834).")},
 {k:"cases",tag:L("5. Normal sharoit","5. Нормальные условия"),h:L("Normal sharoit (n. sh.)","Нормальные условия (н. у.)"),items:[[L("Bosim","Давление"),"p₀ = 1,013·10⁵ Pa ≈ 10⁵ Pa",""],[L("Temperatura","Температура"),"T₀ = 273 K (0 °C)",""],[L("1 mol gaz hajmi","Объём 1 моль газа"),"V₀ ≈ 22,4 L",""]],p:L("Normal sharoitda har qanday gazning 1 moli ≈ 22,4 L hajmni egallaydi.","При нормальных условиях 1 моль любого газа занимает ≈ 22,4 л.")},
 {k:"reveal",tag:L("6. O‘ylab ko‘ring","6. Подумайте"),items:[[L("Ballondan gazning yarmi chiqib ketdi, T o‘zgarmadi. Bosim-chi?","Из баллона вышла половина газа, T не изменилась. А давление?"),L("pV = (m/M)RT: V va T o‘zgarmas, m ikki marta kamaydi ⇒ <b>p ikki marta kamayadi</b>.","pV = (m/M)RT: V и T постоянны, m уменьшилась вдвое ⇒ <b>p уменьшится вдвое</b>.")]]}
],
sims:[{type:"iso",title:L("Gaz holatini o‘zgartiring","Меняйте состояние газа"),task:L("Uchta jarayonni almashtirib ko‘ring. Har birida pV/T ifodasi o‘zgarmasligini tekshiring.","Переключайте три процесса. Проверьте, что в каждом величина pV/T не меняется."),proc:0},
 {type:"gasbox",title:L("Molekulalar va parametrlar","Молекулы и параметры"),task:L("N, V va T ni o‘zgartirib, bosimning qanday o‘zgarishini kuzating.","Меняя N, V и T, следите за давлением."),mode:0}],
problems:[
 {tag:L("Namuna","Образец"),text:L("Hajmi {V} L ballonda {T} K temperaturada {m} g kislorod bor (M = 32 g/mol). Gaz bosimini toping.","В баллоне объёмом {V} л при {T} K находится {m} г кислорода (M = 32 г/моль). Найдите давление."),
  v:{V:10,T:300,m:64},rnd:{V:[5,40,5],T:[250,400,10],m:[16,160,16]},calc:function(v){v.nu=+(v.m/32).toFixed(2);v.p=+(v.nu*8.31*v.T/(v.V*1e-3)/1000).toFixed(1)},given:[["V","{V} L",""],["T","{T} K",""],["m","{m} g",""],["M","32 g/mol",""]],find:"p",steps:["ν = m/M = {nu} mol","p = νRT/V = {nu} · 8,31 · {T} / {V}·10⁻³","p ≈ {p} kPa"],answer:"p ≈ {p} kPa"},
 {tag:L("Hisob","Расчёт"),text:L("Gazning bosimi {p1} kPa, hajmi {V1} L, temperaturasi {T1} K edi. Bosim {p2} kPa, temperatura {T2} K bo‘lganda hajm qancha bo‘ladi?","Газ имел давление {p1} кПа, объём {V1} л, температуру {T1} K. Каким станет объём при давлении {p2} кПа и температуре {T2} K?"),
  v:{p1:100,V1:6,T1:300,p2:150,T2:450},rnd:{p1:[80,200,10],V1:[2,20,1],T1:[250,350,10],p2:[80,300,10],T2:[250,600,10]},calc:function(v){v.V2=+(v.p1*v.V1*v.T2/(v.T1*v.p2)).toFixed(2)},given:[["p₁","{p1} kPa",""],["V₁","{V1} L",""],["T₁","{T1} K",""],["p₂","{p2} kPa",""],["T₂","{T2} K",""]],find:"V₂",steps:["p₁V₁/T₁ = p₂V₂/T₂","V₂ = p₁V₁T₂/(T₁p₂) = {p1}·{V1}·{T2}/({T1}·{p2})","V₂ ≈ {V2} L"],answer:"V₂ ≈ {V2} L"},
 {tag:L("Hisob","Расчёт"),text:L("Normal sharoitda {V} L karbonat angidrid gazining massasini toping (M = 44 g/mol).","Найдите массу {V} л углекислого газа при нормальных условиях (M = 44 г/моль)."),
  v:{V:11.2},rnd:{V:[2.24,44.8,2.24]},calc:function(v){v.nu=+(v.V/22.4).toFixed(2);v.m=+(v.nu*44).toFixed(1)},given:[["V","{V} L",""],["V₀","22,4 L/mol",""],["M","44 g/mol",""]],find:"m",steps:["ν = V/V₀ = {nu} mol","m = νM = {m} g"],answer:"m = {m} g"}
],
games:[
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Holat tenglamasi","Уравнение состояния"),f:"pV = (m/M)·{?}·T",opts:["R","k","N_A","n"]},{q:L("Klapeyron","Клапейрон"),f:"p₁V₁/T₁ = p₂V₂/{?}",opts:["T₂","T₁","V₂","p₂"]},{q:L("Modda miqdori","Количество вещества"),f:"pV = {?}·RT",opts:["ν","n","N","m"]}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Normal sharoitda 1 mol istalgan gaz ≈ 22,4 L egallaydi.","При н. у. 1 моль любого газа занимает ≈ 22,4 л."),true,""],[L("Holat tenglamasida temperatura °C da olinadi.","В уравнении состояния температура берётся в °C."),false,""]]}
],
test:[
 [L("Mendeleyev–Klapeyron tenglamasi:","Уравнение Менделеева–Клапейрона:"),["pV = (m/M)RT","pV = const","p = ρgh","p/T = const"],""],
 [L("Klapeyron tenglamasi:","Уравнение Клапейрона:"),["pV/T = const","pT/V = const","p = nkT","V/T = const"],""],
 [L("Normal sharoitda T₀ =","При нормальных условиях T₀ ="),["273 K","293 K","300 K","0 K"],""],
 [L("2 mol gaz 300 K da 0,0249 m³ egallaydi. p ≈ ?","2 моль газа при 300 K занимают 0,0249 м³. p ≈ ?"),["200 kPa","100 kPa","20 kPa","2 MPa"],""]
]});
})();
