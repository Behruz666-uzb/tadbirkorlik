/* =========================================================
   Netlify yig‘ish skripti (dist/ papkasini tayyorlaydi).
   Bitta repo → ikki sayt:
     • Darslik sayti (oddiy holat): index.html, css, js
     • Admin sayti: sayt nomi "-admin" bilan tugasa (masalan, tadbirkorlik-asoslari-admin)
       yoki TB_SITE=admin bo‘lsa — faqat admin panel.
   ========================================================= */
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { deflateRawSync } from "node:zlib";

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
  cpSync("ozbek.html", "dist/ozbek.html");
  cpSync("rus.html", "dist/rus.html");
  cpSync("lit.html", "dist/lit.html");
  cpSync("sw.js", "dist/sw.js");
  cpSync("css", "dist/css", { recursive: true });
  cpSync("js", "dist/js", { recursive: true });
  for (const m of ["fizika", "tarix", "jahon", "ozbek", "rus", "lit"]) cpSync(m + ".webmanifest", "dist/" + m + ".webmanifest");
  cpSync("img", "dist/img", { recursive: true });
  const packs = writeOfflineList();
  makeInstallPackages(packs);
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
    tarix: ["tarix.html", "tarix.webmanifest"].concat(common, tarixCss, walk("img").filter((f) => /tarix-/.test(f)), walk("js/tarix"), ["js/jahon/geo.js", "js/jahon/widgets.js"],
      ...["t5r", "t6", "t7", "t7r", "t8", "t10", "t11"].map((d) => walk("js/" + d))),
    jahon: ["jahon.html", "jahon.webmanifest", "css/jahon.css"].concat(common, tarixCss, walk("img").filter((f) => /jahon-/.test(f)), walk("js/jahon"),
      ["js/tarix/widgets.js", "js/tarix/films.js", "js/tarix/films7.js", "js/tarix/filmsT8.js", "js/tarix/filmsT10.js"], walk("js/j7"), walk("js/j8"), walk("js/j10"), walk("js/j11")),
    ozbek: ["ozbek.html", "ozbek.webmanifest", "css/ozbek.css"].concat(common, tarixCss, walk("img").filter((f) => /ozbek-/.test(f)), walk("js/ozbek"), ["js/jahon/geo.js", "js/tarix/kino.js", "js/tarix/filmsK7.js"], walk("js/o8")),
    rus: ["rus.html", "rus.webmanifest", "css/ozbek.css", "css/rus.css"].concat(common, tarixCss, walk("img").filter((f) => /rus-/.test(f)), walk("js/rus"), ["js/lit/films.js", "js/lit/films10.js", "js/jahon/geo.js", "js/tarix/kino.js", "js/tarix/filmsK7.js"], walk("js/r5"), walk("js/r6"), walk("js/r7"), walk("js/r8"), walk("js/r9"), walk("js/r10"), walk("js/r11")),
    lit: ["lit.html", "lit.webmanifest", "css/ozbek.css", "css/rus.css", "css/lit.css"].concat(common, tarixCss, walk("img").filter((f) => /lit-/.test(f)), walk("js/lit"), ["js/rus/widgets.js", "js/rus/films.js", "js/rus/films8.js", "js/rus/films10.js", "js/rus/films11.js", "js/jahon/geo.js", "js/tarix/kino.js", "js/tarix/filmsK7.js"], walk("js/l5"), walk("js/l6"), walk("js/l7"), walk("js/l8"), walk("js/l9"), walk("js/l10"), walk("js/l11")),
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
  return packs;
}

/* =========================================================
   «Ish stoliga o‘rnatish» paketlari (har qanday brauzer uchun):
   dist/paket/<fan>.zip = darslik fayllari + ORNATISH.cmd.
   ORNATISH.cmd fayllarni %LOCALAPPDATA%\InteraktivDarslik ga ko‘chiradi
   va ish stolida ikonka yaratadi (qayta ishga tushirilsa — yangilaydi).
   ========================================================= */
function crc32(b) { const T = crc32.t || (crc32.t = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })()); let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function zipFiles(entries) { /* entries: [{name, data:Buffer}] */
  const parts = [], central = []; let off = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, "utf8"), raw = e.data, crc = crc32(raw);
    const comp = deflateRawSync(raw, { level: 9 }), useDef = comp.length < raw.length, body = useDef ? comp : raw;
    const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(useDef ? 8 : 0, 8);
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0x5a21, 12); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(body.length, 18); lh.writeUInt32LE(raw.length, 22); lh.writeUInt16LE(name.length, 26); lh.writeUInt16LE(0, 28);
    parts.push(lh, name, body);
    const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8); ch.writeUInt16LE(useDef ? 8 : 0, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0x5a21, 14); ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(body.length, 20); ch.writeUInt32LE(raw.length, 24); ch.writeUInt16LE(name.length, 28);
    ch.writeUInt32LE(off, 42); central.push(ch, name);
    off += 30 + name.length + body.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...parts, cd, end]);
}
function pngToIco(png) { /* Vista+ ICO ichida PNG */
  const h = Buffer.alloc(22); h.writeUInt16LE(0, 0); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4);
  const w = png.readUInt32BE(16); h.writeUInt8(w >= 256 ? 0 : w, 6); h.writeUInt8(w >= 256 ? 0 : w, 7); h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12);
  h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18); return Buffer.concat([h, png]);
}
function makeInstallPackages(packs) {
  const META = { fizika: { title: "Fizika", img: "phys" }, tarix: { title: "O'zbekiston tarixi", img: "tarix" }, jahon: { title: "Jahon tarixi", img: "jahon" }, ozbek: { title: "O'zbek tili", img: "ozbek" }, rus: { title: "Rus tili", img: "rus" }, lit: { title: "Literatura", img: "lit" } };
  mkdirSync("dist/paket", { recursive: true });
  for (const k in packs) {
    const m = META[k], html = k + ".html", ico = "img/" + m.img + ".ico";
    const files = [...new Set(packs[k].concat(["js/phys/offline.js"]))].filter((f) => existsSync("dist/" + f));
    const entries = files.map((f) => ({ name: "dars/" + f, data: f === html ? Buffer.from(readFileSync("dist/" + f, "utf8").replace("</head>", "<script>window.PH_PAKET=1</script></head>"), "utf8") : readFileSync("dist/" + f) }));
    entries.push({ name: "dars/" + ico, data: pngToIco(readFileSync("dist/img/" + m.img + "-192.png")) });
    const cmd = [
      "@echo off", "chcp 65001 >nul", "setlocal", "title " + m.title + " - o'rnatish",
      'set "SRC=%~dp0dars"', 'set "DST=%LOCALAPPDATA%\\InteraktivDarslik"',
      'if not exist "%SRC%\\' + html + '" (',
      "  echo.", "  echo  Avval ZIP faylni papkaga chiqarib oling:", "  echo  ZIP ustida o'ng tugma -^> Izvlech vse / Extract all,", "  echo  so'ng chiqqan papkadagi ORNATISH faylini ikki marta bosing.", "  echo.", "  pause", "  exit /b 1", ")",
      "echo.", "echo  " + m.title + " o'rnatilmoqda, kuting...",
      'robocopy "%SRC%" "%DST%" /E /R:1 /W:1 /NFL /NDL /NJH /NJS /NP >nul',
      "if %ERRORLEVEL% GEQ 8 (echo  Xatolik: fayllar ko'chirilmadi. & pause & exit /b 1)",
      "powershell -NoProfile -ExecutionPolicy Bypass -Command \"$d=[Environment]::GetFolderPath('Desktop');$w=New-Object -ComObject WScript.Shell;$s=$w.CreateShortcut((Join-Path $d '" + m.title.replace("'", "''") + ".lnk'));$s.TargetPath=(Join-Path $env:LOCALAPPDATA 'InteraktivDarslik\\" + html + "');$s.IconLocation=(Join-Path $env:LOCALAPPDATA 'InteraktivDarslik\\" + ico.replace("/", "\\") + "');$s.Description='" + m.title.replace("'", "''") + " - interaktiv darslik';$s.Save()\"",
      "if errorlevel 1 (echo  Ikonka yaratilmadi. Darslik bu yerda: %DST%\\" + html + " & pause & exit /b 1)",
      "echo.", "echo  Tayyor! Ish stolida \"" + m.title + "\" ikonkasi paydo bo'ldi.", "echo  Darslik internetsiz ishlaydi (videolar uchun internet kerak).", "echo.",
      'start "" "%DST%\\' + html + '"', "timeout /t 6 >nul", "",
    ].join("\r\n");
    entries.unshift({ name: "ORNATISH.cmd", data: Buffer.from(cmd, "utf8") });
    entries.push({ name: "YORIQNOMA.txt", data: Buffer.from([
      m.title + " - kompyuterga o'rnatish", "",
      "1. Bu ZIP ustida o'ng tugma -> \"Izvlech vse / Extract all\" (papkaga chiqarib oling).",
      "2. Chiqqan papkadagi ORNATISH faylini ikki marta bosing.",
      "   Windows \"Kompyuteringiz himoyalangan\" desa: \"Podrobnee / More info\" -> \"Vypolnit / Run anyway\".",
      "3. Ish stolida \"" + m.title + "\" ikonkasi paydo bo'ladi. Darslik internetsiz ishlaydi.", "",
      "Qayta o'rnatish yoki yangilash: yangi ZIP'ni yuklab, shu ishni takrorlang.", "",
    ].join("\r\n"), "utf8") });
    const buf = zipFiles(entries);
    writeFileSync("dist/paket/" + k + ".zip", buf);
    console.log("O‘rnatish paketi: paket/" + k + ".zip (" + (buf.length / 1048576).toFixed(1) + " MB, " + entries.length + " fayl)");
  }
}
