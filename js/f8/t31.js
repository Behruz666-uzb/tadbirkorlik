/* Fizika 8 · 31-mavzu: Elektr tokining quvvati (darslik, 90–93-betlar) · ikki tilli */
(function(){
PH.add({bi:1,n:31,page:90,title:L("Elektr tokining quvvati","Мощность электрического тока"),video:L("https://youtu.be/CM4GBo0SMjc","https://youtu.be/3BJQI2RH-tI"),
hook:{q:L("Elektr hisobida «kW·h» yozilgan. Bu quvvatmi yoki energiya? 1 kW·h necha joulga teng?","В счёте за электричество написано «кВт·ч». Это мощность или энергия? Сколько джоулей в 1 кВт·ч?"),
 a:L("kW·h — <b>energiya (ish)</b> birligi: 1 kW quvvatli asbob 1 soat ishlaganda sarflaydigan energiya. 1 kW·h = 1000 W · 3600 s = <b>3 600 000 J = 3,6 MJ</b>.","кВт·ч — единица <b>энергии (работы)</b>: энергия, которую расходует прибор мощностью 1 кВт за 1 час. 1 кВт·ч = 1000 Вт · 3600 с = <b>3 600 000 Дж = 3,6 МДж</b>.")},
goals:[L("Tok quvvati ta’rifi va formulalarini bilish","Знать определение и формулы мощности тока"),L("Vatt, kilovatt va kW·h birliklarini farqlash","Различать ватт, киловатт и кВт·ч"),L("Elektr energiya sarfi va to‘lovini hisoblash","Рассчитывать расход электроэнергии и оплату")],
theory:[
 {k:"formula",tag:L("1. Quvvat","1. Мощность"),h:L("Tok quvvati","Мощность тока"),f:"P = A/t = I·U",vars:[["P",L("quvvat","мощность"),"W"],["A",L("tok ishi","работа тока"),"J"],["t",L("vaqt","время"),"s"]],
  p:L("Bir xil vaqtda turli iste’molchilarda tok turlicha ish bajaradi — ularning quvvati farq qiladi. A = IUt ni qo‘ysak: <b>P = IU</b>.","За одно и то же время в разных потребителях ток совершает разную работу — у них разная мощность. Подставив A = IUt: <b>P = IU</b>.")},
 {k:"law",tag:L("2. Qoida","2. Правило"),h:L("Iste’molchi quvvati","Мощность потребителя"),q:L("Elektr iste’molchining quvvati undan o‘tayotgan tok kuchining unga qo‘yilgan kuchlanishga ko‘paytmasiga teng.","Мощность электрического потребителя равна произведению силы тока в нём на приложенное напряжение."),src:"P = IU"},
 {k:"def",tag:L("3. Birlik","3. Единица"),h:L("Vatt","Ватт"),term:L("1 vatt (1 W)","1 ватт (1 Вт)"),d:L("kuchlanishi 1 V bo‘lgan zanjir qismida 1 A tokning quvvati: 1 W = 1 V·1 A.","мощность тока 1 А на участке цепи с напряжением 1 В: 1 Вт = 1 В·1 А."),
  p:L("Ingliz muhandisi <b>Jeyms Uatt</b> sharafiga. 1 hW = 10² W; 1 kW = 10³ W; 1 MW = 10⁶ W.","В честь английского инженера <b>Джеймса Уатта</b>. 1 гВт = 10² Вт; 1 кВт = 10³ Вт; 1 МВт = 10⁶ Вт.")},
 {k:"formula",tag:L("4. Om qonuni bilan","4. С законом Ома"),h:L("Uchta ifoda","Три выражения"),f:"P = IU = I²R = U²/R",vars:[["R",L("qarshilik","сопротивление"),"Ω"]],p:L("Masalan, 220 V ga mo‘ljallangan 60 W lampa tolasining qarshiligi: R = U²/P = 220²/60 ≈ 807 Ω.","Например, сопротивление нити лампы 60 Вт на 220 В: R = U²/P = 220²/60 ≈ 807 Ом.")},
 {k:"cases",tag:L("5. Jadval","5. Таблица"),h:L("Asboblarning quvvati","Мощность приборов"),items:[[L("Uyali telefon","Мобильный телефон"),"0,3–1 W",""],[L("Kompyuter","Компьютер"),"40–200 W",""],[L("Sovitgich","Холодильник"),"110–160 W",""],[L("Televizor","Телевизор"),"50–300 W",""],[L("Kir yuvish mashinasi","Стиральная машина"),"350–600 W",""],[L("Dazmol","Утюг"),"500–2000 W",""]]},
 {k:"formula",tag:L("6. Energiya","6. Энергия"),h:L("Vatt-soat","Ватт-час"),f:"A = P·t;  1 kW·h = 3,6·10⁶ J",vars:[["1 W·h",L("1 W quvvat 1 soatda","мощность 1 Вт за 1 час"),"3600 J"]],
  p:L("Oylik sarf = hisoblagichning hozirgi va oldingi ko‘rsatishlari farqi. Masalan: 354,6 − 312,2 = 42,4 kW·h. To‘lov = sarf × 1 kW·h narxi.","Расход за месяц = разность нынешнего и прежнего показаний счётчика. Например: 354,6 − 312,2 = 42,4 кВт·ч. Оплата = расход × цена 1 кВт·ч.")}
],
sims:[{type:"power",title:L("Quvvat va to‘lov kalkulyatori","Калькулятор мощности и оплаты"),task:L("Uyingizdagi asboblarni tanlang, kuniga ishlash vaqtini va tarifni qo‘ying. Oylik to‘lovni hisoblang. Qaysi asbob eng «qimmat»?","Выберите приборы, как у вас дома, задайте время работы и тариф. Рассчитайте месячную оплату. Какой прибор самый «дорогой»?"),mode:0}],
problems:[
 {tag:L("Namuna","Образец"),text:L("{P} W lampa har kuni {h} soatdan yonadi. 30 kunda tok qancha ish bajaradi? (kW·h da)","Лампа {P} Вт горит ежедневно по {h} ч. Какую работу совершит ток за 30 дней? (в кВт·ч)"),
  v:{P:15,h:6},rnd:{P:[5,100,5],h:[1,12,1]},calc:function(v){v.t=v.h*30;v.A=+(v.P*v.t/1000).toFixed(2)},given:[["P","{P} W",""],["t","{h} h · 30 = {t} h",""]],find:"A",steps:["A = Pt = {P} W · {t} h = {A} kW·h"],answer:"A = {A} kW·h"},
 {tag:L("Namuna","Образец"),text:L("{P} W lampa {U} V ga mo‘ljallangan. Tolasining qarshiligi va undan o‘tadigan tok?","Лампа {P} Вт рассчитана на {U} В. Сопротивление нити и ток?"),
  v:{P:60,U:220},rnd:{P:[25,200,25]},calc:function(v){v.U=220;v.R=+(v.U*v.U/v.P).toFixed(0);v.I=+(v.P/v.U).toFixed(3)},given:[["P","{P} W",""],["U","220 V",""]],find:"R, I",steps:["R = U²/P = 220² / {P} ≈ {R} Ω","I = P/U = {P} / 220 ≈ {I} A"],answer:"R ≈ {R} Ω; I ≈ {I} A"},
 {tag:L("Hisob","Расчёт"),text:L("Hisoblagich oy boshida {a} kW·h, oxirida {b} kW·h ko‘rsatdi. 1 kW·h narxi {c} so‘m. To‘lov?","Счётчик показывал в начале месяца {a} кВт·ч, в конце — {b} кВт·ч. Цена 1 кВт·ч — {c} сум. Оплата?"),
  v:{a:312.2,b:354.6,c:1000},rnd:{a:[100,500,10],c:[500,1500,100]},calc:function(v){if(v.b==null||v.b<v.a)v.b=+(v.a+40+Math.round(Math.random()*160)).toFixed(1);v.E=+(v.b-v.a).toFixed(1);v.S=Math.round(v.E*v.c)},given:[["W₁","{a} kW·h",""],["W₂","{b} kW·h",""],[L("narx","цена"),"{c}",""]],find:L("to‘lov","оплата"),steps:["W = W₂ − W₁ = {E} kW·h","{E} · {c} = {S}"],answer:"{S} "+L("so‘m","сум")},
 {tag:L("Hisob","Расчёт"),text:L("Dazmol {U} V da {I} A tok oladi. Quvvati qancha? {m} minutda qancha energiya sarflaydi?","Утюг при {U} В потребляет {I} А. Его мощность? Сколько энергии израсходует за {m} мин?"),
  v:{U:220,I:3,m:10},rnd:{I:[2,9,1],m:[5,60,5]},calc:function(v){v.U=220;v.P=v.U*v.I;v.t=v.m*60;v.W=+(v.P*v.t/1000).toFixed(0)},given:[["U","220 V",""],["I","{I} A",""],["t","{m} min = {t} s",""]],find:"P, W",steps:["P = IU = {I} · 220 = {P} W","W = Pt = {P} · {t} = {W} kJ"],answer:"P = {P} W; W = {W} kJ"}
],
games:[
 {type:"order",title:L("Quvvat bo‘yicha","По мощности"),rounds:[{q:L("Kichikdan kattaga","От меньшего к большему"),items:[L("Uyali telefon","Мобильный телефон"),L("LED lampa","LED-лампа"),L("Televizor","Телевизор"),L("Kir yuvish mashinasi","Стиральная машина"),L("Elektr choynak","Электрочайник")],why:""}]},
 {type:"bins",title:L("Quvvatmi yoki energiya?","Мощность или энергия?"),bins:[[L("Quvvat","Мощность"),"#fbbf24"],[L("Energiya (ish)","Энергия (работа)"),"#22d3ee"]],items:[["W",0,""],["kW",0,""],["MW",0,""],["J",1,""],["kW·h",1,""],["W·h",1,""]]},
 {type:"formula",title:L("Formulani to‘ldiring","Дополните формулу"),qs:[{q:L("Quvvat","Мощность"),f:"P = I·{?}",opts:["U","R","t","q"]},{q:L("Qarshilik orqali","Через сопротивление"),f:"P = {?}·R",opts:["I²","U²","I","t"]},{q:"1 kW·h",f:"1 kW·h = {?} J",opts:["3,6·10⁶","3600","1000","3,6·10³"]}]}
],
test:[
 [L("Quvvat formulasi:","Формула мощности:"),["P = IU","P = U/I","P = It","P = q/t"],""],
 [L("Quvvat birligi:","Единица мощности:"),[L("vatt","ватт"),L("joul","джоуль"),L("kW·h","кВт·ч"),L("om","ом")],""],
 [L("220 V, 5 A. P = ?","220 В, 5 А. P = ?"),[L("1100 W","1100 Вт"),L("44 W","44 Вт"),L("225 W","225 Вт"),L("4,4 W","4,4 Вт")],""],
 [L("1 kW·h = ?","1 кВт·ч = ?"),[L("3,6 MJ","3,6 МДж"),L("3,6 kJ","3,6 кДж"),L("1000 J","1000 Дж"),L("60 kJ","60 кДж")],""],
 [L("100 W asbob 10 soat ishladi. Energiya:","Прибор 100 Вт работал 10 ч. Энергия:"),[L("1 kW·h","1 кВт·ч"),L("10 kW·h","10 кВт·ч"),L("0,1 kW·h","0,1 кВт·ч"),L("1000 kW·h","1000 кВт·ч")],""],
 [L("Vatt kimning sharafiga nomlangan?","В честь кого назван ватт?"),[L("Jeyms Uatt","Джеймс Уатт"),L("Jeyms Joul","Джеймс Джоуль"),L("Georg Om","Георг Ом"),L("Andre Amper","Андре Ампер")],""],
 [L("U = 220 V, P = 1100 W. R = ?","U = 220 В, P = 1100 Вт. R = ?"),[L("44 Ω","44 Ом"),L("5 Ω","5 Ом"),L("0,2 Ω","0,2 Ом"),L("242 Ω","242 Ом")],""]
]});
})();
