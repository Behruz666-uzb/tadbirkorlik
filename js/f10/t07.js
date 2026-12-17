/* Fizika 10 · 7-mavzu: Masalalar yechish (darslik, 26–27-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:7,page:26,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/SHRYCJ412Xs","https://youtu.be/zoZYmzvbsGc"),
hook:{q:L("Yerda 50 kg yuk ko‘taradigan odam Oyda qanday massali yukni ko‘tara oladi?","Человек на Земле поднимает груз 50 кг. Груз какой массы он поднимет на Луне?"),
 a:L("Odamning mushak kuchi o‘zgarmaydi: u Yerda 50 kg · 9,8 = 490 N kuchga teng. Oyda g = 1,6 m/s², shuning uchun m = 490 / 1,6 ≈ <b>306 kg</b>! Og‘irlik g ga bog‘liq, massa — yo‘q.","Сила мышц не меняется: на Земле это 50 кг · 9,8 = 490 Н. На Луне g = 1,6 м/с², поэтому m = 490 / 1,6 ≈ <b>306 кг</b>! Вес зависит от g, масса — нет.")},
goals:[L("Liftdagi va ko‘prikdagi og‘irlik","Вес в лифте и на мосту"),L("Ko‘chmas blok masalalari","Задачи на неподвижный блок"),L("Tezlanish bilan harakatlanayotgan sistemalar","Системы, движущиеся с ускорением")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Lift yuqoriga tezlanadi","Лифт разгоняется вверх"),"P = m(g + a)"],[L("Lift pastga tezlanadi","Лифт разгоняется вниз"),"P = m(g − a)"],[L("Qavariq / botiq ko‘prik","Выпуклый / вогнутый мост"),"P = m(g ∓ υ²/R)"],[L("Ko‘chmas blok","Неподвижный блок"),"a = (m₂ − m₁)g/(m₁ + m₂)"]]},
 {k:"reveal",tag:L("Namunalar","Примеры"),h:L("Darslikdagi namunalar","Примеры из учебника"),items:[
  [L("Lift 3 m/s² tezlanish bilan pastga harakatlanmoqda. 50 kg bolaning og‘irligi? (g = 10)","Лифт движется вниз с ускорением 3 м/с². Вес мальчика 50 кг? (g = 10)"),"P = m(g − a) = 50·(10 − 3) = 350 N"],
  [L("Vagonda iplar taranglik kuchlari T₁ = 15 N, T₂ = 7 N (vertikal), T₃ = 1,6 N, T₄ = 0,6 N (gorizontal). Vagon tezlanishi?","Натяжения нитей в вагоне: T₁ = 15 Н, T₂ = 7 Н (вертикальные), T₃ = 1,6 Н, T₄ = 0,6 Н (горизонтальные). Ускорение вагона?"),L("mg = T₁ − T₂, ma = T₃ − T₄ ⇒ a = g(T₃ − T₄)/(T₁ − T₂) = 10·1/8 = 1,25 m/s²","mg = T₁ − T₂, ma = T₃ − T₄ ⇒ a = g(T₃ − T₄)/(T₁ − T₂) = 10·1/8 = 1,25 м/с²")],
  [L("Blok orqali m = 100 g jismni F = 1,2 N kuch bilan tortamiz. Taranglik va tezlanish?","Через блок тянем тело m = 100 г силой F = 1,2 Н. Натяжение и ускорение?"),"T = F = 1,2 N; a = (F − mg)/m = (1,2 − 1)/0,1 = 2 m/s²"]]}
],
problems:[
 {tag:L("6-mashq · 1","Упр. 6 · 1"),text:L("Yerda {m} kg massali yukni ko‘tara oladigan odam Oyda qanday massali yukni ko‘tara oladi? g<sub>Oy</sub> = 1,6 m/s², g<sub>Yer</sub> = 9,8 m/s².","Человек на Земле поднимает груз {m} кг. Какой массы груз он поднимет на Луне? g<sub>Л</sub> = 1,6 м/с², g<sub>З</sub> = 9,8 м/с²."),
  v:{m:50},rnd:{m:[20,100,5]},calc:function(v){v.F=v.m*9.8;v.M=v.F/1.6},
  given:[["m<sub>Yer</sub>","{m}","kg"]],find:"m<sub>Oy</sub>",
  steps:["F = m·g<sub>Yer</sub> = {m}·9,8 = {F} N","m<sub>Oy</sub> = F/g<sub>Oy</sub> = {F}/1,6 ≈ {M} kg"],answer:"m<sub>Oy</sub> ≈ {M} kg"},
 {tag:L("6-mashq · 2","Упр. 6 · 2"),text:L("Avtomobil radiusi {R} m bo‘lgan botiq ko‘prikning o‘rtasidan qanday tezlik bilan o‘tsa, bosim kuchi {P} kN bo‘ladi? Massasi {m} t (g = 9,8 m/s²).","С какой скоростью должен проходить автомобиль середину вогнутого моста радиусом {R} м, чтобы сила давления была {P} кН? Масса {m} т (g = 9,8 м/с²)."),
  v:{R:100,P:25,m:2},rnd:{R:[50,200,10],P:[22,40,1],m:[2,2,1]},calc:function(v){v.a=v.P*1000/(v.m*1000)-9.8;v.u=Math.sqrt(v.a*v.R)},
  given:[["R","{R}","m"],["P",L("{P} kN","{P} кН"),""],["m",L("{m} t","{m} т"),""]],find:"υ",
  steps:["P = m(g + υ²/R) ⇒ υ²/R = P/m − g = {a} m/s²","υ = √({a}·{R}) ≈ {u} m/s"],answer:"υ ≈ {u} m/s"},
 {tag:L("6-mashq · 4","Упр. 6 · 4"),text:L("Ip ko‘chmas blokdan o‘tkazilib, uchlariga {P1} N va {P2} N og‘irlikdagi yuklar osilgan. Ular qanday tezlanish bilan harakatlanadi (g = 9,81 m/s²)?","Через неподвижный блок перекинута нить с грузами весом {P1} Н и {P2} Н. С каким ускорением они движутся (g = 9,81 м/с²)?"),
  v:{P1:15,P2:25},rnd:{P1:[5,30,5],P2:[10,50,5]},ok:function(v){return v.P2>v.P1},calc:function(v){v.a=(v.P2-v.P1)/(v.P1+v.P2)*9.81},
  given:[["P₁","{P1}","N"],["P₂","{P2}","N"]],find:"a",
  steps:["a = (m₂ − m₁)g/(m₁ + m₂) = (P₂ − P₁)g/(P₁ + P₂)","a = ({P2} − {P1})·9,81/({P1} + {P2}) ≈ {a} m/s²"],answer:"a ≈ {a} m/s²"},
 {tag:L("6-mashq · 7","Упр. 6 · 7"),text:L("Egrilik radiusi {R} m bo‘lgan botiq ko‘prikning quyi nuqtasida avtomobil og‘irligi gorizontal yo‘ldagidan {k} marta katta. Avtomobil tezligini toping (g = 10 m/s²).","В нижней точке вогнутого моста радиусом {R} м вес автомобиля в {k} раза больше, чем на горизонтальной дороге. Найдите скорость (g = 10 м/с²)."),
  v:{R:9,k:1.1},rnd:{R:[5,50,1],k:[1.1,2,.1]},calc:function(v){v.u=Math.sqrt((v.k-1)*10*v.R)},
  given:[["R","{R}","m"],["P/mg","{k}",""]],find:"υ",
  steps:["m(g + υ²/R) = k·mg ⇒ υ² = (k − 1)gR","υ = √(({k} − 1)·10·{R}) ≈ {u} m/s"],answer:"υ ≈ {u} m/s"},
 {tag:L("6-mashq · 8","Упр. 6 · 8"),text:L("Massasi {m} t bo‘lgan avtomobil qavariq ko‘prikdan {kmh} km/h tezlik bilan o‘tmoqda. Ko‘prikning egrilik radiusi {R} m bo‘lsa, avtomobil ko‘prik o‘rtasiga qanday kuch bilan ta’sir qiladi (g = 10 m/s²)?","Автомобиль массой {m} т проходит выпуклый мост со скоростью {kmh} км/ч. Радиус кривизны моста {R} м. С какой силой автомобиль давит на середину моста (g = 10 м/с²)?"),
  v:{m:5,kmh:21.6,R:50},rnd:{m:[1,10,1],kmh:[18,54,3.6],R:[30,150,10]},calc:function(v){v.u=v.kmh/3.6;v.P=v.m*1000*(10-v.u*v.u/v.R)},
  given:[["m",L("{m} t","{m} т"),""],["υ",L("{kmh} km/h = {u} m/s","{kmh} км/ч = {u} м/с"),""],["R","{R}","m"]],find:"P",
  steps:["P = m(g − υ²/R) = {m}·10³·(10 − {u}²/{R}) = {P} N"],answer:"P = {P} N"},
 {tag:L("6-mashq · 9","Упр. 6 · 9"),text:L("Massasi {m} kg bola arqon uzunligi {l} m bo‘lgan arg‘imchoqda uchmoqda. O‘rta vaziyatdan {v} m/s tezlik bilan o‘tayotganda o‘rindiqqa qancha kuch bilan bosadi (g = 10 m/s²)?","Мальчик массой {m} кг качается на качелях с верёвками длиной {l} м. С какой силой он давит на сиденье, проходя среднее положение со скоростью {v} м/с (g = 10 м/с²)?"),
  v:{m:50,l:4,v:6},rnd:{m:[30,70,5],l:[2,6,.5],v:[2,8,1]},calc:function(v){v.P=v.m*(10+v.v*v.v/v.l)},
  given:[["m","{m}","kg"],["l","{l}","m"],["υ","{v}","m/s"]],find:"P",
  steps:[L("Quyi nuqtada tezlanish yuqoriga — markazga yo‘nalgan","В нижней точке ускорение направлено вверх, к центру"),"P = m(g + υ²/l) = {m}·(10 + {v}²/{l}) = {P} N"],answer:"P = {P} N"}
],
games:[
 {type:"order",title:L("Kim og‘irroq?","Кто тяжелее?"),rounds:[
  {q:L("50 kg bolaning og‘irligini kichigidan kattasiga joylang (g = 10 m/s²)","Расположите вес мальчика 50 кг от меньшего к большему (g = 10 м/с²)"),items:[L("Oyda tinch turibdi (80 N)","Стоит на Луне (80 Н)"),L("Lift pastga 3 m/s² bilan tezlanmoqda (350 N)","Лифт разгоняется вниз с 3 м/с² (350 Н)"),L("Yerda tinch turibdi (500 N)","Стоит на Земле (500 Н)"),L("Arg‘imchoqning quyi nuqtasida, 6 m/s (950 N)","Нижняя точка качелей, 6 м/с (950 Н)")]}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[
  [L("Oyda odam Yerdagidan og‘irroq yukni ko‘tara oladi.","На Луне человек поднимет более тяжёлый груз, чем на Земле."),true,L("Massasi kattaroq — g kichik.","Большей массы — g меньше.")],
  [L("Botiq ko‘prikning pastida avtomobil og‘irligi kamayadi.","Внизу вогнутого моста вес автомобиля уменьшается."),false,"P = m(g + υ²/R)."],
  [L("Arg‘imchoqning eng past nuqtasida bola o‘rindiqqa mg dan katta kuch bilan bosadi.","В нижней точке качелей ребёнок давит на сиденье сильнее, чем mg."),true,""],
  [L("Ko‘chmas blokda 15 N va 25 N yuklar 2,45 m/s² tezlanish bilan harakatlanadi.","Грузы 15 Н и 25 Н на неподвижном блоке движутся с ускорением 2,45 м/с²."),true,"10·9,81/40."],
  [L("Uchta bir xil yuk (5 kg dan) blokda: ikkitasi bir tomonda, biri ikkinchi tomonda. Tezlanish g/3.","Три одинаковых груза по 5 кг на блоке: два с одной стороны, один с другой. Ускорение g/3."),true,"(10 − 5)g/15."]]}
],
test:[
 [L("Lift 3 m/s² bilan pastga tezlanmoqda. 50 kg bola og‘irligi (g = 10):","Лифт разгоняется вниз с 3 м/с². Вес мальчика 50 кг (g = 10):"),[L("350 N","350 Н"),L("650 N","650 Н"),L("500 N","500 Н"),L("150 N","150 Н")],""],
 [L("Yerda 50 kg ko‘targan odam Oyda (g = 1,6) qancha ko‘taradi?","Человек на Земле поднимает 50 кг. На Луне (g = 1,6) — сколько?"),[L("≈ 306 kg","≈ 306 кг"),L("50 kg","50 кг"),L("≈ 8 kg","≈ 8 кг"),L("≈ 80 kg","≈ 80 кг")],""],
 [L("Ko‘chmas blokda 15 N va 25 N yuklar. Tezlanish (g = 9,81):","Грузы 15 Н и 25 Н на блоке. Ускорение (g = 9,81):"),[L("≈ 2,45 m/s²","≈ 2,45 м/с²"),L("≈ 9,81 m/s²","≈ 9,81 м/с²"),L("≈ 4,9 m/s²","≈ 4,9 м/с²"),L("≈ 1 m/s²","≈ 1 м/с²")],""],
 [L("Chapga 3m, o‘ngga m qo‘shimcha yuk qo‘yilgan (asosiy yuklar m dan). Tezlanish:","Слева добавили 3m, справа m (основные грузы по m). Ускорение:"),["g/3","g/2","g","2g/3"],"(4m − 2m)g/6m."],
 [L("Qavariq ko‘prikda (5 t, 6 m/s, R = 50 m) bosim kuchi (g = 10):","Давление на выпуклый мост (5 т, 6 м/с, R = 50 м) при g = 10:"),[L("46,4 kN","46,4 кН"),L("50 kN","50 кН"),L("53,6 kN","53,6 кН"),L("3,6 kN","3,6 кН")],""],
 [L("Arg‘imchoq: 50 kg, l = 4 m, υ = 6 m/s. O‘rindiqqa bosim (g = 10):","Качели: 50 кг, l = 4 м, υ = 6 м/с. Давление на сиденье (g = 10):"),[L("950 N","950 Н"),L("500 N","500 Н"),L("450 N","450 Н"),L("1400 N","1400 Н")],""],
 [L("Botiq ko‘prikda og‘irlik 1,1 marta ortdi, R = 9 m. Tezlik (g = 10):","На вогнутом мосту вес вырос в 1,1 раза, R = 9 м. Скорость (g = 10):"),[L("3 m/s","3 м/с"),L("9 m/s","9 м/с"),L("1 m/s","1 м/с"),L("10 m/s","10 м/с")],""],
 [L("Uchta 5 kg yuk (2 + 1) ko‘chmas blokda. Tezlanish (g = 9,81):","Три груза по 5 кг (2 + 1) на блоке. Ускорение (g = 9,81):"),[L("≈ 3,27 m/s²","≈ 3,27 м/с²"),L("≈ 9,81 m/s²","≈ 9,81 м/с²"),L("≈ 4,9 m/s²","≈ 4,9 м/с²"),L("0","0")],""]
]
});
})();
