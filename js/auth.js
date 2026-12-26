/* =========================================================
   Kirish: email + shaxsiy kirish kodi (kodni admin beradi).
   Server: Netlify Functions (/api/*), ma’lumotlar: Netlify Blobs.
   Kompyuterda (file://) yoki server topilmasa — DEMO rejim.
   ========================================================= */
(function(){
"use strict";
var C=window.TB_CONFIG||{},API=(C.apiBase||"")+"/api";
var T=function(s){return TB.tr(s)};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(e){return null}}
function $(id){return document.getElementById(id)}

/* ----- DEMO (Netlify’siz sinash uchun) ----- */
var KV="tb-demo-videos";
function startDemo(){
 window.TBAuth={
  getVideos:function(){try{return Promise.resolve(JSON.parse(localStorage.getItem(KV)||"{}"))}catch(e){return Promise.resolve({})}},
  signOut:function(){TB.toast(T("Demo rejimda chiqish yo‘q"))}
 };
 TB.start({email:"demo@local",name:"Demo",isAdmin:false,demo:true});
}
function setupGate(){TB.gate("gSetup");var bd=$("btnDemo");if(bd)bd.onclick=function(){ss("tb-demo","1");startDemo()}}
if(location.protocol==="file:"||ss("tb-demo")==="1"){startDemo();return}

/* ----- server ----- */
function api(path,opt){opt=opt||{};var h={"content-type":"application/json"},tok=ls("tb-token");if(tok)h.authorization="Bearer "+tok;
 return fetch(API+path,{method:opt.method||"GET",headers:h,body:opt.body?JSON.stringify(opt.body):undefined,cache:"no-store"}).then(function(r){
  return r.json().catch(function(){return {}}).then(function(d){if(!r.ok){var e=new Error(d.message||("HTTP "+r.status));e.status=r.status;e.code=d.error;throw e}return d})})}
window.TBAuth={
 getVideos:function(){return api("/videos")},
 signOut:function(){ls("tb-token",null);ss("tb-subj",null);location.reload()}
};
var ECON=["8","9","11"];
/* boshqa fanlar: sahifa va unga tegishli sinflar */
var SUBJ_PAGES={fizika:{href:"fizika.html",g:["f8","f9","f10"]},tarix:{href:"tarix.html",g:["t5r","t6","t7","t7r","t8","t10","t11"]},jahon:{href:"jahon.html",g:["j7","j8","j10","j11"]},ozbek:{href:"ozbek.html",g:["o8"]},rus:{href:"rus.html",g:["r5","r6","r7","r8","r9","r10","r11"]},lit:{href:"lit.html",g:["l5","l6","l7","l8","l9","l10","l11"]}};
function subjOf(me){var all=me.grades||[],admin=me.role==="admin";return Object.keys(SUBJ_PAGES).filter(function(k){return admin||SUBJ_PAGES[k].g.some(function(x){return all.indexOf(x)>=0})})}
function subjGate(me,econ){TB.gate("none");var g=$("gSubject");g.hidden=false;var mine=subjOf(me),hasEcon=me.role==="admin"||(me.grades||[]).some(function(x){return ECON.indexOf(x)>=0});
 Array.prototype.forEach.call(g.querySelectorAll("[data-subj]"),function(b){var s=b.getAttribute("data-subj"),sm=b.querySelector("small"),own=s==="iqtisod"?ECON:SUBJ_PAGES[s].g;
  /* kartada aynan shu foydalanuvchiga ochilgan sinflar yoziladi */
  if(sm)sm.textContent=own.filter(function(x){return me.role==="admin"||(me.grades||[]).indexOf(x)>=0}).map(function(x){return x.replace(/\D/g,"")}).join(" · ")+T("-sinf");
  b.hidden=s==="iqtisod"?!hasEcon:mine.indexOf(s)<0;
  b.onclick=function(){ss("tb-subj",s);if(SUBJ_PAGES[s]){location.href=SUBJ_PAGES[s].href;return}g.hidden=true;enter(me)}})}
function enter(me){var all=me.grades||[],G=window.TBGrade,admin=me.role==="admin",
  gs=all.filter(function(g){return ECON.indexOf(g)>=0}),other=subjOf(me),phys=other.length>0;
 if(!admin&&!all.length){TB.gate("gDenied",me.email);return}
 /* fan tanlash: faqat fizika berilgan bo‘lsa — darhol fizikaga; ikkalasi bo‘lsa — tanlash oynasi */
 if(!admin&&!gs.length&&other.length===1){location.replace(SUBJ_PAGES[other[0]].href);return}
 if(phys&&(admin||gs.length||other.length>1)){var pick=ss("tb-subj");
  if(SUBJ_PAGES[pick]&&other.indexOf(pick)>=0){location.replace(SUBJ_PAGES[pick].href);return}
  if(pick!=="iqtisod"){subjGate(me);return}
  if(!$("subjFab")){var f=document.createElement("button");f.id="subjFab";f.type="button";f.textContent=T("Fanlar");f.onclick=function(){ss("tb-subj",null);subjGate(me)};document.body.appendChild(f)}}
 /* joriy sinf ruxsat etilmagan bo‘lsa — ruxsat berilgan birinchi sinfga o‘tamiz */
 if(!admin&&G&&gs.length&&gs.indexOf(G.cur)<0){var ord=window.TB_GRADE_ORDER||gs,first=ord.filter(function(g){return gs.indexOf(g)>=0})[0]||gs[0];if(G.set(first))return}
 TB.gate("gLoading");TB.start({email:me.email,name:"",isAdmin:admin,grades:gs})}
function showLogin(err){TB.gate("gLogin",err||"");setTimeout(function(){var e=$("lgE");if(e&&!e.value)try{e.focus()}catch(x){}},50)}

var form=$("lgF");
if(form)form.onsubmit=function(ev){ev.preventDefault();var email=$("lgE").value.trim().toLowerCase(),code=$("lgC").value.trim(),go=$("lgGo");
 if(!email||!code)return;go.disabled=true;$("loginErr").textContent="";
 api("/login",{method:"POST",body:{email:email,code:code}}).then(function(d){ls("tb-token",d.token);ls("tb-email",d.email);ss("tb-subj",null);enter(d)}).catch(function(e){go.disabled=false;
  if(e.status===403){$("loginErr").textContent=T("Bu email ro‘yxatda yo‘q")+": "+email+". "+T("Emailni admin panelda qanday yozilgan bo‘lsa, aynan shunday yozing.");$("lgE").focus();$("lgE").select();return}
  var msg=e.status===401?T("Kirish kodi noto‘g‘ri"):e.status===429?T("Juda ko‘p urinish. 15 daqiqadan keyin qayta urining."):e.status===400?T("Email va kirish kodini kiriting"):T("Server bilan bog‘lanib bo‘lmadi. Internetni tekshiring.");
  $("loginErr").textContent=msg;$("lgC").value="";$("lgC").focus();form.classList.remove("shake");void form.offsetWidth;form.classList.add("shake")})};
var sw=$("btnSwitch");if(sw)sw.onclick=function(){ls("tb-token",null);showLogin()};
var eye=$("lgEye");if(eye)eye.onclick=function(){var c=$("lgC"),show=c.type==="password";c.type=show?"text":"password";eye.classList.toggle("on",show)};
var savedEmail=ls("tb-email");if(savedEmail&&$("lgE"))$("lgE").value=savedEmail;

/* server bormi? (masalan, oddiy hostingda yoki oldindan ko‘rishda — demo) */
fetch(API+"/health",{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(){
 if(!ls("tb-token")){showLogin();return}
 api("/me").then(enter).catch(function(e){if(e.status===401){ls("tb-token",null);showLogin(T("Sessiya tugadi. Qayta kiring."))}else showLogin(T("Server bilan bog‘lanib bo‘lmadi. Internetni tekshiring."))});
}).catch(setupGate);
})();
