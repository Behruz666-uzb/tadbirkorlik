/* Jahon tarixi 10 · 9-mavzu: Birinchi jahon urushining kelib chiqish sabablari va oqibatlari (darslik, 50–55-betlar) */
(function(){
PH.add({n:9,page:50,title:"Birinchi jahon urushining kelib chiqish sabablari va oqibatlari",video:"https://www.youtube.com/watch?v=ci4P8cFuXfs",
hook:{q:"Sarayevoda otilgan bitta o‘q qanday qilib 38 davlatni urushga tortdi?",
 a:"1914-yil 28-iyunda Gavrilo Prinsip <b>Frans Ferdinand</b>ni o‘ldirdi. Avstriya Serbiyaga, Germaniya Rossiya va Fransiyaga urush e’lon qildi, Angliya qo‘shildi. Bloklar tizimi tufayli mahalliy mojaro <b>jahon urushiga</b> aylandi."},
goals:["Urushning sabablari va harbiy-siyosiy bloklarni bilish","Urush boshlanishi va asosiy bosqichlarini tushuntirish","Urush natijalari va oqibatlarini baholash"],
theory:[
 {k:"fact",tag:"1. Sabablar",h:"Dunyoni qayta bo‘lish",p:"Industrial davlatlar notekis rivojlandi: AQSh va Germaniyaning qudrati bilan ularning mustamlakalardagi ulushi o‘rtasida nomutanosiblik paydo bo‘ldi. <b>Dunyoni qayta bo‘lish</b> uchun kurash jahon siyosatining asosiy omiliga aylandi."},
 {k:"cases",tag:"2. Ikki blok",h:"Yevropa bo‘lindi",items:[["Uchlar ittifoqi (1882)","Germaniya, Avstriya-Vengriya, Italiya",""],["Antanta (1904–1907)","Buyuk Britaniya, Fransiya, Rossiya",""]]},
 {k:"fact",tag:"3. Sarayevo",h:"1914-yil 28-iyun",p:"«Mlada Bosna» a’zosi <b>Gavrilo Prinsip</b> Avstriya-Vengriya taxt vorisi <b>Frans Ferdinand</b> va uning xotinini o‘ldirdi. 23-iyulda Serbiyaga ultimatum, <b>28-iyulda</b> urush e’lon qilindi."},
 {k:"fact",tag:"4. Urush kengaydi",h:"1914-yil avgust",p:"Rossiya safarbarlik e’lon qildi. Germaniya 1-avgustda Rossiyaga, 3-avgustda Fransiyaga urush e’lon qildi; 4-avgustda Angliya qo‘shildi. Yaponiya Antanta, Turkiya Germaniya tomonida urushga kirdi."},
 {k:"fact",tag:"5. Verden va yakun",h:"1916–1918",p:"<b>Verden</b> jangida (1916) Germaniya 600 ming, Fransiya 360 ming kishini yo‘qotdi — maqsadsiz qirg‘in ramzi. 1917-yilda <b>AQSh</b> Antanta tomonida urushga kirdi (1918-yilga kelib ≈1 mln askar). <b>1918-yil 11-noyabrda</b> Germaniya taslim bo‘ldi."},
 {k:"cases",tag:"6. Urush raqamlarda",h:"Natija",items:[["Davomiyligi","4 yildan ortiq",""],["Qatnashgan davlatlar","38 ta",""],["Safarbar qilinganlar","74 mln",""],["Halok bo‘lganlar","13,6 mln dan ortiq",""],["Yaralanganlar","20 mln",""]]},
 {k:"fact",tag:"7. Oqibatlar",h:"Versal va revanshizm",p:"1919-yil 28-iyunda Germaniya <b>Versal shartnomasini</b> imzolashga majbur bo‘ldi. G‘oliblarning uni tiz cho‘ktirishga urinishi <b>revanshizm</b> va fashizmning kelishiga zamin yaratdi — bu Ikkinchi jahon urushiga olib keldi."},
 {k:"list",nb:1,tag:"8. Xulosa",h:"Eslab qoling",items:["1882 — Uchlar ittifoqi; 1904–1907 — Antanta.","1914-yil 28-iyun — Sarayevo; 28-iyul — urush boshlandi.","1916 — Verden jangi.","1918-yil 11-noyabr — Germaniya taslim bo‘ldi.","74 mln safarbar, 13,6 mln dan ortiq halok; 1919 — Versal shartnomasi."]}
],
sims:[{type:"timeline",title:"Birinchi jahon urushi",task:"Voqealarni oching va «Sanani top» bilan sinang.",
  events:[["1882","Uchlar ittifoqi","Germaniya bloki."],["1904–1907","Antanta","Angliya, Fransiya, Rossiya."],["1914-yil 28-iyun","Sarayevo","Frans Ferdinand o‘ldirildi.","key"],["1914-yil 28-iyul","Urush boshlandi","Avstriya Serbiyaga hujum qildi.","key"],["1916-yil fevral","Verden","Maqsadsiz qirg‘in."],["1917","AQSh urushga kirdi","Antanta tomonida."],["1918-yil 11-noyabr","Sulh","Germaniya taslim bo‘ldi.","key"]]},
 {type:"bars",title:"Urush bahosi",task:"Raqamlarni solishtiring.",sets:[["Odamlar","mln kishi",[["Safarbar qilingan",74],["Yaralangan",20],["Halok bo‘lgan",13.6]],"Bu insoniyat ko‘rgan eng dahshatli urushlardan biri edi."],["Verden jangi","ming kishi",[["Germaniya yo‘qotishi",600],["Fransiya yo‘qotishi",360]],"O‘n oylik jang deyarli hech narsani o‘zgartirmadi."]]}],
problems:[
 {tag:"1-savol",text:"74 mln safarbar qilinganlardan 13,6 mln halok bo‘lgan. Necha foiz?",v:{},given:["13,6","74"],find:"%",steps:["13,6 : 74 × 100 ≈ 18,4%."],answer:"≈18%"},
 {tag:"2-savol",text:"Verden jangida ikki tomon jami qancha kishini yo‘qotdi?",v:{},given:["600 ming","360 ming"],find:"Jami",steps:["600 + 360 = 960 ming kishi."],answer:"960 ming"},
 {tag:"3-savol",text:"Nima uchun Versal tinchligi yangi urushga zamin yaratdi?",v:{},given:[],find:"?",steps:["Germaniyaga og‘ir shartlar qo‘yildi, u talandi.","Xalqda alam va qasos (revansh) kayfiyati paydo bo‘ldi.","Bundan fashistlar foydalandi."],answer:"Revanshizm kayfiyatini tug‘dirgani uchun"}
],
games:[
 {type:"bins",title:"Qaysi blokda?",bins:[["Uchlar ittifoqi / Germaniya bloki","#3a3a3a"],["Antanta","#2f6fb0"]],items:[["Germaniya",0,""],["Fransiya",1,""],["Avstriya-Vengriya",0,""],["Rossiya",1,""],["Turkiya",0,""],["Buyuk Britaniya",1,""]]},
 {type:"order",title:"Urush e’lonlari",rounds:[{q:"Tartiblang",items:["Sarayevodagi qotillik","Avstriya Serbiyaga urush e’lon qildi","Germaniya Rossiyaga urush e’lon qildi","Angliya urushga kirdi"],why:"28-iyun → 28-iyul → 1-avgust → 4-avgust"}]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["Antanta 1882-yilda tuzilgan.",false,"1904–1907; 1882 — Uchlar ittifoqi"],["Urush 1918-yil 11-noyabrda tugadi.",true,""],["Yaponiya Antanta tomonida urushga kirdi.",true,""]]}
],
test:[
 ["Uchlar ittifoqi qachon tuzildi?",["1882-yilda","1904-yilda","1914-yilda","1871-yilda"],""],
 ["Antanta tarkibi:",["Angliya, Fransiya, Rossiya","Germaniya, Avstriya, Italiya","AQSh, Yaponiya, Xitoy","Turkiya, Bolgariya, Germaniya"],""],
 ["Frans Ferdinandni o‘ldirgan:",["Gavrilo Prinsip","Vilgelm II","Frans Iosif","Nikolay II"],""],
 ["Birinchi jahon urushi qachon boshlandi?",["1914-yil 28-iyulda","1914-yil 28-iyunda","1918-yil 11-noyabrda","1939-yil 1-sentyabrda"],""],
 ["Verden jangi qachon bo‘ldi?",["1916-yilda","1914-yilda","1918-yilda","1915-yilda"],""],
 ["Urushda nechta davlat qatnashdi?",["38","74","62","12"],""]
],
film:{art:"urush1914",scenes:[{cap:["XX asr boshi. Yevropa ikki qurollangan blokka bo‘lindi: <b>Uchlar ittifoqi</b> va <b>Antanta</b>."]},{cap:["1914-yil 28-iyun, Sarayevo. Gavrilo Prinsip <b>Frans Ferdinand</b>ni otib o‘ldirdi."]},{cap:["Bir oy ichida urush e’lonlari zanjiri: Avstriya, Germaniya, Rossiya, Fransiya, Angliya — <b>jahon urushi</b> boshlandi."]},{cap:["Okoplar, tikanli simlar, to‘plar. <b>Verden</b>da o‘n oyda bir milliondan ortiq kishi qurbon bo‘ldi."]},{cap:["1918-yil 11-noyabr. Germaniya taslim bo‘ldi. 13,6 mln halok — ammo tinchlik <b>yangi urush urug‘ini</b> sepdi."]}]}
});
})();
