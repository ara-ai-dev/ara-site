/* Release facts for the Ara site.
   Everything a release changes lives here and nowhere else: the page reads
   these values at load, so no version, size or hash is typed into the HTML.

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

  version: "0.4.2",     // the software version; Cargo.toml says the same
  // Empty until the release job has produced the file. Fill both from that
  // artifact's own `ara version` output and from nothing else.
  // Both read off the published file itself: `tar xzf`, then `./ara version`.
  commit: "7685a54b77fe",
  versionLine: "ara 0.4.2 (7685a54b77fe)",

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
    en: {
      home: "assets/shot-0.1.41-home-en.png",
      permissions: "assets/shot-0.1.41-permissions-en.png",
      addons: "assets/shot-0.1.41-addons-en.png",
      tools: "assets/shot-0.1.41-tools-en.png",
      image: "assets/shot-0.1.41-image-en.png"
    },
    ar: {
      home: "assets/shot-0.1.41-home-ar.png",
      permissions: "assets/shot-0.1.41-permissions-ar.png",
      addons: "assets/shot-0.1.41-addons-ar.png",
      tools: "assets/shot-0.1.41-tools-ar.png"
    }
  },
  /* the same window at 390, its own file and its own ratio */
  shotsPhone: {
    en: "assets/shot-0.1.41-home-phone-en.png",
    ar: "assets/shot-0.1.41-home-phone-ar.png"
  },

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
      name: "ara-v0.4.2-linux-x86_64.tar.gz",
      arch: "x86_64",
      format: "ELF 64-bit x86-64",
      proven: true,        // built and run on this platform
      size: 6556721,       // bytes, from the published file
      sha256: "a897d39adbd8762cf7fed253172fc181fe36442b401d73f36f6f5af4c8e5967b",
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
    android: {
      /* The phone build is its own line: versioned by the app (0.2.2), not by
         the desktop release, so its name carries its own version. Read off the
         file that is in dl/. */
      name: "ara-v0.4.2-android-arm64.apk",
      version: "0.4.2",   // the app itself reports 0.4.2-core; the file ships with the 0.4.2 release
      arch: "arm64",
      format: "APK",
      proven: false,
      size: 10067345,
      sha256: "dbcff3a47daf17c61d77fd1cf384fea1bad9bc8b887bd1a3bb9eb16f467e4cd6",
      sumFile: true,
      untestedKey: "dl.untestedandroid",
      note: "dl.androidnote"
    },
    windows: {
      name: "ara-v0.4.2-windows-x86_64.zip",
      arch: "x86_64",
      format: "PE32+ console, x86-64",
      proven: false,
      size: 6319808,
      sha256: "4157c595fbb64cc8b94bde7e0e062bac546de6e501ce0d7371834fa91fefb72b",
      sumFile: true,
      note: "dl.winwarn"
    }
  },


  /* The full phone build: the second file under the Android button, and NOT an
     entry in the manifest. The updater builds one legal file name per
     os/arch/packaging, so android/arm64/apk has exactly one; two entries under
     that name would make the update target depend on list order. So this file
     lives here, beside `assets` rather than inside it: everything under
     `assets` is an update target and must be in the manifest, and this one is
     a page download with its own published hash. */
  androidFull: {
    name: "ara-v0.4.2-android-arm64-full.apk",
    version: "0.4.2-core",
    arch: "arm64",
    format: "APK",
    proven: false,
    size: 23657873,
    sha256: "43a2f1d8d1e70f150d198fda3b7c8d1ef6a679e18feca9d373f3a9e4998ebbee",
    sumFile: true,
    untestedKey: "dl.untestedandroid",
    note: "dl.androidnote"
  },

  // The way back: exactly one previous release stays on this page, with both
  // its files and their hashes. It moves with each release: when 0.1.8 ships,
  // this becomes 0.1.7. Read every value off the file that is in dl/.
  previous: {
    version: "0.4.1",
    assets: {
      linux: {
        name: "ara-v0.4.1-linux-x86_64.tar.gz",
        size: 5816766,
        sha256: "7e2379ac88f244cb5c1136d6cd3ed136fc36567572e4cd67b97cb856ca9017b4"
      },
      windows: {
        name: "ara-v0.4.1-windows-x86_64.zip",
        size: 5611654,
        sha256: "9d4f9da6ebffc5fc6ba55ce610ea3dd71bf7f23b1bc1fd286f870dcda0474023"
      }
    }
  }
};
