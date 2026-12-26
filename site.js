const $ = s => document.querySelector(s);
const sayfa = $("#sayfa"), detay = $("#detay");

function el(etiket, ozellik = {}, ...icindekiler) {
  const e = document.createElement(etiket);
  for (const [k, v] of Object.entries(ozellik)) k.startsWith("on") ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v);
  e.append(...icindekiler.filter(x => x || x === 0));
  return e;
}
const adres = s => s.toLocaleLowerCase("tr").replace(/[ışğüöç]/g, h => "isguoc"["ışğüöç".indexOf(h)]).replace(/[^a-z0-9]+/g, "-");
const kucult = s => s.toLocaleLowerCase("tr");
const uyar = (o, q) => kucult([o.baslik, o.aciklama, o.kaynak, o.donem, o.tarih, o.kod, o.metin].filter(Boolean).join(" ")).includes(kucult(q.trim()));

const VIDEO_KAPAK = "gorseller/video-kapak.jpg"; // bütün videoların ortak kapağı
const filmMi = v => v.tur === "film";
const yzNotu = v => v.yapayZeka === true ? "Yapay zekâ desteğiyle hazırlandı" : v.yapayZeka === false ? "Yapay zekâ kullanılmadı" : "";
const videoKart = v => el("button", { class: "kart", onclick: () => ac("video", v.id) },
  el("span", { class: "resim" }, el("img", { src: VIDEO_KAPAK, alt: "", loading: "lazy" }), v.ornek && el("span", { class: "ornek" }, "Örnek"), v.sure && el("span", { class: "sure" }, v.sure)),
  el("span", { class: "isim" }, v.baslik), yzNotu(v) && el("span", { class: "alt" }, yzNotu(v)));
const belgeKart = b => el("button", { class: "kart belge", onclick: () => ac("belge", b.id) },
  el("span", { class: "resim" }, el("img", { src: b.kucuk || b.gorsel, alt: "", loading: "lazy" })),
  el("span", { class: "isim" }, b.baslik), el("span", { class: "alt" }, b.tarih || b.donem));

const kitapKart = b => el("a", { class: "kart kitapkart", href: "kitap/" + b.id + "/" },
  el("span", { class: "resim" }, el("img", { src: b.kapak, alt: "", loading: "lazy" })),
  el("span", { class: "isim" }, b.baslik), el("span", { class: "alt" }, [b.tur, b.yayinevi].filter(Boolean).join(", ")));
let kitapListesi = typeof KITAPLAR === "undefined" ? [] : KITAPLAR;
// Eski yönetici uygulaması icerik.js'e kitapları yazmaz; o durumda asıl kaynaktan okunur.
if (typeof KITAPLAR === "undefined") fetch("icerik.json").then(r => r.json()).then(i => { kitapListesi = i.kitaplar || []; if (location.hash === "#kitaplar") kitaplar(); }).catch(() => {});

// Önce kendi kapağımız görünür; YouTube ancak oynata basınca yüklenir.
function oynatici(v) {
  const dugme = el("button", { class: "oynat", "aria-label": v.baslik + " videosunu oynat", onclick: () => {
    const cerceve = el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?autoplay=1&playsinline=1&rel=0&iv_load_policy=3&hl=tr", title: v.baslik, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" });
    dugme.replaceWith(cerceve); cerceve.focus({ preventScroll: true });
  } }, el("img", { src: VIDEO_KAPAK, alt: "" }), el("span", { class: "ucgen" }), v.sure && el("span", { class: "sure" }, v.sure));
  dugme.querySelector(".ucgen").innerHTML = '<svg width="26" height="30" aria-hidden="true"><path d="M0 0L26 15L0 30Z" fill="currentColor"/></svg>';
  return dugme;
}

function ac(tur, id) {
  const kapat = el("button", { class: "kapat", "aria-label": "Kapat", onclick: () => detay.close() }, "×");
  const bilgi = el("div", { class: "bilgi" });
  let ust, baslik;
  const serit = (ad, kartlar) => kartlar.length ? [el("h3", {}, ad), el("div", { class: "izgara" }, ...kartlar)] : [];
  if (tur === "video") {
    const v = VIDEOLAR.find(x => x.id === id); if (!v) return;
    baslik = v.baslik;
    ust = el("div", { class: "sahne" }, ...(v.youtube
      ? [oynatici(v)]
      : [el("img", { src: VIDEO_KAPAK, alt: "" }), el("p", {}, "Video yakında")]));
    bilgi.append(...[el("h2", { id: "detay-baslik" }, baslik), v.aciklama && el("p", {}, v.aciklama), yzNotu(v) && el("p", { class: "yz" }, yzNotu(v)),
      ...serit("Bu videodaki belgeler", BELGELER.filter(b => (v.belgeler || []).includes(b.id)).map(belgeKart))].filter(Boolean));
  } else {
    const b = BELGELER.find(x => x.id === id); if (!b) return;
    baslik = b.baslik;
    ust = el("div", { class: "kagit" }, el("a", { href: b.gorsel, target: "_blank", rel: "noopener", "aria-label": "Belgeyi tam boy aç" }, el("img", { src: b.gorsel, alt: b.baslik })));
    const satir = (a, d) => [el("dt", {}, a), el("dd", {}, d || (b.ornek ? "Eklenecek" : "Belirtilmemiş"))];
    bilgi.append(el("h2", { id: "detay-baslik" }, baslik),
      el("dl", {}, ...satir("Dönem", b.donem), ...satir("Tarih", b.tarih), ...(b.kaynak ? satir("Kaynak", b.kaynak) : []), ...satir("Arşiv kodu", b.kod)),
      el("p", {}, b.aciklama), !b.ornek && el("p", {}, el("a", { class: "baglanti", href: "belge/" + b.id + "/" }, "Belgenin kendi sayfası")), ...(b.metin ? [el("h3", {}, "Günümüz Türkçesi"), el("p", {}, b.metin)] : []),
      ...serit("Bu belgenin geçtiği videolar", VIDEOLAR.filter(v => (v.belgeler || []).includes(b.id)).map(videoKart)));
  }
  if (tur === "video") { // videonun üstünde × yok; kapatma düğmesi yazının altında
    kapat.className = "dugme kapat-alt"; kapat.textContent = "Kapat"; bilgi.append(kapat);
    detay.replaceChildren(ust, bilgi);
  } else detay.replaceChildren(kapat, ust, bilgi);
  if (!detay.open) detay.showModal();
  detay.scrollTop = 0; kapat.focus({ preventScroll: true });
}
detay.addEventListener("click", e => { if (e.target === detay) detay.close(); });
detay.addEventListener("close", () => detay.replaceChildren());

// Ana sayfadaki slaytlar. İçerik silinirse o slayt kendiliğinden düşer.
// Belge ve video slaytları kendiliğinden seçilir: en son eklenen belge, günün belgesi (her gün değişir), en son eklenen video.
const SLAYT_SURE = 7000, SLAYT_KARE = { "antik-dunya-belgeseli": "gorseller/antik-dunya-kare.jpg" };
const SLAYT_YAZI = { "ataturk-cenaze-filmi-halep-yasagi": ["Halep’te yasaklanan cenaze filmi", "Belgeye göre, Atatürk’ün cenaze töreni filmi büyük ilgi görünce Fransız delegesi gösterimi engelledi."] };
function izleDugmesi(id) {
  const d = el("button", { class: "dugme ana", onclick: () => ac("video", id) }, "İzle");
  d.insertAdjacentHTML("afterbegin", '<svg width="18" height="20" aria-hidden="true"><path d="M0 0L18 10L0 20Z" fill="currentColor"/></svg>');
  return d;
}
function slaytlar(o) {
  const belgeler = BELGELER.filter(b => !b.ornek), kalan = belgeler.slice(1), simdi = new Date();
  const gun = Math.floor((simdi - simdi.getTimezoneOffset() * 6e4) / 864e5), film = VIDEOLAR.find(v => v.youtube && !v.ornek);
  const secilen = [belgeler[0], kalan.length && kalan[gun % kalan.length]].filter(Boolean);
  const kisa = t => t.length <= 210 ? t : t.slice(0, 190).replace(/\s+\S*$/, "") + "…";
  const yazi = (etiket, baslik, metin, ...dugmeler) => el("div", { class: "yazi" }, el(etiket, { class: baslik.length > 40 ? "baslik uzun" : "baslik" }, baslik), el("p", {}, metin), el("div", { class: "dugmeler" }, ...dugmeler));
  return [
    { ad: o.baslik, icerik: [el("img", { class: "zemin", src: "gorseller/kapak.svg", alt: "" }),
      yazi("h1", o.baslik, o.metin, o.video && izleDugmesi(o.video), el("a", { class: o.video ? "dugme" : "dugme ana", href: o.donem ? "#belgeler-" + adres(o.donem) : "#belgeler" }, "Belgeleri gör"))] },
    ...secilen.map(b => { const [baslik, metin] = SLAYT_YAZI[b.id] || [b.baslik, kisa(b.aciklama || "")];
      return { ad: b.baslik, icerik: [el("div", { class: "masa" }, el("img", { src: b.gorsel, alt: "" })),
        yazi("h2", baslik, metin, el("button", { class: "dugme ana", onclick: () => ac("belge", b.id) }, "Belgeyi gör"))] }; }),
    film && { ad: film.baslik, icerik: [el("img", { class: "zemin kare", src: SLAYT_KARE[film.id] || film.kapak || VIDEO_KAPAK, alt: "" }),
      yazi("h2", film.baslik, film.aciklama || "", izleDugmesi(film.id))] }
  ].filter(Boolean);
}
let sliderDurdur = () => {};
function slider(liste) {
  sliderDurdur();
  const azHareket = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let sira = 0, gecen = 0, onceki = 0, durdu = azHareket, bekle = false, kare = 0, basla = null;
  const ok = (ad, yon, yol) => { const d = el("button", { class: "ok", "aria-label": ad, onclick: () => git(sira + yon) }); d.innerHTML = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="${yol}"/></svg>`; return d; };
  const parca = liste.map((s, i) => el("div", { class: "slayt", role: "group", "aria-label": `${i + 1} / ${liste.length}: ${s.ad}` }, ...s.icerik));
  const cizgi = liste.map((s, i) => el("button", { class: "cizgi", "aria-label": `${i + 1}. slayt: ${s.ad}`, onclick: () => git(i) }, el("i")));
  const dur = el("button", { class: "ok", onclick: () => { durdu = !durdu; ciz(); } });
  const kutu = el("div", { class: "slider", role: "region", "aria-roledescription": "slayt gösterisi", "aria-label": "Öne çıkanlar" }, ...parca,
    el("div", { class: "kumanda" }, ok("Önceki slayt", -1, "M15 5l-7 7 7 7"), el("div", { class: "cizgiler" }, ...cizgi), ok("Sonraki slayt", 1, "M9 5l7 7-7 7"), dur));
  function ciz() {
    parca.forEach((p, i) => { p.classList.toggle("acik", i === sira); p.inert = i !== sira; });
    cizgi.forEach((c, i) => { i === sira ? c.setAttribute("aria-current", "true") : c.removeAttribute("aria-current"); c.firstChild.style.transform = `scaleX(${i < sira || (i === sira && durdu) ? 1 : 0})`; });
    dur.setAttribute("aria-label", durdu ? "Slaytları döndür" : "Slaytları durdur");
    dur.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${durdu ? "M7 5l12 7-12 7z" : "M8 5v14M16 5v14"}"/></svg>`;
  }
  function git(i) { sira = (i + liste.length) % liste.length; gecen = 0; ciz(); }
  function adim(t) {
    const fark = Math.min(t - onceki, 100); onceki = t;
    if (!durdu && !bekle && !detay.open) { gecen += fark; if (gecen >= SLAYT_SURE) git(sira + 1); cizgi[sira].firstChild.style.transform = `scaleX(${gecen / SLAYT_SURE})`; }
    kare = requestAnimationFrame(adim);
  }
  kutu.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") bekle = true; });
  kutu.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") bekle = false; });
  kutu.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) bekle = true; });
  kutu.addEventListener("focusout", () => bekle = false);
  kutu.addEventListener("keydown", e => { if (e.key === "ArrowLeft") git(sira - 1); if (e.key === "ArrowRight") git(sira + 1); });
  kutu.addEventListener("touchstart", e => { basla = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  kutu.addEventListener("touchend", e => { if (!basla) return; const x = e.changedTouches[0].clientX - basla[0], y = e.changedTouches[0].clientY - basla[1]; basla = null; if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) git(sira + (x < 0 ? 1 : -1)); });
  ciz(); kare = requestAnimationFrame(t => { onceki = t; adim(t); });
  sliderDurdur = () => cancelAnimationFrame(kare);
  return kutu;
}

const YAKINDA = "İlk arşiv videosu yakında burada.";
function anaSayfa() {
  const o = ONE_CIKAN;
  const bolum = (ad, kartlar) => el("section", {}, el("h2", {}, ad), kartlar.length ? el("div", { class: "serit" }, ...kartlar) : el("p", { class: "yakinda" }, YAKINDA));
  const arsiv = VIDEOLAR.filter(v => !filmMi(v)), film = VIDEOLAR.filter(filmMi);
  const arsivBolumu = bolum("Videolar", arsiv.map(videoKart)), filmBolumu = film.length ? [bolum("Belgesel ve Filmler", film.map(videoKart))] : [];
  sayfa.replaceChildren(slider(slaytlar(o)),
    ...(arsiv.length ? [arsivBolumu, ...filmBolumu] : [...filmBolumu, arsivBolumu]), bolum("Belgeler", BELGELER.map(belgeKart)));
}
function videoSayfasi(baslik, not, liste, bosYazi) {
  sayfa.replaceChildren(el("div", { class: "liste" }, el("h1", {}, baslik), el("p", { class: "gruptan" }, not),
    liste.length ? el("div", { class: "izgara" }, ...liste.map(videoKart)) : el("p", { class: "bos" }, bosYazi)));
}
const videolar = () => videoSayfasi("Videolar", "Arşiv belgelerinden hazırlanan kısa anlatımlar.", VIDEOLAR.filter(v => !filmMi(v)), YAKINDA);
const filmler = () => videoSayfasi("Belgesel ve Filmler", "Yalçın Şahin’in yönettiği belgesel ve filmler.", VIDEOLAR.filter(filmMi), "Henüz film eklenmedi.");
function kitaplar() {
  sayfa.replaceChildren(el("div", { class: "liste" }, el("h1", {}, "Kitaplar"), el("p", { class: "gruptan" }, "Yalçın Şahin’in kitapları."),
    kitapListesi.length ? el("div", { class: "izgara kitaplar" }, ...kitapListesi.map(kitapKart)) : el("p", { class: "bos" }, "Henüz kitap eklenmedi.")));
}
// Arşivin adı, kaynağın son parçasıdır: "Devlet Arşivleri, Cumhuriyet Arşivi" -> "Cumhuriyet Arşivi"
const arsiv = b => (b.kaynak || "").split(",").pop().trim() || "Diğer";
const ARSIV_SIRASI = ["Cumhuriyet Arşivi", "Türk Diplomatik Arşivi", "Askerî Tarih Arşivi", "Osmanlı Arşivi"];
function belgeler(secili) {
  const sira = a => (ARSIV_SIRASI.indexOf(a) + 1) || 99;
  const arsivler = [...new Set(BELGELER.map(arsiv))].sort((a, b) => sira(a) - sira(b));
  let acik = arsivler.find(a => adres(a) === secili) || "Tümü";
  const gruplar = el("div", {}), bos = el("p", { class: "bos", role: "status" });
  const giris = el("input", { type: "search", placeholder: "Belgelerde ara", "aria-label": "Belgelerde ara", oninput: ciz });
  const dugmeler = ["Tümü", ...arsivler].map(a => el("button", { onclick: () => { acik = a; ciz(); } }, a));
  function ciz() {
    dugmeler.forEach(b => b.setAttribute("aria-pressed", b.textContent === acik));
    const g = arsivler.filter(a => acik === "Tümü" || a === acik).map(a => [a, BELGELER.filter(b => arsiv(b) === a && uyar(b, giris.value))]).filter(x => x[1].length);
    gruplar.replaceChildren(...g.map(([a, l]) => el("section", { class: "arsiv" }, el("h2", {}, a), el("div", { class: "izgara" }, ...l.map(belgeKart)))));
    bos.textContent = g.length ? "" : "Aramana uyan belge yok. Başka bir kelime ya da arşiv dene.";
  }
  sayfa.replaceChildren(el("div", { class: "liste" }, el("h1", {}, "Belgeler"), el("div", { class: "arac" }, ...dugmeler), giris, gruplar, bos));
  ciz();
}
function ara() {
  const izgara = el("div", { class: "izgara" }), bos = el("p", { class: "bos", role: "status" });
  const giris = el("input", { type: "search", placeholder: "Video, belge ya da kitap ara", "aria-label": "Video, belge ya da kitap ara", oninput: ciz });
  function ciz() {
    const q = giris.value.trim();
    const k = q ? [...VIDEOLAR.filter(v => uyar(v, q)).map(videoKart), ...BELGELER.filter(b => uyar(b, q)).map(belgeKart), ...kitapListesi.filter(b => uyar(b, q)).map(kitapKart)] : [];
    izgara.replaceChildren(...k);
    bos.textContent = q && !k.length ? "Sonuç yok. Başka bir kelime dene." : "";
  }
  sayfa.replaceChildren(el("div", { class: "liste" }, el("h1", { style: "margin-bottom:22px" }, "Ara"), giris, izgara, bos));
  giris.focus();
}
const yaziListe = liste => el("ul", { class: "yazilar" }, ...liste.map(y => el("li", {}, el("a", { href: y.adres, target: "_blank", rel: "noopener" },
  el("span", { class: "isim" }, y.baslik), el("span", { class: "alt" }, [y.kaynak, y.tarih].filter(Boolean).join(", "))))));
function hakkimda(secili) {
  const yazilar = typeof YAZILAR === "undefined" ? [] : YAZILAR;
  const b = [["", "Özgeçmiş", () => HAKKIMDA.map(p => el("p", {}, p))],
    ["yazilarim", "Yazılarım", () => [el("p", { class: "gruptan" }, "Sinema tarihi yazılarımı köşelerimde okuyabilirsin."), yaziListe(yazilar)], yazilar]].filter(x => !x[3] || x[3].length);
  const acik = b.find(x => x[0] === secili) || b[0];
  sayfa.replaceChildren(el("div", { class: "liste metin" }, el("h1", {}, "Hakkımda"),
    el("div", { class: "arac" }, ...b.map(x => el("a", { href: "#hakkimda" + (x[0] && "-" + x[0]), ...(x === acik && { "aria-current": "page" }) }, x[1]))), ...acik[2]()));
}
function yonlendir() {
  if (detay.open) detay.close();
  const [, yol = "", secim = ""] = location.hash.match(/^#([a-z]+)-?(.*)$/) || [];
  document.querySelectorAll("nav a").forEach(a => a.hash === "#" + yol ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  ({ videolar, filmler, kitaplar, belgeler: () => belgeler(secim), hakkimda: () => hakkimda(secim), ara }[yol] || anaSayfa)();
  scrollTo(0, 0);
}
addEventListener("hashchange", yonlendir);
yonlendir();
