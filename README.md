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
| dogum-gunu.html | `/dogum-gunu` | Doğum günü rehberi (menüde değil, Etkinlikler'den linkli) |
| okul-gezisi.html | `/okul-gezisi` | Okul gezisi ve sınıf etkinliği rehberi |
| sirket-etkinligi.html | `/sirket-etkinligi` | Şirket etkinliği ve team building rehberi |
| kayseride-hafta-sonu-ne-yapilir.html | `/kayseride-hafta-sonu-ne-yapilir` | Kayseri'de hafta sonu rehberi |
| 404.html | — | Bulunamayan adresler için (noindex) |

Ayrıca `llms.txt` (yapay zekâ asistanları için düz metin özet) build'de config'ten üretilir.
SSS'ler `src/faq.mjs` içinde: sayfadaki liste ve FAQPage JSON-LD aynı metinden çıkar.
İşletme bilgilerinin doğrulanmış listesi ve içerik kuralları `CONTEXT.md`'de.

Site Güzel Hosting'de (cPanel, Apache) yayında: https://lazergamekayseri.com.tr
Build'in ürettiği `dist/.htaccess` temiz URL'leri sağlar: `seanslar.html` dosyası `/seanslar`
adresinden sunulur, `/seanslar.html` yazılırsa `/seanslar`'a yönlendirilir. Menü linkleri,
canonical ve sitemap de bu adresleri kullanır.

## Bilgileri güncellemek

1. `config.js` dosyasını açın, ilgili alanı değiştirin (her alanın yanında açıklama var).
2. `npm run release` → zip'i cPanel'e yükleyin ("Siteyi güncelleme" bölümüne bakın). Kodu GitHub'a da push'layın.
   Yerelde görmek için: `npm run dev` → http://localhost:3000

| Ne değişti? | config.js'te |
|---|---|
| Alan adı değişti | `siteUrl: "https://lazergamekayseri.com.tr"` (www'siz, sonda `/` yok) |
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
| Salon isimleri | `salonlar` (ana sayfadaki "Salonlarımız" kartları) |

> `siteUrl`'den üretilenler: canonical, `og:url`, `og:image`, JSON-LD linkleri, `sitemap.xml`,
> `robots.txt` ve `.htaccess`'teki www/https yönlendirmelerinin hedefi.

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

## Siteyi güncelleme (Güzel Hosting, cPanel)

Site https://lazergamekayseri.com.tr adresinde, Güzel Hosting'de (cPanel, Apache) yayında ve
cPanel Dosya Yöneticisi'nden elle yüklenir. Otomatik deploy yok. Kod GitHub'da:
https://github.com/mustafag63/lazer-talas (`main`); `dist/` repoya girmez.

1. Proje klasöründe `npm run release` çalıştırın. Build alınır, `dist/` klasörünün **içeriği**
   Masaüstü'ne `lazer-site.zip` olarak paketlenir. `.htaccess` dahildir; `.DS_Store` gibi
   gereksiz dosyalar alınmaz. Varsa eski zip silinip yenisi oluşturulur.
2. cPanel → *Dosya Yöneticisi* → `public_html` klasörüne girin.
3. Üstten *Yükle* (Upload) → `lazer-site.zip`'i seçin, yükleme bitince geri dönün.
4. `lazer-site.zip`'e sağ tıklayın → *Extract* (Çıkart) → hedef `/public_html` olmalı →
   *Extract Files*. Aynı adlı dosyaların üzerine yazılır.
5. `lazer-site.zip`'i `public_html`'den silin.
6. Tarayıcıda siteyi açıp kontrol edin. Eski hâli görünürse sayfayı yenileyin: HTML önbelleğe alınmaz,
   CSS/JS adları her değişiklikte farklı olduğu için yenisi gelir.

> **İlk yüklemede:** `public_html`'de hosting'in koyduğu `index.php` / `default.html` gibi bir
> karşılama sayfası varsa silin, yoksa ana sayfada o açılabilir. `.htaccess`'i görmek için
> Dosya Yöneticisi → *Ayarlar* → *Gizli dosyaları göster* işaretli olmalı.
>
> `.well-known/` ve `cgi-bin/` klasörlerine dokunmayın (SSL doğrulaması onları kullanır).
> Zip eski dosyaları silmez; `css/` ve `js/` içinde eski hash'li dosyalar birikir. Zararı yok,
> istenirse adı `index.html`'de geçmeyen eskiler silinebilir.

**Kontrol:** `/seanslar` açılmalı; `/seanslar.html` → `/seanslar`'a gitmeli; `/yok` → 404 sayfası;
`/.htaccess` → 403 (erişim yok).

**SSL / HTTPS:** Let's Encrypt sertifikası kurulu (`lazergamekayseri.com.tr` + `www`, cPanel AutoSSL
yeniler). `.htaccess` `http://`, `http://www.` ve `https://www.` isteklerini tek 301 ile
`https://lazergamekayseri.com.tr`'ye gönderir; `/seanslar.html` gibi eski adresler de tek adımda
`https://lazergamekayseri.com.tr/seanslar`'a gider. `/.well-known/` (SSL yenileme doğrulaması)
yönlendirilmez.

**HSTS şimdilik kapalı.** Site birkaç gün https'te sorunsuz çalışınca açın:
1. `src/htaccess`'te `# Header always set Strict-Transport-Security` satırının başındaki `# ` işaretini kaldırın.
2. `npm run release` → zip'i yükleyin (yukarıdaki adımlar).
3. Kontrol: `curl -sI https://lazergamekayseri.com.tr | grep -i strict` bir satır döndürmeli.

HSTS açıldıktan sonra tarayıcılar 1 yıl boyunca siteye sadece https ile girer. Sertifika süresi
dolar ya da bozulursa site o tarayıcılarda hiç açılmaz, bu yüzden AutoSSL yenilemesinin çalıştığından emin olun.

`dist/.htaccess`'i elle düzenlemeyin: her build'de `src/htaccess`'ten yeniden üretilir.
Hostingde Dosya Yöneticisi'nden yapılan değişiklik de bir sonraki yüklemede üzerine yazılır.

**`.htaccess` ne yapıyor:** www → www'siz 301; temiz URL (iç rewrite + `.html` → 301); 404 sayfası;
fontlar, görseller ve adı hash'li CSS/JS için 1 yıl `immutable` önbellek, HTML için `no-cache`;
gzip sıkıştırma; güvenlik başlıkları (nosniff, X-Frame-Options, Referrer-Policy,
Permissions-Policy, Content-Security-Policy); dizin listeleme kapalı; nokta ile başlayan dosyalara
(.git, .env, .htaccess) erişim yok. `.well-known/` hariç, çünkü SSL doğrulaması onu kullanır.

> **CSP:** site sadece kendi dosyalarını ve Google Haritalar iframe'ini yükleyebilir. Sayfalara
> yeni bir dış servis (ör. analytics, YouTube) eklenirse `src/htaccess`'teki
> Content-Security-Policy satırına o adres eklenmeli, yoksa tarayıcı engeller. Satır içi
> script/style hash'leri build'de otomatik hesaplanır.

> **Görsel önbelleği:** görseller 1 yıl önbellekte tutulduğu için build her görsel linkine
> içeriğinden hesaplanan `?v=…` ekler. Görsel değişince adres de değişir, ziyaretçi yenisini görür.

**Vercel ve otomatik deploy kullanılmıyor.** Eski `vercel.json` ve GitHub Actions workflow'u kaldırıldı.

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
src/htaccess           Apache ayarları şablonu → dist/.htaccess
scripts/               release.mjs (zip), images.mjs (sharp), og.mjs (Chrome), serve.mjs (önizleme)
build.mjs              config + src → dist/ (CSS/JS adları içerik hash'li)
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
  ortasında aşağıya yakın büyük dikdörtgen sensör, silahta tetiğin önünde yan boyunca uzanan sensör. Atışlar yeşil lazer.
  "Vuruldu" anında yelek ve silah sensörleri söner, geri sayım bitince birlikte yanar, 7'den hızlandırılmış geri sayım gösterilir.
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
