/* Qadimgi dunyo tarixi 6 · 3-§: Urug‘chilik jamiyati (darslik, 17–20-betlar) */
(function(){
PH.add({n:3,page:17,title:"Urug‘chilik jamiyati",video:"https://youtu.be/H4-2KHxGcMw",
hook:{q:"Odam birinchi bo‘lib qaysi hayvonni qo‘lga o‘rgatgan va bu qanday bo‘lgan bo‘lishi mumkin?",
 a:"<b>Itni.</b> Darslikdagi hikoyaga ko‘ra, onasiz qolgan och kuchuk g‘or yonidagi suyaklarga kelib yurgan. Bir kecha u vovullab, g‘orga yaqinlashgan ayiqlardan odamlarni ogohlantirgan. Shundan keyin it odamning doimiy hamrohiga aylangan."},
goals:["So‘nggi paleolit, mezolit va neolit davrlari yutuqlarini bilish","O‘rta Osiyodagi shu davr manzilgohlarini sanash","O‘zlashtiruvchi va ishlab chiqaruvchi xo‘jalikni farqlash"],
theory:[
 {k:"fact",tag:"1. So‘nggi paleolit",h:"Mil. avv. 40–12-mingyilliklar",p:"Bu davrda zamonaviy qiyofaga ega <b>kromanyon odami</b> yashagan; qurol yasash usullari takomillashdi."},
 {k:"list",tag:"2. So‘nggi paleolit yutuqlari",h:"Odam o‘rgandi",items:["Olov hosil qilishni.","Munchoq, tumor, uzuk yasashni.","Boshpana qurishni va teridan kiyim tikishni."]},
 {k:"cases",tag:"3. Urug‘ va qabila",h:"Jamiyat tuzilishi",items:[["Urug‘ jamoasi","qarindoshlardan iborat ixcham guruh, bir manzilgohda yashagan",""],["Qabila","bir joyda yashagan bir nechta urug‘",""],["Manzilgohlar","Samarqand, Ko‘lbuloq (Toshkent), Farg‘ona vodiysi",""]]},
 {k:"fact",tag:"4. Mezolit",h:"Mil. avv. 12–7-mingyilliklar",p:"Muzlik davri tugab, iqlim iliqlashdi. Inson <b>o‘q-yoy</b> yasashni o‘rgandi, hayvonlarni qo‘lga o‘rgata boshladi, ibtidoiy ziroatchilik va chorvachilikni boshladi. Manzilgohlar: <b>Obishir</b> (Farg‘ona), <b>Qo‘shilish</b> (Toshkent), <b>Machay</b> (Surxondaryo)."},
 {k:"fact",tag:"5. Neolit",h:"Mil. avv. 6–4-mingyilliklar",p:"Neolit boshlanishi <b>sopol idish yasashning kashf etilishi</b> bilan belgilanadi. Odam toshni silliqlash va parmalashni, mayda qurollar — <b>mikrolitlar</b> yasashni o‘rgandi; doimiy uylar qurib, o‘troq hayotga o‘tdi."},
 {k:"cases",tag:"6. Ikki xil xo‘jalik",h:"Katta burilish",items:[["O‘zlashtiruvchi","termachilik, ovchilik, baliqchilik",""],["Ishlab chiqaruvchi","dehqonchilik va chorvachilik",""],["Kulolchilik","loydan idish yasab, olovda pishirish",""],["To‘quvchilik","tola va jundan kiyim tayyorlash",""]]},
 {k:"list",nb:1,tag:"7. Xulosa",h:"Eslab qoling",items:["So‘nggi paleolit — kromanyon odami, urug‘ jamoalari.","Mezolit — o‘q-yoy, itni qo‘lga o‘rgatish.","Neolit — sopol idish, to‘quvchilik, o‘troq hayot.","O‘zlashtiruvchi xo‘jalikdan ishlab chiqaruvchi xo‘jalikka o‘tildi."]}
],
sims:[{type:"cards",title:"Uch davr — uch qadam",task:"Har bir davrning eng muhim kashfiyotini ayting.",cols:3,
  items:[["So‘nggi paleolit","Mil. avv. 40–12 ming yil.","Olov hosil qilish, boshpana, taqinchoqlar; kromanyon odami.","🔥"],["Mezolit","Mil. avv. 12–7 ming yil.","O‘q-yoy, itni qo‘lga o‘rgatish, ibtidoiy dehqonchilik.","🏹"],["Neolit","Mil. avv. 6–4 ming yil.","Sopol idish, to‘quvchilik, mikrolitlar, o‘troq hayot.","🏺"]]}],
problems:[
 {tag:"1-savol",text:"Nima uchun odam dastlab aynan itni xonakilashtirgan?",v:{},given:[],find:"?",steps:["It ovchilarga ovda yordam bergan.","U manzilgohni yirtqichlardan qo‘riqlagan.","It ovqat qoldiqlari bilan oziqlanib, odamga tez o‘rgangan."],answer:"Ov va qo‘riqlashda yordamchi"},
 {tag:"2-savol",text:"Neolit davriga oid manzilgohda qazishma o‘tkazilsa, nimalar topilishi mumkin?",v:{},given:[],find:"?",steps:["Sopol idish parchalari.","Silliqlangan va teshilgan tosh qurollar, mikrolitlar.","Doimiy uy qoldiqlari, don qoldiqlari, uy hayvonlari suyaklari."],answer:"Sopol, mikrolitlar, uy qoldiqlari"}
],
games:[
 {type:"bins",title:"Qaysi xo‘jalik?",bins:[["O‘zlashtiruvchi","#d9a066"],["Ishlab chiqaruvchi","#2fb35a"]],items:[["Ovchilik",0,""],["Dehqonchilik",1,""],["Termachilik",0,""],["Chorvachilik",1,""],["Baliqchilik",0,""]]},
 {type:"match",title:"Manzilgoh va joyi",pairs:[["Obishir","Farg‘ona vodiysi"],["Qo‘shilish","Toshkent vohasi"],["Machay","Surxondaryo"],["Ko‘lbuloq","Toshkent viloyati"]]},
 {type:"tf",title:"Rost yoki yolg‘on?",qs:[["O‘q-yoy mezolit davrida kashf etilgan.",true,""],["Neolit boshlanishi bronzaning kashf etilishi bilan belgilanadi.",false,"sopol idish yasashning kashf etilishi bilan"],["Bir nechta urug‘ qabilani tashkil etgan.",true,""]]}
],
test:[
 ["So‘nggi paleolitda yashagan zamonaviy qiyofadagi odam:",["Kromanyon","Neandertal","«Ishbilarmon odam»","«Tik yuruvchi odam»"],""],
 ["O‘q-yoy qaysi davrda kashf etilgan?",["Mezolitda","Neolitda","Eneolitda","Ilk paleolitda"],""],
 ["Mezolit davri yillari:",["mil. avv. 12–7-mingyilliklar","mil. avv. 40–12-mingyilliklar","mil. avv. 6–4-mingyilliklar","mil. avv. 4–3-mingyilliklar"],""],
 ["Machay manzilgohi qayerda?",["Surxondaryoda","Farg‘onada","Toshkentda","Xorazmda"],""],
 ["Mayda tosh qurollar qanday ataladi?",["Mikrolitlar","Chopperlar","Paykonlar","Omochlar"],""],
 ["Ishlab chiqaruvchi xo‘jalik:",["Dehqonchilik va chorvachilik","Ov va termachilik","Baliqchilik","Termachilik"],""]
]});
})();
