/* Fizika 10 · 15-mavzu: Mexanik tebranishlar (darslik, 48–51-betlar) · ikki tilli */
(function(){
var SIN='<svg viewBox="0 0 360 200"><path d="M10 100H350" stroke="currentColor" stroke-width="2"/><path d="M20 10V190" stroke="currentColor" stroke-width="2"/><path d="M20 100C50 20 80 20 100 100S150 180 180 100S230 20 260 100S310 180 340 100" fill="none" stroke="#22d3ee" stroke-width="4"/><path d="M60 40V100" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 4"/><text x="66" y="70" font-family="Lora" font-style="italic" font-weight="700" font-size="18" fill="#fbbf24">A</text><path d="M60 30H220" stroke="#f472b6" stroke-width="2"/><path d="M60 22v16M220 22v16" stroke="#f472b6" stroke-width="2"/><text x="132" y="22" font-family="Lora" font-style="italic" font-weight="700" font-size="18" fill="#f472b6">T</text><text x="330" y="124" font-family="Lora" font-style="italic" font-size="16" fill="currentColor">t</text><text x="26" y="20" font-family="Lora" font-style="italic" font-size="16" fill="currentColor">x</text></svg>';
PH.add({bi:1,n:15,page:48,title:L("Mexanik tebranishlar","Механические колебания"),video:L("https://youtu.be/MUhCCK1mfL8","https://youtu.be/sgOYy8apZWE"),
hook:{q:L("Loyga botib qolgan mashinani bir necha kishi «tebratib» chiqaradi. Odatda buyruq bo‘yicha itarishadi. Buyruq qaysi paytda berilishi muhimmi?","Застрявшую в грязи машину несколько человек «раскачивают». Обычно толкают по команде. Важно ли, в какой момент подаётся команда?"),
 a:L("Juda muhim! Itarish mashinaning o‘z tebranishi bilan <b>bir vaqtda</b> — u oldinga harakatlanayotganda bo‘lishi kerak. Shunda har bir turtki tebranishni kuchaytiradi va amplituda ortib boradi. Bu — <b>rezonans</b>. Noto‘g‘ri paytda itarilsa, turtkilar tebranishni so‘ndiradi.","Очень важно! Толкать нужно <b>в такт</b> собственным колебаниям машины — когда она движется вперёд. Тогда каждый толчок усиливает колебания и амплитуда растёт. Это <b>резонанс</b>. Если толкать не вовремя, толчки гасят колебания.")},
goals:[L("Erkin va majburiy tebranishlar","Свободные и вынужденные колебания"),L("Davr, chastota va siklik chastota","Период, частота и циклическая частота"),L("Avtotebranishlar va rezonans","Автоколебания и резонанс"),L("Garmonik tebranishlar","Гармонические колебания")],
theory:[
 {k:"def",tag:L("1. Tebranishlar","1. Колебания"),h:L("Atrofimizdagi tebranishlar","Колебания вокруг нас"),term:L("Tebranma harakat","Колебательное движение"),d:L("muayyan vaqt oraliqlarida vaziyati davriy ravishda takrorlanib turadigan harakat.","движение, при котором положение тела периодически повторяется через определённые промежутки времени."),
  p:L("Daraxt shoxlarining, musiqa asbobi torlarining tebranishi, yurak urishi — tebranishlarga misol. Ular tashqi va ichki kuchlar hisobiga sodir bo‘ladi.","Колебания ветвей деревьев, струн музыкальных инструментов, биение сердца — примеры колебаний. Они происходят за счёт внешних и внутренних сил.")},
 {k:"cases",tag:L("2. Turlari","2. Виды"),h:L("Erkin va majburiy","Свободные и вынужденные"),items:[[L("Erkin tebranishlar","Свободные колебания"),L("muvozanatdan chiqarib qo‘yib yuborilgan jismning ichki kuchlar ta’siridagi tebranishi (prujinadagi yuk)","колебания тела, выведенного из равновесия, под действием внутренних сил (груз на пружине)")],[L("Majburiy tebranishlar","Вынужденные колебания"),L("tashqi davriy kuch ta’siridagi tebranishlar (karnay membranasi)","колебания под действием внешней периодической силы (мембрана динамика)")],[L("So‘nuvchi tebranishlar","Затухающие колебания"),L("muhit qarshiligi tebranishni so‘ndiradi","сопротивление среды гасит колебания")]]},
 {k:"formula",tag:L("3. Davr va chastota","3. Период и частота"),h:L("Tebranishni tavsiflovchi kattaliklar","Величины, описывающие колебания"),f:'T = <span class="fr"><i>t</i><i>N</i></span>, &nbsp; ν = <span class="fr"><i>N</i><i>t</i></span> = <span class="fr"><i>1</i><i>T</i></span>, &nbsp; ω = <span class="fr"><i>2π</i><i>T</i></span> = 2πν',vars:[["T",L("davr — bir to‘liq tebranish vaqti","период — время одного полного колебания"),"s"],["ν",L("chastota — vaqt birligidagi tebranishlar soni","частота — число колебаний за единицу времени"),"Hz"],["ω",L("siklik chastota — 2π sekunddagi tebranishlar soni","циклическая частота — число колебаний за 2π секунд"),"rad/s"]],
  p:L("Chastota birligi — gers (Hz), nemis fizigi Genrix Gers (1857–1894) sharafiga nomlangan. <b>Siljish</b> x — muvozanat vaziyatidan uzoqlashish; <b>amplituda</b> A — eng katta siljish.","Единица частоты — герц (Гц), названа в честь немецкого физика Генриха Герца (1857–1894). <b>Смещение</b> x — отклонение от положения равновесия; <b>амплитуда</b> A — наибольшее смещение.")},
 {k:"def",tag:L("4. Avtotebranishlar","4. Автоколебания"),h:L("O‘z-o‘zidan so‘nmaydigan tebranishlar","Незатухающие колебания без внешней силы"),term:L("Avtotebranishlar","Автоколебания"),d:L("tashqi davriy kuch ta’sirisiz, sistema ichidagi energiya manbai hisobiga yuzaga keladigan so‘nmas tebranishlar.","незатухающие колебания, возникающие без внешней периодической силы за счёт внутреннего источника энергии."),
  p:L("Misollar: mayatnikli va elektr soatlar, elektr qo‘ng‘iroq, inson yuragi va o‘pkasi. Sistema energiya kelishini o‘zi rostlaydi.","Примеры: маятниковые и электрические часы, электрический звонок, сердце и лёгкие человека. Система сама регулирует поступление энергии.")},
 {k:"def",tag:L("5. Rezonans","5. Резонанс"),h:L("Amplitudaning keskin ortishi","Резкий рост амплитуды"),term:L("Rezonans","Резонанс"),d:L("tashqi kuch chastotasi sistemaning xususiy tebranish chastotasiga tenglashganda majburiy tebranish amplitudasining keskin ortib ketishi.","резкое возрастание амплитуды вынужденных колебаний при совпадении частоты внешней силы с собственной частотой системы."),
  p:L("<b>Foydali:</b> radiopriyomnik, televizor shunga asoslangan. <b>Zararli:</b> 1940-yil 7-noyabrda AQShdagi Takoma ko‘prigi 65 km/h shamolda tebranib, qulab tushgan; dastgohlar tebranishidan fundamentlar buzilishi mumkin.","<b>Полезный:</b> на нём основаны радиоприёмник, телевизор. <b>Вредный:</b> 7 ноября 1940 года мост Такома в США раскачался при ветре 65 км/ч и рухнул; вибрации станков могут разрушать фундаменты.")},
 {k:"formula",tag:L("6. Garmonik tebranishlar","6. Гармонические колебания"),h:L("Sinusoida qonuni","Закон синусоиды"),svg:SIN,f:'x = A·sin(ωt + φ₀) &nbsp; yoki &nbsp; x = A·cos(ωt + φ₀)'.replace("yoki",L("yoki","или")),vars:[["A",L("amplituda","амплитуда"),"m"],["ω",L("siklik chastota","циклическая частота"),"rad/s"],["φ₀",L("boshlang‘ich faza","начальная фаза"),"rad"]],
  p:L("Tagi teshik idishdagi qum tebranayotganda tagidagi bir tekis tortilayotgan kartonda sinusoida chizadi. Grafikdagi ikki qo‘shni do‘nglik orasidagi vaqt — davr.","Песок из колеблющейся воронки рисует на равномерно движущемся картоне синусоиду. Время между соседними горбами графика — период.")},
 {k:"reveal",tag:L("Savollar","Вопросы"),h:L("O‘ylab ko‘ring","Подумайте"),items:[
  [L("Arg‘imchoqqa bir kishi o‘rniga ikki kishi o‘tirsa, davri qanday o‘zgaradi?","Как изменится период качелей, если сядут двое вместо одного?"),L("O‘zgarmaydi — matematik mayatnik davri massaga bog‘liq emas.","Не изменится — период маятника не зависит от массы.")],
  [L("Nega poyezd to‘xtaganda mashinist g‘ildiraklarni urib chiqadi?","Зачем на остановке обстукивают колёса поезда?"),L("Butun g‘ildirak jarangdor ovoz beradi; darz ketgan g‘ildirakning tebranishi so‘nadi — tovush «bo‘g‘iq» bo‘ladi.","Целое колесо звенит, а у треснувшего колебания быстро гаснут — звук «глухой».")],
  [L("Ipga osilgan po‘lat sharcha ostiga kuchli magnit qo‘yilsa, tebranish chastotasi qanday o‘zgaradi?","Как изменится частота колебаний стального шарика на нити, если под ним поставить магнит?"),L("Ortadi: magnit qo‘shimcha «tortadi» — g go‘yo kattalashgandek bo‘ladi.","Увеличится: магнит дополнительно притягивает — как будто растёт g.")]]}
],
sims:[{type:"oscill",title:L("Tebranishlar va rezonans","Колебания и резонанс"),task:L("«Majburiy» rejimida tashqi kuch chastotasini asta o‘zgartiring. Qaysi chastotada amplituda eng katta bo‘ladi? Uni ν₀ bilan solishtiring. Qarshilikni kamaytirsangiz-chi?","В режиме «Вынужденные» медленно меняйте частоту внешней силы. При какой частоте амплитуда наибольшая? Сравните её с ν₀. А если уменьшить сопротивление?"),mode:2,k:40,m:1,b:.4,fd:.6}],
film:{art:"reel",scenes:[
 {cap:[L("Kinoxronika. 1940-yil 7-noyabr, AQSh.","Кинохроника. 7 ноября 1940 года, США."),L("Yangi qurilgan Takoma osma ko‘prigi.","Недавно построенный висячий мост Такома.")]},
 {cap:[L("Shamol uncha kuchli emas — atigi 65 km/h.","Ветер не очень сильный — всего 65 км/ч."),L("Ammo ko‘prik to‘lqinlanib, tobora kuchliroq tebranmoqda…","Но мост волнообразно раскачивается всё сильнее…")]},
 {cap:[L("Bir soatdan so‘ng ko‘prik qulab tushdi.","Через час мост рухнул."),L("Sababi — rezonans: shamol ta’siri ko‘prikning xususiy tebranishiga mos keldi.","Причина — резонанс: действие ветра совпало с собственными колебаниями моста.")]},
 {cap:[L("Arg‘imchoqni ham xuddi shunday tebratamiz:","Качели раскачивают точно так же:"),L("o‘z vaqtida berilgan kichik turtkilar katta tebranishga aylanadi.","маленькие толчки в такт превращаются в большой размах.")]},
 {cap:[L("Shuning uchun askarlar ko‘prikdan o‘tganda qadamni buzib yuradi.","Поэтому солдаты, проходя по мосту, сбивают шаг."),L("Rezonans: ν<sub>tashqi</sub> = ν<sub>xususiy</sub>.","Резонанс: ν<sub>внешн</sub> = ν<sub>собств</sub>.")]}
]},
problems:[
 {tag:L("Namuna","Пример"),text:L("Moddiy nuqtaning garmonik tebranish tenglamasi x = {A}·cos(πt) (m). Nuqtaning {t1} s va {t2} s dan keyingi siljishlarini toping.","Уравнение гармонических колебаний точки x = {A}·cos(πt) (м). Найдите смещения через {t1} с и {t2} с."),
  v:{A:.02,t1:.25,t2:.3333},rnd:{A:[.01,.1,.01],t1:[.1,.9,.05],t2:[.1,.9,.05]},calc:function(v){v.x1=v.A*Math.cos(Math.PI*v.t1)*100;v.x2=v.A*Math.cos(Math.PI*v.t2)*100},
  given:[["x","{A}·cos(πt)","m"],["t₁","{t1}","s"],["t₂","{t2}","s"]],find:"x₁, x₂",
  steps:["x₁ = {A}·cos(π·{t1}) ≈ {x1} cm","x₂ = {A}·cos(π·{t2}) ≈ {x2} cm"],answer:"x₁ ≈ {x1} cm; x₂ ≈ {x2} cm"},
 {tag:L("12-mashq · 1","Упр. 12 · 1"),text:L("Nuqtaning tebranish tenglamasi x = {A}·sin(πt/{d}) (m). Amplituda, davr va t = T/4 paytdagi siljishni toping.","Уравнение колебаний x = {A}·sin(πt/{d}) (м). Найдите амплитуду, период и смещение в момент t = T/4."),
  v:{A:.2,d:4},rnd:{A:[.05,.5,.05],d:[1,8,1]},calc:function(v){v.T=2*v.d},
  given:[["x","{A}·sin(πt/{d})","m"]],find:"A, T, x(T/4)",
  steps:["A = {A} m","ω = π/{d} ⇒ T = 2π/ω = {T} s","x(T/4) = A·sin(π/2) = {A} m"],answer:"A = {A} m; T = {T} s; x = {A} m"},
 {tag:L("12-mashq · 2","Упр. 12 · 2"),text:L("So‘nmas tebranayotgan nuqtaning amplitudasi {A} mm, chastotasi {f} kHz. Nuqta {t} s ichida qancha yo‘l bosadi?","Амплитуда незатухающих колебаний точки {A} мм, частота {f} кГц. Какой путь пройдёт точка за {t} с?"),
  v:{A:.5,f:2,t:.1},rnd:{A:[.1,2,.1],f:[.5,5,.5],t:[.05,.5,.05]},calc:function(v){v.N=v.f*1000*v.t;v.s=4*v.A*v.N/10},
  given:[["A","{A} mm",""],["ν","{f} kHz",""],["t","{t}","s"]],find:"s",
  steps:[L("Bir to‘liq tebranishda yo‘l 4A ga teng","За одно полное колебание путь равен 4A"),"N = νt = {N}","s = 4A·N = {s} cm"],answer:"s = {s} cm"},
 {tag:L("12-mashq · 3","Упр. 12 · 3"),text:L("Harakat tenglamasi x = {A}·cos({w}πt) (m). Amplituda, chastota va davrni toping.","Уравнение движения x = {A}·cos({w}πt) (м). Найдите амплитуду, частоту и период."),
  v:{A:.06,w:100},rnd:{A:[.01,.1,.01],w:[2,200,2]},calc:function(v){v.nu=v.w/2;v.T=1/v.nu},
  given:[["x","{A}·cos({w}πt)","m"]],find:"A, ν, T",
  steps:["ω = {w}π = 2πν ⇒ ν = {nu} Hz","T = 1/ν = {T} s","A = {A} m"],answer:"A = {A} m; ν = {nu} Hz; T = {T} s"}
],
games:[
 {type:"bins",title:L("Qanday tebranish?","Какие колебания?"),bins:[[L("Erkin","Свободные"),"#22d3ee"],[L("Majburiy","Вынужденные"),"#f472b6"],[L("Avtotebranish","Автоколебания"),"#4ade80"]],items:[
  [L("Turtib yuborilgan arg‘imchoq","Качели после толчка"),0,""],[L("Chertilgan gitara tori","Задетая струна гитары"),0,""],[L("Prujinadagi yuk","Груз на пружине"),0,""],
  [L("Karnay membranasi","Мембрана динамика"),1,""],[L("Tikuv mashinasi ignasi","Игла швейной машины"),1,""],[L("Dvigatel ishlayotgan avtobus kuzovi","Кузов автобуса с работающим мотором"),1,""],
  [L("Mayatnikli soat","Маятниковые часы"),2,""],[L("Inson yuragi","Сердце человека"),2,""],[L("Elektr qo‘ng‘iroq","Электрический звонок"),2,""]]},
 {type:"formula",title:L("Formulani yig‘","Собери формулу"),qs:[
  {q:L("Davr","Период"),f:"T = {?}",opts:["t/N","N/t","t·N","2πN"],why:""},
  {q:L("Chastota va davr","Частота и период"),f:"ν = {?}",opts:["1/T","T","2πT","T/2π"],why:""},
  {q:L("Siklik chastota","Циклическая частота"),f:"ω = {?}",opts:["2πν","ν/2π","2π/ν","πν"],why:""},
  {q:L("Garmonik tebranish","Гармоническое колебание"),f:"x = {?}",opts:["A·cos(ωt + φ₀)","A·ωt","A/cos(ωt)","ωt + A"],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[
  [L("Rezonansda tashqi kuch chastotasi xususiy chastotaga teng.","При резонансе частота внешней силы равна собственной частоте."),true,""],
  [L("Chastota birligi — gers (Hz).","Единица частоты — герц (Гц)."),true,""],
  [L("Amplituda — muvozanat vaziyatidan eng kichik siljish.","Амплитуда — наименьшее смещение от равновесия."),false,L("Eng katta siljish.","Наибольшее смещение.")],
  [L("Qarshilik bo‘lsa, erkin tebranishlar so‘nadi.","При сопротивлении свободные колебания затухают."),true,""],
  [L("Radiopriyomnik ishlashi rezonansga asoslangan.","Работа радиоприёмника основана на резонансе."),true,""],
  [L("Bir to‘liq tebranishda nuqta 2A yo‘l bosadi.","За одно полное колебание точка проходит путь 2A."),false,"4A."]]}
],
test:[
 [L("Tebranish davri formulasi:","Формула периода колебаний:"),["T = t/N","T = N/t","T = 2πN","T = ν/t"],""],
 [L("Chastota birligi:","Единица частоты:"),[L("Hz","Гц"),L("s","с"),L("rad","рад"),L("m/s","м/с")],""],
 [L("Siklik chastota:","Циклическая частота:"),["ω = 2πν","ω = ν/2π","ω = 1/T","ω = 2πT"],""],
 [L("Tashqi davriy kuch ta’siridagi tebranishlar:","Колебания под действием внешней периодической силы:"),[L("majburiy","вынужденные"),L("erkin","свободные"),L("avtotebranishlar","автоколебания"),L("so‘nuvchi","затухающие")],""],
 [L("Rezonans qachon yuz beradi?","Когда наступает резонанс?"),[L("Tashqi kuch chastotasi xususiy chastotaga teng bo‘lganda","Когда частота силы равна собственной частоте"),L("Qarshilik katta bo‘lganda","При большом сопротивлении"),L("Amplituda kichik bo‘lganda","При малой амплитуде"),L("Massa katta bo‘lganda","При большой массе")],""],
 [L("Takoma ko‘prigi qachon qulagan?","Когда рухнул мост Такома?"),[L("1940-yilda","В 1940 году"),L("1918-yilda","В 1918 году"),L("1957-yilda","В 1957 году"),L("1900-yilda","В 1900 году")],""],
 [L("x = 0,06cos(100πt) bo‘lsa, chastota:","Если x = 0,06cos(100πt), частота:"),[L("50 Hz","50 Гц"),L("100 Hz","100 Гц"),L("314 Hz","314 Гц"),L("0,06 Hz","0,06 Гц")],""],
 [L("Avtotebranishga misol:","Пример автоколебаний:"),[L("Inson yuragi","Сердце человека"),L("Karnay membranasi","Мембрана динамика"),L("Turtilgan arg‘imchoq","Качели после толчка"),L("Shamolda tebranayotgan shox","Ветка на ветру")],""],
 [L("A = 0,5 mm, ν = 2 kHz. 0,1 s dagi yo‘l:","A = 0,5 мм, ν = 2 кГц. Путь за 0,1 с:"),[L("40 cm","40 см"),L("10 cm","10 см"),L("1 mm","1 мм"),L("20 cm","20 см")],""],
 [L("Garmonik tebranish grafigi:","График гармонического колебания:"),[L("sinusoida","синусоида"),L("parabola","парабола"),L("to‘g‘ri chiziq","прямая"),L("giperbola","гипербола")],""]
]
});
})();
