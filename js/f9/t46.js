/* Fizika 9 · 46-mavzu: Masalalar yechish (darslik, 138-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:46,page:138,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/C3Dc1Qzioeg","https://youtu.be/RWSfQUeFvH0"),
hook:{q:L("Vakuumda yorug‘lik 45 cm o‘tadigan vaqtda suyuqlikda 30 cm o‘tadi. Suyuqlikning sindirish ko‘rsatkichi qancha?","За время, пока свет проходит 45 см в вакууме, в жидкости он проходит 30 см. Каков показатель преломления жидкости?"),
 a:L("Vaqt bir xil, demak tezliklar nisbati yo‘llar nisbatiga teng: n = c/υ = s₁/s₂ = 45/30 = <b>1,5</b>.","Время одинаково, значит отношение скоростей равно отношению путей: n = c/υ = s₁/s₂ = 45/30 = <b>1,5</b>.")},
goals:[L("Qaytish va sinish qonunlariga oid masalalar yechish","Решать задачи на законы отражения и преломления"),L("Sindirish ko‘rsatkichi va tezlik bog‘lanishini qo‘llash","Применять связь показателя преломления и скорости"),L("Nur yo‘lini chizmada tasvirlash","Изображать ход луча на чертеже")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Qaytish qonuni","Закон отражения"),"γ = α",""],[L("Sinish qonuni","Закон преломления"),"sin α / sin β = n₂₁ = n₂/n₁",""],[L("Absolyut ko‘rsatkich","Абсолютный показатель"),"n = c/υ",""],[L("Nisbiy ko‘rsatkich","Относительный показатель"),"n₂₁ = υ₁/υ₂",""],[L("Burchaklar","Углы"),L("perpendikulardan o‘lchanadi","отсчитываются от перпендикуляра"),""]]},
 {k:"list",tag:L("Yechish tartibi","Порядок решения"),h:L("Optik masala qanday yechiladi","Как решать оптическую задачу"),items:[L("Chizma chizing: chegara, perpendikular, tushgan va singan nurlar.","Сделайте чертёж: граница, перпендикуляр, падающий и преломлённый лучи."),L("Burchaklarni sirtdan emas, perpendikulardan o‘lchang.","Углы отсчитывайте от перпендикуляра, а не от поверхности."),L("Qaysi muhit optik zichroq ekanini aniqlang: zichroqda burchak kichik.","Определите, какая среда оптически плотнее: в ней угол меньше."),L("sin qiymatlarini jadvaldan oling, javobni tekshiring.","Значения синусов берите из таблицы, проверьте ответ.")]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("1-masala. α = 60°, β = 30°. n₂₁ = ?","Задача 1. α = 60°, β = 30°. n₂₁ = ?"),L("n₂₁ = sin 60° / sin 30° = (√3/2)/(1/2) = √3 ≈ <b>1,73</b>.","n₂₁ = sin 60° / sin 30° = (√3/2)/(1/2) = √3 ≈ <b>1,73</b>.")],[L("2-masala. Vakuumda s₁ = 45 cm, suyuqlikda s₂ = 30 cm (bir xil vaqtda). n = ?","Задача 2. В вакууме s₁ = 45 см, в жидкости s₂ = 30 см (за одно время). n = ?"),L("n = c/υ = s₁/s₂ = 45/30 = <b>1,5</b>.","n = c/υ = s₁/s₂ = 45/30 = <b>1,5</b>.")]]}
],
sims:[{type:"ray",title:L("Javobni tekshiring","Проверьте ответ"),task:L("Havo → shisha uchun α = 60° qo‘ying. β ni o‘qing va sin α / sin β ni hisoblang.","Для воздух → стекло поставьте α = 60°. Прочитайте β и вычислите sin α / sin β."),mode:1}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Tushish burchagi {a}°, sinish burchagi {b}°. Ikkinchi muhitning birinchiga nisbatan sindirish ko‘rsatkichini toping.","Угол падения {a}°, угол преломления {b}°. Найдите показатель преломления второй среды относительно первой."),
  v:{a:60,b:30},rnd:{a:[40,70,5],b:[20,35,5]},calc:function(v){v.n=+(Math.sin(v.a*Math.PI/180)/Math.sin(v.b*Math.PI/180)).toFixed(2)},given:[["α","{a}°",""],["β","{b}°",""]],find:"n₂₁",steps:["n₂₁ = sin α / sin β = sin {a}° / sin {b}°","n₂₁ ≈ {n}"],answer:"n₂₁ ≈ {n}"},
 {tag:L("2-masala","Задача 2"),text:L("Bir xil vaqtda yorug‘lik vakuumda {s1} cm, suyuqlikda {s2} cm o‘tdi. Suyuqlikning sindirish ko‘rsatkichi?","За одно и то же время свет прошёл {s1} см в вакууме и {s2} см в жидкости. Показатель преломления жидкости?"),
  v:{s1:45,s2:30},rnd:{s1:[40,60,1],s2:[25,40,1]},ok:function(v){return v.s1/v.s2>1.2&&v.s1/v.s2<2.5},calc:function(v){v.n=+(v.s1/v.s2).toFixed(2)},given:[["s₁","{s1} cm",""],["s₂","{s2} cm",""]],find:"n",steps:["n = c/υ = s₁/s₂ = {s1}/{s2}","n ≈ {n}"],answer:"n ≈ {n}"},
 {tag:L("3-masala","Задача 3"),text:L("Yorug‘lik suvdan (n = 1,33) shishaga (n = 1,5) {a}° burchak ostida tushdi. Sinish burchagi qancha?","Свет падает из воды (n = 1,33) на стекло (n = 1,5) под углом {a}°. Каков угол преломления?"),
  v:{a:45},rnd:{a:[20,70,5]},calc:function(v){v.sb=+(1.33*Math.sin(v.a*Math.PI/180)/1.5).toFixed(3);v.b=+(Math.asin(v.sb)*180/Math.PI).toFixed(1)},given:[["α","{a}°",""],["n₁","1,33",""],["n₂","1,5",""]],find:"β",steps:["sin β = n₁·sin α / n₂ = 1,33·sin {a}° / 1,5 = {sb}","β ≈ {b}°"],answer:"β ≈ {b}°"},
 {tag:L("4-masala","Задача 4"),text:L("Yorug‘likning suvdagi tezligi qancha (n = 1,33)?","Какова скорость света в воде (n = 1,33)?"),
  v:{},calc:function(v){v.u=+(3/1.33).toFixed(2)},given:[["n","1,33",""],["c","3·10⁸ m/s",""]],find:"υ",steps:["υ = c/n = 3·10⁸ / 1,33","υ ≈ {u}·10⁸ m/s"],answer:"υ ≈ {u}·10⁸ m/s"},
 {tag:L("5-masala","Задача 5"),text:L("Nur yassi ko‘zguga {a}° burchak ostida tushdi. Ko‘zguni {d}° ga burilsa, qaytgan nur necha gradusga buriladi?","Луч падает на плоское зеркало под углом {a}°. На сколько градусов повернётся отражённый луч, если зеркало повернуть на {d}°?"),
  v:{a:30,d:10},rnd:{a:[20,50,5],d:[5,20,5]},calc:function(v){v.r=2*v.d},given:[["α","{a}°",""],["φ","{d}°",""]],find:"Δ",steps:[L("Ko‘zgu φ ga burilsa, tushish va qaytish burchaklari φ ga o‘zgaradi","При повороте зеркала на φ углы падения и отражения меняются на φ"),"Δ = 2φ = {r}°"],answer:"Δ = {r}°"}
],
games:[
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Sinish qonuni","Закон преломления"),f:"sin α / sin β = {?}",opts:["n₂/n₁","n₁/n₂","n₁·n₂","1/n₂"]},{q:L("Absolyut ko‘rsatkich","Абсолютный показатель"),f:"n = {?}",opts:["c/υ","υ/c","c·υ","c − υ"]},{q:L("Qaytish qonuni","Закон отражения"),f:"γ = {?}",opts:["α","2α","90° − α","β"]}]},
 {type:"updown",title:L("Ortadi yoki kamayadi?","Увеличится или уменьшится?"),qs:[[L("n ortsa, moddadagi yorug‘lik tezligi…","Если n увеличить, скорость света в веществе…"),"down",""],[L("Havodan suvga o‘tganda nur burchagi…","При переходе из воздуха в воду угол луча…"),"down",""],[L("Suvdan havoga o‘tganda nur burchagi…","При переходе из воды в воздух угол луча…"),"up",""]]}
],
test:[
 [L("α = 60°, β = 30° bo‘lsa, n₂₁ =","Если α = 60°, β = 30°, то n₂₁ ="),["√3","2","1/2","√2"],""],
 [L("n = 1,5 muhitda yorug‘lik tezligi:","Скорость света в среде с n = 1,5:"),["2·10⁸ m/s","4,5·10⁸ m/s","1,5·10⁸ m/s","3·10⁸ m/s"],""],
 [L("Burchaklar nimadan o‘lchanadi?","От чего отсчитываются углы?"),[L("perpendikulardan","от перпендикуляра"),L("chegara sirtidan","от поверхности"),L("gorizontdan","от горизонта"),L("nurdan","от луча")],""],
 [L("Ko‘zgu 15° ga burilsa, qaytgan nur buriladi:","Если зеркало повернуть на 15°, отражённый луч повернётся на:"),["30°","15°","7,5°","45°"],""]
]});
})();
