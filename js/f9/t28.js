/* Fizika 9 · 28-mavzu: Masalalar yechish (darslik, 86-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:28,page:86,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/d6yARJDV3Z0","https://youtu.be/j5ej0_-9R6I"),
hook:{q:L("Isitkich temperaturasini qanchaga oshirsak, ideal dvigatel FIKi 2 marta ortadi?","На сколько нужно повысить температуру нагревателя, чтобы КПД идеального двигателя вырос в 2 раза?"),
 a:L("Masalan, T₁ = 600 K, T₂ = 400 K da η = 1/3. η = 2/3 bo‘lishi uchun T₂/T₁′ = 1/3 ⇒ T₁′ = 1200 K — ya’ni isitkichni <b>600 K ga</b> qizdirish kerak!","Например, при T₁ = 600 K, T₂ = 400 K η = 1/3. Для η = 2/3 нужно T₂/T₁′ = 1/3 ⇒ T₁′ = 1200 K — то есть нагреватель надо нагреть на <b>600 K</b>!")},
goals:[L("FIK formulalarini qo‘llash","Применять формулы КПД"),L("Karno formulasi bilan temperaturalarni topish","Находить температуры по формуле Карно"),L("Issiqlik balansi va dvigatel energetikasini bog‘lash","Связывать энергетику двигателя с балансом теплоты")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Foydali ish","Полезная работа"),"A = Q₁ − Q₂",""],[L("FIK","КПД"),"η = A/Q₁ = 1 − Q₂/Q₁",""],[L("Ideal FIK","Идеальный КПД"),"η_max = 1 − T₂/T₁",""],[L("Temperaturalar","Температуры"),"T₁ = T₂/(1 − η)",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("Ishchi jism isitkichdan 40 kJ oldi, FIK 30 %. Gaz ishi?","Рабочее тело получило 40 кДж, КПД 30 %. Работа газа?"),L("A = ηQ₁ = 0,3·40 = <b>12 kJ</b>.","A = ηQ₁ = 0,3·40 = <b>12 кДж</b>.")],[L("FIK 62,5 % bo‘lishi uchun isitkich temperaturasi qanday bo‘lishi kerak? T₂ = 300 K","Какой должна быть температура нагревателя для КПД 62,5 %? T₂ = 300 K"),L("T₁ = T₂/(1 − η) = 300/0,375 = <b>800 K</b>.","T₁ = T₂/(1 − η) = 300/0,375 = <b>800 K</b>.")]]},
 {k:"list",tag:L("Maslahat","Совет"),h:L("Esda tuting","Помните"),items:[L("Karno formulasida faqat Kelvin shkalasi!","В формуле Карно — только шкала Кельвина!"),L("FIKni foizdan o‘nli kasrga o‘tkazing: 30 % = 0,3.","Переводите КПД из процентов в дроби: 30 % = 0,3.")]}
],
sims:[{type:"engine",title:L("Tekshirib ko‘ring","Проверьте себя"),task:L("T₁ = 600 K, T₂ = 400 K qo‘ying. η_max ni hisoblang va tekshiring. FIK 2 marta ortishi uchun T₁ qancha bo‘lishi kerak?","Поставьте T₁ = 600 K, T₂ = 400 K. Вычислите η_max и проверьте. Какой должна быть T₁ для вдвое большего КПД?"),mode:1,T1:600,T2:400}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Ishchi jism isitkichdan {Q1} J issiqlik oldi, FIK {e} %. Gaz qanday ish bajardi?","Рабочее тело получило от нагревателя {Q1} Дж, КПД {e} %. Какую работу совершил газ?"),
  v:{Q1:40,e:30},rnd:{Q1:[100,2000,50],e:[10,60,5]},calc:function(v){v.A=+(v.Q1*v.e/100).toFixed(1)},given:[["Q₁","{Q1} J",""],["η","{e} %",""]],find:"A",steps:["A = ηQ₁ = {e}/100 · {Q1}","A = {A} J"],answer:"A = {A} J"},
 {tag:L("2-masala","Задача 2"),text:L("Ideal dvigatel FIKi {e} % bo‘lishi uchun isitkich temperaturasi qanday bo‘lishi kerak? Sovitkich temperaturasi {T2} K.","Какой должна быть температура нагревателя, чтобы КПД идеального двигателя был {e} %? Температура холодильника {T2} K."),
  v:{e:62.5,T2:300},rnd:{e:[20,75,5],T2:[250,350,10]},calc:function(v){v.T1=+(v.T2/(1-v.e/100)).toFixed(0)},given:[["η","{e} %",""],["T₂","{T2} K",""]],find:"T₁",steps:["η = 1 − T₂/T₁","T₁ = T₂/(1 − η) = {T2}/(1 − {e}/100)","T₁ ≈ {T1} K"],answer:"T₁ ≈ {T1} K"},
 {tag:L("3-masala","Задача 3"),text:L("Ideal dvigatel isitkichdan siklda {Q1} J oladi. Isitkich {t1} °C, sovitkich {t2} °C. Foydali ishni toping.","Идеальный двигатель за цикл получает от нагревателя {Q1} Дж. Нагреватель {t1} °C, холодильник {t2} °C. Найдите полезную работу."),
  v:{Q1:1300,t1:127,t2:7},rnd:{Q1:[500,3000,100],t1:[100,500,10],t2:[0,50,1]},calc:function(v){v.T1=v.t1+273;v.T2=v.t2+273;v.e=+((v.T1-v.T2)/v.T1).toFixed(3);v.A=Math.round(v.Q1*v.e)},given:[["Q₁","{Q1} J",""],["T₁","{T1} K",""],["T₂","{T2} K",""]],find:"A",steps:["η = (T₁ − T₂)/T₁ = {e}","A = ηQ₁ = {A} J"],answer:"A ≈ {A} J"}
],
games:[
 {type:"updown",title:L("FIK qanday o‘zgaradi?","Как изменится КПД?"),qs:[[L("Q₂ kamaydi (Q₁ o‘zgarmas)","Q₂ уменьшилась (Q₁ та же)"),"up",""],[L("Sovitkich isidi","Холодильник нагрелся"),"down",""],[L("Isitkich va sovitkich 100 K ga isidi","Нагреватель и холодильник нагрели на 100 K"),"down",""]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("FIK 2 marta oshishi uchun T₁ ni 2 marta oshirish yetarli.","Чтобы КПД вырос вдвое, достаточно удвоить T₁."),false,""],[L("η_max = 1 − T₂/T₁.","η_max = 1 − T₂/T₁."),true,""]]}
],
test:[
 [L("Q₁ = 40 kJ, η = 30 %. A = ?","Q₁ = 40 кДж, η = 30 %. A = ?"),["12 kJ","28 kJ","133 kJ","1,2 kJ"],""],
 [L("T₂ = 300 K, η = 50 %. T₁ = ?","T₂ = 300 K, η = 50 %. T₁ = ?"),["600 K","450 K","150 K","900 K"],""],
 [L("t₁ = 477 °C, t₂ = 27 °C. η_max = ?","t₁ = 477 °C, t₂ = 27 °C. η_max = ?"),["60 %","94 %","40 %","50 %"],""]
]});
})();
