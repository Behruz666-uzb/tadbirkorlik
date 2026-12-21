/* Qadimgi dunyo tarixi 6 · 8-§: Qadimgi Misrda din (darslik, 34–35-betlar) */
(function(){
PH.add({n:8,page:34,title:"Qadimgi Misrda din",video:"https://youtu.be/pf4HoKpqQSI",
hook:{q:"Misrliklar ma’bud Ptaxni qaysi hayvon qiyofasida tasavvur qilgan?",
 a:"<b>Qora ho‘kiz — Apis</b> qiyofasida. Uning peshanasi va belida oq qashqasi bo‘lgan. Misrliklar ma’budning asl qiyofasini ko‘rib bo‘lmaydi, shuning uchun u Yer yuzida hayvon timsolida yashaydi, deb ishonishgan."},
goals:["Qadimgi misrliklarning diniy tasavvurlarini bilish","Asosiy ma’budlar — Ptax, Amon-Ra, Osiris, Xapi ni tavsiflash","Kohinlarning jamiyatdagi o‘rnini tushuntirish"],
theory:[
 {k:"fact",tag:"1. Din va hayot",h:"Ajralmas bo‘lak",p:"Misrliklar uchun din kundalik turmushning bir qismi edi. Ular ma’budlar <b>hayvonlar qiyofasida</b> — mushuk, qo‘y, ho‘kiz, arslon, sigir ko‘rinishida odamlar orasida yashaydi, deb hisoblagan. Ma’budning bir joni hayvonda, boshqasi haykalida yashaydi, deb o‘ylashgan."},
 {k:"cases",tag:"2. Misr ma’budlari",h:"Asosiylari",items:[["Ptax","Memfis homiysi; Yer yuzidagi qiyofasi — Apis ho‘kizi",""],["Amon-Ra","Quyosh ma’budi, fir’avnlarning bosh homiysi",""],["Osiris","yerosti saltanati ma’budi",""],["Xapi","Nil ma’budi, hayot manbai",""]]},
 {k:"fact",tag:"3. Amon-Ra",h:"Ikki ma’bud bittaga",p:"Dastlab ikki ma’bud bo‘lgan: Fiva homiysi <b>Amon</b> va Quyosh ma’budi <b>Ra</b>. Keyin ular yagona ma’budga birlashgan. Ibodatxonasi Geliopolda bo‘lgan. Fir’avnlar <b>Quyosh ma’budining o‘g‘illari</b> hisoblangan."},
 {k:"cases",tag:"4. Kohinlar",h:"Ma’bud va odam vositachisi",items:[["Vazifa","diniy marosimlar va qurbonliklar",""],["Bilim","Nil toshqini, ekish va hosil yig‘ish muddatlarini bilgan",""],["Boylik","fir’avnlar ibodatxonalarga yer va boylik hadya qilgan",""],["Nufuz","kundalik hayotda kohinsiz biror ish qilish qiyin edi",""]]},
 {k:"list",nb:1,tag:"5. Xulosa",h:"Eslab qoling",items:["Misrliklar ma’budlar hayvon qiyofasida yashaydi deb ishongan.","Amon-Ra — Quyosh ma’budi; fir’avnlar uning o‘g‘illari hisoblangan.","Osiris — yerosti saltanati, Xapi — Nil ma’budi.","Kohinlar ma’budlar va odamlar o‘rtasida vositachi bo‘lgan."]}
],
sims:[{type:"cards",title:"Misr ma’budlari",task:"Har bir ma’bud nimaning homiysi bo‘lganini ayting.",cols:4,
  items:[["Amon-Ra","Quyosh.","Fir’avnlarning bosh ilohi va homiysi.","☀"],["Ptax","Memfis homiysi.","Olamni yaratgan; Yer yuzida Apis ho‘kizi qiyofasida.","🐂"],["Osiris","Yerosti saltanati.","Marhumlar ustidan sud qiluvchi ma’bud.","⚖"],["Xapi","Nil daryosi.","Misrdagi hayotning manbai va posboni.","🌊"]]}],
problems:[
 {tag:"1-savol",text:"Misr kohinlari nufuzi va kuch-qudratining sababi nimada?",v:{},given:[],find:"?",steps:["Ular ma’budlar va odamlar o‘rtasida vositachi hisoblangan.","Nil toshqini va dehqonchilik muddatlarini aniq bilgan — bu bilim hayot uchun zarur edi.","Fir’avnlar ibodatxonalarga katta yer va boylik bergan."],answer:"Bilim, diniy mavqe va boylik"},
 {tag:"2-savol",text:"Misrliklar dini va ibtidoiy odamlar e’tiqodlari o‘rtasida qanday o‘xshashlik bor?",v:{},given:[],find:"?",steps:["Ikkalasida ham hayvonlarga sig‘inish bor — totemizmga o‘xshash.","Tabiat kuchlari (Quyosh, daryo) ilohiylashtirilgan.","Farqi: Misrda ibodatxonalar, kohinlar va murakkab diniy tizim bo‘lgan."],answer:"Hayvon va tabiatga sig‘inish"}
],
games:[
 {type:"match",title:"Ma’bud va homiylik",pairs:[["Amon-Ra","Quyosh"],["Xapi","Nil"],["Osiris","Yerosti saltanati"],["Ptax","Memfis shahri"],["Apis","Ptaxning Yer yuzidagi qiyofasi"]]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["Fir’avnlar Quyosh ma’budining o‘g‘illari hisoblangan.",true,""],["Apis — oq ho‘kiz timsoli.",false,"oq qashqali qora ho‘kiz"],["Kohinlar Nil toshqini vaqtini bilgan.",true,""]]},
 {type:"bins",title:"Kimga tegishli?",bins:[["Ma’budlar","#e8b54a"],["Odamlar","#5b9bd5"]],items:[["Amon-Ra",0,""],["Kohin",1,""],["Osiris",0,""],["Fir’avn",1,""],["Xapi",0,""]]}
],
test:[
 ["Quyosh ma’budi:",["Amon-Ra","Osiris","Xapi","Ptax"],""],
 ["Memfis shahrining ma’budi:",["Ptax","Amon","Osiris","Xapi"],""],
 ["Ptax qaysi hayvon timsolida tasavvur qilingan?",["Qora ho‘kiz — Apis","Mushuk","Lochin","Timsoh"],""],
 ["Yerosti saltanati ma’budi:",["Osiris","Ra","Xapi","Apis"],""],
 ["Ma’budlar va odamlar o‘rtasidagi vositachilar:",["Kohinlar","Nomarxlar","Mirzalar","Fir’avnlar"],""],
 ["Nil ma’budi:",["Xapi","Ptax","Amon","Osiris"],""]
]});
})();
