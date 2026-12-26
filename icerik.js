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
  }
];
const YAZILAR = [
  {
    "baslik": "Belgelerle: Kore Savaşı’nı Filme Alma Çabası",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Aralık 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29385917/yalcin-sahin/belgelerle-kore-savasini-filme-alma-cabasi"
  },
  {
    "baslik": "1959 Yılında Belediye Film Deposunda Çıkan Yangın Üzerine Cemiyetten Başbakan Adnan Menderes’e Telgraf",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Aralık 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29374511/yalcin-sahin/1959-yilinda-belediye-film-deposunda-cikan-yangin-uzerine-cemiyetten-basbakan-adnan-menderese-telgraf"
  },
  {
    "baslik": "Yabancı Ülkelerde Türkiye’nin Tanıtımındaki Eksiklikler: Büyükelçinin 1947 Tarihli Yazısı",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Aralık 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29346714/yalcin-sahin/yabanci-ulkelerde-turkiyenin-tanitimindaki-eksiklikler-buyukelcinin-1947-tarihli-yazisi"
  },
  {
    "baslik": "Yanıcı Film Şeritlerinin Korunması İçin Başbakanlık Girişimi",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Aralık 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29314995/yalcin-sahin/yanici-film-seritlerinin-korunmasi-icin-basbakanlik-girisimi"
  },
  {
    "baslik": "1953 Yılında Yerli Film Yapanlar Cemiyetinin Türk Sineması Raporu (1)",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Kasım 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29224987/yalcin-sahin/1953-yilinda-yerli-film-yapanlar-cemiyetinin-turk-sinemasi-raporu-1"
  },
  {
    "baslik": "12 Eylül Sonrası Yönetmenin İzlenmesi",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Kasım 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29207862/yalcin-sahin/12-eylul-sonrasi-yonetmenin-izlenmesi"
  },
  {
    "baslik": "Türk Askerlerinin Sinemada Yabancı Kamuoyu Üzerindeki Etkisi",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Kasım 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29174945/yalcin-sahin/turk-askerlerinin-sinemada-yabanci-kamuoyu-uzerindeki-etkisi"
  },
  {
    "baslik": "Susuz Yaz Filmi",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Kasım 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29150078/yalcin-sahin/susuz-yaz-filmi"
  },
  {
    "baslik": "Kastamonu’da Sinema (1)",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Ekim 2026",
    "adres": "https://www.aciksoz.com.tr/makale/29076038/yalcin-sahin/kastamonuda-sinema-1"
  },
  {
    "baslik": "Türkiye’de Sinema Evreleri (2)",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Mart 2026",
    "adres": "https://www.aciksoz.com.tr/makale/27558855/yalcin-sahin/turkiyede-sinema-evreleri-2"
  },
  {
    "baslik": "Türkiye’de Sinema Evreleri 1920-1950 (1)",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Şubat 2026",
    "adres": "https://www.aciksoz.com.tr/makale/27534285/yalcin-sahin/turkiyede-sinema-evreleri-1920-1950-1"
  },
  {
    "baslik": "Osmanlı’dan Cumhuriyete Sinemada Propaganda ve Sansür (1)",
    "kaynak": "Kastamonu Açıksöz",
    "tarih": "Ocak 2026",
    "adres": "https://www.aciksoz.com.tr/makale/27249949/yalcin-sahin/osmanlidan-cumhuriyete-sinemada-propaganda-ve-sansur-1"
  },
  {
    "baslik": "Birebir TV’deki bütün köşe yazılarım",
    "kaynak": "Birebir TV",
    "tarih": "",
    "adres": "https://www.birebirtv.com.tr/kategori/yalcin-sahin"
  }
];
const BASINDA = [
  {
    "baslik": "Yalçın Şahin Türk ve Dünya Sinemasını Değerlendirdi",
    "kaynak": "Batı Yakası TV",
    "tarih": "14 Ekim 2024",
    "adres": "https://batiyakasitv.com/yalcin-sahin-turk-ve-dunya-sinemasini-degerlendirdi/"
  },
  {
    "baslik": "Sinema Atölyesi’nde Önce Kitap Sonra Film",
    "kaynak": "Gazete Kampüs",
    "tarih": "",
    "adres": "https://gazete.kastamonu.edu.tr/index.php/sinema-atolyesinde-once-kitap-sonra-film/"
  }
];
