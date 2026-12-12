# Ara — product site

A static site for Ara, ready for GitHub Pages. No build step, no framework, no CDN,
no web fonts, no tracking. What is in this folder is what a visitor downloads.

```
ara-site/
├── index.html          the whole page, English in the markup
├── about.html          who makes it, limits, contact
├── assets/
│   ├── styles.css      light and dark, mobile first
│   ├── data.js         release facts: version, commit, asset names, release base
│   ├── app.js          language switch, theme, release facts, copy, lightbox
│   ├── icon.svg        favicon
│   └── shots/          real captures: 900px for the page, @2x for the lightbox
├── CNAME.sample        copy to CNAME when a domain is ready (see below)
└── .nojekyll           serve the files as they are, no Jekyll processing
```

## The credit on the About page

`about.html` credits two people, as one line, taken whole from `assets/data.js`:

```js
authorName: "… · …",   // the two names, separated by a middle dot
```

There is no account handle, no profile link and no social icon: the credit is the name
line and nothing else. An empty value renders as a marked placeholder rather than as a
blank, so the line can never ship empty.

## Licence

Ara is dual-licensed `MIT OR Apache-2.0`. The site states that once, in the footer of both
pages, and once on the About page as a single line under the credit. There is no licence
section and no explanation of what the licence permits. The wording lives in `assets/app.js`
as `foot.lic` and `about.lic`; the Latin licence names are wrapped in `<bdi dir="ltr">` in the
Arabic string so they keep their order inside right-to-left text.

## Fill the release facts before publishing

`assets/data.js` is the only place a release is described. The page reads it at load,
so nothing is typed into the HTML:

```js
version: "0.1.0",
commit: "cb90411e4510",                    // the hash `ara version` prints in brackets
versionLine: "ara 0.1.0 (cb90411e4510)",   // verbatim output of `ara version`
releaseBase: "",                           // set together with published: true
contactLocal: "…", contactDomain: "…",     // joined in the browser into the address
assets: {
  linux:   { name: "ara-linux-x86_64",       proven: true  },
  windows: { name: "ara-windows-x86_64.exe", proven: false }
}
```

There is no `bytes` or `sha256` field and none should be added until the number has been
computed from the exact file that is published. A hash on a public page that was never
computed from a real artefact is worse than no hash: someone will check it.

The contact address is stored as two parts and joined in the browser, so the finished
address is not a single string in the served HTML. The footer shows the whole address and
opens a mail draft. `published` gates the download links.

There is no Source item in the footer. The repository is not readable without signing in,
so a link to it would 404 for every visitor, and plain text where a link belongs looks
broken. When the repository is public, add the item back to the footer with the real URL.

A value left empty is rendered honestly rather than invented: with `releaseBase` empty
there is no download button at all. Each
download card carries a line saying the first release is coming and that the file and its
checksum go there when it is out, and the Try section says the same above its steps. A
disabled button would still be a button that does nothing.

The download buttons stay disabled until `published` is `true`, whatever `releaseBase`
holds, so a half-filled file cannot put a live button next to a missing file. Set
`releaseBase` to the folder that holds the two files (`.../releases/download/v0.1.0`);
the trailing slash is added for you either way, and the link is `releaseBase + name`.

No version number is typed anywhere else. Text that names the version holds the token
`{ver}`, replaced at load with `version` from this file, so a release changes the numbers
on the page with this one edit. The build identity shown on the page is the
string `ara version` prints, nothing more; do not add a binary hash or a build claim the
program cannot back up.

`proven: false` on the Windows asset is what drives the "cross-compiled, not yet run on
Windows" warning. Do not flip it without a real run on Windows.

## Screenshots

`assets/shots/` holds four real captures, 900px for the page and `@2x` for the lightbox.
`index.html` has no Screens section right now, and no nav item for one: the two figures
that were there showed a UI build that has since been replaced, so they came out rather
than go public. The files are kept for the re-shoot. Restoring the section means putting
back the `<section id="shots">` block, the nav item on both pages, and the four `shots.*`
strings, which are still in `assets/app.js`.

There are no placeholder figures anywhere, and none should be added: a figure that is not
a real capture does not belong on the page.

To swap a capture, keep the file name and replace both sizes; `width`/`height` on the
`<img>` must match the new file's real pixels.

## Publish on GitHub Pages

1. Push this folder to the repository (or to a `docs/` folder of it).
2. Repository → Settings → Pages → Source: "Deploy from a branch",
   branch `main`, folder `/ (root)` (or `/docs` if that is where it lives).
3. The site appears at `https://<org>.github.io/<repo>/`. With the folder as the
   repository root of a `<org>.github.io` repository, it appears at
   `https://<org>.github.io/`.

Nothing else is needed: `.nojekyll` keeps GitHub from running Jekyll, and every path
in the page is relative, so it works at any base path.

## Pointing a domain at it

`CNAME.sample` holds a single placeholder line. To use a domain:

1. Add a file named exactly `CNAME` at the site root containing only the domain, with no
   `https://` and no trailing slash — e.g. `ara.tools` or `www.ara.tools`.
2. At the DNS provider, point the domain at GitHub Pages: for an apex domain
   (`ara.tools`) four `A` records to `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`, and optionally four `AAAA` records to
   `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`,
   `2606:50c0:8003::153`; for `www` a `CNAME` record to `<org>.github.io`.
3. In Settings → Pages, confirm the custom domain and tick "Enforce HTTPS". GitHub
   issues the certificate once DNS resolves, which can take from minutes to a day.

The `.io` domain itself has to be registered and its DNS edited by the owner; nothing in
this folder can do that part.

## Checks that were run

- Page height and layout at 390px and 1440px, in both languages, light and dark.
- Arabic is `dir="rtl"`; every command, path and hash is isolated left-to-right inside it.
- Keyboard: the language buttons, theme button, copy buttons, screenshot buttons and the
  lightbox close button are all reachable by Tab; Escape closes the lightbox.
- No request leaves the page: no fonts, no scripts, no images from another origin.
- Release swap simulated in a copy of the site: with `published: true` and a `releaseBase`
  written without a trailing slash, the buttons resolve to `.../v0.1.0/ara-linux-x86_64`
  and `.../ara-windows-x86_64.exe`; with `releaseBase` set and `published: false` they stay
  disabled. The version on the page follows `version` in `data.js` in both languages.
