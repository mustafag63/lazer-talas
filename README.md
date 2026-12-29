# Lazer Game Kayseri — web sitesi

Çok sayfalı, statik tanıtım sitesi. HTML + CSS + vanilla JS; framework yok.
Değişen bütün bilgiler `config.js` içinde. Küçük bir build adımı (`build.mjs`, bağımlılıksız Node)
ortak parçalardan (header, footer) ve sayfa içeriklerinden **tam statik HTML sayfaları** üretir.
İçerik, menü, JSON-LD, canonical ve OG etiketleri doğrudan HTML'de; hiçbiri sonradan JS ile basılmaz.

## Sayfalar

| Dosya | Adres | Not |
|---|---|---|
| index.html | `/` | Hero (lazer animasyonu), tanıtım, öne çıkanlar, sayfa listesi |
| nasil-oynanir.html | `/nasil-oynanir` | Adımlar, oyun modları, puanlama animasyonu |
| seanslar.html | `/seanslar` | 20/30/40 dk kartları |
| etkinlikler.html | `/etkinlikler` | Doğum günü, okul, şirket, arkadaş grupları |
| ps5-loca.html | `/ps5-loca` | `ps5Goster: false` ise üretilmez |
| galeri.html | `/galeri` | Sadece `galeriGoster: true` **ve** fotoğraf varsa üretilir |
| sss.html | `/sss` | FAQPage JSON-LD sadece burada |
| iletisim.html | `/iletisim` | Adres, saatler, harita, iletişim kanalları |
| 404.html | — | Bulunamayan adresler için (noindex) |

Vercel'de `cleanUrls` açık: `seanslar.html` dosyası `/seanslar` adresinden sunulur;
menü linkleri, canonical ve sitemap de bu adresleri kullanır.

## Bilgileri güncellemek

1. `config.js` dosyasını açın, ilgili alanı değiştirin (her alanın yanında açıklama var).
2. Değişikliği GitHub'a gönderin; Vercel siteyi kendisi yeniden derler.
   Yerelde görmek için: `npm run dev` → http://localhost:3000

| Ne değişti? | config.js'te |
|---|---|
| Domain alındı | `siteUrl: "https://www.alanadi.com"` |
| Fiyatlar belli oldu | `fiyatlar: { 20: 350, 30: 450, 40: 550 }` → kartta "₺350 / kişi". `null` olan kartta fiyat alanı hiç görünmez |
| Telefon | `telefon` (tüm "Hemen Ara" butonları ve tel: linkleri buradan) |
| WhatsApp | `whatsapp` (boş `""` yaparsanız WhatsApp butonları hiç görünmez) |
| Adres | `adres` (tarif, mahalle, sokak, posta kodu, ilçe, il) |
| Harita | `haritaEmbed` ve `haritaLinki` (aşağıya bakın) |
| Çalışma saatleri | `calismaSaatleri` |
| Google yorum linki | `googleYorumLinki` (hero'daki rozet buraya gider; boşken tıklanmaz) |
| Harita koordinatları | `konum` (JSON-LD `geo`) |
| PS5 Loca sayfası | `ps5Goster: false` → sayfa, menü linki ve sitemap kaydı kalkar |
| Galeri | `galeriGoster`, `galeriAlt` |

> **Domain alınca `siteUrl`'i güncellemeyi unutmayın.** canonical, `og:url`, `og:image`,
> JSON-LD linkleri, `sitemap.xml` ve `robots.txt` buradan üretilir. Boşken Vercel'in verdiği
> `proje-adi.vercel.app` adresi kullanılır (yerelde boşsa sitemap üretilmez).

**Adres** sitenin her yerinde (sarı bant, footer, iletişim, SSS, JSON-LD) Google İşletme Profili ile
birebir aynı yazılır: "Teknopark yanı, Yıldırım Beyazıt, Aşık Veysel Blv. No:69, 38140 Melikgazi/Kayseri".
Parçaları `config.js` > `adres` içinde.

**Harita:** `haritaEmbed` işletme kaydının "Harita yerleştir" linki, `haritaLinki` ise "Yol tarifi al"
butonunun açtığı Google Haritalar linki (JSON-LD `hasMap` de bu).

## Fotoğraf eklemek (galeri)

1. Fotoğrafları `assets/gallery/` klasörüne koyun (jpg/png, büyük boyut sorun değil).
2. `npm install` (ilk seferde, sharp'ı kurar) ve `npm run images` çalıştırın.
   800 ve 1600 px WebP + JPEG sürümleri `assets/gallery/opt/` içine üretilir.
3. `config.js` > `galeriAlt` içine her fotoğraf için kısa bir açıklama yazın:
   `"arena-1.jpg": "Mor ışıklı labirent arenada iki oyuncu"`
4. Build'de galeri sayfası kendiliğinden üretilir; menüye ve sitemap'e eklenir.

## Logoyu değiştirmek

`assets/brand/logo-kaynak.jpg` dosyasını yenisiyle değiştirip şunları çalıştırın:

```
npm run images   # oval header logosu, favicon.ico, apple-touch-icon, PWA ikonları
npm run og       # assets/og-image.jpg (1200×630, Chrome gerekir)
```

## Vercel'e deploy

Kod GitHub'da: https://github.com/mustafag63/lazer-talas (`main` branch). `dist/` repoya girmez, Vercel kendisi build eder.

**Repoyu Vercel'e bağlamak (bir kez):**
1. vercel.com'da GitHub hesabınızla giriş yapın.
2. *Add New… > Project* → *Import Git Repository* → `mustafag63/lazer-talas` → *Import*.
   (Repo listede yoksa *Adjust GitHub App Permissions* ile Vercel'e bu repoya erişim verin.)
3. Ayarlara dokunmayın: Framework Preset "Other" kalabilir; build komutu (`npm run build`),
   çıktı klasörü (`dist`) ve temiz URL'ler `vercel.json`'dan okunur. *Deploy*'a basın.
4. Bundan sonra `main`'e her push otomatik yayına çıkar; diğer branch'ler önizleme adresi alır.

**CLI ile:** `npm i -g vercel` → proje klasöründe `vercel` (önizleme) ve `vercel --prod` (yayın).

**Domain:** Vercel > Project > Settings > Domains'ten alan adını ekleyin, DNS kayıtlarını girin,
ardından `config.js`'te `siteUrl`'i güncelleyip tekrar push edin. Sonra Google Search Console'a
`https://alanadi.com/sitemap.xml` adresini gönderin.

## Dosya yapısı

```
config.js              Tüm değişken bilgiler
src/layout.html        Ortak iskelet: head, header (logo, menü), footer, mobil arama butonu
src/pages.mjs          Sayfa listesi: title, description, menü etiketi, üretim koşulu
src/pages/*.html       Sayfa içerikleri
src/style.css          Stiller → dist/css/style.<hash>.css
js/main.js             Mobil menü, scroll-reveal, sabit arama butonu, animasyon duraklatma
js/beams.js            Ana sayfa hero'su: lazer ışınları (canvas)
js/scoring.js          Nasıl Oynanır: puanlama animasyonu (SVG)
fonts/                 Big Shoulders Display + Figtree (kendi sunucumuzdan, Türkçe karakterli)
assets/brand/          Logo kaynağı ve türevleri (oval, yatay, kare)
assets/icons/          favicon.ico (16/32 "LG" oval), apple-touch-icon, 192/512 ikonlar
assets/gallery/        Galeri fotoğrafları (opt/ altı otomatik üretilir)
assets/og-image.jpg    Paylaşım görseli
scripts/               images.mjs (sharp), og.mjs (Chrome), serve.mjs (önizleme)
build.mjs              config + src → dist/
dist/                  Yayına çıkan çıktı (repoya eklenmez)
```

Şablonlarda `{{ALAN}}` config'ten gelen değerlerdir. `{{#if PS5}}…{{/if}}` gibi bloklar
koşula göre çıkar. `{{PAGE_HEAD:üst başlık|başlık|açıklama}}` alt sayfa başlığını
(akan lazer çizgisiyle) üretir.

## Verilen kararlar

- **Ortak parçalar için build:** header ve footer 8 sayfada elle tekrarlanmıyor. Tek bir
  `layout.html`'den üretiliyor; telefon ya da menü değişince tek yer düzeltiliyor. Çıktı yine tam statik HTML.
- **Rezervasyonda telefon öncelikli:** ana buton her yerde "Hemen Ara: 0552 112 00 38", mobilde altta sabit.
  WhatsApp ikincil, daha sade stilde. Mobil header'da sadece logo ve menü butonu var.
- **Masaüstü header iki satır:** üstte logo, Google puanı ve butonlar; altta sekme şeklinde menü.
  Aktif sayfa sarı alt çizgiyle belli. Mobilde hamburger menü tam ekran açılıyor ve Esc ile kapanıyor.
  JS çalışmazsa menü açık bir liste olarak görünüyor.
- **Oval logo:** logo sarı zeminle genişletilmiş 8:5'lik ayrı bir görselden geliyor. Elips maske
  yazının köşelerini kesmiyor, etrafında ince ve hafif bir sarı parıltı var. Header tam genişlikte:
  logo en solda, butonlar en sağda.
- **Favicon:** 16 ve 32 px'de logo yazısı okunmadığı için sadeleştirilmiş sarı oval + "LG" kullanılıyor.
  48 px ve üstünde (apple-touch, 192, 512) tam oval logo, kare tuvale en az boşlukla sığdırılmış.
  "LG" yazısı macOS'taki Impact fontuyla çiziliyor; `npm run images` başka sistemde çalışırsa benzer bir kalın fonta düşer.
- **Blacklight:** zeminler simsiyah değil, çok koyu morumsu (`--bg: #100c1a`). Hero'nun sağında mor sis ve
  daha belirgin ışınlar var; yazının olduğu sol taraf koyulaştırılarak okunurluk korunuyor.
- **Puanlama animasyonu** gerçek ekipmana göre çizildi: yeleğin önünde 4 köşede 4 oval sensör, sırtın
  ortasında aşağıya yakın 1 sensör, silahta tetiğin önünde yan boyunca uzanan sensör. Atışlar yeşil lazer.
  "Vuruldu" anında yeleğin ışıkları söner, 7'den hızlandırılmış geri sayım gösterilir.
- **Puanlama metni:** "Vurulan oyuncunun ışıkları 7 saniye söner." Animasyondaki 7 saniyelik
  geri sayım gösterim için hızlandırılmış (yaklaşık 3 sn).
- **Animasyonlar:** hero'da masaüstünde 6 ışın ve 30 fps, mobilde 3 ışın ve 20 fps. Alt sayfa
  başlıklarında yavaş akan ince lazer çizgisi, butonlarda hover'da hafif parıltı var. Hepsi sekme arka
  plandayken ya da ekran dışındayken duruyor. `prefers-reduced-motion` açıksa animasyon yok;
  puanlama üç bölgeyi puanlarıyla sabit gösteriyor.
- **Google puanı** sadece görünür rozet olarak gösteriliyor. JSON-LD'ye `aggregateRating` eklenmedi:
  Google, işletmenin kendi sitesinde işaretlediği kendi yorumlarını yok sayıyor.
- **Ölçüm** (yerel, Lighthouse mobil): 6 sayfada Performans 99, İletişim'de 93. Erişilebilirlik,
  Best Practices ve SEO her sayfada 100. İletişim'deki fark Google Haritalar iframe'inin kendi
  JavaScript'inden geliyor (TBT ~300 ms).
