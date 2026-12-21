/* Fizika 9 · 37-mavzu: Masalalar yechish (darslik, 109–110-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:37,page:109,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/qTsRuibEdPw","https://youtu.be/cT8A9VtaQRQ"),
hook:{q:L("G‘ishtdan devorni qanchalik baland qurish mumkin, toki pastki g‘ishtlar ezilib ketmasin?","Насколько высокую стену можно сложить из кирпича, чтобы нижние кирпичи не раздавило?"),
 a:L("Pastki qatlamdagi kuchlanish σ = ρgh mustahkamlik chegarasidan oshmasligi kerak: h = σ_m/(ρg). σ_m = 0,5 MPa, ρ = 4000 kg/m³ bo‘lsa, h ≈ <b>12,5 m</b>.","Напряжение в нижнем ряду σ = ρgh не должно превышать предел прочности: h = σ_п/(ρg). При σ_п = 0,5 МПа, ρ = 4000 кг/м³ h ≈ <b>12,5 м</b>.")},
goals:[L("Mexanik kuchlanish va Guk qonuniga oid masalalar yechish","Решать задачи на механическое напряжение и закон Гука"),L("Mustahkamlik chegarasini hisobga olish","Учитывать предел прочности"),L("Kesim yuzasini to‘g‘ri hisoblash","Правильно вычислять площадь сечения")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Kuchlanish","Напряжение"),"σ = F/S",""],[L("Nisbiy uzayish","Относительное удлинение"),"ε = Δl/l₀",""],[L("Guk qonuni","Закон Гука"),"σ = Eε;  F = (ES/l₀)Δl",""],[L("Doiraviy kesim","Круглое сечение"),"S = πd²/4",""],[L("Devor/sim o‘z og‘irligidan","Стена/проволока от собственного веса"),"σ = ρgh",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("18 kN kuch 6·10⁷ Pa kuchlanish hosil qilishi uchun sterjen kesimi qancha bo‘lishi kerak?","Каким должно быть сечение стержня, чтобы сила 18 кН создала напряжение 6·10⁷ Па?"),L("S = F/σ = 18·10³ / 6·10⁷ = <b>3·10⁻⁴ m² = 3 cm²</b>.","S = F/σ = 18·10³ / 6·10⁷ = <b>3·10⁻⁴ м² = 3 см²</b>.")],[L("Po‘lat sim (σ_m = 170 MPa, ρ = 7800 kg/m³) o‘z og‘irligidan uzilmasligi uchun maksimal uzunligi?","Максимальная длина стальной проволоки (σ_п = 170 МПа, ρ = 7800 кг/м³), чтобы не порвалась под своим весом?"),L("l = σ_m/(ρg) = 170·10⁶/(7800·10) ≈ <b>2,2 km</b>.","l = σ_п/(ρg) = 170·10⁶/(7800·10) ≈ <b>2,2 км</b>.")]]}
],
sims:[{type:"solid",title:L("Diagrammani tahlil qiling","Анализ диаграммы"),task:L("Mis va alyuminiyning proporsionallik va mustahkamlik chegaralarini solishtiring.","Сравните пределы пропорциональности и прочности меди и алюминия."),mode:1,mat:1}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("{F} kN cho‘zuvchi kuch {s}·10⁷ Pa kuchlanish hosil qilishi uchun po‘lat sterjen kesimi qancha bo‘lishi kerak?","Каким должно быть сечение стального стержня, чтобы растягивающая сила {F} кН создала напряжение {s}·10⁷ Па?"),
  v:{F:18,s:6},rnd:{F:[5,60,1],s:[2,15,1]},calc:function(v){v.S=+(v.F*1e3/(v.s*1e7)*1e4).toFixed(2)},given:[["F","{F} kN",""],["σ","{s}·10⁷ Pa",""]],find:"S",steps:["S = F/σ = {F}·10³ / {s}·10⁷","S = {S} cm²"],answer:"S = {S} cm²"},
 {tag:L("2-masala","Задача 2"),text:L("Mustahkamlik chegarasi {sm} MPa, zichligi {r} kg/m³ bo‘lgan g‘isht devorning balandligi ko‘pi bilan qancha bo‘lishi mumkin? (g = 10 m/s²)","Какой наибольшей высоты может быть стена из кирпича с пределом прочности {sm} МПа и плотностью {r} кг/м³? (g = 10 м/с²)"),
  v:{sm:.5,r:4000},rnd:{sm:[.3,3,.1],r:[1600,4000,200]},calc:function(v){v.h=+(v.sm*1e6/(v.r*10)).toFixed(1)},given:[["σ_m","{sm} MPa",""],["ρ","{r} kg/m³",""]],find:"h",steps:["σ = ρgh ≤ σ_m","h = σ_m/(ρg) = {sm}·10⁶ / ({r} · 10)","h ≈ {h} m"],answer:"h ≈ {h} m"},
 {tag:L("3-masala","Задача 3"),text:L("Po‘lat sterjen uchiga {F} kN kuch qo‘yilganda u uzildi. Mustahkamlik chegarasi {sm} MPa. Sterjen diametri qancha bo‘lgan?","Стальной стержень разорвался под силой {F} кН. Предел прочности {sm} МПа. Каков был диаметр стержня?"),
  v:{F:7.85,sm:500},rnd:{F:[2,30,.5],sm:[300,800,50]},calc:function(v){v.S=v.F*1e3/(v.sm*1e6);v.d=+(Math.sqrt(4*v.S/Math.PI)*1000).toFixed(2);v.Smm=+(v.S*1e6).toFixed(2)},given:[["F","{F} kN",""],["σ_m","{sm} MPa",""]],find:"d",steps:["S = F/σ_m = {Smm} mm²","d = √(4S/π)","d ≈ {d} mm"],answer:"d ≈ {d} mm"}
],
games:[
 {type:"match",title:L("Kattalik va birlik","Величина и единица"),pairs:[["σ","Pa"],["ε",L("birliksiz (yoki %)","безразмерна (или %)")],["E","Pa"],["k","N/m"],["Δl","m"]]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Sim diametri 2 marta katta bo‘lsa, kuchlanish 4 marta kichik (F bir xil).","Если диаметр вдвое больше, напряжение в 4 раза меньше (F та же)."),true,""],[L("Ruxsat etilgan kuchlanish mustahkamlik chegarasidan katta olinadi.","Допустимое напряжение берут больше предела прочности."),false,""]]}
],
test:[
 [L("F = 20 kN, S = 2 cm². σ = ?","F = 20 кН, S = 2 см². σ = ?"),["100 MPa","10 MPa","1 GPa","40 MPa"],""],
 [L("σ = 200 MPa, E = 2·10¹¹ Pa. ε = ?","σ = 200 МПа, E = 2·10¹¹ Па. ε = ?"),["10⁻³","10⁻²","10³","0,1"],""],
 [L("Devorning maksimal balandligi formulasi:","Формула максимальной высоты стены:"),["h = σ_m/(ρg)","h = ρg/σ_m","h = σ_mρg","h = E/σ"],""]
]});
})();
