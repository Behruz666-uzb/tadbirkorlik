/* Fizika 10 · 33-mavzu: To‘liq zanjir uchun Om qonuni (darslik, 103–106-betlar) */
(function(){
var OM='I = <span class="fr"><i>ℰ</i><i>R + r</i></span>';
var cell='<svg viewBox="0 0 320 300"><path d="M40 70H280V250H40Z" fill="none" stroke="currentColor" stroke-width="5"/><rect x="20" y="120" width="40" height="70" style="fill:var(--bg)"/><line x1="18" y1="140" x2="62" y2="140" stroke="currentColor" stroke-width="5"/><line x1="28" y1="160" x2="52" y2="160" stroke="currentColor" stroke-width="10"/><rect x="18" y="178" width="44" height="16" rx="3" fill="#f472b6"/><text x="72" y="160" font-family="Lora" font-style="italic" font-weight="700" font-size="26" fill="currentColor">ℰ</text><text x="72" y="196" font-family="Lora" font-style="italic" font-weight="700" font-size="24" fill="#f472b6">r</text><rect x="258" y="120" width="44" height="80" rx="4" style="fill:var(--bg)" stroke="#fbbf24" stroke-width="5"/><text x="246" y="166" text-anchor="end" font-family="Lora" font-style="italic" font-weight="700" font-size="26" fill="#fbbf24">R</text><path d="M120 70h60" stroke="#22d3ee" stroke-width="5"/><path d="M190 70l-16-9v18z" fill="#22d3ee"/><text x="150" y="56" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="700" font-size="24" fill="#22d3ee">I</text></svg>';
PH.add({n:33,page:103,title:"To‘liq zanjir uchun Om qonuni",video:"https://youtu.be/kPtrjrtXmNw",
hook:{q:"Fonarning batareyasi eskirsa, lampochka nega xira yonadi? Batareyadagi «1,5 V» yozuvi o‘zgarmagan-ku!",
 a:"Batareyaning ham o‘z <b>ichki qarshiligi</b> <span class=\"fx\">r</span> bor. Eski batareyada u katta bo‘ladi. Tok <span class=\"fx\">I = ℰ/(R + r)</span> kamayadi, kuchlanishning bir qismi batareyaning o‘zida «yo‘qoladi» va lampochkaga kam qoladi. Bugun aynan shuni o‘rganamiz."},
goals:["Chetki kuchlar va elektr yurituvchi kuch (EYuK)","Tok manbaining ichki qarshiligi","To‘liq zanjir uchun Om qonuni","Qisqa tutashuv toki","Tok manbalarining turlari"],
theory:[
 {k:"def",tag:"1. Chetki kuchlar",h:"Zaryadlarni nima harakatlantiradi?",term:"Chetki kuchlar",d:"tok manbai ichida zaryadlarni elektr maydon kuchlariga qarshi ko‘chiradigan, elektrostatik bo‘lmagan kuchlar.",
  p:"Faqat elektrostatik kuchlar bilan doimiy tokni saqlab bo‘lmaydi. Manba ichida musbat zaryadlar «−» qutbdan «+» qutbga chetki kuchlar ta’sirida ko‘chadi. Bu kuchlar kimyoviy, mexanik, yorug‘lik yoki issiqlik tabiatiga ega bo‘lishi mumkin."},
 {k:"formula",tag:"2. Elektr yurituvchi kuch",h:"EYuK",f:'ℰ = <span class="fr"><i>A<sub>ch</sub></i><i>q</i></span>',vars:[["ℰ","elektr yurituvchi kuch","V"],["A<sub>ch</sub>","chetki kuchlarning ishi","J"],["q","ko‘chirilgan zaryad","C"]],p:"EYuK — chetki kuchlarning musbat zaryadni ko‘chirishda bajargan ishining shu zaryadga nisbati. <b>1 V = 1 J/C.</b>"},
 {k:"def",tag:"3. Ichki qarshilik",h:"Manbaning ham qarshiligi bor",term:"Ichki qarshilik r",d:"tok manbai ichidagi muhitning (elektrolit, elektrodlar va h.k.) tokka ko‘rsatadigan qarshiligi.",svg:cell,
  p:"To‘liq (berk) zanjir ikki qismdan iborat: <b>tashqi qism</b> — iste’molchi, qarshiligi <i>R</i>; <b>ichki qism</b> — manbaning o‘zi, qarshiligi <i>r</i>."},
 {k:"formula",tag:"4. Om qonuni",h:"To‘liq zanjir uchun",f:OM,vars:[["I","zanjirdagi tok kuchi","A"],["ℰ","manbaning EYuK","V"],["R","tashqi qarshilik","Ω"],["r","ichki qarshilik","Ω"]],p:'Energiya saqlanish qonunidan: <span class="fx">ℰ = IR + Ir</span>. Bunda <span class="fx">U = IR</span> — tashqi zanjirdagi (qutblardagi) kuchlanish, <span class="fx">Ir</span> — manba ichidagi kuchlanish tushuvi.'},
 {k:"cases",tag:"Xususiy hollar",h:"Uch holat",items:[["Zanjir uzilgan (R → ∞)","U = ℰ, I = 0"],["Odatiy ish (r ≪ R)","U ≈ ℰ"],["Qisqa tutashuv (R → 0)",'I<sub>q.t</sub> = <span class="fr"><i>ℰ</i><i>r</i></span>']],p:"Qisqa tutashuvda tok juda katta bo‘ladi — simlar qiziydi, yong‘in chiqishi mumkin. Shuning uchun zanjirlarga saqlagichlar o‘rnatiladi."},
 {k:"list",tag:"5. Tok manbalari",h:"Energiyaning qaysi turi elektr energiyaga aylanadi?",items:["<b>Elektrofor mashina</b> — mexanik energiya","<b>Termoelement</b> — ichki (issiqlik) energiya","<b>Fotoelement</b> — yorug‘lik energiyasi","<b>Galvanik element va akkumulyator</b> — kimyoviy energiya"]},
 {k:"fact",tag:"Bilasizmi?",h:"Batareya va akkumulyator farqi",p:"Galvanik elementda elektrodlar ishlash davomida yemiriladi — u qayta zaryadlanmaydi. <b>Akkumulyator</b> esa (masalan, sulfat kislota eritmasiga botirilgan qo‘rg‘oshin plastinkalar) tashqi manbadan qayta zaryadlanishi mumkin. Avtomobil akkumulyatorining ichki qarshiligi juda kichik — shuning uchun u starterga yuzlab amper tok bera oladi."},
 {k:"reveal",tag:"Savollar",h:"O‘ylab ko‘ring",items:[["EYuK nima?","Chetki kuchlarning birlik musbat zaryadni ko‘chirishda bajargan ishi: ℰ = A/q."],["Nega tok manbaining qutblaridagi kuchlanish EYuK dan kichik?","Kuchlanishning bir qismi (Ir) manbaning ichki qarshiligida tushadi: U = ℰ − Ir."],["Qachon U = ℰ bo‘ladi?","Zanjir uzilganda (I = 0) yoki ichki qarshilik nolga teng bo‘lganda."],["Qisqa tutashuv nega xavfli?","Tashqi qarshilik deyarli nol, tok I = ℰ/r juda katta — simlar qizib ketadi."]]}
],
sims:[
 {type:"circuit",title:"To‘liq zanjir",E:4.5,r:1,R:8,task:"Ichki qarshilik r ni oshiring — lampa yorug‘ligi, ampermetr va voltmetr ko‘rsatishi qanday o‘zgaradi? Kalitni uzib, voltmetr ℰ ni ko‘rsatishini tekshiring. Qisqa tutashuvni ham sinab ko‘ring!"}
],
film:{art:"battery",scenes:[
 {cap:["Tun. Yomg‘ir. Detektivning fonari xira yonmoqda…","«Batareyada 1,5 V yozilgan. Unda aybdor kim?»"]},
 {cap:["Tergov batareyaning ichidan boshlandi.","Gumondor — ichki qarshilik r. Eski batareyada u katta bo‘lib qolgan."]},
 {cap:["Dalil: I = ℰ / (R + r).","r ortsa — tok kamayadi, kuchlanishning bir qismi batareyaning o‘zida qoladi: ℰ = IR + Ir."]},
 {cap:["Yangi batareya — ichki qarshilik kichik.","Tok katta, lampochka yorqin. Ish yopildi!"]},
 {cap:["Ogohlantirish: qutblarni sim bilan to‘g‘ridan-to‘g‘ri ulamang!","Qisqa tutashuvda I = ℰ / r — juda katta tok, simlar qiziydi."]}
]},
problems:[
 {tag:"Namuna",text:"Tok manbaiga {R1} Ω qarshilik ulanganda zanjirdagi tok {I1} A, {R2} Ω qarshilik ulanganda esa {I2} A ga teng bo‘ldi. Manbaning EYuK va ichki qarshiligini toping.",
  v:{R1:2,R2:4,r:1,E:1.5},rnd:{R1:[1,5,1],R2:[6,12,1],r:[0.5,3,0.5],E:[1.5,12,1.5]},calc:function(v){v.I1=+(v.E/(v.R1+v.r)).toFixed(3);v.I2=+(v.E/(v.R2+v.r)).toFixed(3);v.rr=v.r;v.EE=v.E},
  given:[["R<sub>1</sub>","{R1}","Ω"],["I<sub>1</sub>","{I1}","A"],["R<sub>2</sub>","{R2}","Ω"],["I<sub>2</sub>","{I2}","A"]],find:"ℰ, r",
  steps:["Ikki holat uchun: ℰ = I₁(R₁ + r) va ℰ = I₂(R₂ + r)","I₁R₁ + I₁r = I₂R₂ + I₂r ⇒ r = (I₂R₂ − I₁R₁) / (I₁ − I₂)","r = ({I2} · {R2} − {I1} · {R1}) / ({I1} − {I2}) = {rr} Ω","ℰ = {I1} · ({R1} + {rr}) = {EE} V"],answer:"r = {rr} Ω; ℰ = {EE} V"},
 {tag:"27-mashq",text:"Ichki qarshiligi {r} Ω, EYuK {E} V bo‘lgan tok manbaiga tashqi qarshilik ulandi. Manba qutblaridagi kuchlanish {U} V bo‘lsa, tashqi qarshilik qancha?",
  v:{r:0.2,E:5,U:4.5},rnd:{r:[0.1,1,0.1],E:[3,12,1],U:[2,11.5,0.5]},ok:function(v){return v.U<v.E&&v.U>v.E*0.5},calc:function(v){v.Ir=v.E-v.U;v.I=v.Ir/v.r;v.R=v.U/v.I},
  given:[["r","{r}","Ω"],["ℰ","{E}","V"],["U","{U}","V"]],find:"R",
  steps:["Ichki qismdagi kuchlanish tushuvi: Ir = ℰ − U = {E} − {U} = {Ir} V","Tok: I = {Ir} / {r} = {I} A","R = U / I = {U} / {I} = {R} Ω"],answer:"R = {R} Ω"},
 {tag:"27-mashq",text:"Ichki qarshiligi {r} Ω bo‘lgan manbaga {R} Ω li tashqi qarshilik ulandi. Tashqi qarshilikdagi kuchlanish {U} V. Manbaning EYuK ni toping.",
  v:{r:2,R:5,U:10},rnd:{r:[0.5,4,0.5],R:[2,20,1],U:[2,24,1]},calc:function(v){v.I=v.U/v.R;v.E=v.I*(v.R+v.r)},
  given:[["r","{r}","Ω"],["R","{R}","Ω"],["U","{U}","V"]],find:"ℰ",
  steps:["I = U / R = {U} / {R} = {I} A","ℰ = I(R + r) = {I} · ({R} + {r}) = {E} V"],answer:"ℰ = {E} V"},
 {tag:"27-mashq",text:"Tok manbaiga {R1} Ω qarshilik ulanganda tok I ga, {R2} Ω qarshilik ulanganda esa I/2 ga teng bo‘ldi. Manbaning ichki qarshiligini toping.",
  v:{R1:1.5,R2:4},rnd:{R1:[0.5,4,0.5],R2:[5,12,1]},calc:function(v){v.r=v.R2-2*v.R1},ok:function(v){return v.R2>2*v.R1},
  given:[["R<sub>1</sub>","{R1}","Ω"],["R<sub>2</sub>","{R2}","Ω"],["I<sub>2</sub>","I<sub>1</sub>/2",""]],find:"r",
  steps:["ℰ = I(R₁ + r) va ℰ = (I/2)(R₂ + r)","2(R₁ + r) = R₂ + r ⇒ r = R₂ − 2R₁","r = {R2} − 2 · {R1} = {r} Ω"],answer:"r = {r} Ω"},
 {tag:"27-mashq",text:"EYuK {E} V, ichki qarshiligi {r} Ω bo‘lgan manbaga {R} Ω qarshilik ulandi. Manba qutblaridagi kuchlanishni toping.",
  v:{E:6,r:2,R:4},rnd:{E:[1.5,24,1.5],r:[0.5,4,0.5],R:[1,20,1]},calc:function(v){v.I=v.E/(v.R+v.r);v.U=v.I*v.R},
  given:[["ℰ","{E}","V"],["r","{r}","Ω"],["R","{R}","Ω"]],find:"U",
  steps:[OM+" = {E} / ({R} + {r}) = {I} A","U = IR = {I} · {R} = {U} V"],answer:"U = {U} V"},
 {tag:"27-mashq",text:"EYuK {E} V, ichki qarshiligi {r} Ω bo‘lgan manbaning qisqa tutashuv tokini toping.",
  v:{E:3,r:0.6},rnd:{E:[1.5,24,1.5],r:[0.1,2,0.1]},calc:function(v){v.I=v.E/v.r},
  given:[["ℰ","{E}","V"],["r","{r}","Ω"]],find:"I<sub>q.t</sub>",
  steps:["Qisqa tutashuvda R ≈ 0","I<sub>q.t</sub> = ℰ / r = {E} / {r} = {I} A"],answer:"I<sub>q.t</sub> = {I} A"}
],
games:[
 {type:"updown",title:"Nima bo‘ladi?",sub:"Zanjirdagi o‘zgarishlar",qs:[
  ["Tashqi qarshilik R oshirildi. Zanjirdagi tok…","down","I = ℰ/(R + r)."],
  ["Tashqi qarshilik R oshirildi. Manba qutblaridagi kuchlanish U…","up","U = ℰ − Ir; tok kamaysa, Ir kamayadi."],
  ["Batareya eskirib, ichki qarshiligi ortdi. Lampochka yorug‘ligi…","down","Tok kamayadi."],
  ["Kalit uzildi. Voltmetr (manba qutblarida) ko‘rsatishi…","up","I = 0 ⇒ U = ℰ — eng katta qiymat."],
  ["Ichki qarshilik ortdi. Qisqa tutashuv toki…","down","I = ℰ/r."],
  ["Manbaning EYuK ikki marta oshirildi (R va r o‘zgarmas). Tok…","up","I ~ ℰ."],
  ["Lampa o‘rniga xuddi shunday lampa qo‘yildi. Tok…","same","R, r va ℰ o‘zgarmadi."],
  ["Tashqi qarshilik nolga yaqinlashtirildi. Manba ichidagi kuchlanish tushuvi Ir…","up","Qisqa tutashuvda deyarli butun EYuK manba ichida tushadi."]]},
 {type:"bins",title:"Qaysi energiya?",sub:"Manbalarni saralang",bins:[["Kimyoviy","#4ade80"],["Mexanik","#fbbf24"],["Yorug‘lik","#22d3ee"],["Issiqlik","#fb7185"]],items:[
  ["Galvanik element (batareyka)",0,"Kimyoviy reaksiya hisobiga."],["Avtomobil akkumulyatori",0,"Qo‘rg‘oshin plastinkalar va sulfat kislota."],["Telefon akkumulyatori",0,""],["Elektrofor mashina",1,"Disklarni aylantirish — mexanik ish."],
  ["Velosiped dinamosi",1,"G‘ildirak aylanishi."],["Quyosh batareyasi",2,"Fotoelement."],["Kalkulyatordagi fotoelement",2,""],["Termoelement (termopara)",3,"Ikki xil metall kavsharining qizishi."]]},
 {type:"estimate",title:"Tokni taxmin qil",sub:"Hisoblamay, ko‘z bilan",n:5,rounds:[
  {q:"Zanjirdagi tok kuchi qancha?",art:"circ",E:6,r:1,R:5,min:0,max:6,step:0.1,unit:"A",ans:1,why:"I = 6 / (5 + 1) = 1 A."},
  {q:"Zanjirdagi tok kuchi qancha?",art:"circ",E:12,r:2,R:4,min:0,max:6,step:0.1,unit:"A",ans:2,why:"I = 12 / 6 = 2 A."},
  {q:"Voltmetr R dagi kuchlanishni ko‘rsatadi. U qancha?",art:"circ",E:6,r:2,R:4,min:0,max:6,step:0.1,unit:"V",ans:4,why:"I = 1 A, U = IR = 4 V."},
  {q:"Qisqa tutashuv qilsak, tok qancha bo‘ladi?",art:"circ",E:3,r:0.6,R:0,min:0,max:10,step:0.1,unit:"A",ans:5,why:"I = ℰ/r = 3 / 0,6 = 5 A."},
  {q:"Zanjirdagi tok kuchi qancha?",art:"circ",E:4.5,r:0.5,R:2.5,min:0,max:5,step:0.1,unit:"A",ans:1.5,why:"I = 4,5 / 3 = 1,5 A."},
  {q:"Manba ichidagi kuchlanish tushuvi Ir qancha?",art:"circ",E:9,r:1,R:2,min:0,max:9,step:0.1,unit:"V",ans:3,why:"I = 3 A, Ir = 3 V."}]},
 {type:"match",title:"Juftini top",sub:"Tushuncha ↔ formula",pairs:[["To‘liq zanjir uchun Om qonuni",OM],["EYuK",'ℰ = A<sub>ch</sub> / q'],["Qisqa tutashuv toki","I = ℰ / r"],["Qutblardagi kuchlanish","U = ℰ − Ir"],["1 volt","1 J / C"],["Uzilgan zanjirda","U = ℰ"]]}
],
test:[
 ["Tok manbai ichida zaryadlarni ko‘chiradigan elektrostatik bo‘lmagan kuchlar qanday ataladi?",["Chetki kuchlar","Kulon kuchlari","Lorens kuchlari","Elastiklik kuchlari"],""],
 ["EYuK birligi:",["V","A","Ω","J"],"1 V = 1 J/C."],
 ["To‘liq zanjir uchun Om qonuni:",["I = ℰ/(R + r)","I = U/R","I = ℰ·r","I = (R + r)/ℰ"],""],
 ["Qisqa tutashuv toki formulasi:",["I = ℰ/r","I = ℰ/R","I = ℰ·r","I = 0"],""],
 ["ℰ = 6 V, r = 2 Ω, R = 4 Ω. Qutblardagi kuchlanish:",["4 V","6 V","2 V","3 V"],"I = 1 A, U = 4 V."],
 ["ℰ = 3 V, r = 0,6 Ω. Qisqa tutashuv toki:",["5 A","1,8 A","0,2 A","3,6 A"],""],
 ["Tashqi qarshilik ortsa, manba qutblaridagi kuchlanish…",["ortadi","kamayadi","o‘zgarmaydi","nolga teng bo‘ladi"],"U = ℰ − Ir, tok kamayadi."],
 ["Qaysi tok manbaida yorug‘lik energiyasi elektr energiyasiga aylanadi?",["Fotoelement","Termoelement","Akkumulyator","Elektrofor mashina"],""],
 ["Termoelementda qanday energiya elektr energiyasiga aylanadi?",["Ichki (issiqlik)","Kimyoviy","Mexanik","Yorug‘lik"],""],
 ["Zanjir uzilganda manba qutblaridagi kuchlanish…",["EYuK ga teng","nolga teng","Ir ga teng","cheksiz katta"],"I = 0 ⇒ U = ℰ."],
 ["r = 2 Ω, R = 5 Ω, U = 10 V. Manbaning EYuK:",["14 V","10 V","12 V","7 V"],"I = 2 A, ℰ = 2 · 7 = 14 V."],
 ["Batareya eskirganda asosan nima o‘zgaradi?",["Ichki qarshiligi ortadi","EYuK keskin ortadi","Tashqi qarshilik kamayadi","Zaryad belgisi o‘zgaradi"],""]
]
});
})();
