/* Jahon tarixi 8 · 23-mavzu: Yevropada me’morchilik va san’at (darslik, 140–145-betlar) */
(function(){
PH.add({n:23,page:140,title:"Yevropada me’morchilik va san’at",video:"https://www.youtube.com/watch?v=aPFVawun6CM",videoNote:"Video rus tilida.",
hook:{q:"O‘rta asrlarda nima uchun «tasvir — savodsizlar uchun adabiyot» deyilgan?",
 a:"Aholining ko‘pchiligi o‘qiy olmas edi. Shuning uchun cherkovlar Injil hikoyalari tasvirlangan <b>haykallar, freskalar va vitrajlar</b> bilan bezatilgan. Masalan, Shartr sobori <b>o‘n mingdan ortiq</b> haykal va rasm bilan bezatilgan."},
goals:["Roman va gotika uslublarining farqini tushuntirish","Tasviriy san’at va haykaltaroshlikning cherkov bilan bog‘liqligini bilish","O‘rta asrlar teatri va sayyor aktyorlarni tavsiflash"],
theory:[
 {k:"fact",tag:"1. Roman uslubi",h:"X–XIII asrlar",p:"Cherkovlar <b>qalin devor</b>, ulkan ustunlar va arkali gumbaz bilan qurilgan; derazalar kichik, ichi qorong‘i — binolar qal’aga o‘xshagan. Namunalar: Tuluza, Vorms, Mayns, Oksford soborlari."},
 {k:"fact",tag:"2. Gotika uslubi",h:"XII asrdan",p:"Uchli yoylar, <b>150 metrgacha</b> baland minoralar. Tashqi arka tayanchlar tom og‘irligini taqsimlab, devorlar o‘rnini ulkan <b>vitrajli</b> derazalar egalladi."},
 {k:"def",term:"Vitraj",d:"Rangli shisha bo‘laklaridan yig‘ilgan deraza tasviri.",p:"Vitrajlarda diniy va kundalik hayot manzaralari tasvirlangan. Ulardan o‘tgan quyosh nuri «ilohiy nur» timsoli sifatida qabul qilingan va cherkovni rang-barang yorug‘likka to‘ldirgan."},
 {k:"cases",tag:"3. Gotika durdonalari",h:"Yodgorliklar",items:[["Fransiya","Notr-Dam, Reyms, Shartr soborlari",""],["Angliya","Vestminster abbatligi, Linkoln sobori",""],["Italiya","Milan sobori",""],["G‘ishtli gotika","birinchisi — XIII asrda Lyubekda",""]]},
 {k:"fact",tag:"4. Feodal qal’alari",h:"Mudofaa san’ati",p:"Dastlab yog‘och, keyin tosh qal’alar qurildi. Darvozani <b>barbakan</b> himoya qilgan; <b>mashikulilardan</b> dushmanga o‘q, tosh, qaynoq suv tashlangan. Fransiyadagi <b>Kusi qal’asining</b> minorasi 64 m baland, devorlari 7 m qalin bo‘lgan."},
 {k:"fact",tag:"5. Tasviriy san’at",h:"Cherkov xizmatida",p:"Haykaltaroshlar azob, qayg‘u, quvonch kabi hissiyotlarni hayotiy aks ettirgan. Cherkovlar haykal, barelyef, freska, ikona va vitrajlar bilan bezatilib, kirgan odam o‘zini boshqa dunyoga tushgandek his qilgan."},
 {k:"fact",tag:"6. Teatr",h:"Ayvondan maydonga",p:"Ruhoniylar cherkov ayvonida Injil sahnalarini qo‘ya boshladi, keyin tomoshalar <b>bozor maydonlariga</b> ko‘chdi. Sayyor aktyorlar Fransiyada <b>jonglyor</b>, Germaniyada <b>shpilman</b>, Angliyada <b>menestrel</b> deb atalgan; XIV–XV asrlarda qo‘g‘irchoq teatri paydo bo‘ldi."},
 {k:"list",nb:1,tag:"7. Xulosa",h:"Eslab qoling",items:["Roman uslubi — qalin devor, kichik deraza, qorong‘i ichki zal.","Gotika — uchli yoylar, baland minoralar, vitrajlar.","Notr-Dam, Reyms, Shartr — gotika durdonalari.","Barbakan va mashikuli — qal’a mudofaa inshootlari."]}
],
sims:[{type:"cards",title:"Roman va gotika",task:"Ikki uslubni solishtiring.",cols:2,
  items:[["Roman uslubi","X–XIII asrlar.","Qalin devor, yarim doira arka, kichik deraza — qal’aga o‘xshash.","🏰"],["Gotika uslubi","XII asrdan.","Uchli yoy, baland minora, vitraj — osmonga intilish.","⛪"]]},
 {type:"bars",title:"Balandliklar",task:"Inshootlarni solishtiring.",sets:[["Balandlik","m",[["Gotika minorasi (eng baland)",150],["Kusi qal’asi minorasi",64]],"Kusi minorasining devorlari 7 metr qalin bo‘lgan."]]}],
problems:[
 {tag:"1-savol",text:"Gotika cherkovlarida devorlar qanday qilib yupqa bo‘la olgan?",v:{},given:[],find:"?",steps:["Tashqi tomonga yarim arka shaklidagi tosh tayanchlar qo‘yildi.","Ular tom og‘irligini tashqariga va pastga taqsimladi.","Devorlarga yuk kamayib, o‘rniga katta derazalar qo‘yildi."],answer:"Tashqi arka tayanchlari tufayli"},
 {tag:"2-savol",text:"Nima uchun shaharlar baland soborlar qurish bo‘yicha raqobatlashgan?",v:{},given:[],find:"?",steps:["Sobor qancha baland va salobatli bo‘lsa, shahar shuncha boy va kuchli hisoblangan.","Sobor shahar faxri va e’tiqod ramzi edi."],answer:"Sobor — shahar boyligi va obro‘si ramzi"},
 {tag:"3-savol",text:"Kusi minorasi 64 m, eng baland gotika minorasi 150 m. Gotika minorasi necha metr baland?",v:{},given:["150","64"],find:"Farq",steps:["150 − 64 = 86 m."],answer:"86 m"}
],
games:[
 {type:"bins",title:"Roman yoki gotika?",bins:[["Roman","#8a6d4b"],["Gotika","#3f6fc4"]],items:[["Qalin devorlar",0,""],["Uchli yoylar",1,""],["Kichik derazalar",0,""],["Vitrajli derazalar",1,""],["Qal’aga o‘xshash",0,""],["Notr-Dam sobori",1,""]]},
 {type:"match",title:"Atama va ma’nosi",pairs:[["Barbakan","Darvozani himoya qiluvchi minora"],["Mashikuli","Yuqoridan o‘q otish teshigi"],["Sobor","Yirik ibodatxona"],["Vitraj","Rangli shisha deraza"],["Menestrel","Angliyadagi sayyor aktyor"]]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["Birinchi g‘ishtli gotika ibodatxonasi Lyubekda qurilgan.",true,""],["Roman uslubidagi cherkovlar juda yorug‘ bo‘lgan.",false,"derazalar kichik, ichi qorong‘i"],["Germaniyada sayyor aktyorlar shpilman deb atalgan.",true,""]]}
],
test:[
 ["X–XIII asrlarda cherkovlar qaysi uslubda qurilgan?",["Roman","Gotika","Barokko","Klassitsizm"],""],
 ["Gotika uslubining belgisi:",["Uchli yoylar va vitrajlar","Qalin devorlar","Kichik derazalar","Yassi tom"],""],
 ["Gotika durdonasi:",["Notr-Dam sobori","Ayosofiya","Tadj Mahal","Al-Hamro"],""],
 ["Qal’a darvozasini himoya qilgan inshoot:",["Barbakan","Vitraj","Sobor","Freska"],""],
 ["Fransiyadagi sayyor aktyorlar:",["Jonglyorlar","Menestrellar","Shpilmanlar","Trubadurlar"],""],
 ["Gotika minoralarining balandligi qanchagacha yetgan?",["150 m","50 m","300 m","20 m"],""]
]});
})();
