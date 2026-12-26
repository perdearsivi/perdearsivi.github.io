/* Bu dosya icerik.json'dan üretilir, elle değiştirme. */
const VIDEOLAR = [
  {
    "id": "antik-dunya-belgeseli",
    "baslik": "ANTİK DÜNYA BELGESELİ",
    "sure": "13:25",
    "kapak": "https://i.ytimg.com/vi/RcvKNxBjWTY/hqdefault.jpg",
    "youtube": "RcvKNxBjWTY",
    "aciklama": "Yalçın Şahin’in yönettiği belgesel.",
    "belgeler": [],
    "tur": "film",
    "yapayZeka": false
  },
  {
    "id": "nefes",
    "baslik": "NEFES",
    "sure": "1:35",
    "kapak": "https://i.ytimg.com/vi/Qo89Zj_LabM/hqdefault.jpg",
    "youtube": "Qo89Zj_LabM",
    "aciklama": "Yalçın Şahin’in yönettiği kısa film.",
    "belgeler": [],
    "tur": "film",
    "yapayZeka": false
  }
];
const BELGELER = [
  {
    "id": "ataturk-cenaze-filmi-halep-yasagi",
    "baslik": "Atatürk’ün Cenaze Töreni Filminin Halep’te Yasaklanması",
    "donem": "Cumhuriyet",
    "tarih": "15 Şubat 1939",
    "kaynak": "Devlet Arşivleri, Cumhuriyet Arşivi",
    "kod": "030.10 / 1.4.17",
    "metin": "",
    "aciklama": "Dahiliye Vekâleti’nin Başvekâlete bildirdiğine göre, Atatürk’ün cenaze törenini gösteren film Halep’te halktan büyük ilgi görünce Fransız delegesi gösterimi engelledi.",
    "gorsel": "gorseller/ataturk-un-cenaze-ait-goruntulerinin-yasaklanmasi-my34v95j.jpg",
    "kucuk": "gorseller/ataturk-un-cenaze-ait-goruntulerinin-yasaklanmasi-my34v95j-kucuk.jpg"
  },
  {
    "id": "ogretici-filmler-kanunu",
    "baslik": "Öğretici ve Teknik Filmler Hakkında Kanun",
    "donem": "Cumhuriyet",
    "tarih": "10 Şubat 1937",
    "kaynak": "Devlet Arşivleri, Cumhuriyet Arşivi",
    "kod": "",
    "gorsel": "gorseller/ogretici-filmler-kanunu-1937.jpg",
    "kucuk": "gorseller/ogretici-filmler-kanunu-1937-kucuk.jpg",
    "metin": "",
    "aciklama": "3122 sayılı bu kanun, sinemalara asıl filmin yanında öğretici ya da teknik bir film gösterme zorunluluğu getirir ve bu tür filmlerin ülkeye vergisiz girmesini sağlar."
  }
];
const ONE_CIKAN = {
  "baslik": "Belgelerle Sinema Tarihi",
  "metin": "Türkiye’de sinemanın geçmişi, arşiv belgelerinin izinde.",
  "video": "nefes",
  "donem": ""
};
const HAKKIMDA = [
  "Yalçın Şahin, Kastamonu Üniversitesi’nde Eylül 2024’ten bu yana Radyo, Televizyon ve Sinema lisans öğrenimi görmektedir. Lise eğitimini Denizyıldızları Mesleki ve Teknik Anadolu Lisesi Radyo Televizyon Alanı’nda almıştır. Video prodüksiyonu, kurgu ve içerik üretimi alanlarında kurum içi ve saha deneyimine sahiptir.",
  "Batı Yakası Medya’da kameraman ve rejisör asistanı, Seka Medya’da ise bölgesel amatör maçlarda kameraman olarak görev almıştır. Kastamonu Üniversitesi’nde kampüsteki Ramazan programlarında kameramanlık yapmış, üniversitenin Basın Müşavirliği’nde fotoğrafçı ve içerik üreticisi olarak çalışmıştır. Hâlen İŞKUR kapsamında İletişim Fakültesi Gazete Kampüs’te fotoğraf ve tasarım alanında yarı zamanlı çalışmaktadır.",
  "“Beyaz Sayfa” ve “Nefes” adlı kısa filmler ile “Antik Dünya” belgeselinin yönetmenliğini üstlenmiştir. “Vatan Sana Canım Feda” belgeselinde kameraman, “ABC” kısa filminde kurgucu olarak yer almıştır. Ayrıca Batı Yakası TV’nin yerel seçim anketine yönelik kamuoyu araştırmasında kameramanlık yapmıştır.",
  "Edebiyat ve sinema tarihi alanlarında da çalışan Şahin’in eserleri arasında “Türkiye’de Sinema Evreleri 1923-1950” ve “Türkiye’de Sinema Evreleri 1950-1980” adlı araştırma kitapları, “Devrim”, “Yalnız” ve “İsyan” adlı romanlar ile “Anlatıcılar” ve “İki Dizge” adlı köşe yazısı derlemeleri bulunmaktadır. Birebir TV ve Kastamonu Açıksöz Haber platformlarında düzenli köşe yazarlığı yapmış, Batı Yakası platformunda içerik üretmiştir. Çeşitli kitap fuarlarına yazar olarak katılmış; edebiyat-sinema ilişkisi, sosyal medya güvenliği ve sosyal medya okuryazarlığı üzerine sunumlar yapmıştır.",
  "Radyo, Televizyon ve Sinema Kalite Temsilciliği görevini sürdüren Şahin, E-Spor Topluluğu ile Medya ve İletişim Topluluğu’nda yönetim kurulu üyeliği yapmıştır. Kasım 2026’da seçildiği İletişim Fakültesi Birim Kalite Üst Komisyonu öğrenci üyeliği de devam etmektedir. Çalışmalarında Adobe Premiere Pro, vMix, Canva ve kamera kullanmaktadır."
];
const KITAPLAR = [
  {
    "id": "turkiyede-sinema-evreleri-1923-1950",
    "baslik": "Türkiye’de Sinema Evreleri 1923-1950",
    "yazar": "Yalçın Şahin",
    "tur": "Araştırma",
    "yayinevi": "Neyno Kültür",
    "yil": "2026",
    "sayfa": 84,
    "isbn": "",
    "kapak": "gorseller/kitap-sinema-evreleri-1923-1950.jpg",
    "aciklama": "Osmanlı’da propaganda aracı olarak da görülen sinema, Cumhuriyet’le birlikte ulusu yeniden kurmanın ve eğitmenin bir parçası oldu. Kitap, Türkiye’de sinemanın bu yıllardan İkinci Dünya Savaşı’nda Alman ve Mısır sinemasının etkisine, oradan Yeşilçam’ın eşiğine uzanan yolunu dönem dönem anlatıyor.",
    "satis": "https://www.kitantik.com/product/TURKIYE-DE-SINEMA-EVRELERI-1923-1950_1br9qfwmpckxr0016va"
  },
  {
    "id": "iki-dizge",
    "baslik": "İki Dizge",
    "yazar": "Yalçın Şahin",
    "tur": "Araştırma",
    "yayinevi": "Eks Yayıncılık",
    "yil": "",
    "sayfa": 100,
    "isbn": "",
    "kapak": "gorseller/kitap-iki-dizge.jpg",
    "aciklama": "Sinema ve tarih üzerine araştırmalar. Yalçın Şahin’in köşe yazıları için yaptığı araştırmalardan oluşan bu kitap, iki alanı yan yana okuyor.",
    "satis": "https://www.shopier.com/resulorman/42606513"
  },
  {
    "id": "yalniz",
    "baslik": "Yalnız",
    "yazar": "Yalçın Şahin",
    "tur": "Roman",
    "yayinevi": "Eks Yayıncılık",
    "yil": "",
    "sayfa": 80,
    "isbn": "9786256179905",
    "kapak": "gorseller/kitap-yalniz.jpg",
    "aciklama": "Ahmet, haksızlığa göz yumamayan bir adamdır. Merhametini kaybetmeden adaleti ararken hem güçlülerle hem de kendi yalnızlığıyla yüzleşir. Yalnız, aşkın ve vicdanın sınandığı bir hayat mücadelesinin romanı.",
    "satis": "https://www.hepsiburada.com/yalniz-yalcin-sahin-pm-HBC0000GECT89"
  },
  {
    "id": "isyan",
    "baslik": "İsyan (Yalnız II)",
    "yazar": "Yalçın Şahin",
    "tur": "Roman",
    "yayinevi": "Eks Yayıncılık",
    "yil": "",
    "sayfa": 80,
    "isbn": "",
    "kapak": "gorseller/kitap-isyan.jpg",
    "aciklama": "Yalnız’ın devamı. Moskova’dan yolsuzluk dosyalarına uzanan bir acı ile köyde başlayıp İstanbul’da süren bir aşk aynı hikâyede buluşur. Haksızlık büyüdükçe insanlar birbirine kenetlenir ve fırtına yaklaşır.",
    "satis": "https://www.shopier.com/resulorman/49234129"
  },
  {
    "id": "devrim",
    "baslik": "Devrim",
    "yazar": "Yalçın Şahin",
    "tur": "Roman",
    "yayinevi": "Artshop Yayıncılık",
    "yil": "",
    "sayfa": 63,
    "isbn": "9786256731752",
    "kapak": "gorseller/kitap-devrim.jpg",
    "aciklama": "Darbeyle kurulan bir düzen halkın sesini kısmıştır. Kaan ile Kübra’nın yaktığı kıvılcım, kısa sürede bütün bir ülkenin özgürlük arayışına dönüşür. Devrim, adaleti ve demokrasiyi halkın iradesinde arayan bir siyasi kurgu.",
    "satis": "https://www.hepsiburada.com/devrim-yalcin-sahin-pm-HBC0000GECKXM"
  }
];
const YAZILAR = [
  {
    "baslik": "Kastamonu Açıksöz’deki köşem",
    "kaynak": "Bütün yazılarım",
    "tarih": "",
    "adres": "https://www.aciksoz.com.tr/yazar/yalcin-sahin"
  },
  {
    "baslik": "Birebir TV’deki köşem",
    "kaynak": "Bütün yazılarım",
    "tarih": "",
    "adres": "https://www.birebirtv.com.tr/kategori/yalcin-sahin"
  }
];
