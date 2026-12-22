/* Ara site behaviour: language, copy, release facts, and the motion on the
   home page. No dependencies, no network, nothing tracked.
   Every visible string comes from assets/i18n.js; this file only decides which
   language is showing and when things move. */
(function () {
  "use strict";

  var D = window.ARA || { assets: {} };
  var I18N = window.ARA_I18N || {};
  var CODE = { en: "EN", ar: "ع", tr: "TR", zh: "中", ru: "RU", es: "ES" };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  var state = { lang: "en" };

  function t(key) {
    var pack = I18N[state.lang] || I18N.en;
    var v = pack && pack.t ? pack.t[key] : null;
    if (v == null && I18N.en && I18N.en.t) v = I18N.en.t[key];
    return v == null ? "" : v;
  }

  /* ---------- commands ---------- */

  function codeFor(key) {
    var a = D.assets || {};
    var linux = (a.linux && a.linux.name) || "ara-linux-x86_64";
    var win = (a.windows && a.windows.name) || "ara-windows-x86_64.exe";
    switch (key) {
      case "hero":
        /* once a release exists the hero line stands on its own: fetch, run.
           Until then it names the file it will use, and the page says so. */
        /* the published file is a .tar.gz, so the command unpacks it first;
           running the download itself fails with "Exec format error" */
        if (D.published === true && D.releaseBase) {
          return "curl -fsSL " + String(D.releaseBase).replace(/\/?$/, "/") + linux +
            " -o ara.tar.gz && tar xzf ara.tar.gz && ./ara";
        }
        return "tar xzf " + linux + " && ./ara";
      case "linux-verify": return "sha256sum " + linux;
      case "linux-run": return "tar xzf " + linux + "\n./ara";
      case "win-verify": return "Get-FileHash .\\" + win + " -Algorithm SHA256";
      case "win-run": return ".\\" + win;
    }
    return "";
  }

  function renderCode() {
    $$("[data-code]").forEach(function (box) {
      var text = codeFor(box.getAttribute("data-code"));
      box.textContent = "";
      if (box.tagName === "CODE") { box.textContent = text; return; }
      var pre = document.createElement("pre");
      pre.textContent = text;
      box.appendChild(pre);
      /* the hero's command is copied by the button above it, so it carries no
         second control of its own */
      if (box.classList.contains("hero-cmd")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy";
      btn.setAttribute("aria-label", t("hero.copy"));
      btn.textContent = "⧉";
      btn.addEventListener("click", function () {
        copy(text);
        btn.textContent = "✓";
        setTimeout(function () { btn.textContent = "⧉"; }, 1600);
      });
      box.appendChild(btn);
    });
  }

  /* the browser's own chrome follows the page's ground, read from the token, so
     even the one colour the HTML would otherwise carry stays in the CSS */
  function themeColor() {
    var meta = $('meta[name="theme-color"]');
    if (!meta) return;
    var v = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
    if (v) meta.setAttribute("content", v);
  }

  /* ---------- release facts ---------- */

  function renderFacts() {
    $$("[data-ver]").forEach(function (el) { el.textContent = "v" + (D.version || "—"); });

    /* The line under the hero command says the first release is not out yet and
       that the command is for it. Once a real file is published the command
       fetches that file, so the note is no longer true and goes away. */
    var released = D.published === true && !!D.releaseBase;
    $$(".rel").forEach(function (el) { el.hidden = released; });

    /* The build identity is the string `ara version` prints, and it is only
       known once a release build exists. Until then it is empty in data.js and
       the page shows none: a hash the published file never printed is worse
       than no hash. */
    var identity = (D.versionLine && String(D.versionLine).trim()) || "";
    $$("[data-build-identity]").forEach(function (el) { el.hidden = !identity; });
    $$("[data-version-line]").forEach(function (el) { el.textContent = identity; });

    ["linux", "windows", "android"].forEach(function (plat) {
      var a = (D.assets || {})[plat] || {};
      $$('[data-asset-name="' + plat + '"]').forEach(function (el) {
        el.textContent = a.name || "";
        /* no published file: the whole name row goes, not a dash in a box */
        var row = el.closest ? el.closest(".file") : null;
        (row || el).hidden = !a.name;
      });
      var live = D.published === true && !!D.releaseBase && !!a.name;
      $$('[data-asset-slot="' + plat + '"]').forEach(function (slot) {
        slot.textContent = "";
        if (!live) return;
        var btn = document.createElement("a");
        btn.className = "btn p";
        btn.href = String(D.releaseBase).replace(/\/?$/, "/") + a.name;
        btn.textContent = t("dl.get");
        slot.appendChild(btn);
      });
      $$('[data-asset-wait="' + plat + '"]').forEach(function (el) { el.hidden = live; });
    });

    var addr = (D.contactLocal && D.contactDomain) ? D.contactLocal + "@" + D.contactDomain : "";
    $$("[data-contact-link]").forEach(function (el) {
      if (!addr) return;
      el.textContent = addr;
      el.dir = "ltr";
      el.classList.add("bidi-ltr");
      el.href = "mailto:" + addr;
    });

    $$("[data-author-name]").forEach(function (el) {
      var v = D.authorName;
      if (v && String(v).indexOf("PLACEHOLDER") !== 0) {
        el.textContent = v;
        el.removeAttribute("title");
        el.classList.remove("pending");
      }
    });
  }

  /* ---------- language ---------- */

  function applyLang(lang, remember) {
    state.lang = I18N[lang] ? lang : "en";
    var pack = I18N[state.lang];
    var rtl = pack.dir === "rtl";
    var root = document.documentElement;
    root.lang = state.lang;
    root.dir = rtl ? "rtl" : "ltr";
    root.setAttribute("data-lang", state.lang);

    $$("[data-i18n]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n"));
      if (!val) return;
      if (val.indexOf("<") >= 0) el.innerHTML = val; else el.textContent = val;
      /* A sentence may name the version or the Windows file. Both come from
         data.js, so the words move with the release instead of going stale. */
      var tokens = {
        ver: D.version || "—",
        win: (D.assets && D.assets.windows && D.assets.windows.name) || ""
      };
      Object.keys(tokens).forEach(function (k) {
        if (val.indexOf("{" + k + "}") < 0) return;
        var re = new RegExp("\\{" + k + "\\}", "g");
        if (el.childElementCount === 0) el.textContent = el.textContent.replace(re, tokens[k]);
        else el.innerHTML = el.innerHTML.replace(re, tokens[k]);
      });
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });
    setShot();

    var btn = $("[data-lang-btn]");
    if (btn) {
      var codeEl = $("[data-lang-code]", btn);
      if (codeEl) codeEl.textContent = (I18N[state.lang] && I18N[state.lang].name) || "English";
      btn.setAttribute("aria-label", t("lang.label"));
    }
    $$("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.getAttribute("data-set-lang") === state.lang));
    });

    renderCode();
    renderFacts();
    renderDownloads();
    themeColor();
    sizeDemo();
    startDemo();
    if (remember) { try { localStorage.setItem("ara:lang", state.lang); } catch (e) {} }
  }

  function buildLangMenu() {
    var list = $("[data-lang-list]");
    if (!list) return;
    list.textContent = "";
    Object.keys(I18N).forEach(function (code) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "option");
      b.setAttribute("data-set-lang", code);
      b.setAttribute("lang", code);
      b.textContent = I18N[code].name;
      b.addEventListener("click", function () {
        /* Every language has its own address, so a chosen language can be
           linked, indexed and shared. The menu goes there instead of
           rewriting the page in place; the string table stays the same. */
        var routes = window.ARA_ROUTES || null;
        var page = document.documentElement.getAttribute("data-page") || "index";
        var to = routes && routes[code] ? routes[code][page] : null;
        try { localStorage.setItem("ara:lang", code); } catch (e) {}
        if (to != null) {
          closeMenu();
          var target = new URL(to, location.href);
          if (target.href !== location.href || code !== state.lang) location.href = target.href;
          return;
        }
        applyLang(code, true);
        closeMenu();
        var trigger = $("[data-lang-btn]");
        if (trigger) trigger.focus();
      });
      li.appendChild(b);
      list.appendChild(li);
    });
  }

  function closeMenu() {
    var menu = $("[data-lang-menu]");
    var list = $("[data-lang-list]");
    var btn = $("[data-lang-btn]");
    if (list) list.hidden = true;
    if (menu) menu.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  /* ---------- copy, with the label doing the talking ---------- */

  var labelTimer = null;
  function copy(text) {
    var done = function () {
      $$("[data-copy]").forEach(function (b) {
        var label = $("[data-copy-label]", b) || b;
        if (!b.getAttribute("data-label")) b.setAttribute("data-label", label.textContent);
        b.classList.add("copied");
        label.textContent = t("hero.copied");
        clearTimeout(labelTimer);
        labelTimer = setTimeout(function () {
          b.classList.remove("copied");
          label.textContent = t("hero.copy");
        }, 2000);
      });
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
    } else {
      fallback(text, done);
    }
  }
  function fallback(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------- the demo: a real exchange, typed out ---------- */

  /* One height for every language: measure the tallest of the six at the
     current width and hold the window there, so switching language never
     moves the page and no line is ever cut. */
  var sizeTimer = null;
  function sizeDemo() {
    var demo = $("[data-demo]");
    if (!demo) return;
    var body = $(".demo-body", demo);
    if (!body) return;
    var probe = document.createElement("div");
    probe.className = "demo-body";
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:absolute;left:0;right:0;top:0;height:auto;" +
      "visibility:hidden;pointer-events:none;min-height:0";
    demo.appendChild(probe);
    var tallest = 0;
    Object.keys(I18N).forEach(function (code) {
      var pack = I18N[code].t || {};
      probe.textContent = "";
      var you = document.createElement("p");
      you.className = "demo-line you";
      you.innerHTML = '<span class="pr">›</span><span></span>';
      you.lastChild.textContent = pack["demo.you"] || "";
      probe.appendChild(you);
      ["ara1", "ara2"].forEach(function (k) {
        var p = document.createElement("p");
        p.className = "demo-line ara";
        p.textContent = pack["demo." + k] || "";
        probe.appendChild(p);
      });
      var perm = document.createElement("div");
      perm.className = "demo-perm show";
      var q = document.createElement("p");
      q.className = "q";
      q.textContent = pack["demo.perm"] || "";
      perm.appendChild(q);
      probe.appendChild(perm);
      var ok = document.createElement("p");
      ok.className = "demo-line ok show";
      ok.textContent = pack["demo.ok"] || "";
      probe.appendChild(ok);
      tallest = Math.max(tallest, probe.scrollHeight);
    });
    probe.remove();
    if (tallest) body.style.height = Math.ceil(tallest + 4) + "px";
  }

  var demoToken = 0;
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function startDemo() {
    var box = $("[data-demo]");
    if (!box) return;
    var token = ++demoToken;
    var you = $("[data-demo-you]", box);
    var a1 = $("[data-demo-a1]", box);
    var a2 = $("[data-demo-a2]", box);
    var perm = $("[data-demo-perm]", box);
    var allow = $("[data-demo-allow]", box);
    var deny = $("[data-demo-deny]", box);
    var ok = $("[data-demo-ok]", box);
    /* the "logged" line is a p.demo-line; its span holds the text, the line
       holds the state, so the class goes on the line and never on the span */
    var okLine = ok && ok.closest ? ok.closest(".demo-line.ok") : ok;
    if (!you || !a1 || !a2 || !perm || !allow || !deny || !ok) return;

    var lines = [t("demo.you"), t("demo.ara1"), t("demo.ara2"), t("demo.perm"), t("demo.allow"), t("demo.ok")];
    var denyText = t("demo.deny");

    function clear() {
      [you, a1, a2, $("[data-demo-perm-text]", box) || perm, ok].forEach(function (el) {
        if (el) el.textContent = "";
      });
      perm.classList.remove("show", "approved");
      if (okLine) okLine.classList.remove("show");
      allow.textContent = lines[4];
      if (deny) deny.textContent = denyText;
    }

    function type(el, text, alive) {
      return new Promise(function (resolve) {
        var i = 0;
        var step = Math.max(9, Math.min(34, Math.round(640 / Math.max(1, text.length))));
        (function tick() {
          if (!alive()) return resolve();
          if (i >= text.length) { el.classList.remove("typing"); return resolve(); }
          el.classList.add("typing");
          el.textContent = text.slice(0, ++i);
          setTimeout(tick, step);
        })();
      });
    }

    /* the finished exchange, held still, for anyone who asked for less motion */
    function still() {
      clear();
      you.textContent = lines[0];
      a1.textContent = lines[1];
      a2.textContent = lines[2];
      perm.classList.add("show", "approved");
      $("[data-demo-perm-text]", box).textContent = lines[3];
      allow.textContent = lines[4];
      if (deny) deny.textContent = denyText;
      ok.textContent = lines[5];
      if (okLine) okLine.classList.add("show");
    }

    if (reduce) { still(); return; }

    var alive = function () { return token === demoToken; };

    (async function loop() {
      for (;;) {
        if (!alive()) return;
        clear();
        await sleep(320);
        if (!alive()) return;
        await type(you, lines[0], alive);
        await sleep(420);
        if (!alive()) return;
        await type(a1, lines[1], alive);
        await sleep(220);
        if (!alive()) return;
        await type(a2, lines[2], alive);
        await sleep(420);
        if (!alive()) return;
        $("[data-demo-perm-text]", box).textContent = lines[3];
        perm.classList.add("show");
        await sleep(760);
        if (!alive()) return;
        perm.classList.add("approved");
        await sleep(300);
        if (!alive()) return;
        await type(ok, lines[5], alive);
        if (okLine) okLine.classList.add("show");
        await sleep(2600);
        if (!alive()) return;
      }
    })();
  }

  /* ---------- motion ---------- */

  function reveals() {
    var items = $$("[data-reveal]");
    if (!items.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var i = Number(el.getAttribute("data-reveal") || 0);
        el.style.transitionDelay = (i * 90) + "ms";
        el.classList.add("in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  function heroIn() {
    if (reduce) return;
    document.body.classList.add("is-in");
  }

  /* ---------- the download row ----------
     Three platforms, read from data.js. The buttons are real links the day the
     release exists and plain disabled buttons until then, so nothing on the
     page is clickable and 404s. A platform nobody has run says so, quietly, in
     the same voice as the release note. */

  function fmtSize(bytes) {
    var n = Number(bytes) || 0;
    if (n <= 0) return "";
    /* a megabyte is a million bytes here, so the number on the page is the
       number the file host and every other download page shows */
    var mb = n / 1e6;
    if (mb >= 1) return (mb >= 100 ? Math.round(mb) : Math.round(mb * 10) / 10) + " MB";
    return Math.max(1, Math.round(n / 1e3)) + " KB";
  }

  function renderDownloads() {
    var row = $("[data-dl-row]");
    if (!row) return;
    row.textContent = "";

    /* Four files: the desktop pair, a macOS slot that stays empty until a Mac
       build exists, and the phone build, which says on its own card that it has
       not been run on a phone. */
    var order = ["linux", "macos", "windows", "android"];
    var live = D.published === true && !!D.releaseBase;

    order.forEach(function (plat) {
      var a = (D.assets || {})[plat] || {};
      var ready = live && !!a.name;
      var el = document.createElement(ready ? "a" : "button");
      el.className = "dl-btn";
      if (ready) {
        el.href = String(D.releaseBase).replace(/\/?$/, "/") + a.name;
        el.setAttribute("download", "");
      } else {
        el.type = "button";
        el.disabled = true;
        el.setAttribute("aria-disabled", "true");
      }

      var os = document.createElement("span");
      os.className = "dl-os";
      os.textContent = t("dl.os" + plat);
      el.appendChild(os);

      var bits = [];
      if (a.arch) bits.push(a.arch);
      if (a.size) bits.push(fmtSize(a.size));
      if (bits.length) {
        var meta = document.createElement("span");
        meta.className = "dl-meta";
        meta.textContent = bits.join(" · ");
        el.appendChild(meta);
      }

      if (!a.name) {
        /* no published file: the card says so instead of looking broken */
        var ny = document.createElement("span");
        ny.className = "dl-tag";
        ny.textContent = t("dl.notyet");
        el.appendChild(ny);
      }

      if (a.note) {
        var note = document.createElement("span");
        note.className = "dl-note";
        note.textContent = t(a.note);
        el.appendChild(note);
      }

      /* a tag only when this platform names its own caveat: falling back to a
         generic one put "not run on Windows" inside the Android card */
      if (a.proven === false && a.untestedKey) {
        var tag = document.createElement("span");
        tag.className = "dl-tag";
        tag.textContent = t(a.untestedKey);
        el.appendChild(tag);
      }

      var cell = document.createElement("div");
      cell.className = "dl-cell";
      cell.appendChild(el);

      row.appendChild(cell);
    });

    var box = $("[data-dl-hash]");
    if (!box) return;
    box.textContent = "";

    var sums = order.map(function (plat) { return (D.assets || {})[plat] || {}; })
      .filter(function (a) { return !!a.sha256 && !!a.name; });

    if (sums.length) {
      sums.forEach(function (a) {
        var p = document.createElement("p");
        p.className = "dl-sum";
        var code = document.createElement("code");
        code.textContent = a.sha256 + "  " + a.name;
        if (a.sumFile && live) {
          /* the checksum file itself is published beside the file */
          var sumLink = document.createElement("a");
          sumLink.href = String(D.releaseBase).replace(/\/?$/, "/") + a.name + ".sha256";
          sumLink.setAttribute("download", "");
          sumLink.appendChild(code);
          p.appendChild(sumLink);
        } else {
          p.appendChild(code);
        }
        box.appendChild(p);
      });
    } else {
      var wait = document.createElement("p");
      wait.className = "dl-sum";
      wait.textContent = t("dl.hashwait");
      box.appendChild(wait);
    }

    var check = document.createElement("p");
    check.className = "dl-check";
    check.appendChild(document.createTextNode(t("dl.check") + " "));
    ["sha256sum <file>", "shasum -a 256 <file>"].forEach(function (cmd, i) {
      if (i) {
        var sep = document.createElement("span");
        sep.className = "sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        check.appendChild(sep);
      }
      var c = document.createElement("code");
      c.textContent = cmd;
      check.appendChild(c);
      if (i === 1) {
        var note = document.createElement("span");
        note.className = "dl-tag";
        note.textContent = " " + t("dl.macnote");
        check.appendChild(note);
      }
    });
    box.appendChild(check);

    /* The way back. Exactly one previous pair is kept, so a build that
       installs and then will not start has somewhere to go. The current
       release stays above; this line moves with each release. */
    var prev = D.previous || null;
    var pbox = $("[data-dl-prev]");
    if (pbox && prev && prev.version && prev.assets) {
      pbox.hidden = false;
      pbox.textContent = "";
      var lead = document.createElement("p");
      lead.className = "dl-prev-lead";
      lead.textContent = t("dl.previous").replace("{prev}", prev.version);
      pbox.appendChild(lead);
      ["linux", "windows", "android"].forEach(function (plat) {
        var a = prev.assets[plat];
        if (!a || !a.name) return;
        var line = document.createElement("p");
        /* a file name and a size are data, not prose: the line is laid out
           left to right with its own gap, so an Arabic page cannot push the
           size into the name or move the separator to the wrong end */
        line.className = "dl-sum dl-prev-file";
        line.dir = "ltr";
        var link = document.createElement("a");
        link.href = String(D.releaseBase).replace(/\/?$/, "/") + a.name;
        link.setAttribute("download", "");
        link.textContent = a.name;
        line.appendChild(link);
        if (a.size) {
          var sep = document.createElement("span");
          sep.className = "sep";
          sep.textContent = "\u00b7";
          line.appendChild(sep);
          var meta = document.createElement("span");
          meta.className = "dl-meta";
          meta.textContent = fmtSize(a.size);
          line.appendChild(meta);
        }
        pbox.appendChild(line);
        if (a.sha256) {
          var hashLine = document.createElement("p");
          hashLine.className = "dl-sum dl-prev-hash";
          var code = document.createElement("code");
          code.textContent = a.sha256 + "  " + a.name;
          hashLine.appendChild(code);
          pbox.appendChild(hashLine);
        }
      });
    }
  }

  /* ---------- the captures ---------- */
  /* One rule: a page shows the captures of its own language where they exist.
     Where a language has none, the English frame stands in and the note under
     the section says which interface is in the picture; a language with no
     frame at all closes the slot rather than leaving a broken image. Nothing is
     ever cropped into a shape it was not photographed in. Paths live in
     data.js. */
  var PHONE = "(max-width:639px)";

  /* A language page lives one folder down (/ar/, /tr/ …), so the paths in
     data.js — written once, from the site root — need that step in front of
     them. The rule reads the address rather than a second copy of the list. */
  var DIR = location.pathname.replace(/[^/]*$/, "");
  var BASE = /(^|\/)(ar|tr|zh|ru|es)\/$/.test(DIR) ? "../" : "";
  function withBase(src) {
    if (!src) return src;
    if (/^([a-z]+:|\/|\.\.\/)/i.test(src)) return src;
    return BASE + src;
  }

  function shotFor(lang, key) {
    var byLang = D.shots || {};
    var pack = byLang[lang] || null;
    if (pack && pack[key]) return pack[key];
    var en = byLang.en || {};
    return en[key] || "";
  }

  function shotForPhone(lang) {
    var map = D.shotsPhone || {};
    return map[lang] || map.en || "";
  }

  /* the hero window is the only one that changes with the breakpoint; the three
     frames inside the app are always the wide capture */
  function setShot() {
    var phone = !!(window.matchMedia && window.matchMedia(PHONE).matches);
    var borrowed = false;
    $$("[data-shot]").forEach(function (img) {
      var key = img.getAttribute("data-shot") || "home";
      var pack = (D.shots || {})[state.lang] || {};
      var own = key === "home" && phone ? shotForPhone(state.lang) : (pack[key] || "");
      var src = withBase(own || (key === "home" && phone ? shotForPhone("en") : shotFor(state.lang, key)));
      if (!own && src) borrowed = true;
      var box = img.closest ? (img.closest(".shot") || img.closest(".feature")) : null;
      if (!src) {
        // nothing to show is not the same as nothing to say
        if (box) box.hidden = true;
        return;
      }
      if (box) box.hidden = false;
      if (img.getAttribute("src") !== src) img.src = src;
      /* a capture is cropped where its last row ends, so each file has its own
         height: reserve the shared ratio first, then show the frame unstretched */
      ownRatio(img);
    });
    var cap = $("[data-shot-cap]");
    var note = $("[data-shot-note]");
    var hero = $(".shot");
    if (cap) cap.hidden = !hero || hero.hidden;
    if (note) note.hidden = !borrowed;
  }

  function ownRatio(img) {
    var set = function () {
      if (img.naturalWidth) img.style.aspectRatio = img.naturalWidth + " / " + img.naturalHeight;
    };
    if (img.complete && img.naturalWidth) set();
    else if (!img.getAttribute("data-ratio-bound")) {
      img.setAttribute("data-ratio-bound", "1");
      img.addEventListener("load", set);
    }
  }

  function shotBreakpoint() {
    if (!window.matchMedia) return;
    var mq = window.matchMedia(PHONE);
    var on = function () { setShot(); };
    if (mq.addEventListener) mq.addEventListener("change", on);
    else if (mq.addListener) mq.addListener(on);
  }

  /* a capture that fails to load closes the slot: a broken image, or another
     language's frame in its place, is worse than no frame at all */
  function shotFallback() {
    $$("[data-shot]").forEach(function (img) {
      img.addEventListener("error", function () {
        var box = img.closest ? (img.closest(".shot") || img.closest(".feature")) : null;
        if (box) box.hidden = true;
        var cap = $("[data-shot-cap]");
        if (cap && box && box.classList.contains("shot")) cap.hidden = true;
      });
    });
  }

  /* ---------- boot ---------- */

  /* ?lang= first, then what the reader chose before, then their browser */
  var pick = araPickLang();
  var boot = pick.lang;

  shotFallback();
  shotBreakpoint();
  buildLangMenu();
  applyLang(boot, pick.chosen);

  var langBtn = $("[data-lang-btn]");
  var langList = $("[data-lang-list]");
  if (langBtn && langList) {
    langBtn.addEventListener("click", function () {
      var open = langList.hidden;
      langList.hidden = !open;
      langBtn.setAttribute("aria-expanded", String(open));
      var menu = $("[data-lang-menu]");
      if (menu) menu.classList.toggle("open", open);
      if (open) {
        var cur = $('[data-set-lang="' + state.lang + '"]', langList);
        if (cur) cur.focus();
      }
    });
    document.addEventListener("click", function (e) {
      var menu = $("[data-lang-menu]");
      if (menu && !menu.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); langBtn.focus(); }
    });
  }

  /* A copy button either names a command it builds from data.js, or - with an
     empty key - copies the command printed beside it, which is the hero's
     install line: one string on the page, one place it comes from. */
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var key = b.getAttribute("data-copy");
      var near = key ? null : (b.parentElement && b.parentElement.querySelector("code"));
      copy(key ? codeFor(key) : (near ? near.textContent : ""));
    });
  });

  /* the primary button has a job today, before any binary exists: show the
     thing moving. It never copies a command nobody can run yet. */
  $$("[data-demo-jump]").forEach(function (b) {
    b.addEventListener("click", function () {
      var demo = $("[data-demo]");
      if (!demo) return;
      demo.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      startDemo();
      demo.classList.add("live");
      setTimeout(function () { demo.classList.remove("live"); }, 1800);
    });
  });

  /* ---------- the theme ----------
     The site opens in the app's default theme, midnight. Paper is the app's
     other light theme and it is the reader's choice, stored here, never
     inferred from the clock: someone comparing this page to the app at six in
     the morning should see the same colours. */
  (function theme() {
    var KEY = "ara:site-theme";
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === "paper") root.setAttribute("data-theme", "paper");
    $$("[data-theme-btn]").forEach(function (b) {
      b.addEventListener("click", function () {
        var paper = root.getAttribute("data-theme") === "paper";
        if (paper) root.removeAttribute("data-theme");
        else root.setAttribute("data-theme", "paper");
        try { localStorage.setItem(KEY, paper ? "midnight" : "paper"); } catch (e) {}
      });
    });
  })();

  /* the window answers the pointer: two degrees, on a desktop that has one,
     and only when the reader has not asked the page to keep still */
  (function tilt() {
    if (reduce || !fine) return;
    var frame = $(".hero-shot .matte");
    if (!frame) return;
    var raf = 0;
    frame.addEventListener("pointermove", function (e) {
      var r = frame.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var x = (e.clientX - r.left) / r.width - .5;
      var y = (e.clientY - r.top) / r.height - .5;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        frame.style.transform =
          "perspective(1400px) rotateX(" + (-y * 1.6).toFixed(2) + "deg) rotateY(" +
          (x * 2).toFixed(2) + "deg) translateY(-2px)";
      });
    });
    frame.addEventListener("pointerleave", function () { frame.style.transform = ""; });
  })();

  heroIn();
  reveals();
  sizeDemo();
  window.addEventListener("resize", function () {
    clearTimeout(sizeTimer);
    sizeTimer = setTimeout(sizeDemo, 160);
  }, { passive: true });
})();
