/* Fizika 9 · 34-mavzu: Laboratoriya ishi. Suyuqlikning sirt taranglik koeffitsiyentini aniqlash (darslik, 103-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:34,page:103,title:L("Laboratoriya ishi. Suyuqlikning sirt taranglik koeffitsiyentini aniqlash","Лабораторная работа. Определение коэффициента поверхностного натяжения жидкости"),video:L("https://youtu.be/OeJuEiiQK10","https://youtu.be/2u3oi8XKaRs"),
hook:{q:L("Simli halqani suvdan ajratib olish uchun nega qo‘shimcha kuch kerak?","Почему, чтобы оторвать проволочное кольцо от воды, нужна дополнительная сила?"),
 a:L("Halqani suv sirt pardasi ushlab turadi. Dinamometr ko‘rsatishlari farqi sirt taranglik kuchini beradi: F = F₂ − F₁ = σ·2l.","Кольцо удерживает поверхностная плёнка воды. Разность показаний динамометра даёт силу поверхностного натяжения: F = F₂ − F₁ = σ·2l.")},
goals:[L("Sirt taranglik koeffitsiyentini tajribada aniqlash","Определить коэффициент поверхностного натяжения на опыте"),L("Sezgir dinamometr bilan ishlash","Работать с чувствительным динамометром"),L("Natijalarni o‘rtachalash","Усреднять результаты")],
theory:[
 {k:"list",tag:L("Jihozlar","Оборудование"),h:L("Kerakli jihozlar","Необходимое оборудование"),items:[L("Sezgir dinamometr, shtativ","Чувствительный динамометр, штатив"),L("Uchburchak, kvadrat va aylana shaklidagi simlar","Проволоки в форме треугольника, квадрата и окружности"),L("Suv solingan idish, chizg‘ich, shtangensirkul","Сосуд с водой, линейка, штангенциркуль")]},
 {k:"list",tag:L("Tartib","Порядок"),h:L("Ishni bajarish tartibi","Порядок выполнения"),items:[L("Dinamometrni shtativga o‘rnating.","Закрепите динамометр на штативе."),L("Uchburchak sim perimetri l ni o‘lchang.","Измерьте периметр треугольной проволоки l."),L("Simni dinamometrga ilib, og‘irlik kuchi F₁ ni yozing.","Подвесьте проволоку к динамометру, запишите силу тяжести F₁."),L("Simni suvga tekkizing, idishni sekin pastga tortib, uzilish paytidagi F₂ ni yozing.","Коснитесь проволокой воды, медленно опуская сосуд, запишите F₂ в момент отрыва."),L("F = F₂ − F₁ va σ₁ = F/(2l) ni hisoblang.","Вычислите F = F₂ − F₁ и σ₁ = F/(2l)."),L("Kvadrat va aylana simlar bilan takrorlang, o‘rtacha σ ni toping.","Повторите с квадратом и окружностью, найдите среднее σ.")]},
 {k:"formula",tag:L("Hisoblash","Расчёт"),h:L("Formulalar","Формулы"),f:"σ = (F₂ − F₁)/(2l);  σ_o‘r = (σ₁ + σ₂ + σ₃)/3",vars:[["F₁",L("simning og‘irligi","вес проволоки"),"N"],["F₂",L("uzilish paytidagi ko‘rsatish","показание в момент отрыва"),"N"],["l",L("sim perimetri","периметр проволоки"),"m"]],
  p:L("2 ko‘paytuvchi — parda simni ichki va tashqi tomondan ushlaydi.","Множитель 2 — плёнка держит проволоку с внутренней и внешней стороны.")},
 {k:"law",tag:L("Xulosa","Вывод"),h:L("Kutilayotgan natija","Ожидаемый результат"),q:L("Suvning sirt taranglik koeffitsiyenti ≈ 0,07 N/m; sim shakli natijaga ta’sir qilmaydi, faqat chegara chizig‘i uzunligi muhim.","Коэффициент поверхностного натяжения воды ≈ 0,07 Н/м; форма проволоки не влияет на результат, важна только длина границы."),src:L("laboratoriya xulosasi","вывод лабораторной")}
],
sims:[{type:"liquid",title:L("Tomchi usuli bilan solishtiring","Сравните методом капель"),task:L("Tomchi uzilishi usuli bilan σ ni aniqlang va dinamometr usuli natijasi bilan solishtiring.","Определите σ методом отрыва капель и сравните с результатом метода динамометра."),mode:1}],
problems:[
 {tag:L("Tajriba","Опыт"),text:L("Perimetri {l} cm sim ramka og‘irligi {F1} mN. Suvdan uzilish paytida dinamometr {F2} mN ko‘rsatdi. σ ni toping.","Вес проволочной рамки периметром {l} см {F1} мН. В момент отрыва от воды динамометр показал {F2} мН. Найдите σ."),
  v:{l:15,F1:20},rnd:{l:[10,30,1],F1:[10,40,1]},calc:function(v){v.F2=+(v.F1+2*.073*v.l/100*1000).toFixed(1);v.s=+((v.F2-v.F1)/(2*v.l/100)).toFixed(1)},given:[["l","{l} cm",""],["F₁","{F1} mN",""],["F₂","{F2} mN",""]],find:"σ",steps:["F = F₂ − F₁","σ = F/(2l) = ({F2} − {F1})·10⁻³ / (2 · {l}·10⁻²)","σ ≈ {s} mN/m"],answer:"σ ≈ {s} mN/m"}
],
games:[
 {type:"order",title:L("Laboratoriya tartibi","Порядок работы"),rounds:[{q:L("Tartiblang","Расположите"),items:[L("Perimetrni o‘lchash","Измерить периметр"),L("F₁ ni yozish","Записать F₁"),L("Simni suvga tekkizish","Коснуться воды"),L("Uzilishdagi F₂","F₂ в момент отрыва"),L("σ ni hisoblash","Вычислить σ")],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Formulada 2l olinadi, chunki parda ikki tomondan ushlaydi.","В формуле 2l, так как плёнка держит с двух сторон."),true,""],[L("Aylana simda σ boshqacha chiqadi.","С окружностью σ получится другим."),false,""]]}
],
test:[
 [L("F₂ − F₁ = 21,9 mN, l = 0,15 m. σ = ?","F₂ − F₁ = 21,9 мН, l = 0,15 м. σ = ?"),["0,073 N/m","0,146 N/m","0,037 N/m","3,3 N/m"],""],
 [L("Tajribaning asosiy asbobi:","Основной прибор опыта:"),[L("sezgir dinamometr","чувствительный динамометр"),L("termometr","термометр"),L("ampermetr","амперметр"),L("barometr","барометр")],""]
]});
})();
