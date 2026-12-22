/* Jahon tarixi 10 · 5-mavzu: Ikki xil Amerika: Shimoliy va Janubiy Amerikada taraqqiyot yo‘nalishlari (darslik, 27–31-betlar) */
(function(){
PH.add({n:5,page:27,title:"Ikki xil Amerika: Shimoliy va Janubiy Amerikada taraqqiyot yo‘nalishlari",video:"https://www.youtube.com/watch?v=MXMKBeoTtH8",videoNote:"Video rus tilida.",
hook:{q:"Lotin Amerikasining eng katta davlati Braziliyada qulchilik qachon bekor qilindi?",
 a:"Faqat <b>1888-yilda</b>! AQSh esa bu masalani 1861–1865-yillardagi fuqarolar urushida hal qilgan edi. Ikki Amerika taraqqiyoti shu tarzda tubdan farq qildi."},
goals:["AQShning jahon sanoat yetakchisiga aylanishini tushuntirish","AQSh tashqi siyosati va «progressiv era»ni bilish","Lotin Amerikasidagi muammolar va Meksika inqilobini tavsiflash"],
theory:[
 {k:"fact",tag:"1. Fuqarolar urushidan keyin",h:"1861–1865",p:"Urush <b>qulchilik</b> masalasini hal qildi; qishloq xo‘jaligida erkin fermerlikka asoslangan «amerikacha» yo‘l qaror topdi. G‘arbning o‘zlashtirilishi, temiryo‘llar va millionlab immigrantlar sanoatni yuksaltirdi."},
 {k:"fact",tag:"2. Birinchi o‘rin",h:"XIX asr oxiri",p:"Sanoat hajmi bo‘yicha AQSh barcha rivojlangan mamlakatlarni quvib o‘tib, <b>dunyoda birinchi o‘ringa</b> chiqdi. Yevropa kapitali va ilg‘or texnikadan unumli foydalandi."},
 {k:"cases",tag:"3. «Progressiv era»",h:"Islohotchi prezidentlar",items:[["Teodor Ruzvelt","1901-yildan; islohotlar zarurligini isbotladi",""],["Vudro Vilson","1912-yil saylovi; «yangi erkinlik» dasturi",""]]},
 {k:"fact",tag:"4. Tashqi siyosat",h:"Panamerikanizm",p:"<b>1889-yilda</b> Vashingtonda I Panamerika konferensiyasi o‘tdi — AQShning G‘arbiy yarimshardagi hukmronligi siyosati shakllandi. AQSh <b>Gavayi</b>ni egalladi; <b>1898-yilda</b> Ispaniyani yengib, Puerto-Riko, Guam, Filippinni oldi, Kubani nazoratga oldi."},
 {k:"fact",tag:"5. Lotin Amerikasi",h:"Qoloqlik va beqarorlik",p:"Chet el kapitali (Angliya, so‘ng AQSh, Germaniya) kirib keldi. Plantatsiyalarda qul mehnati; Braziliyada qulchilik <b>1888</b>-yilda bekor qilinib, <b>1891</b>-yilda respublika e’lon qilindi. To‘ntarishlar, armiyaga tayangan <b>avtoritar rejimlar</b> keng tarqaldi."},
 {k:"fact",tag:"6. Meksika inqilobi",h:"1910–1917",p:"1911-yilda diktator <b>Dias</b> ag‘darildi, Madero prezident bo‘ldi; 1913-yilda general Uerta to‘ntarish qildi. 1916-yilda AQSh qo‘shin kiritdi, ammo 1917-yil fevralda chiqib ketdi — inqilob g‘alaba qozondi."},
 {k:"list",nb:1,tag:"7. Xulosa",h:"Eslab qoling",items:["1861–1865 — AQShda fuqarolar urushi, qulchilik tugatildi.","XIX asr oxiri — AQSh sanoatda dunyoda 1-o‘rinda.","1889 — I Panamerika konferensiyasi; 1898 — Ispaniya bilan urush.","1888 — Braziliyada qulchilik bekor qilindi.","1910–1917 — Meksika inqilobi."]}
],
sims:[{type:"timeline",title:"Ikki Amerika",task:"Voqealarni oching va «Sanani top» bilan sinang.",
  events:[["1861–1865","AQSh fuqarolar urushi","Qulchilik tugadi.","key"],["1888","Braziliya","Qulchilik bekor qilindi."],["1889","Panamerika konferensiyasi","Vashington."],["1898","Ispaniya-Amerika urushi","Filippin, Puerto-Riko.","key"],["1901","T. Ruzvelt","Prezident bo‘ldi."],["1910–1917","Meksika inqilobi","Dias ag‘darildi.","key"]]},
 {type:"cards",title:"Shimol va Janub",task:"Solishtiring.",cols:2,
  items:[["Shimoliy Amerika (AQSh)","Tez industrlashuv.","Fermerlik, immigrantlar, temiryo‘llar, sanoatda 1-o‘rin.","🏭"],["Lotin Amerikasi","Qoloq tuzum.","Plantatsiya, qul mehnati, chet el kapitali, diktaturalar.","🌴"]]}],
problems:[
 {tag:"1-savol",text:"AQShda qulchilik 1865-yilda, Braziliyada 1888-yilda bekor qilingan. Farq necha yil?",v:{},given:["1865","1888"],find:"Farq",steps:["1888 − 1865 = 23 yil."],answer:"23 yil"},
 {tag:"2-savol",text:"Nima uchun Lotin Amerikasida siyosiy beqarorlik kuchli edi?",v:{},given:[],find:"?",steps:["Turli xalqlar va madaniyatlar aralashuvi o‘ziga xos siyosiy madaniyat yaratdi.","Qoloq ijtimoiy tuzum saqlanib qoldi.","Armiyaga tayangan diktatorlar hokimiyatga keldi."],answer:"Qoloq tuzum va armiyaga tayangan avtoritarizm tufayli"},
 {tag:"3-savol",text:"Panamerikanizm siyosatining maqsadi nima edi?",v:{},given:[],find:"?",steps:["Amerika respublikalarini bitta assotsiatsiyaga birlashtirish.","Amalda — AQShning G‘arbiy yarimshardagi yagona hukmronligi."],answer:"AQSh hukmronligini o‘rnatish"}
],
games:[
 {type:"bins",title:"AQSh yoki Lotin Amerikasi?",bins:[["AQSh","#2f6fb0"],["Lotin Amerikasi","#2f8a5a"]],items:[["Teodor Ruzvelt",0,""],["Dias diktaturasi",1,""],["Panamerika konferensiyasi",0,""],["Diyego Rivera",1,""],["Mark Tven",0,""],["Plantatsiyalarda qul mehnati",1,""]]},
 {type:"match",title:"Shaxs va voqea",pairs:[["Vudro Vilson","«Yangi erkinlik» dasturi"],["Madero","Meksika prezidenti, otib tashlandi"],["Uerta","1913-yil to‘ntarishi"],["Mark Tven","Amerika yozuvchisi"]]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["1898-yilda AQSh Ispaniyani yengib Filippinni oldi.",true,""],["Braziliya 1891-yilda monarxiya deb e’lon qilindi.",false,"respublika"],["Meksika inqilobi g‘alaba qozondi.",true,""]]}
],
test:[
 ["AQShdagi fuqarolar urushi yillari:",["1861–1865","1775–1783","1898","1910–1917"],""],
 ["I Panamerika konferensiyasi qachon o‘tdi?",["1889-yilda","1898-yilda","1901-yilda","1912-yilda"],""],
 ["Braziliyada qulchilik qachon bekor qilindi?",["1888-yilda","1865-yilda","1910-yilda","1822-yilda"],""],
 ["Ispaniya-Amerika urushi natijasida AQSh mustamlakasiga aylangan:",["Filippin","Meksika","Braziliya","Kanada"],""],
 ["Meksika inqilobi yillari:",["1910–1917","1861–1865","1888–1891","1898–1902"],""],
 ["1912-yilda AQSh prezidenti bo‘lgan tarixchi olim:",["Vudro Vilson","Teodor Ruzvelt","Avraam Linkoln","Franklin Ruzvelt"],""]
]});
})();
