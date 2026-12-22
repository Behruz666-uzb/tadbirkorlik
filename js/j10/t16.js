/* Jahon tarixi 10 · 16-mavzu: SSSR va Sharqiy Yevropa mamlakatlari rivojlanishining asosiy yo‘nalishlari (darslik, 91–94-betlar) */
(function(){
PH.add({n:16,page:91,title:"SSSR va Sharqiy Yevropa mamlakatlari rivojlanishining asosiy yo‘nalishlari",video:"https://www.youtube.com/watch?v=GQwRoENf6a4",videoNote:"Video rus tilida.",
hook:{q:"Nima uchun SSSR va AQSh qarama-qarshiligi «sovuq urush» deb ataldi?",
 a:"Chunki ikki blok o‘rtasida <b>ochiq harbiy to‘qnashuv bo‘lmadi</b>, ammo qurollanish poygasi, mafkuraviy kurash va yadro urushi xavfi 40 yildan ortiq davom etdi. Uning ramzi — 106 km uzunlikdagi <b>Berlin devori</b>."},
goals:["Sharqiy Yevropada kommunistik rejimlar o‘rnatilishini tushuntirish","Sovuq urush va harbiy-siyosiy bloklarni bilish","Totalitar sotsializm inqirozining boshlanishini tavsiflash"],
theory:[
 {k:"fact",tag:"1. Sharqiy Yevropa",h:"1945–1948",p:"Fashizm tor-mor qilingach, bu yerda antifashistik koalitsion hukumatlar tuzildi. Sovet qo‘shinlari joylashgan mamlakatlarda <b>1947–1948-yillarda</b> kommunistlarni yoqlamaganlar hukumatdan chiqarildi — <b>satellit davlatlar</b> paydo bo‘ldi."},
 {k:"def",term:"Sovuq urush",d:"SSSR va AQSh boshchiligidagi ikki harbiy-siyosiy blok o‘rtasidagi ochiq urushga aylanmagan global qarama-qarshilik.",p:"Atama 1945–1947-yillarda matbuotda paydo bo‘ldi. Bo‘linish 1980-yillar oxirigacha davom etdi."},
 {k:"cases",tag:"2. Ikki blok",h:"Iqtisodiy va harbiy ittifoqlar",items:[["1947","AQShning «Marshall rejasi»",""],["1949-yil yanvar","O‘zaro Iqtisodiy Yordam Kengashi (O‘IYK)",""],["1949-yil aprel","NATO (Shimoliy Atlantika Shartnomasi Tashkiloti)",""],["1955","Varshava Shartnomasi Tashkiloti",""]]},
 {k:"fact",tag:"3. Sovuq urush ramzlari",h:"Devor va raketalar",p:"<b>Berlin devori</b> — balandligi 3,6 m, uzunligi 106 km, 302 qo‘riqchi minorali beton panjara. <b>1962-yilgi Karib inqirozi</b>: Kubaga sovet raketalari joylashtirilishi dunyoni yadro urushi yoqasiga keltirdi."},
 {k:"fact",tag:"4. Stalinizm fosh etildi",h:"1956-yil fevral",p:"KPSS XX syezdida <b>Nikita Xrushchyov</b> Stalin davridagi shaxsga sig‘inishni qoraladi. Bu sovet totalitar davlatini anglashni va xalqaro kommunistik harakat inqirozini boshlab berdi."},
 {k:"fact",tag:"5. Inqiroz",h:"Oshkoralik",p:"Qayta qurish yillaridagi <b>oshkoralik</b> stalinizm jinoyatlarini ochib tashladi. Ilg‘or ziyolilar tuzumni isloh qilish emas, undan <b>voz kechish</b> kerakligini angladi; bu butun dunyoda kommunistik mafkura inqiroziga olib keldi."},
 {k:"list",nb:1,tag:"6. Xulosa",h:"Eslab qoling",items:["1947–1948 — Sharqiy Yevropada kommunistik rejimlar o‘rnatildi.","1947 — Marshall rejasi; 1949 — O‘IYK va NATO; 1955 — Varshava Shartnomasi.","1956 — XX syezd, shaxsga sig‘inish qoralandi.","1962 — Karib inqirozi.","Berlin devori — sovuq urush ramzi."]}
],
sims:[{type:"timeline",title:"Sovuq urush",task:"Voqealarni oching va «Sanani top» bilan sinang.",
  events:[["1947","Marshall rejasi","AQSh yordami."],["1947–1948","Satellitlar","Kommunistik hukumatlar."],["1949-yil aprel","NATO","G‘arb ittifoqi.","key"],["1955","Varshava Shartnomasi","Sharq ittifoqi.","key"],["1956-yil fevral","XX syezd","Stalin qoralandi."],["1961","Berlin devori","Temir parda ramzi."],["1962","Karib inqirozi","Yadro urushi yoqasi.","key"]]},
 {type:"cards",title:"Ikki dunyo",task:"Solishtiring.",cols:2,
  items:[["G‘arb bloki (AQSh)","NATO, Marshall rejasi.","Bozor iqtisodiyoti, ko‘ppartiyaviylik.","🗽"],["Sharq bloki (SSSR)","Varshava Shartnomasi, O‘IYK.","Rejali iqtisod, yagona kommunistik partiya.","☭"]]}],
problems:[
 {tag:"1-savol",text:"Berlin devori 106 km bo‘lib, unda 302 minora bo‘lgan. O‘rtacha har necha metrda bitta minora?",v:{},given:["106 km","302"],find:"Masofa",steps:["106 000 m : 302 ≈ 351 m."],answer:"≈350 m"},
 {tag:"2-savol",text:"Nima uchun sovuq urush «issiq» urushga aylanmadi?",v:{},given:[],find:"?",steps:["Ikkala tomonda ham yadro quroli bor edi.","Yadro urushida g‘olib bo‘lmasligi tushunilgan.","Shuning uchun kurash qurollanish va mafkura sohasida kechdi."],answer:"Yadro qurolining o‘zaro qo‘rqitish ta’siri tufayli"},
 {tag:"3-savol",text:"XX syezd nima uchun muhim burilish edi?",v:{},given:[],find:"?",steps:["Birinchi marta Stalin jinoyatlari rasman tan olindi.","Tuzumning xatosiz emasligi ko‘rindi.","Kommunistik harakat inqirozi boshlandi."],answer:"Totalitarizm jinoyatlari ochiq tan olingani uchun"}
],
games:[
 {type:"bins",title:"Qaysi blok?",bins:[["G‘arb","#2f6fb0"],["Sharq","#b5302a"]],items:[["NATO",0,""],["Varshava Shartnomasi",1,""],["Marshall rejasi",0,""],["O‘IYK",1,""],["AQSh",0,""],["Polsha (1950-yillarda)",1,""]]},
 {type:"order",title:"Ketma-ketlik",rounds:[{q:"Tartiblang",items:["Marshall rejasi","NATO tuzildi","Varshava Shartnomasi","XX syezd","Karib inqirozi"],why:"1947 → 1949 → 1955 → 1956 → 1962"}]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["NATO 1949-yilda tuzilgan.",true,""],["Varshava Shartnomasi NATOdan oldin tuzilgan.",false,"1955-yilda, NATOga javoban"],["XX syezdda Xrushchyov shaxsga sig‘inishni qoraladi.",true,""]]}
],
test:[
 ["NATO qachon tuzildi?",["1949-yil aprelda","1955-yilda","1945-yilda","1962-yilda"],""],
 ["Varshava Shartnomasi Tashkiloti qachon tuzildi?",["1955-yilda","1949-yilda","1947-yilda","1961-yilda"],""],
 ["O‘zaro Iqtisodiy Yordam Kengashi qachon tuzildi?",["1949-yil yanvarda","1947-yilda","1955-yilda","1991-yilda"],""],
 ["Shaxsga sig‘inishni qoralagan rahbar:",["Nikita Xrushchyov","Leonid Brejnev","Iosif Stalin","Mixail Gorbachyov"],""],
 ["Karib inqirozi qachon bo‘ldi?",["1962-yilda","1956-yilda","1949-yilda","1968-yilda"],""],
 ["Berlin devorining uzunligi:",["106 km","3,6 km","302 km","1000 km"],""]
],
film:{art:"sovuq",scenes:[{cap:["1945-yil. G‘alabadan keyin ittifoqchilar ikki lagerga bo‘lindi: G‘arbda <b>AQSh</b>, Sharqda <b>SSSR</b>."]},{cap:["Yevropa bo‘ylab «<b>temir parda</b>» tushdi. Sharqiy Yevropada kommunistik hukumatlar o‘rnatildi."]},{cap:["Ikki blok: 1949-yil <b>NATO</b>, 1955-yil <b>Varshava Shartnomasi</b>. Qurollanish poygasi boshlandi."]},{cap:["1961-yil. Berlinni 106 km uzunlikdagi <b>beton devor</b> ikkiga bo‘ldi."]},{cap:["1962-yil. Kubadagi sovet raketalari — <b>Karib inqirozi</b>. Dunyo yadro urushi yoqasida turdi."]}]}
});
})();
