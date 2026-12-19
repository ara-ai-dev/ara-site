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

  version: "0.1.35",     // the software version; Cargo.toml says the same
  // Empty until the release job has produced the file. Fill both from that
  // artifact's own `ara version` output and from nothing else.
  // Both read off the published file itself: `tar xzf`, then `./ara version`.
  commit: "afd2e861bd12",
  versionLine: "ara 0.1.35 (afd2e861bd12)",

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
  /* The captures are the shipped 0.1.32 binary: run from the tarball on this
     page, `ara ui`, photographed at 1440 (and at 390 for the phone file). Four
     places in the app, one file each. A page shows its own language's captures
     where they exist and the English ones otherwise, with the note that says
     so: a capture is never translated by cropping or by swapping a label. */
  shots: {
    en: {
      home: "assets/shot-0.1.32-home-en.png",
      permissions: "assets/shot-0.1.32-permissions-en.png",
      addons: "assets/shot-0.1.32-addons-en.png",
      tools: "assets/shot-0.1.32-tools-en.png"
    },
    ar: {
      home: "assets/shot-0.1.32-home-ar.png",
      permissions: "assets/shot-0.1.32-permissions-ar.png",
      addons: "assets/shot-0.1.32-addons-ar.png",
      tools: "assets/shot-0.1.32-tools-ar.png"
    }
  },
  /* the same window at 390, its own file and its own ratio */
  shotsPhone: {
    en: "assets/shot-0.1.32-home-phone-en.png",
    ar: "assets/shot-0.1.32-home-phone-ar.png"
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
      name: "ara-v0.1.35-linux-x86_64.tar.gz",
      arch: "x86_64",
      format: "ELF 64-bit x86-64",
      proven: true,        // built and run on this platform
      size: 3812097,       // bytes, from the published file
      sha256: "4fe3277ad9a4334353fc2a5b850f8d1c94cf22e132fd12a1c9dede54227643b3",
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
      name: "ara-v0.1.35-windows-x86_64.zip",
      arch: "x86_64",
      format: "PE32+ console, x86-64",
      proven: false,
      size: 4569960,
      sha256: "faee66d7bba7246eebd7ab8f79a00beac4accf1cc2b3a0dc17c5550e94b8fc3e",
      sumFile: true,
      note: "dl.winwarn"
    }
  },

  // The way back: exactly one previous release stays on this page, with both
  // its files and their hashes. It moves with each release: when 0.1.8 ships,
  // this becomes 0.1.7. Read every value off the file that is in dl/.
  previous: {
    version: "0.1.34",
    assets: {
      linux: {
        name: "ara-v0.1.34-linux-x86_64.tar.gz",
        size: 3795768,
        sha256: "eed8e74a2981415705e5093d8f60c3c71173c3d7f276f8d5597bcde5302b1e93"
      },
      windows: {
        name: "ara-v0.1.34-windows-x86_64.zip",
        size: 4558167,
        sha256: "697077719fcbf0b1e902bc7052b04238de997594c2037da0c06366712fad78cc"
      }
    }
  }
};
