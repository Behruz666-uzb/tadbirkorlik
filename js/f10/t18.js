/* Fizika 10 · 18-mavzu: Mexanik to‘lqinlar (darslik, 55–56-betlar) · ikki tilli */
(function(){
var TW='<svg viewBox="0 0 380 240"><path d="M10 80'+(function(){var d="";for(var x=10;x<=370;x+=5)d+="L"+x+" "+(80-34*Math.sin((x-10)/180*2*Math.PI)).toFixed(1);return d})()+'" fill="none" stroke="#22d3ee" stroke-width="4"/><path d="M55 30H235" stroke="#fbbf24" stroke-width="2"/><path d="M55 22v16M235 22v16" stroke="#fbbf24" stroke-width="2"/><text x="136" y="22" font-family="Lora" font-style="italic" font-weight="700" font-size="18" fill="#fbbf24">λ</text><path d="M300 80h60" stroke="#4ade80" stroke-width="3"/><path d="M366 80l-10-6v12z" fill="#4ade80"/><path d="M100 110v-56" stroke="#fb7185" stroke-width="3"/><path d="M100 50l-6 10h12z" fill="#fb7185"/><path d="M100 110l-6-10h12z" fill="#fb7185"/>'+
 (function(){var s="";for(var i=0;i<26;i++){var x=14+i*14+6*Math.sin(i/26*4*Math.PI);s+='<line x1="'+x.toFixed(1)+'" y1="160" x2="'+x.toFixed(1)+'" y2="220" stroke="#a78bfa" stroke-width="3"/>'}return s})()+'<path d="M300 190h60" stroke="#4ade80" stroke-width="3"/><path d="M366 190l-10-6v12z" fill="#4ade80"/></svg>';
PH.add({bi:1,n:18,page:55,title:L("Mexanik to‘lqinlar","Механические волны"),video:L("https://youtu.be/ZPpxa1HlM8g","https://youtu.be/JSH75JLZRBY"),
hook:{q:L("Ariq bo‘yida suvning qirg‘oqqa urilishini sezmaymiz, ko‘l va daryolarda esa sezamiz. Nima uchun?","У арыка мы не замечаем, как вода бьётся о берег, а у озера и реки — замечаем. Почему?"),
 a:L("Katta suv yuzasida shamol uzoq masofada to‘lqin hosil qiladi va ularga ko‘proq energiya beradi — amplituda katta. To‘lqin suvni emas, <b>energiyani</b> qirg‘oqqa tashiydi, shuning uchun uning zarbasini sezamiz.","На большой водной глади ветер разгоняет волны на большом расстоянии и передаёт им больше энергии — амплитуда велика. Волна несёт к берегу не воду, а <b>энергию</b>, поэтому мы чувствуем удар.")},
goals:[L("Mexanik to‘lqin nima","Что такое механическая волна"),L("Ko‘ndalang va bo‘ylama to‘lqinlar","Поперечные и продольные волны"),L("To‘lqin uzunligi, davri va tezligi","Длина, период и скорость волны")],
theory:[
 {k:"def",tag:L("1. To‘lqin","1. Волна"),h:L("Tebranishning tarqalishi","Распространение колебаний"),term:L("Mexanik to‘lqin","Механическая волна"),d:L("mexanik tebranishlarning muhitda tarqalishi.","распространение механических колебаний в среде."),
  p:L("To‘lqin tarqalganda muhit zarralari <b>ko‘chmaydi</b> — ular muvozanat vaziyati atrofida tebranadi. Zarradan zarraga tebranma harakat va energiya uzatiladi. Moddaning emas, <b>energiyaning ko‘chishi</b> barcha to‘lqinlarga xos.","При распространении волны частицы среды <b>не перемещаются</b> — они колеблются около положений равновесия. От частицы к частице передаются колебания и энергия. Все волны переносят <b>энергию, а не вещество</b>.")},
 {k:"cases",tag:L("Turlari","Виды"),h:L("Ko‘ndalang va bo‘ylama","Поперечные и продольные"),svg:TW,items:[[L("Ko‘ndalang","Поперечные"),L("zarralar tarqalish yo‘nalishiga <b>tik</b> tebranadi: suv yuzasidagi to‘lqinlar, ipdagi to‘lqin, elektromagnit to‘lqinlar","частицы колеблются <b>перпендикулярно</b> направлению распространения: волны на воде, на шнуре, электромагнитные")],[L("Bo‘ylama","Продольные"),L("zarralar tarqalish yo‘nalishi <b>bo‘ylab</b> tebranadi: tovush, ultratovush, suyuqlik ichidagi to‘lqinlar","частицы колеблются <b>вдоль</b> направления распространения: звук, ультразвук, волны внутри жидкости")]]},
 {k:"fact",tag:L("Qayerda tarqaladi?","Где распространяются?"),h:L("Muhitga bog‘liq","Зависит от среды"),p:L("<b>Gazlarda</b> faqat bo‘ylama to‘lqinlar tarqaladi. <b>Suyuqlik sirtida</b> — ko‘ndalang, ichida — bo‘ylama. <b>Qattiq jismlarda</b> ikkalasi ham tarqaladi.","<b>В газах</b> распространяются только продольные волны. <b>На поверхности жидкости</b> — поперечные, внутри — продольные. <b>В твёрдых телах</b> — и те, и другие.")},
 {k:"formula",tag:L("2. To‘lqin tavsiflari","2. Характеристики волны"),h:L("Uzunlik, davr, tezlik","Длина, период, скорость"),f:'λ = υT = <span class="fr"><i>υ</i><i>ν</i></span>, &nbsp; T = <span class="fr"><i>1</i><i>ν</i></span>',vars:[["λ",L("to‘lqin uzunligi — bir davrda to‘lqin tarqaladigan masofa (qo‘shni do‘ngliklar orasidagi masofa)","длина волны — расстояние, на которое волна распространяется за период (между соседними гребнями)"),"m"],["υ",L("tarqalish tezligi","скорость распространения"),"m/s"],["ν",L("chastota","частота"),"Hz"]]},
 {k:"reveal",tag:L("Savollar","Вопросы"),h:L("O‘ylab ko‘ring","Подумайте"),items:[
  [L("Ko‘ndalang va bo‘ylama to‘lqinlar farqi nimada?","Чем отличаются поперечные и продольные волны?"),L("Zarralarning tebranish yo‘nalishida: tik yoki tarqalish bo‘ylab.","Направлением колебаний частиц: поперёк или вдоль распространения.")],
  [L("To‘lqinlar moddani tashimasa, nega qirg‘oqqa suv urilib keladi?","Если волны не переносят вещество, почему вода бьётся о берег?"),L("Qirg‘oq yaqinida chuqurlik kamayib, to‘lqin «sinadi» — suv massasi oldinga ag‘dariladi; energiya esa uzoqdan kelgan.","У берега глубина уменьшается и волна «опрокидывается» — масса воды бросается вперёд; а энергия пришла издалека.")]]}
],
sims:[{type:"wave",title:L("To‘lqinlar laboratoriyasi","Лаборатория волн"),task:L("Qizil zarrani kuzating: u to‘lqin bilan birga ketadimi? Chastotani 2 marta oshiring — to‘lqin uzunligi qanday o‘zgaradi? «Bo‘ylama» rejimida siqilish va siyraklanishlarni toping.","Следите за красной частицей: уходит ли она вместе с волной? Увеличьте частоту вдвое — как изменится длина волны? В режиме «Продольная» найдите сгущения и разрежения."),nu:1,v:2}],
problems:[
 {tag:L("Namuna","Пример"),text:L("Ko‘l yuzidagi to‘lqinlar {v} m/s tezlik bilan tarqalmoqda, qo‘shni do‘ngliklar orasidagi masofa {l} m. Unda qalqib turgan idishning tebranish davri va chastotasi qancha?","Волны на озере распространяются со скоростью {v} м/с, расстояние между соседними гребнями {l} м. Каковы период и частота колебаний поплавка?"),
  v:{v:6,l:1.5},rnd:{v:[1,10,.5],l:[.5,6,.5]},calc:function(v){v.T=v.l/v.v;v.nu=v.v/v.l},
  given:[["υ","{v}","m/s"],["λ","{l}","m"]],find:"T, ν",
  steps:["T = λ/υ = {l}/{v} = {T} s","ν = υ/λ = {nu} Hz"],answer:"T = {T} s; ν = {nu} Hz"},
 {tag:L("14-mashq · 1","Упр. 14 · 1"),text:L("Do‘ngliklar orasidagi masofa {l} m, to‘lqin tezligi {v} m/s. Po‘kakning tebranish davri qancha?","Расстояние между гребнями {l} м, скорость волн {v} м/с. Каков период колебаний поплавка?"),
  v:{l:6,v:2},rnd:{l:[1,10,1],v:[1,5,.5]},calc:function(v){v.T=v.l/v.v},
  given:[["λ","{l}","m"],["υ","{v}","m/s"]],find:"T",steps:["T = λ/υ = {l}/{v} = {T} s"],answer:"T = {T} s"},
 {tag:L("14-mashq · 2, 3","Упр. 14 · 2, 3"),text:L("Ip bo‘ylab chastotasi {nu} Hz bo‘lgan tebranishlar {v} m/s tezlik bilan tarqalmoqda. To‘lqin uzunligini toping.","По шнуру распространяются колебания частотой {nu} Гц со скоростью {v} м/с. Найдите длину волны."),
  v:{nu:4,v:8},rnd:{nu:[1,10,1],v:[2,20,2]},calc:function(v){v.l=v.v/v.nu},
  given:[["ν","{nu}","Hz"],["υ","{v}","m/s"]],find:"λ",steps:["λ = υ/ν = {v}/{nu} = {l} m"],answer:"λ = {l} m"},
 {tag:L("14-mashq · 4","Упр. 14 · 4"),text:L("To‘lqin muhit zarralari {N} marta tebrangunicha {s} m masofani bosib o‘tdi. To‘lqin uzunligi qancha?","Волна прошла {s} м, пока частицы среды совершили {N} колебаний. Какова длина волны?"),
  v:{N:140,s:70},rnd:{N:[20,200,10],s:[10,200,10]},calc:function(v){v.l=v.s/v.N},
  given:[["N","{N}",""],["s","{s}","m"]],find:"λ",steps:[L("Har bir tebranishda to‘lqin λ masofaga tarqaladi: s = Nλ","За каждое колебание волна проходит λ: s = Nλ"),"λ = s/N = {s}/{N} = {l} m"],answer:"λ = {l} m"}
],
games:[
 {type:"bins",title:L("Qanday to‘lqin?","Какая волна?"),bins:[[L("Ko‘ndalang","Поперечная"),"#22d3ee"],[L("Bo‘ylama","Продольная"),"#a78bfa"]],items:[
  [L("Suv yuzasidagi to‘lqin","Волна на поверхности воды"),0,""],[L("Silkitilgan arqondagi to‘lqin","Волна на встряхнутой верёвке"),0,""],[L("Gitara toridagi to‘lqin","Волна на струне гитары"),0,""],[L("Yorug‘lik (elektromagnit to‘lqin)","Свет (электромагнитная волна)"),0,""],
  [L("Havodagi tovush","Звук в воздухе"),1,""],[L("Ultratovush","Ультразвук"),1,""],[L("Suv ichidagi tovush","Звук в воде"),1,""],[L("Siqib-cho‘zilgan prujinadagi to‘lqin","Волна в сжатой и растянутой пружине"),1,""]]},
 {type:"updown",title:L("Nima o‘zgaradi?","Что изменится?"),sub:"λ = υ/ν",qs:[
  [L("Tezlik o‘zgarmas, chastota 2 marta oshirildi. To‘lqin uzunligi…","Скорость прежняя, частоту увеличили вдвое. Длина волны…"),"down",""],
  [L("Chastota o‘zgarmas, to‘lqin tezroq muhitga o‘tdi. To‘lqin uzunligi…","Частота прежняя, волна перешла в среду, где скорость больше. Длина волны…"),"up",""],
  [L("Davr 2 marta ortdi. Chastota…","Период увеличился вдвое. Частота…"),"down",""],
  [L("To‘lqin tarqalganda muhit zarralarining o‘rtacha vaziyati…","Среднее положение частиц среды при распространении волны…"),"same",L("Zarralar o‘z joyida tebranadi.","Частицы колеблются на месте.")]]},
 {type:"formula",title:L("Formulani yig‘","Собери формулу"),qs:[
  {q:L("To‘lqin uzunligi","Длина волны"),f:"λ = {?}",opts:["υ/ν","υν","ν/υ","υ + ν"],why:""},
  {q:L("To‘lqin uzunligi davr orqali","Длина волны через период"),f:"λ = {?}",opts:["υT","υ/T","T/υ","υ²T"],why:""},
  {q:L("Tarqalish tezligi","Скорость распространения"),f:"υ = {?}",opts:["λν","λ/ν","ν/λ","λ + ν"],why:""}]}
],
test:[
 [L("Mexanik to‘lqin nima?","Что такое механическая волна?"),[L("Tebranishlarning muhitda tarqalishi","Распространение колебаний в среде"),L("Modda oqimi","Поток вещества"),L("Zarralar to‘qnashuvi","Столкновение частиц"),L("Jismning aylanishi","Вращение тела")],""],
 [L("To‘lqin nimani tashiydi?","Что переносит волна?"),[L("Energiyani","Энергию"),L("Moddani","Вещество"),L("Massani","Массу"),L("Zarralarni","Частицы")],""],
 [L("Gazlarda qanday to‘lqinlar tarqaladi?","Какие волны распространяются в газах?"),[L("Faqat bo‘ylama","Только продольные"),L("Faqat ko‘ndalang","Только поперечные"),L("Ikkalasi ham","Обе"),L("Hech qanday","Никакие")],""],
 [L("To‘lqin uzunligi formulasi:","Формула длины волны:"),["λ = υ/ν","λ = υν","λ = ν/υ","λ = 1/ν"],""],
 [L("υ = 6 m/s, λ = 1,5 m. Chastota:","υ = 6 м/с, λ = 1,5 м. Частота:"),[L("4 Hz","4 Гц"),L("9 Hz","9 Гц"),L("0,25 Hz","0,25 Гц"),L("1,5 Hz","1,5 Гц")],""],
 [L("Suv yuzasidagi to‘lqin:","Волна на поверхности воды:"),[L("ko‘ndalang","поперечная"),L("bo‘ylama","продольная"),L("elektromagnit","электромагнитная"),L("tovush","звуковая")],""],
 [L("T = 10 s, λ = 5 m. Tezlik:","T = 10 с, λ = 5 м. Скорость:"),[L("0,5 m/s","0,5 м/с"),L("50 m/s","50 м/с"),L("2 m/s","2 м/с"),L("15 m/s","15 м/с")],""],
 [L("Qo‘shni do‘ngliklar orasidagi masofa:","Расстояние между соседними гребнями:"),[L("to‘lqin uzunligi","длина волны"),L("amplituda","амплитуда"),L("davr","период"),L("chastota","частота")],""]
]
});
})();
