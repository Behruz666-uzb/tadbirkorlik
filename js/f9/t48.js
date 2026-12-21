/* Fizika 9 · 48-mavzu: Masalalar yechish (darslik, 142-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:48,page:142,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/0XMKBK3ubgQ","https://youtu.be/4AhDXZ4P2Jo"),
hook:{q:L("Shisha — havo chegarasida chegaraviy burchak 37°. Yorug‘likning shishadagi tezligini qanday topish mumkin?","На границе стекло — воздух предельный угол 37°. Как найти скорость света в стекле?"),
 a:L("sin α₀ = 1/n = υ/c, demak υ = c·sin 37° = 3·10⁸·0,6 = <b>1,8·10⁸ m/s</b>.","sin α₀ = 1/n = υ/c, значит υ = c·sin 37° = 3·10⁸·0,6 = <b>1,8·10⁸ м/с</b>.")},
goals:[L("To‘la ichki qaytishga oid masalalar yechish","Решать задачи на полное внутреннее отражение"),L("Chegaraviy burchak, n va υ ni bog‘lash","Связывать предельный угол, n и υ"),L("Ikki muhit uchun umumiy formulani qo‘llash","Применять общую формулу для двух сред")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Havoga chiqishda","При выходе в воздух"),"sin α₀ = 1/n",""],[L("Ikki muhit (n₁ > n₂)","Две среды (n₁ > n₂)"),"sin α₀ = n₂/n₁",""],[L("Tezlik orqali","Через скорость"),"sin α₀ = υ/c",""],[L("Shart","Условие"),"α ≥ α₀",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("1-masala. α = 30° da β = 45° (nur zich muhitdan chiqmoqda). α₀ = ?","Задача 1. При α = 30° β = 45° (луч выходит из плотной среды). α₀ = ?"),L("n = sin 45°/sin 30° = √2; sin α₀ = 1/√2 ⇒ α₀ = <b>45°</b>.","n = sin 45°/sin 30° = √2; sin α₀ = 1/√2 ⇒ α₀ = <b>45°</b>.")],[L("2-masala. Shisha — havo, α₀ = 37°. υ = ?","Задача 2. Стекло — воздух, α₀ = 37°. υ = ?"),L("υ = c·sin α₀ = 3·10⁸·0,6 = <b>1,8·10⁸ m/s</b>.","υ = c·sin α₀ = 3·10⁸·0,6 = <b>1,8·10⁸ м/с</b>.")]]},
 {k:"fact",tag:L("Diqqat","Внимание"),h:L("Qachon to‘la qaytish yo‘q","Когда полного отражения нет"),p:L("Agar nur optik siyrak muhitdan zichroq muhitga o‘tsa (masalan havodan suvga), to‘la ichki qaytish hech qachon kuzatilmaydi — formula sin α₀ > 1 beradi.","Если луч переходит из оптически менее плотной среды в более плотную (например, из воздуха в воду), полного внутреннего отражения не бывает — формула даёт sin α₀ > 1.")}
],
sims:[{type:"ray",title:L("Chegaraviy burchakni o‘lchang","Измерьте предельный угол"),task:L("Suv → havo va olmos → havo uchun α₀ ni toping, formula bilan solishtiring.","Найдите α₀ для вода → воздух и алмаз → воздух, сравните с формулой."),mode:2}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Nur suvdan (n = 1,33) havoga o‘tmoqda. To‘la ichki qaytish uchun tushish burchagi qanday bo‘lishi kerak?","Луч выходит из воды (n = 1,33) в воздух. Каким должен быть угол падения для полного отражения?"),
  v:{},calc:function(v){v.s=+(1/1.33).toFixed(3);v.a=+(Math.asin(1/1.33)*180/Math.PI).toFixed(1)},given:[["n","1,33",""]],find:"α₀",steps:["sin α₀ = 1/n = 1/1,33 = {s}","α₀ ≈ {a}° ⇒ α ≥ {a}°"],answer:"α ≥ {a}°"},
 {tag:L("2-masala","Задача 2"),text:L("Chegaraviy burchak {a}°. Moddaning sindirish ko‘rsatkichi qancha?","Предельный угол {a}°. Каков показатель преломления вещества?"),
  v:{a:34},rnd:{a:[25,50,1]},calc:function(v){v.n=+(1/Math.sin(v.a*Math.PI/180)).toFixed(2)},given:[["α₀","{a}°",""]],find:"n",steps:["n = 1/sin α₀ = 1/sin {a}°","n ≈ {n}"],answer:"n ≈ {n}"},
 {tag:L("3-masala","Задача 3"),text:L("Shisha — havo chegarasida α₀ = {a}°. Shishadagi yorug‘lik tezligi?","На границе стекло — воздух α₀ = {a}°. Скорость света в стекле?"),
  v:{a:37},rnd:{a:[35,45,1]},calc:function(v){v.s=+Math.sin(v.a*Math.PI/180).toFixed(3);v.u=+(3*v.s).toFixed(2)},given:[["α₀","{a}°",""],["c","3·10⁸ m/s",""]],find:"υ",steps:["υ = c·sin α₀ = 3·10⁸ · {s}","υ ≈ {u}·10⁸ m/s"],answer:"υ ≈ {u}·10⁸ m/s"},
 {tag:L("4-masala","Задача 4"),text:L("Nur n₁ = 1,5 muhitdan ikkinchi muhitga {a}° da tushganda to‘la qaytish boshlandi. Ikkinchi muhit sindirish ko‘rsatkichi?","Луч из среды с n₁ = 1,5 падает на вторую среду под {a}°, и начинается полное отражение. Показатель второй среды?"),
  v:{a:53},rnd:{a:[45,70,1]},calc:function(v){v.n=+(1.5*Math.sin(v.a*Math.PI/180)).toFixed(2)},given:[["n₁","1,5",""],["α₀","{a}°",""]],find:"n₂",steps:["sin α₀ = n₂/n₁ ⇒ n₂ = n₁·sin α₀","n₂ = 1,5 · sin {a}° ≈ {n}"],answer:"n₂ ≈ {n}"},
 {tag:L("5-masala","Задача 5"),text:L("Nur birinchi muhitdan n₂ = 1,2 muhitga {a}° da tushganda to‘la qaytish kuzatildi. Birinchi muhit ko‘rsatkichi?","Луч из первой среды падает на среду с n₂ = 1,2 под {a}°, наблюдается полное отражение. Показатель первой среды?"),
  v:{a:47},rnd:{a:[40,70,1]},calc:function(v){v.n=+(1.2/Math.sin(v.a*Math.PI/180)).toFixed(2)},given:[["n₂","1,2",""],["α₀","{a}°",""]],find:"n₁",steps:["n₁ = n₂ / sin α₀ = 1,2 / sin {a}°","n₁ ≈ {n}"],answer:"n₁ ≈ {n}"}
],
games:[
 {type:"match",title:L("Modda va chegaraviy burchak","Вещество и предельный угол"),pairs:[[L("Suv (1,33)","Вода (1,33)"),"≈ 49°"],[L("Shisha (1,5)","Стекло (1,5)"),"≈ 42°"],[L("Yoqut (1,76)","Рубин (1,76)"),"≈ 35°"],[L("Olmos (2,42)","Алмаз (2,42)"),"≈ 24°"]]},
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Ikki muhit","Две среды"),f:"sin α₀ = {?}",opts:["n₂/n₁","n₁/n₂","n₁n₂","n₁ − n₂"]},{q:L("Tezlik orqali","Через скорость"),f:"υ = c · {?}",opts:["sin α₀","1/sin α₀","cos α₀","tg α₀"]}]}
],
test:[
 [L("n = 2 bo‘lsa, α₀ =","Если n = 2, то α₀ ="),["30°","60°","45°","90°"],""],
 [L("α₀ = 45° bo‘lsa, n =","Если α₀ = 45°, то n ="),["√2","2","1/√2","1,5"],""],
 [L("α₀ = 37° (sin = 0,6) bo‘lsa, υ =","Если α₀ = 37° (sin = 0,6), то υ ="),["1,8·10⁸ m/s","5·10⁸ m/s","2·10⁸ m/s","0,6·10⁸ m/s"],""],
 [L("Havo → suv o‘tishda to‘la qaytish:","Полное отражение при переходе воздух → вода:"),[L("bo‘lmaydi","не бывает"),L("α > 49° da","при α > 49°"),L("α > 42° da","при α > 42°"),L("har doim","всегда")],""]
]});
})();
