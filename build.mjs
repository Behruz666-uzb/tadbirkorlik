/* =========================================================
   Netlify yig‘ish skripti (dist/ papkasini tayyorlaydi).
   Bitta repo → ikki sayt:
     • Darslik sayti (oddiy holat): index.html, css, js
     • Admin sayti: sayt nomi "-admin" bilan tugasa (masalan, tadbirkorlik-asoslari-admin)
       yoki TB_SITE=admin bo‘lsa — faqat admin panel.
   ========================================================= */
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";

const site = process.env.SITE_NAME || "";
const isAdmin = process.env.TB_SITE === "admin" || /-admin$/.test(site);
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

if (isAdmin) {
  const html = readFileSync("admin/index.html", "utf8").replaceAll("../css/", "css/").replaceAll("../js/config.js", "js/config.js");
  writeFileSync("dist/index.html", html);
  cpSync("admin/admin.js", "dist/admin.js");
  cpSync("admin/admin.css", "dist/admin.css");
  mkdirSync("dist/css", { recursive: true }); mkdirSync("dist/js", { recursive: true });
  cpSync("css/base.css", "dist/css/base.css"); cpSync("css/app.css", "dist/css/app.css");
  cpSync("js/config.js", "dist/js/config.js");
  writeFileSync("dist/robots.txt", "User-agent: *\nDisallow: /\n");
  console.log("Admin sayti yig‘ildi (" + (site || "TB_SITE=admin") + ")");
} else {
  cpSync("index.html", "dist/index.html");
  cpSync("fizika.html", "dist/fizika.html");
  cpSync("tarix.html", "dist/tarix.html");
  cpSync("jahon.html", "dist/jahon.html");
  cpSync("sw.js", "dist/sw.js");
  cpSync("css", "dist/css", { recursive: true });
  cpSync("js", "dist/js", { recursive: true });
  for (const m of ["fizika", "tarix", "jahon"]) cpSync(m + ".webmanifest", "dist/" + m + ".webmanifest");
  cpSync("img", "dist/img", { recursive: true });
  writeOfflineList();
  if (process.env.TB_INCLUDE_ADMIN === "1" && existsSync("admin")) cpSync("admin", "dist/admin", { recursive: true });
  console.log("Darslik sayti yig‘ildi" + (site ? " (" + site + ")" : ""));
}

/* Fizika oflayn rejimi: dist/ dagi fizika fayllari ro‘yxati va har birining xeshi.
   sw.js va «Oflayn uchun yuklab olish» tugmasi shu ro‘yxatdan foydalanadi (Iqtisod fayllari kirmaydi). */
function writeOfflineList() {
  const walk = (d) => readdirSync("dist/" + d).flatMap((f) => {
    const p = d + "/" + f;
    return statSync("dist/" + p).isDirectory() ? walk(p) : [p];
  });
  const ok = (f) => !/\.(map|md)$/.test(f);
  const physJs = walk("js/phys").filter((f) => f !== "js/phys/offline.js");
  const common = ["css/phys.css", "css/fonts.css", "js/config.js"].concat(walk("css/fonts"), physJs);
  const tarixCss = ["css/fonts-tarix.css", "css/tarix.css"].concat(walk("css/fonts-tarix"));
  const packs = {
    fizika: ["fizika.html", "fizika.webmanifest"].concat(common, walk("img").filter((f) => /phys-/.test(f)), walk("js/f8"), walk("js/f9"), walk("js/f10")),
    tarix: ["tarix.html", "tarix.webmanifest"].concat(common, tarixCss, walk("img").filter((f) => /tarix-/.test(f)), walk("js/tarix"), ["js/jahon/geo.js"],
      ...["t6", "t7", "t8", "t10", "t11"].map((d) => walk("js/" + d))),
    jahon: ["jahon.html", "jahon.webmanifest", "css/jahon.css"].concat(common, tarixCss, walk("img").filter((f) => /jahon-/.test(f)), walk("js/jahon"),
      ["js/tarix/widgets.js", "js/tarix/films.js", "js/tarix/films7.js", "js/tarix/filmsT8.js", "js/tarix/filmsT10.js"], walk("js/j8"), walk("js/j10"), walk("js/j11")),
  };
  for (const k in packs) packs[k] = [...new Set(packs[k].filter(ok))];
  const list = [...new Set(Object.values(packs).flat())];
  const files = {};
  const all = createHash("sha256");
  for (const f of list) {
    const h = createHash("sha256").update(readFileSync("dist/" + f)).digest("hex").slice(0, 10);
    files[f] = h; all.update(f + h);
  }
  const v = all.digest("hex").slice(0, 10);
  writeFileSync("dist/js/phys/offline.js", "/* avtomatik yaratilgan (build.mjs) */\nself.PH_OFFLINE=" + JSON.stringify({ v, files, packs }) + ";\n");
  const sw = readFileSync("dist/sw.js", "utf8").replace("__PH_BUILD__", v);
  writeFileSync("dist/sw.js", sw);
  console.log("Oflayn ro‘yxat: " + list.length + " ta fayl (" + Object.keys(packs).map((k) => k + " " + packs[k].length).join(", ") + "), versiya " + v);
}
