// npm run release: build alır, dist/ klasörünün İÇERİĞİNİ Masaüstü'ne lazer-site.zip olarak paketler.
// Zip, cPanel Dosya Yöneticisi'nde public_html içinde açılınca dosyalar doğrudan public_html'e çıkar.
import { execFileSync } from "node:child_process";
import { rmSync, existsSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const out = path.join(os.homedir(), "Desktop", "lazer-site.zip");

execFileSync(process.execPath, [path.join(root, "build.mjs")], { stdio: "inherit" });
if (!existsSync(path.join(dist, ".htaccess"))) throw new Error("dist/.htaccess yok, build eksik.");

// Eski zip'e ekleme yapılmasın diye önce silinir
rmSync(out, { force: true });
// -r: alt klasörler, -X: macOS'a özel ek bilgi yok, ".": nokta dosyaları (.htaccess) dahil
execFileSync("zip", ["-r", "-X", "-q", out, ".", "-x", "*.DS_Store", "*/__MACOSX/*", "__MACOSX/*", "*/._*", "._*"], {
  cwd: dist,
  stdio: "inherit",
});

console.log(`✓ ${out} hazır (${(statSync(out).size / 1024).toFixed(0)} KB)`);
console.log("  cPanel > Dosya Yöneticisi > public_html > Yükle > zip'e sağ tık > Extract > zip'i sil");
