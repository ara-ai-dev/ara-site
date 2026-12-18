/* Ara site — the link preview card, one per language.

   og:image has to be a raster file (SVG is not read by most link unfurlers),
   so this renders a 1200×630 card with the site's own fonts and colours in a
   headless Chrome, using the headline and lede exactly as the page has them.

       node tools/og.mjs

   Needs google-chrome on the PATH; the PNGs it writes are committed, so the
   site itself never runs this. */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const LANGS = ["en", "ar", "tr", "zh", "ru", "es"];

function grab(file, re) {
  const h = fs.readFileSync(path.join(ROOT, file), "utf8");
  const m = h.match(re);
  return m ? m[1].replace(/<[^>]+>/g, "").trim() : "";
}

const cards = LANGS.map((lang) => {
  const file = lang === "en" ? "index.html" : `${lang}/index.html`;
  const h1 = grab(file, /<h1[^>]*>([\s\S]*?)<\/h1>/);
  const lede = grab(file, /<p class="lede[^"]*"[^>]*>([\s\S]*?)<\/p>/);
  const rtl = lang === "ar";
  const html = `<!doctype html>
<html lang="${lang}" dir="${rtl ? "rtl" : "ltr"}">
<head><meta charset="utf-8">
<link rel="stylesheet" href="file://${ROOT}/assets/fonts.css">
<style>
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;background:#0B0906;color:#F2ECDF;
       font-family:var(--sans,system-ui,sans-serif);position:relative;overflow:hidden}
  .grain{position:absolute;inset:0;opacity:.5;
    background-image:radial-gradient(circle at 78% 18%,rgba(51,182,166,.16),transparent 55%)}
  .pad{position:absolute;inset:0;padding:74px 84px 138px;display:flex;flex-direction:column}
  .mark{font-family:var(--serif,Georgia,serif);font-size:34px;letter-spacing:.01em}
  .mark i{display:inline-block;width:12px;height:12px;background:#33B6A6;border-radius:3px;
          margin-inline-end:14px;vertical-align:middle}
  h1{margin-top:auto;font-size:64px;line-height:1.24;font-weight:600;max-width:900px;
     letter-spacing:-.01em}
  p{margin-top:22px;color:#BDB3A1;font-size:24px;line-height:1.55;max-width:820px}
  .cmd{margin-top:34px;display:inline-flex;align-items:center;gap:14px;
       border:1px solid #2C261C;background:#17140E;border-radius:8px;
       padding:16px 22px;font-family:var(--mono,monospace);font-size:20px;color:#F2ECDF;
       direction:ltr;unicode-bidi:isolate}
  .cmd b{color:#33B6A6;font-weight:600}
  .foot{position:absolute;inset-inline:84px;bottom:52px;display:flex;justify-content:space-between;
        color:#8F8574;font-size:17px;font-family:var(--mono,monospace)}
</style></head>
<body>
  <div class="grain"></div>
  <div class="pad">
    <div class="mark"><i></i>Ara.</div>
    <h1>${h1}</h1>
    <p>${lede}</p>
  </div>
  <div class="foot"><span>MIT OR Apache-2.0</span><span>ara-ai-dev.github.io/ara-site</span></div>
</body></html>`;
  fs.writeFileSync(`/tmp/og-${lang}.html`, html);
  return lang;
});

for (const lang of cards) {
  const out = path.join(ROOT, "assets", `og-${lang}.png`);
  execFileSync("google-chrome", [
    "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--screenshot=${out}`, "--window-size=1200,630", `file:///tmp/og-${lang}.html`
  ], { stdio: "ignore" });
  console.log(`wrote assets/og-${lang}.png (${fs.statSync(out).size} bytes)`);
}
