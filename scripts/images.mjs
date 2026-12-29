// Görsel üretimi: logo türevleri, favicon seti ve galeri fotoğrafları.
// Kullanım: npm run images   (yerelde çalıştırılır; çıktılar repoya eklenir)
import sharp from "sharp";
import { mkdir, readdir, writeFile, copyFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const brand = path.join(root, "assets/brand");
const icons = path.join(root, "assets/icons");
await mkdir(brand, { recursive: true });
await mkdir(icons, { recursive: true });

// Kaynak logo: önce assets/brand/logo-kaynak.*, yoksa kökteki lazer-yenilogo.jpg kopyalanır.
const exists = (p) => access(p).then(() => true, () => false);
let source = path.join(brand, "logo-kaynak.jpg");
if (!(await exists(source))) {
  const rootLogo = path.join(root, "lazer-yenilogo.jpg");
  if (!(await exists(rootLogo))) throw new Error("Logo bulunamadı: assets/brand/logo-kaynak.jpg");
  await copyFile(rootLogo, source); // orijinal yerinde kalır
}

const LOGO_YELLOW = { r: 253, g: 229, b: 4 };
const meta = await sharp(source).metadata();
const S = meta.width; // kare logo (1024)

// 1) Tam kare logo: JSON-LD, paylaşım vb. için
await sharp(source).resize(512).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(brand, "logo-512.jpg"));
await sharp(source).resize(512).webp({ quality: 86 }).toFile(path.join(brand, "logo-512.webp"));

// 2) Header/footer için yatay kırpım: sarı alanın boş üst/alt kısmı atılır, oran korunur.
//    Kırpım 1024'lük kaynağa göre oranlanmıştır.
const crop = {
  left: Math.round(S * 0.04),
  top: Math.round(S * 0.175),
  width: Math.round(S * 0.92),
  height: Math.round(S * 0.69),
};
const wordmark = sharp(source).extract(crop);
const markH = 192; // 3x @ 64px
const markBuf = await wordmark.resize({ height: markH }).toBuffer();
const { width: markW } = await sharp(markBuf).metadata();
await sharp(markBuf).webp({ quality: 88 }).toFile(path.join(brand, "logo-yatay.webp"));
await sharp(markBuf).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(brand, "logo-yatay.jpg"));

// 2b) Header için oval logo: yatay logo sarı zemine ortalanır (1,6:1), böylece
//     CSS'teki elips maskesi (border-radius: 50%) yazının köşelerini kesmez.
{
  const W = 640, H = 400;
  const inner = await sharp(source).extract(crop).resize({ height: Math.round(H * 0.75) }).toBuffer();
  const oval = sharp({ create: { width: W, height: H, channels: 3, background: LOGO_YELLOW } })
    .composite([{ input: inner, gravity: "center" }]);
  const buf = await oval.png().toBuffer();
  await sharp(buf).resize(320).webp({ quality: 88 }).toFile(path.join(brand, "logo-oval.webp"));
  await sharp(buf).resize(320).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(brand, "logo-oval.jpg"));
}

// 3) İkonlar: hepsi sarı oval logodan.
//    Büyük boyutlar (48 px üstü): oval logonun kendisi, kare tuvale en az boşlukla sığdırılır.
//    16 / 32 px: o boyutta logo yazısı okunmaz; sadeleştirilmiş sarı oval + "LG" kullanılır.
const BLACKLIGHT_BG = { r: 20, g: 14, b: 34 }; // #140e22, sitenin zemin tonu
let ovalSrc;
{
  const W = 640, H = 400;
  const inner = await sharp(source).extract(crop).resize({ height: Math.round(H * 0.75) }).toBuffer();
  const filled = await sharp({ create: { width: W, height: H, channels: 3, background: LOGO_YELLOW } })
    .composite([{ input: inner, gravity: "center" }]).png().toBuffer();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><ellipse cx="${W / 2}" cy="${H / 2}" rx="${W / 2}" ry="${H / 2}" fill="#fff"/></svg>`);
  ovalSrc = await sharp(filled).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}
const png = { compressionLevel: 9, palette: true, quality: 92 };
// Kare tuvale oval logo: widthRatio = oval genişliğinin tuvale oranı
async function ovalIcon(size, widthRatio, background) {
  const logo = await sharp(ovalSrc).resize({ width: Math.round(size * widthRatio) }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: background || { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: logo, gravity: "center" }])
    .png(png);
}
// Sadeleştirilmiş küçük ikon (SVG → PNG). İnce koyu kenar açık renkli sekme çubuğunda da ovali belli eder.
const lgSvg = (beam) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <ellipse cx="32" cy="32" rx="31" ry="23" fill="#fde504" stroke="#14101f" stroke-width="2"/>
  <text x="32.5" y="43.5" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="31" font-style="italic" fill="#111" letter-spacing="-1">LG</text>
  ${beam ? '<path d="M6 36 Q20 30 32 33 T58 28" stroke="#ff2e7e" stroke-width="1.8" fill="none" stroke-linecap="round"/>' : ""}
</svg>`);
const lgIcon = (size, beam) => sharp(lgSvg(beam), { density: 72 * (size / 64) * 4 }).resize(size, size).png();

// apple-touch-icon: iOS şeffaflığı siyaha boyar; koyu blacklight zemine oturtulur
await (await ovalIcon(180, 0.92, { ...BLACKLIGHT_BG, alpha: 1 })).toFile(path.join(icons, "apple-touch-icon.png"));
await (await ovalIcon(192, 0.98)).toFile(path.join(icons, "icon-192.png"));
await (await ovalIcon(512, 0.98)).toFile(path.join(icons, "icon-512.png"));
// maskable: Android ikonu daireye/kareye kırpabilir; oval güvenli alanda (%80) kalır
await (await ovalIcon(512, 0.78, { ...BLACKLIGHT_BG, alpha: 1 })).toFile(path.join(icons, "icon-maskable-512.png"));

// favicon.ico (16 + 32, PNG gömülü ICO) ve 48 px PNG
const ico16 = await lgIcon(16, false).toBuffer();
const ico32 = await lgIcon(32, true).toBuffer();
await lgIcon(48, true).toFile(path.join(icons, "favicon-48.png"));
await writeFile(path.join(icons, "favicon.ico"), buildIco([[16, ico16], [32, ico32]]));

function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach(([size, buf], i) => {
    const o = i * 16;
    dir.writeUInt8(size, o);
    dir.writeUInt8(size, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...images.map(([, b]) => b)]);
}

// 4) Galeri: assets/gallery/*.jpg|png -> assets/gallery/opt/{ad}-800.webp, -1600.webp, -1600.jpg
const galDir = path.join(root, "assets/gallery");
const optDir = path.join(galDir, "opt");
const manifest = {};
if (await exists(galDir)) {
  await mkdir(optDir, { recursive: true });
  const files = (await readdir(galDir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  for (const f of files) {
    const name = f.replace(/\.[^.]+$/, "");
    const img = sharp(path.join(galDir, f)).rotate();
    const m = await img.metadata();
    const w = m.autoOrient?.width ?? m.width;
    const h = m.autoOrient?.height ?? m.height;
    for (const width of [800, 1600]) {
      await sharp(path.join(galDir, f)).rotate().resize({ width: Math.min(width, w) }).webp({ quality: 78 })
        .toFile(path.join(optDir, `${name}-${width}.webp`));
    }
    await sharp(path.join(galDir, f)).rotate().resize({ width: Math.min(1600, w) }).jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(optDir, `${name}-1600.jpg`));
    manifest[f] = { name, width: w, height: h };
  }
  await writeFile(path.join(optDir, "manifest.json"), JSON.stringify(manifest, null, 2));
}

await writeFile(
  path.join(brand, "logo-yatay.json"),
  JSON.stringify({ width: markW, height: markH }, null, 2)
);
console.log(`Logo türevleri ve ikonlar hazır. Galeri: ${Object.keys(manifest).length} fotoğraf.`);
