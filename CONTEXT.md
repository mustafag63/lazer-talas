# CONTEXT.md — Lazer Game Kayseri web sitesi

Bu dosya, projeye sonradan dönen birinin (ya da bir yapay zekâ asistanının) nerede kalındığını hızlıca anlaması için tutulur. Şifre, token veya hesap bilgisi **içermez**; repo herkese açık.

Son güncelleme: 30 Aralık 2026

---

## 1. İşletme bilgileri (sitede kullanılan, doğrulanmış)

| Alan | Değer |
|---|---|
| Ad | Lazer Game Kayseri |
| Kuruluş | 1 Haziran 2012 |
| Adres | Teknopark yanı, Yıldırım Beyazıt, Aşık Veysel Blv. No:69, 38140 Melikgazi/Kayseri |
| Koordinat | 38.7131208, 35.5316956 |
| Çalışma saatleri | Her gün 12:00–23:00 |
| Telefon (rezervasyonda öncelikli) | 0552 112 00 38 |
| WhatsApp (ikinci kanal, mesajlara bakılıyor) | https://wa.me/905521120038 |
| Instagram | https://www.instagram.com/lazergame38/ |
| Facebook | https://www.facebook.com/lazergame/ |
| Google yorum linki | https://g.page/r/CU3mNjQmn_OeEBM/review |
| Google Haritalar (işletme kaydı) | https://maps.google.com/?cid=11453673263766890061 |

**Oyun bilgileri**
- Seanslar: 20, 30, 40 dakika. Fiyat **kişi başı**; fiyatlar henüz siteye girilmedi (config.js'te `null`).
- Konumlandırma: **"Türkiye'nin ilk lazer tag'i"** (işletme sahibi onayladı; belge işletme sahibinde). "En büyük", "en iyi" gibi ölçülemeyen üstünlük ifadeleri kullanılmaz.
- **3 salon**; üçü de blacklight, **iki katlı, labirentli**, müzik ve sis efektli. Salonların özel adı yok (config.js'te "Salon 1/2/3").
- Yaş: **7 yaş ve üzeri**. Üst yaş sınırı yok ("7'den 70'e" yazılmaz). Boy/kilo sınırı yazılmaz.
- Bir oyunda en az 3, en fazla 24 kişi.
- Oyun modları: iki takım ya da herkes tek (herkes herkese karşı).
- Puanlama: göğüs (yeleğin önünde 4 köşede 4 oval sensör) **200**, sırt (ortada, aşağıya yakın, büyük dikdörtgen sensör) **100**, silah (tetiğin önünde, sağ yan boyunca sensör) **50**.
- Vuruş efekti: silahtan **yeşil lazer**. Vurulan oyuncunun ışıkları **7 saniye** söner.
- Arena: tamamen karanlık değil, loş **blacklight** ışığı; müzik ve sis var.
- Ek hizmetler: PS5 locaları (sitede gösteriliyor ama `ps5Goster` ile gizlenebilir), atıştırmalık/içecek satılan kafe köşesi.
- Ekipman/ortam: ekipmanlar her oyun öncesi kontrol ediliyor, sorun olursa anında değiştirilip telafi ediliyor; mekân klimalı ve havalandırmalı.
- Gruplar: 24 kişiyi geçen gruplar (ör. kalabalık sınıflar) gruplara ayrılıp **sırayla** oynar. Grupların aynı anda farklı salonlarda oynayıp oynayamayacağı **bilinmiyor** → sitede "planlama için arayın".
- Aynı gün birden fazla grup: kesin söz verilmez → "3 salonumuz sayesinde planlama yapabiliyoruz; tarih ve saat için bizi arayın".
- Şehir dışından mezuniyet grupları da geliyor (gerçek bir Google yorumuna dayanıyor; isim verilmeden kullanılır).
- Hafta sonları yoğunluk **olabilir** → önceden aramak öneriliyor.
- **Okul grupları:** her sınıf için **1 öğretmen ücretsiz**. Okullara özel fırsatlar ve indirimler var.
- **Şirketler:** şirkete özel etkinlik formatı (sitede örnek olarak sadece: turnuva, takım düzeni, seans planı) ve özel indirimler var.
- İndirim oranı, tutarı ve detayı **bilinmiyor** → rakam ya da yüzde yazılmaz; "detaylar / teklif için bizi arayın".

**Önemli içerik kararları**
- Site normal açık bir işletme gibi görünür. "Talas", "yakında", "yeni mekân", "geçici kapalı" ifadeleri **kullanılmaz** (Google profilinde hâlâ "geçici kapalı" olsa da).
- Seans kartlarında fiyat yoksa fiyatla ilgili **hiçbir** yazı çıkmaz ("DM'den yazın" vb. yok).
- Sahte müşteri yorumu yazılmaz; sadece Google puanı rozeti + yorum linki.
- Tasarım: koyu, blacklight morumsu zemin, logodaki sarı vurgu rengi; "yapay zekâ yapmış" görünümünden kaçınılır.
- **Bilinmeyen konular uydurulmaz:** fiyat, paket içeriği (pasta, süsleme, ikram, hediye), indirim oranı/tutarı, kampanya, kurumsal fatura, kapasite rakamı. Bunlarda metin: "Detaylar ve size özel planlama için bizi arayın: 0552 112 00 38". Pasta/dışarıdan yiyecek → "arayın". Arenada fotoğraf/video → "çekim için uygun zamanı rezervasyonda konuşalım".
- "Türkiye'nin ilk" ifadesi sayfa başına en fazla 1–2 kez; HTML'de ilk kullanımın yanında `<!-- KONTROL: "Türkiye'nin ilk" iddiası, belge işletme sahibinde -->` yorumu var.

---

## 2. Teknik yapı

- **Repo:** https://github.com/mustafag63/lazer-talas (herkese açık), yerel klasör `lazer-web/`
- **Yapı:** Statik HTML + CSS + vanilla JS. `src/layout.html` (ortak header/footer) + `src/pages/*.html` → `build.mjs` ile `dist/` üretilir. Her sayfa tam statik HTML (SEO için).
- **Sayfalar (menüde):** `/` · `/nasil-oynanir` · `/seanslar` · `/etkinlikler` · `/ps5-loca` · `/sss` · `/iletisim` · `/404.html`. Galeri sayfası `assets/gallery/` boşken üretilmez.
- **İçerik sayfaları (30.12.2026, menüde sekme değil; Etkinlikler kartlarından, ana sayfa "Kimler için?"den ve footer'daki "Etkinlikler ve rehber" sütunundan linkli):**
  - `/dogum-gunu`: Kayseri doğum günü mekanı, çocuk/genç/yetişkin doğum günü, sürpriz doğum günü
  - `/okul-gezisi`: okul gezisi, sınıf etkinliği, mezuniyet, yıl sonu, karne ("Her sınıf için 1 öğretmen ücretsiz" Kısaca kutusunda, bilgi kartlarında, planlama rehberinde ve SSS'de; okullara özel fırsatlar ve indirimler)
  - `/sirket-etkinligi`: şirket etkinliği, team building, departmanlar arası turnuva, mesai sonrası; "Şirketlere özel format ve indirimler" bölümü
  - `/kayseride-hafta-sonu-ne-yapilir`: rehber (kapalı alan, arkadaş, aile, akşam, kış/yağmur; Erciyes, Kale ve tarihi çarşı, Sultan Sazlığı, Kapadokya genel tanıtım; örnek planlar)
  - Her birinde: "Kısaca" özet kutusu (yapay zekâların ve rehberlerin alıntılayacağı kısım), bilgi kartları (3 salon, ortam, 3–24 kişi, 20/30/40 dk, 7 yaş ve üzeri, saatler, adres, telefon), soru başlıklı H2/H3'ler, sayfaya özel SSS + FAQPage, ilgili sayfalar, "Hemen Ara" + WhatsApp.
  - Hafta sonu rehberindeki genel Kayseri bilgileri HTML'de `<!-- KONTROL: işletme sahibi doğrulasın -->` ile işaretli.
- Etkinlikler sayfasında okul ve şirket kartlarında "Özel fırsatlar" etiketi; ana sayfa "Kimler için?"de okul linkinin altında "Her sınıf için 1 öğretmen ücretsiz".
- **Ana sayfa:** hero alt metni "Türkiye'nin ilk lazer tag'i, 2012'den beri Kayseri'de…", "Salonlarımız" (config `salonlar`: Salon 1/2/3 kartları + ortak özellik şeridi), "Kimler için?" (Doğum günü · Okul gezisi · Şirket etkinliği · Arkadaş grubu · Aile).
- **SSS içeriği:** `src/faq.mjs` (sayfa başına liste). Sayfadaki `<details>` ve FAQPage JSON-LD aynı metinden üretilir.
- **Değişken bilgiler:** hepsi `config.js` içinde (fiyatlar, telefon, whatsapp, adres, harita, saatler, googleYorumLinki, siteUrl, ps5Goster, galeri).
- **Animasyonlar:** `js/beams.js` (ana sayfa lazer ışınları), `js/scoring.js` (Nasıl Oynanır puanlama animasyonu). `prefers-reduced-motion` açıkken durur.
- **SEO:** her sayfada kendi title/description/canonical/OG başlığı ve açıklaması; görünür breadcrumb + BreadcrumbList JSON-LD (ana sayfa ve 404 hariç); `sitemap.xml` (11 sayfa), `robots.txt`.
  - AmusementPark JSON-LD (her sayfada): description ("Türkiye'nin ilk lazer tag'i; … 3 adet iki katlı, labirentli blacklight salon"), adres, saatler, geo, hasMap, `foundingDate` 2012-06-01, `isAccessibleForFree: false`, `audience` (PeopleAudience, `suggestedMinAge: 7`; üst yaş yok), `amenityFeature` (Blacklight arena, İki katlı labirent, Sis efekti, Müzik, Kafe köşesi, PS5 loca — `ps5Goster` kapalıysa PS5 yok).
  - FAQPage: `/sss` ve 4 içerik sayfasında. (Not: Google SSS zengin sonucunu 2023'ten beri sadece resmi/sağlık sitelerinde gösteriyor; işaretleme yine de içerik anlamı için duruyor.)
  - **`/llms.txt`:** yapay zekâ asistanları için düz metin özet (ilk paragraf "Lazer Game Kayseri, 2012'den beri Kayseri'de hizmet veren, Türkiye'nin ilk lazer tag işletmesidir…"), temel bilgiler ve sayfa listesi; config'ten üretilir.
  - Lighthouse mobil (30.12.2026, yerel): 11 sayfada Performans 98–99, Erişilebilirlik/Best Practices/SEO 100.
- **Apache `.htaccess`** (`dist/` içinde): http/www → `https://lazergamekayseri.com.tr` (tek 301), temiz URL (`/seanslar.html` → `/seanslar`), 404 sayfası, gzip, önbellek, güvenlik başlıkları (nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP), dizin listeleme kapalı, nokta dosyaları engelli, `/.well-known/` açık. **HSTS yorum satırında (kapalı).**

---

## 3. Barındırma ve yayınlama

- **Domain:** `lazergamekayseri.com.tr` — Güzel Hosting'den alındı (29.12.2026, bitiş 29.12.2027). Transfer kilidi açık. ⚠️ Otomatik yenileme **kapalı** — açılması önerildi.
- **Hosting:** Güzel Hosting, "TR - Web Hosting Ekonomi-2" (cPanel/gcPanel, sunucu `mt-hyrule.guzelhosting.com`, IP `45.84.189.115`). Belge kökü: `public_html`.
- **DNS:** Güzel Hosting nameserver'ları (ns1/ns2/ns11/ns12.guzelhosting.com); kayıtlar cPanel "Bölge Düzenleyici"de. Ek kayıt: Google Search Console doğrulama TXT'si (silinmemeli).
- **SSL:** Let's Encrypt (cPanel eklentisi), `lazergamekayseri.com.tr` + `www` + `mail`, otomatik yenilenir.
- **E-posta:** domainde e-posta kullanılmıyor (MX/SPF/DKIM kayıtları varsayılan olarak duruyor, dokunulmadı).

**Otomatik deploy neden yok:** Sunucuda FTPS kapalı (AUTH TLS → 500) ve SSH portu kapalı. Şifresiz FTP güvenlik nedeniyle reddedildi. Bu yüzden **elle yükleme** yapılıyor. `deploy.yml` silindi, `deploy` FTP hesabı silindi.

**Siteyi güncelleme adımları**
1. Değişikliği yap, `npm run release` → Masaüstü'ne `lazer-site.zip` üretir (dist içeriği, `.htaccess` dahil).
2. Güzel Hosting müşteri paneli → Hosting Paketlerim → lazergamekayseri.com.tr → Hesabı Yönet → **Dosya Yöneticisi** → `public_html`.
3. **Yükle** → `lazer-site.zip`.
4. Zip'i seç → **Zip Aç** → hedef `/public_html` (aynı isimli dosyaların üzerine yazar).
5. Zip'i sil. `.well-known/` ve `cgi-bin/` klasörlerine dokunma.
6. Kontrol: `http://www.lazergamekayseri.com.tr/seanslar.html` → doğrudan `https://lazergamekayseri.com.tr/seanslar` açılmalı.

Not: Zip eski dosyaları silmez; hash'li eski CSS/JS dosyaları birikebilir, zararsızdır, ara sıra temizlenebilir.

---

## 4. Google, Bing ve diğer platformlar

- **Google Search Console:** alan adı mülkü (`sc-domain:lazergamekayseri.com.tr`) DNS TXT ile doğrulandı; sitemap gönderildi; ana sayfa için dizine ekleme istendi (29.12.2026).
- **Bing Webmaster Tools:** Search Console'dan içe aktarıldı (sitemap dahil). ChatGPT/Copilot aramaları için önemli.
- **Google İşletme Profili:**
  - Ana kategori "Lazer oyun alanı (Centre de laser game)"; ek: Eğlence parkı, Oyun alanı, Video oyun salonu, Eğlence merkezi.
  - Açıklama güncellendi (rezervasyon cümlesi telefon öncelikli).
  - Kuruluş tarihi 1 Haziran 2012; web sitesi linki eklendi.
  - Durum: **geçici kapalı** (işletme kararı, dokunulmuyor). "Restoran var" özelliği bilerek bırakıldı.
  - Seanslar "Aktiviteler" bölümüne eklenemedi (rezervasyon linki zorunlu); fiyatlar netleşince eklenebilir.
  - Son 6 ayın 27 yorumuna 29.12.2026'da cevap verildi. Daha eski yorumlar bilerek cevapsız bırakıldı.
- **Yandex Haritalar:** eski adres duruyor (Cırgalan Mh., Kocasinan) — **düzeltilmeyecek** (karar verildi).

---

## 5. Açık işler

- [ ] Birkaç gün sorunsuz çalışınca `.htaccess`'te **HSTS**'i aç (önce Let's Encrypt yenilemesinin çalıştığını kontrol et; README'de adımlar var).
- [ ] Domain **otomatik yenilemesini** aç (ödeme gerektirir, işletme sahibi yapacak).
- [ ] Güzel Hosting müşteri paneli ve cPanel'de **iki adımlı doğrulama (2FA)**.
- [ ] GitHub repo secret'ları `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` silinecek (artık kullanılmıyor).
- [ ] Seans fiyatları belli olunca `config.js` → `fiyatlar` doldurulacak.
- [ ] Gerçek mekân fotoğrafları `assets/gallery/` içine eklenince galeri sayfası kendiliğinden açılır.
- [ ] 1–2 hafta sonra Search Console verileriyle SEO incelemesi (search-seo-skills).
- [ ] Yeni içerik sayfaları yayına alınınca Search Console'da sitemap'i yeniden gönder, 4 yeni sayfa için dizine ekleme iste; Bing'de de sitemap'i yenile.
- [ ] HTML'deki `KONTROL` yorumlarını işletme sahibi doğrulasın: "Türkiye'nin ilk" (6 sayfa) ve hafta sonu rehberindeki Kayseri genel bilgileri (Erciyes, Kale/tarihi çarşı, Sultan Sazlığı, Kapadokya, iklim).
- [ ] Salonlara isim verilirse `config.js` → `salonlar`.
- [ ] Taşınma olursa (Talas): Google profili adresi, site `config.js` adresi, JSON-LD ve harita aynı gün güncellenmeli; "geçici kapalı" kaldırılıp saatler girilmeli.
