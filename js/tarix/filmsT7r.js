/* =========================================================
   «История Узбекистана», 7 класс (на русском языке) — мультфильмы.
   Сцены — из films7.js, все надписи внутри кадров переведены на русский.
   filmsT5r.js dan keyin yuklanadi (F._reuse).
   ========================================================= */
(function(){
"use strict";
var F=PH.FILMS;if(!F||!F._reuse)return;
var C={},k,W={"Poykent":"Пайкенд","Varaxsha":"Варахша","Panjikent":"Пенджикент","Konstantinopol":"Константинополь","Suyob":"Суяб","Chan‘an":"Чанъань","Dunxuan":"Дуньхуан","Ktesifon":"Ктесифон","Termiz":"Термез","Gurganj":"Гургандж","Taroz":"Тараз","Nishopur":"Нишапур","Ray":"Рей","Kirmon":"Керман","Hamadon":"Хамадан","Bag‘dod":"Багдад","Hulvon":"Хулван","Axsikent":"Ахсикет"};
for(k in F._ruCity)C[k]=F._ruCity[k];for(k in W)C[k]=W[k];
function D(o){var r={},k;for(k in C)r[k]=C[k];for(k in o)r[k]=o[k];return r}
function all(n,c){for(var a=[],i=0;i<c;i++)a.push([n,i]);return a}
var EFT={"EFTALIYLAR":"ЭФТАЛИТЫ","SOSONIYLAR":"САСАНИДЫ","V asr · Eftaliylar":"V век · Эфталиты","Oltoy":"Алтай","Bumin xoqon":"Бумин-каган","Eftaliylar":"Эфталиты","VI asr o‘rtasi · Turk xoqonligi":"Середина VI века · Тюркский каганат","Turklar":"Тюрки","Sosoniylar":"Сасаниды","Eftaliylar qulashi":"Падение эфталитов","Ikki tomonlama zarba":"Удар с двух сторон","TURK XOQONLIGI":"ТЮРКСКИЙ КАГАНАТ","568–569: Vizantiyaga elchilik":"568–569: посольство в Византию","Ipak yo‘li xoqonlik nazoratida":"Каганат контролирует Шёлковый путь","G‘ARBIY":"ЗАПАДНЫЙ","SHARQIY":"ВОСТОЧНЫЙ","VI asr 80-yillari oxiri · Bo‘linish":"Конец 80-х годов VI века · Раскол"};
var SILK={"Buyuk Ipak yo‘li":"Великий шёлковый путь","SUG‘DIYONA":"СОГДИАНА","Sug‘d — yo‘l markazida":"Согд — в центре пути","Karvon yo‘lda":"Караван в пути","Ipak":"Шёлк","Xitoydan":"из Китая","Shisha":"Стекло","G‘arbdan":"с Запада","Ot":"Кони","Farg‘onadan":"из Ферганы","Qog‘oz":"Бумага","Samarqanddan":"из Самарканда","Ziravor":"Пряности","Hindistondan":"из Индии","Kumush":"Серебро","Iloqdan":"из Илака","Nimalar tashilgan?":"Что везли караваны?","Afrosiyob devoriy suratlari":"Росписи Афросиаба","elchilar Samarqand hukmdori huzurida · VII asr":"послы у правителя Самарканда · VII век","Afrosiyob, Samarqand":"Афросиаб, Самарканд"};
var PAP={"Tan imperiyasi":"Империя Тан","Arablar va turonliklar":"Арабы и туранцы","751-yil iyul · Talas":"Июль 751 года · Талас","Qarluqlar orqadan zarba berdi!":"Карлуки ударили в тыл!","Tan qo‘shini":"Войско Тан","5 kunlik jang":"Битва длилась 5 дней","Tut po‘stlog‘i":"Кора тутовника","Qaynatish":"Варка","Qolipda yoyish":"Отливка в форме","Quritish":"Сушка","Samarqand qog‘ozi qanday tayyorlangan":"Как делали самаркандскую бумагу","Sulton":"Султанская","Shoyi":"Шелковистая","Miri Ibrohimiy":"Мири Ибрагими","Nimkanop":"Нимканоп","Qog‘oz turlari":"Виды бумаги"};
var SOM={"Nuh":"Нух","Ahmad":"Ахмад","Yahyo":"Яхья","Ilyos":"Ильяс","Somonxudot nabiralari":"Внуки Саманхудата","MOVAROUNNAHR":"МАВЕРАННАХР","poytaxt":"столица","892-yil · Ismoil Somoniy":"892 год · Исмаил Самани","Amr ibn Lays yengildi · Xuroson qo‘shildi":"Амр ибн Лейс разбит · Хорасан присоединён","Somoniylar davlati":"Государство Саманидов","Somoniylar maqbarasi · Buxoro":"Мавзолей Саманидов · Бухара","QORAXONIYLAR":"КАРАХАНИДЫ","G‘AZNAVIYLAR":"ГАЗНЕВИДЫ","X asr oxiri · Ikki yangi davlat":"Конец X века · Два новых государства"};
var R=F._reuse;
R("r7xoqonlik",all("xoqonlik",5),D(EFT));
R("r7ipakyoli",all("ipakyoli",5),D(SILK));
R("r7talas",all("talas",4),D(PAP));
R("r7somoniylar",all("somoniylar",5),D(SOM));
R("r7arablar",all("arablar",5),D({"ARAB XALIFALIGI":"АРАБСКИЙ ХАЛИФАТ","651 · Xuroson":"651 · Хорасан","651-yil · Marv":"651 год · Мерв","673 · Amudaryodan o‘tish":"673 · переход Амударьи","Ilk yurishlar":"Первые походы","Qutayba ibn Muslim · 705–715":"Кутейба ибн Муслим · 705–715","Movarounnahr bosib olindi":"Мавераннахр завоёван","Mug‘ tog‘i":"Гора Муг","G‘urak va Divashtich":"Гурек и Диваштич","720-yil · Sug‘d qo‘zg‘oloni":"720 год · Восстание в Согде","Xiroj":"Харадж","Jiz’ya":"Джизья","Yangi soliqlar":"Новые налоги"}));
R("r7xorazmshoh",all("xorazmshoh",5),D({"XORAZM":"ХОРЕЗМ","~1077 · Anushtegin":"~1077 · Ануштегин","Anushteginiylar":"Ануштегиниды","Otsiz · mustaqillikka intilish":"Атсыз · борьба за независимость","Otsiz":"Атсыз","Takash · 1172–1200":"Текеш · 1172–1200","Takash":"Текеш","XORAZMSHOHLAR SALTANATI":"ДЕРЖАВА ХОРЕЗМШАХОВ","Orol dengizidan Hind okeanigacha":"От Арала до Индийского океана","Alovuddin Muhammad · 1200–1220":"Ала ад-Дин Мухаммад · 1200–1220","Bag‘dod yurishi":"Поход на Багдад"}));
R("r7allomalar",all("allomalar",5),D({"Al-Xorazmiy · algebra":"Аль-Хорезми · алгебра","Suv baland →":"Вода высокая →","daryo bo‘yi: kam soliq":"у реки: налог меньше","Suv past →":"Вода низкая →","uzoq yerlar: kam soliq":"вдали: налог меньше","Farg‘oniy · «Miqyosi Nil»":"Аль-Фергани · «Микйас ан-Нил»","Beruniy · Yer va Quyosh":"Беруни · Земля и Солнце","«Tib qonunlari» · Avitsenna":"«Канон врачебной науки» · Авиценна","Ibn Sino":"Ибн Сина","Beruniy":"Беруни","Abu Nasr":"Абу Наср","Hammor":"Хаммар","1004 · Gurganj":"1004 · Гургандж","Ma’mun akademiyasi":"Академия Мамуна"}));
R("r7eftal",[["xoqonlik",0],["ipakyoli",1],["ipakyoli",2],["xoqonlik",2]],D(Object.assign({},EFT,SILK)));
R("r7savdo",[["somoniylar",3],["talas",2],["talas",3],["ipakyoli",2],["ipakyoli",3]],D(Object.assign({},SILK,PAP,SOM)));
})();
