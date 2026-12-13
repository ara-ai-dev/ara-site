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

  version: "0.1.11",     // the software version; Cargo.toml says the same
  // Empty until the release job has produced the file. Fill both from that
  // artifact's own `ara version` output and from nothing else.
  // Both read off the published file itself: `tar xzf`, then `./ara version`.
  commit: "src-8cf46e81d2a6",
  versionLine: "ara 0.1.11 (src-8cf46e81d2a6+d48138496980)",

  // Where the published files live: a plain file host, no account needed.
  releaseBase: "https://ara-ai-dev.github.io/ara-site/dl/",

  // The two captures, one per script. The Arabic arc is shown on the Arabic
  // page and the English arc on every other language, so the reader sees the
  // app speaking their language. Two files, not six copies: this map is the
  // only place the paths live.
  /* one file, one ratio: the capture the page shows. It is swapped by
     replacing this file, never by editing the layout. */
  shots: {
    /* empty on purpose. The capture that was here showed the dark card with
       the green accents, which 0.1.4 replaced with the paper palette, and the
       caption under it says this is what the question looks like. A page that
       shows a product that no longer exists is worse than a page with no
       picture. The first real capture of the current UI fills this map and the
       slot opens by itself; nothing else has to change. */
  },
  /* the same slot on a phone, its own file and its own ratio; empty means the
     slot stays closed on phones */
  shotsPhone: {
    ar: ""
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
      name: "ara-v0.1.11-linux-x86_64.tar.gz",
      arch: "x86_64",
      format: "ELF 64-bit x86-64",
      proven: true,        // built and run on this platform
      size: 2613065,       // bytes, from the published file
      sha256: "05b5654ea71403b6f74e3930b125d18014843667a1e27d45015df804a30028df",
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
      name: "ara-v0.1.11-windows-x86_64.zip",
      arch: "x86_64",
      format: "PE32+ console x86-64",
      proven: true,        // built, tested and run on a Windows runner
      size: 2560157,
      sha256: "dc4f6c876f83dbf068a7c74861a5265fbcde1b1f5e66de16c022b4a412b0945f",
      sumFile: true,
      note: "dl.winwarn"
    }
  },

  // The way back: exactly one previous release stays on this page, with both
  // its files and their hashes. It moves with each release: when 0.1.8 ships,
  // this becomes 0.1.7. Read every value off the file that is in dl/.
  previous: {
    version: "0.1.10",
    assets: {
      linux: {
        name: "ara-v0.1.10-linux-x86_64.tar.gz",
        size: 2757604,
        sha256: "fe2e98b3c30f22d6872c616f0e3dfdf07bd5c8c8510b506a6744b96ac98f61d0"
      },
      windows: {
        name: "ara-v0.1.10-windows-x86_64.zip",
        size: 2703943,
        sha256: "123d95d83985612ecfbddb1f9384fbc734b93549a605301222a748800c4d362e"
      }
    }
  }
};
