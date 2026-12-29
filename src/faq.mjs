// Sık sorulan sorular. Her sayfanın SSS'i buradan gelir; sayfadaki <details> listesi ve
// FAQPage JSON-LD aynı metinden üretilir (ikisi asla birbirinden farklı olmaz).
//   a:    düz metin cevap (JSON-LD'ye bu gider)
//   html: isteğe bağlı, linkli cevap (sayfada bu görünür; içerik a ile aynı olmalı)
// Bilgiler CONTEXT.md'deki doğrulanmış bilgilerle sınırlı. Bilinmeyen konularda telefona yönlendirilir.
export default function faqs(c) {
  const { tel, telLink, waLink, wa, hours, hoursLower, address, ps5, sessionsAnswer, salons } = c;
  const call = `Detaylar ve size özel planlama için bizi arayın: ${tel}.`;
  const callHtml = `Detaylar ve size özel planlama için bizi arayın: ${telLink}.`;
  const link = (href, text) => `<a href="${href}">${text}</a>`;

  // Birden çok sayfada aynı cevap
  const age = {
    q: "Lazer tag kaç yaşından itibaren oynanır?",
    a: "7 yaş ve üzeri herkes oynayabilir. Çocuklar, gençler ve yetişkinler aynı oyunda keyifle oynar.",
  };
  const players = {
    q: "Kaç kişi oynayabilir?",
    a: "Bir oyunda en az 3, en fazla 24 kişi oynayabilir. İki takım halinde ya da herkes tek (herkes herkese karşı) oynanır.",
  };
  const dark = {
    q: "Salonlar tamamen karanlık mı?",
    a: "Hayır, arenalar loş blacklight ışığıyla aydınlatılıyor. Çocuklar ve karanlıktan çekinenler de rahatça oynayabilir.",
  };
  const clothes = {
    q: "Ne giymeliyim?",
    a: "Rahat kıyafetler ve spor ayakkabı en iyisi. Arenada bolca koşuluyor ve terletiyor, yanınıza yedek bir tişört almanızı öneririz.",
  };
  const booking = {
    q: "Rezervasyon nasıl yapılır?",
    a: `Rezervasyon için ${tel}'i arayabilir${wa ? " ya da WhatsApp'tan yazabilirsiniz" : "siniz"}.`,
    html: `Rezervasyon için ${telLink}'i arayabilir${wa ? ` ya da ${waLink}` : "siniz"}.`,
  };
  const salonsQ = {
    q: "Kaç salonunuz var?",
    a: `${salons} salonumuz var. ${salons === 3 ? "Üçü" : "Hepsi"} de blacklight ışıklı, iki katlı ve labirentli; hepsinde müzik ve sis efekti var.`,
  };
  const first = {
    q: "Lazer Game Kayseri Türkiye'nin ilk lazer tag'i mi?",
    a: "Evet. Lazer Game Kayseri, 2012'den beri Kayseri'de hizmet veren Türkiye'nin ilk lazer tag işletmesi.",
  };

  return {
    sss: [
      players,
      age,
      salonsQ,
      dark,
      first,
      clothes,
      {
        q: "Puanlama nasıl?",
        a: "Rakibin göğsüne (ön taraf) isabet 200, sırtına 100, silahına 50 puan. Vurulan oyuncunun ışıkları 7 saniye söner. Süre sonunda en çok puanı toplayan kazanır.",
      },
      { q: "Seanslar ne kadar sürüyor?", a: sessionsAnswer },
      booking,
      hours && { q: "Çalışma saatleriniz nedir?", a: `${hours} arası açığız.` },
      { q: "Neredesiniz?", a: `${address}.` },
      {
        q: "Kayseri'de doğum günü için lazer tag uygun mu?",
        a: "Evet. Bir oyunda 3 ila 24 kişi oynayabildiği ve 7 yaş ve üzeri herkes katılabildiği için çocuk, genç ve yetişkin doğum günlerine uyuyor. Doğum günü sayfamızda yaşa ve grup büyüklüğüne göre öneriler var.",
        html: `Evet. Bir oyunda 3 ila 24 kişi oynayabildiği ve 7 yaş ve üzeri herkes katılabildiği için çocuk, genç ve yetişkin doğum günlerine uyuyor. ${link("/dogum-gunu", "Doğum günü sayfamızda")} yaşa ve grup büyüklüğüne göre öneriler var.`,
      },
      {
        q: "Okul grupları gelebilir mi?",
        a: "Evet, okul gezileri, sınıf etkinlikleri ve mezuniyet kutlamaları için gelebilirsiniz. Her sınıf için 1 öğretmen ücretsiz; okullara özel fırsatlar ve indirimler var. Okul gezisi sayfamızda öğretmenler için bir planlama rehberi var.",
        html: `Evet, okul gezileri, sınıf etkinlikleri ve mezuniyet kutlamaları için gelebilirsiniz. Her sınıf için 1 öğretmen ücretsiz; okullara özel fırsatlar ve indirimler var. ${link("/okul-gezisi", "Okul gezisi sayfamızda")} öğretmenler için bir planlama rehberi var.`,
      },
      {
        q: "Şirket etkinliği için uygun mu?",
        a: "Evet. İki takım modu departmanlar arası maçlar için birebir; her gün 23:00'e kadar açık olduğumuz için mesai sonrasına da uyuyor. Şirketlere özel format ve indirimler de var. Ayrıntılar şirket etkinliği sayfamızda.",
        html: `Evet. İki takım modu departmanlar arası maçlar için birebir; her gün 23:00'e kadar açık olduğumuz için mesai sonrasına da uyuyor. Şirketlere özel format ve indirimler de var. Ayrıntılar ${link("/sirket-etkinligi", "şirket etkinliği sayfamızda")}.`,
      },
      ps5 && {
        q: "Oyun dışında vakit geçirebileceğimiz bir yer var mı?",
        a: "Evet. PS5 localarımız ve atıştırmalık ile içecek satılan bir kafe köşemiz var.",
      },
    ],

    "dogum-gunu": [
      {
        q: "Kayseri'de doğum günü için lazer tag uygun mu?",
        a: "Evet. Bir oyunda 3 ila 24 kişi oynayabiliyor, 7 yaş ve üzeri herkes katılabiliyor. Çocuk doğum gününden yetişkinlerin sürpriz partisine kadar her yaşa uyan, hareketli bir kutlama oluyor.",
      },
      age,
      {
        q: "Doğum gününe kaç kişi katılabilir?",
        a: `Bir oyunda en az 3, en fazla 24 kişi oynayabilir. Daha kalabalık bir davetli listeniz varsa ${call.charAt(0).toLowerCase() + call.slice(1)}`,
        html: `Bir oyunda en az 3, en fazla 24 kişi oynayabilir. Daha kalabalık bir davetli listeniz varsa ${callHtml.charAt(0).toLowerCase() + callHtml.slice(1)}`,
      },
      {
        q: "Doğum günü için hangi seans süresini seçmeliyiz?",
        a: "20 dakika ilk kez oynayanlar ve kısa bir maç için, 30 dakika biraz daha uzun bir oyun için, 40 dakika doğum günleri ve kalabalık gruplar için. Kararsız kalırsanız telefonda grubunuza göre birlikte seçelim.",
      },
      {
        q: "Pasta ya da yiyecek getirebilir miyiz?",
        a: `Mekânımızda atıştırmalık ve içecek satılan bir kafe köşesi var. Pasta ve dışarıdan yiyecek konusunda ${call.charAt(0).toLowerCase() + call.slice(1)}`,
        html: `Mekânımızda atıştırmalık ve içecek satılan bir kafe köşesi var. Pasta ve dışarıdan yiyecek konusunda ${callHtml.charAt(0).toLowerCase() + callHtml.slice(1)}`,
      },
      {
        q: "Aynı gün birden fazla grup gelebilir mi?",
        a: `3 salonumuz sayesinde planlama yapabiliyoruz; tarih ve saat için bizi arayın: ${tel}.`,
        html: `3 salonumuz sayesinde planlama yapabiliyoruz; tarih ve saat için bizi arayın: ${telLink}.`,
      },
      {
        q: "Salonlar karanlık mı, çocuklar korkar mı?",
        a: "Salonlar tamamen karanlık değil, loş blacklight ışığıyla aydınlatılıyor. Çocuklar ve karanlıktan çekinenler de rahatça oynayabilir.",
      },
      clothes,
      booking,
    ],

    "okul-gezisi": [
      {
        q: "Okul grupları gelebilir mi?",
        a: "Evet. Okul gezileri, sınıf etkinlikleri, mezuniyet ve yıl sonu kutlamaları için gelebilirsiniz. Şehir dışından mezuniyet grupları da geliyor.",
      },
      {
        q: "Aynı anda kaç öğrenci oynayabilir?",
        a: "Bir oyunda en az 3, en fazla 24 kişi oynayabilir.",
      },
      {
        q: "Sınıf 24 kişiden kalabalıksa ne yapıyoruz?",
        a: `Öğrenciler gruplara ayrılır ve gruplar sırayla oynar. Grup sayısını ve süreyi rezervasyonda birlikte planlayalım: ${tel}.`,
        html: `Öğrenciler gruplara ayrılır ve gruplar sırayla oynar. Grup sayısını ve süreyi rezervasyonda birlikte planlayalım: ${telLink}.`,
      },
      {
        q: "Gruplar farklı salonlarda aynı anda oynayabilir mi?",
        a: `3 salonumuz var; aynı anda kaç grubun oynayabileceği tarihe ve saate göre değişir. Planlama için bizi arayın: ${tel}.`,
        html: `3 salonumuz var; aynı anda kaç grubun oynayabileceği tarihe ve saate göre değişir. Planlama için bizi arayın: ${telLink}.`,
      },
      age,
      {
        q: "Ekipmanlar güvenli mi?",
        a: "Ekipmanlar her oyundan önce kontrol ediliyor. Oyun sırasında bir sorun olursa ekipman anında değiştiriliyor. Mekân klimalı ve havalandırmalı.",
      },
      dark,
      {
        q: "Öğretmenler de oynayabilir mi?",
        a: "Evet. 7 yaş ve üzeri herkes oynayabilir; öğretmenler öğrencilerle aynı oyuna katılabilir. Her sınıf için 1 öğretmen ücretsizdir.",
      },
      { q: "Öğretmenler ücretli mi?", a: "Her sınıf için 1 öğretmen ücretsizdir." },
      {
        q: "Okullara indirim var mı?",
        a: `Evet, okul gruplarına özel fırsatlar ve indirimler sunuyoruz. Detaylar için bizi arayın: ${tel}.`,
        html: `Evet, okul gruplarına özel fırsatlar ve indirimler sunuyoruz. Detaylar için bizi arayın: ${telLink}.`,
      },
      hours && {
        q: "Hangi saatlerde gelebiliriz?",
        a: `${hours} arası açığız. Gezi programınızı bu saatlere göre birlikte planlayalım: ${tel}.`,
        html: `${hours} arası açığız. Gezi programınızı bu saatlere göre birlikte planlayalım: ${telLink}.`,
      },
    ],

    "sirket-etkinligi": [
      {
        q: "Lazer tag şirket etkinliği için uygun mu?",
        a: "Evet. Takım halinde oynanan, iletişim ve strateji isteyen bir oyun. İki katlı, labirentli salonlarda takımlar plan yapmadan kazanamıyor; ekibin ofis dışında birlikte vakit geçirmesi için hareketli bir seçenek.",
      },
      {
        q: "Kaç kişilik ekipler gelebilir?",
        a: "Bir oyunda en az 3, en fazla 24 kişi oynayabilir.",
      },
      {
        q: "Ekibimiz 24 kişiden kalabalık, ne yapıyoruz?",
        a: `Ekip gruplara ayrılıp sırayla oynayabilir. 3 salonumuz var; tarih, saat ve grup sayısı için bizi arayın: ${tel}.`,
        html: `Ekip gruplara ayrılıp sırayla oynayabilir. 3 salonumuz var; tarih, saat ve grup sayısı için bizi arayın: ${telLink}.`,
      },
      hours && {
        q: "Mesai sonrası açık mısınız?",
        a: `Evet, ${hoursLower} arası açığız. Hafta içi akşamları mesai sonrası etkinlik için uygun.`,
      },
      {
        q: "Departmanlar arası turnuva nasıl yapılır?",
        a: "İki takım modunda departmanlar karşı karşıya oynar. Göğse isabet 200, sırta 100, silaha 50 puan; süre sonunda en çok puanı toplayan takım kazanır. Turnuvanın akışını rezervasyonda birlikte planlayalım.",
      },
      {
        q: "Şirketlere özel format ve indirim var mı?",
        a: `Evet. Şirketinize özel etkinlik formatı (turnuva, takım düzeni, seans planı) ve özel indirimler sunuyoruz. Grubunuza uygun teklif için bizi arayın: ${tel}.`,
        html: `Evet. Şirketinize özel etkinlik formatı (turnuva, takım düzeni, seans planı) ve özel indirimler sunuyoruz. Grubunuza uygun teklif için bizi arayın: ${telLink}.`,
      },
      clothes,
      {
        q: "Bir seans kaç dakika?",
        a: "20, 30 ya da 40 dakikalık seanslar var. Süreyi ekibinizin büyüklüğüne ve programınıza göre seçebilirsiniz.",
      },
    ],

    "hafta-sonu": [
      {
        q: "Kayseri'de hafta sonu ne yapılır?",
        a: "Hava güzelse Erciyes Dağı, Kayseri Kalesi ve tarihi çarşı çevresi, Sultan Sazlığı ya da yakındaki Kapadokya; hava ne olursa olsun kapalı alanda lazer tag gibi hareketli bir aktivite. Bu rehberde arkadaş, aile ve akşam planları için fikirler var.",
      },
      {
        q: "Kayseri'de yağmurlu bir günde ne yapılır?",
        a: "Kapalı alan aktivitelerini seçin. Lazer Game Kayseri'de lazer tag kapalı, klimalı ve havalandırmalı salonlarda oynanıyor; hava durumundan etkilenmiyor.",
      },
      {
        q: "Kayseri'de arkadaşlarla ne yapılır?",
        a: "Arkadaş grupları için lazer tag iyi bir seçenek: bir oyunda 3 ila 24 kişi oynuyor, iki takım ya da herkes tek modu seçilebiliyor. Maçtan sonra kafe köşesinde oturup skoru konuşabilirsiniz.",
      },
      hours && {
        q: "Kayseri'de akşam geç saatte açık bir aktivite var mı?",
        a: `Lazer Game Kayseri ${hoursLower} arası açık; akşam yemeğinden sonra bir maç için uygun.`,
      },
      {
        q: "Kayseri'de kapalı alanda ne yapılır?",
        a: "Lazer tag bunlardan biri. Lazer Game Kayseri'de iki katlı, labirentli 3 blacklight salonda müzik ve sis eşliğinde 20, 30 ya da 40 dakikalık seanslar oynanıyor.",
      },
      {
        q: "Erciyes dönüşü akşam ne yapılır?",
        a: "Kayaktan döndükten sonra ısınmak ve günü kapatmak için kapalı bir aktivite iyi gelir. Lazer Game Kayseri her gün 23:00'e kadar açık.",
      },
      {
        q: "Hafta sonu için rezervasyon gerekir mi?",
        a: `Hafta sonları yoğunluk olabilir; özellikle kalabalık gruplar için önceden arayıp yer ayırtmanızı öneririz: ${tel}.`,
        html: `Hafta sonları yoğunluk olabilir; özellikle kalabalık gruplar için önceden arayıp yer ayırtmanızı öneririz: ${telLink}.`,
      },
    ],
  };
}
