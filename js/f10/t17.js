/* Fizika 10 · 17-mavzu: Laboratoriya ishi. Matematik mayatnik yordamida g ni aniqlash (darslik, 54-bet) · ikki tilli */
(function(){
var LAB='<svg viewBox="0 0 320 280"><rect x="40" y="250" width="240" height="14" rx="4" fill="#64748b"/><rect x="70" y="30" width="10" height="222" fill="#94a3b8"/><rect x="70" y="30" width="150" height="10" fill="#94a3b8"/><path d="M200 40L232 200" stroke="currentColor" stroke-width="2"/><circle cx="234" cy="208" r="12" fill="#22d3ee"/><path d="M200 40V210" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M200 70a30 30 0 0 0 6 -2" stroke="#fbbf24" stroke-width="2" fill="none"/><text x="210" y="86" font-family="Lora" font-style="italic" font-size="14" fill="#fbbf24">6–8°</text><text x="176" y="130" font-family="Lora" font-style="italic" font-weight="700" font-size="20" fill="currentColor">l</text><circle cx="120" cy="150" r="26" fill="none" stroke="#f472b6" stroke-width="4"/><path d="M120 150V132M120 150l12 6" stroke="#f472b6" stroke-width="3"/></svg>';
PH.add({bi:1,n:17,page:54,title:L("Laboratoriya ishi. Matematik mayatnik yordamida erkin tushish tezlanishini aniqlash","Лабораторная работа. Определение ускорения свободного падения с помощью математического маятника"),video:L("https://youtu.be/1nPAuCcab7c","https://youtu.be/80ljM3-I8KI"),
hook:{q:L("Ip, sharcha va sekundomer yordamida Yerning tortishish tezlanishini o‘lchash mumkinmi?","Можно ли измерить ускорение свободного падения с помощью нитки, шарика и секундомера?"),
 a:L("Ha! Gyuygens formulasidan <span class=\"fx\">T = 2π√(l/g)</span> ⇒ <span class=\"fx\">g = 4π²l/T²</span>. Ip uzunligini lenta bilan, davrni sekundomer bilan o‘lchasak, g ni topamiz. Davrni aniqroq bilish uchun 20–40 ta tebranish vaqti o‘lchanadi.","Да! Из формулы Гюйгенса <span class=\"fx\">T = 2π√(l/g)</span> ⇒ <span class=\"fx\">g = 4π²l/T²</span>. Измерив длину нити лентой и период секундомером, найдём g. Для точности измеряют время 20–40 колебаний.")},
goals:[L("Ishning maqsadi: g ni matematik mayatnik yordamida aniqlash","Цель: определить g с помощью математического маятника"),L("Davrni o‘lchash: T = t/N","Измерение периода: T = t/N"),L("Absolyut va nisbiy xatoliklarni topish","Нахождение абсолютной и относительной погрешности")],
theory:[
 {k:"list",tag:L("Jihozlar","Оборудование"),h:L("Kerakli asboblar","Необходимые приборы"),svg:LAB,items:[L("Laboratoriya universal shtativi","Универсальный лабораторный штатив"),L("Cho‘zilmas ip va sharcha","Нерастяжимая нить и шарик"),L("Sekundomer","Секундомер"),L("O‘lchov lentasi","Измерительная лента")]},
 {k:"list",tag:L("Ishni bajarish tartibi","Порядок выполнения"),h:L("Qadamlar","Шаги"),items:[L("Shtativga ipni imkon boricha uzunroq mahkamlang va uzunligi l ni o‘lchang (shar radiusi hisobga olinmaydi).","Закрепите нить в штативе как можно длиннее и измерьте длину l (радиус шарика не учитываем)."),L("Sharchani 6°–8° ga og‘dirib qo‘yib yuboring va shu onda sekundomerni ishga tushiring.","Отклоните шарик на 6°–8°, отпустите и одновременно включите секундомер."),L("N = 20 ta to‘liq tebranish vaqti t ni yozing; T = t/N.","Запишите время t для N = 20 полных колебаний; T = t/N."),L("g = 4π²l/T² ni hisoblang.","Вычислите g = 4π²l/T²."),L("Uzunlikni o‘zgartirmay N = 30 va N = 40 bilan takrorlang, o‘rtacha g va xatoliklarni toping.","Повторите при N = 30 и N = 40, не меняя длины, найдите среднее g и погрешности.")]},
 {k:"formula",tag:L("Hisoblash","Расчёт"),h:L("Erkin tushish tezlanishi","Ускорение свободного падения"),f:'g = <span class="fr"><i>4π²l</i><i>T²</i></span>, &nbsp; Δg = |g<sub>o‘rt</sub> − g<sub>i</sub>|, &nbsp; ε = <span class="fr"><i>Δg<sub>o‘rt</sub></i><i>g<sub>o‘rt</sub></i></span>·100%',vars:[["l",L("ip uzunligi","длина нити"),"m"],["T = t/N",L("davr","период"),"s"]]},
 {k:"reveal",tag:L("Nazorat savollari","Контрольные вопросы"),h:L("Xulosa chiqaring","Сделайте выводы"),items:[
  [L("Nega davr sharcha massasiga bog‘liq emas?","Почему период не зависит от массы шарика?"),L("Og‘irlik kuchi ham, inertlik ham massaga proporsional — massa formuladan qisqarib ketadi.","И сила тяжести, и инертность пропорциональны массе — масса сокращается.")],
  [L("Boshqa sayyorada tajriba o‘tkazilsa, natija farq qiladimi?","Будет ли результат другим на другой планете?"),L("Ha, chunki g har xil — davr ham boshqacha bo‘ladi.","Да, g другое — и период будет другим.")],
  [L("Ekvator va qutbda mayatnik davri bir xilmi?","Одинаков ли период на экваторе и на полюсе?"),L("Yo‘q: qutbda g kattaroq (9,83), ekvatorda kichikroq (9,78) — qutbda davr biroz kichik.","Нет: на полюсе g больше (9,83), на экваторе меньше (9,78) — на полюсе период чуть меньше.")]]}
],
sims:[{type:"pendulum",title:L("Virtual laboratoriya","Виртуальная лаборатория"),mode:"math",task:L("Ip uzunligini 1 m qiling. Sekundomer bilan 20 ta tebranish vaqtini o‘lchang, T = t/N va g = 4π²l/T² ni hisoblang. Keyin 30 va 40 ta tebranish bilan takrorlang.","Установите длину 1 м. Измерьте секундомером время 20 колебаний, найдите T = t/N и g = 4π²l/T². Повторите для 30 и 40 колебаний.")}],
problems:[
 {tag:L("Tajriba natijasi","Результат опыта"),text:L("Uzunligi {l} m bo‘lgan mayatnik {N} ta tebranishni {t} s da bajardi. Erkin tushish tezlanishini toping.","Маятник длиной {l} м совершил {N} колебаний за {t} с. Найдите ускорение свободного падения."),
  v:{l:1,N:20},rnd:{l:[.4,2,.1],N:[20,40,10]},calc:function(v){v.t=+(2*Math.PI*Math.sqrt(v.l/9.81)*v.N).toFixed(1);v.T=v.t/v.N;v.g=4*Math.PI*Math.PI*v.l/(v.T*v.T)},
  given:[["l","{l}","m"],["N","{N}",""],["t","{t}","s"]],find:"g",
  steps:["T = t/N = {t}/{N} ≈ {T} s","g = 4π²l/T² = 4·9,87·{l}/{T}² ≈ {g} m/s²"],answer:"g ≈ {g} m/s²"},
 {tag:L("Xatolik","Погрешность"),text:L("Uch tajribada g₁ = {g1}, g₂ = {g2}, g₃ = {g3} m/s² olindi. O‘rtacha qiymat va nisbiy xatolikni toping.","В трёх опытах получено g₁ = {g1}, g₂ = {g2}, g₃ = {g3} м/с². Найдите среднее значение и относительную погрешность."),
  v:{g1:9.72,g2:9.85,g3:9.79},rnd:{g1:[9.6,9.9,.01],g2:[9.7,10,.01],g3:[9.65,9.95,.01]},calc:function(v){v.m=(v.g1+v.g2+v.g3)/3;v.d=(Math.abs(v.m-v.g1)+Math.abs(v.m-v.g2)+Math.abs(v.m-v.g3))/3;v.e=v.d/v.m*100},
  given:[["g₁","{g1}","m/s²"],["g₂","{g2}","m/s²"],["g₃","{g3}","m/s²"]],find:"g<sub>o‘rt</sub>, ε",
  steps:["g<sub>o‘rt</sub> = (g₁ + g₂ + g₃)/3 ≈ {m} m/s²","Δg<sub>o‘rt</sub> = (|Δg₁| + |Δg₂| + |Δg₃|)/3 ≈ {d} m/s²","ε = Δg<sub>o‘rt</sub>/g<sub>o‘rt</sub>·100% ≈ {e} %"],answer:"g ≈ {m} m/s²; ε ≈ {e} %"}
],
games:[
 {type:"order",title:L("Tajriba tartibi","Порядок опыта"),rounds:[{q:L("Laboratoriya ishini bajarish ketma-ketligi","Последовательность выполнения работы"),items:[L("Ipni shtativga mahkamlash","Закрепить нить в штативе"),L("Ip uzunligi l ni o‘lchash","Измерить длину нити l"),L("Sharchani 6°–8° ga og‘dirish","Отклонить шарик на 6°–8°"),L("N ta tebranish vaqtini o‘lchash","Измерить время N колебаний"),L("T = t/N va g = 4π²l/T² ni hisoblash","Вычислить T = t/N и g = 4π²l/T²"),L("Xatoliklarni topish","Найти погрешности")]}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[
  [L("Og‘ish burchagi katta (30°) bo‘lsa, natija aniqroq bo‘ladi.","При большом угле отклонения (30°) результат точнее."),false,L("Formula kichik burchaklar uchun to‘g‘ri.","Формула верна для малых углов.")],
  [L("Ko‘proq tebranish sanalsa, davr aniqroq topiladi.","Чем больше колебаний сосчитать, тем точнее период."),true,""],
  [L("Sharcha massasini oshirsak, g ning qiymati o‘zgaradi.","Если увеличить массу шарика, значение g изменится."),false,""],
  [L("Ip uzunligi 4 marta ortsa, davr 2 marta ortadi.","Если длину нити увеличить в 4 раза, период вырастет в 2 раза."),true,""]]}
],
test:[
 [L("g ni hisoblash formulasi:","Формула для вычисления g:"),["g = 4π²l/T²","g = 2πl/T","g = l/T²","g = 4π²T²/l"],""],
 [L("Davr qanday topiladi?","Как находят период?"),["T = t/N","T = N/t","T = t·N","T = 2πt"],""],
 [L("Sharcha qanday burchakka og‘diriladi?","На какой угол отклоняют шарик?"),["6°–8°","30°","45°","90°"],""],
 [L("l = 1 m, 20 tebranish 40 s da. g ≈","l = 1 м, 20 колебаний за 40 с. g ≈"),[L("9,87 m/s²","9,87 м/с²"),L("4,93 m/s²","4,93 м/с²"),L("19,7 m/s²","19,7 м/с²"),L("2,47 m/s²","2,47 м/с²")],"T = 2 s."],
 [L("Nisbiy xatolik formulasi:","Формула относительной погрешности:"),["ε = Δg/g·100%","ε = g/Δg","ε = Δg·g","ε = g − Δg"],""],
 [L("Qutbda mayatnik davri ekvatordagiga nisbatan:","Период маятника на полюсе по сравнению с экватором:"),[L("biroz kichik","немного меньше"),L("biroz katta","немного больше"),L("bir xil","такой же"),L("2 marta katta","в 2 раза больше")],""]
]
});
})();
