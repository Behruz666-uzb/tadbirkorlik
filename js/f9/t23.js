/* Fizika 9 · 23-mavzu: Masalalar yechish (darslik, 70–71-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:23,page:70,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/rgm2nWqzDmw","https://youtu.be/OJPPihdtmyg"),
hook:{q:L("Velosiped nasosini tez bossangiz, uning tagi qiziydi. Bu issiqlik qayerdan keladi — ishqalanishdanmi?","Если быстро качать велосипедный насос, его низ нагревается. Откуда тепло — только от трения?"),
 a:L("Asosan havoning <b>adiabatik siqilishidan</b>: Q ≈ 0, shuning uchun bajarilgan ish butunlay ichki energiyaga aylanadi — ΔU = A′.","В основном от <b>адиабатного сжатия</b> воздуха: Q ≈ 0, поэтому работа целиком идёт на внутреннюю энергию — ΔU = A′.")},
goals:[L("Termodinamikaning birinchi qonuniga oid masalalar yechish","Решать задачи на первый закон термодинамики"),L("Ish, issiqlik va ichki energiyaning ishorasini to‘g‘ri olish","Правильно учитывать знаки работы, теплоты и внутренней энергии"),L("Yonish issiqligi va FIKni hisoblash","Вычислять теплоту сгорания и КПД")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Birinchi qonun","Первый закон"),"Q = ΔU + A",""],[L("Ichki energiya o‘zgarishi","Изменение внутренней энергии"),"ΔU = (3/2)νRΔT",""],[L("Izobarik ish","Работа при p = const"),"A = pΔV = νRΔT",""],[L("Yonish issiqligi","Теплота сгорания"),"Q = qm",""],[L("FIK","КПД"),"η = Q_foyd/Q_to‘liq",""]]},
 {k:"list",tag:L("Ishoralar","Знаки"),h:L("Qoidalar","Правила"),items:[L("Q > 0 — gaz issiqlik oladi; Q < 0 — beradi.","Q > 0 — газ получает теплоту; Q < 0 — отдаёт."),L("A > 0 — gaz kengayib ish bajaradi; A < 0 — gaz siqiladi.","A > 0 — газ расширяется и совершает работу; A < 0 — газ сжимают."),L("ΔU > 0 — gaz isiydi; ΔU < 0 — soviydi.","ΔU > 0 — газ нагревается; ΔU < 0 — охлаждается.")]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("Gaz 3 kJ issiqlik olib, ichki energiyasi 1 kJ ga ortdi. Gaz ishi?","Газ получил 3 кДж теплоты, внутренняя энергия выросла на 1 кДж. Работа газа?"),L("A = Q − ΔU = <b>2 kJ</b> (gaz kengaygan).","A = Q − ΔU = <b>2 кДж</b> (газ расширился).")],[L("Adiabatik siqishda tashqi kuchlar 500 J ish bajardi. ΔU?","При адиабатном сжатии внешние силы совершили 500 Дж. ΔU?"),L("Q = 0 ⇒ ΔU = A′ = <b>+500 J</b>, gaz qiziydi.","Q = 0 ⇒ ΔU = A′ = <b>+500 Дж</b>, газ нагревается.")]]}
],
sims:[{type:"law1",title:L("Tekshirib ko‘ring","Проверьте себя"),task:L("Adiabatik siqishda Q, ΔU va A ni kuzating. Nega Q = 0?","Следите за Q, ΔU и A при адиабатном сжатии. Почему Q = 0?"),proc:3}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Gaz {Q} kJ issiqlik olib, ichki energiyasi {dU} kJ ga ortdi. Gaz qanday ish bajardi?","Газ получил {Q} кДж теплоты, его внутренняя энергия выросла на {dU} кДж. Какую работу совершил газ?"),
  v:{Q:3,dU:1},rnd:{Q:[2,20,1],dU:[1,10,1]},ok:function(v){return v.dU<v.Q},calc:function(v){v.A=v.Q-v.dU},given:[["Q","{Q} kJ",""],["ΔU","{dU} kJ",""]],find:"A",steps:["A = Q − ΔU = {Q} − {dU}","A = {A} kJ"],answer:"A = {A} kJ"},
 {tag:L("2-masala","Задача 2"),text:L("{m} g geliy (M = 4 g/mol) izoxorik ravishda {t1} °C dan {t2} °C gacha isitildi. Qancha issiqlik berilgan?","{m} г гелия (M = 4 г/моль) изохорно нагрели от {t1} °C до {t2} °C. Сколько теплоты передано?"),
  v:{m:8,t1:20,t2:120},rnd:{m:[4,40,4],t1:[0,40,10],t2:[60,300,20]},calc:function(v){v.nu=v.m/4;v.Q=+(1.5*v.nu*8.31*(v.t2-v.t1)).toFixed(0)},given:[["m","{m} g",""],["ΔT","{t2} − {t1} K",""]],find:"Q",steps:["A = 0 ⇒ Q = ΔU","Q = (3/2)(m/M)RΔT = 1,5 · {nu} · 8,31 · ({t2} − {t1})","Q ≈ {Q} J"],answer:"Q ≈ {Q} J"},
 {tag:L("3-masala","Задача 3"),text:L("Primusda {mk} g kerosin yoqib, {mw} kg suv 20 °C dan 100 °C gacha isitildi. Primus FIKini toping (q = 4,6·10⁷ J/kg).","На примусе, сжёгши {mk} г керосина, нагрели {mw} кг воды от 20 °C до 100 °C. Найдите КПД примуса (q = 4,6·10⁷ Дж/кг)."),
  v:{mk:50,mw:2},rnd:{mk:[30,100,10],mw:[1,4,.5]},calc:function(v){v.Qs=4200*v.mw*80;v.Qt=4.6e7*v.mk/1000;v.e=+(v.Qs/v.Qt*100).toFixed(1);v.Qsk=+(v.Qs/1000).toFixed(0);v.Qtk=+(v.Qt/1000).toFixed(0)},ok:function(v){return v.Qs<v.Qt},given:[["m_k","{mk} g",""],["m_s","{mw} kg",""],["q","4,6·10⁷ J/kg",""]],find:"η",steps:["Q_foyd = cmΔt = {Qsk} kJ","Q_to‘liq = qm = {Qtk} kJ","η = Q_foyd/Q_to‘liq ≈ {e} %"],answer:"η ≈ {e} %"}
],
games:[
 {type:"bins",title:L("Gaz isidimi yoki sovidimi?","Газ нагрелся или охладился?"),bins:[[L("Isidi (ΔU > 0)","Нагрелся (ΔU > 0)"),"#fb7185"],[L("Sovidi (ΔU < 0)","Охладился (ΔU < 0)"),"#38bdf8"],[L("T o‘zgarmadi","T не изменилась"),"#94a3b8"]],items:[[L("Q = 5 J, A = 2 J","Q = 5 Дж, A = 2 Дж"),0,""],[L("Q = 0, A = 3 J","Q = 0, A = 3 Дж"),1,""],[L("Q = 4 J, A = 4 J","Q = 4 Дж, A = 4 Дж"),2,""],[L("Q = −2 J, A = 0","Q = −2 Дж, A = 0"),1,""],[L("Q = 0, A = −6 J","Q = 0, A = −6 Дж"),0,""]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Gaz siqilganda uning ishi manfiy.","При сжатии работа газа отрицательна."),true,""],[L("Q = ΔU + A da hamma kattaliklar har doim musbat.","В Q = ΔU + A все величины всегда положительны."),false,""]]}
],
test:[
 [L("Q = 8 kJ, ΔU = 5 kJ. A = ?","Q = 8 кДж, ΔU = 5 кДж. A = ?"),["3 kJ","13 kJ","−3 kJ","5 kJ"],""],
 [L("Adiabatik siqishda gaz:","При адиабатном сжатии газ:"),[L("qiziydi","нагревается"),L("soviydi","охлаждается"),L("T o‘zgarmaydi","T не меняется"),L("suyuqlanadi","сжижается")],""],
 [L("FIK = 40 %, Q_to‘liq = 10 MJ. Q_foyd = ?","КПД = 40 %, Q_полн = 10 МДж. Q_пол = ?"),["4 MJ","6 MJ","25 MJ","0,4 MJ"],""]
]});
})();
