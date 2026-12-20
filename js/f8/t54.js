/* Fizika 8 · 54-mavzu: Masalalar yechish (Amper kuchi) (darslik, 151–152-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:54,page:151,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/IasPi35TJyw","https://youtu.be/fQIXBxIv39E"),
hook:{q:L("Gorizontal o‘tkazgich magnit maydonda «muallaq» turishi mumkinmi — og‘irlik kuchini Amper kuchi muvozanatlasa?","Может ли горизонтальный проводник «висеть» в магнитном поле, если силу тяжести уравновесит сила Ампера?"),
 a:L("Ha! BIl = mg bo‘lsa va Amper kuchi yuqoriga yo‘nalsa. Masalan, 10 g, 20 cm o‘tkazgich B = 0,5 T da I = mg/(Bl) = 0,1/0,1 = <b>1 A</b> tokda muallaq turadi.","Да! Если BIl = mg и сила Ампера направлена вверх. Например, проводник 10 г длиной 20 см при B = 0,5 Тл висит при токе I = mg/(Bl) = 0,1/0,1 = <b>1 А</b>.")},
goals:[L("F = BIl dan istalgan kattalikni topish","Находить любую величину из F = BIl"),L("Amper kuchi va og‘irlik kuchini birga qo‘llash","Совместно применять силу Ампера и силу тяжести"),L("Chap qo‘l qoidasi bilan yo‘nalish aniqlash","Определять направление правилом левой руки")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Formulalar","Формулы"),items:[[L("Amper kuchi","Сила Ампера"),"F = BIl",""],[L("Tok","Ток"),"I = F/(Bl)",""],[L("Induksiya","Индукция"),"B = F/(Il)",""],[L("Muvozanat","Равновесие"),"BIl = mg",""]]},
 {k:"reveal",tag:L("Namuna","Образец"),items:[[L("B = 0,5 T, l = 20 cm, F = 0,03 N. I = ?","B = 0,5 Тл, l = 20 см, F = 0,03 Н. I = ?"),L("I = F/(Bl) = 0,03/(0,5·0,2) = <b>0,3 A</b>.","I = F/(Bl) = 0,03/(0,5·0,2) = <b>0,3 А</b>.")],[L("Muallaq o‘tkazgich: m = 10 g, l = 20 cm, B = 0,5 T. I = ?","Висящий проводник: m = 10 г, l = 20 см, B = 0,5 Тл. I = ?"),L("BIl = mg → I = mg/(Bl) = 0,01·10/(0,5·0,2) = <b>1 A</b>.","BIl = mg → I = mg/(Bl) = 0,01·10/(0,5·0,2) = <b>1 А</b>.")]]},
 {k:"list",tag:L("Maslahat","Совет"),h:L("Esda tuting","Помните"),items:[L("l — o‘tkazgichning faqat maydon ichidagi qismi, metrda.","l — только часть проводника в поле, в метрах."),L("Formula o‘tkazgich kuch chiziqlariga tik bo‘lganda.","Формула — для проводника, перпендикулярного линиям."),L("Kuch yo‘nalishi — chap qo‘l qoidasi.","Направление силы — правило левой руки.")]}
],
sims:[{type:"ampere",title:L("Tekshirib ko‘ring","Проверьте себя"),task:L("I = 3 A, B = 0,5 T, l = 20 cm qo‘ying. F ni avval hisoblang (0,3 N), so‘ng simulyatordagi bilan solishtiring.","Поставьте I = 3 А, B = 0,5 Тл, l = 20 см. Сначала вычислите F (0,3 Н), затем сравните с симулятором."),mode:0,I:3,B:.5,l:20,a:90}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("B = {B} T, l = {cm} cm, F = {F} N. Tok kuchi?","B = {B} Тл, l = {cm} см, F = {F} Н. Сила тока?"),
  v:{B:.5,cm:20,I:.3},rnd:{B:[.1,1,.1],cm:[10,50,5]},calc:function(v){v.l=v.cm/100;if(v.I==null)v.I=[.2,.5,1,1.5,2][Math.floor(Math.random()*5)];v.F=+(v.B*v.I*v.l).toFixed(4)},given:[["B","{B} T",""],["l","{cm} cm",""],["F","{F} N",""]],find:"I",steps:["I = F/(Bl) = {F} / ({B} · {l}) = {I} A"],answer:"I = {I} A"},
 {tag:L("Muvozanat","Равновесие"),text:L("Massasi {g} g, uzunligi {cm} cm o‘tkazgich B = {B} T gorizontal maydonda muallaq turishi uchun qanday tok kerak? (g = 10 m/s²)","Какой ток нужен, чтобы проводник массой {g} г и длиной {cm} см висел в горизонтальном поле B = {B} Тл? (g = 10 м/с²)"),
  v:{g:10,cm:20,B:.5},rnd:{g:[2,50,2],cm:[10,50,5],B:[.1,1,.1]},calc:function(v){v.l=v.cm/100;v.I=+(v.g/1000*10/(v.B*v.l)).toFixed(2)},given:[["m","{g} g",""],["l","{cm} cm",""],["B","{B} T",""]],find:"I",steps:["BIl = mg","I = mg/(Bl) = {g}·10⁻³ · 10 / ({B} · {l}) = {I} A"],answer:"I = {I} A"},
 {tag:L("Hisob","Расчёт"),text:L("{I} A tok o‘tayotgan {cm} cm o‘tkazgichga {F} mN kuch ta’sir qiladi. B = ?","На проводник {cm} см с током {I} А действует сила {F} мН. B = ?"),
  v:{I:2,cm:10,F:20},rnd:{I:[1,10,1],cm:[5,50,5],F:[5,100,5]},calc:function(v){v.l=v.cm/100;v.B=+(v.F/1000/(v.I*v.l)).toFixed(3)},given:[["I","{I} A",""],["l","{cm} cm",""],["F","{F} mN",""]],find:"B",steps:["B = F/(Il) = {F}·10⁻³ / ({I} · {l}) = {B} T"],answer:"B = {B} T"}
],
games:[
 {type:"order",title:L("Muvozanat masalasi","Задача на равновесие"),rounds:[{q:L("Tartib","Порядок"),items:[L("Kuchlarni chizish (mg pastga, F yuqoriga)","Нарисовать силы (mg вниз, F вверх)"),"BIl = mg",L("Birliklarni XBSga o‘tkazish","Перевести в СИ"),"I = mg/(Bl)"],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("F = BIl da l — butun simning uzunligi.","В F = BIl l — длина всего провода."),false,L("Faqat maydondagi qismi","Только части в поле")],[L("Tok 3 marta ortsa, Amper kuchi 3 marta ortadi.","При увеличении тока в 3 раза сила Ампера растёт в 3 раза."),true,""]]}
],
test:[
 [L("F = 0,4 N, B = 0,2 T, l = 0,5 m. I = ?","F = 0,4 Н, B = 0,2 Тл, l = 0,5 м. I = ?"),[L("4 A","4 А"),L("0,04 A","0,04 А"),L("1 A","1 А"),L("2 A","2 А")],""],
 [L("m = 20 g, l = 0,1 m, B = 1 T. Muallaq turish toki:","m = 20 г, l = 0,1 м, B = 1 Тл. Ток для равновесия:"),[L("2 A","2 А"),L("0,2 A","0,2 А"),L("20 A","20 А"),L("1 A","1 А")],""],
 [L("I = 2 A, l = 0,5 m, F = 0,1 N. B = ?","I = 2 А, l = 0,5 м, F = 0,1 Н. B = ?"),[L("0,1 T","0,1 Тл"),L("1 T","1 Тл"),L("0,4 T","0,4 Тл"),L("10 T","10 Тл")],""]
]});
})();
