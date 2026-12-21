/* Fizika 9 · 42-mavzu: Laboratoriya ishi. Havoning nisbiy namligini aniqlash (darslik, 124-bet) · ikki tilli */
(function(){
PH.add({bi:1,n:42,page:124,title:L("Laboratoriya ishi. Havoning nisbiy namligini aniqlash","Лабораторная работа. Определение относительной влажности воздуха"),video:L("https://youtu.be/u_lvNzAwbSw","https://youtu.be/m09O4g71mn8"),
hook:{q:L("Sinfingizdagi havo me’yordami — quruqmi yoki nammi? Qanday tekshiramiz?","Воздух в вашем классе нормальный, сухой или влажный? Как проверить?"),
 a:L("Avgust psixrometri bilan: quruq va nam termometrlar ko‘rsatishlari farqidan psixrometrik jadval orqali nisbiy namlikni topamiz.","Психрометром Августа: по разности показаний сухого и влажного термометров находим относительную влажность по психрометрической таблице.")},
goals:[L("Psixrometr bilan namlikni o‘lchash","Измерять влажность психрометром"),L("Psixrometrik jadvaldan foydalanish","Пользоваться психрометрической таблицей"),L("Absolyut namlikni hisoblash","Вычислять абсолютную влажность")],
theory:[
 {k:"list",tag:L("Jihozlar","Оборудование"),h:L("Kerakli jihozlar","Необходимое оборудование"),items:[L("Avgust psixrometri (yoki ikkita bir xil termometr)","Психрометр Августа (или два одинаковых термометра)"),L("Suv solinadigan idish va doka","Сосуд для воды и марля")]},
 {k:"list",tag:L("Tartib","Порядок"),h:L("Ishni bajarish tartibi","Порядок выполнения"),items:[L("Jadval chizing: t, t_n, Δt, φ, ρ.","Начертите таблицу: t, t_вл, Δt, φ, ρ."),L("Psixrometr idishchasiga suv soling, 4–5 daqiqa kuting.","Налейте воду в сосудик психрометра, подождите 4–5 минут."),L("Quruq (t) va nam (t_n) termometr ko‘rsatishlarini yozing.","Запишите показания сухого (t) и влажного (t_вл) термометров."),L("Farqni toping: Δt = t − t_n.","Найдите разность: Δt = t − t_вл."),L("Psixrometrik jadvaldan t va Δt ga mos φ ni toping.","По психрометрической таблице найдите φ для t и Δt."),L("To‘yingan bug‘ jadvalidan ρ₀ ni olib, absolyut namlikni hisoblang: ρ = φρ₀.","Возьмите ρ₀ из таблицы насыщенного пара и вычислите абсолютную влажность: ρ = φρ₀.")]},
 {k:"cases",tag:L("Psixrometrik jadval","Психрометрическая таблица"),h:L("φ, % (qisqartirilgan)","φ, % (сокращённая)"),items:[[L("t = 20 °C","t = 20 °C"),L("Δt = 1: 91; 2: 83; 3: 74; 4: 66; 5: 59; 6: 51; 7: 44","Δt = 1: 91; 2: 83; 3: 74; 4: 66; 5: 59; 6: 51; 7: 44"),""],[L("t = 24 °C","t = 24 °C"),L("Δt = 1: 92; 2: 84; 3: 77; 4: 69; 5: 62; 6: 56; 7: 49","Δt = 1: 92; 2: 84; 3: 77; 4: 69; 5: 62; 6: 56; 7: 49"),""],[L("t = 28 °C","t = 28 °C"),L("Δt = 1: 93; 2: 85; 3: 78; 4: 71; 5: 65; 6: 59; 7: 53","Δt = 1: 93; 2: 85; 3: 78; 4: 71; 5: 65; 6: 59; 7: 53"),""]]},
 {k:"fact",tag:L("Izoh","Примечание"),h:L("Psixrometr bo‘lmasa","Если нет психрометра"),p:L("Bitta termometr bilan: avval xona temperaturasini o‘lchang, so‘ng termometr rezervuarini ho‘l doka bilan o‘rab, uchini suvli idishga tushiring. 5–6 daqiqadan keyin ko‘rsatishni yozing.","С одним термометром: сначала измерьте температуру комнаты, затем оберните резервуар мокрой марлей, опустив её конец в воду. Через 5–6 минут запишите показание.")},
 {k:"law",tag:L("Xulosa","Вывод"),h:L("Natija","Результат"),q:L("Nam va quruq termometrlar ko‘rsatishlari farqi qancha katta bo‘lsa, havoning nisbiy namligi shuncha kichik.","Чем больше разность показаний сухого и влажного термометров, тем меньше относительная влажность воздуха."),src:L("laboratoriya xulosasi","вывод лабораторной")}
],
sims:[{type:"humid",title:L("Virtual psixrometr","Виртуальный психрометр"),task:L("Xona temperaturasini va namlikni tanlang. Δt ni yozib, jadvaldan φ ni toping va tekshiring.","Выберите температуру и влажность. Запишите Δt, найдите φ по таблице и проверьте."),mode:1,t:20,rh:60}],
problems:[
 {tag:L("Tajriba","Опыт"),text:L("Quruq termometr {t} °C, nam termometr {tn} °C ko‘rsatdi. Jadvaldan foydalanib nisbiy namlikni toping.","Сухой термометр показал {t} °C, влажный — {tn} °C. По таблице найдите относительную влажность."),
  v:{i:0,d:4},rnd:{i:[0,2,1],d:[1,7,1]},calc:function(v){var T=[[20,[91,83,74,66,59,51,44]],[24,[92,84,77,69,62,56,49]],[28,[93,85,78,71,65,59,53]]][v.i];v.t=T[0];v.tn=v.t-v.d;v.f=T[1][v.d-1]},given:[["t","{t} °C",""],["t_n","{tn} °C",""]],find:"φ",steps:["Δt = t − t_n = {d} °C",L("Jadvaldan: t = {t} °C, Δt = {d} °C","По таблице: t = {t} °C, Δt = {d} °C"),"φ = {f} %"],answer:"φ = {f} %"},
 {tag:L("Hisob","Расчёт"),text:L("24 °C da nisbiy namlik {f} %. Absolyut namlikni toping (ρ₀ = 21,8 g/m³).","При 24 °C относительная влажность {f} %. Найдите абсолютную влажность (ρ₀ = 21,8 г/м³)."),
  v:{f:50},rnd:{f:[30,90,5]},calc:function(v){v.r=+(v.f/100*21.8).toFixed(1)},given:[["φ","{f} %",""],["ρ₀","21,8 g/m³",""]],find:"ρ",steps:["ρ = φρ₀ = {f}/100 · 21,8","ρ ≈ {r} g/m³"],answer:"ρ ≈ {r} g/m³"}
],
games:[
 {type:"order",title:L("Laboratoriya tartibi","Порядок работы"),rounds:[{q:L("Tartiblang","Расположите"),items:[L("Suv solib kutish","Налить воду и подождать"),L("t va t_n ni yozish","Записать t и t_вл"),L("Δt ni hisoblash","Вычислить Δt"),L("Jadvaldan φ","φ по таблице"),L("ρ = φρ₀","ρ = φρ₀")],why:""}]},
 {type:"tf",title:L("Rost yoki yolg‘on?","Правда или ложь?"),qs:[[L("Nam termometr har doim quruqdan past yoki teng ko‘rsatadi.","Влажный термометр всегда показывает меньше или столько же, сколько сухой."),true,""],[L("Δt = 0 bo‘lsa, φ = 100 %.","Если Δt = 0, то φ = 100 %."),true,""]]}
],
test:[
 [L("t = 20 °C, Δt = 3 °C. φ (jadvaldan) = ?","t = 20 °C, Δt = 3 °C. φ (по таблице) = ?"),["74 %","91 %","59 %","44 %"],""],
 [L("Psixrometrda nam termometr nega past ko‘rsatadi?","Почему влажный термометр психрометра показывает меньше?"),[L("bug‘lanish uni sovitadi","испарение его охлаждает"),L("suv sovuq","вода холодная"),L("u buzilgan","он неисправен"),L("doka issiqlik bermaydi","марля не пропускает тепло")],""]
]});
})();
