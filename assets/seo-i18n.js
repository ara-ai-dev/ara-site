/* Ara site — the strings that were added for search, in six languages.

   They live here rather than in i18n.js so the search work is one file that can
   be read on its own. The merge at the bottom folds them into ARA_I18N, so the
   runtime picks them up exactly like every other string: nothing downstream
   needs to know this file exists.

   Every sentence here is a fact the product page already states elsewhere:
   no benchmark, no claim about another product, and the Windows file keeps its
   Wine-only caveat. The `meta` block replaces the shorter title and description
   in i18n.js, because the title is what a search result shows. */
window.ARA_SEO_I18N = {

  en: {
    meta: {"title": "Ara Local AI Agent for Ollama and LM Studio", "desc": "Run Ara with local models in your terminal or browser. Connect Ollama or LM Studio, review tool approvals, and check a local audit log."},
    limitsMeta: {"title": "Limits, privacy and downloads | Ara", "desc": "Check which platforms Ara has been tested on, where model data goes, and how to verify your Linux or Windows download."},
    t: {
      "guides.title": "Guides",
      "guides.ollama": "Run Ara locally with Ollama",
      "guides.approvals": "Review tool approvals and the audit log",
      "dl.what": "It runs on your machine and keeps the audit log on your disk. No model is included. The network is used to download a model or the runtime, to check for updates, to reach a provider you configure, and to read a page you allow.",
      "data.localp": "It runs on your machine and keeps the audit log on your disk. No model is included. The network is used to download a model or the runtime, to check for updates, to reach a provider you configure, and to read a page you allow.",
      "lim.2": "A Linux x86_64 build is published. The Windows x86_64 download is cross-compiled with mingw-w64; it has not been run on real Windows yet, and it has not been run on anyone's own PC.",
      "hero.h1": "Local AI agent for your machine",

      "caps.label": "What is in it",
      "caps.h2": "Run local models with Ara",
      "cap1.t": "Runs on your own model",
      "cap1.p": "Ara works with a model on your machine through Ollama, LM Studio, vLLM or llama-server, or with any OpenAI-compatible endpoint if you would rather use a remote one. No model is bundled; the first run finds what fits and says what it measured.",

      "cap4.t": "Terminal, browser, Telegram",
      "cap4.p": "One binary: a terminal interface, a local web UI on loopback with a token, and a Telegram bot with a Mini App. The Mini App needs a public tunnel, which Ara sets up only after showing you the file and its checksum.",
      "cap5.t": "Arabic, and five more",
      "cap5.p": "The interface is translated into Arabic with a right-to-left layout, plus Turkish, Chinese, Russian and Spanish. English is the source, and the Arabic is written in Modern Standard Arabic.",

      "faq.label": "Questions",
      "faq.h2": "What people ask before they run it",

      "faq.q2": "Which models can it use?",
      "faq.a2": "A model already running on your machine (Ollama, LM Studio, vLLM, llama-server), or any OpenAI-compatible endpoint. Ara ships no model and publishes no benchmarks: quality and speed are the model's, not Ara's.",
      "faq.q3": "Does it run on Windows?",
      "faq.a3": "A Windows x86_64 zip is published, cross-compiled from the same source with mingw-w64. Its icon was verified inside the exe. It has not been run on real Windows, and not on anyone's own PC. It is not code-signed, and there is no installer: unpack the zip and run ara.exe.",

    }
  },

  ar: {
    meta: {"title": "آرا | وكيل ذكاء اصطناعي محلي يدعم Ollama و LM Studio", "desc": "شغّل آرا مع نماذج محلية من الطرفية أو المتصفح. اربط Ollama أو LM Studio وراجع طلبات الموافقة وسجل التدقيق المحلي."},
    limitsMeta: {"title": "الحدود والخصوصية والتنزيل | آرا", "desc": "تعرّف على المنصات التي اختُبر عليها آرا، وأين تذهب بيانات النموذج، وكيف تتحقق من ملفات تنزيل لينكس وويندوز."},
    t: {
      "guides.title": "أدلة الاستخدام",
      "guides.ollama": "تشغيل آرا محليًا مع Ollama (بالإنجليزية)",
      "guides.approvals": "مراجعة الموافقات وسجل التدقيق (بالإنجليزية)",
      "dl.what": "يعمل على جهازك ويحفظ سجل التدقيق على قرصك. لا يتضمن نموذجًا. ويُستخدم الاتصال بالشبكة لتنزيل نموذج أو بيئة التشغيل، وللتحقق من التحديثات، وللوصول إلى مزوّد تضبطه، ولقراءة صفحة تسمح بها.",
      "data.localp": "يعمل على جهازك ويحفظ سجل التدقيق على قرصك. لا يتضمن نموذجًا. ويُستخدم الاتصال بالشبكة لتنزيل نموذج أو بيئة التشغيل، وللتحقق من التحديثات، وللوصول إلى مزوّد تضبطه، ولقراءة صفحة تسمح بها.",
      "lim.2": "يُنشر بناء لينكس x86_64. وملف ويندوز x86_64 مبني بـ mingw-w64 بناءً متقاطعًا؛ ولم يُشغَّل على ويندوز حقيقي، ولم يُشغَّل بعد على جهاز أحد.",
      "hero.h1": "وكيل ذكاء اصطناعي محلي لجهازك",

      "caps.label": "المزايا",
      "caps.h2": "تشغيل النماذج المحلية مع آرا",
      "cap1.t": "يعمل مع نموذجك المحلي",
      "cap1.p": "يعمل آرا مع نموذج على جهازك عبر Ollama أو LM Studio أو vLLM أو llama-server، أو مع أي نقطة نهاية متوافقة مع OpenAI إن فضّلت نموذجًا بعيدًا. لا يأتي بنموذج معه؛ التشغيل الأول يجد ما يناسب الجهاز ويقول ما قاسه.",

      "cap4.t": "طرفية ومتصفح وتيليجرام",
      "cap4.p": "ملف واحد: واجهة طرفية، وواجهة ويب محلية على loopback مع رمز، وبوت تيليجرام مع Mini App. التطبيق المصغّر يحتاج نفقًا عامًا، وآرا يجهّزه بعد أن يعرض عليك الملف وبصمته فقط.",
      "cap5.t": "العربية وخمس لغات",
      "cap5.p": "الواجهة مترجمة إلى العربية بتخطيط من اليمين إلى اليسار، ومعها التركية والصينية والروسية والإسبانية. الإنجليزية هي الأصل، والعربية مكتوبة بالفصحى.",

      "faq.label": "أسئلة",
      "faq.h2": "أسئلة تُسأل قبل التشغيل",

      "faq.q2": "أي نموذجات يستخدم؟",
      "faq.a2": "نموذجًا يعمل على جهازك (Ollama أو LM Studio أو vLLM أو llama-server)، أو أي نقطة نهاية متوافقة مع OpenAI. لا يشحن آرا نموذجًا ولا ينشر أرقام أداء: الجودة والسرعة للنموذج لا لآرا.",
      "faq.q3": "هل يعمل على ويندوز؟",
      "faq.a3": "تُنشر نسخة ويندوز x86_64، مبنية من الكود نفسه بـ mingw-w64. تحقّقنا من أيقونتها داخل الملف التنفيذي. ولم تُشغَّل على ويندوز حقيقي، ولم تُشغَّل بعد على جهاز أحد. وهي غير موقّعة، وبلا مثبّت: فُكّ الأرشيف وشغّل ara.exe.",

    }
  },

  tr: {
    meta: {"title": "Ara: Ollama ve LM Studio için yerel yapay zekâ ajanı", "desc": "Ara ile yerel modelleri terminalde veya tarayıcıda kullanın. Ollama ya da LM Studio’yu bağlayın, araç izinlerini ve denetim kaydını inceleyin."},
    limitsMeta: {"title": "Sınırlar, gizlilik ve indirmeler | Ara", "desc": "Ara’nın hangi platformlarda denendiğini, model verilerinin nereye gittiğini ve Linux ile Windows indirmelerini nasıl doğrulayacağınızı öğrenin."},
    t: {
      "guides.title": "Kılavuzlar",
      "guides.ollama": "Ara’yı Ollama ile çalıştırın (İngilizce)",
      "guides.approvals": "Araç izinleri ve denetim kaydı (İngilizce)",
      "dl.what": "Makinenizde çalışır ve denetim kaydını diskinizde tutar. İçinde model yok. Ağ; bir modeli veya çalışma ortamını indirmek, güncellemeleri denetlemek, yapılandırdığınız bir sağlayıcıya ulaşmak ve izin verdiğiniz bir sayfayı okumak için kullanılır.",
      "data.localp": "Makinenizde çalışır ve denetim kaydını diskinizde tutar. İçinde model yok. Ağ; bir modeli veya çalışma ortamını indirmek, güncellemeleri denetlemek, yapılandırdığınız bir sağlayıcıya ulaşmak ve izin verdiğiniz bir sayfayı okumak için kullanılır.",
      "lim.2": "Linux x86_64 derlemesi yayımlandı. Windows x86_64 indirmesi mingw-w64 ile çapraz derlendi; gerçek Windows'ta çalıştırılmadı ve henüz kimsenin kendi bilgisayarında çalıştırılmadı.",
      "hero.h1": "Makineniz için yerel yapay zekâ ajanı",

      "caps.label": "İçinde ne var",
      "caps.h2": "Ara ile yerel modeller",
      "cap1.t": "Kendi modelinizle çalışır",
      "cap1.p": "Ara, makinenizdeki bir modelle Ollama, LM Studio, vLLM veya llama-server üzerinden çalışır; uzak bir model isterseniz OpenAI uyumlu herhangi bir uç noktayla da. Model paketle gelmez; ilk çalıştırma makineye uyanı bulur ve neyi ölçtüğünü söyler.",

      "cap4.t": "Terminal, tarayıcı, Telegram",
      "cap4.p": "Tek ikili dosya: terminal arayüzü, belirteçli ve yalnızca yerel arayüzde bir web arayüzü ve Mini App'li bir Telegram botu. Mini App genel bir tünel ister; Ara tüneli ancak dosyayı ve sağlama toplamını gösterdikten sonra kurar.",
      "cap5.t": "Arapça ve beş dil daha",
      "cap5.p": "Arayüz Arapça olarak sağdan sola düzenle, ayrıca Türkçe, Çince, Rusça ve İspanyolca çevrilmiştir. Kaynak İngilizcedir.",

      "faq.label": "Sorular",
      "faq.h2": "Çalıştırmadan önce sorulanlar",

      "faq.q2": "Hangi modellerle çalışır?",
      "faq.a2": "Makinenizde çalışan bir modelle (Ollama, LM Studio, vLLM, llama-server) veya OpenAI uyumlu herhangi bir uç noktayla. Ara model içermez ve ölçüm yayımlamaz: kalite ve hız modelin, Ara'nın değil.",
      "faq.q3": "Windows'ta çalışır mı?",
      "faq.a3": "Windows x86_64 zip'i yayımlandı, aynı kaynaktan mingw-w64 ile çapraz derlendi. Simgesi exe içinde doğrulandı. Gerçek Windows'ta çalıştırılmadı; henüz kimsenin kendi bilgisayarında çalıştırılmadı. Kod imzası yok ve kurulum yok: zip'i açın ve ara.exe'yi çalıştırın.",

    }
  },

  zh: {
    meta: {"title": "Ara 本地 AI 智能体：支持 Ollama 和 LM Studio", "desc": "在终端或浏览器中使用 Ara 运行本地模型。连接 Ollama 或 LM Studio，审批工具操作并查看本地审计日志。"},
    limitsMeta: {"title": "限制、隐私与下载 | Ara", "desc": "了解 Ara 已测试的平台、模型数据的去向，以及如何校验 Linux 和 Windows 下载文件。"},
    t: {
      "guides.title": "使用指南",
      "guides.ollama": "通过 Ollama 在本地运行 Ara（英文）",
      "guides.approvals": "查看工具审批和审计日志（英文）",
      "dl.what": "它在你自己的机器上运行，审计日志保存在你的磁盘上。不包含模型。网络用于下载模型或运行时、检查更新、访问你配置的提供方，以及读取你允许的网页。",
      "data.localp": "它在你自己的机器上运行，审计日志保存在你的磁盘上。不包含模型。网络用于下载模型或运行时、检查更新、访问你配置的提供方，以及读取你允许的网页。",
      "lim.2": "已发布 Linux x86_64 构建。Windows x86_64 下载用 mingw-w64 交叉编译；它还没有在真实的 Windows 上运行过，也还没有在任何人的自己电脑上运行过。",
      "hero.h1": "面向你自己机器的本地 AI 智能体",

      "caps.label": "包含什么",
      "caps.h2": "在 Ara 中使用本地模型",
      "cap1.t": "用你自己的模型",
      "cap1.p": "Ara 通过 Ollama、LM Studio、vLLM 或 llama-server 使用你机器上的模型；想用远程模型，任何兼容 OpenAI 的端点也可以。它不附带模型；首次运行会找出适合这台机器的模型，并说明它测到了什么。",

      "cap4.t": "终端、浏览器、Telegram",
      "cap4.p": "同一个二进制文件：终端界面、只监听本机并带令牌的网页界面，以及带 Mini App 的 Telegram 机器人。Mini App 需要公网隧道，Ara 会先把文件和校验和给你看，然后才配置。",
      "cap5.t": "阿拉伯语，另加五种语言",
      "cap5.p": "界面已翻译成阿拉伯语（从右到左排版），另有土耳其语、中文、俄语和西班牙语。英语是原文。",

      "faq.label": "问题",
      "faq.h2": "运行之前人们会问的",

      "faq.q2": "能用哪些模型？",
      "faq.a2": "你机器上已经在运行的模型（Ollama、LM Studio、vLLM、llama-server），或任何兼容 OpenAI 的端点。Ara 不附带模型，也不公布基准数字：质量和速度是模型的，不是 Ara 的。",
      "faq.q3": "能在 Windows 上运行吗？",
      "faq.a3": "已发布 Windows x86_64 压缩包，用 mingw-w64 从同一份源码交叉编译。其图标已在 exe 内部验证。它还没有在真实的 Windows 上运行过，也还没有在任何人的自己电脑上运行过。它没有代码签名，也没有安装程序：解压后运行 ara.exe。",

    }
  },

  ru: {
    meta: {"title": "Ara: локальный ИИ-агент для Ollama и LM Studio", "desc": "Запускайте Ara с локальными моделями в терминале или браузере. Подключайте Ollama или LM Studio, проверяйте запросы и журнал аудита."},
    limitsMeta: {"title": "Ограничения, данные и загрузка | Ara", "desc": "Проверенные платформы, обработка данных модели и проверка файлов для Linux и Windows."},
    t: {
      "guides.title": "Руководства",
      "guides.ollama": "Запустите Ara с Ollama (на английском)",
      "guides.approvals": "Разрешения и журнал аудита (на английском)",
      "dl.what": "Работает на вашей машине и хранит журнал аудита на вашем диске. Модель не входит в поставку. Сеть используется, чтобы скачать модель или среду выполнения, проверить обновления, обратиться к настроенному вами провайдеру и прочитать страницу, которую вы разрешили.",
      "data.localp": "Работает на вашей машине и хранит журнал аудита на вашем диске. Модель не входит в поставку. Сеть используется, чтобы скачать модель или среду выполнения, проверить обновления, обратиться к настроенному вами провайдеру и прочитать страницу, которую вы разрешили.",
      "lim.2": "Опубликована сборка для Linux x86_64. Загрузка для Windows x86_64 собрана с mingw-w64; на настоящей Windows она не запускалась, и на чьём-либо собственном ПК пока не запускалась.",
      "hero.h1": "Локальный ИИ-агент для вашей машины",

      "caps.label": "Что внутри",
      "caps.h2": "Локальные модели в Ara",
      "cap1.t": "Работает на вашей модели",
      "cap1.p": "Ara работает с моделью на вашей машине через Ollama, LM Studio, vLLM или llama-server, либо с любой совместимой с OpenAI точкой входа, если вы предпочитаете удалённую модель. Модель не входит в комплект: первый запуск находит подходящую и сообщает, что он измерил.",

      "cap4.t": "Терминал, браузер, Telegram",
      "cap4.p": "Один файл: интерфейс в терминале, локальный веб-интерфейс на loopback с токеном и бот Telegram с Mini App. Для Mini App нужен публичный туннель, и Ara настраивает его, только показав вам файл и его контрольную сумму.",
      "cap5.t": "Арабский и ещё пять",
      "cap5.p": "Интерфейс переведён на арабский с раскладкой справа налево, а также на турецкий, китайский, русский и испанский. Исходный язык — английский.",

      "faq.label": "Вопросы",
      "faq.h2": "Что спрашивают перед запуском",

      "faq.q2": "С какими моделями он работает?",
      "faq.a2": "С моделью, уже работающей на вашей машине (Ollama, LM Studio, vLLM, llama-server), или с любой совместимой с OpenAI точкой входа. Ara не включает модель и не публикует замеров: качество и скорость принадлежат модели, а не Ara.",
      "faq.q3": "Работает ли он на Windows?",
      "faq.a3": "Опубликован zip для Windows x86_64, собранный из того же исходного кода с mingw-w64. Его значок проверен внутри exe. На настоящей Windows он не запускался; на чьём-либо собственном ПК он пока не запускался. Он не подписан кодом, и установщика нет: распакуйте zip и запустите ara.exe.",

    }
  },

  es: {
    meta: {"title": "Ara, agente de IA local para Ollama y LM Studio", "desc": "Usa Ara con modelos locales desde el terminal o el navegador. Conecta Ollama o LM Studio y revisa los permisos y el registro de auditoría."},
    limitsMeta: {"title": "Límites, privacidad y descargas | Ara", "desc": "Consulta las plataformas probadas, dónde van los datos del modelo y cómo verificar las descargas de Linux y Windows."},
    t: {
      "guides.title": "Guías",
      "guides.ollama": "Ejecutar Ara con Ollama (inglés)",
      "guides.approvals": "Revisar permisos y registro (inglés)",
      "dl.what": "Se ejecuta en tu máquina y guarda el registro de auditoría en tu disco. No incluye ningún modelo. La red se usa para descargar un modelo o el entorno de ejecución, para comprobar si hay actualizaciones, para llegar a un proveedor que configures y para leer una página que permitas.",
      "data.localp": "Se ejecuta en tu máquina y guarda el registro de auditoría en tu disco. No incluye ningún modelo. La red se usa para descargar un modelo o el entorno de ejecución, para comprobar si hay actualizaciones, para llegar a un proveedor que configures y para leer una página que permitas.",
      "lim.2": "Se publica una compilación para Linux x86_64. La descarga para Windows x86_64 se compila de forma cruzada con mingw-w64; no se ha ejecutado en Windows real, y todavía no se ha ejecutado en el PC de nadie.",
      "hero.h1": "Un agente de IA local para tu máquina",

      "caps.label": "Qué incluye",
      "caps.h2": "Modelos locales con Ara",
      "cap1.t": "Funciona con tu propio modelo",
      "cap1.p": "Ara trabaja con un modelo en tu máquina mediante Ollama, LM Studio, vLLM o llama-server, o con cualquier endpoint compatible con OpenAI si prefieres uno remoto. No incluye ningún modelo; la primera ejecución encuentra el que encaja y dice qué midió.",

      "cap4.t": "Terminal, navegador, Telegram",
      "cap4.p": "Un solo binario: interfaz de terminal, interfaz web local en loopback con un token, y un bot de Telegram con Mini App. La Mini App necesita un túnel público, y Ara lo prepara solo después de mostrarte el archivo y su suma de comprobación.",
      "cap5.t": "Árabe y cinco más",
      "cap5.p": "La interfaz está traducida al árabe con diseño de derecha a izquierda, además de turco, chino, ruso y español. El inglés es el original.",

      "faq.label": "Preguntas",
      "faq.h2": "Lo que se pregunta antes de ejecutarlo",

      "faq.q2": "¿Con qué modelos funciona?",
      "faq.a2": "Con un modelo que ya corra en tu máquina (Ollama, LM Studio, vLLM, llama-server), o con cualquier endpoint compatible con OpenAI. Ara no incluye modelo y no publica cifras: la calidad y la velocidad son del modelo, no de Ara.",
      "faq.q3": "¿Funciona en Windows?",
      "faq.a3": "Hay un zip para Windows x86_64, compilado de forma cruzada desde el mismo código con mingw-w64. Su icono se verificó dentro del exe. No se ha ejecutado en Windows real; todavía no se ha ejecutado en el PC de nadie. No está firmado y no hay instalador: descomprime el zip y ejecuta ara.exe.",

    }
  }
};

/* Fold the added strings and the longer titles into ARA_I18N, so the runtime
   and the static renderer see one table and nothing else has to change. */
(function () {
  var extra = window.ARA_SEO_I18N || {};
  var all = window.ARA_I18N || {};
  Object.keys(extra).forEach(function (code) {
    var pack = all[code];
    if (!pack) return;
    if (!pack.t) pack.t = {};
    var add = extra[code].t || {};
    for (var k in add) pack.t[k] = add[k];
    if (extra[code].meta) pack.meta = extra[code].meta;
    pack.limitsMeta = extra[code].limitsMeta;
  });
})();
