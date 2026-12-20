/* Fizika 10 · 53-mavzu: Masalalar yechish (darslik, 169–170-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:53,page:169,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/aLbYKTz5Gxg","https://youtu.be/yJKjtF8BQlM"),
hook:{q:L("Elektron magnit maydonda 1,5 cm radiusli aylana chizyapti, B = 1 mT. Uning tezligini faqat shu ikki son orqali topish mumkinmi?","Электрон описывает в магнитном поле окружность радиусом 1,5 см, B = 1 мТл. Можно ли найти его скорость только по этим двум числам?"),
 a:L("Ha! Lorens kuchi markazga intilma kuch vazifasini bajaradi: eυB = mυ²/R ⇒ <span class=\"fx\">υ = eBR/m</span> ≈ 2,64·10⁶ m/s. Bu bobning masalalarida asosan uchta formula ishlaydi: Amper kuchi, Lorens kuchi va tok maydoni.","Да! Сила Лоренца играет роль центростремительной: eυB = mυ²/R ⇒ <span class=\"fx\">υ = eBR/m</span> ≈ 2,64·10⁶ м/с. В задачах этой главы в основном работают три формулы: сила Ампера, сила Лоренца и поле тока.")},
goals:[L("Tok maydoni va Amper kuchiga doir masalalar","Задачи на поле тока и силу Ампера"),L("Lorens kuchi va zarra harakati","Сила Лоренца и движение частиц"),L("Magnit oqimi va Amper kuchining ishi","Магнитный поток и работа силы Ампера")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("VII bob formulalari (1-qism)","Формулы главы VII (часть 1)"),items:[[L("To‘g‘ri tok / o‘ram","Прямой ток / виток"),"B = μ₀I/(2πr) ; B = μ₀I/(2R)"],[L("Amper kuchi","Сила Ампера"),"F = BIl·sinα"],[L("Parallel toklar","Параллельные токи"),"F/l = μ₀I₁I₂/(2πd)"],[L("Lorens kuchi","Сила Лоренца"),"F = qυB·sinα"],[L("Zarra aylanasi","Окружность частицы"),"R = mυ/(qB) ; T = 2πm/(qB)"],[L("Oqim va ish","Поток и работа"),"Φ = BS·cosα ; A = I·ΔΦ"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("d = 40 cm, I₁ = 12 A, I₂ = 18 A. F/l = ?","d = 40 см, I₁ = 12 А, I₂ = 18 А. F/l = ?"),L("F/l = μ₀I₁I₂/(2πd) = 4π·10⁻⁷·12·18/(2π·0,4) = 1,08·10⁻⁴ N/m.","F/l = μ₀I₁I₂/(2πd) = 4π·10⁻⁷·12·18/(2π·0,4) = 1,08·10⁻⁴ Н/м.")],
  [L("B = 0,4 T, α = 45°, l = 0,5 m, F = 0,42 N. I = ?","B = 0,4 Тл, α = 45°, l = 0,5 м, F = 0,42 Н. I = ?"),L("I = F/(Bl·sinα) = 0,42/(0,4·0,5·0,707) ≈ 2,97 A.","I = F/(Bl·sinα) = 0,42/(0,4·0,5·0,707) ≈ 2,97 А.")],
  [L("Elektron, B = 10⁻³ T, R = 1,5 cm. υ = ?","Электрон, B = 10⁻³ Тл, R = 1,5 см. υ = ?"),L("υ = eBR/m = 1,6·10⁻¹⁹·10⁻³·1,5·10⁻²/(9,1·10⁻³¹) ≈ 2,64·10⁶ m/s.","υ = eBR/m = 1,6·10⁻¹⁹·10⁻³·1,5·10⁻²/(9,1·10⁻³¹) ≈ 2,64·10⁶ м/с.")]]}
],
sims:[{type:"lorentz",title:L("Zarra aylanasi","Окружность частицы"),task:L("Elektronni tanlang, B = 0,01 T. Tezlikni o‘zgartirib radiusni kuzating. R = mυ/(eB) formulasi bilan hisoblab, simulyator bilan solishtiring.","Выберите электрон, B = 0,01 Тл. Меняйте скорость и следите за радиусом. Посчитайте R = mυ/(eB) и сравните с симулятором."),p:0,v:2,B:.01}],
problems:[
 {tag:L("39-mashq · 1","Упр. 39 · 1"),text:L("Radiusi {R} cm sim halqadan {I} A tok oqmoqda. Halqa markazidagi B ni aniqlang.","По проволочному кольцу радиусом {R} см течёт ток {I} А. Найдите B в центре кольца."),
  v:{R:4,I:.8},rnd:{R:[1,20,1],I:[.2,10,.2]},calc:function(v){v.B=+(4*Math.PI*1e-7*v.I/(2*v.R/100)*1e5).toFixed(3)},
  given:[["R","{R} cm",""],["I","{I} A",""]],find:"B",steps:["B = μ₀I/(2R) ≈ {B}·10⁻⁵ T"],answer:"B ≈ {B}·10⁻⁵ T"},
 {tag:L("39-mashq · 3","Упр. 39 · 3"),text:L("B = {B} T maydonda l = {l} m, I = {I} A o‘tkazgich maydonga tik. Uni Amper kuchi yo‘nalishida {x} m ga ko‘chirishda bajarilgan ish?","В поле B = {B} Тл проводник l = {l} м, I = {I} А перпендикулярен полю. Какая работа совершается при перемещении на {x} м по силе Ампера?"),
  v:{B:.4,l:.15,I:8,x:.025},rnd:{B:[.1,1,.1],l:[.05,.5,.05],I:[1,20,1],x:[.01,.1,.005]},calc:function(v){v.A=+(v.B*v.I*v.l*v.x*1000).toFixed(2)},
  given:[["B","{B} T",""],["l","{l} m",""],["I","{I} A",""],["Δx","{x} m",""]],find:"A",steps:["A = BIl·Δx ≈ {A} mJ"],answer:"A ≈ {A} mJ"},
 {tag:L("39-mashq · 4","Упр. 39 · 4"),text:L("B = {B} T maydonda yuzi {S} m² sirtdan Φ = {F} Wb oqim o‘tadi. Normal va B orasidagi burchakni toping.","В поле B = {B} Тл через поверхность площадью {S} м² проходит поток Φ = {F} Вб. Найдите угол между нормалью и B."),
  v:{B:.2,S:2,F:.2},rnd:{B:[.1,1,.1],S:[.5,5,.5],F:[.05,1,.05]},ok:function(v){return v.F<=v.B*v.S},calc:function(v){v.c=+(v.F/(v.B*v.S)).toFixed(3);v.a=+(Math.acos(v.c)*180/Math.PI).toFixed(1)},
  given:[["B","{B} T",""],["S","{S} m²",""],["Φ","{F} Wb",""]],find:"α",steps:["cosα = Φ/(BS) = {c}"],answer:"α ≈ {a}°"},
 {tag:L("39-mashq · 7","Упр. 39 · 7"),text:L("B = {B} T maydonda proton radiusi {R} cm aylana bo‘ylab harakatlansa, uning tezligi qanday (m = 1,67·10⁻²⁷ kg)?","Протон в поле B = {B} Тл движется по окружности радиусом {R} см. Какова его скорость (m = 1,67·10⁻²⁷ кг)?"),
  v:{B:.167,R:10},rnd:{B:[.05,1,.01],R:[1,50,1]},calc:function(v){v.v=+(1.6e-19*v.B*v.R/100/1.67e-27/1e6).toFixed(3)},
  given:[["B","{B} T",""],["R","{R} cm",""]],find:"υ",steps:["υ = eBR/m ≈ {v}·10⁶ m/s"],answer:"υ ≈ {v}·10⁶ m/s"},
 {tag:L("39-mashq · 9","Упр. 39 · 9"),text:L("Bir jinsli maydonga tik uchib kirgan elektronning aylanish davri {T}·10⁻¹² s. B ni aniqlang.","Период обращения электрона, влетевшего перпендикулярно в однородное поле, {T}·10⁻¹² с. Найдите B."),
  v:{T:20},rnd:{T:[5,100,5]},calc:function(v){v.B=+(2*Math.PI*9.1e-31/(1.6e-19*v.T*1e-12)).toFixed(3)},
  given:[["T","{T}·10⁻¹² s",""]],find:"B",steps:["T = 2πm/(eB) ⇒ B = 2πm/(eT) ≈ {B} T"],answer:"B ≈ {B} T"}
],
games:[
 {type:"match",title:L("Masala ↔ javob","Задача ↔ ответ"),pairs:[[L("Elektron, B = 1 mT, R = 1,5 cm","Электрон, B = 1 мТл, R = 1,5 см"),L("υ ≈ 2,64·10⁶ m/s","υ ≈ 2,64·10⁶ м/с")],[L("O‘tkazgich B ga parallel","Проводник ∥ B"),"F = 0"],[L("q = 0,4 C, υ = 1 km/s, F = 4 N","q = 0,4 Кл, υ = 1 км/с, F = 4 Н"),"B = 0,01 T"],[L("Elektron, υ = 10⁷ m/s, B = 4 T","Электрон, υ = 10⁷ м/с, B = 4 Тл"),L("F = 6,4·10⁻¹² N","F = 6,4·10⁻¹² Н")],[L("d = 40 cm, 12 A va 18 A","d = 40 см, 12 А и 18 А"),L("1,08·10⁻⁴ N/m","1,08·10⁻⁴ Н/м")]]},
 {type:"bins",title:L("Qaysi formula kerak?","Какая формула нужна?"),bins:[[L("Amper kuchi","Сила Ампера"),"#fbbf24"],[L("Lorens kuchi","Сила Лоренца"),"#fb7185"],[L("Tok maydoni","Поле тока"),"#60a5fa"]],items:[[L("Tokli sim magnit maydonda","Провод с током в поле"),0,""],[L("Proton maydonga uchib kirdi","Протон влетел в поле"),1,""],[L("Halqa markazidagi B","B в центре кольца"),2,""],[L("Dvigatel ramkasi","Рамка двигателя"),0,""],[L("Siklotron","Циклотрон"),1,""],[L("Simdan 10 cm dagi B","B в 10 см от провода"),2,""]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Lorens kuchi zarra tezligini oshiradi.","Сила Лоренца увеличивает скорость частицы."),false,L("Faqat yo‘nalishini o‘zgartiradi","Меняет только направление")],[L("B ga parallel o‘tkazgichga kuch ta’sir qilmaydi.","На проводник ∥ B сила не действует."),true,""],[L("Φ = 0, agar ramka B ga parallel bo‘lsa.","Φ = 0, если рамка параллельна B."),true,""],[L("Halqa markazida B = μ₀I/(2πR).","В центре кольца B = μ₀I/(2πR)."),false,"B = μ₀I/(2R)"]]}
],
test:[
 [L("R = 4 cm, I = 0,8 A halqa markazida B ≈","Кольцо R = 4 см, I = 0,8 А. B в центре ≈"),[L("1,26·10⁻⁵ T","1,26·10⁻⁵ Тл"),L("4·10⁻⁶ T","4·10⁻⁶ Тл"),L("2·10⁻⁵ T","2·10⁻⁵ Тл"),L("1,26·10⁻³ T","1,26·10⁻³ Тл")],""],
 [L("O‘tkazgich B ga parallel: F =","Проводник параллелен B: F ="),["0","BIl","BIl/2","μ₀I"],""],
 [L("q = 0,4 C, υ = 1 km/s, F = 4 N. B =","q = 0,4 Кл, υ = 1 км/с, F = 4 Н. B ="),[L("0,01 T","0,01 Тл"),L("10 T","10 Тл"),L("1,6 T","1,6 Тл"),L("0,1 T","0,1 Тл")],""],
 [L("Proton, B = 40 mT, υ = 2·10⁶ m/s. R ≈","Протон, B = 40 мТл, υ = 2·10⁶ м/с. R ≈"),[L("0,52 m","0,52 м"),L("5,2 cm","5,2 см"),L("5,2 m","5,2 м"),L("1 m","1 м")],""],
 [L("B = 0,2 T, S = 2 m², Φ = 0,2 Wb. α =","B = 0,2 Тл, S = 2 м², Φ = 0,2 Вб. α ="),["60°","30°","45°","0°"],""]
]
});
})();
