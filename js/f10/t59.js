/* Fizika 10 · 59-mavzu: Masalalar yechish (darslik, 184–185-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:59,page:184,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/5e3APg3jWkA","https://youtu.be/NBKgz2t9UXo"),
hook:{q:L("MRT apparatining o‘ta o‘tkazuvchan g‘altagida bir necha megajoul energiya to‘plangan. Agar o‘ta o‘tkazuvchanlik to‘satdan buzilsa, nima bo‘ladi?","В сверхпроводящей катушке МРТ запасено несколько мегаджоулей энергии. Что будет, если сверхпроводимость внезапно нарушится?"),
 a:L("W = LI²/2 energiya bir zumda issiqlikka aylanadi va g‘altakni sovutayotgan suyuq geliy shiddat bilan bug‘lanadi (bu hodisa «quench» deyiladi). Shuning uchun MRT xonalarida maxsus gaz chiqarish quvurlari bor. Bugun magnit maydon energiyasi va moddalarning magnit xossalariga doir masalalarni yechamiz.","Энергия W = LI²/2 мгновенно превращается в тепло, и жидкий гелий, охлаждающий катушку, бурно испаряется (это называют «квенч»). Поэтому в помещениях МРТ есть специальные газоотводы. Сегодня решаем задачи на энергию магнитного поля и магнитные свойства веществ.")},
goals:[L("Magnit maydon energiyasi va uning zichligi","Энергия магнитного поля и её плотность"),L("Magnit singdiruvchanlik: B = μB₀","Магнитная проницаемость: B = μB₀"),L("VII bob bo‘yicha takrorlash","Повторение по главе VII")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Maydon energiyasi","Энергия поля"),"W = LI²/2 = ΦI/2"],[L("Energiya zichligi","Плотность энергии"),"w = W/V = B²/(2μμ₀)"],[L("Moddada","В веществе"),"B = μB₀"],[L("Oqim","Поток"),"Φ = BS ; Φ = LI"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("W = 4 mJ, L = 0,2 H. I = ?","W = 4 мДж, L = 0,2 Гн. I = ?"),L("I = √(2W/L) = √(2·4·10⁻³/0,2) = 0,2 A.","I = √(2W/L) = √(2·4·10⁻³/0,2) = 0,2 А.")],
  [L("B₀ = 2·10⁻⁴ T, nikel o‘zak (μ = 800), S = 10 cm². B va Φ?","B₀ = 2·10⁻⁴ Тл, никелевый сердечник (μ = 800), S = 10 см². B и Φ?"),L("B = μB₀ = 0,16 T; Φ = BS = 0,16·10⁻³ = 1,6·10⁻⁴ Wb.","B = μB₀ = 0,16 Тл; Φ = BS = 0,16·10⁻³ = 1,6·10⁻⁴ Вб.")]]}
],
sims:[{type:"selfind",title:L("Magnit xossalar","Магнитные свойства"),task:L("Nikel va po‘lat o‘zak uchun B ni yozib oling. B = μB₀ bilan tekshiring.","Запишите B для никеля и стали. Проверьте по B = μB₀."),mode:1}],
problems:[
 {tag:L("Namuna 1","Пример 1"),text:L("L = {L} H g‘altakdan {I} A tok o‘tmoqda. Magnit maydon energiyasini toping.","Через катушку L = {L} Гн идёт ток {I} А. Найдите энергию магнитного поля."),
  v:{L:.6,I:5},rnd:{L:[.1,5,.1],I:[1,20,1]},calc:function(v){v.W=+(v.L*v.I*v.I/2).toFixed(2)},
  given:[["L","{L} H",""],["I","{I} A",""]],find:"W",steps:["W = LI²/2 = {L}·{I}²/2 = {W} J"],answer:"W = {W} J"},
 {tag:L("Namuna 3","Пример 3"),text:L("G‘altak ichida B₀ = {B0}·10⁻⁴ T. Po‘lat o‘zak kiritilganda B = {B} T bo‘ldi. μ = ?","Внутри катушки B₀ = {B0}·10⁻⁴ Тл. С сердечником из стали B = {B} Тл. μ = ?"),
  v:{B0:2,B:1.2},rnd:{B0:[1,5,1],B:[.2,2,.1]},calc:function(v){v.m=Math.round(v.B/(v.B0*1e-4))},
  given:[["B₀","{B0}·10⁻⁴ T",""],["B","{B} T",""]],find:"μ",steps:["μ = B/B₀ = {B}/({B0}·10⁻⁴) = {m}"],answer:"μ = {m}"},
 {tag:L("44-mashq · 1","Упр. 44 · 1"),text:L("Uzunligi {l} cm, kesimi {S} cm² solenoid induktivligi {L}·10⁻⁷ H. Ichida energiya zichligi {w}·10⁻³ J/m³ bo‘lishi uchun tok qancha bo‘lishi kerak?","Соленоид длиной {l} см, сечением {S} см², индуктивность {L}·10⁻⁷ Гн. Какой ток нужен для плотности энергии {w}·10⁻³ Дж/м³?"),
  v:{l:60,S:4,L:4,w:2},rnd:{l:[20,100,10],S:[1,10,1],L:[1,10,1],w:[1,10,1]},calc:function(v){var V=v.l/100*v.S*1e-4;v.W=+(v.w*1e-3*V*1e7).toFixed(3);v.I=+Math.sqrt(2*v.w*1e-3*V/(v.L*1e-7)).toFixed(3)},
  given:[["l","{l} cm",""],["S","{S} cm²",""],["L","{L}·10⁻⁷ H",""],["w","{w}·10⁻³ J/m³",""]],find:"I",steps:["W = wV = w·l·S ≈ {W}·10⁻⁷ J","I = √(2W/L) ≈ {I} A"],answer:"I ≈ {I} A"},
 {tag:L("Takrorlash","Повторение"),text:L("L = {L} H g‘altakda tok {t} s da 0 dan {I} A gacha tekis oshdi. O‘zinduksiya EYK va oxirgi maydon energiyasini toping.","В катушке L = {L} Гн ток за {t} с равномерно вырос до {I} А. Найдите ЭДС самоиндукции и конечную энергию поля."),
  v:{t:.5,I:4,L:.3},rnd:{t:[.1,2,.1],I:[1,10,1],L:[.1,2,.1]},calc:function(v){v.E=+(v.L*v.I/v.t).toFixed(2);v.W=+(v.L*v.I*v.I/2).toFixed(2)},
  given:[["L","{L} H",""],["ΔI","{I} A",""],["Δt","{t} s",""]],find:"ℰ, W",steps:["ℰ = LΔI/Δt = {E} V","W = LI²/2 = {W} J"],answer:"ℰ = {E} V; W = {W} J"}
],
games:[
 {type:"match",title:L("Masala ↔ javob","Задача ↔ ответ"),pairs:[[L("L = 0,6 H, I = 5 A","L = 0,6 Гн, I = 5 А"),L("W = 7,5 J","W = 7,5 Дж")],[L("W = 4 mJ, L = 0,2 H","W = 4 мДж, L = 0,2 Гн"),L("I = 0,2 A","I = 0,2 А")],[L("B₀ = 2·10⁻⁴ T, B = 1,2 T","B₀ = 2·10⁻⁴ Тл, B = 1,2 Тл"),"μ = 6000"],[L("W = 2 J, I = 2 A","W = 2 Дж, I = 2 А"),L("L = 1 H","L = 1 Гн")],[L("W = 1 J, L = 0,5 H","W = 1 Дж, L = 0,5 Гн"),L("I = 2 A","I = 2 А")]]},
 {type:"order",title:L("VII bob xronologiyasi","Хронология главы VII"),rounds:[{q:L("Kashfiyotlarni tartiblang","Расставьте открытия по порядку"),items:[L("Ersted: tok magnit strelkani buradi (1820)","Эрстед: ток поворачивает стрелку (1820)"),L("Amper: toklarning o‘zaro ta’siri (1820)","Ампер: взаимодействие токов (1820)"),L("Faradey: elektromagnit induksiya (1831)","Фарадей: электромагнитная индукция (1831)"),L("Yakobi: elektr dvigatel (1834)","Якоби: электродвигатель (1834)"),L("Lorens: zaryadga magnit kuch (1895)","Лоренц: магнитная сила на заряд (1895)")],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Tok 3 marta oshsa, maydon energiyasi 9 marta oshadi.","При утроении тока энергия поля вырастает в 9 раз."),true,""],[L("Nikel uchun μ ≈ 800.","Для никеля μ ≈ 800."),true,""],[L("Energiya zichligi B ga to‘g‘ri proporsional.","Плотность энергии прямо пропорциональна B."),false,"w ~ B²"]]}
],
test:[
 [L("W = 4 mJ, L = 0,2 H. I =","W = 4 мДж, L = 0,2 Гн. I ="),[L("0,2 A","0,2 А"),L("0,04 A","0,04 А"),L("2 A","2 А"),L("20 A","20 А")],""],
 [L("Nikel o‘zak (μ = 800), B₀ = 2·10⁻⁴ T. B =","Никелевый сердечник (μ = 800), B₀ = 2·10⁻⁴ Тл. B ="),[L("0,16 T","0,16 Тл"),L("1,6 T","1,6 Тл"),L("0,016 T","0,016 Тл"),L("4·10⁻⁷ T","4·10⁻⁷ Тл")],""],
 [L("W = 2 J, I = 2 A. L =","W = 2 Дж, I = 2 А. L ="),[L("1 H","1 Гн"),L("0,5 H","0,5 Гн"),L("4 H","4 Гн"),L("2 H","2 Гн")],""],
 [L("Energiya zichligi:","Плотность энергии:"),["w = B²/(2μμ₀)","w = μμ₀B","w = B/(2μ₀)","w = LI"],""]
]
});
})();
