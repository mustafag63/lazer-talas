// OG görselini (1200×630) üretir: scripts/og-template.html → assets/og-image.jpg
// Headless Chrome ile ekran görüntüsü alır, sharp ile JPG'ye çevirir.
// Kullanım: npm run og   (Chrome yolu farklıysa: CHROME_PATH=/yol/chrome npm run og)
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome bulunamadı. CHROME_PATH ile yolunu verin.");

const tmp = path.join(os.tmpdir(), `og-${process.pid}.png`);
execFileSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--allow-file-access-from-files",
  "--force-device-scale-factor=1",
  "--window-size=1200,630",
  "--virtual-time-budget=3000",
  `--screenshot=${tmp}`,
  pathToFileURL(path.join(root, "scripts/og-template.html")).href,
], { stdio: "ignore" });

await sharp(tmp).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(root, "assets/og-image.jpg"));
await rm(tmp, { force: true });
console.log("✓ assets/og-image.jpg");
