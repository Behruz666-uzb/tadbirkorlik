/* Jahon tarixi 10 · 3-mavzu: Fransiya va Germaniya: Yevropada yetakchilik uchun kurash (darslik, 16–21-betlar) */
(function(){
PH.add({n:3,page:16,title:"Fransiya va Germaniya: Yevropada yetakchilik uchun kurash",video:"https://www.youtube.com/watch?v=ylrV0Mrp5Ns",videoNote:"Video rus tilida.",
hook:{q:"Germaniya imperiyasi qayerda e’lon qilindi va nima uchun bu fransuzlar uchun alam edi?",
 a:"1871-yil yanvarda Prussiya qiroli <b>Vilgelm I</b> Fransiyaning o‘zida — <b>Versal saroyining oynaband zalida</b> Germaniya imperatori deb e’lon qilindi. Bu mag‘lub Fransiya uchun og‘ir haqorat edi."},
goals:["Fransiya-Prussiya urushi va Parij kommunasining natijalarini bilish","Fransiyada Uchinchi respublika o‘rnatilishini tushuntirish","Germaniyaning birlashishi, iqtisodiy yuksalishi va «yangi kurs»ini tavsiflash"],
theory:[
 {k:"fact",tag:"1. Fransiya-Prussiya urushi",h:"1870-yil",p:"Urush fransuz armiyasining yaroqsizligini ko‘rsatdi. Fransuzlar taslim bo‘ldi, imperator <b>Napoleon III</b> asirga olindi. <b>1870-yil 4-sentyabrda</b> Uchinchi respublika e’lon qilindi."},
 {k:"def",term:"Parij kommunasi",d:"1871-yil 18-martdan 28-maygacha Parijni boshqargan ishchilar hukumati.",p:"Kommuna doimiy armiya va burjua sudini bekor qildi, cherkovni davlatdan ajratdi, rahbarlarni saylab qo‘yishni joriy etdi. <b>72 kun</b>dan so‘ng quladi; Parij 100 ming kishisidan ayrildi."},
 {k:"fact",tag:"2. Uchinchi respublika",h:"1875-yil konstitutsiyasi",p:"Xalq monarxiyani boshqa xohlamadi — Uchinchi respublika Ikkinchi jahon urushigacha yashadi. Fransiya sanoatda AQSh va Germaniyadan ortda qolsa ham, banklari ulkan <b>moliya kapitali</b>ga ega edi."},
 {k:"fact",tag:"3. Germaniya birlashdi",h:"1871-yil yanvar",p:"<b>Bismark</b> mamlakatni birlashtirdi. Vilgelm I Versalda imperator deb e’lon qilindi. 1871-yil konstitutsiyasi Prussiya yetakchiligini mustahkamladi. Yagona bozor, pul va o‘lchov tizimi joriy etildi."},
 {k:"cases",tag:"4. Iqtisodiy sakrash",h:"Sanoatda o‘rni",items:[["1870","jahonda 4-o‘rin",""],["1880","3-o‘rin",""],["1913","AQShdan keyin 2-o‘rin",""],["Shaharliklar","1871 — 1/3, 1910 — 2/3",""]]},
 {k:"fact",tag:"5. «Yangi kurs»",h:"Vilgelm II",p:"Germaniya mustamlakalar «adolatsiz» bo‘lingan deb hisobladi. <b>Vilgelm II</b> Yevropada hukmronlik va Afrika, Osiyo, Okeaniyada ta’sir doiralarini qayta bo‘lishni ko‘zlagan «yangi kurs»ni e’lon qildi — bu katta urushga tayyorgarlik edi."},
 {k:"list",nb:1,tag:"6. Xulosa",h:"Eslab qoling",items:["1870 — Fransiya-Prussiya urushi; Napoleon III asir.","1870-yil 4-sentyabr — Fransiyada Uchinchi respublika.","1871 — Parij kommunasi (72 kun).","1871-yil yanvar — Versalda Germaniya imperiyasi e’lon qilindi.","1913 — Germaniya sanoatda 2-o‘rin; Vilgelm II «yangi kursi»."]}
],
sims:[{type:"timeline",title:"1870–1913",task:"Voqealarni oching va «Sanani top» bilan sinang.",
  events:[["1870-yil iyul","Urush boshlandi","Fransiya-Prussiya."],["1870-yil sentyabr","Sedan","Napoleon III asir; Uchinchi respublika.","key"],["1871-yil yanvar","Versal","Germaniya imperiyasi.","key"],["1871-yil 18-mart","Parij kommunasi","72 kun."],["1875","Konstitutsiya","Respublika mustahkamlandi."],["1913","Germaniya 2-o‘rinda","AQShdan keyin.","key"]]},
 {type:"bars",title:"Germaniyada shahar aholisi",task:"Shaharlashuvni ko‘ring.",sets:[["Shaharliklar ulushi","%",[["1871",33],["1910",67]],"40 yilda shahar aholisi ulushi ikki baravar oshdi."]]}],
problems:[
 {tag:"1-savol",text:"Parij kommunasi 18-martdan 28-maygacha yashagan. Necha kun?",v:{},given:["18-mart","28-may"],find:"Kun",steps:["Mart: 14 kun (18–31), aprel: 30, may: 28.","14 + 30 + 28 = 72 kun."],answer:"72 kun"},
 {tag:"2-savol",text:"Germaniyaning tez yuksalishining asosiy sababi nima?",v:{},given:[],find:"?",steps:["Birlashish yagona ichki bozor yaratdi.","Bojxona chegaralari yo‘qoldi, yagona pul joriy etildi.","Fransiyadan olingan tovon va yangi texnika ham yordam berdi."],answer:"Birlashish va yagona ichki bozor"},
 {tag:"3-savol",text:"Nima uchun Germaniya «yangi kurs»i urushga olib kelishi muqarrar edi?",v:{},given:[],find:"?",steps:["Dunyo allaqachon bo‘lib olingan edi.","Mustamlakalarni qayta bo‘lish boshqa davlatlardan tortib olish degani edi.","Buni urushsiz hal qilib bo‘lmasdi."],answer:"Mustamlakalarni faqat urush bilan qayta bo‘lish mumkin edi"}
],
games:[
 {type:"bins",title:"Fransiya yoki Germaniya?",bins:[["Fransiya","#2f6fb0"],["Germaniya","#3a3a3a"]],items:[["Parij kommunasi",0,""],["Bismark",1,""],["Uchinchi respublika",0,""],["Vilgelm II «yangi kursi»",1,""],["Napoleon III asirligi",0,""],["Reyxstag konstitutsiyasi",1,""]]},
 {type:"match",title:"Shaxs va voqea",pairs:[["Napoleon III","Asirga tushgan imperator"],["Vilgelm I","Versalda imperator deb e’lon qilindi"],["Bismark","Germaniyani birlashtirdi"],["Vilgelm II","«Yangi kurs»"]]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["Germaniya imperiyasi Berlinda e’lon qilingan.",false,"Versal saroyida"],["Parij kommunasi 72 kun yashagan.",true,""],["1913-yilda Germaniya sanoatda dunyoda 2-o‘rinda edi.",true,""]]}
],
test:[
 ["Fransiyada Uchinchi respublika qachon e’lon qilindi?",["1870-yil 4-sentyabrda","1871-yil 18-martda","1875-yilda","1848-yilda"],""],
 ["Parij kommunasi necha kun yashadi?",["72","100","30","365"],""],
 ["Germaniya imperiyasi qayerda e’lon qilindi?",["Versal saroyida","Berlinda","Myunxenda","Venada"],""],
 ["Germaniyani birlashtirgan kansler:",["Bismark","Vilgelm II","Metternix","Gambetta"],""],
 ["1913-yilda Germaniya sanoatda nechanchi o‘rinda edi?",["2-o‘rin","1-o‘rin","4-o‘rin","3-o‘rin"],""],
 ["«Yangi kurs»ni e’lon qilgan imperator:",["Vilgelm II","Vilgelm I","Napoleon III","Fridrix III"],""]
],
film:{art:"parij1871",scenes:[{cap:["1870-yil. Fransiya Prussiyaga urush ochdi, ammo dastlabki janglardayoq <b>mag‘lub</b> bo‘ldi."]},{cap:["Sedanda imperator <b>Napoleon III</b> asirga tushdi. Parijda respublika e’lon qilindi."]},{cap:["1871-yil yanvar. <b>Versal saroyining oynaband zalida</b> Vilgelm I Germaniya imperatori deb e’lon qilindi."]},{cap:["18-mart: och va qamaldagi Parij ishchilari ko‘tarildi — <b>Parij kommunasi</b> tuzildi."]},{cap:["72 kundan so‘ng kommuna quladi. Germaniya esa tez o‘sib, <b>yangi urushga</b> tayyorlana boshladi."]}]}
});
})();
