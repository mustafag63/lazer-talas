// Sayfa listesi. Sıra = menü sırası.
// file: src/pages/ içindeki içerik dosyası ve dist/ çıktısı
// path: menü linki ve canonical (Vercel cleanUrls ile .html'siz)
// when: sayfa hangi koşulda üretilir (yoksa her zaman)
export default [
  {
    file: "index.html",
    path: "/",
    nav: "Ana Sayfa",
    title: "Lazer Game Kayseri | Kayseri'de Lazer Tag Arenası",
    description:
      "Kayseri'de 2012'den beri lazer tag. Blacklight ışıklı labirent arenalar, müzik ve sis eşliğinde; 20, 30 ve 40 dakikalık seanslar, doğum günü ve şirket etkinlikleri. {{HOURS_TEXT}}.",
    scripts: ["beams.js"],
  },
  {
    file: "nasil-oynanir.html",
    path: "/nasil-oynanir",
    nav: "Nasıl Oynanır",
    title: "Nasıl Oynanır? Kurallar ve Puanlama | Lazer Game Kayseri",
    description:
      "Lazer tag nasıl oynanır? Blacklight ışıklı arenalarda iki takım ya da herkes tek. Göğüse isabet 200, sırta 100, silaha 50 puan. Vurulan oyuncunun ışıkları 7 saniye söner.",
    scripts: ["scoring.js"],
  },
  {
    file: "seanslar.html",
    path: "/seanslar",
    nav: "Seanslar",
    title: "Seanslar: 20, 30 ve 40 Dakika | Lazer Game Kayseri",
    description:
      "Kayseri lazer tag seansları: 20, 30 ve 40 dakika. Aynı anda 3 ila 24 kişi oynayabilir. Rezervasyon için {{PHONE}}.",
  },
  {
    file: "etkinlikler.html",
    path: "/etkinlikler",
    nav: "Etkinlikler",
    title: "Doğum Günü, Okul ve Şirket Etkinlikleri | Lazer Game Kayseri",
    description:
      "Kayseri'de doğum günü, okul gezisi, şirket etkinliği ve arkadaş grupları için lazer tag. 3 ila 24 kişilik gruplar, 7'den 70'e herkes.",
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
      "Lazer tag hakkında merak edilenler: kaç kişi oynar, yaş sınırı, ne giyilir, puanlama, seans süreleri ve rezervasyon.",
    faq: true,
  },
  {
    file: "iletisim.html",
    path: "/iletisim",
    nav: "İletişim",
    title: "İletişim ve Konum | Lazer Game Kayseri",
    description:
      "Lazer Game Kayseri: {{ADDRESS_FULL}}. {{HOURS_TEXT}}. Telefon: {{PHONE}}.",
  },
];
