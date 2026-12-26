"use strict";
const $ = s => document.querySelector(s), ekran = $("#ekran");
const API = "https://api.github.com", DAL = "main";
let ayar = null;          // {sahip, depo, anahtar}
let icerik = null, gorunum = "ozet", formda = false, degisti = false;

/* Anahtar telefonun güvenli deposunda şifreli durur (Android tarafındaki Kasa). */
const WEB = !window.Kasa;
/* Tarayıcıda: "açık kalayım" seçilirse bu cihazda, seçilmezse yalnızca sekme kapanana kadar durur. */
const depolar = () => { try { return [sessionStorage, localStorage]; } catch { return []; } };
const kasa = window.Kasa || {
  oku: () => { for (const d of depolar()) { const v = d.getItem("perde-yonetici"); if (v) return v; } return ""; },
  yaz: (v, kalici) => { kasa.sil(); const d = depolar()[kalici ? 1 : 0]; if (d) d.setItem("perde-yonetici", v); },
  sil: () => depolar().forEach(d => d.removeItem("perde-yonetici"))
};

function el(ad, oz = {}, ...ic) {
  const e = document.createElement(ad);
  for (const [k, v] of Object.entries(oz)) {
    if (v === false || v == null) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k in e && k !== "list") e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...ic.flat().filter(x => x || x === 0));
  return e;
}
let sayac;
function bildir(m, hata) {
  const b = $("#bildirim"); b.textContent = m; b.className = "ac" + (hata ? " hata" : "");
  clearTimeout(sayac); sayac = setTimeout(() => b.className = "", hata ? 9000 : 5000);
}
function sor(metin, evet) {
  const d = $("#soru"); d.querySelector("p").textContent = metin; d.querySelector(".ana").textContent = evet;
  d.returnValue = "0"; d.showModal();
  return new Promise(c => {
    d.querySelectorAll("button").forEach(b => b.onclick = () => d.close(b.value));
    d.onclose = () => c(d.returnValue === "1");
  });
}
async function calis(metin, is) {
  $("#bildirim").className = ""; const m = $("#mesgul"); m.querySelector("p").textContent = metin; m.hidden = false;
  try { return await is(); }
  catch (e) { bildir(e instanceof TypeError ? "İnternete ulaşılamadı. Bağlantını kontrol edip yeniden dene." : e.message, true); }
  finally { m.hidden = true; }
}

/* ---------- GitHub ---------- */
async function gh(yol, sec = {}, a = ayar) {
  const y = await fetch(`${API}/repos/${encodeURIComponent(a.sahip)}/${encodeURIComponent(a.depo)}${yol}`, {
    method: sec.method || "GET", cache: "no-store",
    headers: { Accept: sec.ham ? "application/vnd.github.raw+json" : "application/vnd.github+json", Authorization: "Bearer " + a.anahtar, "X-GitHub-Api-Version": "2022-11-28" },
    body: sec.govde ? JSON.stringify(sec.govde) : undefined
  });
  if (!y.ok) {
    const h = new Error({
      401: "GitHub anahtarı geçersiz ya da süresi dolmuş. Yeni anahtar oluşturup Ayarlar'dan yeniden gir.",
      403: "Anahtarın bu işe izni yok. Contents izni 'Read and write' olmalı.",
      404: "Depo bulunamadı ya da anahtarın bu depoya erişimi yok. Kullanıcı adını ve depo adını kontrol et.",
      409: "Site aynı anda başka yerden değişti. Yeniden dene.",
      422: "Site aynı anda başka yerden değişti. Yeniden dene."
    }[y.status] || `GitHub hata verdi (${y.status}). Biraz sonra yeniden dene.`);
    h.kod = y.status; throw h;
  }
  return sec.ham ? y.text() : y.json();
}
const bas = async a => (await gh("/git/ref/heads/" + DAL, {}, a)).object.sha;
const dosya = (yol, sha, a) => gh(`/contents/${yol}?ref=${sha}`, { ham: true }, a);
async function yukle(a = ayar) { return JSON.parse(await dosya("icerik.json", await bas(a), a)); }

/* Değişikliği her zaman sitenin en güncel haline uygular ve tek seferde kaydeder. */
async function yayinla(mesaj, degistir, { resimler = {}, sil = [], eskiAgac = null } = {}) {
  const bloblar = []; let n = 0; const toplam = Object.keys(resimler).length;
  for (const [path, b64] of Object.entries(resimler)) {
    if (toplam > 4) $("#mesgul p").textContent = `Görseller yükleniyor… ${++n} / ${toplam}`;
    bloblar.push({ path, mode: "100644", type: "blob", sha: (await gh("/git/blobs", { method: "POST", govde: { content: b64, encoding: "base64" } })).sha });
  }
  for (let deneme = 0; ; deneme++) {
    const ana = await bas(), agac = (await gh("/git/commits/" + ana)).tree.sha;
    const yeni = JSON.parse(await dosya("icerik.json", ana));
    degistir(yeni);
    const uretilen = uret(yeni);
    uretilen["icerik.json"] = JSON.stringify(yeni, null, 2) + "\n";
    const surum = Math.floor(Date.now() / 1000);
    uretilen["index.html"] = (await dosya("index.html", ana)).replace(/icerik\.js\?v=\d+/, "icerik.js?v=" + surum);
    const simdiki = new Set((await gh(`/git/trees/${agac}?recursive=1`)).tree.map(x => x.path)), kullanilan = new Set(gorselleri(yeni));
    const getir = eskiAgac ? [...kullanilan].filter(p => !simdiki.has(p) && eskiAgac.has(p)).map(path => ({ path, mode: "100644", type: "blob", sha: eskiAgac.get(path) })) : [];
    const silinecek = [...sil.filter(p => !kullanilan.has(p)), ...[...simdiki].filter(p => /^(belge|kitap)\/[^/]+\/index\.html$/.test(p))]
      .filter((p, i, l) => p && simdiki.has(p) && !(p in resimler) && !(p in uretilen) && l.indexOf(p) === i).map(path => ({ path, mode: "100644", type: "blob", sha: null }));
    const tree = [...Object.entries(uretilen).map(([path, content]) => ({ path, mode: "100644", type: "blob", content })), ...bloblar, ...getir, ...silinecek];
    const t = await gh("/git/trees", { method: "POST", govde: { base_tree: agac, tree } });
    const c = await gh("/git/commits", { method: "POST", govde: { message: mesaj, tree: t.sha, parents: [ana], author: { name: "Perde Arşivi", email: ayar.sahip + "@users.noreply.github.com" } } });
    try { await gh("/git/refs/heads/" + DAL, { method: "PATCH", govde: { sha: c.sha, force: false } }); }
    catch (e) { if ((e.kod === 422 || e.kod === 409) && deneme < 2) continue; throw e; }
    icerik = yeni; yayiniBekle(uretilen["icerik.js"]); return;
  }
}
/* İçeriğin kullandığı bütün görseller (taslaklar dahil). */
function gorselleri(i) {
  const t = i.taslaklar || {}, r = [];
  for (const x of [i.belgeler, i.videolar, i.kitaplar, t.belgeler, t.videolar, t.kitaplar].flatMap(l => l || []))
    for (const a of ["gorsel", "kucuk", "kapak", "afis", "kare"]) if (x[a] && !/^https?:/.test(x[a])) r.push(x[a]);
  return r;
}
/* Yayının siteye düştüğünü izler (yalnızca panel sitenin içindeyken). */
let yayinDurumu = "", yayinSayaci;
function yayiniBekle(beklenen) {
  clearTimeout(yayinSayaci); if (!WEB) return;
  yayinDurumu = "Son değişiklik siteye gönderiliyor…"; durumYaz(); const basla = Date.now();
  const bak = async () => {
    try { const y = await fetch("../icerik.js?t=" + Date.now(), { cache: "no-store" }); if (y.ok && await y.text() === beklenen) { yayinDurumu = "Son değişikliğin sitede yayında."; durumYaz(); return; } } catch {}
    if (Date.now() - basla > 6e5) { yayinDurumu = "Değişiklik henüz siteye düşmedi. Birkaç dakika sonra siteyi yenileyip bak."; durumYaz(); return; }
    yayinSayaci = setTimeout(bak, 8000);
  };
  yayinSayaci = setTimeout(bak, 15000);
}
const durumYaz = () => { const d = $("#durum"); if (d) { d.textContent = yayinDurumu; d.hidden = !yayinDurumu; } };

/* ---------- Yardımcılar ---------- */
const adres = s => s.toLocaleLowerCase("tr").replace(/[ışğüöçâîû]/g, h => "isguocaiu"["ışğüöçâîû".indexOf(h)]).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60).replace(/-$/, "") || "kayit";
function bosId(liste, baslik) { const k = adres(baslik); let id = k, n = 2; while (liste.some(x => x.id === id)) id = k + "-" + n++; return id; }
const ytId = s => { s = s.trim(); const m = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})(?![\w-])/); return m ? m[1] : /^[\w-]{11}$/.test(s) ? s : ""; };
const gorselAdresi = y => /^https:/.test(y) ? y : `https://raw.githubusercontent.com/${ayar.sahip}/${ayar.depo}/${DAL}/${y}`;

async function resimAc(f) {
  const u = URL.createObjectURL(f), r = new Image(); r.src = u;
  try { await r.decode(); return r; } catch { throw new Error(`"${f.name}" açılamadı. JPG ya da PNG seç.`); }
  finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
}
/* Birden çok sayfa yan yana tek görsel olur. */
function birlestir(r) {
  let H = Math.min(2400, Math.max(...r.map(i => i.height)));
  const ara = r.length > 1 ? 16 : 0, en = r.reduce((t, i) => t + i.width / i.height, 0), bosluk = ara * (r.length - 1);
  H = Math.floor(Math.min(H, (4000 - bosluk) / en));
  const c = document.createElement("canvas"); c.height = H; c.width = Math.round(en * H) + bosluk;
  const x = c.getContext("2d"); x.fillStyle = "#787878"; x.fillRect(0, 0, c.width, H); x.imageSmoothingQuality = "high";
  let sol = 0; for (const i of r) { const w = Math.round(i.width * H / i.height); x.drawImage(i, sol, 0, w, H); sol += w + ara; }
  return c;
}
const kucultBoy = (c, boy) => c.height <= boy ? c : kucult(c, Math.round(c.width * boy / c.height));
const kucult = (c, en) => { if (c.width <= en) return c; const k = document.createElement("canvas"); k.width = en; k.height = Math.round(c.height * en / c.width); const x = k.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, k.width, k.height); return k; };
const b64 = (c, q) => c.toDataURL("image/jpeg", q).split(",")[1];

function alan(ad, oz = {}, not) {
  const g = el(oz.satir ? "textarea" : "input", { type: oz.satir ? undefined : oz.type || "text", value: oz.value || "", placeholder: oz.placeholder || "", autocomplete: oz.autocomplete || "off", autocapitalize: oz.autocapitalize, spellcheck: oz.spellcheck, oninput: () => degisti = true });
  return { g, k: el("label", {}, ad, g, not && el("p", { className: "not" }, not)), get v() { return g.value.trim(); } };
}

/* ---------- Ekranlar ---------- */
const YAYIN = "Kaydedildi. Bir iki dakika içinde sitede görünür.";
const AD = { belgeler: ["Belge"], videolar: ["Video"], kitaplar: ["Kitap"] };
const canli = tur => icerik[tur] || [];
const taslak = tur => (icerik.taslaklar || {})[tur] || [];
const hepsi = tur => [...canli(tur), ...taslak(tur)];
const taslakMi = (tur, x) => !!x && taslak(tur).some(y => y.id === x.id);
function taslakListesi(i, tur) { i.taslaklar = i.taslaklar || {}; return i.taslaklar[tur] = i.taslaklar[tur] || []; }
const kapakYolu = x => x.kucuk || x.gorsel || x.afis || x.kapak;

function goster(...ic) { ekran.replaceChildren(...ic.flat(2).filter(Boolean)); scrollTo(0, 0); }
const SEKME = { slider: "daha", sayfa: "daha", yazilar: "daha", gecmis: "daha", ayarlar: "daha", toplu: "daha" };
const sekmeYak = e => document.querySelectorAll("#alt button").forEach(b => b.dataset.e === (SEKME[e] || e) ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
function ac(e) {
  gorunum = e; formda = false; degisti = false; $("#alt").hidden = false;
  sekmeYak(e);
  ({ ozet, belgeler: () => liste("belgeler"), videolar: () => liste("videolar"), kitaplar: () => liste("kitaplar"), daha, slider: sliderEkrani, sayfa: sayfaEkrani, yazilar: yaziEkrani, gecmis, toplu, ayarlar })[e]();
}
const birakilsinMi = async () => !degisti || await sor("Kaydetmediğin değişiklikler silinecek.", "Çık");
async function cik() { if (!await birakilsinMi()) return false; ac(gorunum); return true; }
document.querySelectorAll("#alt button").forEach(b => b.onclick = async () => { if (await birakilsinMi()) ac(b.dataset.e); });
const geriDugmesi = (ad, git) => el("button", { className: "geri", onclick: async () => { if (await birakilsinMi()) git(); } }, "‹ " + ad);
const dugme = (ad, tikla, sinif = "genis") => el("button", { className: sinif, onclick: tikla }, ad);
const secim = (degerler, simdi, degis) => el("select", { onchange: e => { degisti = true; degis && degis(e.target.value); } }, degerler.map(([d, a]) => el("option", { value: d, selected: d === simdi }, a)));
const isaret = (ad, acik, degis) => { const g = el("input", { type: "checkbox", checked: !!acik, onchange: () => { degisti = true; degis && degis(g.checked); } }); return { g, k: el("label", { className: "isaret" }, g, ad), get v() { return g.checked; } }; };

function giris(on = {}) {
  $("#alt").hidden = true; formda = false;
  const s = alan("GitHub kullanıcı adı", { value: on.sahip || "perdearsivi", autocomplete: "username", autocapitalize: "none", spellcheck: false });
  const d = alan("Depo adı", { value: on.depo || "perdearsivi.github.io", autocapitalize: "none", spellcheck: false });
  const a = alan("GitHub anahtarı", { type: "password", autocomplete: "current-password", placeholder: "github_pat_…" }, WEB ? "Yalnızca GitHub'a gönderilir. Başkasının cihazında girme." : "Bu telefonda şifreli saklanır, GitHub'dan başka yere gitmez.");
  const kal = el("input", { type: "checkbox" });
  goster(el("h1", {}, "Bağlan"),
    el("form", { onsubmit: e => { e.preventDefault(); calis("Bağlanıyor…", async () => {
      const y = { sahip: s.v, depo: d.v, anahtar: a.v };
      if (!y.sahip || !y.depo || !y.anahtar) throw new Error("Üç kutuyu da doldur.");
      const bilgi = await yukle(y);
      ayar = y; icerik = bilgi; if (WEB) kasa.yaz(JSON.stringify(y), kal.checked); else kasa.yaz(JSON.stringify(y)); ac("ozet");
    }); } },
      s.k, d.k, a.k, WEB && el("label", { className: "isaret" }, kal, "Bu cihazda açık kalayım"),
      el("button", { className: "ana genis" }, "Bağlan")),
    el("h2", {}, "Anahtarı nereden alacağım?"),
    el("ol", {},
      el("li", {}, el("a", { href: "https://github.com/settings/personal-access-tokens/new?name=perde-panel&target_name=perdearsivi&expires_in=365&contents=write" }, "Yeni anahtar sayfasını aç"), ". Ad, süre ve izin dolu gelir."),
      el("li", {}, "Repository access: ", el("b", {}, "Only select repositories"), " de ve sadece bu siteyi seç."),
      el("li", {}, "En alttaki ", el("b", {}, "Generate token"), " düğmesine bas."),
      el("li", {}, "Oluşan anahtarı kopyalayıp yukarıya yapıştır. Kimseye gönderme.")));
}


/* ---------- Özet ---------- */
function eksikler() {
  const r = [], ekle = (tur, x, ne) => ne.length && r.push({ tur, x, ne: ne.join(", ") });
  canli("belgeler").forEach(b => ekle("belgeler", b, [!b.kod && "arşiv kodu", !b.tarih && "tarih"].filter(Boolean)));
  canli("videolar").forEach(v => ekle("videolar", v, [!v.afis && "kapak", !v.sure && "süre"].filter(Boolean)));
  canli("kitaplar").forEach(k => ekle("kitaplar", k, [!k.isbn && "ISBN", !k.yil && "yıl", !k.satis && "satış linki"].filter(Boolean)));
  return r;
}
function ozet() {
  const e = eksikler(), t = ["belgeler", "videolar", "kitaplar"].flatMap(tur => taslak(tur).map(x => ({ tur, x })));
  const sayi = (tur, ad) => el("button", { className: "sayi", onclick: () => ac(tur) }, el("b", {}, String(canli(tur).length)), ad);
  goster(el("h1", {}, "Özet"), el("p", { id: "durum", className: "durum", role: "status", hidden: !yayinDurumu }, yayinDurumu),
    el("div", { className: "sayilar" }, sayi("belgeler", "belge"), sayi("videolar", "video"), sayi("kitaplar", "kitap")),
    el("h2", {}, "Hızlı ekle"),
    el("div", { className: "ikili" }, dugme("Belge ekle", () => formAc("belgeler"), "ana"), dugme("Video ekle", () => formAc("videolar"), ""), dugme("Kitap ekle", () => formAc("kitaplar"), ""), dugme("Toplu belge yükle", () => ac("toplu"), "")),
    t.length && [el("h2", {}, `Taslaklar (${t.length})`), t.slice(0, 5).map(({ tur, x }) => satir(tur, x))],
    e.length && [el("h2", {}, "Eksik bilgiler"), e.slice(0, 6).map(({ tur, x, ne }) => satir(tur, x, "Eksik: " + ne)), e.length > 6 && el("p", { className: "not" }, `Ve ${e.length - 6} kayıtta daha eksik var.`)]);
}

/* ---------- Listeler ---------- */
const satir = (tur, x, alt) => el("button", { className: "kart", onclick: () => formAc(tur, x) },
  kapakYolu(x) && el("img", { src: gorselAdresi(kapakYolu(x)), alt: "", loading: "lazy" }),
  el("span", {}, x.baslik, el("small", {}, alt || altYazi(tur, x))), taslakMi(tur, x) && el("em", {}, "Taslak"));
const altYazi = (tur, x) => (tur === "belgeler" ? [x.tarih, (x.kaynak || "").split(",").pop().trim()] : tur === "videolar" ? [x.tur === "film" ? "Belgesel ya da film" : "Arşiv videosu", x.sure] : [x.tur, x.yayinevi, x.yil]).filter(Boolean).join(", ");
const formAc = (tur, x) => (gorunum = tur, sekmeYak(tur), { belgeler: belgeFormu, videolar: videoFormu, kitaplar: kitapFormu }[tur](x));
const duz = s => String(s || "").toLocaleLowerCase("tr");
const suzgec = { belgeler: {}, videolar: {}, kitaplar: {} };
function liste(tur) {
  const s = suzgec[tur], kutu = el("div", {}), say = el("p", { className: "not", role: "status" });
  const arsivler = [...new Set(hepsi("belgeler").map(b => (b.kaynak || "").split(",").pop().trim()).filter(Boolean))];
  const doldur = () => {
    const k = duz(s.ara), l = (s.durum === "taslak" ? taslak(tur) : s.durum === "yayin" ? canli(tur) : [...taslak(tur), ...canli(tur)])
      .filter(x => (!k || duz([x.baslik, x.aciklama, x.kod, x.tarih, x.kaynak, x.metin].join(" ")).includes(k)) && (!s.arsiv || (x.kaynak || "").endsWith(s.arsiv)));
    say.textContent = l.length ? `${l.length} kayıt` : "Kayıt yok."; kutu.replaceChildren(...l.map(x => satir(tur, x)));
  };
  const ara = el("input", { type: "search", value: s.ara || "", placeholder: "Listede ara", "aria-label": "Listede ara", oninput: () => { s.ara = ara.value; doldur(); } });
  const suz = (ad, d, al) => { const g = el("select", { "aria-label": ad, onchange: () => { s[al] = g.value; doldur(); } }, d.map(([v, a]) => el("option", { value: v, selected: v === (s[al] || "") }, a))); return g; };
  goster(el("h1", {}, tur === "belgeler" ? "Belgeler" : tur === "videolar" ? "Videolar" : "Kitaplar"),
    el("div", { className: "ikili" }, dugme(AD[tur][0] + " ekle", () => formAc(tur), "ana"), canli(tur).length > 1 && dugme("Sırala", () => sirala(tur), "")),
    el("div", { className: "suz" }, ara, suz("Durum", [["", "Hepsi"], ["yayin", "Yayında"], ["taslak", "Taslak"]], "durum"), tur === "belgeler" && suz("Arşiv", [["", "Bütün arşivler"], ...arsivler.map(a => [a, a])], "arsiv")),
    say, kutu);
  doldur();
}
function sirala(tur) {
  formda = true; let l = [...canli(tur)]; const kutu = el("ol", { className: "sira" });
  const tasi = (n, m) => { if (m < 0 || m >= l.length) return; const [x] = l.splice(n, 1); l.splice(m, 0, x); degisti = true; ciz(); kutu.children[m].querySelector("button:not([disabled])").focus({ preventScroll: true }); };
  const ciz = () => kutu.replaceChildren(...l.map((x, n) => el("li", {}, el("span", {}, x.baslik), el("div", {},
    el("button", { "aria-label": x.baslik + " en üste", disabled: !n, onclick: () => tasi(n, 0) }, "En üst"), el("button", { "aria-label": x.baslik + " yukarı", disabled: !n, onclick: () => tasi(n, n - 1) }, "↑"), el("button", { "aria-label": x.baslik + " aşağı", disabled: n === l.length - 1, onclick: () => tasi(n, n + 1) }, "↓")))));
  ciz();
  goster(geriDugmesi("Listeye dön", () => ac(tur)), el("h1", {}, "Sırala"), el("p", { className: "not" }, tur === "belgeler" ? "En üstteki belge slider'da \"son eklenen\" olarak çıkar." : tur === "videolar" ? "En üstteki video slider'da çıkar." : "Kitaplar sitede bu sırayla görünür."), kutu,
    dugme("Sırayı kaydet", () => calis("Kaydediliyor…", async () => {
      const s = l.map(x => x.id);
      await yayinla(AD[tur][0] + " sırası değişti", i => i[tur].sort((x, y) => (s.indexOf(x.id) + 1 || 1e4) - (s.indexOf(y.id) + 1 || 1e4)));
      ac(tur); bildir(YAYIN);
    }), "ana genis"));
}

/* ---------- Kaydetme (üç tür için ortak) ---------- */
async function kaydet(tur, k, eski, taslakOlsun, sec) {
  const ad = AD[tur][0];
  await yayinla(`${taslakOlsun ? ad + " taslağı kaydedildi" : eski ? ad + " güncellendi" : ad + " eklendi"}: ${k.baslik}`, i => {
    const c = i[tur] = i[tur] || [], t = taslakListesi(i, tur), cn = c.findIndex(x => x.id === k.id), tn = t.findIndex(x => x.id === k.id);
    if (!eski && (cn >= 0 || tn >= 0)) throw new Error("Bu kayıt zaten eklenmiş. Listeyi yenileyip bak.");
    if (eski && cn < 0 && tn < 0) throw new Error("Bu kayıt başka yerden silinmiş. Listeyi yenileyip bak.");
    if (taslakOlsun) { if (cn >= 0) c.splice(cn, 1); tn >= 0 ? t[tn] = k : t.unshift(k); }
    else { if (tn >= 0) t.splice(tn, 1); cn >= 0 ? c[cn] = k : c.unshift(k); }
  }, sec);
  suzgec[tur] = {}; ac(tur); bildir(taslakOlsun ? "Taslak kaydedildi. Sitede görünmez." : YAYIN);
}
function altDugmeler(tur, x, topla) {
  const t = taslakMi(tur, x);
  const yap = (metin, taslakOlsun) => calis(metin, async () => { const { k, sec } = await topla(taslakOlsun); await kaydet(tur, k, x, taslakOlsun, sec); });
  return [dugme(x && !t ? "Değişikliği yayınla" : "Yayınla", () => yap("Yayınlanıyor…", false), "ana genis"),
    dugme(x && !t ? "Yayından kaldır, taslağa al" : "Taslak olarak kaydet", async () => { if (x && !t && !await sor(`"${x.baslik}" siteden kalksın mı? Taslaklarda durur, sonra yeniden yayınlayabilirsin.`, "Yayından kaldır")) return; yap("Kaydediliyor…", true); }),
    x && dugme({ belgeler: "Belgeyi sil", videolar: "Videoyu sil", kitaplar: "Kitabı sil" }[tur], async () => {
      if (!await sor(`"${x.baslik}" silinsin mi? Yanlışlıkla silersen Geçmiş'ten geri alabilirsin.`, "Sil")) return;
      calis("Siliniyor…", async () => {
        await yayinla(AD[tur][0] + " silindi: " + x.baslik, i => {
          i[tur] = (i[tur] || []).filter(y => y.id !== x.id); i.taslaklar = i.taslaklar || {}; i.taslaklar[tur] = (i.taslaklar[tur] || []).filter(y => y.id !== x.id);
          if (tur === "belgeler") [...i.videolar, ...taslakListesi(i, "videolar")].forEach(v => v.belgeler = (v.belgeler || []).filter(y => y !== x.id));
          if (tur === "videolar" && i.oneCikan.video === x.id) i.oneCikan.video = "";
          if (i.slider) i.slider.sabit = (i.slider.sabit || []).filter(y => y !== x.id);
        }, { sil: [x.gorsel, x.kucuk, x.afis, x.kare, x.kapak].filter(y => y && !/^https?:/.test(y)) });
        ac(tur); bildir("Silindi.");
      });
    }, "sil genis")];
}
const yeniKimlik = (tur, baslik) => bosId(hepsi(tur), baslik);
/* Tek görsel seçici: kapak, afiş gibi alanlar için. */
function resimAlani(ad, simdiki, not, oran) {
  let yeni = null, kalkti = false;
  const img = el("img", { className: "onizle", alt: ad + " önizlemesi", hidden: !simdiki, src: simdiki ? gorselAdresi(simdiki) : undefined });
  const sec = el("input", { type: "file", accept: "image/*", hidden: true, "aria-label": ad, onchange: () => sec.files.length && calis("Görsel hazırlanıyor…", async () => {
    const r = await resimAc(sec.files[0]); sec.value = ""; yeni = oran ? sigdir(r, oran) : kucult(cizdir(r), 1600); kalkti = false; img.src = kucult(yeni, 900).toDataURL("image/jpeg", .8); img.hidden = false; kaldir.hidden = false; degisti = true;
  }) });
  const kaldir = el("button", { className: "duz", hidden: !simdiki, onclick: () => { yeni = null; kalkti = true; img.hidden = kaldir.hidden = true; degisti = true; } }, "Kaldır");
  return { k: el("div", { className: "resimAlani" }, el("h2", {}, ad), not && el("p", { className: "not" }, not), img, el("div", { className: "ikili" }, el("button", { onclick: () => sec.click() }, simdiki ? "Değiştir" : "Görsel seç"), kaldir), sec), get yeni() { return yeni; }, get kalkti() { return kalkti; } };
}
const cizdir = r => { const c = document.createElement("canvas"); c.width = r.naturalWidth; c.height = r.naturalHeight; c.getContext("2d").drawImage(r, 0, 0); return c; };
/* Dikey afişi kesmeden yatay kapağa yerleştirir; kenarlar afişin bulanık haliyle dolar. */
function sigdir(r, oran) {
  const W = 1600, H = Math.round(W / oran), c = document.createElement("canvas"), x = c.getContext("2d"), w = r.naturalWidth, h = r.naturalHeight; c.width = W; c.height = H; x.imageSmoothingQuality = "high";
  const yaz = (o) => x.drawImage(r, (W - w * o) / 2, (H - h * o) / 2, w * o, h * o);
  if (Math.abs(w / h / oran - 1) > .12) { const k = document.createElement("canvas"); k.width = 32; k.height = Math.round(32 / oran); const o = Math.max(32 / w, k.height / h); k.getContext("2d").drawImage(r, (32 - w * o) / 2, (k.height - h * o) / 2, w * o, h * o); x.drawImage(k, 0, 0, W, H); x.fillStyle = "#0009"; x.fillRect(0, 0, W, H); yaz(Math.min(W / w, H / h)); }
  else yaz(Math.max(W / w, H / h));
  return c;
}
function resimIsle(alanlar, k, eski, resimler, sil) {
  for (const [a, r, son] of alanlar) {
    if (!r.yeni && !r.kalkti) continue;
    if (eski && eski[a] && !/^https?:/.test(eski[a])) sil.push(eski[a]);
    if (r.yeni) { k[a] = `gorseller/${k.id}-${son}-${Date.now().toString(36)}.jpg`; resimler[k[a]] = b64(r.yeni, .85); } else delete k[a];
  }
}

/* ---------- Belge ---------- */
function belgeFormu(b) {
  formda = true; degisti = false;
  let sayfalar = [], degisenGorsel = false;
  const baslik = alan("Başlık", { value: b?.baslik });
  const donemler = [...new Set(["Osmanlı", "Cumhuriyet", "Kore Savaşı", ...hepsi("belgeler").map(x => x.donem).filter(Boolean)])];
  const donem = secim(donemler.map(d => [d, d]), b?.donem || "Cumhuriyet");
  const tarih = alan("Tarih", { value: b?.tarih, placeholder: "10 Şubat 1937" });
  const hazir = ["Devlet Arşivleri, Cumhuriyet Arşivi", "Devlet Arşivleri, Osmanlı Arşivi", "Dışişleri Bakanlığı, Türk Diplomatik Arşivi", "Millî Savunma Bakanlığı, Askerî Tarih Arşivi"];
  const kaynaklar = [...new Set([...hazir, ...hepsi("belgeler").map(x => x.kaynak).filter(Boolean)])];
  const baska = alan("Arşivin adı", { placeholder: "Kurum, arşiv adı" }); baska.k.hidden = true;
  const kaynak = secim([...kaynaklar.map(x => [x, x]), ["", "Başka bir arşiv…"]], b?.kaynak || hazir[0], v => baska.k.hidden = !!v);
  const kod = alan("Arşiv kodu", { value: b?.kod, placeholder: "Fon, kutu, dosya numarası" });
  const aciklama = alan("Açıklama", { value: b?.aciklama, satir: true, placeholder: "Belgeyi bir iki cümleyle anlat" });
  const metin = alan("Günümüz Türkçesi (isteğe bağlı)", { value: b?.metin, satir: true });
  const sb = alan("Slider başlığı (isteğe bağlı)", { value: b?.slaytBaslik, placeholder: "Boşsa belgenin başlığı çıkar" }), sm = alan("Slider yazısı (isteğe bağlı)", { value: b?.slaytMetin, satir: true, placeholder: "Boşsa açıklama çıkar" });
  const onizle = el("img", { className: "onizle", alt: "Belge önizlemesi", hidden: !b, src: b ? gorselAdresi(b.kucuk || b.gorsel) : undefined }), serit = el("div", { className: "sayfalar" });
  const don = c => { const k = document.createElement("canvas"); k.width = c.height; k.height = c.width; const x = k.getContext("2d"); x.translate(k.width, 0); x.rotate(Math.PI / 2); x.drawImage(c, 0, 0); return k; };
  const ciz = () => {
    degisenGorsel = true; degisti = true;
    serit.replaceChildren(...sayfalar.map((c, n) => el("figure", {}, el("img", { src: kucult(c, 260).toDataURL("image/jpeg", .7), alt: `${n + 1}. sayfa` }), el("div", {},
      el("button", { "aria-label": `${n + 1}. sayfayı öne al`, disabled: !n, onclick: () => { sayfalar.splice(n - 1, 0, sayfalar.splice(n, 1)[0]); ciz(); } }, "‹"),
      el("button", { "aria-label": `${n + 1}. sayfayı döndür`, onclick: () => { sayfalar[n] = don(c); ciz(); } }, "↻"),
      el("button", { "aria-label": `${n + 1}. sayfayı çıkar`, onclick: () => { sayfalar.splice(n, 1); ciz(); } }, "✕"),
      el("button", { "aria-label": `${n + 1}. sayfayı arkaya al`, disabled: n === sayfalar.length - 1, onclick: () => { sayfalar.splice(n + 1, 0, sayfalar.splice(n, 1)[0]); ciz(); } }, "›")))));
    if (sayfalar.length) { onizle.src = kucult(birlestir(sayfalar), 900).toDataURL("image/jpeg", .8); onizle.hidden = false; } else { onizle.hidden = !b; if (b) onizle.src = gorselAdresi(b.kucuk || b.gorsel); degisenGorsel = false; }
  };
  const sec = el("input", { type: "file", accept: "image/*", multiple: true, hidden: true, "aria-label": "Belge görselleri", onchange: () => sec.files.length && calis("Görsel hazırlanıyor…", async () => {
    const d = [...sec.files].sort((x, y) => x.name.localeCompare(y.name, "tr", { numeric: true })); sec.value = "";
    for (const f of d) sayfalar.push(kucultBoy(cizdir(await resimAc(f)), 2400)); ciz();
  }) });
  goster(geriDugmesi("Belgeler", () => ac("belgeler")), el("h1", {}, b ? "Belgeyi düzenle" : "Belge ekle"), taslakMi("belgeler", b) && el("p", { className: "durum" }, "Bu bir taslak, sitede görünmüyor."),
    dugme(b ? "Görseli değiştir" : "Görsel seç", () => sec.click(), ""), sec,
    el("p", { className: "not" }, "Birden çok sayfa seçebilirsin. Sayfalar yan yana tek görsel olur, aşağıda sıralayıp döndürebilirsin."), serit, onizle,
    baslik.k, el("label", {}, "Dönem", donem), tarih.k, el("label", {}, "Arşiv", kaynak), baska.k, kod.k, aciklama.k, metin.k, sb.k, sm.k,
    el("p", { className: "not" }, "Yayınladığın belgeyi herkes görür. Yayımlama iznin olduğundan emin ol."),
    altDugmeler("belgeler", b, async taslakOlsun => {
      if (!b && !sayfalar.length) throw new Error("Önce belgenin görselini seç.");
      if (!baslik.v) throw new Error("Başlık yaz.");
      if (!taslakOlsun && !aciklama.v) throw new Error("Kısa bir açıklama yaz.");
      const id = b ? b.id : yeniKimlik("belgeler", baslik.v), resimler = {}, sil = [];
      const k = { ...(b || {}), id, baslik: baslik.v, donem: donem.value, tarih: tarih.v, kaynak: kaynak.value || baska.v, kod: kod.v, metin: metin.v, aciklama: aciklama.v };
      if (!k.kaynak) throw new Error("Arşivin adını yaz.");
      for (const [a, d] of [["slaytBaslik", sb.v], ["slaytMetin", sm.v]]) if (d) k[a] = d; else delete k[a];
      if (degisenGorsel && sayfalar.length) belgeGorseli(k, birlestir(sayfalar), resimler, sil);
      return { k, sec: { resimler, sil } };
    }));
}
function belgeGorseli(k, tuval, resimler, sil) {
  const ek = Date.now().toString(36);
  if (k.gorsel) sil.push(k.gorsel, k.kucuk);
  k.gorsel = `gorseller/${k.id}-${ek}.jpg`; k.kucuk = `gorseller/${k.id}-${ek}-kucuk.jpg`;
  resimler[k.gorsel] = b64(tuval, .82); resimler[k.kucuk] = b64(kucult(tuval, 900), .8);
}

/* ---------- Toplu belge ---------- */
function gruplar(dosyalar) {
  const g = new Map();
  for (const f of [...dosyalar].sort((x, y) => x.name.localeCompare(y.name, "tr", { numeric: true }))) {
    const ad = f.name.replace(/\.[^.]+$/, ""), m = ad.match(/^(.*?)[\s_-]*\(?(\d{1,2})\)?$/), kok = m && m[1] ? m[1] : ad;
    if (!g.has(kok)) g.set(kok, []); g.get(kok).push({ f, ad, no: m && m[1] ? +m[2] : 0 });
  }
  /* Yalnızca 1, 2, 3 diye giden dosyalar aynı belgenin sayfası sayılır. */
  const r = []; for (const [kok, l] of g) if (l.length > 1 && l.every((x, n) => x.no === n + 1)) r.push({ ad: kok, l: l.map(x => x.f) }); else l.forEach(x => r.push({ ad: x.ad, l: [x.f] }));
  return r;
}
function toplu() {
  formda = true; let g = []; const kutu = el("ul", { className: "sira" }), yukle_ = dugme("Taslak olarak yükle", basla_, "ana genis"); yukle_.hidden = true;
  const kaynak = secim(["Devlet Arşivleri, Cumhuriyet Arşivi", "Devlet Arşivleri, Osmanlı Arşivi", "Dışişleri Bakanlığı, Türk Diplomatik Arşivi", "Millî Savunma Bakanlığı, Askerî Tarih Arşivi"].map(x => [x, x])), donem = secim(["Cumhuriyet", "Osmanlı", "Kore Savaşı"].map(x => [x, x]));
  const ciz = () => { yukle_.hidden = !g.length; kutu.replaceChildren(...g.map((x, n) => el("li", {}, el("span", {}, x.ad, el("small", {}, `${x.l.length} sayfa`)), el("div", {}, el("button", { "aria-label": x.ad + " çıkar", onclick: () => { g.splice(n, 1); ciz(); } }, "✕"))))); };
  const sec = el("input", { type: "file", accept: "image/*", multiple: true, hidden: true, "aria-label": "Belge görselleri", onchange: () => { const h = gruplar(sec.files); g = h.slice(0, 20); sec.value = ""; degisti = true; ciz(); if (h.length > 20) bildir("Bir seferde en çok 20 belge yüklenir. İlk 20'si alındı.", true); } });
  async function basla_() {
    await calis("Görseller hazırlanıyor…", async () => {
      const resimler = {}, yeni = [];
      for (const x of g) {
        const s = []; for (const f of x.l) s.push(kucultBoy(cizdir(await resimAc(f)), 2400));
        const baslik = x.ad.replace(/[_]+/g, " ").trim(), k = { id: bosId([...hepsi("belgeler"), ...yeni], baslik), baslik, donem: donem.value, tarih: "", kaynak: kaynak.value, kod: "", metin: "", aciklama: "" };
        belgeGorseli(k, birlestir(s), resimler, []); yeni.push(k);
      }
      await yayinla(`Toplu yükleme: ${yeni.length} belge taslağı`, i => taslakListesi(i, "belgeler").unshift(...yeni.map(x => ({ ...x }))), { resimler });
      suzgec.belgeler = { durum: "taslak" }; ac("belgeler"); bildir(`${yeni.length} belge taslaklara eklendi. Bilgilerini doldurup tek tek yayınla.`);
    });
  }
  goster(geriDugmesi("Daha fazla", () => ac("daha")), el("h1", {}, "Toplu belge yükle"),
    el("p", {}, "Seçtiğin görseller taslak olarak eklenir, sitede görünmez. Sonra her birinin bilgisini doldurup yayınlarsın."),
    el("p", { className: "not" }, "Aynı belgenin sayfalarını \"kore-1\", \"kore-2\" gibi adlandırırsan tek belgede birleşir. Bir seferde en çok 20 belge."),
    el("label", {}, "Hepsinin arşivi", kaynak), el("label", {}, "Hepsinin dönemi", donem), dugme("Görselleri seç", () => sec.click()), sec, kutu, yukle_);
}

/* ---------- Video ---------- */
function videoFormu(v) {
  formda = true; degisti = false;
  const baslik = alan("Başlık", { value: v?.baslik });
  const link = alan("YouTube linki", { value: v?.youtube ? "https://youtu.be/" + v.youtube : "", type: "url", placeholder: "https://youtu.be/…" }, "Video YouTube'da \"Liste dışı\" ya da \"Herkese açık\" olmalı. \"Gizli\" olursa sitede kimse izleyemez.");
  const sure = alan("Süre", { value: v?.sure, placeholder: "2:40" }), aciklama = alan("Açıklama", { value: v?.aciklama, satir: true });
  const ekip = alan("Ekip (isteğe bağlı)", { value: v?.ekip, satir: true, placeholder: "Kamera, kurgu, oyuncular" }, "Video penceresinde açıklamanın altında çıkar.");
  const yz = isaret("Yapay zekâ kullanıldı", v?.yapayZeka);
  const tur = secim([["film", "Belgesel ya da film"], ["arsiv", "Arşiv videosu"]], v ? v.tur || "arsiv" : "arsiv", d => { if (!v) yz.g.checked = d === "arsiv"; }); if (!v) yz.g.checked = true;
  const afis = resimAlani("Kapak", v?.afis, "Dikey afiş de koyabilirsin, kesilmeden yerleşir. Boşsa sitenin ortak kapağı çıkar.", 16 / 9), kare = resimAlani("Slider görseli", v?.kare, "Ana sayfada bu video öne çıkınca görünen yatay fotoğraf. Boşsa kapak kullanılır.", 16 / 9);
  const kutular = canli("belgeler").map(b => ({ id: b.id, ...{ i: isaret(b.baslik, v?.belgeler?.includes(b.id)) } }));
  goster(geriDugmesi("Videolar", () => ac("videolar")), el("h1", {}, v ? "Videoyu düzenle" : "Video ekle"), taslakMi("videolar", v) && el("p", { className: "durum" }, "Bu bir taslak, sitede görünmüyor."),
    link.k, baslik.k, el("label", {}, "Tür", tur), yz.k, sure.k, aciklama.k, ekip.k, afis.k, kare.k,
    kutular.length && el("details", {}, el("summary", {}, "Bu videodaki belgeler"), kutular.map(x => x.i.k)),
    altDugmeler("videolar", v, async taslakOlsun => {
      const yt = ytId(link.v);
      if (!yt && !(taslakOlsun && !link.v)) throw new Error("YouTube linki doğru görünmüyor. Videonun Paylaş linkini yapıştır.");
      if (!baslik.v) throw new Error("Başlık yaz.");
      const id = v ? v.id : yeniKimlik("videolar", baslik.v), resimler = {}, sil = [];
      const k = { ...(v || {}), id, baslik: baslik.v, tur: tur.value, yapayZeka: yz.v, sure: sure.v, kapak: yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : "", youtube: yt, aciklama: aciklama.v, belgeler: kutular.filter(x => x.i.v).map(x => x.id) };
      if (ekip.v) k.ekip = ekip.v; else delete k.ekip;
      resimIsle([["afis", afis, "kapak"], ["kare", kare, "slider"]], k, v, resimler, sil);
      return { k, sec: { resimler, sil } };
    }));
}

/* ---------- Kitap ---------- */
function kitapFormu(b) {
  formda = true; degisti = false;
  const a = (ad, al, oz) => [al, alan(ad, { value: b?.[al] == null ? "" : String(b[al]), ...oz })];
  const kapak = resimAlani("Kapak", b?.kapak, "Kitabın ön kapağı, dikey.");
  const f = Object.fromEntries([a("Kitabın adı", "baslik"), a("Yazar", "yazar", b ? {} : { value: "Yalçın Şahin" }), a("Tür", "tur", { placeholder: "Roman, araştırma" }), a("Yayınevi", "yayinevi"), a("Yıl", "yil", { placeholder: "2026" }), a("Sayfa sayısı", "sayfa", { type: "number" }), a("ISBN", "isbn", { placeholder: "978…" }), a("Tanıtım yazısı", "aciklama", { satir: true }), a("Satış linki", "satis", { type: "url", placeholder: "https://…" })]);
  goster(geriDugmesi("Kitaplar", () => ac("kitaplar")), el("h1", {}, b ? "Kitabı düzenle" : "Kitap ekle"), taslakMi("kitaplar", b) && el("p", { className: "durum" }, "Bu bir taslak, sitede görünmüyor."), kapak.k, Object.values(f).map(x => x.k),
    altDugmeler("kitaplar", b, async taslakOlsun => {
      if (!f.baslik.v) throw new Error("Kitabın adını yaz.");
      if (!taslakOlsun && !(kapak.yeni || (b?.kapak && !kapak.kalkti))) throw new Error("Kitabın kapağını seç.");
      if (!taslakOlsun && !f.aciklama.v) throw new Error("Kısa bir tanıtım yazısı yaz.");
      if (f.satis.v && !/^https:\/\//.test(f.satis.v)) throw new Error("Satış linki https:// ile başlamalı.");
      const isbn = f.isbn.v.replace(/[\s-]/g, ""); if (isbn && !/^(\d{13}|\d{9}[\dXx])$/.test(isbn)) throw new Error("ISBN 13 haneli olmalı.");
      const id = b ? b.id : yeniKimlik("kitaplar", f.baslik.v), resimler = {}, sil = [], k = { ...(b || {}), id };
      for (const [al, x] of Object.entries(f)) k[al] = al === "sayfa" ? (x.v ? +x.v : "") : al === "isbn" ? isbn : x.v;
      resimIsle([["kapak", kapak, "kapak"]], k, b, resimler, sil); if (!k.kapak) k.kapak = "";
      return { k, sec: { resimler, sil } };
    }));
}

/* ---------- Daha fazla ---------- */
function daha() {
  const y = (ad, alt, git) => el("button", { className: "kart yazi", onclick: () => ac(git) }, el("span", {}, ad, el("small", {}, alt)));
  goster(el("h1", {}, "Daha fazla"),
    y("Ana sayfa slider'ı", "Hangi slaytlar çıksın, kaç saniyede dönsün", "slider"), y("Hakkımda yazısı", "Özgeçmiş metni", "sayfa"), y("Yazılarım", "Köşe ve yazı linkleri", "yazilar"),
    y("Toplu belge yükle", "Çok sayıda belgeyi taslak olarak ekle", "toplu"), y("Geçmiş ve geri al", "Yanlış bir değişikliği geri al", "gecmis"), y("Ayarlar", "Yedek, anahtar, çıkış", "ayarlar"));
}
function sliderEkrani() {
  formda = true; const a = { sure: 7, son: true, gun: true, video: true, sabit: [], ...(icerik.slider || {}) }; let sabit = [...a.sabit];
  const sure = secim([5, 7, 10, 15].map(x => [String(x), x + " saniye"]), String(a.sure)), son = isaret("Son eklenen belge", a.son), gun = isaret("Günün belgesi (her gün değişir)", a.gun), video = isaret("Son eklenen video", a.video);
  const kayit = id => [...canli("belgeler"), ...canli("videolar")].find(x => x.id === id), kutu = el("ol", { className: "sira" });
  const ekle = el("select", { "aria-label": "Sabit slayt ekle", onchange: () => { if (ekle.value) { sabit.push(ekle.value); degisti = true; ciz(); } } });
  const tasi = (n, m) => { const [x] = sabit.splice(n, 1); sabit.splice(m, 0, x); degisti = true; ciz(); };
  const ciz = () => { sabit = sabit.filter(kayit);
    kutu.replaceChildren(...sabit.map((id, n) => el("li", {}, el("span", {}, kayit(id).baslik), el("div", {}, el("button", { "aria-label": "Yukarı", disabled: !n, onclick: () => tasi(n, n - 1) }, "↑"), el("button", { "aria-label": "Aşağı", disabled: n === sabit.length - 1, onclick: () => tasi(n, n + 1) }, "↓"), el("button", { "aria-label": "Çıkar", onclick: () => { sabit.splice(n, 1); degisti = true; ciz(); } }, "✕")))));
    ekle.replaceChildren(el("option", { value: "" }, "Belge ya da video seç…"), ...[...canli("belgeler"), ...canli("videolar").filter(v => v.youtube)].filter(x => !sabit.includes(x.id)).map(x => el("option", { value: x.id }, x.baslik))); ekle.value = ""; };
  ciz();
  goster(geriDugmesi("Daha fazla", () => ac("daha")), el("h1", {}, "Ana sayfa slider'ı"), el("h2", {}, "Kendiliğinden seçilenler"), son.k, gun.k, video.k,
    el("h2", {}, "Senin seçtiklerin"), el("p", { className: "not" }, "Bunlar hep en başta çıkar."), kutu, ekle, el("label", {}, "Kaç saniyede dönsün", sure),
    dugme("Yayınla", () => calis("Yayınlanıyor…", async () => {
      if (!sabit.length && !son.v && !gun.v && !video.v) throw new Error("En az bir slayt açık kalsın.");
      await yayinla("Slider ayarları değişti", i => i.slider = { sure: +sure.value, son: son.v, gun: gun.v, video: video.v, sabit: [...sabit] }); ac("slider"); bildir(YAYIN);
    }), "ana genis"));
}
function sayfaEkrani() {
  formda = true;
  const h = alan("Hakkımda", { value: icerik.hakkimda.join("\n\n"), satir: true }, "Paragrafların arasında boş satır bırak."); h.g.style.minHeight = "420px";
  goster(geriDugmesi("Daha fazla", () => ac("daha")), el("h1", {}, "Hakkımda yazısı"), h.k, dugme("Yayınla", () => calis("Yayınlanıyor…", async () => {
    const p = h.v.split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
    if (!p.length) throw new Error("Hakkımda boş kalamaz.");
    await yayinla("Hakkımda güncellendi", i => i.hakkimda = p); ac("sayfa"); bildir(YAYIN);
  }), "ana genis"));
}
function yaziEkrani() {
  formda = true; let l = (icerik.yazilar || []).map(x => ({ ...x })); const kutu = el("div", {});
  const ciz = () => kutu.replaceChildren(...l.map((y, n) => {
    const a = (ad, al, oz) => { const x = alan(ad, { value: y[al], ...oz }); x.g.addEventListener("input", () => y[al] = x.v); return x.k; };
    return el("fieldset", {}, el("legend", {}, `${n + 1}. link`), a("Başlık", "baslik"), a("Alt yazı", "kaynak", { placeholder: "Gazetenin adı" }), a("Tarih (isteğe bağlı)", "tarih"), a("Link", "adres", { type: "url", placeholder: "https://…" }),
      el("div", { className: "ikili" }, n > 0 && el("button", { onclick: () => { l.splice(n - 1, 0, l.splice(n, 1)[0]); degisti = true; ciz(); } }, "Yukarı al"), el("button", { className: "sil", onclick: () => { l.splice(n, 1); degisti = true; ciz(); } }, "Kaldır")));
  }));
  ciz();
  goster(geriDugmesi("Daha fazla", () => ac("daha")), el("h1", {}, "Yazılarım"), kutu, dugme("Link ekle", () => { l.push({ baslik: "", kaynak: "", tarih: "", adres: "" }); degisti = true; ciz(); }),
    dugme("Yayınla", () => calis("Yayınlanıyor…", async () => {
      if (l.some(y => !y.baslik || !/^https?:\/\/\S+$/.test(y.adres))) throw new Error("Her linkin başlığı ve https:// ile başlayan adresi olmalı.");
      await yayinla("Yazılarım güncellendi", i => i.yazilar = l.map(x => ({ ...x }))); ac("yazilar"); bildir(YAYIN);
    }), "ana genis"));
}
function gecmis() {
  goster(geriDugmesi("Daha fazla", () => ac("daha")), el("h1", {}, "Geçmiş"));
  calis("Geçmiş yükleniyor…", async () => {
    const l = await gh(`/commits?sha=${DAL}&path=icerik.json&per_page=40`); if (gorunum !== "gecmis") return;
    const t = d => new Date(d).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    goster(geriDugmesi("Daha fazla", () => ac("daha")), el("h1", {}, "Geçmiş"), el("p", { className: "not" }, "Bir satırdaki \"Bu hâle dön\" düğmesi belge, video, kitap ve yazıları o andaki hâline getirir. Sitenin tasarımı değişmez."),
      el("ol", { className: "sira" }, l.map((c, n) => el("li", {}, el("span", {}, c.commit.message.split("\n")[0], el("small", {}, t(c.commit.committer.date))), el("div", {}, n ? el("button", { onclick: () => don(c, t(c.commit.committer.date)) }, "Bu hâle dön") : el("em", {}, "Şu anki"))))));
  });
  async function don(c, zaman) {
    if (!await sor(`İçerik ${zaman} anındaki hâline dönsün mü? Sonradan eklediklerin siteden kalkar, ama Geçmiş'te durur.`, "Geri dön")) return;
    calis("Geri alınıyor…", async () => {
      const eski = JSON.parse(await dosya("icerik.json", c.sha)), agac = (await gh(`/git/trees/${c.commit.tree.sha}?recursive=1`)).tree;
      await yayinla(`Geri alındı: ${zaman}`, i => { Object.keys(i).forEach(k => delete i[k]); Object.assign(i, JSON.parse(JSON.stringify(eski))); }, { eskiAgac: new Map(agac.map(x => [x.path, x.sha])) });
      ac("gecmis"); bildir("Geri alındı. " + YAYIN);
    });
  }
}
function ayarlar() {
  goster(geriDugmesi("Daha fazla", () => ac("daha")), el("h1", {}, "Ayarlar"), el("p", {}, `Bağlı depo: ${ayar.sahip}/${ayar.depo}`), el("p", {}, el("a", { href: icerik.adres, target: WEB ? "_blank" : undefined, rel: "noopener" }, "Siteyi aç")),
    dugme("Siteden yeniden yükle", () => calis("Yenileniyor…", async () => { icerik = await yukle(); bildir("Güncel hali yüklendi."); })),
    WEB && dugme("Yedek indir", () => { const u = URL.createObjectURL(new Blob([JSON.stringify(icerik, null, 2)], { type: "application/json" })), a = el("a", { href: u, download: `perde-arsivi-yedek-${new Date().toISOString().slice(0, 10)}.json` }); a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }),
    window.Uygulama && dugme("Simgeyi ana ekrana ekle", () => window.Uygulama.simgeEkle()),
    dugme("Anahtarı ya da depoyu değiştir", () => giris(ayar)),
    dugme("Çıkış yap", async () => { if (await sor("GitHub anahtarı bu cihazdan silinsin mi?", "Çıkış yap")) { kasa.sil(); ayar = icerik = null; giris(); } }, "sil genis"),
    el("p", { className: "not" }, "Taslaklar sitede görünmez, ama sitenin GitHub deposu herkese açık olduğu için arayan biri orada görebilir. Gizli kalması gereken belgeyi taslak olarak da yükleme."),
    el("p", { className: "not" }, (WEB ? "Cihazını" : "Telefonunu") + " kaybedersen anahtarı GitHub'da Settings > Developer settings > Personal access tokens kısmından iptal et."));
}

/* Android geri tuşu: işi burada hallettiysek 1 döner. */
function geri() {
  if (!$("#mesgul").hidden) return 1;
  if ($("#soru").open) { $("#soru").close("0"); return 1; }
  if (formda && !SEKME[gorunum]) { cik(); return 1; }
  if (ayar && $("#alt").hidden) { ac("ayarlar"); return 1; }
  if (ayar && icerik && gorunum !== "ozet") { (async () => { if (await birakilsinMi()) ac(SEKME[gorunum] || "ozet"); })(); return 1; }
  return 0;
}
function basla() {
  try { ayar = JSON.parse(kasa.oku() || "null"); } catch { ayar = null; }
  if (!ayar) return giris();
  calis("Site yükleniyor…", async () => { icerik = await yukle(); ac("ozet"); }).then(() => {
    if (!icerik) goster(el("h1", {}, "Site yüklenemedi"), el("button", { className: "ana genis", onclick: basla }, "Yeniden dene"), el("button", { className: "genis", onclick: () => giris(ayar) }, "Bağlantı bilgilerini değiştir"));
  });
}
if (WEB) {
  /* Tarayıcının geri tuşu formu kapatsın, sayfadan atmasın. */
  history.pushState(1, "");
  addEventListener("popstate", () => { if (geri()) history.pushState(1, ""); else history.back(); });
  addEventListener("beforeunload", e => { if (degisti) e.preventDefault(); });
}
if (window.top !== window.self) document.body.textContent = "Bu sayfa başka bir sitenin içinde açılamaz.";
else basla();
