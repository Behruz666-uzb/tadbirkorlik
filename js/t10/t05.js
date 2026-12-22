/* O‘zbekiston tarixi 10 · 5-mavzu: Turkiston o‘lkasida siyosiy-ma’muriy boshqaruv tizimi (darslik, 33–38-betlar) */
(function(){
PH.add({n:5,page:33,title:"Turkiston o‘lkasida siyosiy-ma’muriy boshqaruv tizimi",video:"https://www.youtube.com/watch?v=sEl3U5ZPkZE",
hook:{q:"1877-yilda Toshkent Dumasida 80 ming mahalliy aholidan nechta, 3900 kishilik Yangi shahardan nechta deputat bo‘lgan?",
 a:"Mahalliy aholidan — atigi <b>21 nafar</b>, asosan ruslar yashagan Yangi shahardan esa <b>48 nafar</b>. Bu raqamlar mustamlakachilik boshqaruvining <b>adolatsiz</b> mohiyatini yaqqol ko‘rsatadi."},
goals:["Turkiston o‘lkasining ma’muriy-hududiy bo‘linishini bilish","«Harbiy-xalq boshqaruvi» va quyi boshqaruv tizimini tushuntirish","Ko‘chirish siyosati, 1886-yilgi «Nizom» va vaqf siyosatini baholash"],
theory:[
 {k:"def",term:"Harbiy-xalq boshqaruvi",d:"Harbiy va fuqarolik hokimiyatini harbiy zobitlar qo‘lida birlashtirgan mustamlaka boshqaruv tizimi.",p:"1865-yilgi «Muvaqqat Nizom» bilan joriy qilindi. Bo‘lim boshliqlari bir vaqtda harbiy komendant ham bo‘lib, mahalliy aholi ustidan to‘liq nazoratga ega edi."},
 {k:"cases",tag:"1. Boshqaruv zinapoyasi",h:"Yuqoridan pastga",items:[["General-gubernator","devon — asosiy ijrochi organ",""],["Viloyat","harbiy gubernator",""],["Uyezd","harbiy zobit — uyezd boshlig‘i",""],["Uchastka","uchastka pristavi",""],["Volost, qishloq, ovul","mingboshi, oqsoqol, ovul boshlig‘i",""]]},
 {k:"fact",tag:"2. Quyi boshqaruv",h:"Mahalliy vakillar",p:"1867-yilgi Nizom loyihasiga ko‘ra o‘troq aholi <b>oqsoqolliklarga</b> (100–200 xonadon), chorvadorlar <b>volost</b> (1000–2000 o‘tov) va ovullarga birlashtirildi. Volost boshlig‘i (mingboshi), oqsoqol, qozi, biy, mirob, ellikboshi kabi lavozimlarda mahalliy aholi ishladi — ammo yuqori organlar nazorati ostida."},
 {k:"fact",tag:"3. Ko‘chirish siyosati",h:"Ruslashtirish",p:"Imperiyaning markazidan aholi ko‘chirib keltirildi: ular yer, uy, kredit oldi, <b>5 yil soliqdan ozod</b>, keyingi 5 yil yarim soliq to‘ladi. Maqsad — mustamlakachilikka <b>tayanch kuch</b> yaratish va mahalliy aholini ruslashtirish. 1880–1890-yillarda ko‘plab pravoslav jamoalari va cherkovlar paydo bo‘ldi."},
 {k:"fact",tag:"4. Toshkent Dumasi",h:"1877-yil «Shahar nizomi»",p:"Shahar boshqaruvi Dumaga o‘tdi: a’zolarning 1/3 qismi Eski shahardan, 2/3 qismi Yangi shahardan saylangan. 80 ming mahalliy aholidan <b>21</b>, 3900 kishilik Yangi shahardan <b>48</b> deputat. Duma rahbarini harbiy vazir tasdiqlagan."},
 {k:"fact",tag:"5. 1886-yil Nizomi",h:"Aleksandr III",p:"Yangi «Turkiston o‘lkasini boshqarish haqidagi Nizom» tasdiqlandi: Zarafshon okrugi <b>Samarqand viloyatiga</b> aylantirildi, Qurama uyezdi Toshkent uyezdi deb ataldi, general-gubernator <b>Kengashi</b> tuzildi. Bo‘sh davlat yerlariga rus aholisini joylashtirish qat’iy belgilandi."},
 {k:"fact",tag:"6. Buxoro va vaqf",h:"Nazorat kuchaydi",p:"<b>1885-yildan</b> Buxoroda Rossiya imperatorining <b>siyosiy agentligi</b> ishladi — usiz amir mustaqil siyosat yurita olmadi. Vaqf hujjatlarini tasdiqlash general-gubernator ruxsatiga o‘tdi; natijada masjid, madrasa va maktablarning moddiy ahvoli yomonlashdi."},
 {k:"list",nb:1,tag:"7. Xulosa",h:"Eslab qoling",items:["1865 — «Muvaqqat Nizom»: harbiy-xalq boshqaruvi.","Boshqaruv: general-gubernator → viloyat → uyezd → uchastka → volost.","Quyi boshqaruvda mahalliy aholi vakillari saqlab qolindi.","1877 — Toshkent Dumasi: 21 mahalliy, 48 rus deputat.","1886 — yangi Nizom; 1885 — Buxoroda siyosiy agentlik."]}
],
sims:[{type:"bars",title:"Toshkent Dumasi (1877)",task:"Aholi va deputatlar sonini solishtiring.",sets:[["Deputatlar soni","nafar",[["Eski shahar (80 ming aholi)",21],["Yangi shahar (3900 aholi)",48]],"Kam sonli rus aholisi Dumada ikki baravar ko‘p o‘rin olgan."]]},
 {type:"timeline",title:"Boshqaruv hujjatlari",task:"Voqealarni oching.",
  events:[["1865","Muvaqqat Nizom","Turkiston viloyati boshqaruvi.","key"],["1867","Nizom loyihasi","General-gubernatorlik boshqaruvi."],["1877","Shahar nizomi","Toshkent Dumasi."],["1885","Siyosiy agentlik","Buxoroda tashkil etildi."],["1886","Yangi Nizom","Aleksandr III tasdiqladi.","key"]]}],
problems:[
 {tag:"1-savol",text:"Eski shaharda bir deputatga necha kishi, Yangi shaharda necha kishi to‘g‘ri kelgan?",v:{},given:["80 000 / 21","3 900 / 48"],find:"Nisbat",steps:["80 000 : 21 ≈ 3 810 kishi.","3 900 : 48 ≈ 81 kishi.","Mahalliy aholi vakilligi ≈47 marta kam bo‘lgan."],answer:"≈3810 va ≈81 kishi"},
 {tag:"2-savol",text:"Nima uchun Rossiya hukumati quyi boshqaruvda mahalliy aholi vakillarini saqlab qoldi?",v:{},given:[],find:"?",steps:["Rus amaldorlari mahalliy til va urf-odatlarni bilmas edi.","Soliqlarni yig‘ish va tartibni saqlash mahalliy vakillar orqali osonroq edi.","Ammo ular yuqori rus organlari nazoratida bo‘lgan."],answer:"Boshqaruvni osonlashtirish va arzonlashtirish uchun"},
 {tag:"3-savol",text:"Ko‘chirib keltirilganlarga berilgan imtiyozlar mahalliy aholiga qanday ta’sir qildi?",v:{},given:[],find:"?",steps:["Yaxshi yerlar ko‘chib kelganlarga berildi.","Soliq yuki mahalliy aholi zimmasida qoldi.","Bu norozilik va ziddiyatlarni kuchaytirdi."],answer:"Yer va soliq bo‘yicha adolatsizlik kuchaydi"}
],
games:[
 {type:"order",title:"Boshqaruv zinapoyasi",rounds:[{q:"Yuqoridan pastga tartiblang",items:["General-gubernator","Harbiy gubernator (viloyat)","Uyezd boshlig‘i","Uchastka pristavi","Volost boshlig‘i (mingboshi)"],why:"O‘lka → viloyat → uyezd → uchastka → volost"}]},
 {type:"match",title:"Atama va ma’nosi",pairs:[["Uyezd","Tumanga teng ma’muriy birlik"],["Volost","Bir necha qishloq yoki ovuldan iborat birlik"],["Pristav","Aholi yashash joyi nazoratchisi"],["Duma","Shahar boshqaruv organi"],["Vaqf","Diniy muassasalar mulki"]]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["Ko‘chib kelganlar 5 yil soliqdan ozod qilingan.",true,""],["1886-yilgi Nizomni Aleksandr II tasdiqlagan.",false,"Aleksandr III"],["Buxoroda siyosiy agentlik 1885-yildan ishlagan.",true,""]]}
],
test:[
 ["Turkiston viloyatini boshqarish haqidagi Muvaqqat Nizom qachon tasdiqlangan?",["1865-yilda","1867-yilda","1877-yilda","1886-yilda"],""],
 ["Uchastkalarni kim boshqargan?",["Uchastka pristavi","Mingboshi","Harbiy gubernator","Qozi"],""],
 ["Toshkentda «Shahar nizomi» qachon joriy etildi?",["1877-yilda","1865-yilda","1886-yilda","1867-yilda"],""],
 ["1886-yilgi Nizomga ko‘ra Zarafshon okrugi nimaga aylantirildi?",["Samarqand viloyatiga","Farg‘ona viloyatiga","Toshkent uyezdiga","Yettisuv viloyatiga"],""],
 ["Ko‘chirib keltirilganlar necha yil soliqdan to‘liq ozod qilingan?",["5 yil","10 yil","2 yil","20 yil"],""],
 ["Buxoroda Rossiya imperatorining siyosiy agentligi qachon tashkil etildi?",["1885-yilda","1868-yilda","1873-yilda","1886-yilda"],""]
]});
})();
