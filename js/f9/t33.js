/* Fizika 9 · 33-mavzu: Masalalar yechish (darslik, 100–102-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:33,page:100,title:L("Masalalar yechish","Решение задач"),video:L("https://youtu.be/TkYE1-IHUQk","https://youtu.be/_srEfedDWJI"),
hook:{q:L("Tomizg‘ichda 73 cm³ suv bor, teshigi 3 mm. Undan nechta tomchi tomadi?","В пипетке 73 см³ воды, диаметр отверстия 3 мм. Сколько капель из неё вытечет?"),
 a:L("Bitta tomchi massasi m₀ = σπd/g ≈ 70 mg, jami massa 73 g, demak taxminan <b>1040 ta</b> tomchi.","Масса одной капли m₀ = σπd/g ≈ 70 мг, общая масса 73 г — примерно <b>1040 капель</b>.")},
goals:[L("Sirt taranglik va kapillyarlikka oid masalalar yechish","Решать задачи на поверхностное натяжение и капиллярность"),L("Tomchilar soni va sirt energiyasini hisoblash","Рассчитывать число капель и поверхностную энергию"),L("Birliklarni to‘g‘ri o‘tkazish","Правильно переводить единицы")],
theory:[
 {k:"cases",tag:L("Eslatma","Памятка"),h:L("Asosiy formulalar","Основные формулы"),items:[[L("Sirt taranglik kuchi","Сила поверхностного натяжения"),"F = σl",""],[L("Tomchi uzilishi","Отрыв капли"),"m₀g = σπd",""],[L("Kapillyarlik","Капиллярность"),"h = 2σ/(ρgr)",""],[L("Sirt energiyasi","Поверхностная энергия"),"W = σS;  ΔW = σΔS",""],[L("Sovun pufagi (2 sirt)","Мыльный пузырь (2 поверхности)"),"S = 2·4πR²",""]]},
 {k:"reveal",tag:L("Namunalar","Образцы"),items:[[L("r = 0,5 mm kapillyarda kerosin (σ = 24 mN/m, ρ = 800 kg/m³). h = ?","Керосин в капилляре r = 0,5 мм (σ = 24 мН/м, ρ = 800 кг/м³). h = ?"),L("h = 2σ/(ρgr) = 2·0,024/(800·9,81·5·10⁻⁴) ≈ <b>12,2 mm</b>.","h = 2σ/(ρgr) = 2·0,024/(800·9,81·5·10⁻⁴) ≈ <b>12,2 мм</b>.")],[L("Sovun pufagi radiusi 2 cm dan 3 cm gacha kattalashdi (σ = 0,04 N/m). ΔW = ?","Радиус мыльного пузыря вырос с 2 до 3 см (σ = 0,04 Н/м). ΔW = ?"),L("ΔW = σ·2·4π(R₂² − R₁²) = 0,04·8·3,14·5·10⁻⁴ ≈ <b>5·10⁻⁴ J</b>.","ΔW = σ·2·4π(R₂² − R₁²) = 0,04·8·3,14·5·10⁻⁴ ≈ <b>5·10⁻⁴ Дж</b>.")]]}
],
sims:[{type:"liquid",title:L("Kapillyarda tekshiring","Проверьте на капилляре"),task:L("Spirt uchun r = 0,5 mm da h ni hisoblang va simulyatorda tekshiring.","Вычислите h для спирта при r = 0,5 мм и проверьте на симуляторе."),mode:2,liq:1,r:.5}],
problems:[
 {tag:L("1-masala","Задача 1"),text:L("Teshigi {d} mm tomizg‘ichda {V} cm³ suv bor (σ = 73 mN/m). Nechta tomchi tomadi?","В пипетке с отверстием {d} мм — {V} см³ воды (σ = 73 мН/м). Сколько капель вытечет?"),
  v:{d:3,V:73},rnd:{d:[1,4,.5],V:[10,100,5]},calc:function(v){v.m0=+(.073*Math.PI*v.d/1000/9.81*1e6).toFixed(1);v.N=Math.round(v.V*1e-3/(v.m0*1e-6))},given:[["d","{d} mm",""],["V","{V} cm³",""],["σ","0,073 N/m",""]],find:"N",steps:["m₀ = σπd/g ≈ {m0} mg","m = ρV = {V} g","N = m/m₀ ≈ {N}"],answer:"N ≈ {N}"},
 {tag:L("2-masala","Задача 2"),text:L("Kapillyarda spirt {h} mm ga ko‘tarildi (σ = 22 mN/m, ρ = 800 kg/m³). Kapillyar radiusi qancha?","Спирт поднялся в капилляре на {h} мм (σ = 22 мН/м, ρ = 800 кг/м³). Каков радиус капилляра?"),
  v:{h:22},rnd:{h:[5,40,1]},calc:function(v){v.r=+(2*.022/(800*9.81*v.h/1000)*1000).toFixed(3)},given:[["h","{h} mm",""],["σ","0,022 N/m",""],["ρ","800 kg/m³",""]],find:"r",steps:["r = 2σ/(ρgh) = 2·0,022/(800·9,81·{h}·10⁻³)","r ≈ {r} mm"],answer:"r ≈ {r} mm"},
 {tag:L("3-masala","Задача 3"),text:L("Diametri 2 mm tomizg‘ichdan uzilayotgan tomchi massasi {m} mg. Suyuqlikning σ sini toping.","Масса капли, отрывающейся от пипетки диаметром 2 мм, {m} мг. Найдите σ жидкости."),
  v:{m:15},rnd:{m:[5,40,1]},calc:function(v){v.s=+(v.m*1e-6*9.81/(Math.PI*.002)*1000).toFixed(1)},given:[["d","2 mm",""],["m₀","{m} mg",""]],find:"σ",steps:["σ = m₀g/(πd) = {m}·10⁻⁶ · 9,81 / (3,14 · 2·10⁻³)","σ ≈ {s} mN/m"],answer:"σ ≈ {s} mN/m"}
],
games:[
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Kapillyar","Капилляр"),f:"h = 2σ / (ρ·g·{?})",opts:["r","h","l","d²"]},{q:L("Tomchi","Капля"),f:"m₀g = σ·π·{?}",opts:["d","r²","h","l"]},{q:L("Sirt energiyasi","Поверхностная энергия"),f:"W = σ·{?}",opts:["S","l","V","h"]}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Issiq suv tomchisi sovuq suvnikidan yengilroq.","Капля горячей воды легче капли холодной."),true,L("σ temperatura bilan kamayadi","σ убывает с температурой")],[L("Sovun pufagining ikki sirti bor.","У мыльного пузыря две поверхности."),true,""]]}
],
test:[
 [L("σ = 0,073 N/m, d = 3 mm. m₀ ≈ ?","σ = 0,073 Н/м, d = 3 мм. m₀ ≈ ?"),["70 mg","7 mg","700 mg","0,7 mg"],""],
 [L("Kapillyar radiusi 3 marta katta bo‘lsa, h:","Радиус капилляра втрое больше, h:"),[L("3 marta kichik","втрое меньше"),L("9 marta kichik","в 9 раз меньше"),L("3 marta katta","втрое больше"),L("o‘zgarmaydi","не меняется")],""],
 [L("Moyni kerosin bilan yuvish oson, chunki…","Масло легко отмыть керосином, потому что…"),[L("kerosin moyni ho‘llaydi va eritadi","керосин смачивает и растворяет масло"),L("kerosin og‘ir","керосин тяжёлый"),L("kerosin issiq","керосин горячий"),L("moy suvda eriydi","масло растворяется в воде")],""]
]});
})();
