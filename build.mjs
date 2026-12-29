// Statik build: config.js + src/ -> dist/
// Bağımlılık yok, sadece Node. Kullanım: npm run build
//
// src/layout.html    ortak iskelet (head, header, footer, mobil arama butonu)
// src/pages.mjs      sayfa listesi (title, description, menü etiketi, koşul)
// src/pages/*.html   sayfa içerikleri
// Şablon dili: {{ALAN}}, {{#if BAYRAK}}...{{/if}}, {{PAGE_HEAD:üst|başlık|açıklama}}
import { readFile, writeFile, mkdir, rm, cp, access, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const load = async (f) => (await import(pathToFileURL(path.join(root, f)).href + "?t=" + Date.now())).default;
const cfg = await load("config.js");
const pages = await load("src/pages.mjs");
const faqSource = await load("src/faq.mjs");
const exists = (p) => access(p).then(() => true, () => false);
const warn = (m) => console.warn("  ! " + m);

// ── Yardımcılar ──
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const trNum = new Intl.NumberFormat("tr-TR");

const base = (cfg.siteUrl || "").trim().replace(/\/+$/, "");
if (!base) warn("siteUrl boş: canonical, og:url, sitemap.xml ve .htaccess yönlendirmeleri üretilmedi.");
const host = base ? new URL(base).host.replace(/^www\./, "") : "";
const abs = (p) => (base ? base + p : p);

// ── İletişim ──
const telIntl = "+90" + cfg.telefon.replace(/\D/g, "").replace(/^0/, "");
const telHref = "tel:" + telIntl;
const wa = cfg.whatsapp
  ? cfg.whatsapp + (cfg.whatsappMesaj ? (cfg.whatsapp.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(cfg.whatsappMesaj) : "")
  : "";
const igHandle = (cfg.instagram.match(/instagram\.com\/([^/?#]+)/) || [, ""])[1];

// ── Adres ve saatler ──
const a = cfg.adres || {};
// Adres her yerde aynı sırayla, tek tip yazılır (Google İşletme Profili ile birebir)
const streetAddress = [a.tarif, a.mahalle, a.sokak].filter(Boolean).join(", ");
const cityLine = `${a.postaKodu ? a.postaKodu + " " : ""}${a.ilce}/${a.il}`;
const ADDRESS_FULL = [streetAddress, cityLine].filter(Boolean).join(", ");
const hours = (cfg.calismaSaatleri || []).filter((h) => h && h.acilis && h.kapanis);
const dayTr = { Mo: "Pzt", Tu: "Sal", We: "Çar", Th: "Per", Fr: "Cum", Sa: "Cmt", Su: "Paz" };
const hourLabel = (h) => h.etiket || h.gunler.map((d) => dayTr[d] || d).join(", ");
const HOURS_TEXT = hours.map((h) => `${hourLabel(h)} ${h.acilis}–${h.kapanis}`).join(" · ");
const HOURS_LOWER = HOURS_TEXT.charAt(0).toLocaleLowerCase("tr-TR") + HOURS_TEXT.slice(1);
const HOURS_DL = hours.map((h) => `<div><dt>${esc(hourLabel(h))}</dt><dd>${esc(h.acilis)}–${esc(h.kapanis)}</dd></div>`).join("");

// ── İkonlar (satır içi SVG, dekoratif) ──
const svg = (body) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const ICON_WA = svg('<path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.6c0 3.3 2.9 6.4 6.3 6.4l1.2-1.4-2-1.1-1 .9a5 5 0 0 1-2.8-2.8l.9-1-1.1-2z" fill="currentColor" stroke="none"/>');
const ICON_PHONE = svg('<path d="M5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/>');
const ICON_IG = svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>');
const ICON_FB = svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M15.5 8h-1.6c-1.2 0-1.9.7-1.9 2v10.5M10 12.5h5"/>');
const ICON_PIN = svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>');

// ── Butonlar: telefon birincil, WhatsApp ikincil ──
const callBtn = (cls = "") =>
  `<a class="btn btn-primary${cls}" href="${telHref}">${ICON_PHONE}Hemen Ara: ${esc(cfg.telefon)}</a>`;
const waBtn = (cls = "") =>
  wa ? `<a class="btn btn-secondary${cls}" href="${esc(wa)}" target="_blank" rel="noopener">${ICON_WA}WhatsApp'tan yaz</a>` : "";
const CTA_PAIR = `<div class="actions" data-primary-cta>${callBtn()}${waBtn()}</div>`;
const CTA_PAIR_PLAIN = `<div class="actions">${callBtn()}${waBtn()}</div>`;

// ── Logo (oval) ──
const logo = (lazy) =>
  `<picture><source type="image/webp" srcset="/assets/brand/logo-oval.webp"><img class="logo-oval" src="/assets/brand/logo-oval.jpg" width="320" height="200" alt="Lazer Game Kayseri"${lazy ? ' loading="lazy" decoding="async"' : ""}></picture>`;

// ── Google rozeti ──
const g = cfg.google || {};
const ratingInner = `<span>Google'da <strong>${esc(g.puan)} <span class="star" aria-hidden="true">★</span></strong> (${trNum.format(g.yorumSayisi)} yorum)</span>`;
const rating = () =>
  !g.puan
    ? ""
    : cfg.googleYorumLinki
      ? `<a class="rating" href="${esc(cfg.googleYorumLinki)}" target="_blank" rel="noopener">${ratingInner}<span class="sr-only"> (Google yorumları yeni sekmede açılır)</span></a>`
      : `<p class="rating">${ratingInner}</p>`;

// ── Seanslar ──
const notes = {
  20: "İlk kez geleceklere ve kısa bir maç isteyenlere.",
  30: "Isınınca bırakmak istemeyenler için biraz daha uzun.",
  40: "Doğum günleri ve kalabalık gruplar için uzun oyun.",
};
const fmtPrice = (v) => (v === null || v === undefined || v === "" ? null : "₺" + trNum.format(Number(v)));
const priced = [20, 30, 40].filter((m) => fmtPrice(cfg.fiyatlar?.[m]));
const SESSIONS = [20, 30, 40]
  .map((m) => {
    const p = fmtPrice(cfg.fiyatlar?.[m]);
    return `<li class="session reveal"><h2 class="session-time"><span class="num">${m}</span><span class="unit">dakika</span></h2><p class="session-note">${notes[m]}</p>${
      p ? `<p class="price-box"><strong>${p}</strong><span>/ kişi</span></p>` : ""
    }</li>`;
  })
  .join("");

// ── Galeri: assets/gallery/opt/manifest.json (npm run images üretir) ──
let manifest = {};
const manifestPath = path.join(root, "assets/gallery/opt/manifest.json");
if (await exists(manifestPath)) manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const photos = Object.entries(manifest).map(([file, m]) => {
  const alt = cfg.galeriAlt?.[file];
  if (!alt) warn(`Galeri: "${file}" için config.galeriAlt'ta açıklama yok, genel bir alt metin kullanıldı.`);
  return { ...m, alt: alt || "Lazer Game Kayseri arenasından bir kare" };
});
const GALLERY_GRID = photos
  .map((p, i) => {
    const dir = "/assets/gallery/opt/";
    const sizes = i === 0 ? "(min-width: 760px) 50vw, 100vw" : "(min-width: 760px) 25vw, 50vw";
    return `<figure class="reveal"><picture><source type="image/webp" srcset="${dir}${p.name}-800.webp 800w, ${dir}${p.name}-1600.webp 1600w" sizes="${sizes}"><img src="${dir}${p.name}-1600.jpg" width="${p.width}" height="${p.height}" alt="${esc(p.alt)}" loading="lazy" decoding="async"></picture></figure>`;
  })
  .join("");

// ── Hangi sayfalar üretilecek ──
const ctx = { photos };
const active = pages.filter((p) => !p.when || p.when(cfg, ctx));
const has = (file) => active.some((p) => p.file === file);

// ── SSS (HTML ve JSON-LD aynı metinden, src/faq.mjs) ──
const salons = (cfg.salonlar || []).filter((x) => x && x.ad);
const faqSets = faqSource({
  tel: cfg.telefon,
  telLink: `<a href="${telHref}">${esc(cfg.telefon)}</a>`,
  wa: Boolean(wa),
  waLink: wa ? `<a href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp'tan yazabilirsiniz</a>` : "",
  hours: HOURS_TEXT,
  hoursLower: HOURS_LOWER,
  address: ADDRESS_FULL,
  ps5: Boolean(cfg.ps5Goster),
  salons: salons.length,
  sessionsAnswer:
    "20, 30 ve 40 dakikalık seanslarımız var." +
    (priced.length ? " Kişi başı fiyatlar: " + priced.map((m) => `${m} dakika ${fmtPrice(cfg.fiyatlar[m])}`).join(", ") + "." : ""),
});
for (const k of Object.keys(faqSets)) faqSets[k] = faqSets[k].filter(Boolean);
const faqList = (key) => {
  if (!key) return [];
  if (!faqSets[key]) throw new Error("src/faq.mjs içinde SSS listesi yok: " + key);
  return faqSets[key];
};
const faqHtml = (key) => faqList(key).map((f) => `<details><summary>${esc(f.q)}</summary><p>${f.html || esc(f.a)}</p></details>`).join("");

// ── Ana sayfa "daha fazlası" listesi ──
const moreText = {
  "nasil-oynanir.html": "Kurallar, oyun modları ve puanlama",
  "seanslar.html": "20, 30 ve 40 dakikalık seanslar",
  "etkinlikler.html": "Doğum günü, okul gezisi, şirket etkinliği, hafta sonu rehberi",
  "ps5-loca.html": "PS5 locaları ve kafe köşesi",
  "galeri.html": "Arenadan fotoğraflar",
  "sss.html": "Yaş, salonlar, kıyafet, rezervasyon ve diğer sorular",
  "iletisim.html": "Adres, harita ve çalışma saatleri",
};
const MORE_LINKS = active
  .filter((p) => moreText[p.file])
  .map((p) => `<li class="reveal"><a href="${p.path}"><span class="il-t">${esc(p.nav)}</span><span class="il-d">${moreText[p.file]}</span><span class="il-a" aria-hidden="true">→</span></a></li>`)
  .join("");

// ── JSON-LD ──
const business = {
  "@context": "https://schema.org",
  "@type": "AmusementPark",
  ...(base && { "@id": base + "/#isletme", url: base + "/" }),
  name: cfg.ad,
  description: `Türkiye'nin ilk lazer tag'i; 2012'den beri Kayseri'de. ${salons.length} adet iki katlı, labirentli blacklight salonda müzik ve sis eşliğinde 20, 30 ve 40 dakikalık lazer tag seansları. Bir oyunda 3 ila 24 kişi, 7 yaş ve üzeri herkes için.`,
  logo: abs("/assets/brand/logo-512.jpg"),
  image: [abs("/assets/og-image.jpg"), abs("/assets/brand/logo-512.jpg")],
  telephone: telIntl,
  foundingDate: cfg.kurulusTarihi || String(cfg.kurulusYili),
  isAccessibleForFree: false,
  audience: { "@type": "PeopleAudience", suggestedMinAge: 7 },
  amenityFeature: ["Blacklight arena", "İki katlı labirent", "Sis efekti", "Müzik", "Kafe köşesi", cfg.ps5Goster && "PS5 loca"]
    .filter(Boolean)
    .map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  sameAs: [cfg.instagram, cfg.facebook].filter(Boolean),
  ...(a.sokak && {
    address: {
      "@type": "PostalAddress",
      streetAddress: streetAddress,
      addressLocality: a.ilce,
      addressRegion: a.il,
      ...(a.postaKodu && { postalCode: a.postaKodu }),
      addressCountry: "TR",
    },
  }),
  ...(cfg.haritaLinki && { hasMap: cfg.haritaLinki }),
  ...(cfg.konum?.enlem && {
    geo: { "@type": "GeoCoordinates", latitude: cfg.konum.enlem, longitude: cfg.konum.boylam },
  }),
  ...(hours.length && {
    openingHoursSpecification: hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.gunler.map(
        (d) => ({ Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" })[d]
      ),
      opens: h.acilis,
      closes: h.kapanis === "00:00" ? "23:59" : h.kapanis,
    })),
  }),
};
const faqLd = (key) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqList(key).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

// ── CSS: küçültülür, içerik hash'iyle adlandırılır (uzun süre önbellek) ──
const css = (await readFile(path.join(root, "src/style.css"), "utf8"))
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([{};,>])\s*/g, "$1")
  .replace(/;}/g, "}")
  .trim();
const hash8 = (buf) => createHash("sha1").update(buf).digest("hex").slice(0, 8);
const cssName = `style.${hash8(css)}.css`;

// ── JS: adları içerik hash'li (1 yıl önbellekte güvenle tutulur) ──
const jsNames = {};
const jsFiles = {};
for (const f of (await readdir(path.join(root, "js"))).filter((f) => f.endsWith(".js"))) {
  const code = await readFile(path.join(root, "js", f));
  jsNames[f] = f.replace(/\.js$/, `.${hash8(code)}.js`);
  jsFiles[jsNames[f]] = code;
}
const scriptTag = (f) => `<script src="/js/${jsNames[f]}" defer></script>`;

// ── Görsellere içerik hash'li ?v= (adres dosya değişince değişir) ──
const assetVersions = new Map();
async function versionOf(urlPath) {
  if (!assetVersions.has(urlPath)) {
    const local = { "/favicon.ico": "assets/icons/favicon.ico", "/apple-touch-icon.png": "assets/icons/apple-touch-icon.png" }[urlPath] || urlPath.slice(1);
    assetVersions.set(urlPath, await readFile(path.join(root, local)).then(hash8, () => null));
  }
  return assetVersions.get(urlPath);
}
async function versionAssets(text) {
  const re = /(\/assets\/[\w./-]+\.(?:jpe?g|png|webp|ico|svg)|\/favicon\.ico|\/apple-touch-icon\.png)(?![\w?])/g;
  const found = [...new Set(text.match(re) || [])];
  for (const u of found) await versionOf(u);
  return text.replace(re, (u) => (assetVersions.get(u) ? `${u}?v=${assetVersions.get(u)}` : u));
}

// ── Şablon motoru ──
const pageHead = (eyebrow, title, lead) => `  <section class="page-head" aria-labelledby="sayfa-baslik">
    <div class="wrap">
      <!--CRUMBS-->
      <p class="eyebrow">${eyebrow}</p>
      <h1 id="sayfa-baslik">${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ""}
    </div>
    <div class="laser-line" data-anim aria-hidden="true"></div>
  </section>`;
const flags = { WA: Boolean(wa), PS5: Boolean(cfg.ps5Goster), PRICES: priced.length > 0, GALLERY: has("galeri.html") };
function render(tpl, tokens) {
  return tpl
    .replace(/\{\{#if ([A-Z0-9_]+)\}\}([\s\S]*?)\{\{\/if\}\}/g, (_, f, body) => {
      if (!(f in flags)) throw new Error("Bilinmeyen bayrak: " + f);
      return flags[f] ? body : "";
    })
    .replace(/\{\{([A-Z0-9_]+)\}\}/g, (all, k) => {
      if (!(k in tokens)) throw new Error("Bilinmeyen şablon alanı: " + all);
      return tokens[k];
    })
    // Basit alanlar önce dolar; böylece PAGE_HEAD metninde {{PHONE}} gibi alanlar kullanılabilir
    .replace(/\{\{PAGE_HEAD:([^|}]*)\|([^|}]*)\|?([^}]*)\}\}/g, (_, e, t, l) => pageHead(e, t, l));
}

const common = {
  PHONE: esc(cfg.telefon),
  TEL_HREF: telHref,
  WA: esc(wa),
  IG: esc(cfg.instagram),
  IG_HANDLE: esc(igHandle),
  FB: esc(cfg.facebook),
  ICON_WA,
  ICON_PHONE,
  ICON_IG,
  ICON_FB,
  ICON_PIN,
  CTA_PAIR,
  CTA_PAIR_PLAIN,
  CALL_BTN: callBtn(),
  WA_BTN: waBtn(),
  CALL_BTN_SM: callBtn(" btn-sm"),
  WA_BTN_SM: waBtn(" btn-sm"),
  RATING: rating(),
  ADDRESS_FULL: esc(ADDRESS_FULL),
  HOURS_TEXT: esc(HOURS_TEXT),
  HOURS_DL,
  MAP_EMBED: esc(cfg.haritaEmbed),
  MAP_LINK: esc(cfg.haritaLinki),
  HOURS_LOWER: esc(HOURS_LOWER),
  SESSIONS,
  GALLERY_GRID,
  MORE_LINKS,
  LOGO: logo(false),
  LOGO_FOOTER: logo(true),
  YEAR_FOUNDED: String(cfg.kurulusYili),
  SALON_COUNT: String(salons.length),
  YEAR: String(new Date().getFullYear()),
};

const layout = await readFile(path.join(root, "src/layout.html"), "utf8");
// Menü: sadece sekme sayfaları. Alt sayfadayken üst sekmesi aktif (aria-current="true").
const navFor = (current) =>
  active
    .filter((p) => p.inNav !== false)
    .map((p) => {
      const cur = p === current ? ' aria-current="page"' : current && current.parent === p.file ? ' aria-current="true"' : "";
      return `<li><a href="${p.path}"${cur}>${esc(p.nav)}</a></li>`;
    })
    .join("");
const byFile = (f) => active.find((p) => p.file === f);
const urlOf = (p) => (p.path === "/" ? base + "/" : base + p.path);

// ── Etkinlik sayfaları ve rehber (Etkinlikler kartları, footer, ilgili sayfalar) ──
const eventPages = ["dogum-gunu.html", "okul-gezisi.html", "sirket-etkinligi.html", "kayseride-hafta-sonu-ne-yapilir.html"]
  .map(byFile)
  .filter(Boolean);
const HUB_CARDS = eventPages
  .map(
    (p, i) =>
      `<li class="reveal"><a class="hub-card" href="${p.path}"><span class="hub-n">0${i + 1}</span>${p.card.badge ? `<span class="hub-badge">${esc(p.card.badge)}</span>` : ""}<span class="hub-t">${esc(p.card.title)}</span><span class="hub-d">${esc(p.card.desc)}</span><span class="hub-a" aria-hidden="true">→</span></a></li>`
  )
  .join("");
const EVENT_LINKS = eventPages.map((p) => `<li><a href="${p.path}">${esc(p.nav)}</a></li>`).join("");
const relatedPool = [...eventPages, ...["nasil-oynanir.html", "seanslar.html", "iletisim.html"].map(byFile).filter(Boolean)];
const relatedFor = (p) =>
  relatedPool
    .filter((r) => r !== p)
    .map((r) => `<li><a href="${r.path}"><span class="rel-t">${esc(r.card.title)}</span><span class="rel-d">${esc(r.card.desc)}</span></a></li>`)
    .join("");

// ── Bilgi kartları (etkinlik sayfaları ve rehber) ──
const infoCards = (extra) => `<dl class="info-cards">
  <div><dt>Salonlar</dt><dd>${salons.length} salon, iki katlı ve labirentli</dd></div>
  <div><dt>Ortam</dt><dd>Loş blacklight, müzik ve sis</dd></div>
  <div><dt>Kişi sayısı</dt><dd>Bir oyunda 3 ila 24 kişi</dd></div>
  <div><dt>Seanslar</dt><dd>20, 30 ya da 40 dakika</dd></div>
  <div><dt>Yaş</dt><dd>7 yaş ve üzeri</dd></div>
  ${hours.length ? `<div><dt>Saatler</dt><dd>${esc(HOURS_TEXT)}</dd></div>` : ""}
  <div class="ic-wide"><dt>Adres</dt><dd>${esc(ADDRESS_FULL)}</dd></div>
  <div class="ic-tel"><dt>Rezervasyon</dt><dd><a href="${telHref}">${esc(cfg.telefon)}</a></dd></div>
  ${extra ? `<div class="ic-extra"><dt>${esc(extra.dt)}</dt><dd>${esc(extra.dd)}</dd></div>` : ""}
</dl>`;

// ── Salonlar (ana sayfa) ──
const SALONS = salons
  .map((x, i) => `<li class="salon reveal"><span class="salon-n" aria-hidden="true">${i + 1}</span><h3>${esc(x.ad)}</h3></li>`)
  .join("");

// ── Breadcrumb (görünür + BreadcrumbList JSON-LD); ana sayfa ve 404'te yok ──
const trail = (p) => {
  const items = [{ name: "Ana Sayfa", page: byFile("index.html") }];
  if (p.parent && byFile(p.parent)) items.push({ name: byFile(p.parent).nav, page: byFile(p.parent) });
  items.push({ name: p.nav, page: p });
  return items;
};
const crumbsHtml = (p) =>
  `<nav class="crumbs" aria-label="Sayfa konumu"><ol>${trail(p)
    .map((it, i, arr) => (i === arr.length - 1 ? `<li><span aria-current="page">${esc(it.name)}</span></li>` : `<li><a href="${it.page.path}">${esc(it.name)}</a></li>`))
    .join("")}</ol></nav>`;
const crumbsLd = (p) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail(p).map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: urlOf(it.page) })),
});

async function buildPage(p, { notFound = false } = {}) {
  const withCrumbs = !notFound && p.path !== "/";
  const pageTokens = { ...common, FAQ: faqHtml(p.faq), RELATED: relatedFor(p), INFO_CARDS: infoCards(p.info), HUB_CARDS, SALONS };
  const content = render(await readFile(path.join(root, "src/pages", p.file), "utf8"), pageTokens).replace(
    "<!--CRUMBS-->",
    withCrumbs ? crumbsHtml(p) : ""
  );
  const title = render(p.title, common);
  const description = render(p.description, common);
  const url = p.path === "/" ? base + "/" : base + p.path;
  const html = render(layout, {
    ...common,
    TITLE: esc(title),
    DESCRIPTION: esc(description),
    ROBOTS: notFound ? '<meta name="robots" content="noindex">' : "",
    CANONICAL: base && !notFound ? `<link rel="canonical" href="${url}">` : "",
    OG_URL: base && !notFound ? `<meta property="og:url" content="${url}">` : "",
    OG_IMAGE: abs("/assets/og-image.jpg"),
    CSS_HREF: `/css/${cssName}`,
    MAIN_SCRIPT: scriptTag("main.js"),
    PAGE_SCRIPTS: (p.scripts || []).map(scriptTag).join("\n"),
    JSONLD: notFound
      ? ""
      : [ld(business), withCrumbs && base && ld(crumbsLd(p)), p.faq && ld(faqLd(p.faq))].filter(Boolean).join("\n"),
    SLUG: p.file.replace(/\.html$/, ""),
    BODY_EXTRA: p.inNav === false ? " is-article" : "",
    EVENT_LINKS,
    NAV: navFor(p),
    NAV_FOOTER: navFor(null),
    CONTENT: content,
  });
  await writeFile(path.join(dist, p.file), await versionAssets(html));
  return html.length;
}

// ── Çıktı ──
await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, "css"), { recursive: true });
await writeFile(path.join(dist, "css", cssName), css);

const sizes = [];
for (const p of active) sizes.push(`${p.file} ${((await buildPage(p)) / 1024).toFixed(1)} KB`);
await buildPage(
  { file: "404.html", path: "/404", nav: "", title: "Sayfa bulunamadı | Lazer Game Kayseri", description: "Aradığınız sayfa bulunamadı." },
  { notFound: true }
);

await mkdir(path.join(dist, "js"), { recursive: true });
for (const [name, code] of Object.entries(jsFiles)) await writeFile(path.join(dist, "js", name), code);
await cp(path.join(root, "fonts"), path.join(dist, "fonts"), { recursive: true });
await cp(path.join(root, "assets"), path.join(dist, "assets"), {
  recursive: true,
  // Kaynak dosyalar yayına çıkmaz; sadece optimize edilmiş sürümler
  filter: (src) =>
    !/logo-kaynak\.|logo-yatay\.json$|manifest\.json$|\.gitkeep$/.test(src) &&
    !/assets\/gallery\/[^/]+\.(jpe?g|png|webp|heic)$/i.test(src),
});
await cp(path.join(root, "assets/icons/favicon.ico"), path.join(dist, "favicon.ico"));
await cp(path.join(root, "assets/icons/apple-touch-icon.png"), path.join(dist, "apple-touch-icon.png"));

await writeFile(
  path.join(dist, "site.webmanifest"),
  await versionAssets(JSON.stringify(
    {
      name: cfg.ad,
      short_name: "Lazer Game",
      lang: "tr",
      start_url: "/",
      display: "browser",
      background_color: "#100c1a",
      theme_color: "#100c1a",
      icons: [
        { src: "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/assets/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    null,
    2
  ))
);

// ── .htaccess (Apache): src/htaccess şablonundan ──
// CSP için satır içi script ve style="" değerlerinin sha256 hash'leri burada hesaplanır.
const sha256 = (t) => `'sha256-${createHash("sha256").update(t).digest("base64")}'`;
const inlineScripts = [...layout.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const allHtml = await Promise.all([...active.map((p) => p.file), "404.html"].map((f) => readFile(path.join(dist, f), "utf8")));
const inlineStyles = [...new Set(allHtml.flatMap((h) => [...h.matchAll(/\sstyle="([^"]*)"/g)].map((m) => m[1])))];
let htaccess = (await readFile(path.join(root, "src/htaccess"), "utf8"))
  .replaceAll("{{SCRIPT_HASHES}}", inlineScripts.map(sha256).join(" "))
  .replaceAll("{{STYLE_HASHES}}", inlineStyles.map(sha256).join(" ") || "");
if (host) htaccess = htaccess.replaceAll("{{HOST}}", host);
else htaccess = htaccess.replace(/^.*\{\{HOST\}\}.*$/gm, (l) => "# (siteUrl boş) " + l.replace(/\{\{HOST\}\}/g, "ALAN-ADI"));
await writeFile(path.join(dist, ".htaccess"), htaccess);

await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ""}`);
if (base) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = active
    .map((p) => `  <url>\n    <loc>${p.path === "/" ? base + "/" : base + p.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join("\n");
  await writeFile(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
}

// ── llms.txt: yapay zekâ asistanları için düz metin özet (config'ten üretilir) ──
const llmsDesc = (p) => render(p.description, common).replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const llms = [
  `# ${cfg.ad}`,
  "",
  `> ${cfg.ad}, ${cfg.kurulusYili}'den beri Kayseri'de hizmet veren, Türkiye'nin ilk lazer tag işletmesidir. ${salons.length} adet iki katlı, labirentli blacklight salonunda müzik ve sis eşliğinde 20, 30 ve 40 dakikalık seanslar sunar. Bir oyunda 3 ila 24 kişi oynar; 7 yaş ve üzeri herkes için uygundur. Doğum günleri, okul gezileri, şirket etkinlikleri, arkadaş grupları ve aileler için rezervasyon telefonla yapılır.`,
  "",
  "## Temel bilgiler",
  "",
  `- Adres: ${ADDRESS_FULL}`,
  cfg.haritaLinki && `- Harita: ${cfg.haritaLinki}`,
  hours.length && `- Çalışma saatleri: ${HOURS_TEXT}`,
  `- Rezervasyon (öncelikli): telefon ${cfg.telefon}`,
  wa && `- WhatsApp: ${cfg.whatsapp}`,
  `- Salonlar: ${salons.length} salon; hepsi iki katlı, labirentli, loş blacklight ışıklı (tamamen karanlık değil), müzik ve sis efektli`,
  "- Seanslar: 20, 30 ve 40 dakika" + (priced.length ? "; kişi başı " + priced.map((m) => `${m} dk ${fmtPrice(cfg.fiyatlar[m])}`).join(", ") : ""),
  "- Oyuncu sayısı: bir oyunda en az 3, en fazla 24 kişi",
  "- Yaş: 7 yaş ve üzeri",
  "- Oyun modları: iki takım ya da herkes tek (herkes herkese karşı)",
  "- Puanlama: göğüs (yeleğin önü) 200, sırt 100, silah 50 puan; vurulan oyuncunun ışıkları 7 saniye söner",
  "- Kıyafet: rahat kıyafet, spor ayakkabı, yedek tişört",
  `- Ek hizmetler: ${cfg.ps5Goster ? "PS5 locaları, " : ""}atıştırmalık ve içecek satılan kafe köşesi`,
  "- Mekân klimalı ve havalandırmalı; ekipmanlar her oyundan önce kontrol edilir",
  `- Okul grupları: her sınıf için 1 öğretmen ücretsiz; okullara özel fırsatlar ve indirimler var (detay için ${cfg.telefon})`,
  `- Şirketler: şirkete özel etkinlik formatı (turnuva, takım düzeni, seans planı) ve özel indirimler (teklif için ${cfg.telefon})`,
  g.puan && `- Google: ${g.puan} puan, ${trNum.format(g.yorumSayisi)} yorum`,
  `- Kuruluş: ${cfg.kurulusYili}`,
  `- Instagram: ${cfg.instagram}`,
  `- Facebook: ${cfg.facebook}`,
  "",
  "## Sayfalar",
  "",
  ...active.map((p) => `- [${p.nav}](${urlOf(p)}): ${llmsDesc(p)}`),
  "",
]
  .filter((l) => l !== false && l !== undefined && l !== null && l !== 0)
  .join("\n");
if (base) await writeFile(path.join(dist, "llms.txt"), llms);

const skipped = pages.filter((p) => !active.includes(p)).map((p) => p.file);
console.log(`✓ dist/ hazır: ${active.length} sayfa${base ? " · " + base : ""}`);
console.log("  " + sizes.join(" · "));
if (skipped.length) console.log("  Üretilmeyen: " + skipped.join(", "));
