/* Fizika 9 · 43-mavzu: Masalalar yechish (IV bob yakuni) (darslik, 125–130-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:43,page:125,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/C50Sz5PhMT0","https://youtu.be/zNgDgNAbp9I"),
hook:{q:L("50 g bug‘ kondensatsiyalanganda ajralgan issiqlik bilan qancha muzni eritish mumkin?","Сколько льда можно растопить теплотой, выделившейся при конденсации 50 г пара?"),
 a:L("Q = rm = 2,3·10⁶·0,05 = 115 kJ; m_muz = Q/λ = 115/334 ≈ <b>0,34 kg</b> — bug‘ massasidan deyarli 7 marta ko‘p!","Q = rm = 2,3·10⁶·0,05 = 115 кДж; m_льда = Q/λ = 115/334 ≈ <b>0,34 кг</b> — почти в 7 раз больше массы пара!")},
goals:[L("IV bob formulalarini takrorlash","Повторить формулы IV главы"),L("Agregat holat o‘zgarishlariga oid masalalar yechish","Решать задачи на изменение агрегатного состояния"),L("Namlikka oid masalalar yechish","Решать задачи на влажность")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("IV bob formulalari","Формулы IV главы"),items:[[L("Sirt taranglik","Поверхностное натяжение"),"F = σl;  h = 2σ/(ρgr)",""],[L("Mexanik xossalar","Механические свойства"),"σ = F/S;  σ = Eε",""],[L("Erish","Плавление"),"Q = λm",""],[L("Bug‘lanish","Парообразование"),"Q = rm",""],[L("Namlik","Влажность"),"φ = ρ/ρ₀·100% = p/p₀·100%;  ρ = pM/(RT)",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("16 °C da φ = 70 %, ρ₀ = 13,6 g/m³. ρ = ?","При 16 °C φ = 70 %, ρ₀ = 13,6 г/м³. ρ = ?"),L("ρ = φρ₀ = 0,7·13,6 = <b>9,52 g/m³</b>.","ρ = φρ₀ = 0,7·13,6 = <b>9,52 г/м³</b>.")],[L("17 °C da bug‘ bosimi 2 kPa. Absolyut namlik?","При 17 °C давление пара 2 кПа. Абсолютная влажность?"),L("ρ = pM/(RT) = 2000·0,018/(8,31·290) ≈ <b>14,9 g/m³</b>.","ρ = pM/(RT) = 2000·0,018/(8,31·290) ≈ <b>14,9 г/м³</b>.")]]},
 {k:"list",tag:L("Takrorlash","Повторение"),h:L("IV bob asosiy g‘oyalari","Главные идеи IV главы"),items:[L("Suyuqlik sirti tarang parda kabi; ho‘llovchi suyuqlik kapillyarda ko‘tariladi.","Поверхность жидкости — как натянутая плёнка; смачивающая жидкость поднимается в капилляре."),L("Kristallar anizotrop va aniq erish temperaturasiga ega; amorf jismlar izotrop.","Кристаллы анизотропны и имеют точку плавления; аморфные тела изотропны."),L("Erish, bug‘lanishda issiqlik yutiladi; qotish, kondensatsiyada ajraladi.","При плавлении и парообразовании теплота поглощается; при кристаллизации и конденсации — выделяется."),L("Havo namligi shudring, tuman, bulut, yomg‘ir hosil bo‘lishini belgilaydi.","Влажность воздуха определяет образование росы, тумана, облаков, дождя.")]}
],
sims:[{type:"phase",title:L("Takrorlash","Повторение"),task:L("Muz → suv → bug‘ grafigida har bir qism uchun issiqlik formulasini yozing.","На графике лёд → вода → пар запишите формулу теплоты для каждого участка."),sub:0}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Massasi {m} g bug‘ kondensatsiyalanganda qancha issiqlik ajraladi? (r = 2,3·10⁶ J/kg)","Сколько теплоты выделится при конденсации {m} г пара? (r = 2,3·10⁶ Дж/кг)"),
  v:{m:50},rnd:{m:[10,500,10]},calc:function(v){v.Q=+(2.3e6*v.m/1000/1000).toFixed(1)},given:[["m","{m} g",""],["r","2,3·10⁶ J/kg",""]],find:"Q",steps:["Q = rm = 2,3·10⁶ · {m}·10⁻³","Q = {Q} kJ"],answer:"Q = {Q} kJ"},
 {tag:L("2-masala","Задача 2"),text:L("20 °C da havodagi bug‘ bosimi {p} kPa. To‘yingan bug‘ bosimi 2,33 kPa. Nisbiy namlik qancha?","При 20 °C давление пара в воздухе {p} кПа. Давление насыщенного пара 2,33 кПа. Какова относительная влажность?"),
  v:{p:1.54},rnd:{p:[.5,2.3,.05]},calc:function(v){v.f=+(v.p/2.33*100).toFixed(1)},given:[["p","{p} kPa",""],["p₀","2,33 kPa",""]],find:"φ",steps:["φ = p/p₀ = {p}/2,33","φ ≈ {f} %"],answer:"φ ≈ {f} %"},
 {tag:L("3-masala","Задача 3"),text:L("{t} °C li {m} kg muzni 100 °C li bug‘ga aylantirish uchun qancha issiqlik kerak?","Сколько теплоты нужно, чтобы {m} кг льда при {t} °C превратить в пар при 100 °C?"),
  v:{m:1,t:-10},rnd:{m:[.5,3,.5],t:[-20,0,5]},calc:function(v){v.Q1=+(2.1*v.m*(-v.t)).toFixed(0);v.Q2=+(334*v.m).toFixed(0);v.Q3=+(4.2*v.m*100).toFixed(0);v.Q4=+(2300*v.m).toFixed(0);v.Q=v.Q1+v.Q2+v.Q3+v.Q4},given:[["m","{m} kg",""],["t","{t} °C",""]],find:"Q",steps:[L("muzni isitish: ","нагрев льда: ")+"Q₁ = {Q1} kJ",L("erish: ","плавление: ")+"Q₂ = λm = {Q2} kJ",L("suvni isitish: ","нагрев воды: ")+"Q₃ = cmΔt = {Q3} kJ",L("bug‘lanish: ","парообразование: ")+"Q₄ = rm = {Q4} kJ","Q = {Q} kJ"],answer:"Q ≈ {Q} kJ"}
],
games:[
 {type:"bins",title:L("Issiqlik yutiladimi yoki ajraladimi?","Теплота поглощается или выделяется?"),bins:[[L("Yutiladi","Поглощается"),"#fb7185"],[L("Ajraladi","Выделяется"),"#38bdf8"]],items:[[L("Erish","Плавление"),0,""],[L("Qotish","Кристаллизация"),1,""],[L("Bug‘lanish","Испарение"),0,""],[L("Kondensatsiya","Конденсация"),1,""],[L("Qaynash","Кипение"),0,""],[L("Shudring tushishi","Выпадение росы"),1,""]]},
 {type:"match",title:L("Formula va jarayon","Формула и процесс"),pairs:[["Q = λm",L("erish","плавление")],["Q = rm",L("bug‘lanish","парообразование")],["Q = cmΔt",L("isitish","нагревание")],["h = 2σ/(ρgr)",L("kapillyarlik","капиллярность")],["σ = Eε",L("Guk qonuni","закон Гука")]]}
],
test:[
 [L("σ ning birligi:","Единица σ (пов. натяжения):"),["N/m","J","N/m²","Pa·s"],""],
 [L("Diametri 1,46 mm kapillyarda suv (σ = 0,073 N/m) qancha ko‘tariladi?","На какую высоту поднимется вода (σ = 0,073 Н/м) в капилляре диаметром 1,46 мм?"),["≈ 2 cm","≈ 2 mm","≈ 20 cm","≈ 0,2 mm"],""],
 [L("Bug‘lanish issiqligi qaysi formula bilan?","Теплота парообразования по формуле:"),["Q = rm","Q = λm","Q = qm","Q = cmΔt"],""],
 [L("Amorf jism:","Аморфное тело:"),[L("izotrop","изотропно"),L("anizotrop","анизотропно"),L("aniq erish temperaturasiga ega","имеет точку плавления"),L("kristall panjarali","имеет решётку")],""]
]});
})();
