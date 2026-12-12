/* Ara site behaviour: language, theme, release facts, copy buttons.
   No dependencies. English is in the HTML; Arabic lives in the table below.
   If this file fails to load, the page still reads in English. */
(function () {
  "use strict";

  var D = window.ARA || { assets: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var AR = {
    "nav.label": "الأقسام",
    "nav.try": "جرّبه",
    "nav.download": "تنزيل",
    "nav.does": "ما يفعله",
    "nav.limits": "الحدود",
    "nav.shots": "الشاشات",
    "nav.about": "عن آرا",

    "hero.kicker": "محلي افتراضيًا",
    "hero.h1": "وكيل ذكاء اصطناعي في الطرفية يسأل قبل أن ينفّذ.",
    "hero.lede": "آرا وكيل سطر أوامر يعمل على جهازك، ويسألك قبل أن ينفّذ أمرًا، ويحفظ سجلًا متسلسلًا بالهاش لكل ما فعله.",
    "hero.cta": "تنزيل",
    "hero.try": "جرّبه",
    "hero.cta2": "كيف يبدأ",
    "hero.note": "بلا حساب، وبلا مفتاح API، وبلا سحابة في المسار الافتراضي. يوصلك إلى محادثة تعمل على جهازك.",

    "try.h2": "جرّبه",
    "try.lede": "ثلاث خطوات على لينكس، ومن غير أي إعداد مسبق.",
    "try.wait": "الإصدار الأول لم يصدر بعد. وهذه الخطوات التي سيتطلبها.",
    "try.s1h": "نزّل الملف وتحقّق منه",
    "try.s1p": "يجب أن تطابق البصمة المنشورة مع الإصدار. لو اختلفت، لا تشغّل الملف.",
    "try.s2h": "اجعله قابلًا للتشغيل وابدأ",
    "try.s2p": "بلا أي أعلام. ولا يقرأ أي ملف إعدادات في أول تشغيل لأنه لا يوجد بعد.",
    "try.s3h": "ما يحدث في أول تشغيل",
    "try.s3p": "يبحث آرا عن مشغّل نموذج محلي على المنافذ المعتادة: Ollama وLM Studio وvLLM وllama-server. يعرض النماذج المثبّتة، ويختار أصغرها ملاءمة لهذا الجهاز، ويحسب نافذة السياق المتاحة، ويكتب ملف التعريف، ثم يفتح محادثة.",
    "try.more": "اسم الملف على حسب المنصة، والبرنامج داخله اسمه <code>ara</code>. شغّله بالاسم الذي نزّلته، أو انقله إلى <code>~/.local/bin/ara</code> لتناديه بـ<code>ara</code>. و<code>doctor</code> يفحص الإعداد، و<code>--help</code> يعرض الأوامر، و<code>version</code> يطبع <code>ara {ver}</code>.",
    "try.winh": "على ويندوز",
    "try.winp": "نسخة ويندوز مبنية من الكود نفسه، لكنها لم تُشغَّل على جهاز ويندوز حقيقي بعد. اعتبرها غير مُختبَرة هناك.",
    "try.models": "آرا لا يضمّ نموذجًا. يعمل مع نموذج على جهازك، وأي نقطة وصول متوافقة مع OpenAI تعمل أيضًا لو فضّلت نموذجًا عن بُعد.",

    "dl.h2": "تنزيل",
    "dl.current": "البناء الحالي",
    "dl.buildnote": "البناء يسمّي نفسه. <code>ara version</code> يطبع هذه السلسلة نفسها، فتقارن ما نزّلته بما يعمل.",
    "dl.linux": "لينكس · x86_64",
    "dl.windows": "ويندوز · x86_64",
    "dl.get": "تنزيل",
    "dl.wait": "الإصدار الأول قادم. سيُنشر الملف وبصمته هنا حين يصدر.",
    "dl.linuxnote": "ELF 64 بت، x86-64. مبنية ومُشغَّلة على لينكس.",
    "dl.winwarn": "PE32+ console، x86-64. مبنية بتصليب على لينكس ولم تُشغَّل على ويندوز قط.",
    "dl.note": "كل نسخة تُبنى من الكود نفسه وتُنشر كملف واحد، لا مثبّت. بلا خطوة بناء، وبلا مدير حزم، وبلا أي شيء يُضاف إلى نظامك.",

    "does.h2": "ما يفعله",
    "does.t1h": "في الطرفية",
    "does.t1p": "أمر واحد يبدأ محادثة. يقرأ الملفات ويكتبها ويشغّل أوامر الصدفة عبر أدوات، وكل استدعاء أداة يحصل على قرار تراه.",
    "does.t2h": "واجهة ويب محلية",
    "does.t2p": "الوكيل نفسه في تبويب متصفح، يخدمه جهازك لا خدمة خارجية: محادثة، وإعدادات، وسجل التدقيق.",
    "does.t7h": "الاتصالات",
    "does.t7p": "اربط خادم MCP يعمل عبر stdio فتصبح أدواته متاحة للوكيل. والخادم الذي يفشل يظهر فاشلًا مع خطئه بدل أن يختفي بصمت، ولكل صنف من الأدوات مفتاح يكتب allow أو ask أو deny في ملف السياسة.",
    "does.t3h": "تليجرام",
    "does.t3p": "اربط بوتًا وتحدّث إلى الوكيل نفسه من هاتفك، في المحادثة التي تستخدمها أصلًا. ومع تشغيل الوصول العام تفتح المحادثة أيضًا تطبيقًا مصغّرًا للواجهة الكاملة.",
    "does.t4h": "خمس لغات",
    "does.t4p": "الإنجليزية والعربية والتركية والصينية والروسية. الواجهة ورسائل الوكيل مترجمة، والعربية بتخطيط من اليمين إلى اليسار. اللغة في الإعدادات وقابلة للتغيير في أي وقت، والأوامر والمسارات تبقى من اليسار إلى اليمين داخل النص.",
    "does.t5h": "أذونات وسجل تدقيق",
    "does.t5p": "ثلاثة أوضاع: بسيط، وأمني، ومطوّر، وإعدادات السلامة نفسها في الثلاثة. كل قرار يُضاف إلى سجل متسلسل بالهاش يحمل فيه كل سطر بصمة السطر الذي قبله، فأي تغيير في سطر يكسر التطابق.",
    "does.t6h": "نماذج محلية وسياق صريح",
    "does.t6p": "Ollama وLM Studio وvLLM وllama-server. يقرأ آرا النافذة التي دُرِّب عليها النموذج وذاكرة الجهاز، ويحسب النافذة التي سيطلبها فعلًا، ويرفض نموذجًا لا يتّسع له بدل أن يقتطع المحادثة بصمت.",

    "lim.h2": "الحدود",
    "lim.lede": "ما أُثبت وما لم يُثبت، لتحكم قبل أن تنزّل.",
    "lim.1": "الإصدار {ver}. برنامج فتِيّ: توقّع خشونة في الحواف، واقرأ السجل حين يفاجئك شيء.",
    "lim.2": "نسخة لينكس هي التي شُغّلت هنا. نسخة ويندوز مبنية بتصليب ولم تُشغَّل على ويندوز قط.",
    "lim.3": "لا نموذج مضمّن. الجودة والسرعة للنموذج لا لآرا، وهذه الصفحة لا تنشر أي قياسات أداء.",
    "lim.4": "التطبيق المصغّر في تليجرام يحتاج نفقًا عامًا. يستطيع آرا تثبيت cloudflared لك، لكنه يعرض عليك الملف والبصمة أولًا ولا يثبّت شيئًا دون موافقتك.",
    "lim.5": "سجل التدقيق سجل محلي: يبيّن ما حدث على جهازك وهل تغيّر الملف بعده. وهو ليس شهادة من طرف ثالث.",
    "lim.6": "الأذونات سياسة آرا نفسها، وكل قرار يتخذه يُكتب في السجل الذي تقرأه.",

    "shots.h2": "الشاشات",
    "shots.lede": "لقطات حقيقية من آرا، بالعربية، بعرض الهاتف. ليست تصميمات.",
    "shots.c1": "الوضع البسيط بعد جولة كلام حقيقية. المحادثة فقط: بلا عدّ رموز ولا صفوف أدوات.",
    "shots.c2": "إعدادات الوضع البسيط: أربعة عناصر. الوضع، والنموذج، والمظهر، واللغة.",
    "shots.c3": "سجل التدقيق سطرًا بسطر، مع طول السلسلة وهل تتحقّق.",
    "shots.c4": "الأمر المرفوض يظهر في المحادثة نفسها، لا في السجل وحده.",
    "shots.a1": "الوضع البسيط في آرا بالعربية: محادثة قصيرة مع نموذج محلي، ولا شيء غيرها على الشاشة.",
    "shots.a2": "لوحة إعدادات آرا في الوضع البسيط بالعربية: الوضع والنموذج والمظهر واللغة.",
    "shots.a3": "سجل التدقيق في آرا بالعربية: أربعة أسطر، ولكل سطر رقمه ووقته وحدثه وقراره، وفوقها أن السلسلة سليمة.",
    "shots.a4": "محادثة بالعربية رُفض فيها تنفيذ أمر، ويظهر الرفض سطرًا أحمر داخل المحادثة.",

    "foot.lic": "مزدوج: <bdi dir=\"ltr\">MIT</bdi> أو <bdi dir=\"ltr\">Apache-2.0</bdi>",
    "foot.source": "الكود",
    "foot.contact": "تواصل",
    "foot.fine": "لا تحليلات في هذه الصفحة، ولا كوكيز. هي ملف ساكن.",

    "theme.aria": "المظهر",
    "theme.auto": "حسب النظام",
    "theme.light": "فاتح",
    "theme.dark": "غامق",
    "lang.aria": "اللغة",
    "copy.aria": "انسخ",
    "copy.done": "تم النسخ",
    "pending": "قيد النشر",

    "about.kicker": "عن آرا",
    "about.h1": "عن آرا",
    "about.lede": "آرا وكيل سطر أوامر يعمل على جهازك، ويسألك قبل أن ينفّذ، ويكتب ما فعله. وُجد لأن أداة تلمس ملفاتك ينبغي أن تُظهر لك ما تنوي فعله وتحفظ سجلًا تقرأه بعد ذلك. ولا شيء في المسار الافتراضي يحتاج حسابًا ولا مفتاح API ولا خادمًا لا تملكه.",
    "about.made": "من صنعه",
    "about.lic": "الرخصة مزدوجة: <bdi dir=\"ltr\">MIT</bdi> أو <bdi dir=\"ltr\">Apache-2.0</bdi>",
    "about.limits": "الحدود",
    "about.limitsp": "ينزّل Ara بيئة التشغيل والموديل بنفسه، بلا تثبيت ولا صلاحيات مدير. الحد الحقيقي هو جهازك: موديل كبير على ذاكرة قليلة سيكون بطيئًا، والمنتج يخبرك بذلك قبل أن تبدأ لا بعد ذلك. والشبكة لازمة في المرة الأولى لجلب الموديل، وبعدها يعمل بدون إنترنت.",
    "about.limitslink": "القائمة الكاملة في الصفحة الرئيسية",
    "about.contact": "تواصل",
    "about.contactp": "أسئلة أو أخطاء أو بناء يتصرّف بشكل غريب:",

    "title": "آرا — وكيل ذكاء اصطناعي في الطرفية",
    "desc": "آرا وكيل سطر أوامر يعمل على جهازك، ويسألك قبل أن ينفّذ أمرًا، ويحفظ سجلًا متسلسلًا بالهاش لكل ما فعله."
  };

  /* strings produced by the script itself, with no element to capture English
     from: kept here in both languages */
  var MSG = {
    /* tooltip and label text that has no element in the markup to carry an
       English original, so both languages live here */
    "dl.linkspending": {
      en: "The file links go live when the release is published.",
      ar: "روابط الملفات تُفعّل عند نشر الإصدار."
    },
    "about.namepending": { en: "[name pending]", ar: "[الاسم بانتظار التأكيد]" },
    "about.pendingtip": {
      en: "Placeholder in data.js, replaced before this page goes out.",
      ar: "قيمة مؤقتة في data.js، تُستبدل قبل نشر هذه الصفحة."
    }
  };

  var EN_TITLE = "Ara — an AI agent in your terminal";
  var EN_DESC = "Ara is a command-line AI agent that runs on your own machine, asks before it runs a command, and keeps a hash-chained record of what it did.";

  /* English text as authored in the HTML, captured before any swap. */
  var EN = {}, EN_HTML = {};
  $$("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    EN[k] = el.textContent;
    EN_HTML[k] = el.innerHTML;
  });

  var state = { lang: "en", theme: "auto" };

  function t(key) {
    if (MSG[key]) return MSG[key][state.lang === "ar" ? "ar" : "en"];
    if (state.lang === "ar" && AR[key] != null) return AR[key];
    if (EN[key] != null) return EN[key];
    return AR[key] != null ? AR[key] : key;
  }

  /* ---------- release facts ---------- */

  function codeFor(key) {
    var a = D.assets || {};
    var linux = (a.linux && a.linux.name) || "ara-linux-x86_64";
    var win = (a.windows && a.windows.name) || "ara-windows-x86_64.exe";
    var base = D.releaseBase || "";
    var lines = [];
    switch (key) {
      case "linux-dl":
        if (base) lines.push("curl -LO " + base + linux);
        lines.push("sha256sum " + linux);
        break;
      case "linux-run":
        lines.push("chmod +x " + linux, "./" + linux);
        break;
      case "linux-verify":
        lines.push("sha256sum " + linux);
        break;
      case "win-run":
        lines.push(".\\" + win);
        break;
      case "win-verify":
        lines.push("Get-FileHash .\\" + win + " -Algorithm SHA256");
        break;
      case "cmd-start":
        lines.push("ara");
        break;
      case "cmd-ui":
        lines.push("ara ui");
        break;
    }
    return lines.join("\n");
  }

  function renderCode() {
    $$("[data-code]").forEach(function (box) {
      var key = box.getAttribute("data-code");
      var text = codeFor(key);
      box.textContent = "";
      var pre = document.createElement("pre");
      pre.textContent = text;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy";
      btn.setAttribute("aria-label", t("copy.aria"));
      btn.textContent = "⧉";
      btn.addEventListener("click", function () { copy(text, btn); });
      box.appendChild(pre);
      box.appendChild(btn);
    });
  }

  function renderFacts() {
    $$("[data-ver]").forEach(function (el) { el.textContent = "v" + (D.version || "—"); });
    $$("[data-version-line]").forEach(function (el) {
      el.textContent = D.versionLine || ("ara " + (D.version || "—"));
    });

    ["linux", "windows"].forEach(function (plat) {
      var a = (D.assets || {})[plat] || {};
      $$('[data-asset-name="' + plat + '"]').forEach(function (el) { el.textContent = a.name || "—"; });
      /* no button until there is a file behind it: a disabled Download is
         still a button that does nothing, so the card carries the line instead */
      var live = D.published === true && !!D.releaseBase && !!a.name;
      $$('[data-asset-href="' + plat + '"]').forEach(function (el) {
        if (live) {
          /* one trailing slash whatever the base was written with, so the link
             cannot come out as "...v0.1.0ara-linux-x86_64" */
          el.href = String(D.releaseBase).replace(/\/?$/, "/") + a.name;
          el.hidden = false;
          el.removeAttribute("aria-disabled");
          el.removeAttribute("title");
        } else {
          el.hidden = true;
          el.removeAttribute("href");
          el.setAttribute("aria-disabled", "true");
        }
      });
      $$('[data-asset-wait="' + plat + '"]').forEach(function (el) { el.hidden = live; });
    });

    /* the contact address is joined here from its two parts, so the whole
       address is never a literal string in the page source */
    var addr = (D.contactLocal && D.contactDomain)
      ? D.contactLocal + "@" + D.contactDomain
      : "";
    $$("[data-contact-link]").forEach(function (el) {
      if (addr) {
        el.textContent = addr;
        el.dir = "ltr";
        el.classList.add("bidi-ltr");
        el.href = "mailto:" + addr;
        el.removeAttribute("aria-disabled");
        el.removeAttribute("title");
      } else {
        el.textContent = t("foot.contact");
        el.removeAttribute("href");
        el.setAttribute("title", t("dl.linkspending"));
      }
    });

    /* About page identity. A value still holding a PLACEHOLDER marker is shown
       as a marked placeholder, so an unfilled identity can never pass for a real
       one on a public page. */
    var isPlaceholder = function (v) {
      return !v || String(v).indexOf("PLACEHOLDER") === 0;
    };
    $$("[data-author-name]").forEach(function (el) {
      if (isPlaceholder(D.authorName)) {
        el.textContent = t("about.namepending");
        el.title = t("about.pendingtip");
        el.classList.add("pending");
      } else {
        el.textContent = D.authorName;
        el.removeAttribute("title");
        el.classList.remove("pending");
      }
    });
  }

  /* ---------- language ---------- */

  function applyLang(lang) {
    state.lang = lang === "ar" ? "ar" : "en";
    var rtl = state.lang === "ar";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    /* each page may carry its own title and description; the home page values
       are the fallback when it does not */
    var pageEl = document.documentElement;
    var tEn = pageEl.getAttribute("data-title-en");
    var tAr = pageEl.getAttribute("data-title-ar");
    document.title = rtl ? (tAr || AR.title) : (tEn || EN_TITLE);
    var meta = $('meta[name="description"]');
    if (meta) {
      var dEn = pageEl.getAttribute("data-desc-en");
      var dAr = pageEl.getAttribute("data-desc-ar");
      meta.setAttribute("content", rtl ? (dAr || AR.desc) : (dEn || EN_DESC));
    }

    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var ar = state.lang === "ar" ? AR[k] : null;
      if (ar != null && ar.indexOf("<") >= 0) { el.innerHTML = ar; }
      else if (ar != null) { el.textContent = ar; }
      else {
        var enHtml = EN_HTML[k];
        if (enHtml != null && enHtml.indexOf("<") >= 0) { el.innerHTML = enHtml; }
        else { el.textContent = EN[k] != null ? EN[k] : k; }
      }
      /* a string that names the version holds "{ver}" rather than the number,
         so the release is described in data.js and nowhere else */
      if (el.innerHTML.indexOf("{ver}") >= 0) {
        var v = D.version || "—";
        if (el.childElementCount === 0) {
          el.textContent = el.textContent.replace(/\{ver\}/g, v);
        } else {
          el.innerHTML = el.innerHTML.replace(/\{ver\}/g, v);
        }
      }
    });
    $$("[data-i18n-alt]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", state.lang === "ar" && AR[k] ? AR[k] : (EN[k] || el.getAttribute("alt") || ""));
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(k));
    });

    $$("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === state.lang));
    });

    renderFacts();
    renderCode();
    applyTheme(state.theme);
    try { localStorage.setItem("ara:lang", state.lang); } catch (e) {}
  }

  /* ---------- theme ---------- */

  var ICONS = {
    auto: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor"/></svg>',
    light: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4" fill="currentColor"/><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6L16 16M16 4l-1.4 1.4M5.4 14.6L4 16"/></g></svg>',
    dark: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.5 12.6A6.4 6.4 0 0 1 7.4 4.5a6.6 6.6 0 1 0 8.1 8.1z" fill="currentColor"/></svg>'
  };

  function applyTheme(mode) {
    state.theme = mode;
    var root = document.documentElement;
    if (mode === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", mode);
    var btn = $("#theme");
    if (btn) {
      var label = t("theme.aria") + ": " + t("theme." + mode);
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      var g = btn.querySelector(".theme-glyph");
      if (g) g.innerHTML = ICONS[mode] || ICONS.auto;
    }
    try { localStorage.setItem("ara:theme", mode); } catch (e) {}
  }

  /* ---------- copy ---------- */

  var toastTimer = null;
  function copy(text, fromEl) {
    var done = function () {
      var toast = $("#toast");
      if (toast) {
        toast.textContent = t("copy.done");
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.hidden = true; }, 1500);
      }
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

  /* ---------- screenshot lightbox ---------- */

  var lb = $("#lightbox"), lbImg = $("#lb-img"), lbClose = $("#lb-close");
  var lbTrigger = null;

  function openShot(btn) {
    var img = btn.querySelector("img");
    if (!img || !lb) return;
    lbTrigger = btn;
    lbImg.src = btn.getAttribute("data-full") || img.src;
    lbImg.alt = img.alt || "";
    lb.hidden = false;
    document.body.classList.add("lb-open");
    if (lbClose) lbClose.focus();
  }
  function closeShot() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.classList.remove("lb-open");
    if (lbTrigger) lbTrigger.focus();
  }

  $$(".shot-btn").forEach(function (btn) {
    var img = btn.querySelector("img");
    if (img) btn.setAttribute("aria-label", img.alt || "");
    btn.addEventListener("click", function () { openShot(btn); });
  });
  if (lbClose) lbClose.addEventListener("click", closeShot);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeShot(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeShot();
  });

  /* ---------- boot ---------- */

  var q = new URLSearchParams(location.search);
  var storedLang = null, storedTheme = null;
  try { storedLang = localStorage.getItem("ara:lang"); storedTheme = localStorage.getItem("ara:theme"); } catch (e) {}

  var lang = q.get("lang") || storedLang ||
    ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en");
  var theme = q.get("theme") || storedTheme || "auto";

  $$("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-set-lang")); });
  });

  var themeBtn = $("#theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var order = ["auto", "light", "dark"];
      applyTheme(order[(order.indexOf(state.theme) + 1) % order.length]);
    });
  }

  applyTheme(theme);
  applyLang(lang);
})();
