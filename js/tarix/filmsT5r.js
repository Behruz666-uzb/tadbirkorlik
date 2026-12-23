/* =========================================================
   «Рассказы по истории», 5 класс (на русском языке) — мультфильмы.
   Сцены берутся из готовых мультфильмов (films6/7, filmsT8, filmsT10, films.js),
   а все надписи внутри кадров переводятся на русский язык.
     t5kamen     — первобытные люди (тема 9)
     t5pismo     — письменность (11)
     t5chudo     — семь чудес света (17)
     t5ipak      — торговые пути (19)
     t5ulugbek   — Мирзо Улугбек (25)
     t5navoi     — Алишер Навои (26)
     t5jadid     — просветители Туркестана (28)
     t5spitamen  — Спитамен (30)
     t5jaloliddin— Джалалиддин Мангуберды (32)
     t5temur     — Амир Темур (33)
     t5mustamlaka— колониальная зависимость (34)
     t5ww2       — вклад Узбекистана в Победу (42)
     t5mustaqil  — независимость (46)
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS;if(!F||!F._player)return;
/* src: [["film",индекс сцены],...]; dict: {"узб. надпись":"русская"} */
function grab(name){var S=null,o=F._player;F._player=function(h,s){S=s;return function(){}};try{F[name]({innerHTML:""},{scenes:[]})}catch(e){S=null}finally{F._player=o}return S||[]}
function tx(svg,dict){Object.keys(dict).forEach(function(k){svg=svg.split(">"+k+"<").join(">"+dict[k]+"<")});
 /* sarlavha «pill» kengligini yangi matnga moslash */
 return svg.replace(/<rect x="[-\d.]+" y="40" width="[\d.]+" height="80" rx="40"([^>]*)\/><text x="800" y="94"([^>]*)>([^<]*)<\/text>/g,function(m,ra,ta,t){var w=t.length*26+96;return '<rect x="'+(800-w/2)+'" y="40" width="'+w+'" height="80" rx="40"'+ra+'/><text x="800" y="94"'+ta+'>'+t+'</text>'})}
function reuse(art,src,dict){F[art]=function(host,fd){var cache={},S=[];
 src.forEach(function(p){var all=cache[p[0]]||(cache[p[0]]=grab(p[0])),s=all[p[1]];if(s)S.push({svg:tx(s.svg,dict),sfx:s.sfx})});
 return F._player(host,S,fd,art)}}
var CITY={"Samarqand":"Самарканд","Buxoro":"Бухара","Toshkent":"Ташкент","Marv":"Мерв","Shosh":"Шаш","Axsikent":"Ахсикет","Rim":"Рим","Antioxiya":"Антиохия","Qoshg‘ar":"Кашгар","Balx":"Балх","G‘azna":"Газна","Istanbul":"Стамбул","Oksford":"Оксфорд","Hirot":"Герат","Moskva":"Москва","Boku":"Баку","Shanxay":"Шанхай","Tokio":"Токио","Vashington":"Вашингтон","Qo‘qon":"Коканд","Turkiston":"Туркестан","Oqmachit":"Ак-Мечеть","Anqara":"Анкара","Terek":"Терек","Azoq":"Азов","Saroy Berka":"Сарай-Берке"};
F._reuse=reuse;F._ruCity=CITY;
function D(o){var r={},k;for(k in CITY)r[k]=CITY[k];for(k in o)r[k]=o[k];return r}

reuse("t5kamen",[["ibtidoiy",0],["ibtidoiy",1],["ibtidoiy",2],["ibtidoiy",3],["ibtidoiy",4]],D({
 "Ilk tosh qurollar":"Первые каменные орудия","2 mln yil avval · Sharqiy Afrika":"2 млн лет назад · Восточная Африка",
 "«Tik yuruvchi odam» · Olov":"Древние люди · Огонь","Muzlik davri · Mamont ovi":"Ледниковый период · Охота на мамонта",
 "Teshiktosh":"Тешик-Таш","Boysun tog‘lari":"Байсунские горы","Ko‘lbuloq":"Кульбулак","Selung‘ur":"Сельунгур",
 "Neandertal bola dafni":"Погребение неандертальского мальчика","O‘zbekiston: eng qadimgi manzilgohlar":"Узбекистан: древнейшие стоянки","G‘or rasmlari":"Наскальные рисунки"}));

reuse("t5pismo",[["ibtidoiy",4],["mesopotamiya",0],["mesopotamiya",2],["xitoy",4],["talas",2]],D({
 "G‘or rasmlari":"Рисуночное письмо","Dajla":"Тигр","Frot":"Евфрат","MESOPOTAMIYA":"МЕСОПОТАМИЯ","«Ikki daryo oralig‘i»":"«Междуречье»","Ur":"Ур","Uruk":"Урук","Bobil":"Вавилон","Fors ko‘rfazi":"Персидский залив","Ikki daryo oralig‘i":"Междуречье",
 "Mixxat — dunyodagi ilk yozuvlardan":"Клинопись — одна из первых письменностей","Qog‘oz":"Бумага","Kompas":"Компас","Seysmograf":"Сейсмограф","Ipak":"Шёлк","Xitoy kashfiyotlari":"Изобретения Китая",
 "Tut po‘stlog‘i":"Кора тутовника","Qaynatish":"Варка","Qolipda yoyish":"Отливка в форме","Quritish":"Сушка","Samarqand qog‘ozi qanday tayyorlangan":"Как делали самаркандскую бумагу"}));

reuse("t5chudo",[["piramida",0],["piramida",1],["piramida",2],["bobil",2]],D({
 "Xufu":"Хеопс (Хуфу)","Xafra":"Хефрен","Menkaura":"Микерин","Giza piramidalari":"Пирамиды Гизы","2,3 mln tosh":"2,5 млн камней","har biri ~2,5 t":"каждый ≥ 2,5 т","Piramida qanday qurilgan?":"Как строили пирамиду?",
 "Fir’avn xonasi":"Камера фараона","Malika xonasi":"Камера царицы","Yer osti xonasi":"Подземная камера","kirish":"вход","Piramida ichida":"Внутри пирамиды",
 "Navuxodonosor II davri":"Эпоха Навуходоносора II","Ishtar darvozasi":"Вавилон · ворота Иштар"}));

reuse("t5ipak",[["ipak6",0],["ipak6",2],["ipakyoli",1],["ipak6",3],["ipak6",4]],D({
 "Sianyan":"Сяньян","Dunxuan":"Дуньхуан","Ershi":"Эрши","DAVAN":"ДАВАНЬ","Chjan Szyan · mil. avv. II asr":"Чжан Цянь · II век до н.э.","Xitoy elchisi g‘arbga":"Китайский посол идёт на запад",
 "BUYUK IPAK YO‘LI":"ВЕЛИКИЙ ШЁЛКОВЫЙ ПУТЬ","Xitoydan Rimgacha":"От Китая до Рима","SUG‘DIYONA":"СОГДИАНА","Sug‘d — yo‘l markazida":"Согд — в центре пути","Karvon yo‘lda":"Караван в пути",
 "Ipak":"Шёлк","Xitoydan":"из Китая","Otlar":"Кони","Farg‘onadan":"из Ферганы","Shisha":"Стекло","Rimdan":"из Рима","Ziravorlar":"Пряности","Hindistondan":"из Индии","Qog‘oz":"Бумага","Gilamlar":"Ковры","O‘rta Osiyodan":"из Средней Азии","Nimalar tashilgan?":"Что везли караваны?"}));

reuse("t5ulugbek",[["ulugbek",0],["ulugbek",1],["ulugbek",2],["ulugbek",3],["ulugbek",4]],D({
 "«Shohrux xonadonida o‘g‘il tug‘ildi!»":"«В семье Шахруха родился сын!»","Mordin qal’asi":"Крепость Мардин","1394 · qamal to‘xtatildi":"1394 · осада прекращена","Xushxabar":"Радостная весть",
 "31 metr · Ko‘hak tepaligi":"31 метр · холм Кохак","«Naqshi jahon»":"«Образ мира»","Rasadxona · 1428–1429":"Обсерватория · 1428–1429",
 "Ulug‘bek":"Улугбек","1018 yulduz — «Zij»":"1018 звёзд — «Зидж»","Sekstant va yulduzlar":"Секстант и звёзды",
 "kun":"дней","soat":"часов","daqiqa":"минут","soniya":"секунд","Xato — atigi 25 soniya!":"Ошибка — всего 25 секунд!","Bir yil davomiyligi":"Продолжительность года",
 "Ali Qushchi · 1473":"Али Кушчи · 1473","Jon Grivs · 1638":"Джон Гривс · 1638","«Zij» dunyo bo‘ylab":"«Зидж» по всему миру","Samarqanddan Oksfordgacha":"От Самарканда до Оксфорда"}));

reuse("t5navoi",[["navoiy8",0],["navoiy8",1],["navoiy8",2],["navoiy8",3],["navoiy8",4]],D({
 "1441-yil 9-fevral · Hirot":"9 февраля 1441 года · Герат","Navoiy tavalludi":"Рождение Навои","Navoiy":"Навои","Husayn Mirzo":"Хусейн Байкара","«Hiloliya»":"«Хилолия»","Muhrdor · 1469":"Хранитель печати · 1469",
 "Madrasa, xonaqoh, kanallar":"Медресе, библиотеки, каналы","Vazir Navoiy bunyodkorligi":"Созидатель Навои","Shoh — jilovdor, shoir — otda":"Шах ведёт коня под уздцы, поэт — в седле","Tarixda bunday hol ko‘rilmagan":"Такого история не знала","«Jilovdor podshoh»":"Почёт поэту",
 "Navoiyga haykallar":"Памятники Навои","Jahon e’tirofi":"Признание всего мира"}));

reuse("t5jadid",[["jadid",0],["jadid",2],["jadid",1],["jadid",3],["jadid",4]],D({
 "domla":"домла","Yillab o‘qiydi…":"Учатся годами…","…ammo savod chiqmaydi":"…но читать так и не умеют","Eski usul maktabi":"Школа старого метода",
 "Tarjimon":"Тарджиман","Boqchasaroy · 1883":"Бахчисарай · 1883","Ismoil G‘aspirali":"Исмаил Гаспринский","Yangi usul g‘oyasi butun turkiy dunyoga yoyildi":"Идея нового метода охватила весь тюркский мир","«Tarjimon» gazetasi":"Газета «Тарджиман»",
 "Savod":"Грамота","parta · xarita · globus":"парта · карта · глобус","Yangi usul maktabi":"Школа нового метода",
 "Taraqqiy":"Тараккий","gazeta":"газета","teatr":"театр","kutubxona":"библиотека","Millatni uyg‘otish":"Пробудить народ",
 "Ilm — taraqqiyot va ozodlik kaliti":"Знание — ключ к прогрессу и свободе","Jadidlar shiori":"Девиз джадидов"}));

reuse("t5spitamen",[["aleksandr",0],["aleksandr",1],["aleksandr",2],["aleksandr",3]],D({
 "Pella":"Пелла","Aleksandriya":"Александрия","Bobil":"Вавилон","Persepol":"Персеполь","Maroqanda":"Мараканда","Esxata":"Эсхата","mil. avv. 334–323":"334–323 до н.э.","Aleksandrning Sharqqa yurishi":"Поход Александра на Восток",
 "Baqtra":"Бактры","Kiropol":"Кирополь","Nautaka":"Наутака","SUG‘DIYONA":"СОГДИАНА","mil. avv. 329":"329 до н.э.","Sug‘diyona va Baqtriya":"Согдиана и Бактрия",
 "Spitaman pistirmasi!":"Засада Спитамена!","Politimet (Zarafshon) bo‘yida":"На берегу Политимета (Зеравшана)",
 "Spitaman":"Спитамен","3 yillik kurash · mil. avv. 329–327":"Три года борьбы за свободу","Sug‘diylarning qahramonona kurashi":"Героическая борьба согдийцев"}));

reuse("t5jaloliddin",[["mogul8",0],["mogul8",4],["jaloliddin",1],["jaloliddin",3],["jaloliddin",4]],D({
 "XORAZMSHOHLAR DAVLATI":"ГОСУДАРСТВО ХОРЕЗМШАХОВ","O‘tror":"Отрар","Jand":"Дженд","Xo‘jand":"Ходжент","1219 · 200 ming":"1219 · 200 тысяч","Chingizxon yurishi":"Поход Чингисхана",
 "«Yo Vatan, yo sharofatli o‘lim!»":"«Родина или славная смерть!»","Urganch · Najmiddin Kubro":"Ургенч · Наджмиддин Кубро",
 "Parvon":"Парвон","Shiki Xutuxu · 45 ming":"Шики-Хутуху · 45 тысяч","G‘ALABA":"ПОБЕДА","Parvon jangi":"Битва при Парвоне",
 "Jaloliddin":"Джалалиддин","mo‘g‘ullar (3 baravar ko‘p)":"монголы (в несколько раз больше)","tog‘":"горы","Sind":"Синд","10 minglik keshik jangni hal qildi":"Исход боя решил засадный отряд","Sind jangi: yarim oy safi":"Битва на Синде · 1221",
 "Chingizxon":"Чингисхан","18–20 metrli jarlikdan!":"С высокого обрыва — в бурную реку!","«Otaning faqat shunday o‘g‘li bo‘lishi lozim!»":"«Каждый отец мечтал бы о таком сыне!»","Sind daryosiga sakrash":"Прыжок в реку Синд"}));

reuse("t5temur",[["oqsaroy",0],["oqsaroy",1],["anqara",0],["anqara",3],["anqara",4]],D({
 "1380-yil bahori · Kesh":"Весна 1380 года · Кеш (Шахрисабз)","Xorazm, Tabriz, Isfahon ustalari":"Мастера из Хорезма, Тебриза, Исфахана","Qurilish boshlandi":"Строится Аксарай",
 "40 m":"40 м","(jami 70 m+)":"(всего более 70 м)","tomda hovuz va sharshara":"на крыше — бассейн и водопад","Ulkan peshtoq":"Огромный портал",
 "Dubulg‘a kiygan ayollar":"Женщины в шлемах","Tunda — daryodan o‘tish":"Ночная переправа через реку","1395 · Terek":"1395 · Терек",
 "USMONIYLAR":"ОСМАНЫ","1402-yil 20-iyul":"1402 год","Ikkala qanot qurshovda":"Оба фланга окружены","Anqara jangi":"Битва при Анкаре",
 "Amir Temur":"Амир Темур","Boyazid":"Баязид","«Ilkini yechib, hurmat bila keltursunlar!»":"«Развяжите ему руки и приведите с почётом!»","Yevropa xaloskori":"Освободитель Европы","Asir sultonga hurmat":"Почёт пленному султану"}));

reuse("t5mustamlaka",[["toshkent1865",0],["toshkent1865",3],["andijon1898",3],["qatagon",3],["qatagon",4]],D({
 "QO‘QON XONLIGI":"КОКАНДСКОЕ ХАНСТВО","ROSSIYA IMPERIYASI":"РОССИЙСКАЯ ИМПЕРИЯ","Rossiya janubga yuradi":"Россия идёт на юг",
 "Chirchiq to‘g‘oni buzildi":"Плотина на Чирчике разрушена","Shahar suvsiz!":"Город без воды!","ko‘cha janglari":"уличные бои","1865 · Suvsiz qolgan shahar":"1865 · Падение Ташкента",
 "Dukchi eshon":"Мухаммадали (Дукчи) Ишан","1898 · Andijon kazarmasiga hujum":"1898 · Андижанское восстание","Andijon qo‘zg‘oloni":"Андижанское восстание",
 "Abdulla Qodiriy":"Абдулла Кадыри","Cho‘lpon":"Чулпан","Fitrat":"Фитрат","1938-yil 4-oktyabr":"1938 год","Uch yorqin yulduz":"Жертвы репрессий",
 "2000-yil 12-may · Bo‘zsuv bo‘yi":"2000 год · берег Бозсу","«Shahidlar xotirasi»":"«Памяти жертв репрессий»","Nomlar oqlandi":"Имена героев восстановлены"}));

reuse("t5ww2",[["urush1941",0],["urush1941",1],["urush1941",2],["urush1941",3],["urush1941",4]],D({
 "1941-yil 23-iyun · Toshkent mitingi":"Июнь 1941 года · митинг в Ташкенте","Urush boshlandi":"Война началась",
 "Har uch kishidan biri frontga":"Сыновья уходят на фронт","≈ 2 million o‘zbekistonlik":"более 1,5 млн воинов","Vokzalda xayrlashuv":"Прощание на вокзале",
 "1,5 million evakuatsiya qilingan":"более 1 млн эвакуированных","151 zavod ko‘chirib keltirildi":"более 100 заводов","G‘arbdan poyezdlar":"Поезда с запада",
 "Kuniga 11 soat · reja 350–470%":"По 11 часов в день","Ayollar va o‘smirlar dastgoh yonida":"Женщины и подростки у станков","«Frontchasiga ishlash»":"«Всё для фронта!»",
 "Shoahmad":"Шоахмад","Bahri opa":"Бахри-опа","14 yetim — bir oila":"16 детей — одна семья","Bag‘rikenglik":"Щедрость"}));

reuse("t5mustaqil",[["mustaqillik",1],["mustaqillik",2],["mustaqillik",4],["gazeta",2],["gazeta",3]],D({
 "Ona":"Родной","tilim":"язык","1989-yil 21-oktyabr":"21 октября 1989 года","O‘zbek tili — davlat tili":"Узбекский язык — государственный","Davlat tili":"Государственный язык",
 "1990-yil 20-iyun":"20 июня 1990 года","Mustaqillik Deklaratsiyasi qabul qilindi":"Принята Декларация о суверенитете","Oliy Sovet sessiyasi":"Сессия Верховного Совета",
 "1991-yil 31-avgust":"31 августа 1991 года","O‘ZBEKISTON — MUSTAQIL!":"УЗБЕКИСТАН — НЕЗАВИСИМ!","Mustaqillik e’lon qilindi":"Провозглашена независимость",
 "Tarixiy kun":"Исторический день","1991-yil 1-sentyabr":"1 сентября 1991 года","Maxsus son":"Специальный выпуск","BAYRAM VA DAM OLISH KUNI":"ПРАЗДНИК И ДЕНЬ ОТДЫХА","1-SENTYABR — MUSTAQILLIK KUNI":"1 СЕНТЯБРЯ — ДЕНЬ НЕЗАВИСИМОСТИ",
 "1991–1992-yillar":"1991–1992 годы","DAVLAT RAMZLARI":"ГОСУДАРСТВЕННЫЕ СИМВОЛЫ","BAYROQ":"ФЛАГ","GERB":"ГЕРБ","MADHIYA":"ГИМН","Madhiya: so‘zi — Abdulla Oripov, musiqasi — Mutal Burhonov":"Гимн: слова — Абдулла Арипов, музыка — Мутал Бурханов"}));

/* ---------- Тумарис и Ширак (тема 29): собственный мультфильм ---------- */
(function(){var N=F._m8,M=F._m7;if(!N||!M)return;
 var A=N.A,SK=N.SK,T=N.T,d=N.d,ground=N.ground,sun=N.sun,stars=N.stars,moon=N.moon,warrior=N.warrior,horseman=N.horseman,tent=N.tent,fire=N.fire,smoke=N.smoke,arrowsRain=N.arrowsRain,person=M.person,banner=M.banner;
 var PER="#6a4a8a",MAS="#b5541e",GOLD="#e9b949",INK="#3b2414";
 function river(y){return '<path d="M0 '+y+'q400-40 800 0t800 0v120q-400 40-800 0t-800 0z" fill="#3f86b8"/><path d="M0 '+(y+40)+'q400-30 800 0t800 0" stroke="#9fd0ee" stroke-width="6" fill="none" opacity=".6"/>'}
 function dunes(){return '<path d="M0 600q220-90 460-20t520-40 620 30v330H0z" fill="#e2b46a"/><path d="M0 720q300-70 640-10t960-30v220H0z" fill="#cf9a4e"/>'}
 F.t5tumaris=function(host,fd){var i,S=[
  {svg:A(SK("#8fb6d6","#f3e2b8")+sun(1330,170,56)+ground(560,"#b9a56a","#9a8a52")+river(600)+'<path d="M0 760h1600v140H0z" fill="#a8935a"/>'+
    [0,1,2,3,4,5].map(function(k){return warrior(150+k*120,560,.55,PER,"#c9b27a",0,.2+k*.12,"spear")}).join("")+
    [0,1,2].map(function(k){return '<g '+d(1+k*.3)+'><path d="M'+(700+k*230)+' 660h150l-24 30h-102z" fill="#7a4a2a"/></g>'+warrior(770+k*230,664,.42,PER,"#c9b27a",0,1.1+k*.3,"spear")}).join("")+
    T(800,250,"530 год до н.э.",48,INK,1)+T(800,320,"Персидский царь Кир II переходит Амударью",34,INK,1.5),"Поход Кира II")},
  {svg:A(SK("#2a2440","#5a4a6a")+stars(40,300)+moon(1300,170,44)+ground(640,"#6a5a4a","#4a3a2e")+tent(420,660,1.2,"#8a6a9a",.2)+tent(1150,660,1,"#8a6a9a",.4)+fire(240,720,.9)+
    warrior(620,760,.8,PER,"#c9b27a",0,.6,"spear")+warrior(980,760,.8,PER,"#c9b27a",1,.6,"spear")+person(800,650,.9,MAS,"#e9b949",1)+
    '<path '+d(1.3)+' d="M760 640q40 20 80 0" stroke="#d8c8a0" stroke-width="6" fill="none"/>'+
    T(800,190,"Хитрость персов",46,"#ffe6b0",1)+T(800,860,"Сын царицы Спарганис попадает в плен",32,"#ffe6b0",1.6),"Спарганис")},
  {svg:A(SK("#d98a4a","#fbe0a0")+sun(1420,190,64)+ground(620,"#b9a56a","#9a8a52")+banner(1180,620,MAS,1)+banner(1420,620,MAS,1)+
    [0,1,2,3].map(function(k){return horseman(980+k*130,830+(k%2)*24,.6,["#5a3a24","#8a6a44"][k%2],MAS,"#c9a24a",1,.3+k*.15)}).join("")+
    '<g '+d(.2)+'>'+horseman(640,830,1.05,"#f3efe6",GOLD,"#e9b949",1,0)+'</g>'+
    T(800,250,"Царица массагетов Тумарис",46,INK,1)+T(800,320,"«Возвращайся на родину, Кир!»",36,"#7a1a12",1.6),"Царица Тумарис")},
  {svg:A(SK("#8a5a3a","#e8b880")+ground(600,"#a89a6a","#8a7a4a")+smoke(1260,330,1.4,.2)+smoke(300,360,1.1,.5)+arrowsRain(200,260,1400,560,18,INK)+
    [0,1,2].map(function(k){return horseman(250+k*170,820+(k%2)*30,.75,"#5a3a24",MAS,"#c9a24a",0,.2+k*.15)}).join("")+
    [0,1,2,3].map(function(k){return warrior(1000+k*140,820+(k%2)*24,.7,PER,"#c9b27a",1,.3+k*.12,"spear")}).join("")+
    T(800,220,"Великая битва",50,INK,1)+T(800,290,"Войско массагетов побеждает, Кир II погибает",34,INK,1.6),"Победа массагетов")},
  {svg:A(SK("#f0b060","#fff0c0")+sun(1300,190,80)+dunes()+
    person(380,620,1,"#8a6a44","#5a3a24",.2)+[0,1,2,3,4].map(function(k){return warrior(560+k*150,780+(k%2)*20,.6,PER,"#c9b27a",0,.4+k*.15,"spear")}).join("")+
    T(800,250,"Подвиг пастуха Ширака",48,INK,1)+T(800,320,"Ширак заводит войско Дария I в безводную пустыню",32,INK,1.6),"Ширак спасает народ")}
 ];return F._player(host,S,fd,"t5tumaris")}})();
})();
