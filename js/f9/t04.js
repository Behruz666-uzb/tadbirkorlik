/* Fizika 9 · 4-mavzu: Masalalar yechish (darslik, 16–17-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:4,page:16,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/WCbZcje5mMY","https://youtu.be/4IMrq9aKZSc"),
hook:{q:L("Grafit qalamda (uzunligi 15 cm, kesimi 4 mm²) nechta uglerod atomi bor?","Сколько атомов углерода в графитовом стержне карандаша (длина 15 см, сечение 4 мм²)?"),
 a:L("V = lS = 6·10⁻⁷ m³, m = ρV = 1600·6·10⁻⁷ = 9,6·10⁻⁴ kg; N = m/m₀ = 9,6·10⁻⁴ / 2·10⁻²⁶ ≈ <b>4,8·10²²</b> ta atom!","V = lS = 6·10⁻⁷ м³, m = ρV = 1600·6·10⁻⁷ = 9,6·10⁻⁴ кг; N = m/m₀ = 9,6·10⁻⁴ / 2·10⁻²⁶ ≈ <b>4,8·10²²</b> атомов!")},
goals:[L("Molekulalar soni, massasi va konsentratsiyasiga oid masalalar yechish","Решать задачи на число, массу и концентрацию молекул"),L("Birliklarni XBSga to‘g‘ri o‘tkazish","Правильно переводить единицы в СИ"),L("Zichlik, hajm va modda miqdorini bog‘lash","Связывать плотность, объём и количество вещества")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Modda miqdori","Количество вещества"),"ν = m/M = N/N_A",""],[L("Molekulalar soni","Число молекул"),"N = (m/M)·N_A = m/m₀",""],[L("Molekula massasi","Масса молекулы"),"m₀ = M/N_A",""],[L("Konsentratsiya","Концентрация"),"n = N/V = ρN_A/M",""],[L("Massa","Масса"),"m = ρV",""]]},
 {k:"cases",tag:L("Birliklar","Единицы"),h:L("XBSga o‘tkazish","Перевод в СИ"),items:[["1 cm³","10⁻⁶ m³",""],["1 mm²","10⁻⁶ m²",""],["1 L","10⁻³ m³",""],["1 g/cm³","1000 kg/m³",""],["1 μm","10⁻⁶ m",""],["g/mol","× 10⁻³ kg/mol",""]]},
 {k:"list",tag:L("Tartib","Порядок"),h:L("Masala yechish algoritmi","Алгоритм решения"),items:[L("Berilganlarni yozib, XBSga o‘tkazing.","Запишите данные и переведите в СИ."),L("Massani m = ρV (yoki V = Sd) orqali toping.","Найдите массу через m = ρV (или V = Sd)."),L("N = (m/M)·N_A yoki N = m/m₀ formulasini qo‘llang.","Примените N = (m/M)·N_A или N = m/m₀."),L("Javobning darajasini (10ⁿ) tekshiring.","Проверьте порядок величины (10ⁿ) ответа.")]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("9 L idishda 140 g azot (M = 28 g/mol). n = ?","В сосуде 9 л — 140 г азота (M = 28 г/моль). n = ?"),L("N = (0,14/0,028)·6·10²³ = 3·10²⁴; n = N/V = 3·10²⁴ / 9·10⁻³ ≈ <b>3,3·10²⁶ m⁻³</b>.","N = (0,14/0,028)·6·10²³ = 3·10²⁴; n = N/V = 3·10²⁴ / 9·10⁻³ ≈ <b>3,3·10²⁶ м⁻³</b>.")],[L("20 cm² yuzaga 1,5 μm qalinlikda kumush qoplangan (ρ = 10,5·10³ kg/m³, M = 108 g/mol). Atomlar soni?","На 20 см² нанесено серебро толщиной 1,5 мкм (ρ = 10,5·10³ кг/м³, M = 108 г/моль). Число атомов?"),L("m = ρSd = 10,5·10³ · 2·10⁻³ · 1,5·10⁻⁶ = 3,15·10⁻⁵ kg; N = (m/M)·N_A ≈ <b>1,75·10²⁰</b>.","m = ρSd = 10,5·10³ · 2·10⁻³ · 1,5·10⁻⁶ = 3,15·10⁻⁵ кг; N = (m/M)·N_A ≈ <b>1,75·10²⁰</b>.")]]}
],
sims:[{type:"oil",title:L("Molekula o‘lchamini baholash","Оценка размера молекулы"),task:L("1 mm³ tomchi bilan tajriba qiling va d = V/S ni hisoblang.","Проведите опыт с каплей 1 мм³ и вычислите d = V/S."),V:1}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Massasi {m} g alyuminiy buyumda nechta atom bor? (M = 27 g/mol)","Сколько атомов в алюминиевом предмете массой {m} г? (M = 27 г/моль)"),
  v:{m:81},rnd:{m:[27,270,27]},calc:function(v){v.nu=v.m/27;v.N=+(v.nu*6.02).toFixed(2)},given:[["m","{m} g",""],["M","27 g/mol",""]],find:"N",steps:["ν = m/M = {m}/27 = {nu} mol","N = ν·N_A = {N}·10²³"],answer:"N = {N}·10²³"},
 {tag:L("2-masala","Задача 2"),text:L("Hajmi {V} cm³ olmosda nechta atom bor? (ρ = 3500 kg/m³, M = 12 g/mol)","Сколько атомов в {V} см³ алмаза? (ρ = 3500 кг/м³, M = 12 г/моль)"),
  v:{V:6},rnd:{V:[1,12,1]},calc:function(v){v.m=+(3.5*v.V).toFixed(1);v.N=+(v.m/12*6.02/10).toFixed(2)},given:[["V","{V} cm³",""],["ρ","3,5 g/cm³",""],["M","12 g/mol",""]],find:"N",steps:["m = ρV = {m} g","N = (m/M)·N_A = ({m}/12)·6,02·10²³ = {N}·10²⁴"],answer:"N = {N}·10²⁴"},
 {tag:L("3-masala","Задача 3"),text:L("{V} L idishda {m} kg kislorod bor (M = 32 g/mol). Molekulalar konsentratsiyasini toping.","В сосуде {V} л находится {m} кг кислорода (M = 32 г/моль). Найдите концентрацию молекул."),
  v:{V:10,m:1.6},rnd:{V:[5,50,5],m:[.4,3.2,.4]},calc:function(v){v.N=+(v.m/.032*6.02/10).toFixed(2);v.n=+(v.N*1e24/(v.V*1e-3)/1e26).toFixed(2)},given:[["V","{V} L",""],["m","{m} kg",""],["M","0,032 kg/mol",""]],find:"n",steps:["N = (m/M)·N_A = {N}·10²⁴","n = N/V = {n}·10²⁶ m⁻³"],answer:"n = {n}·10²⁶ m⁻³"}
],
games:[
 {type:"order",title:L("Masala yechish tartibi","Порядок решения"),rounds:[{q:L("Qalam grafitidagi atomlar soni","Число атомов в грифеле"),items:["V = l·S","m = ρ·V","N = m / m₀",L("Javobni tekshirish","Проверка ответа")],why:""}]},
 {type:"match",title:L("Birliklarni moslang","Соотнесите единицы"),pairs:[["1 cm³","10⁻⁶ m³"],["1 L","10⁻³ m³"],["1 mm²","10⁻⁶ m²"],["1 g/cm³","10³ kg/m³"]]}
],
test:[
 [L("54 g alyuminiyda (M = 27 g/mol) necha mol?","Сколько молей в 54 г алюминия (M = 27 г/моль)?"),[L("2 mol","2 моль"),L("0,5 mol","0,5 моль"),L("27 mol","27 моль"),L("1 mol","1 моль")],""],
 [L("1 L =","1 л ="),["10⁻³ m³","10⁻⁶ m³","10³ m³","1 m³"],""],
 [L("Konsentratsiya qaysi formula bilan topiladi?","Концентрацию находят по формуле:"),["n = ρN_A/M","n = M/ρ","n = mV","n = N_A/ρ"],""],
 [L("N = 1,2·10²⁴ bo‘lsa ν = ?","Если N = 1,2·10²⁴, то ν = ?"),[L("2 mol","2 моль"),L("12 mol","12 моль"),L("0,2 mol","0,2 моль"),L("20 mol","20 моль")],""]
]});
})();
