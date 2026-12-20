# Cutting a release

The steps that are not obvious, written down because they cost a release pass
each time they are rediscovered.

## The build takes longer than one command window

A release build links the whole binary as one fat-LTO codegen unit, and that
link takes about two and a half minutes on the machine that cuts releases. A
command that is killed at two minutes never reaches the end of it, and every
attempt restarts the link from the beginning: four killed attempts look exactly
like a build that hangs, and none of them produces an artefact.

Start it detached and poll for the file instead:

    setsid nohup env ARA_SKIP_CHECK=1 ARA_RELEASE_PUBKEY=<64 hex> \
      scripts/build-release.sh > /tmp/build.log 2>&1 < /dev/null &
    # then poll: ls -l target/release/ara

The Windows cross-build has the same shape, and it needs the llvm-mingw `bin`
directory on PATH (that is where `x86_64-w64-mingw32-gcc` and `llvm-windres`
live) plus `RUSTFLAGS="-L <mingw64>/x86_64-w64-mingw32/<version>"`. Without the
PATH the link fails; without the RUSTFLAGS it fails differently.

## A build with no git history still says which source it is

A build from a source archive has no `.git`, so the commit would bake in as
`unknown` and the binary would report a version with no hash. `ARA_GIT_COMMIT`
(40 hex characters) is the commit; `ARA_GIT_CLEAN=1` states the tree was clean.
A build that cannot check does not claim clean.

## The scan runs on the artefact, per artefact

`scripts/build-release.sh` scans what it just built for key-shaped strings, and
every path in `ARA_SCAN_ARTEFACTS` with it - the tarball, the zip, the APKs:

    ARA_SCAN_ARTEFACTS="/tmp/ara-vX-linux.tar.gz /tmp/ara-vX.apk" \
      scripts/build-release.sh

A hit fails the build. The line `check.sh` prints about the artefact on disk is
a warning only: during a release it describes the previous release.

## Then, in order

1. Run the suite on the exact commit, every test binary on its own.
2. Build each artefact from that commit, and run each one's `version` to confirm
   it prints the version and the commit you cut from.
3. `tools/render.mjs` in the site repository refuses to publish when the page
   and the files disagree; run it before pushing.
4. Run `ara addons list` on the built binary against the live catalogue. This
   is the only command that proves the client and the catalogue agree, and it is
   not optional: 0.4.3 shipped with a field named `requires` that the catalogue
   already used for the runtime dependency list, and every entry failed to
   parse, so an install had no add-ons at all. 0.4.2 read the same catalogue
   without complaint, which is what made it a regression rather than a change.
   A field added to a format someone else writes is checked against what that
   format already contains, not against what we meant it to contain.
5. Sign and verify every published file, one line per file. "The manifest" is
   not a line: a release whose archives carry no `.sig` is refused by every
   installed copy's updater, which verifies an archive's own signature before it
   unpacks it, and the manifest signing alone hides that completely. Tick each
   line only when the file is published and its signature verifies against the
   release public key:

   - [ ] `dl/manifest.json` - published, and its `key_id` is the release key id
   - [ ] `dl/manifest.json.sig` - published, verifies against the public key
   - [ ] `dl/ara-vX.Y.Z-linux-x86_64.tar.gz` - published, hash matches the manifest
   - [ ] `dl/ara-vX.Y.Z-linux-x86_64.tar.gz.sig` - published, verifies
   - [ ] `dl/ara-vX.Y.Z-windows-x86_64.zip` - published, hash matches the manifest
   - [ ] `dl/ara-vX.Y.Z-windows-x86_64.zip.sig` - published, verifies
   - [ ] every other artefact of this release (an APK, a second platform), with
         its own `.sig`, on its own line
   - [ ] fetched each file back from its URL and hashed what came back, not what
         is on disk
   - [ ] the last line, which cannot be ticked without the ones above:
         `ARA_RELEASE_PUBKEY=<64 hex> python3 .github/check-release-signatures.py`
         passes, naming the manifest and every archive the manifest lists

   Then prove the release the way a person meets it: install the previous
   version's artefact, run its own `ara update` against the live site, and watch
   it move to the new version with the signature verified. The guard proves the
   files agree; only an update from an older version proves the update path.
6. Move the version in the strings, not only in the markup: `assets/data.js`,
   the `dl.winsteps` list, the `dl.smartscreen` sentence and the install
   script's name all carry the file names of the release they were written for.
   The SmartScreen sentence names `ara-vX.Y.Z-windows-x86_64.zip` in its
   Get-FileHash command, so a cut that forgets it leaves a page telling a
   Windows user to check a file that is no longer the one offered. `tools/render.mjs`
   in step 3 catches the page and the files disagreeing; it cannot catch a
   string that still says the old version in a command someone will paste.
