"use strict";
const $ = s => document.querySelector(s), ekran = $("#ekran");
const API = "https://api.github.com", DAL = "main";
let ayar = null;          // {sahip, depo, anahtar}
let icerik = null, gorunum = "belgeler", formda = false, degisti = false;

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
async function yayinla(mesaj, degistir, { resimler = {}, sil = [] } = {}) {
  const bloblar = [];
  for (const [path, b64] of Object.entries(resimler))
    bloblar.push({ path, mode: "100644", type: "blob", sha: (await gh("/git/blobs", { method: "POST", govde: { content: b64, encoding: "base64" } })).sha });
  for (let deneme = 0; ; deneme++) {
    const ana = await bas(), agac = (await gh("/git/commits/" + ana)).tree.sha;
    const yeni = JSON.parse(await dosya("icerik.json", ana));
    degistir(yeni);
    const uretilen = uret(yeni);
    uretilen["icerik.json"] = JSON.stringify(yeni, null, 2) + "\n";
    const surum = Math.floor(Date.now() / 1000);
    uretilen["index.html"] = (await dosya("index.html", ana)).replace(/icerik\.js\?v=\d+/, "icerik.js?v=" + surum);
    let silinecek = [];
    if (sil.length) {
      const var_ = new Set((await gh(`/git/trees/${agac}?recursive=1`)).tree.map(x => x.path));
      silinecek = sil.filter(p => var_.has(p) && !(p in resimler) && !(p in uretilen)).map(path => ({ path, mode: "100644", type: "blob", sha: null }));
    }
    const tree = [...Object.entries(uretilen).map(([path, content]) => ({ path, mode: "100644", type: "blob", content })), ...bloblar, ...silinecek];
    const t = await gh("/git/trees", { method: "POST", govde: { base_tree: agac, tree } });
    const c = await gh("/git/commits", { method: "POST", govde: { message: mesaj, tree: t.sha, parents: [ana], author: { name: "Perde Arşivi", email: ayar.sahip + "@users.noreply.github.com" } } });
    try { await gh("/git/refs/heads/" + DAL, { method: "PATCH", govde: { sha: c.sha, force: false } }); }
    catch (e) { if ((e.kod === 422 || e.kod === 409) && deneme < 2) continue; throw e; }
    icerik = yeni; return;
  }
}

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
/* Birden çok sayfa seçilirse yan yana tek görsel olur. */
async function sayfalariBirlestir(dosyalar) {
  const r = []; for (const f of dosyalar) r.push(await resimAc(f));
  let H = Math.min(2400, Math.max(...r.map(i => i.naturalHeight)));
  const ara = r.length > 1 ? 16 : 0, en = r.reduce((t, i) => t + i.naturalWidth / i.naturalHeight, 0), bosluk = ara * (r.length - 1);
  H = Math.floor(Math.min(H, (4000 - bosluk) / en));
  const c = document.createElement("canvas"); c.height = H; c.width = Math.round(en * H) + bosluk;
  const x = c.getContext("2d"); x.fillStyle = "#787878"; x.fillRect(0, 0, c.width, H); x.imageSmoothingQuality = "high";
  let sol = 0; for (const i of r) { const w = Math.round(i.naturalWidth * H / i.naturalHeight); x.drawImage(i, sol, 0, w, H); sol += w + ara; }
  return c;
}
const kucult = (c, en) => { if (c.width <= en) return c; const k = document.createElement("canvas"); k.width = en; k.height = Math.round(c.height * en / c.width); const x = k.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, k.width, k.height); return k; };
const b64 = (c, q) => c.toDataURL("image/jpeg", q).split(",")[1];

function alan(ad, oz = {}, not) {
  const g = el(oz.satir ? "textarea" : "input", { type: oz.satir ? undefined : oz.type || "text", value: oz.value || "", placeholder: oz.placeholder || "", autocomplete: oz.autocomplete || "off", autocapitalize: oz.autocapitalize, spellcheck: oz.spellcheck, oninput: () => degisti = true });
  return { g, k: el("label", {}, ad, g, not && el("p", { className: "not" }, not)), get v() { return g.value.trim(); } };
}

/* ---------- Ekranlar ---------- */
function goster(...ic) { ekran.replaceChildren(...ic.flat().filter(Boolean)); scrollTo(0, 0); }
function ac(e) {
  gorunum = e; formda = false; degisti = false; $("#alt").hidden = false;
  document.querySelectorAll("#alt button").forEach(b => b.dataset.e === e ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  ({ belgeler, videolar, sayfa: sayfaEkrani, ayarlar })[e]();
}
async function cik() { if (degisti && !await sor("Kaydetmediğin değişiklikler silinecek.", "Çık")) return false; ac(gorunum); return true; }
document.querySelectorAll("#alt button").forEach(b => b.onclick = async () => { if (formda && degisti && !await sor("Kaydetmediğin değişiklikler silinecek.", "Çık")) return; ac(b.dataset.e); });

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
      ayar = y; icerik = bilgi; if (WEB) kasa.yaz(JSON.stringify(y), kal.checked); else kasa.yaz(JSON.stringify(y)); ac("belgeler");
    }); } },
      s.k, d.k, a.k, WEB && el("label", { className: "isaret" }, kal, "Bu cihazda açık kalayım"),
      el("button", { className: "ana genis" }, "Bağlan")),
    el("h2", {}, "Anahtarı nereden alacağım?"),
    el("ol", {},
      el("li", {}, el("a", { href: "https://github.com/settings/personal-access-tokens/new" }, "GitHub'da yeni anahtar sayfasını aç"), "."),
      el("li", {}, "Bir ad yaz, süre olarak en fazla 1 yıl seç."),
      el("li", {}, "Repository access: ", el("b", {}, "Only select repositories"), " de ve sadece bu siteyi seç."),
      el("li", {}, "Permissions kısmında ", el("b", {}, "Contents"), " iznini ekle, ", el("b", {}, "Read and write"), " yap."),
      el("li", {}, "Oluşan anahtarı kopyalayıp yukarıya yapıştır. Kimseye gönderme.")));
}

const satir = (resim, baslik, alt, tikla) => el("button", { className: "kart", onclick: tikla }, resim && el("img", { src: gorselAdresi(resim), alt: "", loading: "lazy" }), el("span", {}, baslik, el("small", {}, alt)));
function belgeler() {
  goster(el("h1", {}, "Belgeler"), el("button", { className: "ana genis", onclick: () => belgeFormu() }, "Belge ekle"),
    icerik.belgeler.map(b => satir(b.kucuk || b.gorsel, b.baslik, [b.donem, b.tarih].filter(Boolean).join(", "), () => belgeFormu(b))),
    !icerik.belgeler.length && el("p", { className: "not" }, "Henüz belge yok."));
}
function videolar() {
  goster(el("h1", {}, "Videolar"), el("button", { className: "ana genis", onclick: () => videoFormu() }, "Video ekle"),
    icerik.videolar.map(v => satir(v.kapak, v.baslik, [v.tur === "film" ? "Belgesel ya da film" : "Arşiv videosu", v.sure].filter(Boolean).join(", "), () => videoFormu(v))),
    !icerik.videolar.length && el("p", { className: "not" }, "Henüz video yok. Videoyu YouTube'a \"Liste dışı\" yükle, linkini burada ekle."));
}
const YAYIN = "Yayınlandı. Sitede birkaç dakika içinde görünür.";

function belgeFormu(b) {
  formda = true; degisti = false;
  let tuval = null;
  const baslik = alan("Başlık", { value: b?.baslik });
  const donemler = [...new Set(["Osmanlı", "Cumhuriyet", "Kore Savaşı", ...icerik.belgeler.map(x => x.donem)])];
  const donem = el("select", { onchange: () => degisti = true }, donemler.map(d => el("option", { value: d, selected: d === (b?.donem || "Cumhuriyet") }, d)));
  const tarih = alan("Tarih", { value: b?.tarih, placeholder: "10 Şubat 1937" });
  const kaynak = alan("Kaynak", { value: b ? b.kaynak : "Devlet Arşivleri, Cumhuriyet Arşivi" });
  const kod = alan("Arşiv kodu", { value: b?.kod, placeholder: "Fon, kutu, dosya numarası" });
  const aciklama = alan("Açıklama", { value: b?.aciklama, satir: true, placeholder: "Belgeyi bir cümleyle anlat" });
  const metin = alan("Günümüz Türkçesi (isteğe bağlı)", { value: b?.metin, satir: true });
  const onizle = el("img", { className: "onizle", alt: "Belge önizlemesi", hidden: !b, src: b ? gorselAdresi(b.kucuk || b.gorsel) : undefined });
  const sec = el("input", { type: "file", accept: "image/*", multiple: true, hidden: true, onchange: () => sec.files.length && calis("Görsel hazırlanıyor…", async () => {
    const d = [...sec.files].sort((x, y) => x.name.localeCompare(y.name, "tr", { numeric: true })); sec.value = "";
    tuval = await sayfalariBirlestir(d); onizle.src = kucult(tuval, 900).toDataURL("image/jpeg", .8); onizle.hidden = false; degisti = true;
  }) });
  goster(el("h1", {}, b ? "Belgeyi düzenle" : "Belge ekle"),
    el("button", { onclick: () => sec.click() }, b ? "Görseli değiştir" : "Görsel seç"), sec,
    el("p", { className: "not" }, "Birden çok sayfa seçersen dosya adına göre sıralanır, yan yana tek görsel olur."), onizle,
    baslik.k, el("label", {}, "Dönem", donem), tarih.k, kaynak.k, kod.k, aciklama.k, metin.k,
    el("p", { className: "not" }, "Yayınladığın belgeyi herkes görür. Yayımlama iznin olduğundan emin ol."),
    el("button", { className: "ana genis", onclick: () => calis("Yayınlanıyor…", async () => {
      if (!b && !tuval) throw new Error("Önce belgenin görselini seç.");
      if (!baslik.v) throw new Error("Başlık yaz.");
      if (!aciklama.v) throw new Error("Kısa bir açıklama yaz.");
      const id = b ? b.id : bosId(icerik.belgeler, baslik.v), resimler = {};
      const k = { ...(b || {}), id, baslik: baslik.v, donem: donem.value, tarih: tarih.v, kaynak: kaynak.v, kod: kod.v, metin: metin.v, aciklama: aciklama.v };
      const sil = [];
      if (tuval) {
        const ek = Date.now().toString(36);
        if (b) sil.push(b.gorsel, b.kucuk);
        k.gorsel = `gorseller/${id}-${ek}.jpg`; k.kucuk = `gorseller/${id}-${ek}-kucuk.jpg`;
        resimler[k.gorsel] = b64(tuval, .82); resimler[k.kucuk] = b64(kucult(tuval, 900), .8);
      }
      await yayinla((b ? "Belge güncellendi: " : "Belge eklendi: ") + k.baslik, i => {
        const n = i.belgeler.findIndex(x => x.id === id);
        if (n >= 0 && !b) throw new Error("Bu belge zaten eklenmiş. Listeyi yenileyip bak.");
        n >= 0 ? i.belgeler[n] = k : i.belgeler.unshift(k);
      }, { resimler, sil: sil.filter(Boolean) });
      ac("belgeler"); bildir(YAYIN);
    }) }, "Yayınla"),
    b && el("button", { className: "sil genis", onclick: async () => {
      if (!await sor(`"${b.baslik}" siteden silinsin mi? Eski hali GitHub geçmişinde kalır.`, "Sil")) return;
      calis("Siliniyor…", async () => {
        await yayinla("Belge silindi: " + b.baslik, i => {
          i.belgeler = i.belgeler.filter(x => x.id !== b.id);
          i.videolar.forEach(v => v.belgeler = (v.belgeler || []).filter(x => x !== b.id));
        }, { sil: [b.gorsel, b.kucuk, `belge/${b.id}/index.html`].filter(Boolean) });
        ac("belgeler"); bildir("Belge silindi.");
      });
    } }, "Belgeyi sil"));
}

function videoFormu(v) {
  formda = true; degisti = false;
  const baslik = alan("Başlık", { value: v?.baslik });
  const link = alan("YouTube linki", { value: v?.youtube ? "https://youtu.be/" + v.youtube : "", type: "url", placeholder: "https://youtu.be/…" }, "Video YouTube'da \"Liste dışı\" ya da \"Herkese açık\" olmalı. \"Gizli\" olursa sitede kimse izleyemez.");
  const sure = alan("Süre", { value: v?.sure, placeholder: "2:40" });
  const aciklama = alan("Açıklama", { value: v?.aciklama, satir: true });
  const one = el("input", { type: "checkbox", checked: v ? icerik.oneCikan.video === v.id : !icerik.oneCikan.video, onchange: () => degisti = true });
  const tur = el("select", { onchange: () => { degisti = true; yz.checked = tur.value === "arsiv"; } }, [["film", "Belgesel ya da film"], ["arsiv", "Arşiv videosu"]].map(([d, a]) => el("option", { value: d, selected: d === (v ? v.tur || "arsiv" : "film") }, a)));
  const yz = el("input", { type: "checkbox", checked: !!v?.yapayZeka, onchange: () => degisti = true });
  const kutular = icerik.belgeler.map(b => ({ id: b.id, k: el("input", { type: "checkbox", checked: !!v?.belgeler?.includes(b.id), onchange: () => degisti = true }), ad: b.baslik }));
  goster(el("h1", {}, v ? "Videoyu düzenle" : "Video ekle"), link.k, baslik.k, el("label", {}, "Tür", tur), el("label", { className: "isaret" }, yz, "Yapay zekâ kullanıldı"), sure.k, aciklama.k,
    kutular.length && el("h2", {}, "Bu videodaki belgeler"), kutular.map(x => el("label", { className: "isaret" }, x.k, x.ad)),
    el("h2", {}, "Ana sayfa"), el("label", { className: "isaret" }, one, "\"İzle\" düğmesi bu videoyu açsın"),
    el("button", { className: "ana genis", onclick: () => calis("Yayınlanıyor…", async () => {
      const yt = ytId(link.v);
      if (!yt) throw new Error("YouTube linki doğru görünmüyor. Videonun Paylaş linkini yapıştır.");
      if (!baslik.v) throw new Error("Başlık yaz.");
      const id = v ? v.id : bosId(icerik.videolar, baslik.v);
      const kapak = v && !/^https:\/\/i\.ytimg\.com\//.test(v.kapak) ? v.kapak : `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
      const k = { ...(v || {}), id, baslik: baslik.v, tur: tur.value, yapayZeka: yz.checked, sure: sure.v, kapak, youtube: yt, aciklama: aciklama.v, belgeler: kutular.filter(x => x.k.checked).map(x => x.id) };
      await yayinla((v ? "Video güncellendi: " : "Video eklendi: ") + k.baslik, i => {
        const n = i.videolar.findIndex(x => x.id === id);
        if (n >= 0 && !v) throw new Error("Bu video zaten eklenmiş. Listeyi yenileyip bak.");
        n >= 0 ? i.videolar[n] = k : i.videolar.unshift(k);
        if (one.checked) i.oneCikan.video = id; else if (i.oneCikan.video === id) i.oneCikan.video = "";
      });
      ac("videolar"); bildir(YAYIN);
    }) }, "Yayınla"),
    v && el("button", { className: "sil genis", onclick: async () => {
      if (!await sor(`"${v.baslik}" siteden silinsin mi? YouTube'daki video durur.`, "Sil")) return;
      calis("Siliniyor…", async () => {
        await yayinla("Video silindi: " + v.baslik, i => { i.videolar = i.videolar.filter(x => x.id !== v.id); if (i.oneCikan.video === v.id) i.oneCikan.video = ""; });
        ac("videolar"); bildir("Video silindi.");
      });
    } }, "Videoyu sil"));
}

function sayfaEkrani() {
  formda = true;
  const b = alan("Ana sayfa başlığı", { value: icerik.oneCikan.baslik }), m = alan("Başlığın altındaki cümle", { value: icerik.oneCikan.metin, satir: true });
  const h = alan("Hakkımda", { value: icerik.hakkimda.join("\n\n"), satir: true }, "Paragrafların arasında boş satır bırak."); h.g.style.minHeight = "340px";
  goster(el("h1", {}, "Sayfa yazıları"), b.k, m.k, h.k, el("button", { className: "ana genis", onclick: () => calis("Yayınlanıyor…", async () => {
    const p = h.v.split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
    if (!b.v || !p.length) throw new Error("Başlık ve Hakkımda boş kalamaz.");
    await yayinla("Sayfa yazıları güncellendi", i => { i.oneCikan.baslik = b.v; i.oneCikan.metin = m.v; i.hakkimda = p; });
    ac("sayfa"); bildir(YAYIN);
  }) }, "Yayınla"));
}
function ayarlar() {
  goster(el("h1", {}, "Ayarlar"), el("p", {}, `Bağlı depo: ${ayar.sahip}/${ayar.depo}`), el("p", {}, el("a", { href: icerik.adres }, "Siteyi aç")),
    el("button", { className: "genis", onclick: () => calis("Yenileniyor…", async () => { icerik = await yukle(); bildir("Güncel hali yüklendi."); }) }, "Siteden yeniden yükle"),
    window.Uygulama && el("button", { className: "genis", onclick: () => window.Uygulama.simgeEkle() }, "Simgeyi ana ekrana ekle"),
    el("button", { className: "genis", onclick: () => giris(ayar) }, "Anahtarı ya da depoyu değiştir"),
    el("button", { className: "sil genis", onclick: async () => { if (await sor("GitHub anahtarı bu cihazdan silinsin mi?", "Çıkış yap")) { kasa.sil(); ayar = icerik = null; giris(); } } }, "Çıkış yap"),
    el("p", { className: "not" }, (WEB ? "Cihazını" : "Telefonunu") + " kaybedersen anahtarı GitHub'da Settings > Developer settings > Personal access tokens kısmından iptal et."));
}

/* Android geri tuşu: işi burada hallettiysek 1 döner. */
function geri() {
  if (!$("#mesgul").hidden) return 1;
  if ($("#soru").open) { $("#soru").close("0"); return 1; }
  if (formda && gorunum !== "sayfa") { cik(); return 1; }
  if (ayar && $("#alt").hidden) { ac("ayarlar"); return 1; }
  if (ayar && gorunum !== "belgeler" && icerik) { (async () => { if (!degisti || await sor("Kaydetmediğin değişiklikler silinecek.", "Çık")) ac("belgeler"); })(); return 1; }
  return 0;
}
function basla() {
  try { ayar = JSON.parse(kasa.oku() || "null"); } catch { ayar = null; }
  if (!ayar) return giris();
  calis("Site yükleniyor…", async () => { icerik = await yukle(); ac("belgeler"); }).then(() => {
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
