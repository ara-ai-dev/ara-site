/* Ara site behaviour: language, release facts, copy buttons.
   No dependencies. Arabic is in the markup, English lives in the table below,
   and both are applied from tables so the two can never drift apart silently.
   The scripts load at the end of the body without defer, so the language is
   applied before the first paint and nobody sees the page flip. */
(function () {
  "use strict";

  var D = window.ARA || { assets: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var AR = {
    "brand.aria": "آرا — الصفحة الرئيسية",
    "nav.limits": "الحدود والبيانات",
    "nav.home": "الرئيسية",
    "lang.aria": "اللغة",
    "copy.aria": "انسخ",
    "copy.done": "تم النسخ",

    "hero.h1": "وكيل ذكاء اصطناعي في طرفيتك.",
    "hero.lede": "يعمل على جهازك، ويسأل قبل أن ينفّذ، ويحفظ سجلًا بالهاش لكل خطوة.",
    "hero.copy": "انسخ الأمر",

    "card1.t": "يعمل على جهازك",
    "card1.p": "النموذج والسجل على قرصك.",
    "card2.t": "يسأل قبل أن ينفّذ",
    "card2.p": "كل استدعاء أداة يمرّ على سياسة تراها.",
    "card3.t": "سجل متسلسل بالهاش",
    "card3.p": "كل خطوة تحمل بصمة التي قبلها.",

    "rel.line": "الإصدار الأول لم يصدر بعد؛ هذا الأمر يعمل مع أول نسخة.",
    "rel.link": "الحدود والبيانات",

    "foot.lic": "مزدوج: <bdi dir=\"ltr\">MIT</bdi> أو <bdi dir=\"ltr\">Apache-2.0</bdi>",
    "foot.contact": "تواصل",
    "foot.copy": "حقوق النشر (c) 2026 <bdi>علاء محمود البدوي</bdi>",

    "about.kicker": "عن آرا",
    "about.made": "من صنعه",

    "lim.h1": "الحدود والبيانات",
    "lim.lede": "ما أُثبت وما لم يُثبت، وإلى أين تذهب بياناتك، وما هي الملفات.",
    "lim.h2": "الحدود",
    "lim.1": "الإصدار {ver}. برنامج فتِيّ: توقّع خشونة في الحواف، واقرأ السجل حين يفاجئك شيء.",
    "lim.2": "النسخة التي شُغّلت هنا بُنيت من هذا الكود على هذا الجهاز، والملف المنشور سيُبنى من الكود نفسه. ولم يُشغَّل آرا على ويندوز بعد.",
    "lim.3": "لا نموذج مضمّن. الجودة والسرعة للنموذج لا لآرا، وهذه الصفحة لا تنشر أي قياسات أداء.",
    "lim.4": "التطبيق المصغّر في تليجرام يحتاج نفقًا عامًا. يستطيع آرا تثبيت cloudflared لك، لكنه يعرض عليك الملف والبصمة أولًا ولا يثبّت شيئًا دون موافقتك.",
    "lim.5": "سجل التدقيق سجل محلي: يبيّن ما حدث على جهازك وهل تغيّر الملف بعده. وهو ليس شهادة من طرف ثالث.",
    "lim.6": "الأذونات سياسة آرا نفسها، وكل قرار يتخذه يُكتب في السجل الذي تقرأه.",

    "data.h2": "إلى أين تذهب بياناتك",
    "data.localh": "البناء الذي يمكنك تنزيله اليوم",
    "data.localp": "المسار الافتراضي محلي بالكامل. النموذج يعمل على جهازك، وسجل التدقيق يُكتب على قرصك، ولا يخرج شيء إلى أي خادم. الشبكة تُستخدم مرة واحدة لجلب النموذج وبيئة التشغيل، وبعدها يعمل بلا إنترنت.",
    "data.cloudtag": "ليس في هذا البناء",
    "data.cloudh": "وضع سحابي اختياري",
    "data.cloudp": "قيد العمل، وليس في هذا البناء. حين يصدر، لن يحمل العميل سوى توكن آرا، وتبقى مفاتيح المزوّدين على الخادم. لا شيء منه يعمل اليوم، وهذه الصفحة لن تدّعي غير ذلك.",
    "data.pagep": "وهذه الصفحة نفسها: بلا تحليلات، وبلا كوكيز، وبلا أي طلب إلى طرف ثالث.",

    "dl.h2": "الملفات",
    "dl.linux": "لينكس · x86_64",
    "dl.windows": "ويندوز · x86_64",
    "dl.get": "تنزيل",
    "dl.wait": "الإصدار الأول قادم. سيُنشر الملف وبصمته هنا حين يصدر.",
    "dl.linuxnote": "ELF 64 بت، x86-64. بُنيت من هذا الكود وشُغّلت على لينكس.",
    "dl.winwarn": "PE32+ console، x86-64. نسخة ويندوز من الكود نفسه. لم يُشغَّل آرا على ويندوز بعد.",
    "dl.note": "كل نسخة تُبنى من الكود نفسه وتُنشر كملف واحد، لا مثبّت. بلا خطوة بناء، وبلا مدير حزم، وبلا أي شيء يُضاف إلى نظامك.",

    "try.h2": "ما يحدث في أول تشغيل",
    "try.s3p": "لا يجد آرا إعدادًا، فيجهّز ما يحتاجه بنفسه: ينزّل محرّك llama.cpp المثبّت على إصداره ويتحقّق من بصمته قبل أن يفكّ شيئًا، ثم ينزّل النموذج الأكبر الذي يناسب جهازك بأريحية، لا الأكبر الذي يتّسع له بالكاد، ويحسب نافذة السياق المتاحة، ويشغّل النموذج، ويكتب ملف التعريف، ثم يفتح محادثة.",
    "try.s3p2": "ولو كان على جهازك مشغّل يعمل أصلًا (Ollama أو LM Studio أو vLLM أو llama-server) يستخدمه بدل أن ينزّل محرّكًا ثانيًا. ولو لم يتّسع أي نموذج، أو تعذّر التنزيل، يقول لك ما حدث ويعرض عليك الطريقين: مشغّلًا محليًا تثبّته أنت، أو مزوّدًا بمفتاح.",
    "try.more": "اسم الملف على حسب المنصة، والبرنامج داخله اسمه <code>ara</code>. شغّله بالاسم الذي نزّلته، أو انقله إلى <code>~/.local/bin/ara</code> لتناديه بـ<code>ara</code>. و<code>doctor</code> يفحص الإعداد، و<code>--help</code> يعرض الأوامر، و<code>version</code> يطبع الإصدار والبصمة التي بُني منها.",
    "try.models": "آرا لا يضمّ نموذجًا. يعمل مع نموذج على جهازك، وأي نقطة وصول متوافقة مع OpenAI تعمل أيضًا لو فضّلت نموذجًا عن بُعد."
  };

  var EN = {
    "brand.aria": "Ara — home",
    "nav.limits": "Limits & data",
    "nav.home": "Home",
    "lang.aria": "Language",
    "copy.aria": "Copy",
    "copy.done": "Copied",

    "hero.h1": "An AI agent in your terminal.",
    "hero.lede": "It runs on your machine, asks before it acts, and keeps a hash-chained log.",
    "hero.copy": "Copy the command",

    "card1.t": "Runs on your machine",
    "card1.p": "The model and the log stay on your disk.",
    "card2.t": "Asks before it acts",
    "card2.p": "Every tool call goes through a policy you can see.",
    "card3.t": "A hash-chained log",
    "card3.p": "Every step carries the hash of the one before it.",

    "rel.line": "The first release is not out yet; this command works with the first one.",
    "rel.link": "Limits & data",

    "foot.lic": "MIT OR Apache-2.0",
    "foot.contact": "Contact",
    "foot.copy": "Copyright (c) 2026 <bdi>علاء محمود البدوي</bdi>",

    "about.kicker": "About",
    "about.made": "Who made it",

    "lim.h1": "Limits & data",
    "lim.lede": "What Ara has proven and what it has not, where your data goes, and what the files are.",
    "lim.h2": "Limits",
    "lim.1": "It is version {ver}. Young software: expect rough edges and read the log when something surprises you.",
    "lim.2": "The build that ran here was compiled from this source on this machine; the published file will be built from the same source. Ara has not been run on Windows yet.",
    "lim.3": "No model is included. Quality and speed are the model's, not Ara's, and this page publishes no benchmarks.",
    "lim.4": "The Telegram Mini App needs a public tunnel. Ara can install cloudflared for you, but it shows you the exact file and checksum first and installs nothing without your say-so.",
    "lim.5": "The audit log is a local record. It shows what happened on your machine and whether the file changed afterwards; it is not a notarised proof for anyone else.",
    "lim.6": "Permissions are Ara's own policy, and every decision it makes lands in the log you can read.",

    "data.h2": "Where your data goes",
    "data.localh": "The build you can download today",
    "data.localp": "The default path is local end to end. The model runs on your machine, the audit log is written to your disk, and nothing is sent to a server. The network is used once, to fetch the model and the runtime; after that it runs without internet.",
    "data.cloudtag": "Not in this build",
    "data.cloudh": "Optional cloud mode",
    "data.cloudp": "In progress, and not part of this build. When it ships, the only thing the client holds is your Ara token; provider keys stay on the server. None of it works today, and this page will not claim otherwise.",
    "data.pagep": "This page itself: no analytics, no cookies, no requests to a third party.",

    "dl.h2": "The files",
    "dl.linux": "Linux · x86_64",
    "dl.windows": "Windows · x86_64",
    "dl.get": "Download",
    "dl.wait": "The first release is coming. The file and its checksum go here when it is out.",
    "dl.linuxnote": "ELF 64-bit, x86-64. Built from this source and run on Linux.",
    "dl.winwarn": "PE32+ console, x86-64. A Windows build of the same source. Ara has not been run on Windows yet.",
    "dl.note": "Every release is built from the same source and published as a plain file, not an installer. No build step, no package manager, nothing added to your system.",

    "try.h2": "What happens on the first run",
    "try.s3p": "Ara finds nothing configured, so it sets up what it needs itself: it downloads a pinned llama.cpp build and checks its published checksum before unpacking anything, then downloads the largest model that fits this machine comfortably rather than the largest that barely fits, works out the context window it can afford, starts it, writes its profile, and opens a chat.",
    "try.s3p2": "If a runner is already answering on your machine (Ollama, LM Studio, vLLM or llama-server), it uses that instead of installing a second one. If no model fits, or the download fails, it says what happened and offers the two ways forward: a local runner you install, or a hosted provider with a key.",
    "try.more": "The file is named by platform; the program inside is <code>ara</code>. Run it under the downloaded name, or move it to <code>~/.local/bin/ara</code> to call it as <code>ara</code>. <code>doctor</code> checks the setup, <code>--help</code> lists the commands, and <code>version</code> prints the version and the commit it was built from.",
    "try.models": "Ara does not ship a model. It works with a model on your machine, and any OpenAI-compatible endpoint works too if you would rather use a remote one."
  };

  var state = { lang: "ar" };

  function t(key) {
    var v = state.lang === "ar" ? AR[key] : EN[key];
    if (v == null) v = EN[key] != null ? EN[key] : AR[key];
    return v == null ? key : v;
  }

  /* ---------- commands ---------- */

  function codeFor(key) {
    var a = D.assets || {};
    var linux = (a.linux && a.linux.name) || "ara-linux-x86_64";
    var win = (a.windows && a.windows.name) || "ara-windows-x86_64.exe";
    switch (key) {
      case "hero": return "chmod +x " + linux + "\n./" + linux;
      case "linux-verify": return "sha256sum " + linux;
      case "linux-run": return "chmod +x " + linux + "\n./" + linux;
      case "win-verify": return "Get-FileHash .\\" + win + " -Algorithm SHA256";
      case "win-run": return ".\\" + win;
    }
    return "";
  }

  function renderCode() {
    $$("[data-code]").forEach(function (box) {
      var text = codeFor(box.getAttribute("data-code"));
      box.textContent = "";
      var pre = document.createElement("pre");
      pre.textContent = text;
      box.appendChild(pre);
      /* the hero's command is copied by the one button above it, so the box
         carries no second control of its own */
      if (!box.classList.contains("hero-cmd")) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "copy";
        btn.setAttribute("aria-label", t("copy.aria"));
        btn.textContent = "⧉";
        btn.addEventListener("click", function () { copy(text); });
        box.appendChild(btn);
      }
    });
  }

  /* ---------- release facts ---------- */

  function renderFacts() {
    $$("[data-ver]").forEach(function (el) { el.textContent = "v" + (D.version || "—"); });

    /* The build identity is the string `ara version` prints, and it is only
       known once a release build exists. Until then it is empty in data.js and
       the page shows none: a hash the published file never printed is worse
       than no hash. */
    var identity = (D.versionLine && String(D.versionLine).trim()) || "";
    $$("[data-build-identity]").forEach(function (el) { el.hidden = !identity; });
    $$("[data-version-line]").forEach(function (el) { el.textContent = identity; });

    ["linux", "windows"].forEach(function (plat) {
      var a = (D.assets || {})[plat] || {};
      $$('[data-asset-name="' + plat + '"]').forEach(function (el) { el.textContent = a.name || "—"; });
      var live = D.published === true && !!D.releaseBase && !!a.name;
      $$('[data-asset-slot="' + plat + '"]').forEach(function (slot) {
        slot.textContent = "";
        if (!live) return;
        var btn = document.createElement("a");
        btn.className = "btn primary small";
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

  function applyLang(lang) {
    state.lang = lang === "ar" ? "ar" : "en";
    var rtl = state.lang === "ar";
    var root = document.documentElement;
    root.lang = state.lang;
    root.dir = rtl ? "rtl" : "ltr";

    var tEn = root.getAttribute("data-title-en");
    var tAr = root.getAttribute("data-title-ar");
    if (tAr || tEn) document.title = rtl ? tAr : tEn;
    var meta = $('meta[name="description"]');
    if (meta) {
      var dEn = root.getAttribute("data-desc-en");
      var dAr = root.getAttribute("data-desc-ar");
      if (rtl ? dAr : dEn) meta.setAttribute("content", rtl ? dAr : dEn);
    }
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", document.title);
    var ogDesc = $('meta[property="og:description"]');
    if (ogDesc && meta) ogDesc.setAttribute("content", meta.getAttribute("content"));
    var ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", rtl ? "ar_AR" : "en_US");
    var ogAlt = $('meta[property="og:locale:alternate"]');
    if (ogAlt) ogAlt.setAttribute("content", rtl ? "en_US" : "ar_AR");

    $$("[data-i18n]").forEach(function (el) {
      var val = state.lang === "ar" ? AR[el.getAttribute("data-i18n")] : EN[el.getAttribute("data-i18n")];
      if (val == null) return;
      if (val.indexOf("<") >= 0) el.innerHTML = val; else el.textContent = val;
      if (el.innerHTML.indexOf("{ver}") >= 0) {
        var v = D.version || "—";
        if (el.childElementCount === 0) el.textContent = el.textContent.replace(/\{ver\}/g, v);
        else el.innerHTML = el.innerHTML.replace(/\{ver\}/g, v);
      }
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === state.lang));
    });

    renderCode();
    renderFacts();
    try { localStorage.setItem("ara:lang", state.lang); } catch (e) {}
  }

  /* ---------- copy ---------- */

  var toastTimer = null;
  function copy(text) {
    var done = function () {
      var toast = $("#toast");
      if (!toast) return;
      toast.textContent = t("copy.done");
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.hidden = true; }, 1500);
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

  /* ---------- boot ---------- */

  var stored = null;
  try { stored = localStorage.getItem("ara:lang"); } catch (e) {}
  var lang = stored === "ar" || stored === "en" ? stored : document.documentElement.lang;

  $$("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-set-lang")); });
  });
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () { copy(codeFor(b.getAttribute("data-copy"))); });
  });

  applyLang(lang);
})();
