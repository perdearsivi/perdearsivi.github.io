/* icerik.json'u değiştirdikten sonra çalıştır: node uret.js */
const fs = require("fs"), path = require("path"), uret = require("./uretici.js");
for (const [ad, metin] of Object.entries(uret(JSON.parse(fs.readFileSync("icerik.json", "utf8"))))) {
  fs.mkdirSync(path.dirname(ad), { recursive: true });
  fs.writeFileSync(ad, metin);
  console.log(ad);
}
