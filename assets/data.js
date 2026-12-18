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

  version: "0.1.30",     // the software version; Cargo.toml says the same
  // Empty until the release job has produced the file. Fill both from that
  // artifact's own `ara version` output and from nothing else.
  // Both read off the published file itself: `tar xzf`, then `./ara version`.
  commit: "6e5d19068f45",
  versionLine: "ara 0.1.30 (6e5d19068f45)",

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
  shots: {
    en: "assets/shot-0.1.20-en.png"
  },
  /* the same window at 390, its own file and its own ratio */
  shotsPhone: {
    en: "assets/shot-0.1.20-phone-en.png"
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
      name: "ara-v0.1.30-linux-x86_64.tar.gz",
      arch: "x86_64",
      format: "ELF 64-bit x86-64",
      proven: true,        // built and run on this platform
      size: 2986324,       // bytes, from the published file
      sha256: "2fb7819bdf1009ee2847f0170d250ff325bc1d7c0a892ea533ed9fa64aa78698",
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
      /* the same source as the Linux file, cross-built with mingw-w64. It starts
         under Wine 9.0 and prints the same build identity; it has not been run
         on a real Windows machine, and the note says exactly that. */
      /* No Windows file is published for this version: the machine that cut
         0.1.30 has no mingw cross toolchain. The button stays disabled and the
         page says so, which is what 0.1.21 did for the same reason. */
      name: "",
      arch: "",
      format: "",
      proven: false,
      size: 0,
      sha256: "",
      sumFile: false,
      note: ""
    }
  },

  // The way back: exactly one previous release stays on this page, with both
  // its files and their hashes. It moves with each release: when 0.1.8 ships,
  // this becomes 0.1.7. Read every value off the file that is in dl/.
  previous: {
    version: "0.1.28",
    assets: {
      linux: {
        name: "ara-v0.1.28-linux-x86_64.tar.gz",
        size: 3660602,
        sha256: "a2a00a21c8ff2fbfc9e5b5f6cb79989279012b67971f2a5272bc7fdc79d651d5"
      },
      windows: {
        name: "ara-v0.1.28-windows-x86_64.zip",
        size: 4919789,
        sha256: "2c4b5fb943bf64f8f952d152c3ead9d59e902cb313cb998db6d3f6b545f05493"
      }
    }
  }
};
