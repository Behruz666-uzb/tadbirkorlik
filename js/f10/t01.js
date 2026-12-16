/* Fizika 10 · 1-mavzu: Kuchlarni qo‘shish (darslik, 8–10-betlar) */
(function(){
function v(a,b,ang,col){/* kichik vektor chizmasi */var r=ang*Math.PI/180,x2=60+b*Math.cos(r)*9,y2=70-b*Math.sin(r)*9,R={x:a+b*Math.cos(r),y:b*Math.sin(r)},rx=60+R.x*9,ry=70-R.y*9;
 return '<svg viewBox="0 0 220 120"><line x1="60" y1="70" x2="'+(60+a*9)+'" y2="70" stroke="#22d3ee" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="70" x2="'+x2+'" y2="'+y2+'" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="70" x2="'+rx+'" y2="'+ry+'" stroke="#fbbf24" stroke-width="5" stroke-dasharray="8 5" stroke-linecap="round"/><circle cx="60" cy="70" r="6" fill="currentColor"/></svg>'}
var BOOK='<svg viewBox="0 0 320 300"><rect x="30" y="170" width="260" height="18" rx="4" fill="#92400e"/><path d="M60 188v100M260 188v100" stroke="#92400e" stroke-width="12"/><rect x="110" y="128" width="100" height="42" rx="4" fill="#ef4444"/><line x1="160" y1="150" x2="160" y2="250" stroke="#60a5fa" stroke-width="7"/><path d="M160 268l-14-24h28z" fill="#60a5fa"/><text x="176" y="258" font-family="Lora" font-style="italic" font-weight="700" font-size="26" fill="#60a5fa">F₁</text><line x1="160" y1="128" x2="160" y2="40" stroke="#4ade80" stroke-width="7"/><path d="M160 22l-14 24h28z" fill="#4ade80"/><text x="176" y="44" font-family="Lora" font-style="italic" font-weight="700" font-size="26" fill="#4ade80">F₂</text></svg>';
var fF='F = <span class="sq"><i>F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup> + 2F<sub>1</sub>F<sub>2</sub>cos α</i></span>';
PH.add({n:1,page:8,title:"Kuchlarni qo‘shish",video:"https://youtu.be/Qnq9rvyKs30",
hook:{q:"Qaysi guruh yutadi? a) Har bir o‘g‘il bola arqonni 300 N, har bir qiz esa undan 50 N kam kuch bilan tortsa; b) bittadan o‘g‘il va qiz bola o‘rin almashsa-chi?",
 a:"<b>a)</b> Chapda 2 ta o‘g‘il bola: 2 · 300 = <b>600 N</b>. O‘ngda 3 ta qiz: 3 · 250 = <b>750 N</b>. Qizlar yutadi — natijaviy kuch 150 N, katta kuch tomonga yo‘nalgan.<br><b>b)</b> Chapda o‘g‘il va qiz: 300 + 250 = 550 N, o‘ngda 2 qiz va o‘g‘il: 800 N. O‘ng guruh yana yutadi, farq 250 N ga oshadi."},
goals:["Muvozanatlashgan kuchlar","Muvozanatlashmagan kuchlar","Teng ta’sir etuvchi (natijaviy) kuch va tashkil etuvchi kuchlar","Ikki kuchni qo‘shish formulasi va uning xususiy hollari"],
theory:[
 {k:"def",tag:"1. Muvozanatlashgan kuchlar",h:"Nega kitob stol ustida tinch turadi?",term:"Muvozanatlashgan kuchlar",d:"jismning tinch holatini yoki harakat tezligini o‘zgartirmaydigan kuchlar.",
  p:"Kitobga ikki kuch ta’sir qiladi: <b>F<sub>1</sub></b> — og‘irlik kuchi, <b>F<sub>2</sub></b> — stolning normal reaksiya kuchi. Ular miqdoran teng, yo‘nalishi qarama-qarshi — yig‘indisi nolga teng.",
  svg:BOOK},
 {k:"law",tag:"Nyutonning I qonuni",h:"Muvozanat sharti",q:"Jismga qo‘shimcha kuchlar ta’sir qilmasa, u o‘zining nisbiy tinch holatini saqlaydi yoki to‘g‘ri chiziqli tekis harakatini davom ettiradi.",src:"Darslik, 1-mavzu",
  p:'<span class="fx"><span class="vec">F</span><sub>1</sub> + <span class="vec">F</span><sub>2</sub> + … + <span class="vec">F</span><sub>n</sub> = 0</span> bo‘lsa, <span class="fx">a = 0</span> va <span class="fx">υ = const</span>.'},
 {k:"list",tag:"2. Muvozanatlashmagan kuchlar",h:"Tezlik o‘zgarsa — kuchlar muvozanatlashmagan",items:["Suvda cho‘kayotgan jism","Joyidan qo‘zg‘alib, tezligini oshirayotgan avtomobil","Tezligini kamaytirib bekatga kirib kelayotgan poyezd","Yoqilg‘isi tugab to‘xtab qolgan avtomobilni itarish"],p:"<b>Muvozanatlashmagan kuchlar</b> — jism tezligining o‘zgarishiga sabab bo‘ladigan kuchlar."},
 {k:"def",tag:"3. Teng ta’sir etuvchi kuch",h:"Natijaviy kuch",term:"Teng ta’sir etuvchi kuch",d:"jismga ta’sir qiluvchi kuchlarning vektor yig‘indisi. Qo‘shiluvchi kuchlar esa <b>tashkil etuvchi kuchlar</b> deyiladi.",
  p:'<span class="fx"><span class="vec">F</span> = <span class="vec">F</span><sub>1</sub> + <span class="vec">F</span><sub>2</sub> + … + <span class="vec">F</span><sub>n</sub></span> — kuchlarning <b>yo‘nalishi ham, moduli ham</b> hisobga olinadi. Proyeksiyalar: <span class="fx">F<sub>x</sub> = x<sub>2</sub> − x<sub>1</sub></span>, <span class="fx">F<sub>y</sub> = y<sub>2</sub> − y<sub>1</sub></span>.'},
 {k:"formula",tag:"Ikki kuchni qo‘shish",h:"Umumiy formula",f:fF,vars:[["F","natijaviy kuch moduli","N"],["F<sub>1</sub>, F<sub>2</sub>","tashkil etuvchi kuchlar","N"],["α","F<sub>1</sub> va F<sub>2</sub> orasidagi burchak","°"]],p:"Natijaviy kuch parallelogramm qoidasi bilan topiladi: kuchlar parallelogrammning tomonlari, natijaviy kuch esa uning diagonali."},
 {k:"cases",tag:"Xususiy hollar",h:"Burchakka qarab formula soddalashadi",items:[["α = 0° — bir yo‘nalishda","F = F<sub>1</sub> + F<sub>2</sub>",v(7,5,0)],["α = 90° — o‘zaro tik",'F = <span class="sq"><i>F<sub>1</sub><sup>2</sup> + F<sub>2</sub><sup>2</sup></i></span>',v(7,5,90)],["α = 180° — qarama-qarshi","F = |F<sub>1</sub> − F<sub>2</sub>|",v(11,5,180)]]},
 {k:"fact",tag:"Bilasizmi?",h:"Parashyutchi",p:"Parashyut ochilgach, parashyutchi tez orada <b>o‘zgarmas tezlik</b> bilan tushadi: og‘irlik kuchi havoning qarshilik kuchi bilan muvozanatlashadi. Natijaviy kuch nolga teng, lekin parashyutchi harakatlanmoqda — Nyutonning I qonuni aynan shuni aytadi!"},
 {k:"reveal",tag:"Savollar",h:"O‘ylab ko‘ring",items:[["Nyutonning I qonunini muvozanatlashgan kuchlar orqali ifodalasa bo‘ladimi?","Ha: agar jismga ta’sir etayotgan kuchlar muvozanatlashgan (yig‘indisi nol) bo‘lsa, jism tinch turadi yoki to‘g‘ri chiziqli tekis harakatlanadi."],["Parashyutchi to‘g‘ri chiziqli tekis tushmoqda. Qaysi kuchlar muvozanatlashgan?","Og‘irlik kuchi va havoning qarshilik kuchi."],["Muvozanatlashgan va muvozanatlashmagan kuchlar nimasi bilan farq qiladi?","Birinchisi tezlikni o‘zgartirmaydi, ikkinchisi tezlikni (moduli yoki yo‘nalishini) o‘zgartiradi."],["Dvigateli o‘chirilgan avtomobil gorizontal yo‘lda tekis harakatlana oladimi?","Ishqalanish va havo qarshiligi tufayli yo‘q — kuchlar muvozanatlashmagan, avtomobil sekinlashadi."]]}
],
sims:[
 {type:"forces",title:"Kuchlar laboratoriyasi",task:"Strelka uchlarini surib, kuchlar orasidagi burchakni 0° dan 180° gacha o‘zgartiring. Natijaviy kuch qachon eng katta, qachon eng kichik bo‘ladi? «Uch kuch» holatida jism nega tinch turadi?",start:[[10,20],[8,110]]},
 {type:"tug",title:"Arqon tortish",task:"Darslikdagi savol: chapda 2 ta o‘g‘il bola (300 N), o‘ngda 3 ta qiz (250 N). «Tortish»ni bosing, so‘ng «O‘rin almashtirish» bilan b) savolni tekshiring."}
],
film:{art:"tug",scenes:[
 {cap:["Bugun maktabda sport kuni!","Eng qiziq musobaqa — arqon tortish."]},
 {cap:["Chapda ikki o‘g‘il bola, o‘ngda uch qiz.","Kim yutadi? Buni kuchlar hal qiladi!"]},
 {cap:["Har bir o‘g‘il 300 N, har bir qiz 250 N kuch bilan tortadi.","Chapga 600 N, o‘ngga 750 N."]},
 {cap:["Kuchlar muvozanatlashmadi — arqon o‘ngga siljidi.","Natijaviy kuch 150 N, u katta kuch tomonga yo‘nalgan."]},
 {cap:["Ustoz: «Qarama-qarshi kuchlar ayiriladi, bir yo‘nalishdagilar qo‘shiladi».","Natijaviy kuch — barcha kuchlarning vektor yig‘indisi."]},
 {cap:["Stol ustidagi kitobga ta’sir etuvchi kuchlar muvozanatlashgan — u tinch turadi.","Avtomobilni qo‘zg‘atish uchun esa muvozanatlashmagan kuch kerak!"]}
]},
problems:[
 {tag:"Namuna",text:"Orasidagi burchak {a}° ga, moduli {F1} N va {F2} N ga teng bo‘lgan ikki kuch jismning bir nuqtasiga qo‘yilgan. Bu kuchlarning teng ta’sir etuvchisini toping.",
  v:{F1:5,F2:5,a:120},rnd:{F1:[2,12,1],F2:[2,12,1],a:[0,180,15]},calc:function(v){v.cos=Math.cos(v.a*Math.PI/180);v.F=Math.sqrt(v.F1*v.F1+v.F2*v.F2+2*v.F1*v.F2*v.cos)},
  given:[["α","{a}","°"],["F<sub>1</sub>","{F1}","N"],["F<sub>2</sub>","{F2}","N"]],find:"F",
  steps:["Formula: "+fF,"cos {a}° = {cos}","F = √({F1}² + {F2}² + 2 · {F1} · {F2} · {cos}) = {F} N"],answer:"F = {F} N"},
 {tag:"1-mashq",text:"Arqon tortish musobaqasida 4 sportchi qatnashmoqda. Ikkitasi {a1} N va {a2} N kuch bilan o‘ngga, qolgan ikkitasi {b1} N va {b2} N kuch bilan chapga tortmoqda. Teng ta’sir etuvchi kuchning moduli va yo‘nalishini toping.",
  v:{a1:250,a2:300,b1:100,b2:350},rnd:{a1:[100,400,50],a2:[100,400,50],b1:[100,400,50],b2:[100,400,50]},calc:function(v){v.R=v.a1+v.a2;v.L=v.b1+v.b2;v.F=Math.abs(v.R-v.L);v.dir=v.R>v.L?"o‘ngga":v.R<v.L?"chapga":"— muvozanat"},ok:function(v){return v.R!==v.L},
  given:[["F<sub>o‘ng</sub>","{a1} + {a2}","N"],["F<sub>chap</sub>","{b1} + {b2}","N"]],find:"F",
  steps:["Kuchlar bir to‘g‘ri chiziqda, qarama-qarshi yo‘nalgan (α = 180°).","O‘ngga: {a1} + {a2} = {R} N; chapga: {b1} + {b2} = {L} N","F = |{R} − {L}| = {F} N, katta kuch tomonga — {dir}"],answer:"F = {F} N, {dir}"},
 {tag:"1-mashq",text:"Qiymatlari {F1} N va {F2} N bo‘lgan kuchlarning teng ta’sir etuvchisi {F} N bo‘lishi uchun ular o‘zaro qanday burchak ostida yo‘nalishi kerak?",
  v:{F1:30,F2:40,a:90},rnd:{F1:[10,60,10],F2:[10,60,10],a:[30,150,30]},calc:function(v){v.F=+Math.sqrt(v.F1*v.F1+v.F2*v.F2+2*v.F1*v.F2*Math.cos(v.a*Math.PI/180)).toFixed(1);v.c=(v.F*v.F-v.F1*v.F1-v.F2*v.F2)/(2*v.F1*v.F2)},
  given:[["F<sub>1</sub>","{F1}","N"],["F<sub>2</sub>","{F2}","N"],["F","{F}","N"]],find:"α",
  steps:["F² = F₁² + F₂² + 2F₁F₂ cos α dan: cos α = (F² − F₁² − F₂²) / (2F₁F₂)","cos α = ({F}² − {F1}² − {F2}²) / (2 · {F1} · {F2}) ≈ {c}","α ≈ {a}°"],answer:"α = {a}°"},
 {tag:"1-mashq",text:"Massasi {m1} kg va {m2} kg bo‘lgan ikki konkichi bir-birini {F} N kuch bilan itarsa, ularning tezlanishlarini toping.",
  v:{m1:60,m2:80,F:24},rnd:{m1:[40,80,5],m2:[45,100,5],F:[10,40,2]},calc:function(v){v.a1=v.F/v.m1;v.a2=v.F/v.m2},
  given:[["m<sub>1</sub>","{m1}","kg"],["m<sub>2</sub>","{m2}","kg"],["F","{F}","N"]],find:"a<sub>1</sub>, a<sub>2</sub>",
  steps:["Nyutonning III qonuni: ikkalasiga bir xil {F} N kuch ta’sir qiladi.","Nyutonning II qonuni: a = F / m","a₁ = {F} / {m1} = {a1} m/s²;  a₂ = {F} / {m2} = {a2} m/s²"],answer:"a₁ = {a1} m/s², a₂ = {a2} m/s²"}
],
games:[
 {type:"pickvec",title:"Natijaviy kuchni top",sub:"Vektorlarni ko‘z bilan qo‘shing",q:"Rang-barang kuchlar jismga ta’sir qilmoqda. Qaysi sariq strelka ularning natijaviy kuchi?"},
 {type:"bins",title:"Muvozanatmi?",sub:"Holatlarni saralang",bins:[["Muvozanatlashgan","#4ade80"],["Muvozanatlashmagan","#fb7185"]],items:[
  ["Stol ustida tinch turgan kitob",0,"Og‘irlik kuchi va tayanch reaksiya kuchi teng va qarama-qarshi."],["Tekis tushayotgan parashyutchi",0,"Tezlik o‘zgarmayapti — kuchlar muvozanatda."],["Suvda cho‘kayotgan tosh",1,"Tezligi ortib boradi."],["Joyidan qo‘zg‘alayotgan avtomobil",1,"Tezlik ortmoqda."],
  ["Tormozlanib bekatga kirayotgan poyezd",1,"Tezlik kamaymoqda."],["Ipga osilgan, tinch turgan qandil",0,"Og‘irlik kuchini ipning taranglik kuchi muvozanatlaydi."],["Suv ichida muallaq turgan jism",0,"Og‘irlik kuchi Arximed kuchi bilan muvozanatlashgan."],["Daraxtdan tushayotgan olma",1,"Erkin tushishda tezlik ortadi."],
  ["Tekis yo‘lda o‘zgarmas tezlikda ketayotgan avtobus",0,"Tortish kuchi qarshilik kuchlariga teng."],["Burilishda ketayotgan avtomobil",1,"Tezlik yo‘nalishi o‘zgarmoqda — natijaviy kuch noldan farqli."]]},
 {type:"match",title:"Juftini top",sub:"Burchak ↔ formula",pairs:[["α = 0°","F = F₁ + F₂"],["α = 90°",'<span class="fx">F = √(F₁² + F₂²)</span>'],["α = 180°","F = |F₁ − F₂|"],["3 N va 4 N, α = 90°","5 N"],["5 N va 5 N, α = 120°","5 N <small>(teng tomonli uchburchak)</small>"],["ΣF = 0","a = 0, υ = const"]]}
],
test:[
 ["Jismning tinch holatini yoki harakat tezligini o‘zgartirmaydigan kuchlar qanday ataladi?",["Muvozanatlashgan kuchlar","Muvozanatlashmagan kuchlar","Ishqalanish kuchlari","Tashkil etuvchi kuchlar"],"Ularning vektor yig‘indisi nolga teng."],
 ["Jismga ta’sir qiluvchi kuchlarning vektor yig‘indisi nima deyiladi?",["Teng ta’sir etuvchi kuch","Tashkil etuvchi kuch","Og‘irlik kuchi","Reaksiya kuchi"],""],
 ["6 N va 8 N kuchlar bir yo‘nalishda ta’sir qilmoqda. Natijaviy kuch?",["14 N","2 N","10 N","48 N"],"α = 0°: F = F₁ + F₂."],
 ["6 N va 8 N kuchlar qarama-qarshi yo‘nalgan. Natijaviy kuch?",["2 N","14 N","10 N","0 N"],"α = 180°: F = |F₁ − F₂|."],
 ["6 N va 8 N kuchlar o‘zaro tik yo‘nalgan. Natijaviy kuch?",["10 N","14 N","2 N","7 N"],"F = √(36 + 64) = 10 N."],
 ["Moduli 5 N dan bo‘lgan ikki kuch orasidagi burchak 120°. Natijaviy kuch?",["5 N","10 N","0 N","8,7 N"],"F = √(25 + 25 + 2·25·(−0,5)) = 5 N."],
 ["Jismga ta’sir etuvchi kuchlar muvozanatlashgan bo‘lsa, jism…",["tinch turadi yoki to‘g‘ri chiziqli tekis harakatlanadi","albatta to‘xtaydi","tezlanish bilan harakatlanadi","aylana bo‘ylab harakatlanadi"],"Nyutonning I qonuni."],
 ["Stol ustida tinch turgan kitobga qaysi kuchlar ta’sir qiladi?",["Og‘irlik kuchi va tayanchning reaksiya kuchi","Faqat og‘irlik kuchi","Faqat ishqalanish kuchi","Arximed kuchi"],""],
 ["Jism tezligining o‘zgarishiga qanday kuchlar sabab bo‘ladi?",["Muvozanatlashmagan kuchlar","Muvozanatlashgan kuchlar","Faqat ichki kuchlar","Hech qanday kuch"],""],
 ["30 N va 40 N kuchlarning natijaviysi 50 N. Kuchlar orasidagi burchak?",["90°","0°","180°","60°"],"30² + 40² = 50² — kuchlar o‘zaro tik."],
 ["Ikki kuchning natijaviysi qachon eng katta bo‘ladi?",["Kuchlar bir yo‘nalishda bo‘lganda","Qarama-qarshi bo‘lganda","O‘zaro tik bo‘lganda","Burchak 120° bo‘lganda"],""],
 ["60 kg va 80 kg massali ikki konkichi bir-birini 24 N kuch bilan itardi. 60 kg li konkichining tezlanishi?",["0,4 m/s²","0,3 m/s²","2,5 m/s²","1440 m/s²"],"a = F / m = 24 / 60."]
]
});
})();
