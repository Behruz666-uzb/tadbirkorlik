/* Fizika 9 · 8-mavzu: Masalalar yechish (darslik, 28–29-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:8,page:28,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/JdiEmx272j0","https://youtu.be/tYFXMbFyano"),
hook:{q:L("Kosmosdagi siyrak gazda temperatura millionlab gradus bo‘lishi mumkin, lekin u yerda kosmonavt «kuyib» qolmaydi. Nega?","В разреженном газе космоса температура может достигать миллионов градусов, но космонавт там не «сгорит». Почему?"),
 a:L("Temperatura — bitta molekulaning o‘rtacha energiyasi o‘lchovi. Lekin molekulalar juda kam (n juda kichik), shuning uchun bosim p = nkT va jismga uzatiladigan issiqlik juda kichik.","Температура — мера средней энергии одной молекулы. Но молекул очень мало (n очень мала), поэтому давление p = nkT и передаваемое телу тепло ничтожны.")},
goals:[L("Ē = (3/2)kT, p = nkT, ῡ = √(3RT/M) formulalarini qo‘llash","Применять формулы Ē = (3/2)kT, p = nkT, ῡ = √(3RT/M)"),L("Temperaturani Kelvin shkalasiga o‘tkazishni unutmaslik","Не забывать переводить температуру в кельвины"),L("Nisbatlar orqali masala yechish","Решать задачи через отношения")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Absolyut temperatura","Абсолютная температура"),"T = t + 273",""],[L("O‘rtacha kinetik energiya","Средняя кинетическая энергия"),"Ē = (3/2)kT",""],[L("Bosim","Давление"),"p = nkT = ⅔nĒ = ⅓ρῡ²",""],[L("O‘rtacha kvadratik tezlik","Средняя квадратичная скорость"),"ῡ = √(3kT/m₀) = √(3RT/M)",""],[L("Doimiylar","Постоянные"),"k = 1,38·10⁻²³ J/K;  R = 8,31 J/(mol·K)",""]]},
 {k:"list",tag:L("Maslahat","Совет"),h:L("Tipik xatolar","Типичные ошибки"),items:[L("Formulalarga <b>°C</b> emas, <b>K</b> qo‘yiladi.","В формулы подставляется температура в <b>K</b>, а не в °C."),L("M ni kg/mol ga o‘tkazing: 32 g/mol = 0,032 kg/mol.","Переводите M в кг/моль: 32 г/моль = 0,032 кг/моль."),L("«Necha marta» savollarida formulalarni bo‘ling — doimiylar qisqaradi.","В вопросах «во сколько раз» делите формулы — постоянные сокращаются.")]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("Qanday temperaturada geliy atomlarining o‘rtacha kinetik energiyasi 6,21·10⁻²¹ J bo‘ladi?","При какой температуре средняя кинетическая энергия атомов гелия равна 6,21·10⁻²¹ Дж?"),L("T = 2Ē/(3k) = 2·6,21·10⁻²¹ / (3·1,38·10⁻²³) = <b>300 K</b>.","T = 2Ē/(3k) = 2·6,21·10⁻²¹ / (3·1,38·10⁻²³) = <b>300 K</b>.")],[L("Vodorod va kislorod molekulalari tezliklarining nisbati (bir xil T)?","Отношение скоростей молекул водорода и кислорода (одна T)?"),L("υ(H₂)/υ(O₂) = √(M(O₂)/M(H₂)) = √(32/2) = <b>4</b>.","υ(H₂)/υ(O₂) = √(M(O₂)/M(H₂)) = √(32/2) = <b>4</b>.")]]}
],
sims:[{type:"gasbox",title:L("Tekshirib ko‘ring","Проверьте себя"),task:L("N₂ ni tanlab, T = 300 K da υ ni hisoblang (≈ 517 m/s), so‘ng simulyatorda tekshiring.","Выберите N₂, вычислите υ при T = 300 K (≈ 517 м/с), затем проверьте на симуляторе."),mode:1,g:2}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Qanday temperaturada gaz molekulalarining o‘rtacha kinetik energiyasi {E}·10⁻²¹ J bo‘ladi?","При какой температуре средняя кинетическая энергия молекул газа равна {E}·10⁻²¹ Дж?"),
  v:{T:300},rnd:{T:[150,900,50]},calc:function(v){v.E=+(1.5*1.38*v.T/100).toFixed(2)},given:[["Ē","{E}·10⁻²¹ J",""],["k","1,38·10⁻²³ J/K",""]],find:"T",steps:["T = 2Ē/(3k) = 2 · {E}·10⁻²¹ / (3 · 1,38·10⁻²³)","T = {T} K"],answer:"T = {T} K"},
 {tag:L("2-masala","Задача 2"),text:L("{V} L idishda {T} K temperaturada {N}·10²² ta molekula bor. Gaz bosimini toping.","В сосуде {V} л при {T} K находится {N}·10²² молекул. Найдите давление газа."),
  v:{V:2,T:300,N:5},rnd:{V:[1,10,1],T:[200,500,50],N:[1,9,1]},calc:function(v){v.n=+(v.N*1e22/(v.V*1e-3)/1e25).toFixed(2);v.p=+(v.n*1e25*1.38e-23*v.T/1000).toFixed(1)},given:[["V","{V} L",""],["T","{T} K",""],["N","{N}·10²²",""]],find:"p",steps:["n = N/V = {n}·10²⁵ m⁻³","p = nkT = {n}·10²⁵ · 1,38·10⁻²³ · {T}","p ≈ {p} kPa"],answer:"p ≈ {p} kPa"},
 {tag:L("3-masala","Задача 3"),text:L("Bir xil temperaturada {A} va {B} molekulalarining o‘rtacha kvadratik tezliklari nisbatini toping.","Найдите отношение средних квадратичных скоростей молекул {A} и {B} при одинаковой температуре."),
  v:{i:0},rnd:{i:[0,3,1]},calc:function(v){var P=[["H₂","O₂",2,32],["He","N₂",4,28],["H₂","CO₂",2,44],["N₂","O₂",28,32]][v.i];v.A=P[0];v.B=P[1];v.r=+Math.sqrt(P[3]/P[2]).toFixed(2);v.Ma=P[2];v.Mb=P[3]},given:[["M₁","{Ma} g/mol",""],["M₂","{Mb} g/mol",""]],find:"υ₁/υ₂",steps:["υ₁/υ₂ = √(M₂/M₁) = √({Mb}/{Ma})","υ₁/υ₂ ≈ {r}"],answer:"≈ {r}"}
],
games:[
 {type:"updown",title:L("Qanday o‘zgaradi?","Как изменится?"),qs:[[L("T ortdi — Ē","T выросла — Ē"),"up",""],[L("Gazni H₂ dan O₂ ga almashtirdik (T bir xil) — Ē","Заменили H₂ на O₂ (T та же) — Ē"),"same",L("Ē faqat T ga bog‘liq","Ē зависит только от T")],[L("Gazni H₂ dan O₂ ga almashtirdik — ῡ","Заменили H₂ на O₂ — ῡ"),"down",""],[L("n kamaydi (T bir xil) — p","n уменьшилась (T та же) — p"),"down",""]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Formulaga t = 27 °C ni to‘g‘ridan-to‘g‘ri qo‘yish mumkin.","В формулу можно подставить t = 27 °C напрямую."),false,L("T = 300 K","T = 300 K")],[L("Bir xil T da turli gazlar molekulalarining Ē bir xil.","При одной T средняя Ē молекул разных газов одинакова."),true,""]]}
],
test:[
 [L("Ē = 6,21·10⁻²¹ J. T = ?","Ē = 6,21·10⁻²¹ Дж. T = ?"),["300 K","200 K","27 K","600 K"],""],
 [L("p = nkT da n 2 marta, T 2 marta ortsa, p:","В p = nkT n и T выросли в 2 раза, p:"),[L("4 marta ortadi","вырастет в 4 раза"),L("2 marta ortadi","вырастет в 2 раза"),L("o‘zgarmaydi","не изменится"),L("8 marta ortadi","вырастет в 8 раз")],""],
 [L("υ(H₂)/υ(O₂) bir xil T da:","υ(H₂)/υ(O₂) при одной T:"),["4","16","2","1/4"],""],
 [L("M = 28 g/mol XBSda:","M = 28 г/моль в СИ:"),["0,028 kg/mol","28 kg/mol","2,8 kg/mol","0,28 kg/mol"],""]
]});
})();
