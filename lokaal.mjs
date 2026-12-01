// Start De Klerk op je eigen computer: node lokaal.mjs  (of: npm run dev)
// Een heel klein webservertje met alleen Node zelf, zonder extra onderdelen.
// Daardoor werkt het ook als Windows-beveiliging losse bouwprogramma's tegenhoudt.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const MAP = join(fileURLToPath(new URL(".", import.meta.url)), "site");
const POORT = Number(process.env.PORT) || 5173;
const SOORT = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".json": "application/json", ".png": "image/png",
};
const KOPPEN = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "no-store", // altijd de nieuwste versie tonen terwijl je bouwt
};

createServer(async (vraag, antwoord) => {
  try {
    let pad = decodeURIComponent(new URL(vraag.url, "http://x").pathname);
    if (pad.endsWith("/")) pad += "index.html";
    const bestand = normalize(join(MAP, pad));
    if (!bestand.startsWith(MAP + sep)) throw new Error("buiten de map");
    if (!(await stat(bestand)).isFile()) throw new Error("geen bestand");
    antwoord.writeHead(200, { ...KOPPEN, "Content-Type": SOORT[extname(bestand)] || "application/octet-stream" });
    antwoord.end(await readFile(bestand));
    console.log("  " + vraag.method + " " + pad);
  } catch {
    antwoord.writeHead(404, { ...KOPPEN, "Content-Type": "text/plain; charset=utf-8" });
    antwoord.end("Niet gevonden");
  }
}).listen(POORT, "127.0.0.1", () => { // alleen bereikbaar op deze computer zelf, dus geen firewallvraag
  console.log(`\nDe Klerk draait op http://localhost:${POORT}\nPas iets aan in de map site/ en ververs je browser. Stoppen: Ctrl+C\n`);
});
