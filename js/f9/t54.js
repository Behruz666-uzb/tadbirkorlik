/* Fizika 9 · 54-mavzu: Optik asboblar (darslik, 151–153-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:54,page:151,title:L("Optik asboblar","Оптические приборы"),video:L("https://youtu.be/odC3ZbBLzwg","https://youtu.be/DTCF_M3HwFo"),
hook:{q:L("Bakteriya o‘lchami ~1 mkm — ko‘z ko‘rmaydi. Mikroskop uni qanday ko‘rsatadi?","Бактерия размером ~1 мкм глазу не видна. Как её показывает микроскоп?"),
 a:L("Ikki linza ketma-ket ishlaydi: obyektiv kattalashgan haqiqiy tasvir beradi, okulyar uni lupa kabi yana kattalashtiradi. Oddiy mikroskop <b>3000 martagacha</b>, maxsus mikroskoplar 100 000 martagacha kattalashtiradi.","Две линзы работают последовательно: объектив даёт увеличенное действительное изображение, окуляр, как лупа, увеличивает его ещё раз. Обычный микроскоп увеличивает <b>до 3000 раз</b>, специальные — до 100 000 раз.")},
goals:[L("Lupa, fotoapparat va mikroskop tuzilishini bilish","Знать устройство лупы, фотоаппарата и микроскопа"),L("Kattalashtirishni hisoblash","Вычислять увеличение"),L("Raqamli kamera va pikselni tushuntirish","Объяснять цифровую камеру и пиксель")],
theory:[
 {k:"def",tag:L("1. Lupa","1. Лупа"),h:L("Ko‘rish burchagini oshiradi","Увеличивает угол зрения"),term:L("Lupa","Лупа"),d:L("buyumlarni ko‘rish burchagini kattalashtirib beradigan kichik fokus masofali qavariq linza.","выпуклая линза с малым фокусным расстоянием, увеличивающая угол зрения на предмет."),
  p:L("Ko‘zning eng yaxshi ko‘rish masofasi D₀ ≈ 25 cm. Lupa buyum oldiga qo‘yilganda D₀ masofada kattalashgan mavhum tasvir ko‘rinadi.","Расстояние наилучшего зрения D₀ ≈ 25 см. С лупой на расстоянии D₀ видно увеличенное мнимое изображение.")},
 {k:"formula",tag:L("2. Lupa kattalashtirishi","2. Увеличение лупы"),h:L("K = D₀/F","K = D₀/F"),f:"K = D₀ / F",vars:[["D₀",L("eng yaxshi ko‘rish masofasi (25 cm)","расстояние наилучшего зрения (25 см)"),"m"],["F",L("lupa fokus masofasi","фокусное расстояние лупы"),"m"]],
  p:L("Lupalarning F = 1–10 cm, shuning uchun ular 2,5–25 marta kattalashtiradi. K = A′B′/AB = α′/α.","У луп F = 1–10 см, поэтому они увеличивают в 2,5–25 раз. K = A′B′/AB = α′/α.")},
 {k:"def",tag:L("3. Fotoapparat","3. Фотоаппарат"),h:L("Tasvirni saqlash","Сохранение изображения"),term:L("Fotoapparat","Фотоаппарат"),d:L("obyekt tasvirini fotoplyonka, fotoplastinka yoki fotoqog‘ozga tushirib saqlaydigan asbob.","прибор, получающий и сохраняющий изображение объекта на фотоплёнке, фотопластинке или фотобумаге."),
  p:L("Asosiy qismlari — kamera va obyektiv. Obyektiv linzasi ekranda buyumning <b>teskari, haqiqiy, kichraygan</b> tasvirini beradi (d > 2F).","Основные части — камера и объектив. Линза объектива даёт на экране <b>перевёрнутое, действительное, уменьшенное</b> изображение (d > 2F).")},
 {k:"def",tag:L("4. Piksel","4. Пиксель"),h:L("Raqamli kamera","Цифровая камера"),term:L("Piksel","Пиксель"),d:L("raqamli kamera sezgir elementida shakllanadigan tasvir nuqtasi (inglizcha picture element — tasvir elementi).","точка изображения, формируемая на чувствительном элементе цифровой камеры (англ. picture element — элемент изображения)."),
  p:L("Raqamli kameralarda plyonka o‘rnida sezgir element turadi. Piksellar soni qancha ko‘p bo‘lsa, tasvir shuncha sifatli; yaxshi kameralarda bir necha o‘n megapiksel.","В цифровых камерах вместо плёнки — чувствительный элемент. Чем больше пикселей, тем качественнее снимок; у хороших камер — несколько десятков мегапикселей.")},
 {k:"def",tag:L("5. Mikroskop","5. Микроскоп"),h:L("Ikki linzali asbob","Прибор из двух линз"),term:L("Mikroskop","Микроскоп"),d:L("yaqin masofadagi ko‘zga bevosita ko‘rinmaydigan juda mayda obyektlarni kattalashtirib ko‘rsatadigan optik asbob.","оптический прибор, показывающий в увеличенном виде очень мелкие близкие объекты, не видимые глазом."),
  p:L("Obyektiv (L₁) buyumning teskari, haqiqiy, kattalashgan tasvirini beradi; okulyar (L₂) lupa kabi uni D₀ masofada yana kattalashtiradi. Bakteriya, hujayralarni kuzatishda ishlatiladi.","Объектив (L₁) даёт перевёрнутое, действительное, увеличенное изображение; окуляр (L₂), как лупа, ещё раз увеличивает его на расстоянии D₀. Используется для наблюдения бактерий, клеток.")},
 {k:"formula",tag:L("6. Mikroskop kattalashtirishi","6. Увеличение микроскопа"),h:L("K = lD₀/(F₁F₂)","K = lD₀/(F₁F₂)"),f:"K = l·D₀ / (F₁·F₂)",vars:[["l",L("linzalar orasidagi masofa","расстояние между линзами"),"m"],["F₁, F₂",L("obyektiv va okulyar fokus masofalari","фокусные расстояния объектива и окуляра"),"m"]]}
],
sims:[{type:"lens",title:L("Optik asboblarda linza","Линза в приборах"),task:L("«Lupa», «Fotoapparat», «Proyektor» tugmalarini bosing. Har birida buyum qayerda va tasvir qanday?","Нажмите «Лупа», «Фотоаппарат», «Проектор». Где стоит предмет и каково изображение в каждом?"),kind:0,F:12,d:40}],
problems:[
 {tag:L("Lupa","Лупа"),text:L("Fokus masofasi {F} cm bo‘lgan lupa buyumni necha marta kattalashtiradi? (D₀ = 25 cm)","Во сколько раз увеличивает лупа с F = {F} см? (D₀ = 25 см)"),
  v:{F:2.5},rnd:{F:[1,10,.5]},calc:function(v){v.K=+(25/v.F).toFixed(1)},given:[["F","{F} cm",""],["D₀","25 cm",""]],find:"K",steps:["K = D₀/F = 25/{F}","K = {K}"],answer:"K = {K}"},
 {tag:L("Lupa","Лупа"),text:L("Buyumni {K} marta kattalashtiradigan lupaning fokus masofasi?","Фокусное расстояние лупы, увеличивающей в {K} раз?"),
  v:{K:20},rnd:{K:[3,25,1]},calc:function(v){v.F=+(25/v.K).toFixed(2)},given:[["K","{K}",""],["D₀","25 cm",""]],find:"F",steps:["F = D₀/K = 25/{K}","F ≈ {F} cm"],answer:"F ≈ {F} cm"},
 {tag:L("Mikroskop","Микроскоп"),text:L("Mikroskop linzalarining F₁ = {a} cm, F₂ = {b} cm, l = {l} cm. Kattalashtirish?","У микроскопа F₁ = {a} см, F₂ = {b} см, l = {l} см. Увеличение?"),
  v:{a:1.5,b:2.5,l:30},rnd:{a:[.5,2,.5],b:[2,4,.5],l:[15,40,5]},calc:function(v){v.K=Math.round(v.l*25/(v.a*v.b))},given:[["F₁","{a} cm",""],["F₂","{b} cm",""],["l","{l} cm",""]],find:"K",steps:["K = lD₀/(F₁F₂) = {l}·25/({a}·{b})","K ≈ {K}"],answer:"K ≈ {K}"},
 {tag:L("Linza","Линза"),text:L("F = {F} cm linza buyumning {K} marta kichraygan haqiqiy tasvirini berdi. Buyum linzadan qancha masofada?","Линза F = {F} см дала действительное изображение, уменьшенное в {K} раза. На каком расстоянии предмет?"),
  v:{F:30,K:3},rnd:{F:[10,50,5],K:[2,5,1]},calc:function(v){v.d=v.F*(v.K+1);v.f=+(v.d/v.K).toFixed(1)},given:[["F","{F} cm",""],["d/f","{K}",""]],find:"d",steps:["f = d/K ⇒ 1/F = 1/d + K/d = (1 + K)/d","d = F(1 + K) = {d} cm (f ≈ {f} cm)"],answer:"d = {d} cm"}
],
games:[
 {type:"match",title:L("Asbob va tasvir","Прибор и изображение"),pairs:[[L("Lupa","Лупа"),L("mavhum, to‘g‘ri, kattalashgan","мнимое, прямое, увеличенное")],[L("Fotoapparat","Фотоаппарат"),L("haqiqiy, teskari, kichraygan","действительное, перевёрнутое, уменьшенное")],[L("Mikroskop obyektivi","Объектив микроскопа"),L("haqiqiy, teskari, kattalashgan","действительное, перевёрнутое, увеличенное")],[L("Raqamli kamera","Цифровая камера"),L("piksellardan iborat","состоит из пикселей")]]},
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Lupa","Лупа"),f:"K = {?}",opts:["D₀/F","F/D₀","D₀·F","1/F"]},{q:L("Mikroskop","Микроскоп"),f:"K = lD₀ / {?}",opts:["(F₁F₂)","(F₁ + F₂)","F₁","l²"]}]}
],
test:[
 [L("F = 5 cm lupa kattalashtiradi:","Лупа с F = 5 см увеличивает в:"),[L("5 marta","5 раз"),L("25 marta","25 раз"),L("2 marta","2 раза"),L("125 marta","125 раз")],""],
 [L("Fotoapparatdagi tasvir:","Изображение в фотоаппарате:"),[L("haqiqiy, teskari, kichraygan","действительное, перевёрнутое, уменьшенное"),L("mavhum, to‘g‘ri","мнимое, прямое"),L("haqiqiy, to‘g‘ri","действительное, прямое"),L("kattalashgan","увеличенное")],""],
 [L("Piksel nima?","Что такое пиксель?"),[L("tasvir elementi","элемент изображения"),L("linza turi","вид линзы"),L("optik kuch birligi","единица оптической силы"),L("fokus","фокус")],""],
 [L("Mikroskop formulasi:","Формула микроскопа:"),["K = lD₀/(F₁F₂)","K = D₀/F","K = f/d","K = F₁/F₂"],""],
 [L("Eng yaxshi ko‘rish masofasi:","Расстояние наилучшего зрения:"),["25 cm","10 cm","1 m","2,5 cm"],""]
]});
})();
