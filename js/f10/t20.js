/* Fizika 10 · 20-mavzu: Masalalar yechish (darslik, 61–65-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:20,page:61,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/r12ri2asYZM","https://youtu.be/JbyF3ZcLYP8"),
hook:{q:L("Nima uchun tomosha zallarida old o‘rindiqlar chiptasi qimmatroq, orqa o‘rindiqlarniki arzonroq?","Почему в зрительных залах билеты в первые ряды дороже, а в последние — дешевле?"),
 a:L("Oldinda sahna yaxshi ko‘rinadi va tovush to‘g‘ridan-to‘g‘ri, kuchliroq keladi. Orqaga borgan sari tovush energiyasi katta maydonga taqsimlanadi va yutiladi — qattiqlik kamayadi, devorlardan qaytgan tovushlar aralashadi.","Спереди лучше видна сцена, а звук приходит напрямую и громче. Дальше энергия звука распределяется по большей площади и поглощается — громкость падает, примешиваются отражения от стен.")},
goals:[L("Tebranishlarga doir masalalar","Задачи на колебания"),L("Mayatniklar va to‘lqinlar","Маятники и волны"),L("Tovush va aks sado","Звук и эхо")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("II bob formulalari","Формулы главы II"),items:[[L("Davr, chastota","Период, частота"),"T = t/N = 1/ν; ω = 2πν"],[L("Mayatniklar","Маятники"),"T = 2π√(l/g); T = 2π√(m/k)"],[L("To‘lqin","Волна"),"λ = υT = υ/ν"],[L("Aks sado","Эхо"),"s = υt/2"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("x = A·cos(2,5πt) bo‘yicha tebranayotgan jism 0,8 s da 50 cm siljidi. A, T, ν?","Тело колеблется по закону x = A·cos(2,5πt) и за 0,8 с сместилось на 50 см. A, T, ν?"),L("T = 2π/ω = 0,8 s; ν = 1,25 Hz; cos2π = 1 ⇒ A = 0,5 m","T = 2π/ω = 0,8 с; ν = 1,25 Гц; cos2π = 1 ⇒ A = 0,5 м")],
  [L("Prujinaga osilgan yuk 9 cm ga cho‘zildi. Tebranish davri?","Груз растянул пружину на 9 см. Период колебаний?"),L("kΔx = mg ⇒ T = 2π√(Δx/g) = 2π√(0,09/9,8) ≈ 0,6 s","kΔx = mg ⇒ T = 2π√(Δx/g) = 2π√(0,09/9,8) ≈ 0,6 с")],
  [L("To‘lqin 6 m/s tezlikda, λ = 3 m. T va ν?","Волна: 6 м/с, λ = 3 м. T и ν?"),L("T = λ/υ = 0,5 s; ν = 2 Hz","T = λ/υ = 0,5 с; ν = 2 Гц")]]}
],
problems:[
 {tag:L("16-mashq · 1","Упр. 16 · 1"),text:L("Bikrligi {k} N/m bo‘lgan prujinaga osilgan jism {t} s ichida {N} marta tebrandi. Jism massasini toping.","Тело на пружине жёсткостью {k} Н/м совершило {N} колебаний за {t} с. Найдите массу тела."),
  v:{k:250,t:16,N:20},rnd:{k:[50,400,25],t:[5,30,1],N:[10,40,5]},calc:function(v){v.T=v.t/v.N;v.m=v.k*v.T*v.T/(4*Math.PI*Math.PI)},
  given:[["k","{k}","N/m"],["t","{t}","s"],["N","{N}",""]],find:"m",
  steps:["T = t/N = {T} s","T = 2π√(m/k) ⇒ m = kT²/(4π²) ≈ {m} kg"],answer:"m ≈ {m} kg"},
 {tag:L("16-mashq · 2","Упр. 16 · 2"),text:L("Ikki matematik mayatnik bir xil vaqtda biri {N1} marta, ikkinchisi {N2} marta tebrandi. Iplar uzunliklari nisbati qanday?","За одно и то же время один маятник совершил {N1} колебаний, другой — {N2}. Каково отношение длин нитей?"),
  v:{N1:10,N2:30},rnd:{N1:[5,20,5],N2:[10,60,10]},calc:function(v){v.r=Math.pow(v.N2/v.N1,2)},
  given:[["N₁","{N1}",""],["N₂","{N2}",""]],find:"l₁/l₂",
  steps:["T ~ 1/N, l ~ T² ⇒ l₁/l₂ = (N₂/N₁)²","l₁/l₂ = ({N2}/{N1})² = {r}"],answer:"l₁ = {r}·l₂"},
 {tag:L("16-mashq · 3","Упр. 16 · 3"),text:L("Tebranish davri {T} s bo‘lgan mayatnik ipining uzunligi qancha (g = 9,8 m/s²)?","Какова длина нити маятника с периодом {T} с (g = 9,8 м/с²)?"),
  v:{T:2},rnd:{T:[.5,4,.1]},calc:function(v){v.l=9.8*v.T*v.T/(4*Math.PI*Math.PI)},
  given:[["T","{T}","s"]],find:"l",steps:["l = gT²/(4π²) ≈ {l} m"],answer:"l ≈ {l} m"},
 {tag:L("16-mashq · 4","Упр. 16 · 4"),text:L("Jism x = {A}·sin({w}πt) (m) qonun bo‘yicha tebranmoqda. Amplituda, davr va chastotani toping.","Тело колеблется по закону x = {A}·sin({w}πt) (м). Найдите амплитуду, период и частоту."),
  v:{A:.06,w:3},rnd:{A:[.01,.2,.01],w:[1,10,1]},calc:function(v){v.nu=v.w/2;v.T=2/v.w},
  given:[["x","{A}·sin({w}πt)","m"]],find:"A, T, ν",steps:["ω = {w}π ⇒ ν = ω/2π = {nu} Hz","T = 1/ν ≈ {T} s; A = {A} m"],answer:"A = {A} m; T ≈ {T} s; ν = {nu} Hz"},
 {tag:L("16-mashq · 5","Упр. 16 · 5"),text:L("Bikrligi {k} N/m bo‘lgan prujinaga osilgan {m} g yukning tebranish chastotasi va siklik chastotasini toping.","Найдите частоту и циклическую частоту колебаний груза {m} г на пружине жёсткостью {k} Н/м."),
  v:{k:160,m:400},rnd:{k:[40,400,20],m:[100,1000,100]},calc:function(v){v.w=Math.sqrt(v.k/(v.m/1000));v.nu=v.w/(2*Math.PI)},
  given:[["k","{k}","N/m"],["m","{m} g",""]],find:"ν, ω",steps:["ω = √(k/m) = √({k}/{m}·10⁻³) ≈ {w} rad/s","ν = ω/2π ≈ {nu} Hz"],answer:"ν ≈ {nu} Hz; ω ≈ {w} rad/s"},
 {tag:L("16-mashq · 7, 8","Упр. 16 · 7, 8"),text:L("To‘siqqacha masofa {s} m. Aks sado qancha vaqtdan keyin eshitiladi (υ = 340 m/s)?","Расстояние до преграды {s} м. Через сколько времени слышно эхо (υ = 340 м/с)?"),
  v:{s:68},rnd:{s:[17,680,17]},calc:function(v){v.t=2*v.s/340},
  given:[["s","{s}","m"]],find:"t",steps:["t = 2s/υ = 2·{s}/340 = {t} s"],answer:"t = {t} s"},
 {tag:L("16-mashq · 10","Упр. 16 · 10"),text:L("{h} km chuqurlikka yuborilgan ultratovush {t} s dan so‘ng qabul qilindi. Tovushning dengiz suvidagi tezligi qancha?","Ультразвук, посланный на глубину {h} км, вернулся через {t} с. Какова скорость звука в морской воде?"),
  v:{h:1.5,t:2},rnd:{h:[.5,4,.5],t:[.5,6,.5]},calc:function(v){v.u=2*v.h*1000/v.t},
  given:[["h",L("{h} km","{h} км"),""],["t","{t}","s"]],find:"υ",steps:["υ = 2h/t = 2·{h}·10³/{t} = {u} m/s"],answer:"υ = {u} m/s"},
 {tag:L("Mustaqil · 8","Самост. · 8"),text:L("Torning nuqtasi {A} mm amplituda va {f} kHz chastota bilan tebranmoqda. {t} s davomida qanday yo‘l bosadi?","Точка струны колеблется с амплитудой {A} мм и частотой {f} кГц. Какой путь она пройдёт за {t} с?"),
  v:{A:1,f:1,t:.2},rnd:{A:[.5,3,.5],f:[.5,4,.5],t:[.1,1,.1]},calc:function(v){v.N=v.f*1000*v.t;v.s=4*v.A*v.N/10},
  given:[["A","{A} mm",""],["ν","{f} kHz",""],["t","{t}","s"]],find:"s",steps:["N = νt = {N}","s = 4A·N = {s} cm"],answer:"s = {s} cm"}
],
games:[
 {type:"match",title:L("II bob: juftini top","Глава II: найди пару"),pairs:[[L("Davr","Период"),"t/N"],[L("Chastota","Частота"),"1/T"],[L("Matematik mayatnik","Матем. маятник"),"2π√(l/g)"],[L("Prujinali mayatnik","Пружинный маятник"),"2π√(m/k)"],[L("To‘lqin uzunligi","Длина волны"),"υ/ν"],[L("Aks sado","Эхо"),"υt/2"]]},
 {type:"tf",title:L("Tezkor savollar","Быстрые вопросы"),n:8,qs:[
  [L("Amplituda 4 cm bo‘lsa, bir to‘liq tebranishda yo‘l 16 cm.","При амплитуде 4 см путь за одно колебание 16 см."),true,""],
  [L("Bir to‘liq tebranishda ko‘chish 8 cm (A = 4 cm).","Перемещение за одно колебание 8 см (A = 4 см)."),false,L("Ko‘chish nolga teng — jism boshlang‘ich nuqtaga qaytadi.","Перемещение равно нулю — тело вернулось в начальную точку.")],
  [L("Jism 2 minutda 60 marta tebrandi: ν = 0,5 Hz.","Тело совершило 60 колебаний за 2 минуты: ν = 0,5 Гц."),true,""],
  [L("Mayatnik Oyga ko‘chirilsa (g 6,25 marta kichik), davr 2,5 marta ortadi.","На Луне (g в 6,25 раза меньше) период маятника вырастет в 2,5 раза."),true,""],
  [L("Birinchi va beshinchi do‘ngliklar orasidagi masofa 5λ.","Расстояние между первым и пятым гребнями равно 5λ."),false,"4λ."],
  [L("υ = 15 m/s, T = 1,2 s bo‘lsa, λ = 18 m.","При υ = 15 м/с и T = 1,2 с λ = 18 м."),true,""],
  [L("Po‘kak 10 s da 20 marta tebrandi, λ = 1,2 m: υ = 2,4 m/s.","Поплавок: 20 колебаний за 10 с, λ = 1,2 м: υ = 2,4 м/с."),true,""],
  [L("Mayatnik ipi 4 marta uzaytirilsa, davr 4 marta ortadi.","Если нить удлинить в 4 раза, период вырастет в 4 раза."),false,L("2 marta.","В 2 раза.")]]}
],
test:[
 [L("k = 250 N/m, 16 s da 20 tebranish. Massa:","k = 250 Н/м, 20 колебаний за 16 с. Масса:"),[L("≈ 4 kg","≈ 4 кг"),L("≈ 1 kg","≈ 1 кг"),L("≈ 16 kg","≈ 16 кг"),L("≈ 0,4 kg","≈ 0,4 кг")],""],
 [L("Davri 2 s bo‘lgan mayatnik uzunligi:","Длина маятника с периодом 2 с:"),[L("≈ 1 m","≈ 1 м"),L("≈ 2 m","≈ 2 м"),L("≈ 4 m","≈ 4 м"),L("≈ 0,5 m","≈ 0,5 м")],""],
 [L("x = 0,06sin(3πt). Chastota:","x = 0,06sin(3πt). Частота:"),[L("1,5 Hz","1,5 Гц"),L("3 Hz","3 Гц"),L("0,06 Hz","0,06 Гц"),L("6 Hz","6 Гц")],""],
 [L("Momaqaldiroq 15 s dan keyin eshitildi. Masofa (340 m/s):","Гром услышан через 15 с. Расстояние (340 м/с):"),[L("5100 m","5100 м"),L("2550 m","2550 м"),L("340 m","340 м"),L("22,7 m","22,7 м")],""],
 [L("Ultratovush 0,6 s da qaytdi (1500 m/s). Chuqurlik:","Ультразвук вернулся через 0,6 с (1500 м/с). Глубина:"),[L("450 m","450 м"),L("900 m","900 м"),L("2500 m","2500 м"),L("250 m","250 м")],""],
 [L("To‘siqqacha 68 m. Aks sado vaqti (340 m/s):","До преграды 68 м. Время эха (340 м/с):"),[L("0,4 s","0,4 с"),L("0,2 s","0,2 с"),L("5 s","5 с"),L("2,5 s","2,5 с")],""],
 [L("Biri 10, ikkinchisi 30 marta tebrangan mayatniklar uzunliklari nisbati l₁/l₂:","Отношение длин маятников (10 и 30 колебаний) l₁/l₂:"),["9","3","1/3","1/9"],""],
 [L("Mayatnik Yerdan Oyga (g = 1,6) ko‘chirildi (Yerda g = 10). Davr:","Маятник перенесли с Земли (g = 10) на Луну (g = 1,6). Период:"),[L("2,5 marta ortadi","вырастет в 2,5 раза"),L("6,25 marta ortadi","вырастет в 6,25 раза"),L("o‘zgarmaydi","не изменится"),L("2,5 marta kamayadi","уменьшится в 2,5 раза")],""]
]
});
})();
