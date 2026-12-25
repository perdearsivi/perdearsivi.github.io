/* Sitenin bütün içeriği bu dosyada. Yeni video ya da belge eklemek için bir satırı kopyalayıp değiştir.
   youtube: videonun kimliği (youtu.be/ABC123 linkinde ABC123). Boşsa "yakında" yazar.
   ornek: true olanların üstünde "Örnek" etiketi görünür; gerçek içerikte bu satırı sil. */
const VIDEOLAR = [
  { id: "perde-aciliyor", baslik: "Perde Açılıyor", sure: "2:40", kapak: "gorseller/perde-aciliyor.svg", youtube: "", aciklama: "Bu alana videonun kısa açıklaması gelecek.", belgeler: ["gosterim-izni", "salon-ruhsati"], ornek: true },
  { id: "seyyar-sinemacilar", baslik: "Seyyar Sinemacılar", sure: "3:05", kapak: "gorseller/seyyar-sinemacilar.svg", youtube: "", aciklama: "Bu alana videonun kısa açıklaması gelecek.", belgeler: ["gezici-sinema"], ornek: true },
  { id: "sansur-masasi", baslik: "Sansür Masası", sure: "2:50", kapak: "gorseller/sansur-masasi.svg", youtube: "", aciklama: "Bu alana videonun kısa açıklaması gelecek.", belgeler: ["film-denetimi"], ornek: true },
  { id: "cephede-sinema", baslik: "Cephede Sinema", sure: "3:20", kapak: "gorseller/cephede-sinema.svg", youtube: "", aciklama: "Bu alana videonun kısa açıklaması gelecek.", belgeler: ["cephe-gosterimi"], ornek: true },
  { id: "buyuk-salonlar", baslik: "Büyük Salonlar", sure: "2:15", kapak: "gorseller/buyuk-salonlar.svg", youtube: "", aciklama: "Bu alana videonun kısa açıklaması gelecek.", belgeler: ["salon-ruhsati"], ornek: true }
];

const BELGELER = [
  { id: "ogretici-filmler-kanunu", baslik: "Öğretici ve Teknik Filmler Hakkında Kanun", donem: "Cumhuriyet", tarih: "10 Şubat 1937", kaynak: "Devlet Arşivleri, Cumhuriyet Arşivi", kod: "", gorsel: "gorseller/ogretici-filmler-kanunu-1937.jpg", kucuk: "gorseller/ogretici-filmler-kanunu-1937-kucuk.jpg", metin: "", aciklama: "3122 sayılı bu kanun, sinemalara asıl filmin yanında öğretici ya da teknik bir film gösterme zorunluluğu getirir ve bu tür filmlerin ülkeye vergisiz girmesini sağlar." },
  { id: "gosterim-izni", baslik: "Gösterim izni", donem: "Osmanlı", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-1.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "salon-ruhsati", baslik: "Salon ruhsatı", donem: "Osmanlı", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-2.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "film-denetimi", baslik: "Film denetimi", donem: "Cumhuriyet", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-3.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "gezici-sinema", baslik: "Gezici sinema", donem: "Cumhuriyet", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-4.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "cephe-gosterimi", baslik: "Cephe gösterimi", donem: "Kore Savaşı", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-5.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true }
];

const ONE_CIKAN = { baslik: "Osmanlı’da Sinema", metin: "Beyazperdenin bu topraklardaki ilk yılları, arşiv belgelerinin izinde.", video: "perde-aciliyor", donem: "Osmanlı" };

/* Hakkımda sayfası: her satır bir paragraf. */
const HAKKIMDA = [
  "Yalçın Şahin, Kastamonu Üniversitesi’nde Eylül 2024’ten bu yana Radyo, Televizyon ve Sinema lisans öğrenimi görmektedir. Lise eğitimini Denizyıldızları Mesleki ve Teknik Anadolu Lisesi Radyo Televizyon Alanı’nda almıştır. Video prodüksiyonu, kurgu ve içerik üretimi alanlarında kurum içi ve saha deneyimine sahiptir.",
  "Batı Yakası Medya’da kameraman ve rejisör asistanı, Seka Medya’da ise bölgesel amatör maçlarda kameraman olarak görev almıştır. Kastamonu Üniversitesi’nde kampüsteki Ramazan programlarında kameramanlık yapmış, üniversitenin Basın Müşavirliği’nde fotoğrafçı ve içerik üreticisi olarak çalışmıştır. Hâlen İŞKUR kapsamında İletişim Fakültesi Gazete Kampüs’te fotoğraf ve tasarım alanında yarı zamanlı çalışmaktadır.",
  "“Beyaz Sayfa” ve “Nefes” adlı kısa filmler ile “Antik Dünya” belgeselinin yönetmenliğini üstlenmiştir. “Vatan Sana Canım Feda” belgeselinde kameraman, “ABC” kısa filminde kurgucu olarak yer almıştır. Ayrıca Batı Yakası TV’nin yerel seçim anketine yönelik kamuoyu araştırmasında kameramanlık yapmıştır.",
  "Edebiyat ve sinema tarihi alanlarında da çalışan Şahin’in eserleri arasında “Türkiye’de Sinema Evreleri 1923-1950” ve “Türkiye’de Sinema Evreleri 1950-1980” adlı araştırma kitapları, “Devrim”, “Yalnız” ve “İsyan” adlı romanlar ile “Anlatıcılar” ve “İki Dizge” adlı köşe yazısı derlemeleri bulunmaktadır. Birebir TV ve Kastamonu Açıksöz Haber platformlarında düzenli köşe yazarlığı yapmış, Batı Yakası platformunda içerik üretmiştir. Çeşitli kitap fuarlarına yazar olarak katılmış; edebiyat-sinema ilişkisi, sosyal medya güvenliği ve sosyal medya okuryazarlığı üzerine sunumlar yapmıştır.",
  "Radyo, Televizyon ve Sinema Kalite Temsilciliği görevini sürdüren Şahin, E-Spor Topluluğu ile Medya ve İletişim Topluluğu’nda yönetim kurulu üyeliği yapmıştır. Kasım 2026’da seçildiği İletişim Fakültesi Birim Kalite Üst Komisyonu öğrenci üyeliği de devam etmektedir. Çalışmalarında Adobe Premiere Pro, vMix, Canva ve kamera kullanmaktadır."
];
