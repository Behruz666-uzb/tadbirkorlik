/* Fizika 10 · 23-mavzu: Masalalar yechish (darslik, 72–74-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:23,page:72,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/JxnfOazKrqo","https://youtu.be/A_5AaElh7Jg"),
hook:{q:L("Suv quvuri teshilib, 4 mm² tirqishdan suv 80 cm balandlikka otilmoqda. Bir kunda qancha suv isrof bo‘ladi? Taxmin qiling!","В водопроводе дыра: вода бьёт из щели 4 мм² на высоту 80 см. Сколько воды теряется за сутки? Попробуйте угадать!"),
 a:L("Tezlik υ = √(2gh) = 4 m/s. Har sekundda 4·10⁻⁶ m² · 4 m/s = 1,6·10⁻⁵ m³ oqadi. Bir sutkada (86 400 s) — 1,38 m³, ya’ni <b>1382 kg</b> suv! Kichik teshik — katta isrof.","Скорость υ = √(2gh) = 4 м/с. Каждую секунду вытекает 4·10⁻⁶ м² · 4 м/с = 1,6·10⁻⁵ м³. За сутки (86 400 с) — 1,38 м³, то есть <b>1382 кг</b> воды! Маленькая дыра — большие потери.")},
goals:[L("Oqim uzluksizligi masalalari","Задачи на неразрывность струи"),L("Bernulli va Torrichelli formulalari","Формулы Бернулли и Торричелли"),L("Suyuqlik sarfi","Расход жидкости")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("III bob formulalari","Формулы главы III"),items:[[L("Uzluksizlik","Неразрывность"),"S₁υ₁ = S₂υ₂"],[L("Hajmiy sarf","Объёмный расход"),"Q = Sυ = V/t"],[L("Bernulli","Бернулли"),"p + ρυ²/2 = const"],[L("Torrichelli","Торричелли"),"υ = √(2gh)"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[[L("Diametri 2 cm trubadan yarim soatda 500 l gaz o‘tdi. Tezlik?","Через трубу диаметром 2 см за полчаса прошло 500 л газа. Скорость?"),"υ = 4V/(πD²t) ≈ 0,88 m/s"],[L("Bo‘yi 5 m sisternada 50 cm balandlikda jo‘mrak. Oqish tezligi?","В цистерне высотой 5 м кран на высоте 50 см. Скорость истечения?"),"υ = √(2g(H − h)) ≈ 9,5 m/s"]]}
],
problems:[
 {tag:L("Namuna 1","Пример 1"),text:L("Diametri {D} cm trubadan {T} soatda {V} l gaz o‘tdi. Gazning oqim tezligini toping.","Через трубу диаметром {D} см за {T} ч прошло {V} л газа. Найдите скорость течения газа."),
  v:{D:2,T:.5,V:500},rnd:{D:[1,5,.5],T:[.5,2,.5],V:[100,1000,100]},calc:function(v){v.u=4*v.V/1000/(Math.PI*Math.pow(v.D/100,2)*v.T*3600)},
  given:[["D","{D} cm",""],["t",L("{T} soat","{T} ч"),""],["V","{V} l",""]],find:"υ",steps:["V = Sυt = (πD²/4)·υt ⇒ υ = 4V/(πD²t)","υ ≈ {u} m/s"],answer:"υ ≈ {u} m/s"},
 {tag:L("18-mashq · 2, 4","Упр. 18 · 2, 4"),text:L("Quvurning keng qismida suv tezligi {v} m/s. Diametri {k} marta kichik bo‘lgan tor qismida tezlik qancha?","В широкой части трубы скорость воды {v} м/с. Какова скорость в узкой части, диаметр которой в {k} раза меньше?"),
  v:{v:.2,k:1.5},rnd:{v:[.2,3,.1],k:[1.5,4,.5]},calc:function(v){v.u=v.v*v.k*v.k},
  given:[["υ₁","{v}","m/s"],["d₁/d₂","{k}",""]],find:"υ₂",steps:["S ~ d² ⇒ υ₂ = υ₁(d₁/d₂)² = {v}·{k}² = {u} m/s"],answer:"υ₂ = {u} m/s"},
 {tag:L("18-mashq · 5","Упр. 18 · 5"),text:L("Gorizontal quvurning keng qismida neft tezligi {v} m/s. Keng va tor qismlardagi bosimlar farqi {dp} kPa. Tor qismdagi tezlikni toping (ρ = 800 kg/m³).","В широкой части горизонтальной трубы скорость нефти {v} м/с. Разность давлений в широкой и узкой частях {dp} кПа. Найдите скорость в узкой части (ρ = 800 кг/м³)."),
  v:{v:2,dp:6.65},rnd:{v:[1,4,.5],dp:[1,20,.5]},calc:function(v){v.u=Math.sqrt(v.v*v.v+2*v.dp*1000/800)},
  given:[["υ₁","{v}","m/s"],["Δp","{dp} kPa",""],["ρ","800","kg/m³"]],find:"υ₂",steps:["p₁ − p₂ = ρ(υ₂² − υ₁²)/2","υ₂ = √(υ₁² + 2Δp/ρ) ≈ {u} m/s"],answer:"υ₂ ≈ {u} m/s"},
 {tag:L("18-mashq · 8","Упр. 18 · 8"),text:L("Quvur teshilib, {S} mm² tirqishdan suv {h} cm balandlikka otilmoqda. Bir sutkada qancha suv isrof bo‘ladi (g = 10 m/s²)?","Из отверстия {S} мм² в трубе вода бьёт на высоту {h} см. Сколько воды теряется за сутки (g = 10 м/с²)?"),
  v:{S:4,h:80},rnd:{S:[1,10,1],h:[20,200,10]},calc:function(v){v.u=Math.sqrt(20*v.h/100);v.Q=v.S*1e-6*v.u;v.m=v.Q*86400*1000},
  given:[["S","{S} mm²",""],["h","{h} cm",""]],find:"m",steps:["υ = √(2gh) = {u} m/s","Q = Sυ = {Q} m³/s","m = ρQt = 1000·{Q}·86400 ≈ {m} kg"],answer:"m ≈ {m} kg"},
 {tag:L("18-mashq · 9","Упр. 18 · 9"),text:L("Bo‘yi {H} m sisterna tagidagi jo‘mrak ochildi. Suyuqlik qanday tezlik bilan otiladi (g = 10 m/s²)?","Открыли кран у дна цистерны высотой {H} м. С какой скоростью вытекает жидкость (g = 10 м/с²)?"),
  v:{H:5},rnd:{H:[1,10,.5]},calc:function(v){v.u=Math.sqrt(20*v.H)},given:[["H","{H}","m"]],find:"υ",steps:["υ = √(2gH) = √(2·10·{H}) = {u} m/s"],answer:"υ = {u} m/s"},
 {tag:L("Mustaqil · 3","Самост. · 3"),text:L("Quvurdagi suv tezligi {v} m/s. Har soatda {m} kg suv o‘tsa, ko‘ndalang kesim yuzi qancha?","Скорость воды в трубе {v} м/с. Каждый час через неё проходит {m} кг воды. Какова площадь сечения?"),
  v:{v:2,m:7200},rnd:{v:[1,4,.5],m:[3600,36000,3600]},calc:function(v){v.S=v.m/1000/3600/v.v*1e4},
  given:[["υ","{v}","m/s"],["m/t",L("{m} kg/soat","{m} кг/ч"),""]],find:"S",steps:["Q = m/(ρt) = {m}/(1000·3600) m³/s","S = Q/υ = {S} cm²"],answer:"S = {S} cm²"}
],
games:[
 {type:"match",title:L("III bob: juftini top","Глава III: найди пару"),pairs:[[L("Uzluksizlik","Неразрывность"),"S₁υ₁ = S₂υ₂"],[L("Dinamik bosim","Динам. давление"),"ρυ²/2"],[L("Torrichelli","Торричелли"),"√(2gh)"],[L("Hajmiy sarf","Объёмный расход"),"Q = Sυ"],[L("Qanot kuchi","Сила крыла"),"(p₂ − p₁)S"],[L("Gidrostatik bosim","Гидростат. давление"),"ρgh"]]},
 {type:"tf",title:L("Tezkor savollar","Быстрые вопросы"),qs:[
  [L("S₂ = 5S₁ bo‘lsa, υ₁ = 5υ₂.","Если S₂ = 5S₁, то υ₁ = 5υ₂."),true,""],
  [L("Diametr 2 marta kichik joyda tezlik 2 marta katta.","Где диаметр вдвое меньше, скорость вдвое больше."),false,L("4 marta.","В 4 раза.")],
  [L("Tezlik 1,21 marta kamaysa, kesim 1,21 marta ortgan.","Если скорость уменьшилась в 1,21 раза, сечение увеличилось в 1,21 раза."),true,""],
  [L("5 m chuqurlikdan oqish tezligi 10 m/s.","Скорость истечения с глубины 5 м — 10 м/с."),true,""]]}
],
test:[
 [L("Diametri 2 marta kichik joyda tezlik (keng joyda 2 m/s):","Скорость там, где диаметр вдвое меньше (в широкой части 2 м/с):"),[L("8 m/s","8 м/с"),L("4 m/s","4 м/с"),L("1 m/s","1 м/с"),L("0,5 m/s","0,5 м/с")],""],
 [L("Hajmiy sarf formulasi:","Формула объёмного расхода:"),["Q = Sυ","Q = S/υ","Q = υ/S","Q = ρυ"],""],
 [L("Sisterna 5 m, jo‘mrak tagida. Tezlik (g = 10):","Цистерна 5 м, кран у дна. Скорость (g = 10):"),[L("10 m/s","10 м/с"),L("50 m/s","50 м/с"),L("5 m/s","5 м/с"),L("100 m/s","100 м/с")],""],
 [L("S₂ = 5S₁ bo‘lsa, υ₁/υ₂ =","Если S₂ = 5S₁, то υ₁/υ₂ ="),["5","1/5","25","1"],""],
 [L("Suv 1,25 m ga otildi (g = 10). Tezlik:","Вода бьёт на 1,25 м (g = 10). Скорость:"),[L("5 m/s","5 м/с"),L("25 m/s","25 м/с"),L("2,5 m/s","2,5 м/с"),L("12,5 m/s","12,5 м/с")],""],
 [L("7200 kg/soat, υ = 2 m/s. Kesim:","7200 кг/ч, υ = 2 м/с. Сечение:"),[L("10 cm²","10 см²"),L("1 cm²","1 см²"),L("100 cm²","100 см²"),L("36 cm²","36 см²")],""]
]
});
})();
