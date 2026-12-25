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
  { id: "gosterim-izni", baslik: "Gösterim izni", donem: "Osmanlı", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-1.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "salon-ruhsati", baslik: "Salon ruhsatı", donem: "Osmanlı", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-2.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "film-denetimi", baslik: "Film denetimi", donem: "Cumhuriyet", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-3.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "gezici-sinema", baslik: "Gezici sinema", donem: "Cumhuriyet", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-4.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true },
  { id: "cephe-gosterimi", baslik: "Cephe gösterimi", donem: "Kore Savaşı", tarih: "", kod: "", gorsel: "gorseller/ornek-belge-5.svg", metin: "", aciklama: "Bu alana belgenin açıklaması gelecek.", ornek: true }
];

const ONE_CIKAN = { baslik: "Osmanlı’da Sinema", metin: "Beyazperdenin bu topraklardaki ilk yılları, arşiv belgelerinin izinde.", video: "perde-aciliyor", donem: "Osmanlı" };
