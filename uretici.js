/* icerik.json'dan sitenin üretilen dosyalarını hesaplar: icerik.js, ayrı sayfalar ve site haritası.
   Hem "node uret.js" hem de yönetici uygulaması bunu kullanır. */
function uret(icerik) {
const KOK = icerik.adres, dosyalar = {};
const k = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const kisalt = s => s.length <= 155 ? s : s.slice(0, 152).replace(/\s+\S*$/, "") + "…";

function sayfa({ yol, bolum, baslik, ozet, resim, govde, veri }) {
  const ust = "../".repeat(yol.split("/").length - 1), adres = KOK + yol;
  dosyalar[yol + "index.html"] = `<!DOCTYPE html>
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
<link rel="stylesheet" href="${ust}stil.css?v=13">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...veri, url: adres }).replace(/</g, "\\u003c")}</script>
</head>
<body>
<header>
  <a class="ad" href="${ust}">Perde Arşivi</a>
  <nav aria-label="Bölümler"><a href="${ust}#videolar"${bolum === "videolar" ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/></svg><span>Videolar</span></a><a href="${ust}#belgeler"${bolum === "belgeler" ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/></svg><span>Belgeler</span></a><a href="${ust}#filmler"${bolum === "filmler" ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg><span>Belgesel ve Filmler</span></a><a href="${ust}#kitaplar"${bolum === "kitaplar" ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/></svg><span>Kitaplar</span></a><a href="${ust}#hakkimda"${bolum === "hakkimda" ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/></svg><span>Hakkımda</span></a></nav>
  <a class="ara" href="${ust}#ara" aria-label="Ara"><svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M17 17L24 24"/></svg></a>
</header>
<main class="liste metin">
${govde(ust)}
</main>
</body>
</html>
`;
  return adres;
}

const yaziListesi = (ad, liste) => (liste || []).length ? `\n<h2>${ad}</h2>\n<ul class="yazilar">` + liste.map(y => `<li><a href="${k(y.adres)}" target="_blank" rel="noopener"><span class="isim">${k(y.baslik)}</span><span class="alt">${k([y.kaynak, y.tarih].filter(Boolean).join(", "))}</span></a></li>`).join("") + "</ul>" : "";
const adresler = [KOK];
adresler.push(sayfa({
  yol: "hakkimda/", bolum: "hakkimda", baslik: "Yalçın Şahin", ozet: icerik.hakkimda[0] || "Yalçın Şahin", resim: "gorseller/paylasim.png",
  veri: { "@type": "ProfilePage", mainEntity: { "@type": "Person", name: "Yalçın Şahin" } },
  govde: () => `<h1>Hakkımda</h1>\n` + icerik.hakkimda.map(p => `<p>${k(p)}</p>`).join("\n") + yaziListesi("Yazılarım", icerik.yazilar) + yaziListesi("Basında", icerik.basinda)
}));
for (const b of icerik.belgeler.filter(b => !b.ornek)) adresler.push(sayfa({
  yol: `belge/${b.id}/`, bolum: "belgeler", baslik: b.baslik + (b.tarih ? ` (${b.tarih})` : ""), ozet: b.aciklama, resim: b.kucuk || b.gorsel,
  veri: { "@type": "ArchiveComponent", name: b.baslik, description: b.aciklama, image: KOK + b.gorsel, inLanguage: "tr", ...(b.kaynak && { holdingArchive: { "@type": "ArchiveOrganization", name: b.kaynak } }) },
  govde: ust => `<h1>${k(b.baslik)}</h1>
<dl>${[["Dönem", b.donem], ["Tarih", b.tarih], ["Kaynak", b.kaynak], ["Arşiv kodu", b.kod]].filter(x => x[1]).map(([a, d]) => `<dt>${a}</dt><dd>${k(d)}</dd>`).join("")}</dl>
<p>${k(b.aciklama)}</p>${b.metin ? `\n<h2>Günümüz Türkçesi</h2>\n<p>${k(b.metin)}</p>` : ""}
<a class="tamboy" href="${ust}${b.gorsel}"><img src="${ust}${b.gorsel}" alt="${k(b.baslik)}, belgenin taranmış görüntüsü"></a>`
}));
for (const b of icerik.kitaplar || []) adresler.push(sayfa({
  yol: `kitap/${b.id}/`, bolum: "kitaplar", baslik: `${b.baslik}, ${b.yazar}`, ozet: b.aciklama, resim: b.kapak,
  veri: { "@type": "Book", name: b.baslik, author: { "@type": "Person", name: b.yazar }, description: b.aciklama, image: KOK + b.kapak, inLanguage: "tr", genre: b.tur, ...(b.yayinevi && { publisher: { "@type": "Organization", name: b.yayinevi } }), ...(b.isbn && { isbn: b.isbn }), ...(b.sayfa && { numberOfPages: b.sayfa }), ...(b.yil && { datePublished: String(b.yil) }) },
  govde: ust => `<div class="kitap"><img src="${ust}${b.kapak}" alt="${k(b.baslik)} kitabının kapağı">
<div><h1>${k(b.baslik)}</h1>
<p>${k(b.aciklama)}</p>
<dl>${[["Yazar", b.yazar], ["Tür", b.tur], ["Yayınevi", b.yayinevi], ["Yıl", b.yil], ["Sayfa", b.sayfa], ["ISBN", b.isbn]].filter(x => x[1]).map(([a, d]) => `<dt>${a}</dt><dd>${k(d)}</dd>`).join("")}</dl>${b.satis ? `
<a class="dugme ana" href="${k(b.satis)}" target="_blank" rel="noopener">Satın al</a>` : ""}</div></div>`
}));
dosyalar["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${adresler.map(a => `  <url><loc>${a}</loc></url>`).join("\n")}
</urlset>
`;
const js = x => JSON.stringify(x, null, 2).replace(/\u2028|\u2029/g, " ");
dosyalar["icerik.js"] = `/* Bu dosya icerik.json'dan üretilir, elle değiştirme. */
const VIDEOLAR = ${js(icerik.videolar)};
const BELGELER = ${js(icerik.belgeler)};
const ONE_CIKAN = ${js(icerik.oneCikan)};
const HAKKIMDA = ${js(icerik.hakkimda)};
const KITAPLAR = ${js(icerik.kitaplar || [])};
const YAZILAR = ${js(icerik.yazilar || [])};
const BASINDA = ${js(icerik.basinda || [])};
`;
return dosyalar;
}
if (typeof module !== "undefined") module.exports = uret;
