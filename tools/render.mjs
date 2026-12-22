/* Ara site — the static renderer.

   The pages carry keys, not text: every visible string lives in
   assets/i18n.js (and the search additions in assets/seo-i18n.js). The browser
   fills them at load. That is fine for a reader and bad for a crawler, which
   is handed an empty <h1> and a title that says "Ara" and nothing else.

   This script writes what a crawler needs, once, into the files that are
   served: the text of each language inside the markup, a real <title> and
   description, canonical and hreflang links, Open Graph and Twitter cards,
   and JSON-LD. English is written back into index.html and limits.html; the
   other five languages are written into <lang>/index.html and
   <lang>/limits.html, which are the addresses hreflang points at.

   Run it after editing the markup, the string table, or data.js:

       node tools/render.mjs

   Nothing else reads this file. The served site needs no build step and no
   runtime: it is the same HTML it was before, with the strings in it. */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const ORIGIN = "https://ara-ai-dev.github.io/ara-site";
const LANGS = ["en", "ar", "tr", "zh", "ru", "es"];
const LOCALE = { en: "en_US", ar: "ar_AR", tr: "tr_TR", zh: "zh_CN", ru: "ru_RU", es: "es_ES" };
const PAGES = {
  index: { file: "index.html", path: (l) => (l === "en" ? "/" : `/${l}/`) },
  limits: { file: "limits.html", path: (l) => (l === "en" ? "/limits.html" : `/${l}/limits.html`) }
};

/* ---------- load the string table and the release facts ---------- */

function loadTables() {
  const sandbox = {
    window: { ARA_I18N: {}, ARA: {} },
    document: { documentElement: { getAttribute: () => null, setAttribute: () => {} } },
    navigator: { languages: ["en"], language: "en" },
    localStorage: { getItem: () => null, setItem: () => {} },
    location: { search: "" },
    URLSearchParams
  };
  sandbox.window.window = sandbox.window;
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const f of ["assets/i18n.js", "assets/seo-i18n.js", "assets/data.js"]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
  }
  return { I18N: sandbox.window.ARA_I18N, DATA: sandbox.window.ARA };
}

const { I18N, DATA } = loadTables();

/* ---------- the page must offer the release that is actually on disk --------

   The version is written by hand in four places: assets/data.js, the download
   line in assets/i18n.js (once per language), dl/manifest.json, and
   dl/install.sh. Nothing used to compare them, so a release pass that updated
   three of the four left a page offering one version while the installer
   pinned another, and no one noticed until a reader followed it by hand. The
   realistic failure is the six download lines, because English is the one
   everybody reads.

   So the render step refuses to publish a page that disagrees with the files
   beside it: every version must match, every artifact named in data.js must
   exist in dl/ at that size and sha256, and the manifest must say the same.
   A check someone has to remember to run is a check that will not run on the
   night it matters, which is why it lives here. */

const DL = path.join(ROOT, "dl");

function sha256Of(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function checkRelease() {
  const wrong = [];
  const say = (where, what) => wrong.push(`${where}: ${what}`);

  const pin = (fs.readFileSync(path.join(DL, "install.sh"), "utf8").match(/^VERSION="([^"]+)"/m) || [])[1];
  if (!pin) say("dl/install.sh", 'no VERSION="..." line to compare against');

  const manifest = JSON.parse(fs.readFileSync(path.join(DL, "manifest.json"), "utf8"));
  const arts = manifest.artifacts || [];
  if (!arts.length) say("dl/manifest.json", "lists no artifacts");

  const version = DATA.version || "";
  if (!version) say("assets/data.js", "no version");

  if (pin && version && pin !== version) {
    say("dl/install.sh", `VERSION="${pin}" but assets/data.js says ${version}`);
  }
  /* A platform may carry its own version: the Android build is versioned by
     the app, not by the desktop release, and data.js says which version it is
     in that asset's own `version`. The manifest also keeps the older artifacts
     beside the current one, so what has to hold is that the version the page
     offers for a platform is in the manifest, not that every row is that one. */
  const byOs = {};
  for (const a of arts) {
    (byOs[a.os] = byOs[a.os] || []).push(a.version);
  }
  for (const [os, a] of Object.entries(DATA.assets || {})) {
    if (!a || !a.name) continue;
    const declared = a.version || version;
    const have = byOs[os] || [];
    if (declared && !have.includes(declared)) {
      say("dl/manifest.json", `no ${os} artifact at ${declared}, the version data.js offers (has ${have.join(", ") || "none"})`);
    }
  }

  /* the download line, in every language the page offers */
  for (const lang of Object.keys(I18N)) {
    const pack = I18N[lang] && I18N[lang].t ? I18N[lang].t : {};
    const line = pack["dl.state"];
    if (!line) { say(`assets/i18n.js [${lang}]`, "dl.state is missing"); continue; }
    const found = String(line).match(/v?(\d+\.\d+\.\d+)/);
    if (!found) { say(`assets/i18n.js [${lang}]`, `dl.state names no version: ${line}`); continue; }
    if (version && found[1] !== version) {
      say(`assets/i18n.js [${lang}]`, `dl.state says ${found[1]} but assets/data.js says ${version}`);
    }
  }

  /* the files themselves, not just the numbers about them */
  for (const [os, a] of Object.entries(DATA.assets || {})) {
    if (!a || !a.name) continue;   // macOS is declared and not published
    const file = path.join(DL, a.name);
    if (!fs.existsSync(file)) {
      say(`dl/${a.name}`, `named in assets/data.js for ${os} but not present in dl/`);
      continue;
    }
    const size = fs.statSync(file).size;
    if (a.size && size !== a.size) say(`dl/${a.name}`, `${size} bytes on disk, ${a.size} in assets/data.js`);
    const sum = sha256Of(file);
    if (a.sha256 && sum !== a.sha256) {
      say(`dl/${a.name}`, `sha256 ${sum} on disk, ${a.sha256} in assets/data.js`);
    }
    // the manifest keeps older artifacts beside the current one, so match the
    // version this platform is offered at rather than the first row for it
    const wantVersion = a.version || DATA.version;
    const entry = arts.find((x) => x.os === os && x.version === wantVersion) ||
      arts.find((x) => x.os === os);
    if (!entry) { say("dl/manifest.json", `no ${os} artifact while assets/data.js names one`); continue; }
    if (entry.sha256 !== a.sha256) say("dl/manifest.json", `${os} sha256 ${entry.sha256}, assets/data.js ${a.sha256}`);
    if (entry.bytes !== a.size) say("dl/manifest.json", `${os} ${entry.bytes} bytes, assets/data.js ${a.size}`);
    if (entry.url && !entry.url.endsWith("/" + a.name)) {
      say("dl/manifest.json", `${os} url does not point at ${a.name}`);
    }
  }

  if (!wrong.length) return;
  console.error("render: the page and the release on disk disagree:");
  for (const w of wrong) console.error("  " + w);
  console.error("render: nothing was published from this run");
  process.exit(1);
}

checkRelease();
const AUTHOR = DATA.authorName || "";
const VERSION = DATA.version || "";

/* ---------- filling the markup ---------- */

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function text(lang, key) {
  const pack = I18N[lang] || {};
  const v = pack.t ? pack.t[key] : null;
  if (v != null) return v;
  const en = I18N.en && I18N.en.t ? I18N.en.t[key] : null;
  return en == null ? null : en;
}

/* Replace the content of every element that carries data-i18n. The element's
   own attributes are kept; only what sits between its tags changes. Nested
   elements of the same tag name are counted, so a wrapper cannot close the
   replacement early. */
function fillText(html, lang) {
  const open = /<([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?\bdata-i18n="([^"]+)"[^>]*)>/g;
  let out = "";
  let cursor = 0;
  let m;
  while ((m = open.exec(html)) !== null) {
    const tag = m[1];
    const key = m[3];
    const bodyStart = m.index + m[0].length;
    const closeRe = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
    closeRe.lastIndex = bodyStart;
    let depth = 1;
    let closeStart = -1;
    let closeEnd = -1;
    let c;
    while ((c = closeRe.exec(html)) !== null) {
      if (c[1] === "/") {
        depth -= 1;
        if (depth === 0) { closeStart = c.index; closeEnd = c.index + c[0].length; break; }
      } else {
        depth += 1;
      }
    }
    if (closeStart < 0) continue;
    const val = text(lang, key);
    if (val == null) { open.lastIndex = closeEnd; continue; }
    const winName = (DATA.assets && DATA.assets.windows && DATA.assets.windows.name) || "";
    out += html.slice(cursor, bodyStart) +
      String(val).replaceAll("{ver}", VERSION).replaceAll("{win}", winName);
    cursor = closeStart;
    open.lastIndex = closeEnd;
  }
  return out + html.slice(cursor);
}

function fillAttrs(html, lang) {
  html = html.replace(/<img\b([^>]*?)>/gi, (whole, attrs) => {
    const m = /data-i18n-alt="([^"]+)"/.exec(attrs);
    if (!m) return whole;
    const v = text(lang, m[1]);
    if (v == null) return whole;
    const clean = String(v).replace(/<[^>]+>/g, "");
    return attrs.replace(/\salt="[^"]*"/, "").length === attrs.length
      ? `<img${attrs} alt="${esc(clean)}">`
      : `<img${attrs.replace(/\salt="[^"]*"/, ` alt="${esc(clean)}"`)}>`;
  });
  html = html.replace(/<([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?\bdata-i18n-aria="([^"]+)"[^>]*)>/g,
    (whole, tag, attrs, key) => {
      const v = text(lang, key);
      if (v == null) return whole;
      const clean = String(v).replace(/<[^>]+>/g, "");
      const stripped = attrs.replace(/\saria-label="[^"]*"/, "");
      return `<${tag}${stripped} aria-label="${esc(clean)}">`;
    });
  return html;
}

/* A page in a subdirectory reaches the shared files one level up. */
function relocate(html) {
  return html
    .replace(/(href|src)="assets\//g, '$1="../assets/')
    .replace(/(href|src)="dl\//g, '$1="../dl/')
    .replace(/href="index\.html#/g, 'href="./#')
    .replace(/href="index\.html"/g, 'href="./"');
}

/* ---------- the head ---------- */

function jsonld(lang, page) {
  const pack = I18N[lang];
  const url = ORIGIN + PAGES[page].path(lang);
  const desc = (page === "limits" ? pack.limitsMeta : pack.meta).desc;
  const org = {
    "@type": "Organization",
    "@id": `${ORIGIN}/#org`,
    name: "Ara",
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/assets/icon.svg`,

  };
  if (page === "limits") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": url,
          url,
          name: pack.limitsMeta.title,
          description: desc,
          inLanguage: lang,
          isPartOf: { "@id": `${ORIGIN}/#site` },
          about: { "@id": `${ORIGIN}/#app` },
          publisher: { "@id": `${ORIGIN}/#org` }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Ara", item: `${ORIGIN}/` },
            { "@type": "ListItem", position: 2, name: (I18N[lang].t["lim.h1"] || "Limits & data").replace(/<[^>]+>/g, ""), item: url }
          ]
        }
      ]
    };
  }
  const linux = (DATA.assets && DATA.assets.linux && DATA.assets.linux.name) || "";
  const graph = [
    org,
    {
      "@type": "WebSite",
      "@id": `${ORIGIN}/#site`,
      url: `${ORIGIN}/`,
      name: "Ara",
      inLanguage: LANGS,
      publisher: { "@id": `${ORIGIN}/#org` }
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${ORIGIN}/#app`,
      name: "Ara",
      url: `${ORIGIN}/`,
      description: desc,
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "AI agent",
      operatingSystem: "Linux x86_64",
      softwareVersion: VERSION,
      downloadUrl: linux ? `${ORIGIN}/dl/${linux}` : `${ORIGIN}/`,
      softwareHelp: `${ORIGIN}/limits.html`,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      inLanguage: LANGS,
      // A stable path, not a dated one: structured data is read by machines that
      // keep what they were given, so a version in the filename turns into a
      // promise nobody remembers to keep. Each release overwrites
      // assets/shot-home-<lang>.png with that release's frame; the dated files
      // stay as history and the page's own frames still use them.
      screenshot: `${ORIGIN}/assets/shot-home-${lang === "ar" ? "ar" : "en"}.png`,
      publisher: { "@id": `${ORIGIN}/#org` },
      featureList: [
        (I18N[lang].t["cap1.t"] || "").replace(/<[^>]+>/g, ""),
        (I18N[lang].t["cap4.t"] || "").replace(/<[^>]+>/g, ""),
        (I18N[lang].t["cap5.t"] || "").replace(/<[^>]+>/g, ""),
        (I18N[lang].t["sec.c1.t"] || "").replace(/<[^>]+>/g, "")
      ].filter(Boolean)
    }
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

function routesFor(lang, page) {
  const base = lang === "en" ? "" : "../";
  const out = {};
  for (const l of LANGS) {
    out[l] = {};
    for (const p of Object.keys(PAGES)) {
      const target = (l === "en" ? "" : `${l}/`) + (p === "limits" ? "limits.html" : "");
      out[l][p] = base + target || "./";
    }
  }
  return out;
}

function headFor(lang, page) {
  const pack = I18N[lang];
  const title = (page === "limits" ? pack.limitsMeta : pack.meta).title;
  const desc = (page === "limits" ? pack.limitsMeta : pack.meta).desc;
  const url = ORIGIN + PAGES[page].path(lang);
  const image = `${ORIGIN}/assets/og-${lang}.png`;
  const alts = LANGS.filter((l) => l !== lang)
    .map((l) => `<meta property="og:locale:alternate" content="${LOCALE[l]}">`).join("\n");
  const hrefs = LANGS.map((l) =>
    `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${PAGES[page].path(l)}">`).join("\n");
  const xdefault = `<link rel="alternate" hreflang="x-default" href="${ORIGIN}${PAGES[page].path("en")}">`;
  const ld = JSON.stringify(jsonld(lang, page), null, 1).replace(/</g, "\\u003c");

  return `<!-- seo:head -->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${lang === "en" && page === "index" ? '<meta name="google-site-verification" content="bpwi4Ty5yGZOriNH1yQhTHKXeT0k3Ump2E-9xzoAud8">' : ""}
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="author" content="${esc(AUTHOR)}">
<link rel="canonical" href="${url}">
${hrefs}
${xdefault}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ara">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta property="og:locale" content="${LOCALE[lang]}">
${alts}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${image}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#080B0D" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#F4F7F7" media="(prefers-color-scheme: light)">
<script type="application/ld+json">
${ld}
</script>
<script>
/* The language before the first paint. A page that exists in one language
   locks it; the rest follow ?lang=, then the reader's stored choice, then the
   browser's list, then English. Nothing here uses the network. */
(function () {
  var known = { ar: "ar", tr: "tr", zh: "zh", ru: "ru", es: "es", en: "en" };
  var lock = document.documentElement.getAttribute("data-lang-lock");
  var lang = null;
  if (!lock) {
    try { lang = localStorage.getItem("ara:lang"); } catch (e) {}
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (q && known[q]) lang = q;
    if (!lang || !known[lang]) {
      var list = navigator.languages || [navigator.language || "en"];
      lang = "en";
      for (var i = 0; i < list.length; i++) {
        var code = String(list[i] || "").toLowerCase().split("-")[0];
        if (known[code]) { lang = known[code]; break; }
      }
    }
  } else {
    lang = known[lock] ? lock : "en";
  }
  var el = document.documentElement;
  el.lang = lang;
  el.dir = lang === "ar" ? "rtl" : "ltr";
})();
window.ARA_ROUTES = ${JSON.stringify(routesFor(lang, page))};
</script>
<!-- /seo:head -->`;
}

/* ---------- writing the pages ---------- */

function renderPage(page, lang) {
  const src = path.join(ROOT, PAGES[page].file);
  let html = fs.readFileSync(src, "utf8");
  html = fillText(html, lang);
  html = fillAttrs(html, lang);
  if (lang !== "en") html = relocate(html);

  const head = headFor(lang, page);
  const start = html.indexOf("<!-- seo:head -->");
  const end = html.indexOf("<!-- /seo:head -->");
  if (start < 0 || end < 0) throw new Error(`${page}: head markers missing`);
  html = html.slice(0, start) + head + html.slice(end + "<!-- /seo:head -->".length);

  html = html.replace(/<html\b([^>]*)>/, (whole, attrs) => {
    let a = attrs
      .replace(/\sdata-lang-lock="[^"]*"/g, "")
      .replace(/\slang="[^"]*"/g, "")
      .replace(/\sdir="[^"]*"/g, "");
    const lock = lang === "en" ? "" : ` data-lang-lock="${lang}"`;
    return `<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}"${a}${lock}>`;
  });

  const out = lang === "en" ? PAGES[page].file : path.join(lang, PAGES[page].file);
  const dest = path.join(ROOT, out);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  return out;
}

/* A page's <lastmod> is the date its served file last changed in git. The
   date understates freshness while a change is still uncommitted, and it is
   left out entirely when the tree has no history (a tarball, a shallow
   checkout): a lastmod Google cannot trust is worse than none, so nothing is
   invented here. */
function lastmodFor(files) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], {
      cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

function lastmodTag(files) {
  const date = lastmodFor(files);
  return date ? `    <lastmod>${date}</lastmod>\n` : "";
}

function sitemap() {
  const urls = [];
  for (const page of Object.keys(PAGES)) {
    for (const lang of LANGS) {
      const loc = ORIGIN + PAGES[page].path(lang);
      const alts = LANGS.map((l) =>
        `    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${PAGES[page].path(l)}"/>`).join("\n");
      const file = lang === "en" ? PAGES[page].file : `${lang}/${PAGES[page].file}`;
      urls.push(`  <url>
    <loc>${loc}</loc>
${lastmodTag([file])}${alts}
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${PAGES[page].path("en")}"/>
  </url>`);
    }
  }
  /* The guides are written by hand in two languages, so their entries carry
     the same three alternates their own <head> declares. */
  for (const slug of ["ollama", "approvals"]) {
    for (const prefix of ["", "ar/"]) {
      const file = `${prefix}guides/${slug}.html`;
      urls.push(`  <url>
    <loc>${ORIGIN}/${file}</loc>
${lastmodTag([file])}    <xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}/guides/${slug}.html"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${ORIGIN}/ar/guides/${slug}.html"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/guides/${slug}.html"/>
  </url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml);
  return urls.length;
}

/* ---------- the pages are checked before anyone sees them ----------

   An unclosed <div> is invisible to a person reading the markup and invisible
   in a diff; the browser closes it somewhere later and the page looks almost
   right. That happened once here, and the live site carried it until someone
   looked at a screenshot. So every generated page is counted before this
   script says it is done: the container tags must open and close the same
   number of times, and a mismatch is a failed render, not a warning. */

const CHECKED = ["div", "section", "article", "figure"];

function unbalanced(html) {
  /* scripts and styles are not markup a browser balances: a string in them
     that looks like a tag would make this count say the wrong thing */
  const markup = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const wrong = [];
  for (const tag of CHECKED) {
    const open = (markup.match(new RegExp("<" + tag + "\\b", "gi")) || []).length;
    const close = (markup.match(new RegExp("<\\/" + tag + "\\s*>", "gi")) || []).length;
    if (open !== close) wrong.push(`${tag} ${open} open, ${close} closed`);
  }
  return wrong;
}

function checkPages(files) {
  let bad = 0;
  for (const file of files) {
    const html = fs.readFileSync(path.join(ROOT, file), "utf8");
    const wrong = unbalanced(html);
    if (!wrong.length) continue;
    bad += 1;
    console.error(`render: ${file} does not balance: ${wrong.join("; ")}`);
  }
  if (bad) {
    console.error(`render: ${bad} page(s) unbalanced - nothing was published from this run`);
    process.exit(1);
  }
}

const written = [];
for (const page of Object.keys(PAGES)) {
  for (const lang of LANGS) written.push(renderPage(page, lang));
}
checkPages(written);
const n = sitemap();
console.log(`wrote ${written.length} pages and ${n} sitemap entries`);
for (const w of written) console.log("  " + w);
