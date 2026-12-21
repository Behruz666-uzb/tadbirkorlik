/* Fizika 9 · 18-mavzu: Masalalar yechish (darslik, 60–62-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:18,page:60,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/YbU5p0ZFGm0","https://youtu.be/NiAV1pNMA6w"),
hook:{q:L("Gaz 1-holatdan 3-holatga ikki xil yo‘l bilan o‘tdi: avval izoxorik, keyin izobarik, yoki aksincha. Qaysi yo‘lda ichki energiya ko‘proq o‘zgaradi?","Газ перешёл из состояния 1 в состояние 3 двумя путями: сначала изохорно, потом изобарно, или наоборот. На каком пути внутренняя энергия изменится сильнее?"),
 a:L("Ikkalasida ham bir xil! ΔU = U₃ − U₁ = (3/2)(p₃V₃ − p₁V₁) faqat boshlang‘ich va oxirgi holatga bog‘liq. Lekin bajarilgan <b>ish</b> va olingan <b>issiqlik</b> yo‘lga bog‘liq.","Одинаково! ΔU = U₃ − U₁ = (3/2)(p₃V₃ − p₁V₁) зависит только от начального и конечного состояний. А вот <b>работа</b> и <b>теплота</b> зависят от пути.")},
goals:[L("Ichki energiya, ish va issiqlik miqdoriga oid masalalar yechish","Решать задачи на внутреннюю энергию, работу и количество теплоты"),L("p–V grafiklarini tahlil qilish","Анализировать графики p–V"),L("Issiqlik balansini tuzish","Составлять тепловой баланс")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Ichki energiya (bir atomli)","Внутренняя энергия (одноатомный)"),"U = (3/2)(m/M)RT = (3/2)pV",""],[L("O‘zgarishi","Изменение"),"ΔU = (3/2)(m/M)RΔT",""],[L("Izobarik ish","Работа при p = const"),"A = pΔV = (m/M)RΔT",""],[L("Issiqlik miqdori","Количество теплоты"),"Q = cm(t₂ − t₁)",""],[L("Issiqlik balansi","Тепловой баланс"),"Q_ber = Q_ol",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("Porshen ostida 2 L gaz, 125 kPa. 7 °C dan 77 °C gacha izobarik isitildi. A = ?","Под поршнем 2 л газа при 125 кПа. Изобарно нагрели от 7 °C до 77 °C. A = ?"),L("V₂ = V₁T₂/T₁ = 2·350/280 = 2,5 L; A = pΔV = 125·10³ · 0,5·10⁻³ = <b>62,5 J</b>.","V₂ = V₁T₂/T₁ = 2·350/280 = 2,5 л; A = pΔV = 125·10³ · 0,5·10⁻³ = <b>62,5 Дж</b>.")],[L("Gaz 1→2→3 va 1→4→3 yo‘llar bilan o‘tdi. ΔU qaysi yo‘lda katta?","Газ шёл путями 1→2→3 и 1→4→3. Где ΔU больше?"),L("Bir xil: ΔU faqat holatlarga bog‘liq.","Одинаково: ΔU зависит только от состояний.")]]},
 {k:"list",tag:L("Maslahat","Совет"),h:L("Esda tuting","Помните"),items:[L("ΔU — holat funksiyasi; A va Q — jarayon kattaliklari.","ΔU — функция состояния; A и Q — величины процесса."),L("Izobarik jarayonda bir atomli gaz uchun ΔU = 1,5·A.","В изобарном процессе для одноатомного газа ΔU = 1,5·A."),L("Temperaturalar farqi Δt (°C) = ΔT (K).","Разность температур Δt (°C) = ΔT (K).")]}
],
sims:[{type:"law1",title:L("Tekshirib ko‘ring","Проверьте себя"),task:L("Izobarik jarayonda ΔU va A nisbatini toping (bir atomli gaz).","Найдите отношение ΔU к A в изобарном процессе (одноатомный газ)."),proc:0}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Porshen ostida {V} L gaz {p} kPa bosimda. U {t1} °C dan {t2} °C gacha izobarik isitildi. Gaz qanday ish bajardi?","Под поршнем {V} л газа при давлении {p} кПа. Его изобарно нагрели от {t1} °C до {t2} °C. Какую работу совершил газ?"),
  v:{V:2,p:125,t1:7,t2:77},rnd:{V:[1,10,1],p:[100,300,25],t1:[0,30,1],t2:[50,200,1]},calc:function(v){v.T1=v.t1+273;v.T2=v.t2+273;v.V2=+(v.V*v.T2/v.T1).toFixed(3);v.A=+(v.p*1e3*(v.V2-v.V)*1e-3).toFixed(1)},given:[["V₁","{V} L",""],["p","{p} kPa",""],["T₁","{T1} K",""],["T₂","{T2} K",""]],find:"A",steps:["V₂ = V₁T₂/T₁ = {V2} L","A = p(V₂ − V₁) = {p}·10³ · ({V2} − {V})·10⁻³","A ≈ {A} J"],answer:"A ≈ {A} J"},
 {tag:L("2-masala","Задача 2"),text:L("{m} g havo izobarik isitilib, {A} kJ ish bajardi. Havo necha gradusga isitilgan? (M = 29 g/mol)","{m} г воздуха, изобарно нагреваясь, совершили работу {A} кДж. На сколько градусов нагрели воздух? (M = 29 г/моль)"),
  v:{m:40,A:8},rnd:{m:[20,100,10],A:[2,20,1]},calc:function(v){v.dT=+(v.A*1000*.029/(v.m/1000*8.31)).toFixed(0)},given:[["m","{m} g",""],["A","{A} kJ",""],["M","0,029 kg/mol",""]],find:"ΔT",steps:["A = (m/M)RΔT","ΔT = AM/(mR) = {A}·10³ · 0,029 / ({m}·10⁻³ · 8,31)","ΔT ≈ {dT} K"],answer:"ΔT ≈ {dT} K"},
 {tag:L("3-masala","Задача 3"),text:L("{m} kg temir buyumni {t1} °C dan {t2} °C gacha isitish uchun {Q} kJ issiqlik sarflandi. Temirning solishtirma issiqlik sig‘imini toping.","На нагрев железной детали массой {m} кг от {t1} °C до {t2} °C затрачено {Q} кДж. Найдите удельную теплоёмкость железа."),
  v:{m:2,t1:20,t2:120},rnd:{m:[1,5,1],t1:[10,30,5],t2:[60,300,20]},calc:function(v){v.Q=+(460*v.m*(v.t2-v.t1)/1000).toFixed(1)},given:[["m","{m} kg",""],["t₁","{t1} °C",""],["t₂","{t2} °C",""],["Q","{Q} kJ",""]],find:"c",steps:["c = Q/(m(t₂ − t₁)) = {Q}·10³ / ({m} · ({t2} − {t1}))","c = 460 J/(kg·°C)"],answer:"c = 460 J/(kg·°C)"}
],
games:[
 {type:"bins",title:L("Yo‘lga bog‘liqmi?","Зависит от пути?"),bins:[[L("Faqat holatga bog‘liq","Только от состояния"),"#4ade80"],[L("Yo‘lga bog‘liq","Зависит от пути"),"#fbbf24"]],items:[["ΔU",0,""],["A",1,""],["Q",1,""],["T",0,""],["pV",0,""]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Izobarik isitishda bir atomli gaz uchun ΔU = 1,5A.","При изобарном нагреве одноатомного газа ΔU = 1,5A."),true,""],[L("Izoxorik isitishda gaz ish bajaradi.","При изохорном нагреве газ совершает работу."),false,""]]}
],
test:[
 [L("1 mol gaz 1 K ga izobarik isitilganda bajarilgan ish:","Работа 1 моля газа при изобарном нагреве на 1 K:"),["8,31 J","1 J","4200 J","1,38·10⁻²³ J"],""],
 [L("ΔU = 900 J, izobarik, bir atomli gaz. A = ?","ΔU = 900 Дж, изобарно, одноатомный газ. A = ?"),["600 J","900 J","1350 J","300 J"],""],
 [L("Qaysi kattalik o‘tish yo‘liga bog‘liq emas?","Какая величина не зависит от пути?"),["ΔU","A","Q",L("hammasi bog‘liq","все зависят")],""]
]});
})();
