/* Fizika 10 · 16-mavzu: Prujinali va matematik mayatniklar (darslik, 52–53-betlar) */
(function(){
var T='T = 2π<span class="sq"><i><span class="fr"><i>m</i><i>k</i></span></i></span>',Tm='T = 2π<span class="sq"><i><span class="fr"><i>l</i><i>g</i></span></i></span>';
var spring='<svg viewBox="0 0 300 320"><rect x="90" y="10" width="120" height="12" fill="#94a3b8"/><path d="M150 22l20 12-40 16 40 16-40 16 40 16-40 16 40 16-20 10" fill="none" stroke="#a78bfa" stroke-width="5" stroke-linejoin="round"/><rect x="115" y="160" width="70" height="56" rx="8" fill="#a78bfa"/><text x="150" y="196" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="700" font-size="26" fill="#0b1020">m</text><path d="M230 160v56" stroke="#fbbf24" stroke-width="4"/><path d="M230 140v20M222 152l8 10 8-10" stroke="#fbbf24" stroke-width="3" fill="none"/><text x="240" y="196" font-family="Lora" font-style="italic" font-size="24" fill="#fbbf24">Δx</text><path d="M150 216v70" stroke="#fb7185" stroke-width="5" stroke-dasharray="1 0"/><path d="M150 300l-10-18h20z" fill="#fb7185"/><text x="160" y="276" font-family="Lora" font-style="italic" font-weight="700" font-size="22" fill="#fb7185">F = −kΔx</text></svg>';
var mpend='<svg viewBox="0 0 300 320"><rect x="80" y="10" width="140" height="12" fill="#94a3b8"/><line x1="150" y1="22" x2="150" y2="250" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/><line x1="150" y1="22" x2="230" y2="236" stroke="currentColor" stroke-width="3"/><circle cx="230" cy="240" r="18" fill="#22d3ee"/><path d="M150 80a58 58 0 0120 -4" fill="none" stroke="#fbbf24" stroke-width="3"/><text x="160" y="110" font-family="Lora" font-style="italic" font-size="22" fill="#fbbf24">α</text><text x="196" y="140" font-family="Lora" font-style="italic" font-weight="700" font-size="24" fill="currentColor">l</text><path d="M230 258v52" stroke="#60a5fa" stroke-width="5"/><path d="M230 316l-9-16h18z" fill="#60a5fa"/><text x="242" y="306" font-family="Lora" font-style="italic" font-weight="700" font-size="22" fill="#60a5fa">mg</text></svg>';
var swings='<svg viewBox="0 0 420 220"><path d="M20 20H400" stroke="#94a3b8" stroke-width="8"/><path d="M100 20v170M150 20v170" stroke="currentColor" stroke-width="3"/><rect x="88" y="186" width="74" height="12" rx="3" fill="#fbbf24"/><path d="M270 20v90M320 20v90" stroke="currentColor" stroke-width="3"/><rect x="258" y="106" width="74" height="12" rx="3" fill="#22d3ee"/><text x="125" y="216" text-anchor="middle" font-family="Exo 2" font-weight="800" font-size="18" fill="#fbbf24">baland</text><text x="295" y="140" text-anchor="middle" font-family="Exo 2" font-weight="800" font-size="18" fill="#22d3ee">past</text></svg>';
PH.add({n:16,page:52,title:"Prujinali va matematik mayatniklar",video:"https://youtu.be/LvxWy3mFJ00",
hook:{q:"Qanday arg‘imchoqni tanlash yaxshiroq — balandnimi yoki pastnimi? Nima uchun?",art:swings,
 a:"Bu siz nimani xohlashingizga bog‘liq! Ipi uzun (baland) arg‘imchoq <b>sekin va salobatli</b> tebranadi — davri katta: <span class=\"fx\">T = 2π√(l/g)</span>. Ipi qisqa arg‘imchoq <b>tez-tez</b> tebranadi. Ip uzunligi 4 marta ortsa, davr 2 marta ortadi. E’tibor bering: davr sizning massangizga bog‘liq emas!"},
goals:["Prujinali mayatnik: elastiklik kuchi va tebranish davri","Matematik mayatnik va Gyuygens formulasi","Tebranish davri nimalarga bog‘liq, nimalarga bog‘liq emas","Davr, chastota va siklik chastota orasidagi bog‘lanish"],
theory:[
 {k:"def",tag:"1. Prujinali mayatnik",h:"Prujinaga osilgan yuk",term:"Prujinali mayatnik",d:"prujinaga mahkamlangan va elastiklik kuchi ta’sirida tebranadigan jism.",svg:spring,
  p:'Prujinaga yuk osilganda hosil bo‘ladigan elastiklik kuchi: <span class="fx">F = −kΔx</span>, bunda <i>k</i> — prujinaning bikrligi, <i>Δx</i> — prujinaning cho‘zilishi yoki siqilishi. «Minus» kuch doim muvozanat vaziyati tomon yo‘nalganini bildiradi.'},
 {k:"formula",tag:"Prujinali mayatnik",h:"Siljish va siklik chastota",f:'x = A cos ωt, &nbsp; ω = <span class="sq"><i><span class="fr"><i>k</i><i>m</i></span></i></span>',vars:[["x","muvozanatdan siljish","m"],["A","amplituda","m"],["ω","siklik chastota","rad/s"],["k","prujina bikrligi","N/m"],["m","yuk massasi","kg"]],p:"Yukni muvozanat vaziyatidan A amplitudagacha cho‘zib qo‘yib yuborsak, u garmonik tebranadi."},
 {k:"formula",tag:"Prujinali mayatnik",h:"Davr va chastota",f:T+' , &nbsp; ν = <span class="fr"><i>1</i><i>2π</i></span><span class="sq"><i><span class="fr"><i>k</i><i>m</i></span></i></span>',vars:[["T","tebranish davri — bitta to‘liq tebranish vaqti","s"],["ν","chastota — 1 s dagi tebranishlar soni","Hz"]],p:"Massa katta — davr katta (sekin tebranadi). Prujina bikr — davr kichik (tez tebranadi)."},
 {k:"def",tag:"2. Matematik mayatnik",h:"Ipga osilgan kichik jism",term:"Matematik mayatnik",d:"uzun, cho‘zilmaydigan, vaznsiz ipga osilgan va og‘irlik kuchi ta’sirida tebranadigan jism.",svg:mpend,
  p:"Qarshilik kuchlari hisobga olinmasa, matematik mayatnik faqat og‘irlik kuchi ta’sirida garmonik tebranadi. Siljish ham xuddi shunday yoziladi: <span class=\"fx\">x = A cos ωt</span>."},
 {k:"formula",tag:"Gyuygens formulasi",h:"Matematik mayatnikning davri",f:Tm,vars:[["l","mayatnik (ip) uzunligi","m"],["g","erkin tushish tezlanishi","m/s²"]],p:'Siklik chastota <span class="fx">ω = √(g/l)</span>, chastota <span class="fx">ν = <span class="fr"><i>1</i><i>2π</i></span>√(g/l)</span>. Bu formula golland olimi <b>Xristian Gyuygens</b> nomi bilan ataladi.'},
 {k:"cases",tag:"Taqqoslash",h:"Davr nimaga bog‘liq?",items:[["Prujinali mayatnik: massa va bikrlikka",T],["Matematik mayatnik: uzunlik va g ga",Tm],["Amplitudaga (kichik og‘ishlarda)","bog‘liq emas"]]},
 {k:"fact",tag:"Tarix",h:"Galiley va qandil",p:"Rivoyatlarga ko‘ra, yosh <b>Galileo Galiley</b> 1583-yilda Piza soboridagi tebranayotgan qandilni kuzatib, o‘z tomir urishi bilan vaqtni o‘lchagan: qandil katta yoki kichik og‘ganda ham bir tebranishga bir xil vaqt ketgan. 1656-yilda <b>Gyuygens</b> shu xossadan foydalanib birinchi mayatnikli soatni yasagan."},
 {k:"reveal",tag:"Savollar",h:"O‘ylab ko‘ring",items:[["Prujinali mayatnikning siklik chastotasini 2 marta oshirish uchun qanday kattaliklarni necha marta o‘zgartirish kerak?","ω = √(k/m): bikrlikni 4 marta oshirish yoki massani 4 marta kamaytirish kerak."],["Matematik mayatnik qanday kuch hisobiga tebranadi?","Og‘irlik kuchi hisobiga (aniqrog‘i, uning trayektoriyaga urinma tashkil etuvchisi hisobiga)."],["Qanday shartda matematik mayatnikning tebranishi garmonik bo‘ladi?","Og‘ish burchagi kichik bo‘lganda va qarshilik kuchlari hisobga olinmaganda."],["Muvozanatdan chiqarilgan mayatnikning siljish ifodasi qanday ko‘rinishda bo‘ladi?","Ikkala mayatnik uchun ham x = A cos ωt; faqat ω har xil: √(k/m) yoki √(g/l)."]]}
],
sims:[
 {type:"pendulum",title:"Mayatnik laboratoriyasi",mode:"math",task:"Ip uzunligini 4 marta oshiring — davr necha marta ortdi? Massani o‘zgartirib ko‘ring — davr o‘zgaradimi? Mayatnikni Oyga olib boring! Sekundomer bilan 10 ta tebranish vaqtini o‘lchab, T = t/N ni hisoblang."},
 {type:"pendulum",title:"Prujinali mayatnik",mode:"spring",task:"Yuk massasini 4 marta oshiring — davr qanday o‘zgaradi? Bikrlikni oshirsak-chi? Amplituda davrga ta’sir qiladimi?"}
],
film:{art:"pendulum",scenes:[
 {cap:["1583-yil. Piza sobori.","Yosh Galiley shiftdagi tebranayotgan qandilga tikilib qoldi…","U o‘z tomir urishini sanab, vaqtni o‘lchay boshladi."]},
 {cap:["Qandil katta og‘sa ham, kichik og‘sa ham — bitta tebranish bir xil vaqt oldi!","Kichik og‘ishlarda davr amplitudaga bog‘liq emas."]},
 {cap:["1656-yil. Gollandiya.","Xristian Gyuygens bu xossadan birinchi mayatnikli soatni yasadi.","U davr formulasini ham topdi: T = 2π√(l/g)."]},
 {cap:["Bugun: arg‘imchoqlar.","Ipi uzun arg‘imchoq sekin, qisqasi esa tez tebranadi.","Massa ahamiyatsiz — kattalar ham, bolalar ham bir xil davr bilan uchadi."]},
 {cap:["Agar mayatnikni Oyga olib borsak-chi?","U yerda g taxminan 6 marta kichik — davr qariyb 2,5 marta ortadi."]}
]},
problems:[
 {tag:"Namuna",text:"Birinchi mayatnikning tebranish davri {T1} s, ikkinchisiniki {T2} s. Uzunligi shu mayatniklar uzunliklari yig‘indisiga teng bo‘lgan matematik mayatnikning tebranish davri qanday?",
  v:{T1:3,T2:4},rnd:{T1:[1,6,1],T2:[1,8,1]},calc:function(v){v.T=Math.sqrt(v.T1*v.T1+v.T2*v.T2)},
  given:[["T<sub>1</sub>","{T1}","s"],["T<sub>2</sub>","{T2}","s"],["l","l<sub>1</sub> + l<sub>2</sub>",""]],find:"T",
  steps:['T = 2π√(l/g) ⇒ l = <span class="fr"><i>gT²</i><i>4π²</i></span>, ya’ni l ~ T²',"l = l₁ + l₂ bo‘lgani uchun T² = T₁² + T₂²","T = √({T1}² + {T2}²) = {T} s"],answer:"T = {T} s"},
 {tag:"13-mashq",text:"Matematik mayatnikning uzunligi {n} marta kamaytirilsa, uning erkin tebranish davri qanday o‘zgaradi?",
  v:{n:16,k:4},rnd:{k:[2,10,1]},calc:function(v){v.n=v.k*v.k},
  given:[["l<sub>2</sub>","l<sub>1</sub> / {n}",""]],find:"T<sub>1</sub> / T<sub>2</sub>",
  steps:["T = 2π√(l/g) — davr uzunlikning kvadrat ildiziga proporsional.",'<span class="fr"><i>T<sub>1</sub></i><i>T<sub>2</sub></i></span> = √(l₁/l₂) = √{n} = {k}'],answer:"{k} marta kamayadi"},
 {tag:"13-mashq",text:"Erkin tebranayotgan mayatnik 1 minutda chetki vaziyatga {N} marta og‘adi. Uning tebranish chastotasi qancha?",
  v:{N:15},rnd:{N:[10,60,5]},calc:function(v){v.nu=v.N/60},
  given:[["t","60","s"],["N","{N}",""]],find:"ν",
  steps:["Darslik javobiga ko‘ra, har bir chetki vaziyatga (bir tomonga) og‘ish bitta to‘liq tebranishga mos keladi.","ν = N / t = {N} / 60 = {nu} Hz"],answer:"ν = {nu} Hz"},
 {tag:"13-mashq",text:"{F} N kuch ta’sirida prujina {x} cm ga cho‘zildi. Shu prujinaga osilgan massasi {m} kg bo‘lgan yukning tebranish davri qancha?",
  v:{F:6,x:1.5,m:1},rnd:{F:[2,12,1],x:[0.5,5,0.5],m:[0.2,3,0.2]},calc:function(v){v.k=v.F/(v.x/100);v.T=2*Math.PI*Math.sqrt(v.m/v.k)},
  given:[["F","{F}","N"],["Δx","{x} cm",""],["m","{m}","kg"]],find:"T",
  steps:["Bikrlik: k = F / Δx = {F} / ({x} · 10⁻²) = {k} N/m",T,"T = 2 · 3,14 · √({m} / {k}) ≈ {T} s"],answer:"T ≈ {T} s"},
 {tag:"13-mashq",text:"Prujinaga osilgan yuk 1 minutda {N} marta tebrandi. Tebranishning chastotasi va siklik chastotasini toping.",
  v:{N:36},rnd:{N:[12,120,6]},calc:function(v){v.nu=v.N/60;v.w=2*Math.PI*v.nu;v.wp=2*v.nu},
  given:[["t","60","s"],["N","{N}",""]],find:"ν, ω",
  steps:["ν = N / t = {N} / 60 = {nu} Hz","ω = 2πν = {wp}π ≈ {w} rad/s"],answer:"ν = {nu} Hz; ω = {wp}π ≈ {w} rad/s"}
],
games:[
 {type:"estimate",title:"Davrni ko‘z bilan top",sub:"Qarab turing va taxmin qiling",n:5,rounds:[
  {q:"Bu mayatnikning tebranish davri qancha?",art:"pend",l:1,min:0.5,max:4,step:0.1,unit:"s",ans:2,why:"T = 2π√(1/9,81) ≈ 2,0 s — «sekundli mayatnik»."},
  {q:"Ip qisqaroq. Davr qancha?",art:"pend",l:0.25,min:0.3,max:3,step:0.1,unit:"s",ans:1,why:"Uzunlik 4 marta kichik — davr 2 marta kichik: ≈ 1,0 s."},
  {q:"Uzun mayatnik. Davrni taxmin qiling.",art:"pend",l:2.2,min:1,max:5,step:0.1,unit:"s",ans:3,why:"T = 2π√(2,2/9,81) ≈ 3,0 s."},
  {q:"Bu mayatnik Oyda! Davr qancha?",art:"pend",l:1,g:1.62,min:1,max:8,step:0.1,unit:"s",ans:4.9,why:"g ≈ 6 marta kichik ⇒ T ≈ 2,45 marta katta: ≈ 4,9 s."},
  {q:"Prujinali mayatnik. Davr qancha?",art:"spring",k:40,m:1,min:0.2,max:3,step:0.05,unit:"s",ans:1,why:"T = 2π√(1/40) ≈ 0,99 s."},
  {q:"Bikr prujina, yengil yuk. Davr qancha?",art:"spring",k:160,m:0.4,min:0.1,max:2,step:0.05,unit:"s",ans:0.31,why:"T = 2π√(0,4/160) ≈ 0,31 s."},
  {q:"Og‘ir yuk, yumshoq prujina. Davr qancha?",art:"spring",k:20,m:2,min:0.5,max:4,step:0.05,unit:"s",ans:2,why:"T = 2π√(2/20) ≈ 1,99 s."}]},
 {type:"updown",title:"Davr qanday o‘zgaradi?",sub:"Oshadi · kamayadi · o‘zgarmaydi",qs:[
  ["Matematik mayatnik ipining uzunligi 4 marta oshirildi. Davr…","up","T ~ √l: 2 marta ortadi."],
  ["Matematik mayatnik yukining massasi 2 marta oshirildi. Davr…","same","Gyuygens formulasida massa yo‘q."],
  ["Prujinali mayatnik yukining massasi 4 marta oshirildi. Davr…","up","T ~ √m: 2 marta ortadi."],
  ["Prujina bikrroq prujinaga almashtirildi. Davr…","down","T ~ 1/√k."],
  ["Mayatnikli soat Oyga olib borildi. Mayatnik davri…","up","g kichik ⇒ T katta. Soat orqada qoladi."],
  ["Mayatnik kichikroq burchakka og‘dirib qo‘yib yuborildi. Davr…","same","Kichik og‘ishlarda davr amplitudaga bog‘liq emas."],
  ["Mayatnik ipi qisqartirildi. Tebranish chastotasi…","up","Davr kamayadi, chastota ν = 1/T ortadi."],
  ["Prujinali mayatnik Oyga olib borildi. Davr…","same","T = 2π√(m/k) — g ga bog‘liq emas!"]]},
 {type:"match",title:"Juftini top",sub:"Kattalik ↔ formula",pairs:[["Prujinali mayatnik davri",T],["Matematik mayatnik davri",Tm],["Elastiklik kuchi","F = −kΔx"],["Siljish","x = A cos ωt"],["Chastota va davr","ν = 1 / T"],["Siklik chastota","ω = 2πν"]]}
],
test:[
 ["Prujinaga mahkamlangan va elastiklik kuchi ta’sirida tebranadigan jism nima deyiladi?",["Prujinali mayatnik","Matematik mayatnik","Fizik mayatnik","Gyuygens soati"],""],
 ["Matematik mayatnikning tebranish davri formulasi:",["T = 2π√(l/g)","T = 2π√(m/k)","T = 2π√(g/l)","T = 1/ν²"],"Gyuygens formulasi."],
 ["Prujinali mayatnikning tebranish davri formulasi:",["T = 2π√(m/k)","T = 2π√(k/m)","T = 2π√(l/g)","T = kΔx"],""],
 ["Matematik mayatnik uzunligi 16 marta kamaytirilsa, davri…",["4 marta kamayadi","16 marta kamayadi","4 marta ortadi","o‘zgarmaydi"],"T ~ √l."],
 ["Matematik mayatnik yukining massasi 2 marta oshirilsa, davri…",["o‘zgarmaydi","√2 marta ortadi","2 marta ortadi","2 marta kamayadi"],""],
 ["Matematik mayatnik qaysi kuch ta’sirida tebranadi?",["Og‘irlik kuchi","Elastiklik kuchi","Ishqalanish kuchi","Arximed kuchi"],""],
 ["Prujinali mayatnikning siklik chastotasini 2 marta oshirish uchun bikrlikni…",["4 marta oshirish kerak","2 marta oshirish kerak","2 marta kamaytirish kerak","4 marta kamaytirish kerak"],"ω = √(k/m)."],
 ["Bikrligi 400 N/m prujinaga 1 kg yuk osilgan. Davr taxminan:",["0,314 s","3,14 s","0,05 s","20 s"],"T = 2π√(1/400) = 2π/20."],
 ["Yuk 1 minutda 36 marta tebrandi. Chastota:",["0,6 Hz","36 Hz","1,67 Hz","6 Hz"],"ν = 36/60."],
 ["Davrlari 3 s va 4 s bo‘lgan mayatniklar uzunliklari yig‘indisiga teng mayatnikning davri:",["5 s","7 s","1 s","12 s"],"T = √(9 + 16)."],
 ["Mayatnikli soat Oyda qanday ishlaydi?",["Orqada qoladi","Oldinga ketadi","Aniq ishlaydi","To‘xtab qoladi"],"Oyda g kichik ⇒ davr katta ⇒ soat sekin yuradi."],
 ["Birinchi mayatnikli soatni kim yasagan?",["Xristian Gyuygens","Isaak Nyuton","Aleksandr Volta","Mixail Lomonosov"],"1656-yil."]
]
});
})();
