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

  version: "0.1.14",     // the software version; Cargo.toml says the same
  // Empty until the release job has produced the file. Fill both from that
  // artifact's own `ara version` output and from nothing else.
  // Both read off the published file itself: `tar xzf`, then `./ara version`.
  commit: "src-3bce8c9aed9b",
  versionLine: "ara 0.1.14 (src-3bce8c9aed9b+013552a48036)",

  // Where the published files live: a plain file host, no account needed.
  releaseBase: "https://ara-ai-dev.github.io/ara-site/dl/",

  // The two captures, one per script. The Arabic arc is shown on the Arabic
  // page and the English arc on every other language, so the reader sees the
  // app speaking their language. Two files, not six copies: this map is the
  // only place the paths live.
  /* one file, one ratio: the capture the page shows. It is swapped by
     replacing this file, never by editing the layout. */
  /* The capture is the shipped binary: 0.1.14 run from the tarball on this
     page, `ara ui`, photographed at 1440. It is the English interface, so it
     fills the English page only - the rule is that a capture is shown on the
     page of its own language, never translated by cropping or swapping. */
  shots: {
    en: "assets/shot-0.1.14-en.png"
  },
  /* the same window at 390, its own file and its own ratio */
  shotsPhone: {
    en: "assets/shot-0.1.14-phone-en.png"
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
      name: "ara-v0.1.14-linux-x86_64.tar.gz",
      arch: "x86_64",
      format: "ELF 64-bit x86-64",
      proven: true,        // built and run on this platform
      size: 2745051,       // bytes, from the published file
      sha256: "5005ec54688019f260be2dbb479cb7a3195bc5acc5f1103545b7ea3e6e301781",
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
      name: "ara-v0.1.14-windows-x86_64.zip",
      arch: "x86_64",
      format: "PE32+ console x86-64",
      proven: true,        // built, tested and run on a Windows runner
      size: 2656919,
      sha256: "e05996577384772303a79ad083d9408f9135c30b21fa6526ac4ccce5348c2ae2",
      sumFile: true,
      note: "dl.winwarn"
    }
  },

  // The way back: exactly one previous release stays on this page, with both
  // its files and their hashes. It moves with each release: when 0.1.8 ships,
  // this becomes 0.1.7. Read every value off the file that is in dl/.
  previous: {
    version: "0.1.13",
    assets: {
      linux: {
        name: "ara-v0.1.13-linux-x86_64.tar.gz",
        size: 2647602,
        sha256: "0cdcfb7329bb67c9beba145351cfd1eb1e25dbc134053296e8261a23129ad75e"
      },
      windows: {
        name: "ara-v0.1.13-windows-x86_64.zip",
        size: 2644730,
        sha256: "11c7e8766511b505b9ffc3e78f71b4a2c8179830ac86ecdfe8e3a449556a6b1a"
      }
    }
  }
};
