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

## The script is not a convenience

`scripts/build-release.sh` is the only thing that knows what a release build
needs: the release key, the path remapping, and the key-shape scan on the file
it just built. Building around it - running `cargo build --release` by hand with
the flags you remember - produces an artefact that looks like a release and is
not one. On the 0.4.3 cut that is exactly what happened: the two desktop
artefacts were built by hand with `ARA_GIT_COMMIT` and `ARA_GIT_CLEAN` set and
`ARA_RELEASE_PUBKEY` forgotten, so both shipped unable to verify an update, and
the page and manifest were published around them before anything noticed.

If the script needs something it does not take, change the script in the same
commit. Do not set the flags by hand, even when you know them: knowing them is
how the key goes missing.

The check is one command on the artefact itself, and it belongs in the report
before the release goes out:

    ara update --check

A build with no key answers "no key in this build, nothing was checked" and
refuses every download. That sentence, from the fetched artefact and not from
the build log, is the proof the key is in it.

The APKs are the exception, and it is worth knowing why rather than rediscovering
it: the key lives in `src/update.rs` behind `env!("ARA_RELEASE_PUBKEY")`, and
nothing reachable from the JNI entry points calls that module, so the linker
drops it whole. Both APKs built with the key and without it are byte-identical.
The phone is not offered in-app update checking at all; its updates arrive as a
new APK signed with the Android certificate, and that signature is what protects
them. Do not describe the phone as verifying signed releases.

## An APK is a container, and the core inside it says what it is

An APK's name, its version string and the message it arrived in are all claims.
The compiled core is the build:

    unzip -p <apk> lib/arm64-v8a/libara_core.so | sha256sum

Compare that hash across the builds you are shipping - the compat build and the
full build must carry the same core - and check the commit string inside it.
On 0.4.3 this caught a compat APK that was the previous release's file sent
with the new release's hash written beside it.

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
4. Sign the manifest with the release key, and verify the served bytes - fetch
   each file back from its URL and hash what came back, not what is on disk.
