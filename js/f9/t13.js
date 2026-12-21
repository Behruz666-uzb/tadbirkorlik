/* Fizika 9 · 13-mavzu: Amaliy mashg‘ulot. Molekulalar o‘lchamini baholash (darslik, 38–39-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:13,page:38,title:L("Amaliy mashg‘ulot. Molekulalarning o‘lchamini baholash","Практическое занятие. Оценка размеров молекул"),video:L("https://youtu.be/ly601UifNBI","https://youtu.be/yzuUQfpaAAg"),
hook:{q:L("Molekulani ko‘ra olmasak, uning o‘lchamini qanday o‘lchaymiz?","Как измерить размер молекулы, если её нельзя увидеть?"),
 a:L("Bilvosita! Moy tomchisini suvga tomizsak, u bir molekula qalinligidagi yupqa qatlamga yoyiladi. Tomchi hajmi va dog‘ yuzasini o‘lchab, <b>d = V/S</b> ni hisoblaymiz.","Косвенно! Капля масла на воде растекается слоем толщиной в одну молекулу. Измерив объём капли и площадь пятна, вычисляем <b>d = V/S</b>.")},
goals:[L("Molekula o‘lchamini tajribada baholash","Оценить размер молекулы на опыте"),L("Tomchi hajmini menzurka yordamida aniqlash","Определить объём капли с помощью мензурки"),L("Natijani jadval qiymati bilan solishtirish","Сравнить результат с табличным значением")],
theory:[
 {k:"list",tag:L("Jihozlar","Оборудование"),h:L("Kerakli jihozlar","Необходимое оборудование"),items:[L("Keng idish (tarelka) va suv","Широкий сосуд (тарелка) и вода"),L("Zaytun (o‘simlik) moyi, pipetka","Оливковое (растительное) масло, пипетка"),L("Menzurka (o‘lchov silindri)","Мензурка (измерительный цилиндр)"),L("Likopodiy kukuni yoki talk, chizg‘ich","Порошок ликоподия или тальк, линейка")]},
 {k:"list",tag:L("Tartib","Порядок"),h:L("Ishni bajarish tartibi","Порядок выполнения"),items:[L("Menzurkaga pipetka bilan N ta tomchi (masalan, 50 ta) moy tomizing va hajmini o‘lchang: V₁ = V/N.","Накапайте пипеткой N капель масла (например, 50) в мензурку и измерьте объём: V₁ = V/N."),L("Idishdagi suv sirtiga yupqa qatlam talk seping.","Посыпьте поверхность воды тонким слоем талька."),L("Suv o‘rtasiga bitta tomchi moy tomizing — dog‘ hosil bo‘ladi.","Капните в центр одну каплю масла — образуется пятно."),L("Dog‘ diametrini D o‘lchang va yuzasini toping: S = πD²/4.","Измерьте диаметр пятна D и найдите площадь: S = πD²/4."),L("Molekula diametrini hisoblang: d = V₁/S.","Вычислите диаметр молекулы: d = V₁/S.")]},
 {k:"formula",tag:L("Hisoblash","Расчёт"),h:L("Formulalar","Формулы"),f:"V₁ = V/N;  S = πD²/4;  d = V₁/S",vars:[["V₁",L("bitta tomchi hajmi","объём одной капли"),"m³"],["D",L("dog‘ diametri","диаметр пятна"),"m"],["d",L("molekula diametri","диаметр молекулы"),"m"]]},
 {k:"law",tag:L("Xulosa","Вывод"),h:L("Kutilayotgan natija","Ожидаемый результат"),q:L("Moy molekulasining diametri 10⁻⁹ m tartibida — molekulalar juda kichik, lekin o‘lchami aniq.","Диаметр молекулы масла порядка 10⁻⁹ м — молекулы очень малы, но имеют определённый размер."),src:L("amaliy mashg‘ulot xulosasi","вывод практического занятия"),
  p:L("Natija taxminiy: dog‘ har doim ham bir molekula qalinligiga qadar yoyilmaydi, shuning uchun hisoblangan d haqiqiydan biroz katta chiqishi mumkin.","Результат приближённый: пятно не всегда растекается до толщины в одну молекулу, поэтому вычисленное d может оказаться немного больше истинного.")}
],
sims:[{type:"oil",title:L("Virtual tajriba","Виртуальный опыт"),task:L("Tomchi hajmini 0,5; 1; 2 mm³ qilib uch marta tajriba qiling. Har safar d bir xil chiqdimi?","Проведите опыт три раза с каплями 0,5; 1; 2 мм³. Получается ли каждый раз одинаковое d?"),V:.5}],
problems:[
 {tag:L("Tajriba","Опыт"),text:L("Bitta tomchi moyning hajmi {V} mm³. U keng tog‘oradagi suv sirtida diametri {D} cm bo‘lgan dog‘ hosil qildi. Moy molekulasi diametrini baholang.","Объём одной капли масла {V} мм³. В широком тазу она образовала на воде пятно диаметром {D} см. Оцените диаметр молекулы масла."),
  v:{V:1,D:90},rnd:{V:[.5,2,.5],D:[60,120,10]},calc:function(v){v.S=+(Math.PI*Math.pow(v.D/100,2)/4).toFixed(3);v.d=+(v.V/v.S).toFixed(2)},given:[["V₁","{V} mm³ = {V}·10⁻⁹ m³",""],["D","{D} cm",""]],find:"d",steps:["S = πD²/4 = 3,14·({D}·10⁻²)²/4 ≈ {S} m²","d = V₁/S = {V}·10⁻⁹ / {S}","d ≈ {d}·10⁻⁹ m"],answer:"d ≈ {d}·10⁻⁹ m"},
 {tag:L("Savol","Вопрос"),text:L("Nima uchun suv sirtiga talk sepiladi?","Зачем посыпать поверхность воды тальком?"),v:{},given:[],find:"?",steps:[L("Moy qatlami shaffof — chegarasi ko‘rinmaydi","Масляная плёнка прозрачна — её границу не видно"),L("Talk moy dog‘idan chetga suriladi va chegarani yaqqol ko‘rsatadi","Тальк отодвигается от пятна и чётко показывает границу")],answer:L("dog‘ chegarasini ko‘rish uchun","чтобы увидеть границу пятна")}
],
games:[
 {type:"order",title:L("Tajriba tartibi","Порядок опыта"),rounds:[{q:L("Tartiblang","Расположите"),items:[L("Bitta tomchi hajmini topish","Найти объём одной капли"),L("Suvga talk sepish","Посыпать воду тальком"),L("Tomchini tomizish","Капнуть каплю"),L("Dog‘ diametrini o‘lchash","Измерить диаметр пятна"),L("d = V/S ni hisoblash","Вычислить d = V/S")],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Dog‘ yuzasi kattaroq bo‘lsa, hisoblangan d kichikroq.","Чем больше площадь пятна, тем меньше вычисленное d."),true,""],[L("Bitta tomchi hajmini to‘g‘ridan-to‘g‘ri chizg‘ich bilan o‘lchaymiz.","Объём одной капли меряем линейкой."),false,L("Ko‘p tomchi menzurkada","Много капель в мензурке")]]}
],
test:[
 [L("Dog‘ yuzasi qaysi formula bilan topiladi?","Площадь пятна находят по формуле:"),["S = πD²/4","S = πD","S = D²","S = 2πD"],""],
 [L("V₁ = 2·10⁻¹¹ m³, S = 0,01 m². d = ?","V₁ = 2·10⁻¹¹ м³, S = 0,01 м². d = ?"),["2·10⁻⁹ m","2·10⁻⁷ m","5·10⁻⁹ m","2·10⁻¹³ m"],""],
 [L("Moy molekulasi diametri tartibi:","Порядок диаметра молекулы масла:"),["10⁻⁹ m","10⁻³ m","10⁻⁶ m","10⁻¹⁵ m"],""]
]});
})();
