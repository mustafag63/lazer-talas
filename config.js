// ─────────────────────────────────────────────────────────────
//  Lazer Game Kayseri — site ayarları
//  Değişen her bilgi burada. Düzenledikten sonra `npm run release`
//  ve zip'i cPanel'e yükleyin (README > Siteyi güncelleme).
// ─────────────────────────────────────────────────────────────

export default {
  // Sitenin adresi (www'siz, sonda / olmadan). canonical, sitemap.xml, OG, JSON-LD
  // ve .htaccess yönlendirmeleri buradan üretilir.
  siteUrl: "https://lazergamekayseri.com.tr",

  ad: "Lazer Game Kayseri",
  kurulusYili: 2012,
  kurulusTarihi: "2012-06-01", // JSON-LD foundingDate

  // ── Salonlar ──
  // Üçü de iki katlı, labirentli, blacklight ışıklı; müzik ve sis efektli.
  // Salonlara isim verilirse buradan değiştirin (ana sayfadaki "Salonlarımız" kartları).
  salonlar: [{ ad: "Salon 1" }, { ad: "Salon 2" }, { ad: "Salon 3" }],

  // ── İletişim ──
  // Rezervasyonda telefon öncelikli: ana buton her yerde "Hemen Ara".
  telefon: "0552 112 00 38",
  // WhatsApp ikincil kanal. "" yaparsanız WhatsApp butonları hiç görünmez.
  whatsapp: "https://wa.me/905521120038",
  // WhatsApp açılınca hazır gelecek mesaj. İstemezseniz "" yapın.
  whatsappMesaj: "Merhaba, rezervasyon yapmak istiyorum.",
  instagram: "https://www.instagram.com/lazergame38/",
  facebook: "https://www.facebook.com/lazergame/",

  // ── Google puanı ──
  google: { puan: "4,4", yorumSayisi: 636 },
  // Hero'daki Google rozeti bu linke gider (yeni sekmede). Boşken rozet tıklanmaz.
  googleYorumLinki: "https://g.page/r/CU3mNjQmn_OeEBM/review",

  // ── Seans fiyatları (kişi başı, TL) ──
  // Sadece rakam yazın: 350 → kartta "₺350 / kişi".
  // null → kartta fiyatla ilgili hiçbir şey yazmaz.
  fiyatlar: {
    20: null,
    30: null,
    40: null,
  },

  // ── Adres ──
  // Sitede her yerde şu sırayla tek satır yazılır (Google İşletme Profili ile birebir):
  // "Teknopark yanı, Yıldırım Beyazıt, Aşık Veysel Blv. No:69, 38140 Melikgazi/Kayseri"
  adres: {
    tarif: "Teknopark yanı",
    mahalle: "Yıldırım Beyazıt",
    sokak: "Aşık Veysel Blv. No:69",
    postaKodu: "38140",
    ilce: "Melikgazi",
    il: "Kayseri",
  },

  // Harita (iletişim sayfasındaki iframe): Google Haritalar > işletme > Paylaş >
  // Harita yerleştir > iframe kodundaki src="..." değeri
  haritaEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.204187961247!2d35.53169559999999!3d38.7131208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152b156c8c857739%3A0x9ef39f263436e64d!2sLazer%20Game%20Kayseri!5e0!3m2!1str!2str!4v1798555892691!5m2!1str!2str",
  // "Yol tarifi al" butonu ve JSON-LD hasMap
  haritaLinki: "https://maps.google.com/?cid=11453673263766890061",
  // JSON-LD "geo" koordinatları
  konum: { enlem: 38.7131208, boylam: 35.5316956 },

  // ── Çalışma saatleri ──
  // Gün kodları: Mo Tu We Th Fr Sa Su. Birden çok satır olabilir:
  //   { etiket: "Hafta içi", gunler: ["Mo","Tu","We","Th","Fr"], acilis: "12:00", kapanis: "23:00" },
  calismaSaatleri: [
    { etiket: "Her gün", gunler: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], acilis: "12:00", kapanis: "23:00" },
  ],

  // ── Sayfalar ──
  ps5Goster: true,     // false → PS5 Loca sayfası üretilmez, menüden ve sitemap'ten çıkar

  // Galeri sayfası sadece galeriGoster true VE assets/gallery/ içinde fotoğraf
  // varsa üretilir. Fotoğraf ekleyip `npm run images` çalıştırınca kendiliğinden gelir.
  galeriGoster: true,
  // Fotoğrafların alt metinleri (erişilebilirlik ve SEO için). Dosya adı: açıklama
  //   "arena-1.jpg": "Mor ışıklı labirent arenada iki oyuncu",
  galeriAlt: {},
};
