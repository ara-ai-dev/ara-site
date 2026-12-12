# Ara — product site

A static site for Ara, ready for GitHub Pages. No build step, no framework, no CDN,
no web fonts, no tracking. What is in this folder is what a visitor downloads.

```
ara-site/
├── index.html          the main page: short, one screen and a bit on a phone
├── limits.html         limits, where the data goes, the files, first run, credit
├── assets/
│   ├── styles.css      light and dark from the system, mobile first
│   ├── data.js         release facts: version, identity, asset names, release base, contact
│   ├── app.js          language, release facts, copy buttons
│   ├── icon.svg        favicon
│   └── shots/          real captures, kept for the screenshot slot (not used yet)
├── CNAME.sample        copy to CNAME when a domain is ready (see below)
└── .nojekyll           serve the files as they are, no Jekyll processing
```

## Language

The page language is chosen from the browser: an Arabic browser language gets Arabic,
anything else gets English. The toggle in the header overrides it and the choice is kept in
`localStorage` under `ara:lang`, so it survives a reload. `?lang=ar` or `?lang=en` forces one
for a single load.

A small inline script in `<head>` sets `lang` and `dir` before the first paint, so nobody sees
the page flip direction. The text itself is applied by `assets/app.js`, which loads at the end
of the body without `defer`, so it runs before the first paint too. Arabic is in the markup as
the no-script fallback and both languages are applied from the `AR` and `EN` tables in
`app.js`, key for key, so a missing translation shows as a missing key rather than as the
wrong language.

`document.title`, the meta description and the `og:` preview tags follow the active language.

## The main page

`index.html` is deliberately short and should stay that way: brand and version badge, one
section link, language toggle, hero (headline, one sentence, one button, the command in a
copyable box, and directly under the box one line saying the first release is not out yet
with a link to the limits page), three cards of one line each, and the footer (licence,
contact, copyright).

The button copies the command in the box below it. There is no second control in the box.

Nothing else goes on this page. New detail belongs on `limits.html`.

## The limits page

`limits.html` carries every honesty statement the product makes: the six-line Limits list,
the data-flow section with the local mode and the cloud card, the file cards with their real
commands, what happens on a first run, and the credit line. It is linked from the one line on
the main page, from the header and from the footer.

Do not soften a line of the Limits list, and keep the cloud card's "Not in this build" tag
until the shipped client can actually do it.

## Release facts

`assets/data.js` is the only place a release is described. The page reads it at load, so
nothing is typed into the HTML:

```js
version: "0.1.0",                          // the software version, as Cargo.toml says
commit: "",                                // the hash `ara version` prints in brackets
versionLine: "",                           // verbatim output of `ara version`
releaseBase: "",                           // set together with published: true
```

`commit` and `versionLine` are empty on purpose and stay empty until a release build exists.
The commit is baked in at build time by `build.rs`, so a local build and the CI artifact print
different strings; the only honest source for this field is the artifact the release job
produced. While it is empty the page hides the build identity line and its note rather than
printing a placeholder.

There is no `bytes` or `sha256` field and none should be added until the number has been
computed from the exact file that is published. A hash on a public page that was never
computed from a real artefact is worse than no hash: someone will check it.

A value left empty is rendered honestly rather than invented: with `releaseBase` empty there
is no download control at all, not even a hidden one. The card carries an empty
`<span data-asset-slot>` and the script puts a button in it only when `published` is true and
a file name and base exist, so the served page never contains the word Download next to a line
saying the file is coming. The card says the first release is coming and that the file and its
checksum go there when it is out.

`proven: false` on the Windows asset drives the warning on the Windows card. The card and the
Limits list both say Ara has not been run on Windows yet. That is about the app, not about CI:
a CI job that compiles and unit-tests on windows-latest does not make it false. Do not flip it
without a real run on Windows.

The Linux card and the Limits list describe a build, not a release: what ran here was compiled
from this source on this machine, and the published file will be built from the same source.

## Contact

The address is stored as two parts in `data.js` and joined in the browser, and the same
address is also in the `href` of the contact link in the markup, so it is a one-tap `mailto:`
with no script running.

## Screenshot slot

There is no screenshot on the main page yet, and none should be added until there is a real
capture of the running app. When one arrives, it goes full width under the hero as an `<img>`
with real `width`/`height`, and the same file becomes the `og:image` (absolute URL, 1200x630
crop or larger). Nothing else changes.

There are no placeholder figures anywhere: a figure that is not a real capture does not belong
on the page.

## Publish on GitHub Pages

The site is live at `https://ara-ai-dev.github.io/ara-site/` from `main` at the repository
root. `.nojekyll` keeps GitHub from running Jekyll, and every path is relative, so it works at
any base path. `rel="canonical"` and `og:url` on both pages point at that address; update them
if a custom domain replaces it.

## Pointing a domain at it

`CNAME.sample` holds a single placeholder line. To use a domain:

1. Add a file named exactly `CNAME` at the site root containing only the domain, with no
   `https://` and no trailing slash — e.g. `ara.tools` or `www.ara.tools`.
2. At the DNS provider, point the domain at GitHub Pages: for an apex domain (`ara.tools`) four
   `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`,
   and optionally four `AAAA` records to `2600:50c0:8000::153`, `2600:50c0:8001::153`,
   `2600:50c0:8002::153`, `2600:50c0:8003::153`; for `www` a `CNAME` record to `<org>.github.io`.
3. In Settings → Pages, confirm the custom domain and tick "Enforce HTTPS".

## Checks that were run

- Main page height at 390px: 1080px Arabic, 1152px English, about one and a third phone
  screens. No horizontal overflow in either language (`scrollWidth` equals `clientWidth`).
- Language: an English browser with no stored choice gets `lang="en" dir="ltr"` and English
  text; `?lang=ar` gets Arabic; the toggle writes the choice and it survives a reload.
- No request leaves the page: no fonts, no scripts, no images from another origin.
- The command box copies the exact command, and the copy button is the only control in the
  hero.
