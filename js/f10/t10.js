/* Fizika 10 · 10-mavzu: Masalalar yechish (darslik, 33–34-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:10,page:33,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/8cWACdqw-Z0","https://youtu.be/wD_5zKExqII"),
hook:{q:L("Elektropoyezd 1 km yo‘lda 4 m ko‘tariladigan qiyalikdan chiqmoqda. Bu qiyalik juda yotiq — unda dvigatellar ko‘p ish bajaradimi?","Электропоезд поднимается по уклону 4 м на 1 км пути. Уклон очень пологий — много ли работы совершают двигатели?"),
 a:L("Ha! Poyezd og‘irligi 4,9·10⁶ N — juda katta. 3 km yo‘lda dvigatellar ~88 MJ ish bajaradi, quvvat ~294 kW. Yotiq qiyalikda ham og‘ir jism uchun ish katta bo‘ladi — buni quyida hisoblaymiz.","Да! Вес поезда 4,9·10⁶ Н — огромный. На 3 км двигатели совершают ~88 МДж работы, мощность ~294 кВт. Даже на пологом подъёме для тяжёлого тела работа велика — посчитаем ниже.")},
goals:[L("Qiya tekislikdagi harakat masalalari","Задачи на движение по наклонной плоскости"),L("Ish, quvvat va FIK","Работа, мощность и КПД")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Qiya tekislik formulalari","Формулы наклонной плоскости"),items:[[L("Pastga sirpanish","Соскальзывание"),"a = g(sinα − μcosα)"],[L("Yuqoriga tortish","Подъём"),"F − μP·cosα − P·sinα = ma"],[L("Ish","Работа"),"A = P(sinα + μcosα)·s"],[L("FIK","КПД"),"η = mgh / Fl"]]},
 {k:"fact",tag:L("Maslahat","Совет"),h:L("Kichik burchaklar","Малые углы"),p:L("Qiyalik juda kichik bo‘lsa (masalan, 1 km ga 4 m), <span class=\"fx\">sinα ≈ h/l = 0,004</span>, <span class=\"fx\">cosα ≈ 1</span> deb olish mumkin.","Если уклон очень мал (например, 4 м на 1 км), можно считать <span class=\"fx\">sinα ≈ h/l = 0,004</span>, <span class=\"fx\">cosα ≈ 1</span>.")}
],
problems:[
 {tag:L("Namuna 1","Пример 1"),text:L("Og‘irligi {P} N bo‘lgan jism {al}° li qiya tekislik bo‘ylab yuqoriga tortilmoqda. Tortuvchi kuch tekislikka parallel, {F} N. μ = {mu}. {t} s davomida yuk qancha masofaga siljiydi (g = 9,8 m/s²)?","Тело весом {P} Н тянут вверх по наклонной плоскости с углом {al}°. Сила тяги параллельна плоскости и равна {F} Н, μ = {mu}. Какой путь пройдёт груз за {t} с (g = 9,8 м/с²)?"),
  v:{P:1000,al:30,F:800,mu:.05,t:2},rnd:{P:[500,1500,100],al:[15,40,5],F:[500,1200,50],mu:[.02,.1,.01],t:[1,4,1]},ok:function(v){var r=v.al*Math.PI/180;return v.F>v.P*(Math.sin(r)+v.mu*Math.cos(r))},calc:function(v){var r=v.al*Math.PI/180;v.m=v.P/9.8;v.net=v.F-v.mu*v.P*Math.cos(r)-v.P*Math.sin(r);v.a=v.net/v.m;v.s=v.a*v.t*v.t/2},
  given:[["P","{P}","N"],["F","{F}","N"],["α","{al}","°"],["μ","{mu}",""],["t","{t}","s"]],find:"s",
  steps:["F − μP·cosα − P·sinα = ma, m = P/g ≈ {m} kg","a = {net}/{m} ≈ {a} m/s²","s = at²/2 ≈ {s} m"],answer:"s ≈ {s} m"},
 {tag:L("Namuna 2","Пример 2"),text:L("Og‘irligi 49·10⁵ N bo‘lgan elektropoyezd qiyalikdan yuqoriga tekis harakatlanib, {T} minutda {s} km o‘tdi. Qiyalik 1 km ga {h} m. μ = 0,002. Poyezdning bajargan ishi va quvvatini toping.","Электропоезд весом 49·10⁵ Н равномерно поднимается по уклону и за {T} мин проходит {s} км. Уклон {h} м на 1 км, μ = 0,002. Найдите работу и мощность."),
  v:{T:5,s:3,h:4},rnd:{T:[3,10,1],s:[2,6,1],h:[2,10,1]},calc:function(v){v.sin=v.h/1000;v.A=4.9e6*(v.sin+.002)*v.s*1000;v.AM=v.A/1e6;v.N=v.A/(v.T*60)/1000},
  given:[["P","49·10⁵","N"],["s",L("{s} km","{s} км"),""],["t",L("{T} min","{T} мин"),""],["sinα","{h}/1000",""]],find:"A, N",
  steps:["F = P(sinα + μcosα), cosα ≈ 1","A = P(sinα + μ)s = 49·10⁵·({sin} + 0,002)·{s}·10³ ≈ {AM} MJ","N = A/t ≈ {N} kW"],answer:"A ≈ {AM} MJ; N ≈ {N} kW"},
 {tag:L("9-mashq · 1","Упр. 9 · 1"),text:L("Gorizontal tekislikda {m} kg jism yotibdi. Gorizontga {al}° burchak ostida yuqoriga yo‘nalgan {F} N kuch ta’sirida jism {t} s da qancha yo‘l bosadi? μ = {mu} (g = 9,8 m/s²).","На горизонтальной плоскости лежит тело {m} кг. Какой путь оно пройдёт за {t} с под действием силы {F} Н, направленной под углом {al}° вверх к горизонту? μ = {mu} (g = 9,8 м/с²)."),
  v:{m:5,al:60,F:50,mu:.2,t:1},rnd:{m:[2,10,1],al:[30,60,15],F:[20,60,5],mu:[.1,.3,.05],t:[1,3,1]},ok:function(v){var r=v.al*Math.PI/180;return v.F*Math.cos(r)>v.mu*Math.max(0,v.m*9.8-v.F*Math.sin(r))},calc:function(v){var r=v.al*Math.PI/180;v.N=Math.max(0,v.m*9.8-v.F*Math.sin(r));v.a=(v.F*Math.cos(r)-v.mu*v.N)/v.m;v.s=v.a*v.t*v.t/2},
  given:[["m","{m}","kg"],["F","{F}","N"],["α","{al}","°"],["μ","{mu}",""],["t","{t}","s"]],find:"s",
  steps:["N = mg − F·sinα ≈ {N} N","a = (F·cosα − μN)/m ≈ {a} m/s²","s = at²/2 ≈ {s} m"],answer:"s ≈ {s} m"},
 {tag:L("9-mashq · 2","Упр. 9 · 2"),text:L("Qiyalik burchagi 10° bo‘lgan tekislikda jismga yuqoriga {v} m/s boshlang‘ich tezlik berildi. μ = {mu}. To‘xtaguncha bosib o‘tgan yo‘l va vaqtni toping (sin10° ≈ 0,17; cos10° ≈ 0,98; g = 9,8).","Телу на наклонной плоскости с углом 10° сообщили скорость {v} м/с вверх. μ = {mu}. Найдите путь и время до остановки (sin10° ≈ 0,17; cos10° ≈ 0,98; g = 9,8)."),
  v:{v:10,mu:.5},rnd:{v:[4,14,1],mu:[.1,.6,.1]},calc:function(v){v.a=9.8*(.17+v.mu*.98);v.s=v.v*v.v/(2*v.a);v.t=v.v/v.a},
  given:[["υ₀","{v}","m/s"],["μ","{mu}",""]],find:"s, t",
  steps:[L("Yuqoriga harakatda sekinlanish: a = g(sinα + μcosα) ≈ {a} m/s²","Замедление при движении вверх: a = g(sinα + μcosα) ≈ {a} м/с²"),"s = υ₀²/(2a) ≈ {s} m; t = υ₀/a ≈ {t} s"],answer:"s ≈ {s} m; t ≈ {t} s"},
 {tag:L("9-mashq · 4","Упр. 9 · 4"),text:L("Qiyalik 20°, μ = {mu}. {m} t massali tirkamani qiyalik bo‘ylab yuqoriga {v} m/s tezlik bilan tekis tortib chiqish uchun traktor quvvati qancha bo‘lishi kerak (sin20° ≈ 0,34; cos20° ≈ 0,94; g = 9,8)?","Уклон 20°, μ = {mu}. Какой должна быть мощность трактора, чтобы равномерно тянуть прицеп массой {m} т вверх со скоростью {v} м/с (sin20° ≈ 0,34; cos20° ≈ 0,94; g = 9,8)?"),
  v:{mu:.2,m:5,v:1},rnd:{mu:[.1,.3,.05],m:[2,8,1],v:[.5,2,.5]},calc:function(v){v.F=v.m*1000*9.8*(.34+v.mu*.94);v.N=v.F*v.v/1000},
  given:[["m",L("{m} t","{m} т"),""],["υ","{v}","m/s"],["μ","{mu}",""]],find:"N",
  steps:["F = mg(sinα + μcosα) ≈ {F} N","N = Fυ ≈ {N} kW"],answer:"N ≈ {N} kW"},
 {tag:L("9-mashq · 5","Упр. 9 · 5"),text:L("Uzunligi {l} m, balandligi {h} m qiya tekislikdan {P} N og‘irlikdagi yuk chiqarildi. Ishqalanish kuchi {Fr} N. FIK necha foiz?","По наклонной плоскости длиной {l} м и высотой {h} м подняли груз весом {P} Н. Сила трения {Fr} Н. Каков КПД?"),
  v:{l:4,h:.8,P:2205,Fr:220.5},rnd:{l:[2,6,1],h:[.4,1.6,.2],P:[1000,3000,100],Fr:[100,400,20]},calc:function(v){v.Af=v.P*v.h;v.At=v.Af+v.Fr*v.l;v.eta=v.Af/v.At*100},
  given:[["l","{l}","m"],["h","{h}","m"],["P","{P}","N"],["F<sub>ishq</sub>","{Fr}","N"]],find:"η",
  steps:["A<sub>f</sub> = Ph = {Af} J","A<sub>um</sub> = Ph + F<sub>ishq</sub>·l = {At} J","η ≈ {eta} %"],answer:"η ≈ {eta} %"},
 {tag:L("9-mashq · 7","Упр. 9 · 7"),text:L("Uzunligi {l} m, balandligi {h} m bo‘lgan qiya tekislikning FIKini toping. μ = {mu}.","Найдите КПД наклонной плоскости длиной {l} м и высотой {h} м. μ = {mu}."),
  v:{l:1,h:.6,mu:.1},rnd:{l:[1,3,.5],h:[.3,.9,.1],mu:[.05,.3,.05]},ok:function(v){return v.h<v.l},calc:function(v){v.s=v.h/v.l;v.c=Math.sqrt(1-v.s*v.s);v.ctg=v.c/v.s;v.eta=100/(1+v.mu*v.ctg)},
  given:[["l","{l}","m"],["h","{h}","m"],["μ","{mu}",""]],find:"η",
  steps:["sinα = {s}; cosα ≈ {c}; ctgα ≈ {ctg}","η = 1/(1 + μ·ctgα)·100% ≈ {eta} %"],answer:"η ≈ {eta} %"},
 {tag:L("9-mashq · 9","Упр. 9 · 9"),text:L("Qiyalik {al}°, μ = {mu}. {m} kg yukni {h} m balandlikka chiqarish uchun qancha ish kerak? FIK qancha (g = 9,8 m/s²)?","Уклон {al}°, μ = {mu}. Какую работу нужно совершить, чтобы поднять груз {m} кг на высоту {h} м? Каков КПД (g = 9,8 м/с²)?"),
  v:{al:30,mu:.3,m:400,h:2},rnd:{al:[20,45,5],mu:[.1,.4,.05],m:[100,500,50],h:[1,4,.5]},calc:function(v){var r=v.al*Math.PI/180;v.l=v.h/Math.sin(r);v.A=v.m*9.8*v.h+v.mu*v.m*9.8*Math.cos(r)*v.l;v.eta=v.m*9.8*v.h/v.A*100},
  given:[["α","{al}","°"],["μ","{mu}",""],["m","{m}","kg"],["h","{h}","m"]],find:"A, η",
  steps:["l = h/sinα ≈ {l} m","A = mgh + μmg·cosα·l ≈ {A} J","η = mgh/A ≈ {eta} %"],answer:"A ≈ {A} J; η ≈ {eta} %"}
],
games:[
 {type:"tf",title:L("Tezkor tekshiruv","Быстрая проверка"),qs:[
  [L("Jism qiyalikda bir tekis sirpana boshlasa, μ = tgα.","Если тело начинает скользить равномерно, то μ = tgα."),true,""],
  [L("Yuqoriga sirpanayotgan jismning sekinlanishi g(sinα − μcosα).","Замедление тела, скользящего вверх, равно g(sinα − μcosα)."),false,L("Yuqoriga: g(sinα + μcosα).","Вверх: g(sinα + μcosα).")],
  [L("Tekis tortishda quvvat N = F·υ.","При равномерной тяге мощность N = F·υ."),true,""],
  [L("1 km da 4 m qiyalikda sinα ≈ 0,004.","При уклоне 4 м на 1 км sinα ≈ 0,004."),true,""],
  [L("Ishqalanish kuchi FIKni oshiradi.","Сила трения повышает КПД."),false,""]]},
 {type:"order",title:L("Yechim tartibi","Порядок решения"),rounds:[{q:L("«Yuqoriga tortilayotgan jism yo‘li» masalasi","Задача «путь тела, которое тянут вверх»"),items:[L("Kuchlarni chizmada ko‘rsatish","Показать силы на рисунке"),L("Nyutonning II qonunini qiyalik o‘qiga yozish","Записать второй закон Ньютона вдоль наклона"),L("Tezlanishni topish","Найти ускорение"),L("s = at²/2 bo‘yicha yo‘lni hisoblash","Вычислить путь по s = at²/2")]}]}
],
test:[
 [L("Jism qiyalikda tekis sirpanishi sharti:","Условие равномерного скольжения:"),["μ = tgα","μ = sinα","μ = cosα","μ = ctgα"],""],
 [L("Yuqoriga tekis tortish quvvati:","Мощность равномерного подъёма:"),["N = mg(sinα + μcosα)·υ","N = mgυ","N = μmgυ","N = mg·sinα/υ"],""],
 [L("l = 4 m, h = 0,8 m, P = 2205 N, F<sub>ishq</sub> = 220,5 N. FIK:","l = 4 м, h = 0,8 м, P = 2205 Н, F<sub>тр</sub> = 220,5 Н. КПД:"),[L("≈ 67 %","≈ 67 %"),L("≈ 80 %","≈ 80 %"),L("≈ 50 %","≈ 50 %"),L("≈ 90 %","≈ 90 %")],""],
 [L("l = 1 m, h = 0,6 m, μ = 0,1. FIK:","l = 1 м, h = 0,6 м, μ = 0,1. КПД:"),[L("≈ 88 %","≈ 88 %"),L("≈ 60 %","≈ 60 %"),L("≈ 94 %","≈ 94 %"),L("≈ 75 %","≈ 75 %")],""],
 [L("Yuqoriga υ₀ bilan otilgan jism qiyalikda to‘xtaguncha yo‘li:","Путь до остановки тела, пущенного вверх со скоростью υ₀:"),["υ₀²/(2g(sinα + μcosα))","υ₀²/(2g·sinα)","υ₀/(g(sinα + μcosα))","υ₀²·g"],""],
 [L("Poyezd 5 min da 88,2 MJ ish bajardi. Quvvat:","Поезд за 5 мин совершил 88,2 МДж работы. Мощность:"),[L("294 kW","294 кВт"),L("17,6 MW","17,6 МВт"),L("29,4 kW","29,4 кВт"),L("441 kW","441 кВт")],""]
]
});
})();
