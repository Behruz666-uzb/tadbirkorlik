/* =========================================================
   Admin panel — darslik saytidan alohida, mustaqil sayt.
   Server: /api/admin/* (Netlify Functions + Netlify Blobs).
   Kirish: admin email + parol (serverda tekshiriladi).
   ========================================================= */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pad(n){return String(n).padStart(2,"0")}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(e){return null}}

/* ---------- til ---------- */
var lang=ls("tb-lang")==="ru"?"ru":"uz";
var RU={"Boshqaruv":"Управление","Admin panelga kirish":"Вход в админ-панель","Administrator email va parolini kiriting.":"Введите email и пароль администратора.","Parol":"Пароль","Kirish":"Войти",
 "Server topilmadi":"Сервер не найден","Admin panel Netlify’da ishga tushirilganda ishlaydi (README.md).":"Админ-панель работает после запуска на Netlify (README.md).",
 "Tadbirkorlik asoslari":"Основы предпринимательства","Admin panel":"Админ-панель","Chiqish":"Выйти",
 "DEMO rejim: server ulanmagan, o‘zgarishlar faqat shu brauzerda saqlanadi.":"ДЕМО-режим: сервер не подключён, изменения сохраняются только в этом браузере.",
 "Siz boshlang‘ich paroldan foydalanyapsiz. Xavfsizlik uchun uni pastdagi «Xavfsizlik» bo‘limida almashtiring.":"Вы используете начальный пароль. Для безопасности смените его в разделе «Безопасность» ниже.",
 "Ruxsat berilganlar":"Разрешено","Video biriktirilgan mavzular":"Темы с видео","Oxirgi qo‘shilgan":"Последний добавленный",
 "Ruxsat berilgan emaillar":"Разрешённые адреса",
 "Email qo‘shganingizda unga shaxsiy kirish kodi yaratiladi. Kodni o‘qituvchiga bering: u saytga email va shu kod bilan kiradi. Ro‘yxatda yo‘q emaillarga «Siz kira olmaysiz» sahifasi chiqadi.":"При добавлении email для него создаётся личный код доступа. Передайте код учителю: он входит на сайт по email и этому коду. Адреса не из списка видят страницу «Вход запрещён».",
 "Qo‘shish":"Добавить","Mavzular videolari":"Видео к темам","Har mavzuga YouTube havolasini qo‘ying. U saytdagi «Video dars» bo‘limida chiqadi.":"Вставьте ссылку YouTube к каждой теме. Видео появится в разделе «Видеоурок» на сайте.",
 "Izoh (masalan: 11-A sinf o‘qituvchisi)":"Примечание (например: учитель 11-А)","Ro‘yxatdan qidirish…":"Поиск по списку…","Administrator":"Администратор","O‘chirish":"Удалить","Bekor":"Отмена","Yangi kod":"Новый код",
 "Hali hech kim qo‘shilmagan. Yuqoridagi formadan email qo‘shing.":"Пока никого нет. Добавьте email через форму выше.","qo‘shilgan":"добавлен","oxirgi kirish":"последний вход","hali kirmagan":"ещё не входил","o‘chirildi":"удалён",
 "Email noto‘g‘ri":"Неверный email","Bu email ro‘yxatda bor":"Этот email уже в списке","Xato: ":"Ошибка: ","Ro‘yxatni yuklab bo‘lmadi: ":"Не удалось загрузить список: ",
 "Saqlash":"Сохранить","Har bir mavzuda o‘zbekcha va ruscha standart video allaqachon bor. Bu yerga havola kiritsangiz, u ikkala til uchun standart videoni almashtiradi; bo‘sh qoldirsangiz, standart video ko‘rsatiladi.":"В каждой теме уже есть стандартное видео на узбекском и русском. Если указать здесь ссылку, она заменит стандартное видео для обоих языков; если оставить пусто — показывается стандартное.","Saqlandi":"Сохранено","YouTube havolasi tanilmadi":"Ссылка YouTube не распознана","https://youtu.be/… havolasi":"ссылка https://youtu.be/…",
 "Email yoki parol noto‘g‘ri":"Неверный email или пароль","Juda ko‘p urinish. 15 daqiqadan keyin qayta urining.":"Слишком много попыток. Повторите через 15 минут.",
 "Server bilan bog‘lanib bo‘lmadi.":"Не удалось связаться с сервером.","Sessiya tugadi. Qayta kiring.":"Сеанс истёк. Войдите снова.",
 "Parolni ko‘rsatish":"Показать пароль","Kirish kodi":"Код доступа","Nusxa olish":"Копировать","Nusxa olindi":"Скопировано","Tayyor":"Готово",
 "Bu kodni o‘qituvchiga bering. Kod faqat hozir ko‘rsatiladi — keyin uni qayta ko‘rib bo‘lmaydi, faqat yangisini yaratish mumkin.":"Передайте этот код учителю. Код показывается только сейчас — потом его нельзя посмотреть, можно только создать новый.",
 "Xavfsizlik: admin parolini almashtirish":"Безопасность: смена пароля администратора","Parolni almashtirish":"Сменить пароль","Joriy parol":"Текущий пароль","Yangi parol (kamida 8 belgi)":"Новый пароль (не меньше 8 символов)","Yangi parolni takrorlang":"Повторите новый пароль",
 "Yangi parollar mos emas":"Новые пароли не совпадают","Parol almashtirildi":"Пароль изменён","Eski kod bekor qilindi. Yangi kod:":"Старый код отменён. Новый код:",
 "Sayt manzili":"Адрес сайта","Demo rejimda parol tekshirilmaydi.":"В демо-режиме пароль не проверяется.",
 "Ochiladigan sinflar:":"Открыть классы:","O‘zbek tilida":"на узбекском","Rus tilida":"на русском","Ochiladigan fan va sinflar:":"Открыть предметы и классы:","Kamida bitta sinfni belgilang":"Отметьте хотя бы один класс","Barcha sinflar":"Все классы","Barcha fan va sinflar":"Все предметы и классы","Sinflar yangilandi":"Классы обновлены",
 "Interaktiv darsliklar":"Интерактивные учебники","O‘qituvchilar":"Учителя","Videolar":"Видео","Xavfsizlik":"Безопасность","Saytga kirgan":"Входили на сайт","Hali kirmagan":"Ещё не входили","Qo‘shimcha videolar":"Свои видео",
 "Yangi o‘qituvchi":"Новый учитель","Email qo‘shilganda shaxsiy kirish kodi yaratiladi. O‘qituvchi saytga email va shu kod bilan kiradi.":"При добавлении создаётся личный код. Учитель входит на сайт по email и этому коду.","Izoh":"Примечание","Ochiladigan fan va sinflar":"Открываемые предметы и классы","Qo‘shish va kod olish":"Добавить и получить код",
 "Hammasi":"Все","Hech biri":"Ни одного","Kirgan":"Входили","Kirmagan":"Не входили","Masalan: 7-A sinf tarix o‘qituvchisi":"Например: учитель истории 7-А","Email yoki izoh…":"Email или примечание…","Mavzu nomi…":"Название темы…",
 "Sinflar":"Классы","Bekor qilish":"Отмена","Hech narsa topilmadi":"Ничего не найдено","ni ro‘yxatdan o‘chirasizmi? U saytga kira olmay qoladi.":" удалить из списка? Он больше не сможет войти.","Ha, o‘chirish":"Да, удалить",
 "Faqat videosizlar":"Только без видео","Mavzu":"Тема","standart video":"стандартное видео","o‘z videongiz":"ваше видео","Ochish":"Открыть","Tozalash":"Очистить","video biriktirilgan":"с видео",
 "Admin parolini almashtirish":"Смена пароля администратора","Yangi parol kamida 8 belgidan iborat bo‘lsin. Harf, raqam va belgilarni aralashtiring.":"Новый пароль — не меньше 8 символов. Смешивайте буквы, цифры и знаки.","Yangi parol":"Новый пароль","Parollarni ko‘rsatish":"Показать пароли",
 "Zaif":"Слабый","O‘rtacha":"Средний","Kuchli":"Надёжный","Juda kuchli":"Очень надёжный","Almashtirish":"Сменить","Har bir mavzuda standart video allaqachon bor. Bu yerga havola kiritsangiz, u standart videoni almashtiradi; bo‘sh qoldirsangiz, standart video ko‘rsatiladi.":"В каждой теме уже есть стандартное видео. Ссылка здесь заменит его; если оставить пусто — показывается стандартное.","Siz boshlang‘ich paroldan foydalanyapsiz. Uni «Xavfsizlik» bo‘limida almashtiring.":"Вы используете начальный пароль. Смените его в разделе «Безопасность».","Sinfni yopish/ochish":"Закрыть/открыть класс"};
function t(s){return lang==="ru"&&RU[s]!==undefined?RU[s]:s}
function applyLang(){document.documentElement.lang=lang;$$("[data-t]").forEach(function(e){e.textContent=t(e.dataset.t)});
 $("#addN").placeholder=t("Masalan: 7-A sinf tarix o‘qituvchisi");$("#eQ").placeholder=t("Email yoki izoh…");$("#vQ").placeholder=t("Mavzu nomi…");$("#admEye").setAttribute("aria-label",t("Parolni ko‘rsatish"));
 $("#aLang").textContent=lang==="ru"?"UZ":"RU";document.title=t("Admin panel")+" · "+t("Interaktiv darsliklar");drawAddGrades()}
var GR=window.ADM_GRADES||[{id:"11",uz:"11-sinf",ru:"11 класс"}];
/* fanlar bo‘yicha guruhlash */
var SUBJ=[{id:"iqtisod",uz:"Iqtisodiyot",ru:"Экономика",c:"#f4b73f"},{id:"fizika",uz:"Fizika",ru:"Физика",c:"#5ec9ff"},{id:"tarix",uz:"Tarix",ru:"История",c:"#e0884a"},{id:"jahon",uz:"Jahon tarixi",ru:"Всемирная история",c:"#a98bff"},{id:"ozbek",uz:"O‘zbek tili",ru:"Узбекский язык",c:"#e0559a"},{id:"rus",uz:"Rus tili",ru:"Русский язык",c:"#5fcf8e"},{id:"lit",uz:"Literatura",ru:"Литература",c:"#d9698a"}];
function gSubj(g){return g.subj||"iqtisod"}
function subjOf(id){return SUBJ.filter(function(s){return s.id===id})[0]}
function sName(s){return lang==="ru"?s.ru:s.uz}
function gShort(g){var n=String(g.id).replace(/\D/g,"");var lbl=lang==="ru"?n+" кл.":n+"-sinf";if(g.id==="t6")lbl+=lang==="ru"?" · Др. мир":" · Qad. dunyo";return lbl}
function gsOfSubj(sid){return GR.filter(function(g){return gSubj(g)===sid})}
function usedSubj(){return SUBJ.filter(function(s){return gsOfSubj(s.id).length})}
function gName(id){var g=GR.filter(function(x){return x.id===id})[0];return g?(lang==="ru"?g.ru:g.uz):id}
function gBook(g){return g.book?(lang==="ru"?g.book.ru:g.book.uz):""}
/* til bo‘yicha: g.lang — "uz"/"ru" (faqat shu tildagi darslik) yoki "both" (bitta kurs, ikki til — har biri alohida ochiladi) */
function gL(g){return g.lang||null}
function keysOf(g){return gL(g)==="both"?[g.id+"@uz",g.id+"@ru"]:[g.id]}
function keyOn(sel,g,l){return gL(g)==="both"?!!sel[g.id+"@"+l]:!!sel[g.id]}
function anyOn(sel,g){return keysOf(g).some(function(k){return sel[k]})}
function toSel(grades,glang){var o={};glang=glang||{};GR.forEach(function(g){if((grades||[]).indexOf(g.id)<0)return;if(gL(g)==="both"){var l=glang[g.id];if(l!=="ru")o[g.id+"@uz"]=true;if(l!=="uz")o[g.id+"@ru"]=true}else o[g.id]=true});return o}
function fromSel(sel){var gs=[],gl={};GR.forEach(function(g){if(!anyOn(sel,g))return;gs.push(g.id);if(gL(g)==="both"){var u=!!sel[g.id+"@uz"],r=!!sel[g.id+"@ru"];if(u!==r)gl[g.id]=u?"uz":"ru"}});return {grades:gs,glang:gl}}
var addSel={};
/* guruhlangan tanlagich: sel — {id:bool} */
function chip(sel,pfx,g,key){var on=!!sel[key];return '<button type="button" class="a-gc'+(on?" on":"")+'" data-'+pfx+'g="'+key+'" title="'+esc(gBook(g))+'" aria-pressed="'+on+'">'+esc(gShort(g))+'</button>'}
function pickerHTML(sel,pfx){return usedSubj().map(function(s){var gs=gsOfSubj(s.id),keys=[].concat.apply([],gs.map(keysOf)),n=keys.filter(function(k){return sel[k]}).length,byLang=gs.some(gL);
 var head='<div class="a-gg'+(n?" some":"")+'"><div class="a-ggh"><b><i style="background:'+s.c+'"></i>'+esc(sName(s))+'</b><button type="button" class="a-gall" data-'+pfx+'all="'+s.id+'">'+(n===keys.length?t("Hech biri"):t("Hammasi"))+'</button></div>';
 if(!byLang)return head+'<div class="a-gch">'+gs.map(function(g){return chip(sel,pfx,g,g.id)}).join("")+'</div></div>';
 return head+[["uz","O‘zbek tilida","UZ"],["ru","Rus tilida","RU"]].map(function(L){var my=gs.filter(function(g){return gL(g)===L[0]||gL(g)==="both"});if(!my.length)return "";
  return '<div class="a-glr"><span class="a-gl">'+L[2]+'<small>'+t(L[1])+'</small></span><div class="a-gch">'+my.map(function(g){return chip(sel,pfx,g,gL(g)==="both"?g.id+"@"+L[0]:g.id)}).join("")+'</div></div>'}).join("")+'</div>'}).join("")}
function bindPicker(box,sel,pfx,redraw){
 $$("[data-"+pfx+"g]",box).forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-"+pfx+"g");sel[id]=!sel[id];redraw()}});
 $$("[data-"+pfx+"all]",box).forEach(function(b){b.onclick=function(){var keys=[].concat.apply([],gsOfSubj(b.getAttribute("data-"+pfx+"all")).map(keysOf)),all=keys.every(function(k){return sel[k]});keys.forEach(function(k){sel[k]=!all});redraw()}})}
function drawAddGrades(){var box=$("#addG");if(!box)return;box.innerHTML=pickerHTML(addSel,"a");bindPicker(box,addSel,"a",drawAddGrades)}
function selGrades(){return fromSel(addSel).grades}
document.addEventListener("click",function(e){var b=e.target.closest("[data-lang]");if(b){lang=b.dataset.lang;ls("tb-lang",lang);applyLang()}});
var th=ls("tb-theme");if(th)document.documentElement.setAttribute("data-theme",th);

var C=window.TB_CONFIG||{},API=(C.apiBase||"")+"/api",ADM=(C.admins||[]).map(function(e){return String(e).toLowerCase()});
var GATES=["aLoading","aLogin","aSetup"];
function gate(id,err){GATES.forEach(function(g){$("#"+g).hidden=g!==id});$("#aApp").hidden=!!id;if(id==="aLogin")$("#admErr").textContent=err||""}
var toastT;function toast(m,err){var x=$("#toast");if(!x){x=document.createElement("div");x.id="toast";document.body.appendChild(x)}x.className="toast"+(err?" err":"");x.textContent=m;x.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){x.hidden=true},2800)}
function fmtDate(iso){if(!iso)return "";try{var d=new Date(iso);return d.toLocaleDateString(lang==="ru"?"ru-RU":"uz-UZ")+" "+d.toLocaleTimeString(lang==="ru"?"ru-RU":"uz-UZ",{hour:"2-digit",minute:"2-digit"})}catch(e){return iso}}
function ytId(u){if(!u)return null;u=String(u);var m=/(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(u);if(m)return m[1];if(/^[\w-]{11}$/.test(u.trim()))return u.trim();return null}

/* ---------- server API ---------- */
function req(path,opt){opt=opt||{};var h={"content-type":"application/json"},tok=ss("tb-admin-token");if(tok)h.authorization="Bearer "+tok;
 return fetch(API+path,{method:opt.method||"GET",headers:h,body:opt.body?JSON.stringify(opt.body):undefined,cache:"no-store"}).then(function(r){
  return r.json().catch(function(){return {}}).then(function(d){if(!r.ok){var e=new Error(d.message||("HTTP "+r.status));e.status=r.status;e.code=d.error;if(r.status===401&&path!=="/admin/login"&&path!=="/admin/password"){ss("tb-admin-token",null);gate("aLogin",t("Sessiya tugadi. Qayta kiring."))}throw e}return d})})}
var serverApi={
 list:function(){return req("/admin/users")},
 add:function(email,note,grades,glang){return req("/admin/users",{method:"POST",body:{email:email,note:note,grades:grades,glang:glang||{}}})},
 setGrades:function(email,grades,glang){return req("/admin/users/grades",{method:"PUT",body:{email:email,grades:grades,glang:glang||{}}})},
 reset:function(email){return req("/admin/users/reset",{method:"POST",body:{email:email}})},
 remove:function(email){return req("/admin/users?email="+encodeURIComponent(email),{method:"DELETE"})},
 videos:function(){return req("/admin/videos")},
 setVideo:function(key,url){return req("/admin/videos",{method:"PUT",body:{key:key,url:url}})},
 password:function(o,n){return req("/admin/password",{method:"POST",body:{old:o,new:n}}).then(function(d){ss("tb-admin-token",d.token);return d})},
 signOut:function(){ss("tb-admin-token",null);location.reload()}
};
/* ---------- DEMO (server topilmaganda) ---------- */
var MEM={};function rd(k,d){try{var v=localStorage.getItem(k);return JSON.parse(v||MEM[k]||d)}catch(e){return JSON.parse(MEM[k]||d)}}
function wr(k,v){var s=JSON.stringify(v);MEM[k]=s;try{localStorage.setItem(k,s)}catch(e){}}
function demoCode(){var A="ABCDEFGHJKMNPQRSTUVWXYZ23456789",s="";for(var i=0;i<8;i++)s+=A[Math.floor(Math.random()*A.length)];return s.slice(0,4)+"-"+s.slice(4)}
var demoApi={
 list:function(){return Promise.resolve(rd("tb-demo-allowed","[]"))},
 add:function(email,note,grades,glang){var l=rd("tb-demo-allowed","[]"),rec={email:email,note:note,grades:grades,glang:glang||{},addedAt:new Date().toISOString(),code:demoCode()};l.unshift({email:email,note:note,grades:grades,glang:glang||{},addedAt:rec.addedAt});wr("tb-demo-allowed",l);return Promise.resolve(rec)},
 setGrades:function(email,grades,glang){var l=rd("tb-demo-allowed","[]");l.forEach(function(x){if(x.email===email){x.grades=grades;x.glang=glang||{}}});wr("tb-demo-allowed",l);return Promise.resolve({email:email,grades:grades,glang:glang||{}})},
 reset:function(email){return Promise.resolve({email:email,code:demoCode()})},
 remove:function(email){wr("tb-demo-allowed",rd("tb-demo-allowed","[]").filter(function(x){return x.email!==email}));return Promise.resolve({ok:true})},
 videos:function(){return Promise.resolve(rd("tb-demo-videos","{}"))},
 setVideo:function(key,url){var v=rd("tb-demo-videos","{}");if(url)v[key]=url;else delete v[key];wr("tb-demo-videos",v);return Promise.resolve(v)},
 password:function(){return Promise.resolve({})},
 signOut:function(){ss("tb-admin",null);location.reload()}
};

/* ---------- login ---------- */
function loginForm(onTry){
 var f=$("#admF"),e=$("#admE"),p=$("#admP"),go=$("#admGo"),eye=$("#admEye");
 gate("aLogin");setTimeout(function(){try{e.focus()}catch(x){}},50);
 eye.onclick=function(){var show=p.type==="password";p.type=show?"text":"password";eye.classList.toggle("on",show)};
 f.onsubmit=function(ev){ev.preventDefault();var em=e.value.trim().toLowerCase(),pw=p.value;if(!em||!pw)return;go.disabled=true;$("#admErr").textContent="";
  onTry(em,pw,function(err){go.disabled=false;if(err){$("#admErr").textContent=err;p.value="";p.focus();f.classList.remove("shake");void f.offsetWidth;f.classList.add("shake")}})}}

/* ---------- panel ---------- */
var A=null,S={list:null,videos:{},confirm:null,edit:null,editSel:{},filter:"all",vs:null,vg:null,sec:"users"};
var ICO={users:'<svg class="i" viewBox="0 0 24 24"><circle cx="9" cy="7" r="3"/><path d="M3 21v-2a6 6 0 0112 0v2"/></svg>',key:'<svg class="i" viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/></svg>',
 trash:'<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',edit:'<svg class="i" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
 ext:'<svg class="i" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>',x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
function showCode(email,code,msg){$("#codeEmail").textContent=email;$("#codeVal").textContent=code;$("#codeMsg").textContent=msg||"";$("#codeM").hidden=false}
function err(e){toast(t("Xato: ")+(e&&e.message||e),1)}
function go(sec){S.sec=sec;$$("[data-sec]").forEach(function(b){var on=b.dataset.sec===sec;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
 $$("[data-secp]").forEach(function(p){p.hidden=p.dataset.secp!==sec});try{history.replaceState(null,"","#"+sec)}catch(e){}window.scrollTo(0,0)}
function start(api,email,opts){A=api;opts=opts||{};gate(null);$("#aWho").textContent=email;$("#aWho").title=email;$("#aDemo").hidden=!opts.demo;$("#aDefPw").hidden=!opts.defaultPassword;$("#nPwDot").hidden=!opts.defaultPassword;applyLang();
 $$("[data-sec]").forEach(function(b){b.onclick=function(){go(b.dataset.sec)}});
 $$("[data-go]").forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
 var h=(location.hash||"").slice(1);go(["users","videos","security"].indexOf(h)>=0?h:"users");
 $("#aOut").onclick=function(){A.signOut()};
 $("#aLang").onclick=function(){lang=lang==="ru"?"uz":"ru";ls("tb-lang",lang);applyLang();if(S.list)draw();drawVideos();pwMeter()};
 $("#aTheme").onclick=function(){var cur=document.documentElement.getAttribute("data-theme");var dark=cur?cur==="dark":!matchMedia("(prefers-color-scheme: light)").matches;var nx=dark?"light":"dark";document.documentElement.setAttribute("data-theme",nx);ls("tb-theme",nx)};
 $("#eQ").oninput=draw;
 $$("[data-ef]").forEach(function(b){b.onclick=function(){S.filter=b.dataset.ef;$$("[data-ef]").forEach(function(x){x.classList.toggle("on",x===b)});draw()}});
 $("#vQ").oninput=drawVideos;$("#vEmpty").onchange=drawVideos;
 $("#codeX").onclick=$("#codeOk").onclick=function(){$("#codeM").hidden=true};
 $("#codeCopy").onclick=function(){var v=$("#codeEmail").textContent+" — "+$("#codeVal").textContent;var done=function(){toast(t("Nusxa olindi"))};
  try{navigator.clipboard.writeText(v).then(done,function(){selectCode()})}catch(e){selectCode()}};
 function selectCode(){var r=document.createRange();r.selectNodeContents($("#codeVal"));var sel=getSelection();sel.removeAllRanges();sel.addRange(r)}
 $("#addF").onsubmit=function(e){e.preventDefault();var em=$("#addE").value.trim().toLowerCase(),note=$("#addN").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast(t("Email noto‘g‘ri"),1);return}
  if((S.list||[]).some(function(x){return x.email===em})||ADM.indexOf(em)>=0){toast(t("Bu email ro‘yxatda bor"),1);return}
  var fs=fromSel(addSel),gs=fs.grades;if(!gs.length){toast(t("Kamida bitta sinfni belgilang"),1);return}
  var btn=$("#addGo");btn.disabled=true;
  A.add(em,note,gs,fs.glang).then(function(rec){btn.disabled=false;S.list.unshift({email:rec.email,note:rec.note,grades:rec.grades||gs,glang:rec.glang||fs.glang,addedAt:rec.addedAt});$("#addE").value="";$("#addN").value="";Object.keys(addSel).forEach(function(k){delete addSel[k]});drawAddGrades();draw();showCode(rec.email,rec.code)}).catch(function(e){btn.disabled=false;err(e)})};
 $("#pwNew").oninput=pwMeter;
 $("#pwShow").onchange=function(){var tp=this.checked?"text":"password";["#pwOld","#pwNew","#pwNew2"].forEach(function(i){$(i).type=tp})};
 $("#pwF").onsubmit=function(e){e.preventDefault();var o=$("#pwOld").value,n=$("#pwNew").value,n2=$("#pwNew2").value;if(n!==n2){toast(t("Yangi parollar mos emas"),1);return}
  A.password(o,n).then(function(){$("#pwF").reset();pwMeter();$("#aDefPw").hidden=true;$("#nPwDot").hidden=true;toast(t("Parol almashtirildi"))}).catch(err)};
 pwMeter();
 A.list().then(function(l){S.list=l;draw()}).catch(function(e){$("#eList").innerHTML='<p class="a-empty" style="color:var(--down)">'+esc(t("Ro‘yxatni yuklab bo‘lmadi: ")+(e&&e.message||e))+'</p>'});
 A.videos().then(function(v){S.videos=v||{};drawVideos();vStat()}).catch(function(){drawVideos()})}
function pwMeter(){var v=$("#pwNew").value||"",sc=0;if(v.length>=8)sc++;if(v.length>=12)sc++;if(/[a-z]/i.test(v)&&/\d/.test(v))sc++;if(/[^a-z0-9]/i.test(v))sc++;
 var L=[["",0,"transparent"],[t("Zaif"),25,"var(--down)"],[t("O‘rtacha"),50,"var(--gold)"],[t("Kuchli"),75,"var(--up)"],[t("Juda kuchli"),100,"var(--up)"]][v?Math.max(1,sc):0];
 $("#pwBar").style.width=L[1]+"%";$("#pwBar").style.background=L[2];$("#pwHint").textContent=L[0]}
function vStat(){$("#sVids").textContent=Object.keys(S.videos||{}).length}
function badges(x){if(x.admin)return '<div class="a-badges"><span class="a-bd"><b>★</b>'+t("Barcha fan va sinflar")+'</span></div>';var gs=x.grades||["11"];
 return '<div class="a-badges">'+usedSubj().map(function(s){var my=gsOfSubj(s.id).filter(function(g){return gs.indexOf(g.id)>=0});if(!my.length)return "";
  return '<span class="a-bd"><i style="background:'+s.c+'"></i><b>'+esc(sName(s))+':</b>'+my.map(function(g){var n=String(g.id).replace(/\D/g,""),l=gL(g)==="both"?((x.glang||{})[g.id]||""):(gL(g)==="ru"?"ru":"");return esc(n)+(l?' <em class="a-lt">'+l.toUpperCase()+'</em>':"")}).join(", ")+'</span>'}).join("")+'</div>'}
function draw(){var q=($("#eQ").value||"").toLowerCase(),all=S.list||[];
 var act=all.filter(function(x){return x.lastLogin}).length;
 $("#sUsers").textContent=all.length;$("#nUsers").textContent=all.length;$("#sActive").textContent=act;$("#sIdle").textContent=all.length-act;
 var rows=ADM.map(function(a){return {email:a,note:t("Administrator"),admin:true}}).concat(all.filter(function(x){return ADM.indexOf(x.email)<0}));
 rows=rows.filter(function(x){if(S.filter==="in"&&(x.admin||!x.lastLogin))return false;if(S.filter==="new"&&(x.admin||x.lastLogin))return false;return !q||x.email.indexOf(q)>=0||(x.note||"").toLowerCase().indexOf(q)>=0});
 var cols=["#3b82f6","#10b981","#f59e0b","#a855f7","#ef4444","#14b8a6","#e0884a"];
 if(!rows.length){$("#eList").innerHTML='<div class="a-empty">'+ICO.users+'<div>'+(all.length?t("Hech narsa topilmadi"):t("Hali hech kim qo‘shilmagan. Yuqoridagi formadan email qo‘shing."))+'</div></div>';return}
 $("#eList").innerHTML=rows.map(function(x){var c=cols[x.email.charCodeAt(0)%cols.length],e=esc(x.email);
  var meta=x.admin?'<span>'+t("Administrator")+'</span>':(x.note?'<span>'+esc(x.note)+'</span>':'')+(x.addedAt?'<span>'+t("qo‘shilgan")+': '+esc(fmtDate(x.addedAt))+'</span>':'')+(x.lastLogin?'<span class="st in">'+t("oxirgi kirish")+': '+esc(fmtDate(x.lastLogin))+'</span>':'<span class="st">'+t("hali kirmagan")+'</span>');
  var acts=x.admin?'<span class="a-bd">Admin</span>':'<button class="a-btn" data-edit="'+e+'" title="'+t("Sinflar")+'">'+ICO.edit+'<span>'+t("Sinflar")+'</span></button><button class="a-btn" data-reset="'+e+'" title="'+t("Yangi kod")+'">'+ICO.key+'<span>'+t("Yangi kod")+'</span></button><button class="a-btn danger" data-ask="'+e+'" title="'+t("O‘chirish")+'" aria-label="'+t("O‘chirish")+'">'+ICO.trash+'</button>';
  var extra="";
  if(S.edit===x.email)extra='<div class="a-edit"><div class="a-gp" data-pick="1">'+pickerHTML(S.editSel,"e")+'</div><div class="a-ef"><button class="a-btn ghost" data-ecancel="1">'+t("Bekor qilish")+'</button><button class="a-btn gold" data-esave="'+e+'">'+t("Saqlash")+'</button></div></div>';
  if(S.confirm===x.email)extra='<div class="a-confirm"><span><b>'+e+'</b>'+t("ni ro‘yxatdan o‘chirasizmi? U saytga kira olmay qoladi.")+'</span><button class="a-btn" data-cancel="1">'+t("Bekor qilish")+'</button><button class="a-btn danger solid" data-del="'+e+'">'+t("Ha, o‘chirish")+'</button></div>';
  return '<div class="a-row'+(x.admin?" admin":"")+'"><div class="a-rt"><span class="a-av" style="background:'+c+'">'+esc(x.email.charAt(0).toUpperCase())+'</span><div style="min-width:0"><div class="a-em" title="'+e+'">'+e+'</div><div class="a-meta">'+meta+'</div></div><div class="a-ra">'+acts+'</div></div>'+(S.edit===x.email?"":badges(x))+extra+'</div>'}).join("");
 var pk=$("[data-pick]");if(pk){var rb=function(){pk.innerHTML=pickerHTML(S.editSel,"e");bindPicker(pk,S.editSel,"e",rb)};bindPicker(pk,S.editSel,"e",rb)}
 $$("[data-edit]").forEach(function(b){b.onclick=function(){var u=(S.list||[]).filter(function(x){return x.email===b.dataset.edit})[0];if(!u)return;S.confirm=null;
  if(S.edit===u.email){S.edit=null;draw();return}S.edit=u.email;S.editSel=toSel(u.grades||["11"],u.glang);draw()}});
 $$("[data-ecancel]").forEach(function(b){b.onclick=function(){S.edit=null;draw()}});
 $$("[data-esave]").forEach(function(b){b.onclick=function(){var em=b.dataset.esave,u=(S.list||[]).filter(function(x){return x.email===em})[0];var fs=fromSel(S.editSel),cur=fs.grades;
  if(!cur.length){toast(t("Kamida bitta sinfni belgilang"),1);return}b.disabled=true;
  A.setGrades(em,cur,fs.glang).then(function(r){u.grades=r.grades||cur;u.glang=r.glang||fs.glang;S.edit=null;draw();toast(t("Sinflar yangilandi"))}).catch(function(e){b.disabled=false;err(e)})}});
 $$("[data-ask]").forEach(function(b){b.onclick=function(){S.edit=null;S.confirm=b.dataset.ask;draw()}});
 $$("[data-cancel]").forEach(function(b){b.onclick=function(){S.confirm=null;draw()}});
 $$("[data-reset]").forEach(function(b){b.onclick=function(){b.disabled=true;A.reset(b.dataset.reset).then(function(r){b.disabled=false;showCode(r.email,r.code,t("Eski kod bekor qilindi. Yangi kod:"))}).catch(function(e){b.disabled=false;err(e)})}});
 $$("[data-del]").forEach(function(b){b.onclick=function(){var em=b.dataset.del;b.disabled=true;A.remove(em).then(function(){S.list=S.list.filter(function(x){return x.email!==em});S.confirm=null;draw();toast(em+" "+t("o‘chirildi"))}).catch(function(e){err(e);b.disabled=false})}})}
/* ---------- videolar ---------- */
function vkeyG(g,i){return (g==="11"?"":"g"+g+"-")+"t"+pad(i+1)}
function vkey(i){return vkeyG(S.vg,i)}
function titlesOf(g){var TT=(window.ADM_TITLES||{})[g]||{};return TT[lang]||TT.uz||[]}
function vCnt(g){var n=0;titlesOf(g).forEach(function(_,i){if(S.videos[vkeyG(g,i)])n++});return n}
function drawVideos(){if(!S.vs){S.vs=gSubj(GR[0]);S.vg=GR[0].id}
 $("#vNote").textContent=t("Har bir mavzuda standart video allaqachon bor. Bu yerga havola kiritsangiz, u standart videoni almashtiradi; bo‘sh qoldirsangiz, standart video ko‘rsatiladi.");
 $("#vSubj").innerHTML=usedSubj().map(function(s){return '<button class="'+(s.id===S.vs?"on":"")+'" data-vs="'+s.id+'"><i style="background:'+s.c+'"></i>'+esc(sName(s))+'</button>'}).join("");
 $$("[data-vs]",$("#vSubj")).forEach(function(b){b.onclick=function(){S.vs=b.dataset.vs;S.vg=gsOfSubj(S.vs)[0].id;drawVideos()}});
 $("#vTabs").innerHTML=gsOfSubj(S.vs).map(function(g){var n=titlesOf(g.id).length;return '<button class="'+(g.id===S.vg?"on":"")+'" data-vg="'+g.id+'" title="'+esc(gBook(g))+'">'+esc(gShort(g))+'<small>'+vCnt(g.id)+'/'+n+'</small></button>'}).join("");
 $$("[data-vg]").forEach(function(b){b.onclick=function(){S.vg=b.dataset.vg;drawVideos()}});
 var T=titlesOf(S.vg),g=GR.filter(function(x){return x.id===S.vg})[0],q=($("#vQ").value||"").toLowerCase(),onlyE=$("#vEmpty").checked,n=vCnt(S.vg);
 $("#vCount").textContent=n+" / "+T.length;$("#vBook").textContent=t("video biriktirilgan")+" · "+gName(S.vg);$("#vBar").style.width=(T.length?n/T.length*100:0)+"%";
 var rows=T.map(function(title,i){return {i:i,title:title,key:vkey(i)}}).filter(function(r){var v=S.videos[r.key];if(onlyE&&v)return false;return !q||r.title.toLowerCase().indexOf(q)>=0||String(r.i+1)===q});
 $("#vList").innerHTML=rows.length?rows.map(function(r){var v=S.videos[r.key]||"",k=r.key;return '<div class="a-vr'+(v?" has":"")+'"><span class="a-vn">'+(r.i+1)+'</span><div class="a-vt"><label for="vi-'+k+'">'+esc(r.title)+'</label><small>'+(v?t("o‘z videongiz"):t("standart video"))+'</small></div>'+
  '<div class="a-vin"><input id="vi-'+k+'" data-vk="'+k+'" value="'+esc(v)+'" placeholder="'+esc(t("https://youtu.be/… havolasi"))+'" inputmode="url"></div>'+
  '<div class="a-va"><button class="a-btn" data-vsave="'+k+'">'+t("Saqlash")+'</button>'+(v?'<a href="'+esc(v)+'" target="_blank" rel="noopener" title="'+t("Ochish")+'">'+ICO.ext+'</a><button class="a-btn ghost" data-vclr="'+k+'" title="'+t("Tozalash")+'" aria-label="'+t("Tozalash")+'">'+ICO.x+'</button>':'')+'</div></div>'}).join(""):'<div class="a-empty">'+t("Hech narsa topilmadi")+'</div>';
 function save(key,val,b){var id=ytId(val);if(val&&!id){toast(t("YouTube havolasi tanilmadi"),1);return}var url=id?"https://youtu.be/"+id:"";if(b)b.disabled=true;
  A.setVideo(key,url).then(function(){if(url)S.videos[key]=url;else delete S.videos[key];vStat();toast(url?t("Saqlandi"):t("Tozalash")+" ✓");drawVideos()}).catch(function(e){err(e);if(b)b.disabled=false})}
 $$("[data-vsave]").forEach(function(b){b.onclick=function(){save(b.dataset.vsave,$('[data-vk="'+b.dataset.vsave+'"]').value.trim(),b)}});
 $$("[data-vk]").forEach(function(i){i.oninput=function(){var b=$('[data-vsave="'+i.dataset.vk+'"]');b.classList.toggle("gold",i.value.trim()!==(S.videos[i.dataset.vk]||""))};i.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();save(i.dataset.vk,i.value.trim(),null)}}});
 $$("[data-vclr]").forEach(function(b){b.onclick=function(){save(b.dataset.vclr,"",b)}})}

applyLang();

/* ---------- ishga tushirish: server bormi? ---------- */
function startDemo(){
 if(ss("tb-admin")==="1"){start(demoApi,ADM[0]||"admin",{demo:true});return}
 loginForm(function(em,pw,done){if(ADM.indexOf(em)<0){done(t("Email yoki parol noto‘g‘ri"));return}ss("tb-admin","1");done();start(demoApi,em,{demo:true});toast(t("Demo rejimda parol tekshirilmaydi."))})}
function startServer(){
 loginForm(function(em,pw,done){
  req("/admin/login",{method:"POST",body:{email:em,password:pw}}).then(function(d){ss("tb-admin-token",d.token);done();start(serverApi,d.email,{defaultPassword:d.defaultPassword})}).catch(function(e){
   done(e.status===401?t("Email yoki parol noto‘g‘ri"):e.status===429?t("Juda ko‘p urinish. 15 daqiqadan keyin qayta urining."):t("Server bilan bog‘lanib bo‘lmadi."))})});
 if(ss("tb-admin-token"))req("/admin/me").then(function(d){start(serverApi,d.email,{defaultPassword:d.defaultPassword})}).catch(function(){});
}
if(location.protocol==="file:"){startDemo();}
else fetch(API+"/health",{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(startServer).catch(startDemo);
})();
