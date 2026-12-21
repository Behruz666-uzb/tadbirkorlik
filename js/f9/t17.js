/* Fizika 9 · 17-mavzu: Issiqlik miqdori (darslik, 55–59-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:17,page:55,title:L("Issiqlik miqdori","Количество теплоты"),video:L("https://youtu.be/a-r1OdWMZ_g","https://youtu.be/ETCtHMPquyQ"),
hook:{q:L("Nima uchun dengiz bo‘yida yozda kechalari iliq, qishda esa qirg‘oq nisbatan mo‘tadil bo‘ladi?","Почему у моря летние ночи тёплые, а зима мягче, чем в глубине материка?"),
 a:L("Suvning <b>solishtirma issiqlik sig‘imi</b> juda katta — 4200 J/(kg·°C), quruqlikdan 4–5 marta ko‘p. Suv sekin isiydi va sekin soviydi, katta issiqlik zaxirasini saqlaydi.","У воды очень большая <b>удельная теплоёмкость</b> — 4200 Дж/(кг·°C), в 4–5 раз больше, чем у суши. Вода медленно нагревается и медленно остывает, сохраняя большой запас теплоты.")},
goals:[L("Issiqlik almashinuvi va issiqlik miqdori ta’riflarini bilish","Знать определения теплообмена и количества теплоты"),L("Q = cm(t₂ − t₁) formulasini qo‘llash","Применять формулу Q = cm(t₂ − t₁)"),L("Issiqlik balansi tenglamasini tuzish","Составлять уравнение теплового баланса")],
theory:[
 {k:"def",tag:L("1. Issiqlik almashinuvi","1. Теплообмен"),h:L("Ishsiz energiya uzatish","Передача энергии без работы"),term:L("Issiqlik almashinuvi (issiqlik uzatish)","Теплообмен (теплопередача)"),d:L("ish bajarmasdan energiyaning bir jismdan ikkinchisiga o‘tish jarayoni.","процесс передачи энергии от одного тела другому без совершения работы."),p:L("Issiqlik uzatish usullari: issiqlik o‘tkazuvchanlik, konveksiya va nurlanish.","Виды теплопередачи: теплопроводность, конвекция и излучение.")},
 {k:"def",tag:L("2. Issiqlik miqdori","2. Количество теплоты"),h:L("Q, joul","Q, джоуль"),term:L("Issiqlik miqdori","Количество теплоты"),d:L("issiqlik almashinuvi jarayonida jismga berilgan yoki undan olingan energiya.","энергия, переданная телу или отданная им в процессе теплообмена."),
  p:L("Belgisi — Q, birligi — joul (J). Shuningdek kaloriya ishlatiladi: <b>1 kal = 4,19 J</b>, 1 J = 0,24 kal, 1 kkal = 1000 kal.","Обозначается Q, единица — джоуль (Дж). Используют также калорию: <b>1 кал = 4,19 Дж</b>, 1 Дж = 0,24 кал, 1 ккал = 1000 кал.")},
 {k:"formula",tag:L("3. Isitish va sovitish","3. Нагревание и охлаждение"),h:L("Q = cm(t₂ − t₁)","Q = cm(t₂ − t₁)"),f:"Q = c·m·(t₂ − t₁)",vars:[["Q",L("issiqlik miqdori","количество теплоты"),"J"],["c",L("solishtirma issiqlik sig‘imi","удельная теплоёмкость"),"J/(kg·°C)"],["m",L("massa","масса"),"kg"],["t₁, t₂",L("boshlang‘ich va oxirgi temperatura","начальная и конечная температура"),"°C"]],
  p:L("Isitishda Q > 0 (jism issiqlik oladi), sovitishda Q < 0 (jism issiqlik beradi).","При нагревании Q > 0 (тело получает теплоту), при охлаждении Q < 0 (тело отдаёт).")},
 {k:"def",tag:L("4. Solishtirma issiqlik sig‘imi","4. Удельная теплоёмкость"),h:L("c = Q / (mΔt)","c = Q / (mΔt)"),term:L("Solishtirma issiqlik sig‘imi","Удельная теплоёмкость"),d:L("massasi 1 kg bo‘lgan moddaning temperaturasini 1 °C (1 K) ga o‘zgartirish uchun kerak bo‘ladigan issiqlik miqdoriga teng kattalik.","величина, равная количеству теплоты, необходимому для изменения температуры 1 кг вещества на 1 °C (1 K)."),p:"c = Q/(m·Δt),  [c] = J/(kg·°C)"},
 {k:"cases",tag:L("5. Jadval","5. Таблица"),h:L("c, J/(kg·°C)","c, Дж/(кг·°C)"),items:[[L("Suv","Вода"),"4200",""],[L("Muz","Лёд"),"2100",""],[L("Alyuminiy","Алюминий"),"920",""],[L("Temir, po‘lat","Железо, сталь"),"460",""],[L("Mis","Медь"),"400",""],[L("Qo‘rg‘oshin","Свинец"),"140",""]]},
 {k:"law",tag:L("6. Issiqlik balansi","6. Тепловой баланс"),h:L("Q_berilgan = Q_olingan","Q_отд = Q_пол"),q:L("Issiqlik izolyatsiyalangan sistemada issiq jismlar bergan issiqlik miqdori sovuq jismlar olgan issiqlik miqdoriga teng.","В теплоизолированной системе количество теплоты, отданное горячими телами, равно количеству теплоты, полученному холодными."),src:"c₁m₁(t₁ − θ) = c₂m₂(θ − t₂)",
  p:L("Bu — energiyaning saqlanish qonunining issiqlik jarayonlariga tatbiqi. θ — umumiy (muvozanat) temperatura.","Это применение закона сохранения энергии к тепловым процессам. θ — общая (равновесная) температура.")}
],
sims:[{type:"heat",title:L("Issiqlik balansi","Тепловой баланс"),task:L("Turli massa va temperaturadagi suvlarni aralashtiring. Q₁ va Q₂ ni solishtiring, θ ni oldindan hisoblab ko‘ring.","Смешивайте воду разной массы и температуры. Сравните Q₁ и Q₂, вычислите θ заранее."),mode:0},
 {type:"heat",title:L("Kalorimetr","Калориметр"),task:L("Turli metallardan jismni suvga tushiring. Qaysi metall suvni ko‘proq isitadi va nega?","Опускайте в воду тела из разных металлов. Какой металл нагреет воду сильнее и почему?"),mode:1}],
problems:[
 {tag:L("Namuna","Образец"),text:L("{m} kg suvni {t1} °C dan {t2} °C gacha isitish uchun qancha issiqlik kerak? (c = 4200 J/(kg·°C))","Сколько теплоты нужно, чтобы нагреть {m} кг воды от {t1} °C до {t2} °C? (c = 4200 Дж/(кг·°C))"),
  v:{m:2,t1:20,t2:100},rnd:{m:[.5,5,.5],t1:[5,30,5],t2:[40,100,10]},calc:function(v){v.Q=+(4200*v.m*(v.t2-v.t1)/1000).toFixed(1)},given:[["m","{m} kg",""],["t₁","{t1} °C",""],["t₂","{t2} °C",""]],find:"Q",steps:["Q = cm(t₂ − t₁) = 4200 · {m} · ({t2} − {t1})","Q = {Q} kJ"],answer:"Q = {Q} kJ"},
 {tag:L("Balans","Баланс"),text:L("{m1} kg {t1} °C li suvga {m2} kg {t2} °C li suv quyildi. Aralashma temperaturasini toping.","В {m1} кг воды при {t1} °C влили {m2} кг воды при {t2} °C. Найдите температуру смеси."),
  v:{m1:2,t1:80,m2:3,t2:20},rnd:{m1:[1,5,1],t1:[50,100,5],m2:[1,5,1],t2:[5,30,5]},calc:function(v){v.th=+((v.m1*v.t1+v.m2*v.t2)/(v.m1+v.m2)).toFixed(1)},given:[["m₁","{m1} kg",""],["t₁","{t1} °C",""],["m₂","{m2} kg",""],["t₂","{t2} °C",""]],find:"θ",steps:["cm₁(t₁ − θ) = cm₂(θ − t₂)","θ = (m₁t₁ + m₂t₂)/(m₁ + m₂)","θ = {th} °C"],answer:"θ = {th} °C"},
 {tag:L("Hisob","Расчёт"),text:L("{m} kg mis detal {t1} °C dan {t2} °C gacha sovib, qancha issiqlik berdi? (c = 400 J/(kg·°C))","Сколько теплоты отдала медная деталь массой {m} кг, остыв от {t1} °C до {t2} °C? (c = 400 Дж/(кг·°C))"),
  v:{m:2,t1:520,t2:20},rnd:{m:[.5,5,.5],t1:[200,800,20],t2:[10,40,10]},calc:function(v){v.Q=+(400*v.m*(v.t1-v.t2)/1000).toFixed(0)},given:[["m","{m} kg",""],["t₁","{t1} °C",""],["t₂","{t2} °C",""]],find:"Q",steps:["Q = cm(t₁ − t₂) = 400 · {m} · ({t1} − {t2})","Q = {Q} kJ"],answer:"Q = {Q} kJ"}
],
games:[
 {type:"order",title:L("c ortib borishi tartibida","По возрастанию c"),rounds:[{q:L("Moddalar","Вещества"),items:[L("Qo‘rg‘oshin","Свинец"),L("Mis","Медь"),L("Temir","Железо"),L("Alyuminiy","Алюминий"),L("Muz","Лёд"),L("Suv","Вода")],why:"140 < 400 < 460 < 920 < 2100 < 4200"}]},
 {type:"match",title:L("Birliklar","Единицы"),pairs:[["1 kal","4,19 J"],["1 J","0,24 kal"],["1 kkal","1000 kal"],["[c]","J/(kg·°C)"]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Bir xil massali suv va temirni bir xil issiqlik bilan isitsak, temir ko‘proq qiziydi.","Если воду и железо одной массы нагреть одинаковой теплотой, железо нагреется сильнее."),true,""],[L("Issiqlik sovuq jismdan issiq jismga o‘z-o‘zidan o‘tadi.","Теплота сама переходит от холодного тела к горячему."),false,""]]}
],
test:[
 [L("Issiqlik miqdori formulasi:","Формула количества теплоты:"),["Q = cm(t₂ − t₁)","Q = mgh","Q = pΔV","Q = mυ²/2"],""],
 [L("Suvning solishtirma issiqlik sig‘imi:","Удельная теплоёмкость воды:"),["4200 J/(kg·°C)","920 J/(kg·°C)","460 J/(kg·°C)","2100 J/(kg·°C)"],""],
 [L("1 kal =","1 кал ="),["4,19 J","0,24 J","1000 J","1 J"],""],
 [L("1 kg 20 °C suv va 1 kg 60 °C suv aralashtirildi. θ = ?","Смешали 1 кг воды при 20 °C и 1 кг при 60 °C. θ = ?"),["40 °C","80 °C","30 °C","50 °C"],""],
 [L("Issiqlik balansi qaysi qonunning tatbiqi?","Тепловой баланс — применение какого закона?"),[L("energiyaning saqlanishi","сохранения энергии"),L("Nyutonning II qonuni","II закона Ньютона"),L("Om qonuni","закона Ома"),L("Kulon qonuni","закона Кулона")],""]
]});
})();
