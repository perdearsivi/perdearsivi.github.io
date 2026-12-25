/* Arama motorları için ayrı sayfaları ve site haritasını üretir. icerik.js değişince çalıştır: node uret.js
   Örnek içerik (ornek: true) sayfalara ve haritaya girmez. */
const fs = require("fs");
const { BELGELER, HAKKIMDA } = new Function(fs.readFileSync("icerik.js", "utf8") + ";return {BELGELER, HAKKIMDA}")();
const KOK = "https://yalcinsahin05.github.io/perdearsivi/";
const k = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const kisalt = s => s.length <= 155 ? s : s.slice(0, 152).replace(/\s+\S*$/, "") + "…";

function sayfa({ yol, baslik, ozet, resim, govde, veri }) {
  const ust = "../".repeat(yol.split("/").length - 1), adres = KOK + yol;
  fs.mkdirSync(yol, { recursive: true });
  fs.writeFileSync(yol + "index.html", `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${k(baslik)} | Perde Arşivi</title>
<meta name="description" content="${k(kisalt(ozet))}">
<link rel="canonical" href="${adres}">
<meta property="og:type" content="article">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Perde Arşivi">
<meta property="og:title" content="${k(baslik)}">
<meta property="og:description" content="${k(kisalt(ozet))}">
<meta property="og:url" content="${adres}">
<meta property="og:image" content="${KOK}${resim}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d0a0a">
<link rel="icon" href="${ust}gorseller/perde-aciliyor.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@400;500;600&family=Gelasio:wght@700&display=swap">
<link rel="stylesheet" href="${ust}stil.css?v=4">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...veri, url: adres }).replace(/</g, "\\u003c")}</script>
</head>
<body>
<header>
  <a class="ad" href="${ust}">Perde Arşivi</a>
  <nav><a href="${ust}#videolar">Videolar</a><a href="${ust}#belgeler">Belgeler</a><a href="${ust}#hakkimda">Hakkımda</a></nav>
</header>
<main class="liste metin">
${govde(ust)}
</main>
</body>
</html>
`);
  return adres;
}

const adresler = [KOK];
adresler.push(sayfa({
  yol: "hakkimda/", baslik: "Yalçın Şahin", ozet: HAKKIMDA[0], resim: "gorseller/paylasim.png",
  veri: { "@type": "ProfilePage", mainEntity: { "@type": "Person", name: "Yalçın Şahin" } },
  govde: () => `<h1>Hakkımda</h1>\n` + HAKKIMDA.map(p => `<p>${k(p)}</p>`).join("\n")
}));
for (const b of BELGELER.filter(b => !b.ornek)) adresler.push(sayfa({
  yol: `belge/${b.id}/`, baslik: b.baslik + (b.tarih ? ` (${b.tarih})` : ""), ozet: b.aciklama, resim: b.kucuk || b.gorsel,
  veri: { "@type": "ArchiveComponent", name: b.baslik, description: b.aciklama, image: KOK + b.gorsel, inLanguage: "tr", ...(b.kaynak && { holdingArchive: { "@type": "ArchiveOrganization", name: b.kaynak } }) },
  govde: ust => `<h1>${k(b.baslik)}</h1>
<dl>${[["Dönem", b.donem], ["Tarih", b.tarih], ["Kaynak", b.kaynak], ["Arşiv kodu", b.kod]].filter(x => x[1]).map(([a, d]) => `<dt>${a}</dt><dd>${k(d)}</dd>`).join("")}</dl>
<p>${k(b.aciklama)}</p>${b.metin ? `\n<h2>Günümüz Türkçesi</h2>\n<p>${k(b.metin)}</p>` : ""}
<a class="tamboy" href="${ust}${b.gorsel}"><img src="${ust}${b.gorsel}" alt="${k(b.baslik)}, belgenin taranmış görüntüsü"></a>`
}));
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${adresler.map(a => `  <url><loc>${a}</loc></url>`).join("\n")}
</urlset>
`);
console.log(adresler.join("\n"));
