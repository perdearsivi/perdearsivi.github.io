/* Bu dosya icerik.json'dan üretilir, elle değiştirme. */
const VIDEOLAR = [
  {
    "id": "beyaz-sayfa",
    "baslik": "BEYAZ SAYFA",
    "tur": "film",
    "yapayZeka": false,
    "sure": "6:36",
    "kapak": "https://i.ytimg.com/vi/bU4BBESc0cM/hqdefault.jpg",
    "youtube": "bU4BBESc0cM",
    "aciklama": "",
    "belgeler": []
  },
  {
    "id": "antik-dunya-belgeseli",
    "baslik": "ANTİK DÜNYA BELGESELİ",
    "sure": "13:25",
    "kapak": "https://i.ytimg.com/vi/RcvKNxBjWTY/hqdefault.jpg",
    "youtube": "RcvKNxBjWTY",
    "aciklama": "Yalçın Şahin’in yönettiği belgesel.",
    "belgeler": [],
    "tur": "film",
    "yapayZeka": false,
    "afis": "gorseller/antik-dunya-afis.jpg",
    "kare": "gorseller/antik-dunya-belgeseli-slider-my4v5q1w.jpg"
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
    "id": "isgal-istanbul-unda-alman-filmlerine-yasak",
    "baslik": "İşgal İstanbul’unda Alman Filmlerine Yasak",
    "donem": "Osmanlı",
    "tarih": "24 Mart 1919",
    "kaynak": "Devlet Arşivleri, Osmanlı Arşivi",
    "kod": "DH.EUM.AYŞ. 2-2",
    "metin": "",
    "aciklama": "Beyoğlu’ndaki İtilaf Kuvvetleri kumandanı General Wilson’un emriyle sinemalarda Alman, Avusturya, Macar ve Bulgar filmlerinin gösterilmesi yasaklandı.",
    "gorsel": "gorseller/isgal-istanbul-unda-alman-filmlerine-yasak-my4t7k8y.jpg",
    "kucuk": "gorseller/isgal-istanbul-unda-alman-filmlerine-yasak-my4t7k8y-kucuk.jpg"
  },
  {
    "id": "kore-turk-filmciler",
    "baslik": "Kore’deki Türk Tugayının İki Türk Filmci İstemesi",
    "donem": "Cumhuriyet",
    "tarih": "10 Şubat 1951",
    "kaynak": "Millî Savunma Bakanlığı, Askerî Tarih Arşivi",
    "kod": "110-9-1-15 / 12-0-25",
    "gorsel": "gorseller/kore-turk-filmciler-1951.jpg",
    "kucuk": "gorseller/kore-turk-filmciler-1951-kucuk.jpg",
    "metin": "6 Şubat 1951’de Genelkurmay Başkanlığı, Kore Türk Tugayına ve Tokyo’daki irtibat heyetine şifreli telsiz gönderir. Dünya kamuoyunda uyanan etkinin uzun süre canlı kalması için Kore’de bulunan bir sivil ve iki asker Amerikalı sinema muhabirinden yararlanılarak film çektirilmesini ister. Tugaydan Yazıcı imzalı cevap 10 Şubat’ta gelir: Amerikan filmcileri yalnızca yolları ve yol yakınındaki harekâtı çekebilmektedir. Türk birlikleri ise çok sarp, kayalık dağlarda savaşmaktadır. Filmciler buralara çıkamadığı için asıl harekât filme alınamamaktadır. Bunu sağlamak için makineleriyle birlikte iki Türk filmcinin gönderilmesi istenir.",
    "aciklama": "Genelkurmay, Kore’deki Türk birliklerinin Amerikalı sinema muhabirlerine çektirilmesini istedi. Tugay, onların dağlara çıkamadığını bildirip Türkiye’den iki filmci talep etti."
  },
  {
    "id": "rio-elciligi-tanitim-filmleri",
    "baslik": "Rio Büyükelçisinin Türkiye’yi Tanıtan Filmler Hakkındaki Yazısı",
    "donem": "Cumhuriyet",
    "tarih": "6 Kasım 1947",
    "kaynak": "Dışişleri Bakanlığı, Türk Diplomatik Arşivi",
    "kod": "512 / 2690-18651-13",
    "gorsel": "gorseller/rio-elciligi-tanitim-filmleri-1947.jpg",
    "kucuk": "gorseller/rio-elciligi-tanitim-filmleri-1947-kucuk.jpg",
    "metin": "Büyükelçi, Dışişleri Bakanlığına yazdığı dört sayfalık yazıda yabancı devletlerin filmlerle nasıl propaganda yaptığını hatırlatır ve sinemanın basından çok daha önemli olduğunu söyler. Basın ve Yayın Genel Müdürlüğünün gönderdiği üç parçalık Ankara-Bolu-İstanbul seyahati filmi Brezilya’da denenir. Elçiliğe göre film fotoğrafçılık bakımından güzeldir. Ancak tahta sabanla çift süren kadın, köy düğünü ve harap cami kapısı gibi görüntüler, seyircide modern Türkiye hakkında yanlış fikir uyandırabilir. Bu yüzden film gösterilmez, iadesine karar verilir. Büyükelçi bunun yerine Atatürk’ün hayatını ve cenaze törenini, İnönü’nün Lozan’daki çalışmalarını, bayramları, İstanbul’u, bayındırlık çalışmalarını, köy enstitülerini ve doktor, hâkim, avukat kadınları anlatan filmler ister. Filmlerin Fransızca ya da İngilizce açıklamalı olmasını önerir.",
    "aciklama": "Rio de Janeiro Büyükelçiliği, Ankara’dan gelen tanıtım filmini Türkiye hakkında yanlış fikir vereceği gerekçesiyle göstermeyip geri göndermeye karar verdi ve yeni filmler istedi."
  },
  {
    "id": "gazi-ciftlikleri-filmi",
    "baslik": "Gazi’nin Çiftliklerini Anlatan Filmin Halka Gösterilmesi",
    "donem": "Cumhuriyet",
    "tarih": "5 Ekim 1929",
    "kaynak": "Devlet Arşivleri, Cumhuriyet Arşivi",
    "kod": "490-1-0-0 / 1-3-9",
    "gorsel": "gorseller/gazi-ciftlikleri-filmi-1929.jpg",
    "kucuk": "gorseller/gazi-ciftlikleri-filmi-1929-kucuk.jpg",
    "metin": "Türk Ocakları Merkez Heyeti, Cumhuriyet Halk Fırkası Genel Sekreterliğinin 29 Eylül 1929 tarihli yazısına cevap verir. Gazi Hazretlerinin çiftliklerinin geçirdiği aşamaları ve nasıl bayındır hâle geldiğini gösteren filmin getirtilerek halka gösterilmesi için teşvikte bulunulması ocaklara duyurulmuştur.",
    "aciklama": "Türk Ocakları, Gazi Mustafa Kemal’in çiftliklerinin geçirdiği gelişmeyi gösteren filmin getirtilip halka gösterilmesini teşvik etmeleri için bütün ocaklarına yazı gönderdi."
  },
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
    "kucuk": "gorseller/ataturk-un-cenaze-ait-goruntulerinin-yasaklanmasi-my34v95j-kucuk.jpg",
    "slaytBaslik": "Halep’te yasaklanan cenaze filmi",
    "slaytMetin": "Belgeye göre, Atatürk’ün cenaze töreni filmi büyük ilgi görünce Fransız delegesi gösterimi engelledi."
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
const SLIDER = {
  "sure": 7,
  "son": true,
  "gun": true,
  "video": true,
  "sabit": []
};
