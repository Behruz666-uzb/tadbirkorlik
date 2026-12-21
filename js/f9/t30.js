/* Fizika 9 · 30-mavzu: Masalalar yechish (III bob yakuni) (darslik, 89–93-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:30,page:89,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/wgbpj6LMQk8","https://youtu.be/CRnFtVwk65A"),
hook:{q:L("Avtomobil 100 km yo‘lda 8 L benzin sarflaydi, dvigatel quvvati 20 kW, tezlik 72 km/soat. Dvigatel FIKi qancha?","Автомобиль расходует 8 л бензина на 100 км, мощность двигателя 20 кВт, скорость 72 км/ч. Каков КПД двигателя?"),
 a:L("t = 100/72 soat = 5000 s; A = Pt = 10⁸ J. m = ρV = 0,71·8 ≈ 5,7 kg; Q = qm ≈ 2,6·10⁸ J. η = A/Q ≈ <b>38 %</b>.","t = 100/72 ч = 5000 с; A = Pt = 10⁸ Дж. m = ρV = 0,71·8 ≈ 5,7 кг; Q = qm ≈ 2,6·10⁸ Дж. η = A/Q ≈ <b>38 %</b>.")},
goals:[L("III bob formulalarini takrorlash","Повторить формулы III главы"),L("Real dvigatellar FIKini hisoblash","Рассчитывать КПД реальных двигателей"),L("Murakkab masalalarni bosqichma-bosqich yechish","Решать сложные задачи по шагам")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("III bob formulalari","Формулы III главы"),items:[[L("FIK","КПД"),"η = A/Q₁ = (Q₁ − Q₂)/Q₁",""],[L("Karno","Карно"),"η_max = (T₁ − T₂)/T₁",""],[L("Yoqilg‘i issiqligi","Теплота топлива"),"Q = qm,  m = ρV",""],[L("Ish va quvvat","Работа и мощность"),"A = Pt,  t = s/υ",""]]},
 {k:"list",tag:L("Takrorlash","Повторение"),h:L("III bob asosiy g‘oyalari","Главные идеи III главы"),items:[L("Issiqlik dvigateli ichki energiyani mexanik energiyaga aylantiradi.","Тепловой двигатель превращает внутреннюю энергию в механическую."),L("Dvigatel ishlashi uchun isitkich va sovitkich temperaturalari farqi kerak.","Для работы двигателя нужна разность температур нагревателя и холодильника."),L("FIK doim 100 % dan kichik; ideal chegara — Karno formulasi.","КПД всегда меньше 100 %; идеальный предел — формула Карно."),L("Issiqlik mashinalari atrof-muhitni ifloslantiradi — uni himoya qilish zarur.","Тепловые машины загрязняют среду — её нужно защищать.")]},
 {k:"reveal",tag:L("Namuna","Образец"),items:[[L("FIK 40 % bo‘lgan mashina siklda sovitkichga 63 kJ beradi. Ish?","Машина с КПД 40 % за цикл отдаёт холодильнику 63 кДж. Работа?"),L("Q₂ = 0,6Q₁ ⇒ Q₁ = 105 kJ; A = Q₁ − Q₂ = <b>42 kJ</b>.","Q₂ = 0,6Q₁ ⇒ Q₁ = 105 кДж; A = Q₁ − Q₂ = <b>42 кДж</b>.")]]}
],
sims:[{type:"engine",title:L("Takrorlash","Повторение"),task:L("To‘rt taktli dvigatel ishini yana bir bor kuzating.","Ещё раз проследите за работой четырёхтактного двигателя."),mode:0}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("FIKi {e} % bo‘lgan issiqlik mashinasi siklda sovitkichga {Q2} kJ issiqlik beradi. Bir siklda bajarilgan ishni toping.","Тепловая машина с КПД {e} % за цикл отдаёт холодильнику {Q2} кДж. Найдите работу за цикл."),
  v:{e:40,Q2:63},rnd:{e:[20,60,5],Q2:[20,120,3]},calc:function(v){v.Q1=+(v.Q2/(1-v.e/100)).toFixed(1);v.A=+(v.Q1-v.Q2).toFixed(1)},given:[["η","{e} %",""],["Q₂","{Q2} kJ",""]],find:"A",steps:["Q₂ = (1 − η)Q₁ ⇒ Q₁ = {Q1} kJ","A = Q₁ − Q₂ = {A} kJ"],answer:"A = {A} kJ"},
 {tag:L("2-masala","Задача 2"),text:L("Ideal dvigatelda sovitkich temperaturasi {t2} °C, FIK {e} %. Isitkich va sovitkich temperaturalari farqini toping.","В идеальном двигателе температура холодильника {t2} °C, КПД {e} %. Найдите разность температур нагревателя и холодильника."),
  v:{t2:62,e:50},rnd:{t2:[0,100,1],e:[20,70,5]},calc:function(v){v.T2=v.t2+273;v.T1=+(v.T2/(1-v.e/100)).toFixed(0);v.d=v.T1-v.T2},given:[["T₂","{T2} K",""],["η","{e} %",""]],find:"T₁ − T₂",steps:["T₁ = T₂/(1 − η) = {T1} K","T₁ − T₂ = {d} K"],answer:"ΔT = {d} K"},
 {tag:L("3-masala","Задача 3"),text:L("Avtomobil {s} km yo‘lda {V} L benzin sarfladi. Dvigatel quvvati {P} kW, tezlik {u} km/soat. FIKni toping (ρ = 710 kg/m³, q = 4,6·10⁷ J/kg).","Автомобиль на {s} км израсходовал {V} л бензина. Мощность {P} кВт, скорость {u} км/ч. Найдите КПД (ρ = 710 кг/м³, q = 4,6·10⁷ Дж/кг)."),
  v:{s:100,V:8,P:20,u:72},rnd:{s:[50,200,10],V:[5,15,1],P:[15,40,5],u:[54,108,18]},calc:function(v){v.t=Math.round(v.s/v.u*3600);v.A=+(v.P*v.t/1000).toFixed(1);v.m=+(.71*v.V).toFixed(2);v.Q=+(4.6e7*v.m/1e6).toFixed(1);v.e=+(v.A/v.Q*100).toFixed(1)},ok:function(v){var t=v.s/v.u*3600,e=v.P*1000*t/(4.6e7*.71*v.V);return e>.15&&e<.5},given:[["s","{s} km",""],["V","{V} L",""],["P","{P} kW",""],["υ","{u} km/soat",""]],find:"η",steps:["t = s/υ = {t} s","A = Pt = {A} MJ","m = ρV = {m} kg; Q = qm = {Q} MJ","η = A/Q ≈ {e} %"],answer:"η ≈ {e} %"}
],
games:[
 {type:"match",title:L("Kattalik va formula","Величина и формула"),pairs:[[L("Foydali ish","Полезная работа"),"Q₁ − Q₂"],[L("FIK","КПД"),"A/Q₁"],[L("Ideal FIK","Идеальный КПД"),"1 − T₂/T₁"],[L("Yoqilg‘i issiqligi","Теплота топлива"),"qm"],[L("Ish","Работа"),"Pt"]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Real dvigatel FIKi Karno FIKidan katta bo‘lishi mumkin.","КПД реального двигателя может быть больше КПД Карно."),false,""],[L("Dizel benzinli dvigateldan tejamkorroq.","Дизель экономичнее бензинового двигателя."),true,""]]}
],
test:[
 [L("η = 25 %, Q₁ = 800 J. Q₂ = ?","η = 25 %, Q₁ = 800 Дж. Q₂ = ?"),["600 J","200 J","1000 J","32 J"],""],
 [L("P = 10 kW, t = 100 s. A = ?","P = 10 кВт, t = 100 с. A = ?"),["1 MJ","100 kJ","10 kJ","1 kJ"],""],
 [L("T₁ = 800 K, T₂ = 400 K. η_max = ?","T₁ = 800 K, T₂ = 400 K. η_max = ?"),["50 %","40 %","200 %","25 %"],""]
]});
})();
