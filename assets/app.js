/* Ara site behaviour: language, theme, release facts, copy buttons.
   No dependencies. Arabic is in the HTML, because Arabic is the default and
   the page must read correctly before this file runs; English lives in the
   table below. If this file fails to load, the page still reads in Arabic. */
(function () {
  "use strict";

  var D = window.ARA || { assets: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var AR = {
    "brand.aria": "آرا — الصفحة الرئيسية",
    "nav.label": "الأقسام",
    "nav.try": "جرّبه",
    "nav.does": "ما يفعله",
    "nav.data": "بياناتك",
    "nav.limits": "الحدود",
    "nav.shots": "الشاشات",
    "nav.about": "عن آرا",

    "hero.kicker": "محلي افتراضيًا",
    "hero.h1": "وكيل ذكاء اصطناعي في الطرفية يسأل قبل أن ينفّذ.",
    "hero.lede": "آرا وكيل سطر أوامر يعمل على جهازك، ويسألك قبل أن ينفّذ أمرًا، ويحفظ سجلًا متسلسلًا بالهاش لكل ما فعله.",
    "hero.cta": "اعرف ما يفعله",
    "hero.note": "بلا حساب، وبلا مفتاح API، وبلا سحابة في المسار الافتراضي. يوصلك إلى محادثة تعمل على جهازك.",

    "try.h2": "جرّبه",
    "try.lede": "ثلاث خطوات على لينكس، ومن غير أي إعداد مسبق.",
    "try.wait": "الإصدار الأول لم يصدر بعد. وهذه الخطوات التي سيتطلبها.",
    "try.s1h": "نزّل الملف وتحقّق منه",
    "try.s1p": "الملف وأمر التحقق منه في الكروت فوق. البصمة المنشورة هي المرجع: لو اختلفت، لا تشغّل الملف.",
    "try.s2h": "اجعله قابلًا للتشغيل وابدأ",
    "try.s2p": "الأمران في كارت لينكس فوق: اجعله قابلًا للتشغيل ثم شغّله. بلا أي أعلام، ولا يقرأ أي ملف إعدادات في أول تشغيل لأنه لا يوجد بعد.",
    "try.s3h": "ما يحدث في أول تشغيل",
    "try.s3p": "لا يجد آرا إعدادًا، فيجهّز ما يحتاجه بنفسه: ينزّل محرّك llama.cpp المثبّت على إصداره ويتحقّق من بصمته قبل أن يفكّ شيئًا، ثم ينزّل النموذج الأكبر الذي يناسب جهازك بأريحية، لا الأكبر الذي يتّسع له بالكاد، ويحسب نافذة السياق المتاحة، ويشغّل النموذج، ويكتب ملف التعريف، ثم يفتح محادثة.",
    "try.s3p2": "ولو كان على جهازك مشغّل يعمل أصلًا (Ollama أو LM Studio أو vLLM أو llama-server) يستخدمه بدل أن ينزّل محرّكًا ثانيًا. ولو لم يتّسع أي نموذج، أو تعذّر التنزيل، يقول لك ما حدث ويعرض عليك الطريقين: مشغّلًا محليًا تثبّته أنت، أو مزوّدًا بمفتاح.",
    "try.more": "اسم الملف على حسب المنصة، والبرنامج داخله اسمه <code>ara</code>. شغّله بالاسم الذي نزّلته، أو انقله إلى <code>~/.local/bin/ara</code> لتناديه بـ<code>ara</code>. و<code>doctor</code> يفحص الإعداد، و<code>--help</code> يعرض الأوامر، و<code>version</code> يطبع الإصدار والبصمة التي بُني منها.",
    "try.models": "آرا لا يضمّ نموذجًا. يعمل مع نموذج على جهازك، وأي نقطة وصول متوافقة مع OpenAI تعمل أيضًا لو فضّلت نموذجًا عن بُعد.",

    "dl.h2": "الملفات",
    "dl.current": "البناء الحالي",
    "dl.buildnote": "البناء يسمّي نفسه. <code>ara version</code> يطبع هذه السلسلة نفسها، فتقارن ما نزّلته بما يعمل.",
    "dl.linux": "لينكس · x86_64",
    "dl.windows": "ويندوز · x86_64",
    "dl.get": "تنزيل",
    "dl.wait": "الإصدار الأول قادم. سيُنشر الملف وبصمته هنا حين يصدر.",
    "dl.linuxnote": "ELF 64 بت، x86-64. بُنيت من هذا الكود وشُغّلت على لينكس.",
    "dl.winwarn": "PE32+ console، x86-64. نسخة ويندوز من الكود نفسه. لم يُشغَّل آرا على ويندوز بعد.",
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

    "data.h2": "إلى أين تذهب بياناتك",
    "data.localh": "البناء الذي يمكنك تنزيله اليوم",
    "data.localp": "المسار الافتراضي محلي بالكامل. النموذج يعمل على جهازك، وسجل التدقيق يُكتب على قرصك، ولا يخرج شيء إلى أي خادم. الشبكة تُستخدم مرة واحدة لجلب النموذج وبيئة التشغيل، وبعدها يعمل بلا إنترنت.",
    "data.cloudtag": "ليس في هذا البناء",
    "data.cloudh": "وضع سحابي اختياري",
    "data.cloudp": "قيد العمل، وليس في هذا البناء. حين يصدر، لن يحمل العميل سوى توكن آرا، وتبقى مفاتيح المزوّدين على الخادم. لا شيء منه يعمل اليوم، وهذه الصفحة لن تدّعي غير ذلك.",
    "data.pagep": "وهذه الصفحة نفسها: بلا تحليلات، وبلا كوكيز، وبلا أي طلب إلى طرف ثالث.",

    "lim.h2": "الحدود",
    "lim.lede": "ما أُثبت وما لم يُثبت، لتحكم قبل أن تنزّل.",
    "lim.1": "الإصدار {ver}. برنامج فتِيّ: توقّع خشونة في الحواف، واقرأ السجل حين يفاجئك شيء.",
    "lim.2": "النسخة التي شُغّلت هنا بُنيت من هذا الكود على هذا الجهاز، والملف المنشور سيُبنى من الكود نفسه. ولم يُشغَّل آرا على ويندوز بعد.",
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
    "foot.contact": "تواصل",
    "foot.fine": "لا تحليلات في هذه الصفحة، ولا كوكيز. هي ملف ساكن.",
    "foot.copy": "حقوق النشر (c) 2026 <bdi>علاء محمود البدوي</bdi>",

    "theme.aria": "المظهر",
    "theme.auto": "حسب النظام",
    "theme.light": "فاتح",
    "theme.dark": "غامق",
    "lang.aria": "اللغة",
    "copy.aria": "انسخ",
    "copy.done": "تم النسخ",
    "lb.close": "إغلاق",

    "about.kicker": "عن آرا",
    "about.h1": "عن آرا",
    "about.lede": "آرا وكيل سطر أوامر يعمل على جهازك، ويسألك قبل أن ينفّذ، ويكتب ما فعله. وُجد لأن أداة تلمس ملفاتك ينبغي أن تُظهر لك ما تنوي فعله وتحفظ سجلًا تقرأه بعد ذلك. ولا شيء في المسار الافتراضي يحتاج حسابًا ولا مفتاح API ولا خادمًا لا تملكه.",
    "about.made": "من صنعه",
    "about.lic": "الرخصة مزدوجة: <bdi dir=\"ltr\">MIT</bdi> أو <bdi dir=\"ltr\">Apache-2.0</bdi>",
    "about.limits": "الحدود",
    "about.limitsp": "ينزّل آرا بيئة التشغيل والنموذج بنفسه، بلا تثبيت ولا صلاحيات مدير. الحد الحقيقي هو جهازك: نموذج كبير على ذاكرة قليلة سيكون بطيئًا، والمنتج يخبرك بذلك قبل أن تبدأ لا بعد ذلك. والشبكة لازمة في المرة الأولى لجلب النموذج، وبعدها يعمل بدون إنترنت.",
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

  /* English, key for key with the Arabic above. Both languages are applied
     from these tables, so the two can never drift apart silently. */
  var EN = {
    "brand.aria": "Ara — home",
    "nav.label": "Sections",
    "nav.try": "Try it",
    "nav.does": "What it does",
    "nav.data": "Your data",
    "nav.limits": "Limits",
    "nav.about": "About",

    "hero.kicker": "Local by default",
    "hero.h1": "An AI agent in your terminal that asks before it acts.",
    "hero.lede": "Ara is a command-line AI agent that runs on your own machine, asks before it runs a command, and keeps a hash-chained record of what it did.",
    "hero.cta": "See what it does",
    "hero.note": "No account, no API key, no cloud in the default path. It gets you to a chat that runs on your own machine.",

    "try.h2": "Try it",
    "try.lede": "Three steps on Linux. Nothing to configure first.",
    "try.wait": "The first release is not out yet. These are the steps it will take.",
    "try.s1h": "Download the binary and check it",
    "try.s1p": "The file and its verify command are in the cards above. The published checksum is the reference: if it does not match, do not run the file.",
    "try.s2h": "Make it runnable and start it",
    "try.s2p": "The two commands are in the Linux card above: make it runnable, then start it. No flags needed, and no config file is read on a first run because there is none yet.",
    "try.s3h": "What happens on the first run",
    "try.s3p": "Ara finds nothing configured, so it sets up what it needs itself: it downloads a pinned llama.cpp build and checks its published checksum before unpacking anything, then downloads the largest model that fits this machine comfortably rather than the largest that barely fits, works out the context window it can afford, starts it, writes its profile, and opens a chat.",
    "try.s3p2": "If a runner is already answering on your machine (Ollama, LM Studio, vLLM or llama-server), it uses that instead of installing a second one. If no model fits, or the download fails, it says what happened and offers the two ways forward: a local runner you install, or a hosted provider with a key.",
    "try.more": "The file is named by platform; the program inside is <code>ara</code>. Run it under the downloaded name, or move it to <code>~/.local/bin/ara</code> to call it as <code>ara</code>. <code>doctor</code> checks the setup, <code>--help</code> lists the commands, and <code>version</code> prints the version and the commit it was built from.",
    "try.models": "Ara does not ship a model. It works with a model on your machine, and any OpenAI-compatible endpoint works too if you would rather use a remote one.",

    "dl.h2": "The files",
    "dl.current": "Current build",
    "dl.buildnote": "The build names itself. <code>ara version</code> prints exactly that string, so you can compare what you downloaded with what runs.",
    "dl.linux": "Linux · x86_64",
    "dl.windows": "Windows · x86_64",
    "dl.get": "Download",
    "dl.wait": "The first release is coming. The file and its checksum go here when it is out.",
    "dl.linuxnote": "ELF 64-bit, x86-64. Built from this source and run on Linux.",
    "dl.winwarn": "PE32+ console, x86-64. A Windows build of the same source. Ara has not been run on Windows yet.",
    "dl.note": "Every release is built from the same source and published as a plain file, not an installer. No build step, no package manager, nothing added to your system.",

    "does.h2": "What it does",
    "does.t1h": "In the terminal",
    "does.t1p": "One command starts a chat. It reads files, writes files and runs shell commands through tools, and every tool call gets a decision you can see.",
    "does.t2h": "A local web UI",
    "does.t2p": "The same agent in a browser tab, served from your machine and not from a service: chat, settings, and the audit log.",
    "does.t7h": "Connections",
    "does.t7p": "Attach a stdio MCP server and its tools become available to the agent. A server that fails shows as failed with its error instead of quietly disappearing, and each class of tool has a switch that writes allow, ask or deny into the policy file.",
    "does.t3h": "Telegram",
    "does.t3p": "Connect a bot and talk to the same agent from your phone, in the chat you already use. With public access on, the chat also opens a Mini App for the full interface.",
    "does.t4h": "Five languages",
    "does.t4p": "English, Arabic, Turkish, Chinese and Russian. The interface and the agent's own messages are translated, with Arabic laid out right to left. The language is in settings and can be changed at any time; commands and paths stay left to right inside the text.",
    "does.t5h": "Permissions and an audit log",
    "does.t5p": "Three modes: simple, security and developer. The safety defaults are the same in all three. Each decision is appended to a hash-chained log, where every entry carries the hash of the one before it, so a changed record stops matching.",
    "does.t6h": "Local models, honest context",
    "does.t6p": "Ollama, LM Studio, vLLM and llama-server. Ara reads the model's trained window and the machine's memory, plans the window it will actually ask for, and refuses a model that does not fit instead of silently cutting the conversation.",

    "data.h2": "Where your data goes",
    "data.localh": "The build you can download today",
    "data.localp": "The default path is local end to end. The model runs on your machine, the audit log is written to your disk, and nothing is sent to a server. The network is used once, to fetch the model and the runtime; after that it runs without internet.",
    "data.cloudtag": "Not in this build",
    "data.cloudh": "Optional cloud mode",
    "data.cloudp": "In progress, and not part of this build. When it ships, the only thing the client holds is your Ara token; provider keys stay on the server. None of it works today, and this page will not claim otherwise.",
    "data.pagep": "This page itself: no analytics, no cookies, no requests to a third party.",

    "lim.h2": "Limits",
    "lim.lede": "What is proven and what is not, so you can judge it before you download.",
    "lim.1": "It is version {ver}. Young software: expect rough edges and read the log when something surprises you.",
    "lim.2": "The build that ran here was compiled from this source on this machine; the published file will be built from the same source. Ara has not been run on Windows yet.",
    "lim.3": "No model is included. Quality and speed are the model's, not Ara's, and this page publishes no benchmarks.",
    "lim.4": "The Telegram Mini App needs a public tunnel. Ara can install cloudflared for you, but it shows you the exact file and checksum first and installs nothing without your say-so.",
    "lim.5": "The audit log is a local record. It shows what happened on your machine and whether the file changed afterwards; it is not a notarised proof for anyone else.",
    "lim.6": "Permissions are Ara's own policy, and every decision it makes lands in the log you can read.",

    "foot.lic": "MIT OR Apache-2.0",
    "foot.contact": "Contact",
    "foot.fine": "No analytics on this page. No cookies. It is a static file.",
    "foot.copy": "Copyright (c) 2026 <bdi>علاء محمود البدوي</bdi>",

    "theme.aria": "Theme",
    "theme.auto": "follow system",
    "theme.light": "light",
    "theme.dark": "dark",
    "lang.aria": "Language",
    "copy.aria": "Copy",
    "copy.done": "Copied",
    "lb.close": "Close",

    "about.kicker": "About",
    "about.h1": "About Ara",
    "about.lede": "Ara is a command-line agent that runs on your machine, asks before it acts, and writes down what it did. It exists because a tool that touches your files should show you what it is about to do, and leave a record you can read afterwards. Nothing in the default path needs an account, an API key, or a server you do not control.",
    "about.made": "Who made it",
    "about.lic": "Licence: MIT OR Apache-2.0",
    "about.limits": "Limits",
    "about.limitsp": "Ara downloads the runtime and the model itself, with no install and no administrator rights. The real limit is your machine: a large model on little memory will be slow, and the product tells you that before you start, not afterwards. The network is needed the first time to fetch the model; after that it runs without internet.",
    "about.limitslink": "The full list is on the main page",
    "about.contact": "Contact",
    "about.contactp": "Questions, bug reports, or a build that behaves badly:"
  };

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
    /* The build identity is the string `ara version` prints, and it is only
       known once a release build exists. Until then it is empty in data.js and
       the page shows no identity at all: a hash that was never printed by the
       published file is worse than no hash. */
    var identity = (D.versionLine && String(D.versionLine).trim()) || "";
    $$("[data-build-identity]").forEach(function (el) { el.hidden = !identity; });
    $$("[data-version-line]").forEach(function (el) { el.textContent = identity; });

    ["linux", "windows"].forEach(function (plat) {
      var a = (D.assets || {})[plat] || {};
      $$('[data-asset-name="' + plat + '"]').forEach(function (el) { el.textContent = a.name || "—"; });
      /* No download control in the page at all until there is a file behind it:
         a disabled button is still a button that does nothing, and a hidden one
         still puts the word "Download" in the source next to "coming soon".
         The slot stays empty and the card carries the line instead. */
      var live = D.published === true && !!D.releaseBase && !!a.name;
      $$('[data-asset-slot="' + plat + '"]').forEach(function (slot) {
        slot.textContent = "";
        if (!live) return;
        var btn = document.createElement("a");
        btn.className = "btn primary small";
        /* one trailing slash whatever the base was written with, so the link
           cannot come out as "...v0.1.0ara-linux-x86_64" */
        btn.href = String(D.releaseBase).replace(/\/?$/, "/") + a.name;
        btn.textContent = t("dl.get");
        slot.appendChild(btn);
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
    /* the preview card has to match the language the link was shared in */
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", document.title);
    var ogDesc = $('meta[property="og:description"]');
    if (ogDesc && meta) ogDesc.setAttribute("content", meta.getAttribute("content"));
    var ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", rtl ? "ar_AR" : "en_US");
    var ogAlt = $('meta[property="og:locale:alternate"]');
    if (ogAlt) ogAlt.setAttribute("content", rtl ? "en_US" : "ar_AR");

    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var val = state.lang === "ar" ? AR[k] : EN[k];
      if (val == null) return;
      if (val.indexOf("<") >= 0) { el.innerHTML = val; }
      else { el.textContent = val; }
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

  /* Arabic is the default for everyone, whatever the browser asks for:
     the site is Arabic first and English second. */
  var lang = q.get("lang") || storedLang || "ar";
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
