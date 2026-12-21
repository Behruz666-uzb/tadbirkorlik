/* Fizika 9 · 12-mavzu: Izoxorik jarayon (darslik, 37-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:12,page:37,title:L("Izoxorik jarayon","Изохорный процесс"),video:L("https://youtu.be/LH-Xx6PNRF8","https://youtu.be/O5YsPWYfI14"),
hook:{q:L("Nima uchun aerozol ballonchalarini olovga tashlash yoki issiq joyda saqlash taqiqlanadi?","Почему аэрозольные баллончики запрещено бросать в огонь и хранить в жарком месте?"),
 a:L("Ballon hajmi o‘zgarmaydi. Qizdirilganda gaz bosimi absolyut temperaturaga proporsional ravishda ortadi (<b>p/T = const</b>) va ballon portlab ketishi mumkin!","Объём баллона не меняется. При нагревании давление газа растёт пропорционально абсолютной температуре (<b>p/T = const</b>), и баллон может взорваться!")},
goals:[L("Izoxorik jarayon ta’rifini bilish","Знать определение изохорного процесса"),L("Sharl qonunini qo‘llash","Применять закон Шарля"),L("Izoxora grafiklarini tushunish","Понимать графики изохор")],
theory:[
 {k:"def",tag:L("1. Ta’rif","1. Определение"),h:L("V = const","V = const"),term:L("Izoxorik jarayon","Изохорный процесс"),d:L("o‘zgarmas hajmda berilgan massali gaz holatining o‘zgarish jarayoni.","процесс изменения состояния данной массы газа при постоянном объёме."),p:L("«Xora» — yunoncha «joy», «sig‘im». Masalan, berk ballon yoki mahkamlangan porshenli silindrdagi gazni qizdirish yoki sovutish.","«Хорема» — греч. «вместимость». Например, нагревание или охлаждение газа в закрытом баллоне или цилиндре с закреплённым поршнем.")},
 {k:"law",tag:L("2. Sharl qonuni","2. Закон Шарля"),h:L("J. Sharl, 1787","Ж. Шарль, 1787"),q:L("O‘zgarmas hajmda berilgan massali gaz bosimining absolyut temperaturaga nisbati o‘zgarmas kattalikdir: p/T = const.","При постоянном объёме отношение давления данной массы газа к абсолютной температуре есть величина постоянная: p/T = const."),src:"p₁/T₁ = p₂/T₂",
  p:L("Ya’ni gaz bosimi absolyut temperaturaga <b>to‘g‘ri proporsional</b>. Fransuz fizigi Jak Sharl kashf etgan.","То есть давление газа <b>прямо пропорционально</b> абсолютной температуре. Открыт французским физиком Жаком Шарлем.")},
 {k:"formula",tag:L("3. Selsiy shkalasida","3. По шкале Цельсия"),h:L("Bosimning termik koeffitsiyenti","Термический коэффициент давления"),f:"p = p₀(1 + γt),  γ = 1/273 K⁻¹",vars:[["p₀",L("0 °C dagi bosim","давление при 0 °C"),"Pa"],["γ",L("bosimning termik koeffitsiyenti","термический коэффициент давления"),"K⁻¹"]]},
 {k:"def",tag:L("4. Izoxora","4. Изохора"),h:L("p–T diagrammada","На диаграмме p–T"),term:L("Izoxora","Изохора"),d:L("o‘zgarmas hajmda gaz holatining o‘zgarishini ifodalovchi grafik.","график, изображающий изменение состояния газа при постоянном объёме."),
  p:L("p–T diagrammada izoxora — koordinata boshidan o‘tuvchi to‘g‘ri chiziq. Hajm qancha katta bo‘lsa, izoxora shuncha <b>pastda</b>.","На диаграмме p–T изохора — прямая через начало координат. Чем больше объём, тем <b>ниже</b> изохора.")},
 {k:"fact",tag:L("5. MKN talqini","5. Объяснение по МКТ"),h:L("Nega bosim ortadi?","Почему растёт давление?"),p:L("Hajm o‘zgarmagani uchun konsentratsiya ham o‘zgarmaydi. Qizdirilganda molekulalar tezroq harakatlanib, devorlarga tez-tez va kuchliroq uriladi: p = nkT ortadi.","Объём не меняется, значит, и концентрация. При нагревании молекулы движутся быстрее и чаще и сильнее ударяют о стенки: p = nkT растёт.")},
 {k:"cases",tag:L("6. Umumlashtirish","6. Обобщение"),h:L("Uchta izojarayon","Три изопроцесса"),items:[[L("Izotermik","Изотермический"),"T = const:  pV = const",""],[L("Izobarik","Изобарный"),"p = const:  V/T = const",""],[L("Izoxorik","Изохорный"),"V = const:  p/T = const",""]],p:L("Uchala qonun ham pV/T = const (Klapeyron) tenglamasining xususiy hollari.","Все три закона — частные случаи уравнения Клапейрона pV/T = const.")}
],
sims:[{type:"iso",title:L("Izoxorik jarayon","Изохорный процесс"),task:L("Gazni qizdiring va sovuting. Porshen mahkamlangan — bosim qanday o‘zgaradi?","Нагревайте и охлаждайте газ. Поршень закреплён — как меняется давление?"),proc:2},
 {type:"iso",title:L("Uchta jarayonni solishtiring","Сравните три процесса"),task:L("Jarayonlarni almashtirib, grafiklarni solishtiring.","Переключайте процессы и сравнивайте графики."),proc:0}],
problems:[
 {tag:L("Namuna","Образец"),text:L("Ballondagi gaz bosimi {t1} °C da {p1} kPa. Gaz {t2} °C gacha qizdirilsa, bosim qancha bo‘ladi?","Давление газа в баллоне при {t1} °C равно {p1} кПа. Каким станет давление при нагревании до {t2} °C?"),
  v:{t1:27,p1:300,t2:177},rnd:{t1:[0,40,1],p1:[100,800,50],t2:[60,327,1]},calc:function(v){v.T1=v.t1+273;v.T2=v.t2+273;v.p2=+(v.p1*v.T2/v.T1).toFixed(0)},given:[["T₁","{T1} K",""],["p₁","{p1} kPa",""],["T₂","{T2} K",""]],find:"p₂",steps:["p₁/T₁ = p₂/T₂","p₂ = p₁T₂/T₁ = {p1}·{T2}/{T1}","p₂ ≈ {p2} kPa"],answer:"p₂ ≈ {p2} kPa"},
 {tag:L("Hisob","Расчёт"),text:L("Avtomobil shinasidagi havo bosimi {t1} °C da {p1} kPa. Qishda {t2} °C da bosim qancha bo‘ladi? (V = const)","Давление в шине при {t1} °C равно {p1} кПа. Каким оно станет зимой при {t2} °C? (V = const)"),
  v:{t1:27,p1:250,t2:-23},rnd:{t1:[15,40,1],p1:[200,300,10],t2:[-30,0,1]},calc:function(v){v.T1=v.t1+273;v.T2=v.t2+273;v.p2=Math.round(v.p1*v.T2/v.T1)},given:[["T₁","{T1} K",""],["p₁","{p1} kPa",""],["T₂","{T2} K",""]],find:"p₂",steps:["p₂ = p₁T₂/T₁ = {p1}·{T2}/{T1}","p₂ ≈ {p2} kPa"],answer:"p₂ ≈ {p2} kPa"},
 {tag:L("Hisob","Расчёт"),text:L("Berk idishdagi gaz bosimini {k} marta oshirish uchun uni {T1} K dan qanday temperaturagacha qizdirish kerak?","До какой температуры нужно нагреть газ в закрытом сосуде от {T1} K, чтобы давление выросло в {k} раз(а)?"),
  v:{k:2,T1:300},rnd:{k:[2,4,1],T1:[200,400,10]},calc:function(v){v.T2=v.T1*v.k},given:[["p₂/p₁","{k}",""],["T₁","{T1} K",""]],find:"T₂",steps:["p/T = const","T₂ = {k}·T₁ = {T2} K"],answer:"T₂ = {T2} K"}
],
games:[
 {type:"bins",title:L("Qaysi jarayon?","Какой процесс?"),bins:[["T = const","#a78bfa"],["p = const","#38bdf8"],["V = const","#fb7185"]],items:[[L("Shpritsni sekin siqish","Медленное сжатие шприца"),0,""],[L("Shar issiq xonada kattalashadi","Шарик раздувается в тёплой комнате"),1,""],[L("Ballon quyoshda qiziydi","Баллон нагревается на солнце"),2,""],[L("Lampa ichidagi gaz qiziydi","Газ внутри лампы нагревается"),2,""],[L("Porshen ostidagi gaz qizdiriladi","Газ под свободным поршнем нагревают"),1,""],[L("Pufakcha ko‘l tubidan ko‘tariladi","Пузырёк поднимается со дна"),0,""]]},
 {type:"match",title:L("Qonun va olim","Закон и учёный"),pairs:[["pV = const",L("Boyl–Mariott","Бойль–Мариотт")],["V/T = const",L("Gey-Lyussak","Гей-Люссак")],["p/T = const",L("Sharl","Шарль")],["pV = (m/M)RT",L("Mendeleyev–Klapeyron","Менделеев–Клапейрон")]]}
],
test:[
 [L("Sharl qonuni:","Закон Шарля:"),["p/T = const","V/T = const","pV = const","pVT = const"],""],
 [L("Izoxorik jarayonda o‘zgarmas:","В изохорном процессе постоянен:"),[L("hajm","объём"),L("bosim","давление"),L("temperatura","температура"),L("tezlik","скорость")],""],
 [L("p₁ = 200 kPa, T₁ = 300 K, T₂ = 450 K. p₂ = ?","p₁ = 200 кПа, T₁ = 300 K, T₂ = 450 K. p₂ = ?"),["300 kPa","133 kPa","450 kPa","200 kPa"],""],
 [L("p–T diagrammada izoxora:","Изохора на диаграмме p–T:"),[L("koordinata boshidan o‘tuvchi to‘g‘ri chiziq","прямая через начало координат"),L("giperbola","гипербола"),L("gorizontal chiziq","горизонтальная прямая"),L("parabola","парабола")],""]
]});
})();
