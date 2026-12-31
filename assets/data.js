/* Release facts for the Ara site.
   The page reads these values at load: the file name, the size and the hash
   on the download cards all come from here. The version is still typed in
   three other places and every one of them has to move with a release: the
   JSON-LD downloadUrl in index.html, the English fallback text inside the
   data-i18n spans (what a reader without JavaScript sees), and the version
   on limits.html. The archive's own install.sh carries VERSION too.

   The build names itself: `ara version` prints the version plus the commit it
   was built from. That exact string is `versionLine` below. It stays EMPTY
   until a release build exists, and the card then shows no identity line at
   all: the commit is baked in at build time, so the only honest source for this
   field is the artifact the release job produced, never a local build.

   A value left empty is rendered honestly rather than invented. */

window.ARA = {
  // true once a release file is published and reachable. Each button still
  // needs its own `name`: a platform with no published file stays disabled, so
  // nothing on the page is clickable that goes nowhere.
  published: true,

  version: "0.5.0",     // the software version; Cargo.toml says the same
  // Empty until the release job has produced the file. Fill both from that
  // artifact's own `ara version` output and from nothing else.
  // Both read off the published file itself: `tar xzf`, then `./ara version`.
  commit: "0df725b0f5a9",
  versionLine: "ara 0.5.0 (0df725b0f5a9)",

  // Where the published files live: a plain file host, no account needed.
  releaseBase: "https://ara-ai-dev.github.io/ara-site/dl/",

  // The two captures, one per script. The Arabic arc is shown on the Arabic
  // page and the English arc on every other language, so the reader sees the
  // app speaking their language. Two files, not six copies: this map is the
  // only place the paths live.
  /* one file, one ratio: the capture the page shows. It is swapped by
     replacing this file, never by editing the layout. */
  /* The capture is the shipped binary: 0.1.18 run from the tarball on this
     page, `ara ui`, photographed at 1440. It is the English interface, so it
     fills the English page only - the rule is that a capture is shown on the
     page of its own language, never translated by cropping or swapping. */
  /* The captures are the shipped binary: run from the tarball on this page,
     `ara ui`, photographed at 1440 (and at 390 for the phone file). Four places
     in the app, one file each. All of them are 0.1.41, shot from the served
     tarball of that release in one session, English and Arabic. The name
     carries the version so the next person can tell at a glance whether the
     page is current. A page shows its own language's captures where they
     exist and the English ones otherwise, with the note that says so: a capture
     is never translated by cropping or by swapping a label. */
  shots: {
    /* 0.5.0, shot from the served tarball of that release on this machine:
       `ara ui`, photographed at 1440. Home is the six things the app can do
       and the line under them that says where they run; Permissions is the
       policy, the waiting card and the state of the chain. Both are the
       English interface, so every other language page shows them with the
       note that says so (shot.none) until a capture in that language exists.
       A capture is never translated by cropping or by swapping a label. */
    en: {
      home: "assets/shot-0.5.1-models-en.png",
      permissions: "assets/shot-0.5.0-permissions-en.png"
    },
    /* 0.5.1, the current build, in Arabic: the chat screen at 1440 opened
       right to left, which is how the app opens on a device whose language is
       Arabic. The permissions frame is not in this pack, so the Arabic page
       borrows the English one and says so (shot.none) rather than showing a
       capture in a language it was not taken in. */
    ar: {
      home: "assets/shot-0.5.1-models-ar.png"
    }
  },
  /* No phone capture for 0.5.0: the hero shows the same frame at every width
     rather than an older build's phone shot. */
  /* the same window at 390, its own file and its own ratio */
  /* The hero at phone width. The Arabic page has its own, shot at 390: the
     layout at that width is a different layout, and a crop of the 1440 frame
     would not be the thing a phone shows. */
  /* Empty on purpose. The hero at 390 is the models screen now, and the app's
     models row does not collapse at that width: the description wraps every two
     words and the fit pill runs off the right edge. A capture of that would put
     a broken layout at the top of the page, and the older chat capture is a
     different screen. Until the row is fixed and shot at 390, the hero hides at
     phone width and the page reads without it. */
  shotsPhone: {},

  // Contact. The address is held as two parts and joined in the browser, so the
  // finished "name@domain" string never appears in the served HTML or in this
  // file. The page shows the whole address and opens a mail draft from it.
  contactLocal: "Zeroxjacks",
  contactDomain: "gmail.com",

  // The About page credit. One whole value, the two names separated by a middle
  // dot, shown exactly as written here on both language pages. There is no account
  // handle and no profile link; the credit is this line and nothing else.
  authorName: "إبراهيم زين الصابرين · علاء محمود البدوي",

  // Names only. A size or a hash goes here when it has been computed from the
  // exact file that is published, never before.
  assets: {
    linux: {
      name: "ara-v0.5.0-linux-x86_64.tar.gz",
      arch: "x86_64",
      format: "ELF 64-bit x86-64",
      proven: true,        // built and run on this platform
      size: 8660035,       // bytes, from the published file
      sha256: "06a370e1404915d54756f6aeb894b76c4db80acbfdfd7ce520e15e74ea56f802",
      sumFile: true,       // a .sha256 file sits beside it on the host
      note: "dl.linuxnote"
    },
    macos: {
      /* the one thing this file cannot know: which Mac the release job builds
         for. Name, architecture and format are filled from that file's own
         name, never guessed here, so the button says macOS and nothing more
         until the release says the rest. */
      name: "",
      arch: "",
      format: "",
      proven: true,
      size: 0,
      sha256: "",
      note: ""
    },
    windows: {
      name: "ara-v0.5.0-windows-x86_64.zip",
      arch: "x86_64",
      format: "PE32+ console, x86-64",
      proven: false,       // built here, never run on Windows
      size: 8399032,
      sha256: "64f5313df59d041e54478e907b675bb8a8c37f438152b5139a6605815fc66f93",
      sumFile: true,
      note: "dl.winwarn"
    },
    android: {
      /* the phone build is its own version line: it carries a later core than
         the desktop files beside it, and the release job names it separately.
         Read every value off the file in dl/ and the manifest entry for it. */
      name: "ara-v0.4.15-core-android-arm64.apk",
      version: "0.4.15-core",
      arch: "arm64",
      format: "APK",
      proven: false,       // built and signed here, never run on a phone
      size: 12250513,
      sha256: "b218061c2378aaac96ec56ac7744dac0061c9cbb580c70293899a81948cf5d05",
      sumFile: true,
      note: "dl.androidwarn",
      untestedKey: "dl.untestedandroid"
    }
  },


  /* The phone build is back, on its own version line: the 0.4.5 pair was
     withdrawn because it closed on launch, and this one is the first since
     then. It is offered with the line that says it has not been run on a
     phone, because that is true. */
  // The way back: exactly one previous release stays on this page, with both
  // its files and their hashes. It moves with each release: when 0.1.8 ships,
  // this becomes 0.1.7. Read every value off the file that is in dl/.
  previous: {
    version: "0.4.8",
    assets: {
      linux: {
        name: "ara-v0.4.8-linux-x86_64.tar.gz",
        size: 8573147,
        sha256: "56d33f292950633db0fa0068eeb8826dbf1d5d35a6d58edd690e8bbd7c8e799c"
      }
    }
  }
};
