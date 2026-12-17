/* Fizika 10 · 34-mavzu: Masalalar yechish (darslik, 107–108-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:34,page:107,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/35ZwX9cqRtw","https://youtu.be/GHzSNfu9pNo"),
hook:{q:L("Avtomobil akkumulyatorining EYKi atigi 12 V. Lekin starter ishga tushganda undan 200 A dan ortiq tok olinadi. Qanday qilib?","ЭДС автомобильного аккумулятора всего 12 В. Но при запуске стартера от него берут более 200 А. Как так?"),
 a:L("Uning <b>ichki qarshiligi juda kichik</b> — taxminan 0,01–0,02 Ω. Qisqa tutashuv toki I = ℰ/r = 12/0,01 = 1200 A gacha yetadi! Shuning uchun akkumulyator qutblarini kalit yoki sim bilan tutashtirish juda xavfli — sim qizib ketadi.","Его <b>внутреннее сопротивление очень мало</b> — около 0,01–0,02 Ом. Ток короткого замыкания I = ℰ/r = 12/0,01 = 1200 А! Поэтому замыкать клеммы аккумулятора ключом или проводом очень опасно — провод раскалится.")},
goals:[L("To‘liq zanjir uchun Om qonuni: I = ℰ/(R + r)","Закон Ома для полной цепи: I = ℰ/(R + r)"),L("Ikki o‘lchashdan ℰ va r ni topish","Нахождение ℰ и r по двум измерениям"),L("Qisqa tutashuv toki va tok zichligi","Ток короткого замыкания и плотность тока")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("V bob formulalari","Формулы главы V"),items:[[L("Om qonuni (to‘liq zanjir)","Закон Ома (полная цепь)"),"I = ℰ/(R + r)"],[L("Qutblardagi kuchlanish","Напряжение на клеммах"),"U = IR = ℰ − Ir"],[L("Qisqa tutashuv","Короткое замыкание"),L("I<sub>q.t.</sub> = ℰ/r","I<sub>кз</sub> = ℰ/r")],[L("Tok zichligi","Плотность тока"),"j = I/S = enυ"]]},
 {k:"list",tag:L("Usul","Метод"),h:L("ℰ va r — ikki tenglama","ℰ и r — два уравнения"),items:[L("Har bir holat uchun yozamiz: ℰ = I₁R₁ + I₁r va ℰ = I₂R₂ + I₂r.","Для каждого случая записываем: ℰ = I₁R₁ + I₁r и ℰ = I₂R₂ + I₂r."),L("Tenglashtiramiz: r = (I₂R₂ − I₁R₁)/(I₁ − I₂).","Приравниваем: r = (I₂R₂ − I₁R₁)/(I₁ − I₂)."),L("Topilgan r ni birinchi tenglamaga qo‘yamiz: ℰ = I₁(R₁ + r).","Подставляем r в первое уравнение: ℰ = I₁(R₁ + r).")]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("R₁ = 1,8 Ω da I₁ = 0,7 A, R₂ = 2,3 Ω da I₂ = 0,56 A. ℰ va r?","При R₁ = 1,8 Ом I₁ = 0,7 А, при R₂ = 2,3 Ом I₂ = 0,56 А. ℰ и r?"),L("r = (0,56·2,3 − 0,7·1,8)/(0,7 − 0,56) = 0,2 Ω; ℰ = 0,7·(1,8 + 0,2) = 1,4 V.","r = (0,56·2,3 − 0,7·1,8)/(0,7 − 0,56) = 0,2 Ом; ℰ = 0,7·(1,8 + 0,2) = 1,4 В.")],
  [L("D = 2 mm simdan 3,14 A tok. j = ?","Через провод D = 2 мм ток 3,14 А. j = ?"),L("S = πR² = 3,14·10⁻⁶ m² ⇒ j = 10⁶ A/m².","S = πR² = 3,14·10⁻⁶ м² ⇒ j = 10⁶ А/м².")]]}
],
sims:[{type:"circuit",title:L("To‘liq zanjir","Полная цепь"),task:L("R ni 0 ga yaqinlashtiring — tok qanchagacha o‘sadi? Bu qisqa tutashuv toki ℰ/r ga tengmi? Ikkita turli R da I ni yozib oling va ℰ, r ni tenglamalardan hisoblang — simulyatordagi qiymatlar bilan solishtiring.","Уменьшайте R до 0 — до какого значения растёт ток? Равен ли он ℰ/r? Запишите I при двух разных R и вычислите ℰ и r из уравнений — сравните с настройками."),E:6,r:1.5,R:10}],
problems:[
 {tag:L("Namuna 1","Пример 1"),text:L("Manba R₁ = {R1} Ω tashqi qarshilikka ulanganda I₁ = {I1} A, R₂ = {R2} Ω ga ulanganda I₂ = {I2} A tok beradi. ℰ va r ni toping.","Источник при внешнем сопротивлении R₁ = {R1} Ом даёт ток I₁ = {I1} А, при R₂ = {R2} Ом — I₂ = {I2} А. Найдите ℰ и r."),
  v:{R1:1.8,I1:.7,R2:2.3,I2:.56},rnd:{R1:[1,4,.2],I1:[.5,2,.05],R2:[4.2,10,.2],I2:[.2,.45,.01]},ok:function(v){return v.I2*v.R2>v.I1*v.R1},calc:function(v){v.r=+((v.I2*v.R2-v.I1*v.R1)/(v.I1-v.I2)).toFixed(2);v.E=+(v.I1*(v.R1+v.r)).toFixed(2)},
  given:[["R₁","{R1} Ω",""],["I₁","{I1} A",""],["R₂","{R2} Ω",""],["I₂","{I2} A",""]],find:"ℰ, r",steps:["I₁(R₁ + r) = I₂(R₂ + r) ⇒ r = (I₂R₂ − I₁R₁)/(I₁ − I₂) ≈ {r} Ω","ℰ = I₁(R₁ + r) ≈ {E} V"],answer:"ℰ ≈ {E} V; r ≈ {r} Ω"},
 {tag:L("28-mashq · 6","Упр. 28 · 6"),text:L("EYKi {E} V, ichki qarshiligi {r} Ω bo‘lgan manbaga {R} Ω rezistor ulangan. Tok kuchi va qutblardagi kuchlanishni toping.","К источнику с ЭДС {E} В и внутренним сопротивлением {r} Ом подключён резистор {R} Ом. Найдите силу тока и напряжение на клеммах."),
  v:{E:12,r:1,R:2},rnd:{E:[3,24,1],r:[.5,3,.5],R:[1,20,1]},calc:function(v){v.I=+(v.E/(v.R+v.r)).toFixed(2);v.U=+(v.I*v.R).toFixed(2)},
  given:[["ℰ","{E} V",""],["r","{r} Ω",""],["R","{R} Ω",""]],find:"I, U",steps:["I = ℰ/(R + r) = {E}/({R} + {r}) ≈ {I} A","U = IR ≈ {U} V"],answer:"I ≈ {I} A; U ≈ {U} V"},
 {tag:L("28-mashq · 7","Упр. 28 · 7"),text:L("Tashqi qarshilik ichki qarshilikdan {k} marta katta, ℰ = {E} V. Tashqi qarshilikdagi kuchlanish tushuvini aniqlang.","Внешнее сопротивление в {k} раз больше внутреннего, ℰ = {E} В. Найдите падение напряжения на внешнем сопротивлении."),
  v:{k:4,E:12.5},rnd:{k:[1,9,1],E:[2,24,.5]},calc:function(v){v.U=+(v.E*v.k/(v.k+1)).toFixed(2)},
  given:[["R","{k}r",""],["ℰ","{E} V",""]],find:"U",steps:["U = ℰR/(R + r) = ℰ·{k}/({k} + 1) ≈ {U} V"],answer:"U ≈ {U} V"},
 {tag:L("28-mashq · 1","Упр. 28 · 1"),text:L("Batareyaga ulangan R_A = {RA} Ω ampermetr {IA} A ni, R_V = {RV} Ω voltmetr {UV} V ni ko‘rsatadi. Qisqa tutashuv tokini toping.","Амперметр R_A = {RA} Ом, подключённый к батарее, показывает {IA} А, вольтметр R_V = {RV} Ом — {UV} В. Найдите ток короткого замыкания."),
  v:{RA:2,IA:5,RV:150,UV:12},rnd:{RA:[1,3,1],IA:[2,6,1],RV:[100,300,50],UV:[10,24,1]},ok:function(v){return v.UV>v.IA*v.RA*1.02},calc:function(v){var iv=v.UV/v.RV;v.r=+((v.UV-v.IA*v.RA)/(v.IA-iv)).toFixed(3);v.E=+(v.IA*(v.RA+v.r)).toFixed(2);v.Isc=+(v.E/v.r).toFixed(1)},
  given:[["R_A","{RA} Ω",""],["I","{IA} A",""],["R_V","{RV} Ω",""],["U","{UV} V",""]],find:L("I<sub>q.t.</sub>","I<sub>кз</sub>"),steps:["ℰ = I(R_A + r) = (U/R_V)(R_V + r)","r ≈ {r} Ω ; ℰ ≈ {E} V",L("I<sub>q.t.</sub> = ℰ/r ≈ {Isc} A","I<sub>кз</sub> = ℰ/r ≈ {Isc} A")],answer:L("I<sub>q.t.</sub> ≈ {Isc} A","I<sub>кз</sub> ≈ {Isc} A")},
 {tag:L("28-mashq · 12","Упр. 28 · 12"),text:L("Kesimi {S} mm² simda elektronlar konsentratsiyasi {n}·10²⁸ m⁻³. Tok {I} A bo‘lganda elektronlarning o‘rtacha tezligi qanday?","В проводе сечением {S} мм² концентрация электронов {n}·10²⁸ м⁻³. Какова средняя скорость электронов при токе {I} А?"),
  v:{S:10,n:5,I:10},rnd:{S:[1,20,1],n:[1,9,1],I:[1,30,1]},calc:function(v){v.v=+(v.I/(1.6e-19*v.n*1e28*v.S*1e-6)*1e4).toFixed(2)},
  given:[["S","{S} mm²",""],["n","{n}·10²⁸ m⁻³",""],["I","{I} A",""]],find:"υ",steps:["υ = I/(enS) = {I}/(1,6·10⁻¹⁹·{n}·10²⁸·{S}·10⁻⁶) ≈ {v}·10⁻⁴ m/s"],answer:"υ ≈ {v}·10⁻⁴ m/s"}
],
games:[
 {type:"estimate",title:L("Zanjirni ko‘z bilan hisobla","Оцени цепь на глаз"),sub:L("Tezkor og‘zaki hisob","Быстрый устный счёт"),n:5,rounds:[
  {q:L("Tok kuchi qancha?","Какова сила тока?"),art:"circ",E:12,r:1,R:2,min:0,max:12,step:.5,unit:"A",ans:4,why:"I = 12/(2 + 1) = 4 A"},
  {q:L("Qisqa tutashuv toki qancha?","Каков ток короткого замыкания?"),art:"circ",E:5,r:.5,R:0,min:0,max:20,step:.5,unit:"A",ans:10,why:"I = ℰ/r = 5/0,5 = 10 A"},
  {q:L("R dagi kuchlanish qancha?","Каково напряжение на R?"),art:"circ",E:12,r:2,R:4,min:0,max:12,step:.5,unit:"V",ans:8,why:"I = 2 A, U = 8 V"},
  {q:L("Tok kuchi qancha?","Какова сила тока?"),art:"circ",E:5,r:.5,R:19.5,min:0,max:2,step:.05,unit:"A",ans:.25,why:"I = 5/20 = 0,25 A"},
  {q:L("R dagi kuchlanish qancha?","Каково напряжение на R?"),art:"circ",E:12.5,r:1,R:4,min:0,max:13,step:.5,unit:"V",ans:10,why:"U = 12,5·4/5 = 10 V"},
  {q:L("Tok kuchi qancha?","Какова сила тока?"),art:"circ",E:9,r:1,R:8,min:0,max:5,step:.1,unit:"A",ans:1,why:"I = 9/9 = 1 A"}]},
 {type:"formula",title:L("Formulani yig‘","Собери формулу"),qs:[{q:L("Om qonuni (to‘liq zanjir)","Закон Ома (полная цепь)"),f:"I = ℰ/{?}",opts:["(R + r)","R","r","(R − r)"],why:""},{q:L("Qutblardagi kuchlanish","Напряжение на клеммах"),f:"U = ℰ − {?}",opts:["Ir","IR","I/r","ℰr"],why:""},{q:L("Qisqa tutashuv","Короткое замыкание"),f:"I = {?}",opts:["ℰ/r","ℰ/R","ℰr","r/ℰ"],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Zanjir uzilganda voltmetr manba EYKini ko‘rsatadi.","При разомкнутой цепи вольтметр показывает ЭДС."),true,""],[L("R ortsa, qutblardagi kuchlanish kamayadi.","При росте R напряжение на клеммах падает."),false,L("Ortadi: U = ℰ − Ir, I kamayadi","Растёт: U = ℰ − Ir, I падает")],[L("Qisqa tutashuvda tashqi qarshilik nolga teng.","При коротком замыкании внешнее сопротивление равно нулю."),true,""],[L("Ichki qarshilik qancha kichik bo‘lsa, qisqa tutashuv toki shuncha katta.","Чем меньше внутреннее сопротивление, тем больше ток КЗ."),true,""]]}
],
test:[
 [L("ℰ = 12 V, r = 1 Ω, R = 2 Ω. I =","ℰ = 12 В, r = 1 Ом, R = 2 Ом. I ="),[L("4 A","4 А"),L("6 A","6 А"),L("12 A","12 А"),L("3 A","3 А")],""],
 [L("r = 0,01 Ω, I<sub>q.t.</sub> = 1200 A. ℰ =","r = 0,01 Ом, I<sub>кз</sub> = 1200 А. ℰ ="),[L("12 V","12 В"),L("120 V","120 В"),L("1,2 V","1,2 В"),L("0,12 V","0,12 В")],""],
 [L("ℰ = 12 V, r = 2 Ω, R = 4 Ω. Qutblardagi U =","ℰ = 12 В, r = 2 Ом, R = 4 Ом. U на клеммах ="),[L("8 V","8 В"),L("12 V","12 В"),L("4 V","4 В"),L("6 V","6 В")],""],
 [L("R₁ = 1,8 Ω, I₁ = 0,7 A; R₂ = 2,3 Ω, I₂ = 0,56 A. r =","R₁ = 1,8 Ом, I₁ = 0,7 А; R₂ = 2,3 Ом, I₂ = 0,56 А. r ="),[L("0,2 Ω","0,2 Ом"),L("1 Ω","1 Ом"),L("2 Ω","2 Ом"),L("0,5 Ω","0,5 Ом")],""],
 [L("I = 5 μA, S = 4 mm². j =","I = 5 мкА, S = 4 мм². j ="),[L("1,25 A/m²","1,25 А/м²"),L("20 A/m²","20 А/м²"),L("0,8 A/m²","0,8 А/м²"),L("1,25 mA/m²","1,25 мА/м²")],""]
]
});
})();
