/* Ara site — every string on both pages, in one table.
   English is the source. `dir` drives the document direction, `name` is what
   the language menu shows, and `meta` carries the title and description that
   the browser tab and link previews read.
   Nothing on either page is typed into the markup: the markup carries keys. */
window.ARA_I18N = {

  en: {
    name: "English",
    dir: "ltr",
    meta: {
      title: "Ara — an AI agent in your terminal",
      desc: "Ara runs on your machine, asks before it acts, and keeps a hash-chained log of every step."
    },
    t: {
      "nav.limits": "Limits & data",
      "nav.home": "Home",
      "lang.label": "Language",
      "how.label": "How it works",

      "hero.h1": "An AI agent in your terminal.",
      "hero.lede": "It runs on your machine, asks before it acts, and keeps a hash-chained log.",
      "hero.copy": "Copy the command",
      "hero.see": "See how it works",
      "hero.copied": "Copied",
      "hero.limits": "Limits & data",
      "rel.line": "Or by hand: fetch the current file, unpack it in this folder, and run it.",
      "cmd.install": "curl -fsSL https://ara-ai-dev.github.io/ara-site/dl/install.sh | sh",
      "cmd.install.note": "A short shell script, meant to be read before it is run:",
      "cmd.install.read": "install.sh",
      "shot.slot": "The app, captured here",
      "shot.cap": "This is what the question looks like before every step.",
      "shot.alt": "Ara's permission card: the command it wants to run, your approval, the output, and its reply.",

      "card1.t": "Runs on your machine",
      "card1.p": "The model and the log stay on your disk.",
      "card2.t": "Asks before it acts",
      "card2.p": "Every tool call goes through a policy you can see.",
      "card3.t": "A hash-chained log",
      "card3.p": "Every step carries the hash of the one before it.",

      "demo.you": "find the failing test and fix it",
      "demo.ara1": "found it: tests/parse.rs:42 — a trailing comma is dropped.",
      "demo.ara2": "the fix is three lines.",
      "demo.perm": "run cargo test?",
      "demo.allow": "allow",
      "demo.ok": "128 passed · logged",

      "foot.lic": "MIT OR Apache-2.0",
      "foot.contact": "Contact",
      "foot.copy": "Copyright (c) 2026 <bdi>Alaa Mahmoud Elbadwy</bdi>",
      /* the second name waits on its Latin spelling, so no separator is left dangling */
      "foot.credit": "Alaa Mahmoud Elbadwy",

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
      "data.cloudtag": "Client only",
      "data.cloudh": "Optional cloud mode",
      "data.cloudp": "<code>ara cloud status</code> prints the endpoint, the certificate pin and whether a token is stored, and <code>ara cloud set-token</code> saves the token you were given. The hosted side is not in this build: there is no service to reach, no account and no allowance, and the endpoint it prints has never answered a request.",
      "data.pagep": "This page itself: no analytics, no cookies, no requests to a third party.",

      "dl.h2": "The files",
      "dl.linux": "Linux · x86_64",
      "dl.windows": "Windows · x86_64",
      "dl.get": "Download",
      "dl.label": "Download",
      "dl.state": "v0.1.8 is out. The Linux and Windows files are ready; the macOS file is not published yet.",
      "dl.what": "It runs on your machine and sends nothing to a server. No model is included.",
      "dl.install": "The installer is for Linux x86_64 only. It checks the file against its published checksum before it unpacks anything, installs into <bdi dir=\"ltr\">~/.local</bdi>, and prints the PATH line if it needs one. On first run Ara asks one question: your own API key for a hosted model, or a model downloaded onto this machine, and it waits for your yes before it fetches anything.",
      "dl.untested": "not run yet",
      "dl.notyet": "not published yet",
      "dl.check": "Check a file before you run it:",
      "dl.hashwait": "The sha256 of each file is published with it, and this line shows it.",
      "dl.wait": "This file is not published yet. It goes here, with its checksum, when it is.",
      "dl.linuxnote": "A .tar.gz: one file inside, ara. ELF 64-bit x86-64.",
      "dl.winwarn": "PE32+ console, x86-64. The same source, built and tested on Windows: 209 unit tests and the seven integration tests pass there. The updater's end-to-end tests run only on Unix, so on Windows the updater is covered by its unit tests and by no run of a real binary. There is no installer; unpack the zip and run ara.exe from a terminal.",
      "dl.winsteps": "<ol><li>Download ara-v0.1.8-windows-x86_64.zip and its .sha256 from this page.</li><li>Check it: <code>Get-FileHash .\\ara-v0.1.8-windows-x86_64.zip -Algorithm SHA256</code>, and compare with the published hash.</li><li>Unpack it: right-click, Extract All, or <code>Expand-Archive .\\ara-v0.1.8-windows-x86_64.zip -DestinationPath ara</code></li><li>Open Terminal or PowerShell in that folder and run <code>.\\ara.exe</code>. First run walks through setup: a provider key, or a local model.</li><li>Windows will probably say \"Windows protected your PC\" because the exe is not code-signed. More info, then Run anyway.</li><li>Optional: add that folder to PATH to run ara from anywhere.</li></ol>",
      "dl.note": "Every release is built from the same source and published as a plain file, not an installer. No build step, no package manager, nothing added to your system.",
      "dl.previous": "If a new build will not start, the previous release is still here: v{prev}, with its checksum.",

      "try.h2": "What happens on the first run",
      "try.s3p": "Ara finds nothing configured, so it sets up what it needs itself: it downloads a pinned llama.cpp build and checks its published checksum before unpacking anything, then downloads the largest model that fits this machine comfortably rather than the largest that barely fits, works out the context window it can afford, starts it, writes its profile, and opens a chat.",
      "try.s3p2": "If a runner is already answering on your machine (Ollama, LM Studio, vLLM or llama-server), it uses that instead of installing a second one. If no model fits, or the download fails, it says what happened and offers the two ways forward: a local runner you install, or a hosted provider with a key.",
      "try.more": "The file is named by platform; the program inside is <code>ara</code>. Run it under the downloaded name, or move it to <code>~/.local/bin/ara</code> to call it as <code>ara</code>. <code>doctor</code> checks the setup, <code>--help</code> lists the commands, and <code>version</code> prints the version and the commit it was built from.",
      "try.models": "Ara does not ship a model. It works with a model on your machine, and any OpenAI-compatible endpoint works too if you would rather use a remote one.",

      "about.made": "Who made it"
    }
  }
,

  ar: {
    name: "العربية",
    dir: "rtl",
    meta: {
      title: "آرا — وكيل ذكاء اصطناعي في طرفيتك",
      desc: "آرا يعمل على جهازك، ويسأل قبل أن ينفّذ، ويحفظ سجلًا متسلسلًا بالهاش لكل خطوة."
    },
    t: {
      "nav.limits": "الحدود والبيانات",
      "nav.home": "الرئيسية",
      "lang.label": "اللغة",
      "how.label": "كيف يعمل",

      "hero.h1": "وكيل ذكاء اصطناعي في طرفيتك.",
      "hero.lede": "يعمل على جهازك، ويسأل قبل أن ينفّذ، ويحفظ سجلًا بالهاش لكل خطوة.",
      "hero.copy": "انسخ الأمر",
      "hero.see": "شاهد كيف يعمل",
      "hero.copied": "تم النسخ",
      "hero.limits": "الحدود والبيانات",
      "rel.line": "أو يدويًا: نزّل الملف الحالي، وفكّ ضغطه في هذا المجلد، وشغّله.",
      "cmd.install": "curl -fsSL https://ara-ai-dev.github.io/ara-site/dl/install.sh | sh",
      "cmd.install.note": "سكربت شل قصير، والمقصود أن تقرأه قبل تشغيله:",
      "cmd.install.read": "install.sh",
      "shot.slot": "التطبيق، كما يظهر",
      "shot.cap": "هكذا يبدو السؤال قبل كل خطوة.",
      "shot.alt": "بطاقة الإذن في آرا: الأمر الذي يريد تشغيله، وموافقتك، والناتج، وتعليقه.",

      "card1.t": "يعمل على جهازك",
      "card1.p": "النموذج والسجل على قرصك.",
      "card2.t": "يسأل قبل أن ينفّذ",
      "card2.p": "كل استدعاء أداة يمرّ على سياسة تراها.",
      "card3.t": "سجل متسلسل بالهاش",
      "card3.p": "كل خطوة تحمل بصمة التي قبلها.",

      "demo.you": "ابحث عن الاختبار الساقط وأصلحه",
      "demo.ara1": "وجدته: tests/parse.rs:42 — فاصلة أخيرة تسقط.",
      "demo.ara2": "الإصلاح ثلاثة أسطر.",
      "demo.perm": "أشغل cargo test؟",
      "demo.allow": "اسمح",
      "demo.ok": "128 نجحت · في السجل",

      "foot.lic": "مزدوج: <bdi dir=\"ltr\">MIT</bdi> أو <bdi dir=\"ltr\">Apache-2.0</bdi>",
      "foot.contact": "تواصل",
      "foot.copy": "حقوق النشر (c) 2026 <bdi>علاء محمود البدوي</bdi>",
      "foot.credit": "إبراهيم زين الصابرين · علاء محمود البدوي",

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
      "data.cloudtag": "العميل فقط",
      "data.cloudh": "وضع سحابي اختياري",
      "data.cloudp": "<code>ara cloud status</code> يطبع العنوان وبصمة الشهادة وهل التوكن محفوظ، و<code>ara cloud set-token</code> يحفظ التوكن الذي وصلك. الجانب المستضاف ليس في هذا البناء: لا خدمة يمكن الوصول إليها، ولا حساب، ولا رصيد، والعنوان الذي يطبعه لم يُجب عن أي طلب بعد.",
      "data.pagep": "وهذه الصفحة نفسها: بلا تحليلات، وبلا كوكيز، وبلا أي طلب إلى طرف ثالث.",

      "dl.h2": "الملفات",
      "dl.linux": "لينكس · x86_64",
      "dl.windows": "ويندوز · x86_64",
      "dl.get": "تنزيل",
      "dl.label": "التنزيل",
      "dl.state": "صدر الإصدار v0.1.8. ملفّا لينكس وويندوز جاهزان للتنزيل، ولم تُنشر نسخة macOS بعد.",
      "dl.what": "يعمل على جهازك ولا يرسل شيئًا إلى خادم. لا يتضمن نموذجًا.",
      "dl.install": "المثبّت للينكس x86_64 وحده. يتحقق من الملف مقابل بصمته المنشورة قبل أن يفكّ أي شيء، ويثبّت في <bdi dir=\"ltr\">~/.local</bdi>، ويطبع سطر <bdi dir=\"ltr\">PATH</bdi> إن احتاج إليه. وعند أول تشغيل يسأل آرا سؤالًا واحدًا: مفتاح API خاص بك لنموذج مستضاف، أو نموذج يُنزَّل على هذا الجهاز، وينتظر موافقتك قبل أن ينزّل أي شيء.",
      "dl.untested": "لم تُشغَّل بعد",
      "dl.notyet": "لم تُنشر بعد",
      "dl.check": "تحقّق من الملف قبل تشغيله:",
      "dl.hashwait": "تُنشر بصمة sha256 لكل ملف معه، ويظهرها هذا السطر.",
      "dl.wait": "لم يُنشر هذا الملف بعد. سيظهر هنا مع بصمته حين يُنشر.",
      "dl.linuxnote": "أرشيف ‎.tar.gz‎: ملف واحد داخله اسمه ‎ara‎. ELF 64 بت x86-64.",
      "dl.winwarn": "PE32+ console، x86-64. الكود نفسه، مبنيًّا ومختبَرًا على ويندوز: تنجح 209 اختبارًا للوحدة وسبعة اختبارات تكامل. اختبارات المُحدِّث من طرف إلى طرف تعمل على يونكس وحده، فعلى ويندوز يغطّي المُحدِّثَ اختباراتُه الوحدوية وحدها دون تشغيل ملف تنفيذي حقيقي. لا يوجد مثبّت؛ فُكّ ضغط الملف وشغّل ara.exe من الطرفية.",
      "dl.winsteps": "<ol><li>نزّل ara-v0.1.8-windows-x86_64.zip وملف .sha256 المرافق له من هذه الصفحة.</li><li>تحقق منه: <code>Get-FileHash .\\ara-v0.1.8-windows-x86_64.zip -Algorithm SHA256</code>، وقارن الناتج بالبصمة المنشورة.</li><li>فُكّ ضغطه: انقر بالزر الأيمن ثم Extract All، أو <code>Expand-Archive .\\ara-v0.1.8-windows-x86_64.zip -DestinationPath ara</code></li><li>افتح Terminal أو PowerShell في ذلك المجلد وشغّل <code>.\\ara.exe</code>. يمرّ التشغيل الأول بإعداد قصير: مفتاح مزوّد، أو نموذج محلي.</li><li>سيرجّح ويندوز أن يظهر «Windows protected your PC» لأن الملف غير موقّع. اختر More info ثم Run anyway.</li><li>اختياريًا: أضف ذلك المجلد إلى PATH لتشغيل ara من أي مكان.</li></ol>",
      "dl.note": "كل نسخة تُبنى من الكود نفسه وتُنشر كملف واحد، لا مثبّت. بلا خطوة بناء، وبلا مدير حزم، وبلا أي شيء يُضاف إلى نظامك.",
      "dl.previous": "إن لم يعمل الإصدار الجديد عند التشغيل، فالإصدار السابق ما زال هنا: v{prev} مع بصمته.",

      "try.h2": "ما يحدث في أول تشغيل",
      "try.s3p": "لا يجد آرا إعدادًا، فيجهّز ما يحتاجه بنفسه: ينزّل محرّك llama.cpp المثبّت على إصداره ويتحقّق من بصمته قبل أن يفكّ شيئًا، ثم ينزّل النموذج الأكبر الذي يناسب جهازك بأريحية، لا الأكبر الذي يتّسع له بالكاد، ويحسب نافذة السياق المتاحة، ويشغّل النموذج، ويكتب ملف التعريف، ثم يفتح محادثة.",
      "try.s3p2": "ولو كان على جهازك مشغّل يعمل أصلًا (Ollama أو LM Studio أو vLLM أو llama-server) يستخدمه بدل أن ينزّل محرّكًا ثانيًا. ولو لم يتّسع أي نموذج، أو تعذّر التنزيل، يقول لك ما حدث ويعرض عليك الطريقين: مشغّلًا محليًا تثبّته أنت، أو مزوّدًا بمفتاح.",
      "try.more": "اسم الملف على حسب المنصة، والبرنامج داخله اسمه <code>ara</code>. شغّله بالاسم الذي نزّلته، أو انقله إلى <code>~/.local/bin/ara</code> لتناديه بـ<code>ara</code>. و<code>doctor</code> يفحص الإعداد، و<code>--help</code> يعرض الأوامر، و<code>version</code> يطبع الإصدار والبصمة التي بُني منها.",
      "try.models": "آرا لا يضمّ نموذجًا. يعمل مع نموذج على جهازك، وأي نقطة وصول متوافقة مع OpenAI تعمل أيضًا لو فضّلت نموذجًا عن بُعد.",

      "about.made": "من صنعه"
    }
  }
,

  tr: {
    name: "Türkçe",
    dir: "ltr",
    meta: {
      title: "Ara — terminalinde bir yapay zekâ ajanı",
      desc: "Ara makinenizde çalışır, iş yapmadan önce sorar ve her adımı hash zinciriyle kaydeder."
    },
    t: {
      "nav.limits": "Sınırlar ve veriler",
      "nav.home": "Ana sayfa",
      "lang.label": "Dil",
      "how.label": "Nasıl çalışır",
      "hero.h1": "Terminalinde bir yapay zekâ ajanı.",
      "hero.lede": "Makinenizde çalışır, iş yapmadan önce sorar ve her adımı hash zinciriyle kaydeder.",
      "hero.copy": "Komutu kopyala",
      "hero.see": "Nasıl çalıştığını gör",
      "hero.copied": "Kopyalandı",
      "hero.limits": "Sınırlar ve veriler",
      "rel.line": "Ya da elle: güncel dosyayı indirin, bu klasörde açın ve çalıştırın.",
      "cmd.install": "curl -fsSL https://ara-ai-dev.github.io/ara-site/dl/install.sh | sh",
      "cmd.install.note": "Kısa bir shell betiği; çalıştırmadan önce okumanız için:",
      "cmd.install.read": "install.sh",
      "shot.slot": "Uygulama, burada göründüğü gibi",
      "shot.cap": "Her adımdan önce soru böyle görünür.",
      "shot.alt": "Ara'nın izin kartı: çalıştırmak istediği komut, izniniz, çıktı ve yanıtı.",
      "card1.t": "Makinenizde çalışır",
      "card1.p": "Model ve kayıt diskinde kalır.",
      "card2.t": "İş yapmadan önce sorar",
      "card2.p": "Her araç çağrısı görebildiğiniz bir politikadan geçer.",
      "card3.t": "Hash zincirli kayıt",
      "card3.p": "Her adım kendinden öncekinin özetini taşır.",
      "demo.you": "düşen testi bul ve düzelt",
      "demo.ara1": "buldum: tests/parse.rs:42 — sondaki virgül düşüyor.",
      "demo.ara2": "düzeltme üç satır.",
      "demo.perm": "cargo test çalıştırayım mı?",
      "demo.allow": "izin ver",
      "demo.ok": "128 geçti · kaydedildi",
      "foot.lic": "MIT OR Apache-2.0",
      "foot.contact": "İletişim",
      "foot.copy": "Telif (c) 2026 <bdi>Alaa Mahmoud Elbadwy</bdi>",
      "foot.credit": "Alaa Mahmoud Elbadwy",
      "lim.h1": "Sınırlar ve veriler",
      "lim.lede": "Ara'nın neyi kanıtladığı, neyi kanıtlamadığı, verinizin nereye gittiği ve dosyaların ne olduğu.",
      "lim.h2": "Sınırlar",
      "lim.1": "Sürüm {ver}. Genç yazılım: pürüzleri bekleyin ve bir şey sizi şaşırttığında kaydı okuyun.",
      "lim.2": "Burada çalışan derleme, bu makinede bu kaynaktan derlendi; yayımlanan dosya aynı kaynaktan derlenecek. Ara henüz Windows'ta çalıştırılmadı.",
      "lim.3": "Model içermez. Kalite ve hız modele aittir, Ara'ya değil; bu sayfa hiçbir ölçüm yayımlamaz.",
      "lim.4": "Telegram Mini App genel bir tünel gerektirir. Ara sizin için cloudflared kurabilir, ama önce dosyayı ve özetini gösterir ve izniniz olmadan hiçbir şey kurmaz.",
      "lim.5": "Denetim kaydı yerel bir kayıttır: makinenizde ne olduğunu ve dosyanın sonradan değişip değişmediğini gösterir; başkası için onaylı bir kanıt değildir.",
      "lim.6": "İzinler Ara'nın kendi politikasıdır ve verdiği her karar okuduğunuz kayda yazılır.",
      "data.h2": "Veriniz nereye gider",
      "data.localh": "Bugün indirebileceğiniz derleme",
      "data.localp": "Varsayılan yol baştan sona yereldir. Model makinenizde çalışır, denetim kaydı diskinize yazılır ve hiçbir şey sunucuya gönderilmez. Ağ bir kez, modeli ve çalışma ortamını indirmek için kullanılır; sonrasında internetsiz çalışır.",
      "data.cloudtag": "Yalnızca istemci",
      "data.cloudh": "İsteğe bağlı bulut modu",
      "data.cloudp": "<code>ara cloud status</code> uç noktayı, sertifika pinini ve bir jeton saklanıp saklanmadığını yazar; <code>ara cloud set-token</code> sana verilen jetonu saklar. Sunucu tarafı bu derlemede yok: erişilecek bir hizmet, bir hesap ya da kota yok ve yazdırdığı uç nokta hiçbir isteği yanıtlamadı.",
      "data.pagep": "Bu sayfanın kendisi: analitik yok, çerez yok, üçüncü tarafa istek yok.",
      "dl.h2": "Dosyalar",
      "dl.linux": "Linux · x86_64",
      "dl.windows": "Windows · x86_64",
      "dl.get": "İndir",
      "dl.label": "İndir",
      "dl.state": "v0.1.8 çıktı. Linux ve Windows dosyaları hazır; macOS dosyası henüz yayımlanmadı.",
      "dl.what": "Makinenizde çalışır ve bir sunucuya hiçbir şey göndermez. İçinde model yok.",
      "dl.install": "Kurulum yalnızca Linux x86_64 içindir. Hiçbir şeyi açmadan önce dosyayı yayımlanan sha256 özetiyle karşılaştırır, <bdi dir=\"ltr\">~/.local</bdi> içine kurar ve gerekiyorsa <bdi dir=\"ltr\">PATH</bdi> satırını yazdırır. İlk çalıştırmada Ara tek bir soru sorar: kendi API anahtarınızla barındırılan bir model, ya da bu makineye indirilecek bir model; indirmeye başlamadan önce onayınızı bekler.",
      "dl.untested": "henüz çalıştırılmadı",
      "dl.notyet": "henüz yayımlanmadı",
      "dl.check": "Çalıştırmadan önce dosyayı doğrulayın:",
      "dl.hashwait": "Her dosyanın sha256 değeri dosyayla birlikte yayımlanır ve bu satırda görünür.",
      "dl.wait": "Bu dosya henüz yayımlanmadı. Yayımlandığında özetiyle birlikte burada olacak.",
      "dl.linuxnote": "Bir .tar.gz: içinde tek dosya, ara. ELF 64-bit x86-64.",
      "dl.winwarn": "PE32+ konsol, x86-64. Aynı kaynak, Windows'ta derlendi ve test edildi: 209 birim testi ve yedi entegrasyon testi geçiyor. Güncelleyicinin uçtan uca testleri yalnızca Unix'te çalışır; Windows'ta güncelleyiciyi yalnızca birim testleri kapsar, gerçek bir ikili çalıştırılmaz. Kurulum yok; zip'i açın ve ara.exe'yi bir terminalden çalıştırın.",
      "dl.winsteps": "<ol><li>ara-v0.1.8-windows-x86_64.zip ve .sha256 dosyasını bu sayfadan indirin.</li><li>Doğrulayın: <code>Get-FileHash .\\ara-v0.1.8-windows-x86_64.zip -Algorithm SHA256</code> ve yayımlanan özetle karşılaştırın.</li><li>Açın: sağ tık, Extract All, ya da <code>Expand-Archive .\\ara-v0.1.8-windows-x86_64.zip -DestinationPath ara</code></li><li>O klasörde Terminal veya PowerShell açın ve <code>.\\ara.exe</code> çalıştırın. İlk çalıştırma kurulumu adım adım yürütür: bir sağlayıcı anahtarı ya da yerel bir model.</li><li>Windows büyük olasılıkla \"Windows protected your PC\" diyecek, çünkü exe imzalı değil. More info, sonra Run anyway.</li><li>İsteğe bağlı: ara'yı her yerden çalıştırmak için o klasörü PATH'e ekleyin.</li></ol>",
      "dl.note": "Her sürüm aynı kaynaktan derlenir ve kurulum programı değil, düz bir dosya olarak yayımlanır. Derleme adımı yok, paket yöneticisi yok, sisteminize eklenen bir şey yok.",
      "dl.previous": "Yeni derleme açılmazsa, önceki sürüm hâlâ burada: v{prev}, sha256 özetiyle.",
      "try.h2": "İlk çalıştırmada ne olur",
      "try.s3p": "Ara yapılandırma bulamaz, ihtiyacı olanı kendisi kurar: sabitlenmiş bir llama.cpp derlemesini indirir ve hiçbir şeyi açmadan önce yayımlanmış özetini doğrular; sonra bu makineye rahatça sığan en büyük modeli indirir (zar zor sığanı değil), karşılayabileceği bağlam penceresini hesaplar, modeli başlatır, profilini yazar ve sohbeti açar.",
      "try.s3p2": "Makinenizde zaten yanıt veren bir çalıştırıcı varsa (Ollama, LM Studio, vLLM veya llama-server) ikinci bir tane kurmak yerine onu kullanır. Hiçbir model sığmazsa ya da indirme başarısız olursa ne olduğunu söyler ve iki yolu sunar: kendi kuracağınız yerel bir çalıştırıcı ya da anahtarlı barındırılan bir sağlayıcı.",
      "try.more": "Dosya platforma göre adlandırılır; içindeki programın adı <code>ara</code>. İndirdiğiniz adla çalıştırın ya da <code>~/.local/bin/ara</code> konumuna taşıyıp <code>ara</code> diye çağırın. <code>doctor</code> kurulumu denetler, <code>--help</code> komutları listeler, <code>version</code> sürümü ve derlendiği commit'i yazdırır.",
      "try.models": "Ara bir model içermez. Makinenizdeki bir modelle çalışır; uzak bir modeli tercih ederseniz OpenAI uyumlu her uç nokta da çalışır.",
      "about.made": "Kim yaptı"
    }
  },
  zh: {
    name: "简体中文",
    dir: "ltr",
    meta: {
      title: "Ara — 终端里的 AI 智能体",
      desc: "Ara 在你自己的机器上运行，动手前先问你，并用哈希链记录每一步。"
    },
    t: {
      "nav.limits": "边界与数据",
      "nav.home": "首页",
      "lang.label": "语言",
      "how.label": "如何运作",
      "hero.h1": "终端里的 AI 智能体。",
      "hero.lede": "它在你自己的机器上运行，动手前先问你，并用哈希链记录每一步。",
      "hero.copy": "复制命令",
      "hero.see": "看看它怎么工作",
      "hero.copied": "已复制",
      "hero.limits": "边界与数据",
      "rel.line": "或者手动：下载当前文件，在此目录解压并运行。",
      "cmd.install": "curl -fsSL https://ara-ai-dev.github.io/ara-site/dl/install.sh | sh",
      "cmd.install.note": "这是一个简短的 shell 脚本，请先读再运行：",
      "cmd.install.read": "install.sh",
      "shot.slot": "应用的实际界面",
      "shot.cap": "每一步之前，问题就长这样。",
      "shot.alt": "Ara 的授权卡片：它想运行的命令、你的同意、输出，以及它的回复。",
      "card1.t": "在你的机器上运行",
      "card1.p": "模型和日志都留在你的磁盘上。",
      "card2.t": "动手前先问你",
      "card2.p": "每次工具调用都要经过你能看到的策略。",
      "card3.t": "哈希链日志",
      "card3.p": "每一步都带上一步的哈希。",
      "demo.you": "找到失败的测试并修好",
      "demo.ara1": "找到了：tests/parse.rs:42，末尾逗号被丢弃。",
      "demo.ara2": "修法只有三行。",
      "demo.perm": "运行 cargo test？",
      "demo.allow": "允许",
      "demo.ok": "128 通过 · 已记录",
      "foot.lic": "MIT OR Apache-2.0",
      "foot.contact": "联系",
      "foot.copy": "版权所有 (c) 2026 <bdi>Alaa Mahmoud Elbadwy</bdi>",
      "foot.credit": "Alaa Mahmoud Elbadwy",
      "lim.h1": "边界与数据",
      "lim.lede": "Ara 证明了什么、还没证明什么，你的数据去了哪里，以及这些文件是什么。",
      "lim.h2": "边界",
      "lim.1": "版本 {ver}。年轻的软件：请预期毛边，遇到意外时读日志。",
      "lim.2": "这里运行的构建是在这台机器上用这份源码编译的；发布的文件将由同一份源码构建。Ara 尚未在 Windows 上运行过。",
      "lim.3": "不包含模型。质量与速度取决于模型，而不是 Ara；本页不发布任何基准测试。",
      "lim.4": "Telegram 小程序需要一条公网隧道。Ara 可以替你安装 cloudflared，但它会先给你看确切的文件和校验和，未经你同意不安装任何东西。",
      "lim.5": "审计日志是本地记录：它显示你的机器上发生了什么、文件之后有没有变。它不是给他人看的公证证明。",
      "lim.6": "权限是 Ara 自己的策略，它做出的每个决定都会写进你能读的日志。",
      "data.h2": "你的数据去了哪里",
      "data.localh": "今天可以下载的构建",
      "data.localp": "默认路径全程本地。模型在你的机器上运行，审计日志写到你的磁盘，不向任何服务器发送内容。网络只在获取模型和运行环境时使用一次，之后无需联网即可运行。",
      "data.cloudtag": "只有客户端",
      "data.cloudh": "可选的云模式",
      "data.cloudp": "<code>ara cloud status</code> 打印端点、证书指纹以及是否已保存令牌；<code>ara cloud set-token</code> 保存你收到的令牌。托管端不在这个构建里：没有可连接的服务，没有账户，也没有额度，它打印的端点从未回应过请求。",
      "data.pagep": "本页本身：没有分析，没有 Cookie，不向第三方发起任何请求。",
      "dl.h2": "文件",
      "dl.linux": "Linux · x86_64",
      "dl.windows": "Windows · x86_64",
      "dl.get": "下载",
      "dl.label": "下载",
      "dl.state": "v0.1.8 已发布。Linux 与 Windows 文件可以下载；macOS 文件尚未发布。",
      "dl.what": "它在你自己的机器上运行，不向服务器发送任何内容。不包含模型。",
      "dl.install": "安装脚本只适用于 Linux x86_64。它在解压前先核对文件的 sha256 校验和，装到 <bdi dir=\"ltr\">~/.local</bdi>，需要时打印 <bdi dir=\"ltr\">PATH</bdi> 那一行。首次运行时 Ara 只问一个问题：用你自己的 API key 接托管模型，还是下载一个本地模型放到这台机器上；下载之前它会等你同意。",
      "dl.untested": "尚未运行",
      "dl.notyet": "尚未发布",
      "dl.check": "运行前先校验文件：",
      "dl.hashwait": "每个文件的 sha256 随文件一起发布，并显示在这一行。",
      "dl.wait": "此文件尚未发布。发布后会连同校验和显示在这里。",
      "dl.linuxnote": "一个 .tar.gz，里面只有一个文件 ara。ELF 64 位 x86-64。",
      "dl.winwarn": "PE32+ 控制台，x86-64。同一份源码，在 Windows 上构建并测试：209 个单元测试和七个集成测试通过。更新器的端到端测试只在 Unix 上运行，因此在 Windows 上更新器只有单元测试覆盖，没有运行真实二进制。没有安装程序；解压 zip 后在终端运行 ara.exe。",
      "dl.winsteps": "<ol><li>从本页下载 ara-v0.1.8-windows-x86_64.zip 及其 .sha256 文件。</li><li>校验：<code>Get-FileHash .\\ara-v0.1.8-windows-x86_64.zip -Algorithm SHA256</code>，与公布的哈希对比。</li><li>解压：右键 Extract All，或 <code>Expand-Archive .\\ara-v0.1.8-windows-x86_64.zip -DestinationPath ara</code></li><li>在该文件夹打开 Terminal 或 PowerShell，运行 <code>.\\ara.exe</code>。首次运行会走一遍设置：一个服务商密钥，或一个本地模型。</li><li>Windows 很可能提示 \"Windows protected your PC\"，因为该 exe 未做代码签名。选择 More info，再选 Run anyway。</li><li>可选：把该文件夹加入 PATH，就能在任何位置运行 ara。</li></ol>",
      "dl.note": "每个版本都由同一份源码构建，作为单个文件发布，而不是安装程序。没有构建步骤，没有包管理器，不会向你的系统添加任何东西。",
      "dl.previous": "如果新版本无法启动，上一个版本仍然在这里：v{prev}，附其校验和。",
      "try.h2": "首次运行会发生什么",
      "try.s3p": "Ara 找不到任何配置，于是自己准备所需的东西：下载固定版本的 llama.cpp 构建，并在解压任何东西之前核对已发布的校验和；然后下载这台机器能舒适容纳的最大模型（而不是勉强塞下的最大模型），算出可用的上下文窗口，启动它，写入配置文件，然后打开对话。",
      "try.s3p2": "如果你机器上已经有正在应答的运行器（Ollama、LM Studio、vLLM 或 llama-server），它会直接用那个，而不是再装一个。如果没有任何模型能装下，或者下载失败，它会说明发生了什么，并给出两条路：你自己安装的本地运行器，或者带密钥的托管服务。",
      "try.more": "文件名按平台而定，里面的程序叫 <code>ara</code>。用下载时的名字运行，或把它移到 <code>~/.local/bin/ara</code> 以便直接用 <code>ara</code> 调用。<code>doctor</code> 检查配置，<code>--help</code> 列出命令，<code>version</code> 打印版本和构建时的提交。",
      "try.models": "Ara 不附带模型。它与你机器上的模型配合工作；如果你更想用远程模型，任何兼容 OpenAI 的端点也可以。",
      "about.made": "谁做的"
    }
  }
,

  ru: {
    name: "Русский",
    dir: "ltr",
    meta: {
      title: "Ara — ИИ-агент в вашем терминале",
      desc: "Ara работает на вашей машине, спрашивает перед действием и хранит журнал каждого шага в хеш-цепочке."
    },
    t: {
      "nav.limits": "Границы и данные",
      "nav.home": "Главная",
      "lang.label": "Язык",
      "how.label": "Как это работает",
      "hero.h1": "ИИ-агент в вашем терминале.",
      "hero.lede": "Работает на вашей машине, спрашивает перед действием и ведёт журнал каждого шага в хеш-цепочке.",
      "hero.copy": "Скопировать команду",
      "hero.see": "Посмотреть, как это работает",
      "hero.copied": "Скопировано",
      "hero.limits": "Границы и данные",
      "rel.line": "Или вручную: скачайте текущий файл, распакуйте его в этой папке и запустите.",
      "cmd.install": "curl -fsSL https://ara-ai-dev.github.io/ara-site/dl/install.sh | sh",
      "cmd.install.note": "Это короткий shell-скрипт, и его стоит прочитать до запуска:",
      "cmd.install.read": "install.sh",
      "shot.slot": "Приложение, как оно есть",
      "shot.cap": "Так выглядит вопрос перед каждым шагом.",
      "shot.alt": "Карточка разрешения Ara: команда, которую он хочет выполнить, ваше согласие, вывод и его ответ.",
      "card1.t": "Работает на вашей машине",
      "card1.p": "Модель и журнал остаются на вашем диске.",
      "card2.t": "Спрашивает перед действием",
      "card2.p": "Каждый вызов инструмента проходит через политику, которую вы видите.",
      "card3.t": "Журнал в хеш-цепочке",
      "card3.p": "Каждый шаг несёт хеш предыдущего.",
      "demo.you": "найди падающий тест и почини его",
      "demo.ara1": "нашёл: tests/parse.rs:42 — теряется запятая.",
      "demo.ara2": "исправление в три строки.",
      "demo.perm": "запустить cargo test?",
      "demo.allow": "разрешить",
      "demo.ok": "128 прошли · в журнале",
      "foot.lic": "MIT OR Apache-2.0",
      "foot.contact": "Связаться",
      "foot.copy": "Права (c) 2026 <bdi>Alaa Mahmoud Elbadwy</bdi>",
      "foot.credit": "Alaa Mahmoud Elbadwy",
      "lim.h1": "Границы и данные",
      "lim.lede": "Что Ara доказал, а что нет, куда уходят ваши данные и что это за файлы.",
      "lim.h2": "Границы",
      "lim.1": "Версия {ver}. Молодое ПО: ждите шероховатостей и читайте журнал, когда что-то удивляет.",
      "lim.2": "Сборка, которая здесь работала, скомпилирована из этого исходного кода на этой машине; опубликованный файл будет собран из того же кода. Ara ещё не запускали на Windows.",
      "lim.3": "Модель не входит в комплект. Качество и скорость — от модели, а не от Ara; эта страница не публикует замеров.",
      "lim.4": "Мини-приложение Telegram требует публичного туннеля. Ara может установить cloudflared за вас, но сначала показывает сам файл и его контрольную сумму и ничего не устанавливает без вашего согласия.",
      "lim.5": "Журнал аудита — локальная запись: он показывает, что произошло на вашей машине и изменился ли файл после этого. Это не нотариальное доказательство для других.",
      "lim.6": "Разрешения — это политика самого Ara, и каждое его решение попадает в журнал, который вы можете прочитать.",
      "data.h2": "Куда уходят ваши данные",
      "data.localh": "Сборка, которую можно скачать сегодня",
      "data.localp": "Путь по умолчанию полностью локальный. Модель работает на вашей машине, журнал аудита пишется на ваш диск, и ничего не отправляется на сервер. Сеть используется один раз, чтобы скачать модель и среду выполнения; дальше всё работает без интернета.",
      "data.cloudtag": "Только клиент",
      "data.cloudh": "Необязательный облачный режим",
      "data.cloudp": "<code>ara cloud status</code> печатает адрес, отпечаток сертификата и сохранён ли токен; <code>ara cloud set-token</code> сохраняет выданный вам токен. Серверной части в этой сборке нет: нет сервиса, к которому можно подключиться, нет аккаунта и лимита, и напечатанный адрес ещё ни разу не ответил на запрос.",
      "data.pagep": "Сама эта страница: без аналитики, без cookie, без запросов к третьим сторонам.",
      "dl.h2": "Файлы",
      "dl.linux": "Linux · x86_64",
      "dl.windows": "Windows · x86_64",
      "dl.get": "Скачать",
      "dl.label": "Загрузка",
      "dl.state": "v0.1.8 вышел. Файлы для Linux и Windows готовы; файл для macOS ещё не опубликован.",
      "dl.what": "Работает на вашей машине и ничего не отправляет на сервер. Модель не входит в поставку.",
      "dl.install": "Установщик только для Linux x86_64. Он сверяет файл с опубликованной контрольной суммой до распаковки, ставит всё в <bdi dir=\"ltr\">~/.local</bdi> и печатает строку для <bdi dir=\"ltr\">PATH</bdi>, если она нужна. При первом запуске Ara задаёт один вопрос: ваш собственный ключ API для облачной модели или модель, скачанная на эту машину, и до загрузки ждёт вашего согласия.",
      "dl.untested": "ещё не запускалась",
      "dl.notyet": "ещё не опубликовано",
      "dl.check": "Проверьте файл перед запуском:",
      "dl.hashwait": "sha256 каждого файла публикуется вместе с ним и появляется в этой строке.",
      "dl.wait": "Этот файл ещё не опубликован. Он появится здесь вместе с контрольной суммой, когда выйдет.",
      "dl.linuxnote": "Архив .tar.gz: внутри один файл, ara. ELF 64-бит x86-64.",
      "dl.winwarn": "PE32+ консоль, x86-64. Тот же исходный код, собран и протестирован на Windows: проходят 209 модульных тестов и семь интеграционных. Сквозные тесты обновления выполняются только на Unix, поэтому в Windows обновление покрыто только модульными тестами, без запуска настоящего бинарника. Установщика нет; распакуйте zip и запустите ara.exe из терминала.",
      "dl.winsteps": "<ol><li>Скачайте ara-v0.1.8-windows-x86_64.zip и файл .sha256 с этой страницы.</li><li>Проверьте: <code>Get-FileHash .\\ara-v0.1.8-windows-x86_64.zip -Algorithm SHA256</code> и сравните с опубликованным хешем.</li><li>Распакуйте: правый клик, Extract All, или <code>Expand-Archive .\\ara-v0.1.8-windows-x86_64.zip -DestinationPath ara</code></li><li>Откройте Terminal или PowerShell в этой папке и запустите <code>.\\ara.exe</code>. Первый запуск проводит через настройку: ключ провайдера или локальная модель.</li><li>Windows, скорее всего, покажет \"Windows protected your PC\", потому что exe не подписан. More info, затем Run anyway.</li><li>По желанию: добавьте папку в PATH, чтобы запускать ara откуда угодно.</li></ol>",
      "dl.note": "Каждый релиз собирается из того же кода и публикуется одним файлом, без установщика. Без шага сборки, без пакетного менеджера, ничего не добавляется в систему.",
      "dl.previous": "Если новая сборка не запустится, предыдущий выпуск по-прежнему здесь: v{prev} с его хешем.",
      "try.h2": "Что происходит при первом запуске",
      "try.s3p": "Ara не находит конфигурации и готовит всё сам: скачивает закреплённую сборку llama.cpp и проверяет опубликованную контрольную сумму, прежде чем что-либо распаковать; затем скачивает самую большую модель, которая помещается на этой машине с запасом, а не ту, что влезает еле-еле, вычисляет доступное окно контекста, запускает её, пишет профиль и открывает чат.",
      "try.s3p2": "Если на вашей машине уже отвечает раннер (Ollama, LM Studio, vLLM или llama-server), он использует его вместо установки второго. Если ни одна модель не помещается или загрузка не удалась, он говорит, что произошло, и предлагает два пути: локальный раннер, который установите вы, или провайдер с ключом.",
      "try.more": "Имя файла зависит от платформы; программа внутри называется <code>ara</code>. Запускайте под скачанным именем или перенесите в <code>~/.local/bin/ara</code>, чтобы вызывать как <code>ara</code>. <code>doctor</code> проверяет настройку, <code>--help</code> перечисляет команды, а <code>version</code> печатает версию и коммит сборки.",
      "try.models": "Ara не включает модель. Он работает с моделью на вашей машине; если предпочитаете удалённую, подойдёт любая конечная точка, совместимая с OpenAI.",
      "about.made": "Кто сделал"
    }
  },
  es: {
    name: "Español",
    dir: "ltr",
    meta: {
      title: "Ara — un agente de IA en tu terminal",
      desc: "Ara se ejecuta en tu máquina, pregunta antes de actuar y guarda un registro encadenado por hash de cada paso."
    },
    t: {
      "nav.limits": "Límites y datos",
      "nav.home": "Inicio",
      "lang.label": "Idioma",
      "how.label": "Cómo funciona",
      "hero.h1": "Un agente de IA en tu terminal.",
      "hero.lede": "Se ejecuta en tu máquina, pregunta antes de actuar y guarda un registro encadenado por hash.",
      "hero.copy": "Copiar el comando",
      "hero.see": "Mira cómo funciona",
      "hero.copied": "Copiado",
      "hero.limits": "Límites y datos",
      "rel.line": "O a mano: descarga el archivo actual, descomprímelo en esta carpeta y ejecútalo.",
      "cmd.install": "curl -fsSL https://ara-ai-dev.github.io/ara-site/dl/install.sh | sh",
      "cmd.install.note": "Es un script de shell corto, pensado para leerse antes de ejecutarlo:",
      "cmd.install.read": "install.sh",
      "shot.slot": "La app, tal como se ve",
      "shot.cap": "Así se ve la pregunta antes de cada paso.",
      "shot.alt": "La tarjeta de permiso de Ara: el comando que quiere ejecutar, tu permiso, la salida y su respuesta.",
      "card1.t": "Se ejecuta en tu máquina",
      "card1.p": "El modelo y el registro se quedan en tu disco.",
      "card2.t": "Pregunta antes de actuar",
      "card2.p": "Cada llamada a una herramienta pasa por una política que puedes ver.",
      "card3.t": "Un registro encadenado por hash",
      "card3.p": "Cada paso lleva el hash del anterior.",
      "demo.you": "encuentra la prueba que falla y arréglala",
      "demo.ara1": "encontrada: tests/parse.rs:42 — falta una coma final.",
      "demo.ara2": "el arreglo son tres líneas.",
      "demo.perm": "¿ejecuto cargo test?",
      "demo.allow": "permitir",
      "demo.ok": "128 pasaron · registrado",
      "foot.lic": "MIT OR Apache-2.0",
      "foot.contact": "Contacto",
      "foot.copy": "Copyright (c) 2026 <bdi>Alaa Mahmoud Elbadwy</bdi>",
      "foot.credit": "Alaa Mahmoud Elbadwy",
      "lim.h1": "Límites y datos",
      "lim.lede": "Lo que Ara ha demostrado y lo que no, adónde van tus datos y qué son los archivos.",
      "lim.h2": "Límites",
      "lim.1": "Es la versión {ver}. Software joven: espera asperezas y lee el registro cuando algo te sorprenda.",
      "lim.2": "La compilación que se ejecutó aquí se compiló desde este código en esta máquina; el archivo publicado se compilará desde el mismo código. Ara todavía no se ha ejecutado en Windows.",
      "lim.3": "No incluye modelo. La calidad y la velocidad son del modelo, no de Ara, y esta página no publica ninguna medición.",
      "lim.4": "La Mini App de Telegram necesita un túnel público. Ara puede instalar cloudflared por ti, pero antes te muestra el archivo exacto y su suma de comprobación y no instala nada sin tu permiso.",
      "lim.5": "El registro de auditoría es local: muestra qué ocurrió en tu máquina y si el archivo cambió después; no es una prueba notarial para terceros.",
      "lim.6": "Los permisos son la política del propio Ara, y cada decisión que toma queda en el registro que puedes leer.",
      "data.h2": "Adónde van tus datos",
      "data.localh": "La compilación que puedes descargar hoy",
      "data.localp": "La ruta por defecto es local de principio a fin. El modelo se ejecuta en tu máquina, el registro de auditoría se escribe en tu disco y no se envía nada a un servidor. La red se usa una vez, para traer el modelo y el entorno; después funciona sin internet.",
      "data.cloudtag": "Solo el cliente",
      "data.cloudh": "Modo en la nube opcional",
      "data.cloudp": "<code>ara cloud status</code> imprime el endpoint, la huella del certificado y si hay un token guardado, y <code>ara cloud set-token</code> guarda el token que te dieron. El lado alojado no está en esta compilación: no hay servicio al que conectarse, ni cuenta, ni cuota, y el endpoint que imprime nunca ha respondido a una petición.",
      "data.pagep": "Esta página misma: sin analítica, sin cookies, sin peticiones a terceros.",
      "dl.h2": "Los archivos",
      "dl.linux": "Linux · x86_64",
      "dl.windows": "Windows · x86_64",
      "dl.get": "Descargar",
      "dl.label": "Descargar",
      "dl.state": "La v0.1.8 ya está disponible. Los archivos para Linux y Windows están listos; el de macOS aún no se ha publicado.",
      "dl.what": "Se ejecuta en tu máquina y no envía nada a un servidor. No incluye ningún modelo.",
      "dl.install": "El instalador es solo para Linux x86_64. Comprueba el archivo contra su suma publicada antes de descomprimir nada, lo instala en <bdi dir=\"ltr\">~/.local</bdi> y escribe la línea de <bdi dir=\"ltr\">PATH</bdi> si hace falta. En el primer arranque Ara hace una sola pregunta: tu propia clave de API para un modelo alojado, o un modelo descargado en esta máquina, y espera tu sí antes de descargar nada.",
      "dl.untested": "aún sin ejecutar",
      "dl.notyet": "aún no publicado",
      "dl.check": "Comprueba el archivo antes de ejecutarlo:",
      "dl.hashwait": "El sha256 de cada archivo se publica con él y aparece en esta línea.",
      "dl.wait": "Este archivo aún no se ha publicado. Aparecerá aquí, con su suma, cuando salga.",
      "dl.linuxnote": "Un .tar.gz: dentro, un solo archivo, ara. ELF de 64 bits x86-64.",
      "dl.winwarn": "PE32+ de consola, x86-64. El mismo código, compilado y probado en Windows: pasan 209 pruebas unitarias y siete de integración. Las pruebas de extremo a extremo del actualizador solo se ejecutan en Unix, así que en Windows el actualizador queda cubierto por sus pruebas unitarias y por ninguna ejecución de un binario real. No hay instalador; descomprime el zip y ejecuta ara.exe desde una terminal.",
      "dl.winsteps": "<ol><li>Descarga ara-v0.1.8-windows-x86_64.zip y su .sha256 desde esta página.</li><li>Compruébalo: <code>Get-FileHash .\\ara-v0.1.8-windows-x86_64.zip -Algorithm SHA256</code>, y compara con el hash publicado.</li><li>Descomprímelo: clic derecho, Extract All, o <code>Expand-Archive .\\ara-v0.1.8-windows-x86_64.zip -DestinationPath ara</code></li><li>Abre Terminal o PowerShell en esa carpeta y ejecuta <code>.\\ara.exe</code>. El primer arranque recorre la configuración: una clave de proveedor o un modelo local.</li><li>Windows probablemente dirá «Windows protected your PC» porque el exe no está firmado. More info y luego Run anyway.</li><li>Opcional: añade esa carpeta al PATH para ejecutar ara desde cualquier sitio.</li></ol>",
      "dl.note": "Cada versión se compila desde el mismo código y se publica como un archivo suelto, no como instalador. Sin paso de compilación, sin gestor de paquetes, nada añadido a tu sistema.",
      "dl.previous": "Si una compilación nueva no arranca, la versión anterior sigue aquí: v{prev}, con su suma de comprobación.",
      "try.h2": "Qué pasa en la primera ejecución",
      "try.s3p": "Ara no encuentra nada configurado, así que prepara lo que necesita: descarga una compilación fijada de llama.cpp y comprueba su suma publicada antes de descomprimir nada; luego descarga el modelo más grande que quepa con holgura en esta máquina, no el más grande que apenas entra, calcula la ventana de contexto que puede permitirse, lo arranca, escribe su perfil y abre un chat.",
      "try.s3p2": "Si ya hay un ejecutor respondiendo en tu máquina (Ollama, LM Studio, vLLM o llama-server), lo usa en vez de instalar un segundo. Si no cabe ningún modelo, o la descarga falla, dice qué pasó y ofrece los dos caminos: un ejecutor local que instales tú, o un proveedor con clave.",
      "try.more": "El archivo se nombra según la plataforma; el programa de dentro se llama <code>ara</code>. Ejecútalo con el nombre descargado o muévelo a <code>~/.local/bin/ara</code> para llamarlo como <code>ara</code>. <code>doctor</code> revisa la configuración, <code>--help</code> lista los comandos y <code>version</code> imprime la versión y el commit desde el que se compiló.",
      "try.models": "Ara no incluye un modelo. Funciona con un modelo en tu máquina, y cualquier endpoint compatible con OpenAI también sirve si prefieres uno remoto.",
      "about.made": "Quién lo hizo"
    }
  }

};

/* The product's own names: the same in every language, so no pack carries a
   copy of them. Added once, here, and every pack gets them. */
(function () {
  var common = {
    "brand.name": "Ara",
    "dl.oslinux": "Linux",
    "dl.osmacos": "macOS",
    "dl.oswindows": "Windows",
    "dl.macnote": "(macOS)",
    "cmd.label": "Terminal",
    "demo.name": "ara"
  };
  var all = window.ARA_I18N || {};
  Object.keys(all).forEach(function (code) {
    var pack = all[code];
    if (!pack || !pack.t) return;
    for (var k in common) {
      if (!Object.prototype.hasOwnProperty.call(pack.t, k)) pack.t[k] = common[k];
    }
  });
})();

/* Which language the page opens in, in one place: an explicit ?lang= wins,
   then the reader's own remembered choice, then the first language their
   browser asks for that this page has, and English if none of them match.
   Detection is not written back: only a choice the reader made is kept. */
function araPickLang() {
  var all = window.ARA_I18N || {};
  var found = null, chosen = false;

  var q = null;
  try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
  /* a link can point at one language without changing what the reader keeps */
  if (q && all[q]) { found = q; }

  if (!found) {
    var remembered = null;
    try { remembered = localStorage.getItem("ara:lang"); } catch (e) {}
    if (remembered && all[remembered]) { found = remembered; chosen = true; }
  }

  if (!found) {
    var list = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i] || "").toLowerCase().split("-")[0];
      if (base && all[base]) { found = base; break; }
    }
  }

  if (!found) found = "en";
  var pack = all[found] || {};
  return { lang: found, chosen: chosen, dir: pack.dir === "rtl" ? "rtl" : "ltr" };
}
