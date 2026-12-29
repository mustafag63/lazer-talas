// Sayfa listesi. Sıra = menü sırası.
// file:   src/pages/ içindeki içerik dosyası ve dist/ çıktısı
// path:   menü linki ve canonical (.htaccess ile .html'siz)
// nav:    menü ve breadcrumb etiketi
// inNav:  false → menüde sekme olarak görünmez (Etkinlikler altındaki sayfalar)
// parent: breadcrumb'da üst sayfa (dosya adı); menüde o sekme aktif görünür
// faq:    src/faq.mjs'teki SSS listesinin anahtarı (HTML + FAQPage JSON-LD)
// card:   Etkinlikler sayfasındaki kart ve "ilgili sayfalar" linki için kısa metin (badge: kartta küçük etiket)
// info:   bilgi kartlarına bu sayfaya özel ek satır (geniş, vurgulu)
// when:   sayfa hangi koşulda üretilir (yoksa her zaman)
export default [
  {
    file: "index.html",
    path: "/",
    nav: "Ana Sayfa",
    title: "Lazer Game Kayseri | Türkiye'nin İlk Lazer Tag'i, 2012'den Beri",
    description:
      "Türkiye'nin ilk lazer tag'i, 2012'den beri Kayseri'de: iki katlı, labirentli 3 blacklight salon. 20, 30 ve 40 dakikalık seanslar, bir oyunda 3–24 kişi. {{HOURS_TEXT}}.",
    scripts: ["beams.js"],
  },
  {
    file: "nasil-oynanir.html",
    path: "/nasil-oynanir",
    nav: "Nasıl Oynanır",
    title: "Nasıl Oynanır? Kurallar ve Puanlama | Lazer Game Kayseri",
    description:
      "Lazer tag nasıl oynanır? İki katlı, labirentli blacklight salonlarda iki takım ya da herkes tek. Göğüse isabet 200, sırta 100, silaha 50 puan. Vurulan oyuncunun ışıkları 7 saniye söner.",
    scripts: ["scoring.js"],
    card: { title: "Nasıl Oynanır?", desc: "Kurallar, oyun modları, puanlama ve salonlar" },
  },
  {
    file: "seanslar.html",
    path: "/seanslar",
    nav: "Seanslar",
    title: "Seanslar: 20, 30 ve 40 Dakika | Lazer Game Kayseri",
    description:
      "Kayseri lazer tag seansları: 20, 30 ve 40 dakika. Bir oyunda 3 ila 24 kişi, 7 yaş ve üzeri herkes oynayabilir. Rezervasyon için {{PHONE}}.",
    card: { title: "Seanslar", desc: "20, 30 ve 40 dakikalık seanslar" },
  },
  {
    file: "etkinlikler.html",
    path: "/etkinlikler",
    nav: "Etkinlikler",
    title: "Doğum Günü, Okul ve Şirket Etkinlikleri | Lazer Game Kayseri",
    description:
      "Kayseri'de doğum günü, okul gezisi, şirket etkinliği ve arkadaş grupları için lazer tag. İki katlı, labirentli 3 salon; bir oyunda 3–24 kişi, 7 yaş ve üzeri.",
  },
  {
    file: "dogum-gunu.html",
    path: "/dogum-gunu",
    nav: "Doğum Günü",
    inNav: false,
    parent: "etkinlikler.html",
    faq: "dogum-gunu",
    title: "Kayseri'de Doğum Günü: Lazer Tag Partisi | Lazer Game Kayseri",
    description:
      "Kayseri'de doğum günü için lazer tag: Türkiye'nin ilk lazer tag'i, iki katlı labirentli 3 blacklight salon. 3–24 kişi, 20/30/40 dk, 7 yaş ve üzeri.",
    card: { title: "Doğum günü", desc: "Çocuk, genç ya da yetişkin: yaşa ve grup büyüklüğüne göre parti planı" },
  },
  {
    file: "okul-gezisi.html",
    path: "/okul-gezisi",
    nav: "Okul Gezisi",
    inNav: false,
    parent: "etkinlikler.html",
    faq: "okul-gezisi",
    title: "Okul Gezisi ve Sınıf Etkinliği: Kayseri'de Lazer Tag | Lazer Game",
    description:
      "Kayseri'de okul gezisi, sınıf etkinliği ve mezuniyet için lazer tag: takım çalışması, strateji, ekran dışı eğlence. 3 salon, 7 yaş ve üzeri, {{HOURS_LOWER}}.",
    card: { title: "Okul gezisi", desc: "Sınıf etkinliği, mezuniyet ve yıl sonu: öğretmenler için planlama rehberi", badge: "Özel fırsatlar" },
    info: { dt: "Öğretmen", dd: "Her sınıf için 1 öğretmen ücretsiz" },
  },
  {
    file: "sirket-etkinligi.html",
    path: "/sirket-etkinligi",
    nav: "Şirket Etkinliği",
    inNav: false,
    parent: "etkinlikler.html",
    faq: "sirket-etkinligi",
    title: "Şirket Etkinliği ve Team Building: Kayseri'de Lazer Tag | Lazer Game",
    description:
      "Kayseri'de şirket etkinliği ve team building için lazer tag: iki katlı labirentte strateji, departmanlar arası turnuva, mesai sonrası her gün 23:00'e kadar. 3–24 kişi.",
    card: { title: "Şirket etkinliği", desc: "Team building, departmanlar arası turnuva, mesai sonrası etkinlik", badge: "Özel fırsatlar" },
  },
  {
    file: "kayseride-hafta-sonu-ne-yapilir.html",
    path: "/kayseride-hafta-sonu-ne-yapilir",
    nav: "Kayseri'de Hafta Sonu",
    inNav: false,
    faq: "hafta-sonu",
    title: "Kayseri'de Hafta Sonu Ne Yapılır? Eğlence ve Aktivite Rehberi",
    description:
      "Kayseri'de hafta sonu için fikirler: kapalı alan eğlenceleri, arkadaş ve aile aktiviteleri, akşam planları, yağmurlu ve kış günleri, örnek hafta sonu planları.",
    card: { title: "Kayseri'de hafta sonu", desc: "Arkadaşlarla, aileyle, yağmurlu ya da kış günü: hafta sonu rehberi" },
  },
  {
    file: "ps5-loca.html",
    path: "/ps5-loca",
    nav: "PS5 Loca",
    title: "PS5 Loca ve Kafe | Lazer Game Kayseri",
    description: "Lazer Game Kayseri'de PS5 locaları ve atıştırmalık, içecek satılan kafe köşesi. Maçtan sonra oyuna devam.",
    when: (cfg) => cfg.ps5Goster,
  },
  {
    file: "galeri.html",
    path: "/galeri",
    nav: "Galeri",
    title: "Galeri | Lazer Game Kayseri",
    description: "Lazer Game Kayseri arenalarından fotoğraflar: ışıklı labirentler, sis ve lazer.",
    when: (cfg, ctx) => cfg.galeriGoster && ctx.photos.length > 0,
  },
  {
    file: "sss.html",
    path: "/sss",
    nav: "SSS",
    title: "Sık Sorulan Sorular | Lazer Game Kayseri",
    description:
      "Lazer tag hakkında merak edilenler: kaç kişi oynar, kaç yaşından itibaren oynanır, kaç salon var, ne giyilir, puanlama, seanslar ve rezervasyon.",
    faq: "sss",
  },
  {
    file: "iletisim.html",
    path: "/iletisim",
    nav: "İletişim",
    title: "İletişim ve Konum | Lazer Game Kayseri",
    description:
      "Lazer Game Kayseri: {{ADDRESS_FULL}}. {{HOURS_TEXT}}. Telefon: {{PHONE}}.",
    card: { title: "İletişim ve konum", desc: "Adres, harita, çalışma saatleri" },
  },
];
