// Basit yerel önizleme sunucusu: dist/ klasörünü http://localhost:3000 adresinde sunar.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2" };
const port = Number(process.env.PORT) || 3000;

createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  else if (!path.extname(p)) p += ".html"; // Vercel cleanUrls gibi: /seanslar → seanslar.html
  const file = path.join(dist, path.normalize(p));
  if (!file.startsWith(dist)) return res.writeHead(403).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    const nf = await readFile(path.join(dist, "404.html")).catch(() => "Bulunamadı");
    res.writeHead(404, { "Content-Type": types[".html"] }).end(nf);
  }
}).listen(port, () => console.log(`Önizleme: http://localhost:${port}`));
