# ara-site

The Ara product site: two static pages in six languages, no server-side build, no
analytics, no third-party requests. Open `index.html` and it works.

## Files

    index.html          the main page
    limits.html         limits, data, files, first run, credit
    assets/styles.css   all styling, on the app's own tokens
    assets/app.js       language, copy, release facts, motion
    assets/i18n.js      every string on both pages, in six languages
    assets/data.js      release facts: version, files, contact, credit
    assets/icon.svg     favicon and brand mark
    CNAME.sample        copy to CNAME when a custom domain is ready
    .nojekyll           serve the files as they are on GitHub Pages

## Language

English is the source. `assets/i18n.js` holds English, Arabic, Turkish, Chinese
(Simplified), Russian and Spanish. Each language carries its own `name`, its
`dir`, its page title and description, and a `t` table keyed by the same ids.

- Elements use `data-i18n="key"`. Run `node tools/render.mjs` (Node 22) after editing pages or changing `assets/i18n.js`, `assets/seo-i18n.js`, or `assets/data.js`. Before it writes anything it checks that the page and the release on disk agree: the version in `assets/data.js`, in `dl/install.sh`, in `dl/manifest.json` and in the download line of every language in `assets/i18n.js` must be the same, and every artifact named in `data.js` must exist in `dl/` at that size and sha256. A mismatch exits non-zero and nothing is written. It also checks every generated page before it finishes: `div`, `section`, `article` and `figure` must open and close the same number of times, and a mismatch exits non-zero, so a page with an unclosed wrapper never reaches the site. Commit the generated HTML and `sitemap.xml`. Run `node tools/og.mjs` (Chrome required) and commit changed preview images after editing the main headline or lede.
- The choice is remembered in `localStorage` under `ara:lang`.
- `?lang=tr` overrides it for one visit without changing what the reader keeps.
- With nothing stored, the first match in `navigator.languages` wins; anything
  unknown falls back to English.
- `lang` and `dir` are set by the inline script in `<head>`, before the first
  paint, so nobody sees the page flip direction.

Each non-English language has a stable path and keeps its language. The root English pages keep the browser auto-switch behavior for readers. The project `robots.txt` is a reference until a hostname-root file is under project control.

## Motion

All of it is in `assets/app.js` and the bottom of `styles.css`, and all of it
turns off under `prefers-reduced-motion: reduce`, where the demo shows the
finished exchange and nothing else moves.

- Hero entrance: headline, subline, buttons, command, demo, 90ms apart.
- The screenshot frame answers the pointer on a fine-pointer desktop and rides
  the scroll a little slower than the page. Touch devices get no tilt.
- The demo window types a real exchange (question, answer, permission, approval)
  and loops. It is text, not a video, so it stays sharp and costs nothing.
- Cards and footer reveal once as they enter the viewport, never again.
- The primary button («شاهد كيف يعمل») takes the reader to the demo and starts it
  again; it never copies a command that cannot run yet. The copy icons on the
  limits page answer with a tick for a moment.
- One slow drifting glow behind the hero: a transform on a gradient, no canvas.

## The captures

`index.html` shows the app in the window (Home) and the Permissions page, each a
real capture of the running binary.

- English pages: Home and Permissions are 0.5.0, shot from the served tarball of
  that release, `ara ui`, photographed at 1440 and cropped on a row boundary so
  no line is half-visible.
- Arabic pages: the hero is 0.5.1, the current build, showing the chat screen
  opened right to left - which is how the app opens on a device whose language
  is Arabic - at 1440, and the same screen at 390 for phone width. The Arabic
  pack carries no Permissions frame, so the Arabic page borrows the English one
  and says so (shot.none): a capture is never translated by cropping or by
  swapping a label.
- The page offers 0.5.0 because that is the release with artifacts in `dl/`.
  0.5.1 has no published tarball yet, and a download button that 404s is worse
  than a version that is one behind. When the 0.5.1 artifacts land, `data.js`,
  `dl/install.sh`, `dl/manifest.json` and the download line in every language
  move together and `tools/render.mjs` refuses to write until they agree.
- Nothing is redrawn, mocked or cropped into a shape it was not photographed in.

## Release facts

`assets/data.js` is the only place a release touches the page. `published` stays
false and `releaseBase` empty until there is a file to download; the page then
says the first release is coming instead of showing a button that goes nowhere.
`versionLine` is the exact string `ara version` prints, taken from the published
artifact, never from a local build, and stays empty until that artifact exists.

## Publishing

GitHub Pages, branch `main`, folder `/`. Push the files as they are; `.nojekyll`
keeps the paths untouched.

A release is three signed files: `dl/manifest.json` and the two archives, each
with a `.sig` beside it, all made by the release key in the `ara` repository (see
`docs/release-signing.md` there). Two guards cover it:

- `.github/make-manifest.py <version>` writes `dl/manifest.json` and takes
  `key_id` from `ARA_RELEASE_PUBKEY` (64 hex characters) or
  `ARA_RELEASE_PUBKEY_FILE`. Without a key it writes nothing.
- `.github/check-release-signatures.py` verifies the manifest and every archive
the manifest names against that key, and requires `key_id` to be that key's id.
Run it before the commit that publishes; it also runs on every push. It fails
when the key is absent rather than skipping, and the workflow reads the key from
the repository secret `ARA_RELEASE_PUBKEY`.
