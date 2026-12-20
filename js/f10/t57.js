/* Fizika 10 · 57-mavzu: Masalalar yechish (darslik, 179-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:57,page:179,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/we5_Cs3HsQU","https://youtu.be/B-dZ6SfqB2w"),
hook:{q:L("Diametri 3 cm, uzunligi 20 cm bo‘lgan g‘altakka 400 o‘ram sim o‘ralgan. Uning induktivligini chizg‘ich va kalkulyator bilan hisoblash mumkinmi?","На катушку диаметром 3 см и длиной 20 см намотано 400 витков. Можно ли рассчитать её индуктивность линейкой и калькулятором?"),
 a:L("Ha! Uzun solenoid uchun <span class=\"fx\">L = μ₀N²S/l</span>: S = πd²/4 ≈ 7,07·10⁻⁴ m², L = 4π·10⁻⁷·400²·7,07·10⁻⁴/0,2 ≈ 0,71 mH. Bu darsda induksiya, o‘zinduksiya va induktivlikka oid masalalarni yechamiz.","Да! Для длинного соленоида <span class=\"fx\">L = μ₀N²S/l</span>: S = πd²/4 ≈ 7,07·10⁻⁴ м², L = 4π·10⁻⁷·400²·7,07·10⁻⁴/0,2 ≈ 0,71 мГн. На этом уроке решаем задачи на индукцию, самоиндукцию и индуктивность.")},
goals:[L("Faradey qonuniga doir masalalar","Задачи на закон Фарадея"),L("O‘zinduksiya EYK va induktivlik","ЭДС самоиндукции и индуктивность"),L("Solenoid induktivligi va oqimi","Индуктивность и поток соленоида")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("VII bob formulalari (2-qism)","Формулы главы VII (часть 2)"),items:[[L("Faradey qonuni","Закон Фарадея"),"ℰ = −N·ΔΦ/Δt"],[L("O‘zinduksiya","Самоиндукция"),"ℰ = −L·ΔI/Δt"],[L("Induktivlik","Индуктивность"),"Φ = LI"],[L("Solenoid","Соленоид"),"L = μ₀N²S/l ; B = μ₀NI/l"],[L("Oqim","Поток"),"Φ = BS·cosα"]]},
 {k:"reveal",tag:L("Namuna","Пример"),h:L("Darslikdagi namuna","Пример из учебника"),items:[
  [L("ΔI/Δt = 50 A/s da solenoid uchlarida 0,075 V o‘zinduksiya EYK hosil bo‘ldi. L = ?","При ΔI/Δt = 50 А/с на концах соленоида возникла ЭДС самоиндукции 0,075 В. L = ?"),L("L = ℰ/(ΔI/Δt) = 0,075/50 = 1,5·10⁻³ H.","L = ℰ/(ΔI/Δt) = 0,075/50 = 1,5·10⁻³ Гн.")]]}
],
sims:[{type:"selfind",title:L("O‘zinduksiya","Самоиндукция"),task:L("L = 0,5 H va L = 5 H da lampaning yonish vaqtini solishtiring. τ = L/R qanday o‘zgardi?","Сравните время зажигания лампы при L = 0,5 Гн и L = 5 Гн. Как изменилось τ = L/R?"),mode:0,L:.5}],
problems:[
 {tag:L("Namuna","Пример"),text:L("Solenoiddagi tokning o‘zgarish tezligi {r} A/s bo‘lganda uchlarida {E} V o‘zinduksiya EYK hosil bo‘ldi. L = ?","При скорости изменения тока {r} А/с на концах соленоида возникла ЭДС самоиндукции {E} В. L = ?"),
  v:{r:50,E:.075},rnd:{r:[10,500,10],E:[.01,2,.005]},calc:function(v){v.L=+(v.E/v.r*1000).toFixed(3)},
  given:[["ΔI/Δt","{r} A/s",""],["ℰ","{E} V",""]],find:"L",steps:["L = ℰ/(ΔI/Δt) = {E}/{r} = {L} mH"],answer:"L = {L} mH"},
 {tag:L("42-mashq · 1","Упр. 42 · 1"),text:L("Uzunligi {l} cm, diametri {d} cm g‘altakda {N} o‘ram, tok {I} A. Induktivlik va bitta o‘ram kesimidan o‘tuvchi oqimni toping.","Катушка длиной {l} см, диаметром {d} см, {N} витков, ток {I} А. Найдите индуктивность и поток через сечение."),
  v:{l:20,d:3,N:400,I:2},rnd:{l:[10,50,5],d:[1,6,1],N:[100,1000,50],I:[1,10,1]},calc:function(v){var S=Math.PI*Math.pow(v.d/100,2)/4;v.S=+(S*1e4).toFixed(2);v.L=+(4*Math.PI*1e-7*v.N*v.N*S/(v.l/100)*1000).toFixed(3);v.F=+(4*Math.PI*1e-7*v.N*v.I*S/(v.l/100)*1e6).toFixed(2)},
  given:[["l","{l} cm",""],["d","{d} cm",""],["N","{N}",""],["I","{I} A",""]],find:"L, Φ",steps:["S = πd²/4 ≈ {S} cm²","L = μ₀N²S/l ≈ {L} mH","Φ = μ₀NIS/l ≈ {F} μWb"],answer:"L ≈ {L} mH; Φ ≈ {F} μWb"},
 {tag:L("42-mashq · 4","Упр. 42 · 4"),text:L("{N} o‘ramli g‘altak ichida magnit oqimi {t} s da {F} Wb ga o‘zgardi. Induksiya EYK?","В катушке из {N} витков поток изменился на {F} Вб за {t} с. ЭДС индукции?"),
  v:{N:250,t:.4,F:2},rnd:{N:[50,1000,50],t:[.1,2,.1],F:[.1,5,.1]},calc:function(v){v.E=+(v.N*v.F/v.t).toFixed(1)},
  given:[["N","{N}",""],["ΔΦ","{F} Wb",""],["Δt","{t} s",""]],find:"ℰ",steps:["ℰ = NΔΦ/Δt = {E} V"],answer:"ℰ = {E} V"},
 {tag:L("42-mashq · 7","Упр. 42 · 7"),text:L("{t} ms da solenoiddagi oqim {F1} mWb dan {F2} mWb gacha o‘zgardi, EYK {E} V. O‘ramlar soni?","За {t} мс поток в соленоиде изменился с {F1} мВб до {F2} мВб, ЭДС {E} В. Число витков?"),
  v:{t:5,F1:3,F2:9,E:60},rnd:{t:[1,20,1],F1:[1,5,1],F2:[6,15,1],E:[10,200,10]},calc:function(v){v.N=Math.round(v.E*v.t/(v.F2-v.F1))},
  given:[["Δt","{t} ms",""],["Φ₁","{F1} mWb",""],["Φ₂","{F2} mWb",""],["ℰ","{E} V",""]],find:"N",steps:["N = ℰΔt/ΔΦ = {E}·{t}·10⁻³/(({F2} − {F1})·10⁻³) ≈ {N}"],answer:"N ≈ {N}"},
 {tag:L("42-mashq · 6","Упр. 42 · 6"),text:L("L = {L} H konturda tok {I} A bo‘lganda magnit oqimi qancha?","Каков магнитный поток в контуре L = {L} Гн при токе {I} А?"),
  v:{L:.4,I:2},rnd:{L:[.1,5,.1],I:[.5,20,.5]},calc:function(v){v.F=+(v.L*v.I).toFixed(2)},
  given:[["L","{L} H",""],["I","{I} A",""]],find:"Φ",steps:["Φ = LI = {F} Wb"],answer:"Φ = {F} Wb"}
],
games:[
 {type:"match",title:L("Masala ↔ javob","Задача ↔ ответ"),pairs:[[L("ℰ = 0,075 V, ΔI/Δt = 50 A/s","ℰ = 0,075 В, ΔI/Δt = 50 А/с"),L("L = 1,5 mH","L = 1,5 мГн")],[L("N = 250, ΔΦ = 2 Wb, Δt = 0,4 s","N = 250, ΔΦ = 2 Вб, Δt = 0,4 с"),L("ℰ = 1250 V","ℰ = 1250 В")],[L("Φ = 50 mWb, I = 5 A","Φ = 50 мВб, I = 5 А"),L("L = 0,01 H","L = 0,01 Гн")],[L("Φ = 0,6 Wb, B = 0,2 T","Φ = 0,6 Вб, B = 0,2 Тл"),L("S = 3 m²","S = 3 м²")],[L("L = 2 mH, Φ = 10 mWb","L = 2 мГн, Φ = 10 мВб"),L("I = 5 A","I = 5 А")]]},
 {type:"formula",title:L("Formulani yig‘","Собери формулу"),qs:[{q:L("Solenoid induktivligi","Индуктивность соленоида"),f:"L = μ₀·{?}·S/l",opts:["N²","N","1/N","N³"],why:""},{q:L("Induktivlik ta’rifi","Определение индуктивности"),f:"L = {?}/I",opts:["Φ","B","ℰ","S"],why:""},{q:L("O‘zinduksiya EYK","ЭДС самоиндукции"),f:"ℰ = −L·{?}",opts:["ΔI/Δt","ΔΦ/Δt","I²","Δt/ΔI"],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("O‘ramlar soni 2 marta oshsa, L 4 marta oshadi.","При удвоении числа витков L растёт в 4 раза."),true,"L ~ N²"],[L("EYK oqimning o‘zgarishiga emas, oqimning o‘ziga bog‘liq.","ЭДС зависит от самого потока, а не от его изменения."),false,""],[L("Φ = LI.","Φ = LI."),true,""]]}
],
test:[
 [L("ℰ = 0,075 V, ΔI/Δt = 50 A/s. L =","ℰ = 0,075 В, ΔI/Δt = 50 А/с. L ="),[L("1,5 mH","1,5 мГн"),L("3,75 H","3,75 Гн"),L("0,67 H","0,67 Гн"),L("15 mH","15 мГн")],""],
 [L("Φ = 0,6 Wb, B = 0,2 T (B ⟂ S). S =","Φ = 0,6 Вб, B = 0,2 Тл (B ⟂ S). S ="),[L("3 m²","3 м²"),L("0,12 m²","0,12 м²"),L("0,33 m²","0,33 м²"),L("12 m²","12 м²")],""],
 [L("S = 2 m², Φ = 1 Wb. B =","S = 2 м², Φ = 1 Вб. B ="),[L("0,5 T","0,5 Тл"),L("2 T","2 Тл"),L("1 T","1 Тл"),L("0,25 T","0,25 Тл")],""],
 [L("L = 0,4 H, I = 2 A. Φ =","L = 0,4 Гн, I = 2 А. Φ ="),[L("0,8 Wb","0,8 Вб"),L("0,2 Wb","0,2 Вб"),L("5 Wb","5 Вб"),L("1,6 Wb","1,6 Вб")],""],
 [L("N = 50, ΔΦ = 6 mWb, Δt = 5 ms. ℰ =","N = 50, ΔΦ = 6 мВб, Δt = 5 мс. ℰ ="),[L("60 V","60 В"),L("1,2 V","1,2 В"),L("6 V","6 В"),L("600 V","600 В")],""]
]
});
})();
