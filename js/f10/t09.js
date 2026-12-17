/* Fizika 10 · 9-mavzu: Qiya tekislik bo‘ylab ko‘chirishda bajarilgan ish. FIK (darslik, 31–32-betlar) · ikki tilli */
(function(){
var ETA='η = <span class="fr"><i>A<sub>f</sub></i><i>A<sub>um</sub></i></span>·100% = <span class="fr"><i>1</i><i>1 + μ·ctgα</i></span>·100%';
var TWO='<svg viewBox="0 0 340 240"><path d="M10 210H330" stroke="currentColor" stroke-width="4"/><path d="M120 210L320 90V210Z" fill="none" stroke="currentColor" stroke-width="3"/><rect x="40" y="90" width="40" height="30" rx="4" fill="#fbbf24"/><path d="M60 210V128" stroke="#60a5fa" stroke-width="3" stroke-dasharray="6 5"/><path d="M60 118V64" stroke="#f472b6" stroke-width="5"/><path d="M60 52l-8 14h16z" fill="#f472b6"/><text x="70" y="70" font-family="Lora" font-style="italic" font-weight="700" font-size="16" fill="#f472b6">A₁ = mgh</text><g transform="translate(230 156) rotate(-31)"><rect x="-20" y="-28" width="40" height="28" rx="4" fill="#fbbf24"/></g><text x="168" y="118" font-family="Lora" font-style="italic" font-weight="700" font-size="15" fill="#4ade80">A₂ = mgh + μmgl·cosα</text><text x="322" y="160" font-family="Lora" font-style="italic" font-size="18" fill="currentColor">h</text><text x="200" y="196" font-family="Lora" font-style="italic" font-size="18" fill="currentColor">l</text></svg>';
PH.add({bi:1,n:9,page:31,title:L("Jismni qiya tekislik bo‘ylab ko‘chirishda bajarilgan ish. Qiya tekislikning FIKi","Работа по перемещению тела по наклонной плоскости. КПД наклонной плоскости"),video:L("https://youtu.be/qcdHvbB8LD4","https://youtu.be/eK2NiMVHrik"),
hook:{q:L("Qiya tekislikni tavsiflashda balandlikning uzunlikka nisbati (h/l) nimani bildiradi?","Что показывает отношение высоты к длине (h/l) наклонной плоскости?"),
 a:L("Bu — qiyalik burchagining sinusi: <span class=\"fx\">h/l = sinα</span>. U qiyalik qanchalik «tik» ekanini bildiradi. Yo‘l belgilaridagi «12%» ham shunday nisbat. h/l qancha kichik bo‘lsa, yukni tortish shuncha oson, lekin yo‘l shuncha uzun.","Это синус угла наклона: <span class=\"fx\">h/l = sinα</span>. Оно показывает, насколько «крутой» наклон. Знак «12%» на дороге — то же самое отношение. Чем меньше h/l, тем легче тянуть груз, но тем длиннее путь.")},
goals:[L("Tik ko‘tarish va qiya tekislik bo‘ylab ko‘tarishdagi ish","Работа при вертикальном подъёме и по наклонной плоскости"),L("Foydali va umumiy (to‘liq) ish","Полезная и полная работа"),L("Qiya tekislikning FIKi","КПД наклонной плоскости")],
theory:[
 {k:"formula",tag:L("1. Bajarilgan ish","1. Совершённая работа"),h:L("Ikki usulni solishtiramiz","Сравним два способа"),svg:TWO,f:'A₁ = mgh, &nbsp; A₂ = mgh + μmgl·cosα',vars:[["A₁",L("tik tekis ko‘tarishdagi ish","работа при вертикальном подъёме"),"J"],["A₂",L("qiya tekislik bo‘ylab tekis ko‘tarishdagi ish","работа при подъёме по наклонной плоскости"),"J"],["l = h/sinα",L("qiya tekislik uzunligi","длина наклонной плоскости"),"m"]],
  p:L("Qiya tekislikda <b>kamroq kuch</b> sarflaymiz, lekin <b>ko‘proq ish</b> bajaramiz: ishqalanishni yengish uchun bajarilgan ish biz uchun zararli, ortiqcha ishdir.","На наклонной плоскости мы прикладываем <b>меньшую силу</b>, но совершаем <b>большую работу</b>: работа против трения для нас вредная, лишняя.")},
 {k:"def",tag:L("2. FIK","2. КПД"),h:L("Foydali ish koeffitsiyenti","Коэффициент полезного действия"),term:L("Qiya tekislikning FIKi (η)","КПД наклонной плоскости (η)"),d:L("bajarilgan foydali ish A<sub>f</sub> = mgh ning umumiy ish A<sub>um</sub> = Fl ga nisbati.","отношение полезной работы A<sub>п</sub> = mgh к полной работе A<sub>полн</sub> = Fl."),
  p:L("Qiya tekisliklar yordamchi mexanizm sifatida ishlatiladi. Ularning FIKi doim 100% dan kichik.","Наклонные плоскости используются как вспомогательные механизмы. Их КПД всегда меньше 100%.")},
 {k:"formula",tag:L("FIK formulasi","Формула КПД"),h:L("Burchakka bog‘liqlik","Зависимость от угла"),f:ETA,vars:[["η",L("FIK","КПД"),"%"],["μ",L("ishqalanish koeffitsiyenti","коэффициент трения"),""]],
  p:L("Qiyalik burchagi ortishi bilan FIK <b>ortadi</b>, umumiy ish kamayadi. Lekin sarflanadigan kuch ham ortadi. Shu sababli qiya tekislik tanlashda FIK kattaroq, kuch esa kichikroq bo‘lishiga e’tibor beriladi.","С ростом угла наклона КПД <b>растёт</b>, полная работа уменьшается. Но растёт и прикладываемая сила. Поэтому наклонную плоскость выбирают так, чтобы КПД был побольше, а сила — поменьше.")},
 {k:"reveal",tag:L("Savollar","Вопросы"),h:L("O‘ylab ko‘ring","Подумайте"),items:[
  [L("Qiyalik burchagi oshishi FIK ortishiga sabab bo‘lishini tushuntiring.","Объясните, почему с ростом угла наклона растёт КПД."),L("α ortsa, l qisqaradi va cosα kamayadi — ishqalanishga ketadigan ish μmgl·cosα kamayadi.","С ростом α уменьшаются l и cosα — работа против трения μmgl·cosα становится меньше.")],
  [L("Boshlang‘ich sinf o‘quvchisi qanday qiya tekislikdan foydalangani ma’qul? Yuqori sinf o‘quvchisi-chi?","Какую наклонную плоскость лучше использовать младшему школьнику? А старшекласснику?"),L("Kichik o‘quvchiga — yotiqroq (kuch kam, yo‘l uzun); kattaga — tikroq (FIK yuqori, ish kam, lekin kuch ko‘p).","Младшему — более пологую (меньше сила, длиннее путь); старшему — более крутую (выше КПД, меньше работа, но больше сила).")]]}
],
sims:[{type:"incline",title:L("Ish va FIK","Работа и КПД"),task:L("«Yuqoriga tekis tortish» rejimida burchakni 10° dan 50° gacha o‘zgartiring. FIK va tortish kuchi qanday o‘zgaradi? μ = 0 bo‘lsa-chi?","В режиме «Тянуть вверх равномерно» меняйте угол от 10° до 50°. Как меняются КПД и сила тяги? А при μ = 0?"),al:20,mu:.2,m:5,l:1.8,mode:"up"}],
problems:[
 {tag:L("Namuna","Пример"),text:L("Yuk qiya tekislik bo‘ylab yuqoriga tekis siljitilganda dinamometr {F} N ni ko‘rsatdi. Jism og‘irligi {P} N, qiya tekislik uzunligi {l} m, balandligi {h} m. Ishqalanish kuchi va FIKni toping.","При равномерном подъёме груза по наклонной плоскости динамометр показал {F} Н. Вес тела {P} Н, длина плоскости {l} м, высота {h} м. Найдите силу трения и КПД."),
  v:{F:39.2,P:117.6,l:1.8,h:.3},rnd:{F:[20,60,.4],P:[80,150,4],l:[1.2,2.4,.2],h:[.2,.5,.05]},ok:function(v){return v.F>v.P*v.h/v.l},calc:function(v){v.Ph=v.P*v.h/v.l;v.Fr=v.F-v.Ph;v.Af=v.P*v.h;v.At=v.F*v.l;v.eta=v.Af/v.At*100},
  given:[["F","{F}","N"],["P","{P}","N"],["l","{l}","m"],["h","{h}","m"]],find:"F<sub>ishq</sub>, η",
  steps:["F = P·h/l + F<sub>ishq</sub> ⇒ F<sub>ishq</sub> = F − P·h/l = {F} − {Ph} = {Fr} N","A<sub>f</sub> = Ph = {Af} J; A<sub>um</sub> = Fl = {At} J","η = A<sub>f</sub>/A<sub>um</sub>·100% ≈ {eta} %"],answer:"F<sub>ishq</sub> = {Fr} N; η ≈ {eta} %"},
 {tag:L("8-mashq · 1","Упр. 8 · 1"),text:L("Qiya tekislikda yukni ko‘tarishda {A} J ish bajarildi. Mexanizm FIKi {eta}%. Foydali ishni hisoblang.","При подъёме груза по наклонной плоскости совершена работа {A} Дж. КПД механизма {eta}%. Найдите полезную работу."),
  v:{A:20,eta:80},rnd:{A:[10,200,10],eta:[50,95,5]},calc:function(v){v.Af=v.A*v.eta/100},
  given:[["A<sub>um</sub>","{A}","J"],["η","{eta}","%"]],find:"A<sub>f</sub>",
  steps:["A<sub>f</sub> = η·A<sub>um</sub> = {eta}/100 · {A} = {Af} J"],answer:"A<sub>f</sub> = {Af} J"},
 {tag:L("8-mashq · 2","Упр. 8 · 2"),text:L("Jism qiya tekislikda {F} N kuch ta’sirida ko‘tarildi. Og‘irligi {P} N, balandlik {h} m, uzunlik {l} m. FIKni toping.","Тело подняли по наклонной плоскости силой {F} Н. Вес {P} Н, высота {h} м, длина {l} м. Найдите КПД."),
  v:{F:15,P:16,h:5,l:6.4},rnd:{F:[10,30,1],P:[10,40,2],h:[1,5,.5],l:[3,10,.2]},ok:function(v){var e=v.P*v.h/(v.F*v.l);return v.h<v.l&&e<1&&e>.3},calc:function(v){v.Af=v.P*v.h;v.At=v.F*v.l;v.eta=v.Af/v.At*100},
  given:[["F","{F}","N"],["P","{P}","N"],["h","{h}","m"],["l","{l}","m"]],find:"η",
  steps:["A<sub>f</sub> = Ph = {Af} J; A<sub>um</sub> = Fl = {At} J","η = {Af}/{At}·100% ≈ {eta} %"],answer:"η ≈ {eta} %"},
 {tag:L("8-mashq · 3","Упр. 8 · 3"),text:L("{m} kg yukni qiya tekislik bo‘ylab tekis chiqarishda dinamometr {F} N ni ko‘rsatadi. Uzunlik {l} m, balandlik {h} cm. FIKni toping (g = 10 m/s²).","При равномерном подъёме груза {m} кг динамометр показывает {F} Н. Длина плоскости {l} м, высота {h} см. Найдите КПД (g = 10 м/с²)."),
  v:{m:15,F:40,l:1.8,h:30},rnd:{m:[5,20,1],F:[20,60,5],l:[1,3,.2],h:[20,60,5]},ok:function(v){var e=v.m*10*v.h/100/(v.F*v.l);return e<1&&e>.3},calc:function(v){v.Af=v.m*10*v.h/100;v.At=v.F*v.l;v.eta=v.Af/v.At*100},
  given:[["m","{m}","kg"],["F","{F}","N"],["l","{l}","m"],["h","{h} cm",""]],find:"η",
  steps:["A<sub>f</sub> = mgh = {m}·10·{h}·10⁻² = {Af} J","A<sub>um</sub> = Fl = {At} J","η ≈ {eta} %"],answer:"η ≈ {eta} %"},
 {tag:L("8-mashq · 4","Упр. 8 · 4"),text:L("Chanani tepalikka chiqarishda {t} s da {A} J ish bajarildi. O‘rtacha quvvatni toping.","При подъёме санок на горку за {t} с совершена работа {A} Дж. Найдите среднюю мощность."),
  v:{t:16,A:800},rnd:{t:[5,40,1],A:[200,2000,100]},calc:function(v){v.N=v.A/v.t},
  given:[["t","{t}","s"],["A","{A}","J"]],find:"N",
  steps:["N = A/t = {A}/{t} = {N} W"],answer:"N = {N} W"}
],
games:[
 {type:"updown",title:L("FIK qanday o‘zgaradi?","Как изменится КПД?"),sub:"η = 1/(1 + μ·ctgα)",qs:[
  [L("Qiyalik burchagi oshirildi. FIK…","Угол наклона увеличили. КПД…"),"up",""],
  [L("Taxta silliqlandi (μ kamaydi). FIK…","Доску отшлифовали (μ уменьшился). КПД…"),"up",""],
  [L("Qiyalik burchagi oshirildi. Kerakli tortish kuchi…","Угол наклона увеличили. Нужная сила тяги…"),"up",""],
  [L("Yuk massasi 2 marta oshirildi (α, μ o‘zgarmas). FIK…","Массу груза увеличили вдвое (α, μ прежние). КПД…"),"same",L("FIK massaga bog‘liq emas.","КПД не зависит от массы.")],
  [L("Qiyalik yotiqroq qilindi. Umumiy (to‘liq) ish…","Наклон сделали более пологим. Полная работа…"),"up",L("Ishqalanishga ko‘proq ish sarflanadi.","Больше работы уходит на трение.")],
  [L("Ishqalanish yo‘qotildi (μ = 0). Foydali ish (mgh)…","Трение устранили (μ = 0). Полезная работа (mgh)…"),"same",""]]},
 {type:"order",title:L("FIK bo‘yicha tartibla","Упорядочь по КПД"),rounds:[
  {q:L("μ = 0,2 bo‘lgan qiya tekisliklarni FIK ortib borish tartibida joylang","Расположите наклонные плоскости с μ = 0,2 в порядке роста КПД"),items:["α = 10°","α = 20°","α = 35°","α = 50°","α = 70°"],why:L("α ortsa, ctgα kamayadi — FIK ortadi.","С ростом α ctgα уменьшается — КПД растёт.")}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[
  [L("Qiya tekislik ishdan yutuq beradi.","Наклонная плоскость даёт выигрыш в работе."),false,L("Faqat kuchdan yutamiz; ish hatto ortadi.","Выигрываем только в силе; работа даже растёт.")],
  [L("Qiya tekislikning FIKi doim 100% dan kichik.","КПД наклонной плоскости всегда меньше 100%."),true,L("Ishqalanish bor ekan.","Пока есть трение.")],
  [L("Foydali ish A<sub>f</sub> = mgh.","Полезная работа A<sub>п</sub> = mgh."),true,""],
  [L("Yotiq qiyalikda FIK yuqoriroq.","У пологой плоскости КПД выше."),false,L("Aksincha, tik qiyalikda FIK yuqori.","Наоборот, у крутой КПД выше.")],
  [L("Quvvat N = A/t.","Мощность N = A/t."),true,""]]}
],
test:[
 [L("Qiya tekislikning FIKi:","КПД наклонной плоскости:"),["η = A<sub>f</sub>/A<sub>um</sub>·100%","η = A<sub>um</sub>/A<sub>f</sub>·100%","η = Fl/mgh","η = F/P"],""],
 [L("Foydali ish:","Полезная работа:"),["mgh","Fl","μmgl","mgl"],""],
 [L("Qiya tekislik bo‘ylab ko‘tarishdagi umumiy ish:","Полная работа при подъёме по наклонной плоскости:"),["mgh + μmgl·cosα","mgh − μmgl·cosα","mgh","μmgl"],""],
 [L("Burchak ortsa, FIK:","С ростом угла КПД:"),[L("ortadi","растёт"),L("kamayadi","уменьшается"),L("o‘zgarmaydi","не меняется"),L("nolga tushadi","падает до нуля")],""],
 [L("F = 39,2 N, P = 117,6 N, l = 1,8 m, h = 0,3 m. FIK:","F = 39,2 Н, P = 117,6 Н, l = 1,8 м, h = 0,3 м. КПД:"),["50 %","30 %","70 %","100 %"],""],
 [L("A<sub>um</sub> = 20 J, η = 80 %. Foydali ish:","A<sub>полн</sub> = 20 Дж, η = 80 %. Полезная работа:"),[L("16 J","16 Дж"),L("25 J","25 Дж"),L("4 J","4 Дж"),L("20 J","20 Дж")],""],
 [L("800 J ish 16 s da bajarildi. Quvvat:","Работа 800 Дж за 16 с. Мощность:"),[L("50 W","50 Вт"),L("12 800 W","12 800 Вт"),L("20 W","20 Вт"),L("8 W","8 Вт")],""],
 [L("Ishqalanishga sarflangan ish:","Работа против трения:"),[L("zararli (ortiqcha) ish","вредная (лишняя) работа"),L("foydali ish","полезная работа"),L("manfiy foydali ish","отрицательная полезная работа"),L("nolga teng","равна нулю")],""],
 [L("Qiya tekislik nimadan yutuq beradi?","В чём даёт выигрыш наклонная плоскость?"),[L("Kuchdan","В силе"),L("Ishdan","В работе"),L("Yo‘ldan","В пути"),L("Energiyadan","В энергии")],""],
 [L("FIK formulasi (burchak orqali):","Формула КПД (через угол):"),["1/(1 + μ·ctgα)","1/(1 + μ·tgα)","μ·ctgα","1 + μ·ctgα"],""]
]
});
})();
