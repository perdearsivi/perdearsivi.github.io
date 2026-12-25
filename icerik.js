/* Sitenin bütün içeriği bu dosyada. Yeni video ya da belge eklemek için bir satırı kopyalayıp değiştir.
   youtube: videonun kimliği (youtu.be/ABC123 linkinde ABC123). Boşsa "yakında" yazar.
   Video örneği:
   { id: "perde-aciliyor", baslik: "...", sure: "2:40", kapak: "gorseller/....jpg", youtube: "ABC123", aciklama: "...", belgeler: ["ogretici-filmler-kanunu"] },
   ONE_CIKAN.video: ana sayfadaki "İzle" düğmesinin açacağı videonun id'si; boşsa düğme görünmez.
   Değişiklikten sonra: node uret.js */
const VIDEOLAR = [
];

const BELGELER = [
  { id: "ogretici-filmler-kanunu", baslik: "Öğretici ve Teknik Filmler Hakkında Kanun", donem: "Cumhuriyet", tarih: "10 Şubat 1937", kaynak: "Devlet Arşivleri, Cumhuriyet Arşivi", kod: "", gorsel: "gorseller/ogretici-filmler-kanunu-1937.jpg", kucuk: "gorseller/ogretici-filmler-kanunu-1937-kucuk.jpg", metin: "", aciklama: "3122 sayılı bu kanun, sinemalara asıl filmin yanında öğretici ya da teknik bir film gösterme zorunluluğu getirir ve bu tür filmlerin ülkeye vergisiz girmesini sağlar." },
];

const ONE_CIKAN = { baslik: "Belgelerle Sinema Tarihi", metin: "Türkiye’de sinemanın geçmişi, arşiv belgelerinin izinde.", video: "", donem: "" };

/* Hakkımda sayfası: her satır bir paragraf. */
const HAKKIMDA = [
  "Yalçın Şahin, Kastamonu Üniversitesi’nde Eylül 2024’ten bu yana Radyo, Televizyon ve Sinema lisans öğrenimi görmektedir. Lise eğitimini Denizyıldızları Mesleki ve Teknik Anadolu Lisesi Radyo Televizyon Alanı’nda almıştır. Video prodüksiyonu, kurgu ve içerik üretimi alanlarında kurum içi ve saha deneyimine sahiptir.",
  "Batı Yakası Medya’da kameraman ve rejisör asistanı, Seka Medya’da ise bölgesel amatör maçlarda kameraman olarak görev almıştır. Kastamonu Üniversitesi’nde kampüsteki Ramazan programlarında kameramanlık yapmış, üniversitenin Basın Müşavirliği’nde fotoğrafçı ve içerik üreticisi olarak çalışmıştır. Hâlen İŞKUR kapsamında İletişim Fakültesi Gazete Kampüs’te fotoğraf ve tasarım alanında yarı zamanlı çalışmaktadır.",
  "“Beyaz Sayfa” ve “Nefes” adlı kısa filmler ile “Antik Dünya” belgeselinin yönetmenliğini üstlenmiştir. “Vatan Sana Canım Feda” belgeselinde kameraman, “ABC” kısa filminde kurgucu olarak yer almıştır. Ayrıca Batı Yakası TV’nin yerel seçim anketine yönelik kamuoyu araştırmasında kameramanlık yapmıştır.",
  "Edebiyat ve sinema tarihi alanlarında da çalışan Şahin’in eserleri arasında “Türkiye’de Sinema Evreleri 1923-1950” ve “Türkiye’de Sinema Evreleri 1950-1980” adlı araştırma kitapları, “Devrim”, “Yalnız” ve “İsyan” adlı romanlar ile “Anlatıcılar” ve “İki Dizge” adlı köşe yazısı derlemeleri bulunmaktadır. Birebir TV ve Kastamonu Açıksöz Haber platformlarında düzenli köşe yazarlığı yapmış, Batı Yakası platformunda içerik üretmiştir. Çeşitli kitap fuarlarına yazar olarak katılmış; edebiyat-sinema ilişkisi, sosyal medya güvenliği ve sosyal medya okuryazarlığı üzerine sunumlar yapmıştır.",
  "Radyo, Televizyon ve Sinema Kalite Temsilciliği görevini sürdüren Şahin, E-Spor Topluluğu ile Medya ve İletişim Topluluğu’nda yönetim kurulu üyeliği yapmıştır. Kasım 2026’da seçildiği İletişim Fakültesi Birim Kalite Üst Komisyonu öğrenci üyeliği de devam etmektedir. Çalışmalarında Adobe Premiere Pro, vMix, Canva ve kamera kullanmaktadır."
];
