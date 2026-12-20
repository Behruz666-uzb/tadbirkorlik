/* Fizika 8 · 35-mavzu: Masalalar yechish (Joul–Lens, FIK) (darslik, 100–101-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:35,page:100,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/Z5mka4cRnNk","https://youtu.be/W7oUcNnXkyc"),
hook:{q:L("1,2 kW isitgich va 15 W lampa bir xil vaqt ishladi. Isitgich necha marta ko‘p energiya sarflaydi?","Нагреватель 1,2 кВт и лампа 15 Вт работали одинаковое время. Во сколько раз больше энергии израсходует нагреватель?"),
 a:L("Bir xil t da W ~ P: 1200/15 = <b>80 marta</b>. Quvvatli isitish asboblari elektr hisobining asosiy qismini tashkil qiladi.","При одинаковом t W ~ P: 1200/15 = <b>в 80 раз</b>. Мощные нагревательные приборы дают основную часть счёта за электричество.")},
goals:[L("Q = I²Rt, A = IUt va FIK formulalarini birga qo‘llash","Совместно применять Q = I²Rt, A = IUt и КПД"),L("Suvni isitish masalalarini yechish (Q = cmΔt)","Решать задачи на нагрев воды (Q = cmΔt)"),L("Quvvatlarni solishtirish","Сравнивать мощности")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Formulalar","Формулы"),items:[[L("Joul–Lens","Джоуль–Ленц"),"Q = I²Rt = U²t/R = IUt",""],[L("Suvni isitish","Нагрев воды"),"Q = cmΔt;  c<sub>suv</sub> = 4200 J/(kg·°C)",""],[L("FIK","КПД"),"η = Q<sub>f</sub>/A<sub>t</sub>·100 %",""],[L("Quvvat","Мощность"),"P = IU = I²R = U²/R",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("1. Dvigatel 220 V, 3 A, FIK 80 %. 1 soatda foydali ish?","1. Двигатель 220 В, 3 А, КПД 80 %. Полезная работа за 1 ч?"),L("A<sub>t</sub> = 3·220·3600 = 2 376 000 J; A<sub>f</sub> = 0,8·A<sub>t</sub> ≈ <b>1,9 MJ</b>.","A<sub>t</sub> = 3·220·3600 = 2 376 000 Дж; A<sub>f</sub> = 0,8·A<sub>t</sub> ≈ <b>1,9 МДж</b>.")],[L("2. 1,2 kW isitgich va 15 W lampa parallel. W₁/W₂?","2. Нагреватель 1,2 кВт и лампа 15 Вт параллельно. W₁/W₂?"),L("W₁/W₂ = P₁/P₂ = 1200/15 = <b>80</b>.","W₁/W₂ = P₁/P₂ = 1200/15 = <b>80</b>.")],[L("3. Choynak 2 kW, FIK 84 %, 1,5 kg suvni 20 °C dan qaynatish vaqti?","3. Чайник 2 кВт, КПД 84 %, время нагрева 1,5 кг воды от 20 °C до кипения?"),L("Q = 4200·1,5·80 = 504 kJ; t = Q/(ηP) = 504 000/(0,84·2000) = <b>300 s = 5 min</b>.","Q = 4200·1,5·80 = 504 кДж; t = Q/(ηP) = 504 000/(0,84·2000) = <b>300 с = 5 мин</b>.")]]}
],
sims:[{type:"joule",title:L("Suvni qaynating","Вскипятите воду"),task:L("I = 5 A, R = 20 Ω qo‘ying va tokni ulang. 200 g suv 100 °C gacha qancha vaqtda isiydi? Daftarda t = cmΔt/(I²R) bilan tekshiring.","Поставьте I = 5 А, R = 20 Ом и включите ток. За какое время 200 г воды нагреются до 100 °C? Проверьте в тетради: t = cmΔt/(I²R)."),mode:0,I:5,R:20}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("220 V tarmoqdagi dvigateldan {I} A tok o‘tadi, FIK {e} %. {h} soatda qancha foydali ish bajaradi?","Через двигатель в сети 220 В идёт {I} А, КПД {e} %. Какую полезную работу он совершит за {h} ч?"),
  v:{I:3,e:80,h:1},rnd:{I:[1,10,1],e:[50,95,5],h:[1,5,1]},calc:function(v){v.t=v.h*3600;v.At=+(v.I*220*v.t/1e6).toFixed(3);v.Af=+(v.At*v.e/100).toFixed(2)},given:[["U","220 V",""],["I","{I} A",""],["η","{e} %",""],["t","{h} h = {t} s",""]],find:"A<sub>f</sub>",steps:["A<sub>t</sub> = IUt = {At} MJ","A<sub>f</sub> = η·A<sub>t</sub> = {Af} MJ"],answer:"A<sub>f</sub> ≈ {Af} MJ"},
 {tag:L("2-masala","Задача 2"),text:L("{P1} kW isitgich va {P2} W lampa 220 V ga parallel ulangan. Isitgich lampaga nisbatan necha marta ko‘p energiya sarflaydi?","Нагреватель {P1} кВт и лампа {P2} Вт параллельно в 220 В. Во сколько раз больше энергии расходует нагреватель?"),
  v:{P1:1.2,P2:15},rnd:{P1:[.5,3,.1],P2:[5,100,5]},calc:function(v){v.k=+(v.P1*1000/v.P2).toFixed(1)},given:[["P₁","{P1} kW",""],["P₂","{P2} W",""]],find:"W₁/W₂",steps:["W₁/W₂ = P₁t/(P₂t) = {P1}000 / {P2} = {k}"],answer:"{k}"},
 {tag:L("Suv","Вода"),text:L("{P} W li choynak (FIK {e} %) {m} kg suvni {t0} °C dan 100 °C gacha qancha vaqtda isitadi? (c = 4200 J/(kg·°C))","За какое время чайник {P} Вт (КПД {e} %) нагреет {m} кг воды от {t0} °C до 100 °C? (c = 4200 Дж/(кг·°C))"),
  v:{P:2000,e:84,m:1.5,t0:20},rnd:{P:[1000,2500,500],e:[70,95,5],m:[.5,2,.5],t0:[10,30,5]},calc:function(v){v.Q=Math.round(4200*v.m*(100-v.t0));v.tt=Math.round(v.Q/(v.e/100*v.P));v.mn=+(v.tt/60).toFixed(1)},given:[["P","{P} W",""],["η","{e} %",""],["m","{m} kg",""],["t₀","{t0} °C",""]],find:"t",steps:["Q = cmΔt = 4200 · {m} · (100 − {t0}) = {Q} J","t = Q/(ηP) = {Q} / ({e}% · {P}) ≈ {tt} s ≈ {mn} min"],answer:"t ≈ {mn} min"},
 {tag:L("Hisob","Расчёт"),text:L("Dazmol spirali: nixrom, S = {S} mm², l = {l} m, 220 V ga mo‘ljallangan. Quvvati?","Спираль утюга: нихром, S = {S} мм², l = {l} м, рассчитан на 220 В. Мощность?"),
  v:{S:.2,l:2.5},rnd:{S:[.1,.5,.05],l:[1,6,.5]},calc:function(v){v.R=+(1.1*v.l/v.S).toFixed(2);v.P=Math.round(220*220/v.R)},given:[["S","{S} mm²",""],["l","{l} m",""],["ρ","1,1 Ω·mm²/m",""],["U","220 V",""]],find:"P",steps:["R = ρl/S = 1,1 · {l} / {S} = {R} Ω","P = U²/R = 220² / {R} ≈ {P} W"],answer:"P ≈ {P} W"}
],
games:[
 {type:"order",title:L("Choynak masalasi","Задача про чайник"),rounds:[{q:L("Isitish vaqtini topish tartibi","Порядок нахождения времени нагрева"),items:["Q = cmΔt",L("Foydali quvvat ηP","Полезная мощность ηP"),"t = Q/(ηP)",L("Sekundni minutga o‘tkazish","Перевести секунды в минуты")],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("FIK hech qachon 100 % dan oshmaydi.","КПД никогда не превышает 100 %."),true,""],[L("Bir xil vaqtda quvvatli asbob ko‘proq energiya sarflaydi.","За одно время мощный прибор расходует больше энергии."),true,""]]}
],
test:[
 [L("Suvning solishtirma issiqlik sig‘imi:","Удельная теплоёмкость воды:"),[L("4200 J/(kg·°C)","4200 Дж/(кг·°C)"),L("420 J/(kg·°C)","420 Дж/(кг·°C)"),L("1000 J/(kg·°C)","1000 Дж/(кг·°C)"),L("4,2 J/(kg·°C)","4,2 Дж/(кг·°C)")],""],
 [L("A<sub>t</sub> = 1000 J, η = 70 %. A<sub>f</sub> = ?","A<sub>t</sub> = 1000 Дж, η = 70 %. A<sub>f</sub> = ?"),[L("700 J","700 Дж"),L("300 J","300 Дж"),L("1070 J","1070 Дж"),L("70 J","70 Дж")],""],
 [L("2 kW va 100 W bir xil vaqt ishladi. W₁/W₂ = ?","2 кВт и 100 Вт работали одинаково. W₁/W₂ = ?"),["20","2","200","0,05"],""],
 [L("1 kg suvni 10 °C ga isitish uchun:","Для нагрева 1 кг воды на 10 °C нужно:"),[L("42 kJ","42 кДж"),L("4,2 kJ","4,2 кДж"),L("420 kJ","420 кДж"),L("10 kJ","10 кДж")],""]
]});
})();
