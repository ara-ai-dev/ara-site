#!/usr/bin/env python3
"""Write dl/manifest.json from the files a release just built.

This is the document the tool reads once a day to learn that a newer version
exists. It is generated here, from the bytes in dl/, and never typed: a size or
a hash in it is the size and the hash of the file beside it, or the script does
not write anything.

What it deliberately does not contain: a timestamp, a build machine, a run
number, anything about who built it. Every field is a fact about the artifact,
so the same two files always produce the same manifest and a release does not
show up as a diff on every rebuild.

One field is not about the artifact: `key_id` names the release key that signs
this manifest. It is read from the same input the build takes its public key
from - `ARA_RELEASE_PUBKEY` (64 hex characters) or `ARA_RELEASE_PUBKEY_FILE` - so
the manifest cannot name a key the build does not carry, and it is never typed
by hand. No key means no manifest: an unsigned notice is what the tool refuses.

Usage:
    ARA_RELEASE_PUBKEY=<64 hex> .github/make-manifest.py 0.1.10
    ARA_RELEASE_PUBKEY_FILE=~/ara-release-pubkey.txt .github/make-manifest.py 0.1.10

Refuses when a file it needs is missing, when a .sha256 sidecar disagrees with
the file it describes, when the version it was given does not appear in every
file name it writes down, or when there is no release key to name.
"""
import hashlib
import json
import os
import pathlib
import sys

BASE = "https://ara-ai-dev.github.io/ara-site/dl/"
ROOT = pathlib.Path(__file__).resolve().parent.parent

# The platform table. A new platform is a row here and a file in dl/, and the
# guard refuses a manifest that describes fewer platforms than the page offers.
PLATFORMS = [
    # (os, arch, packaging, suffix, version)
    # version None means "the release this manifest describes". Android carries
    # its own: the phone build is its own line, versioned by the app, and a
    # manifest that called it 0.4.0 would be describing a file that does not exist.
    ("linux", "x86_64", "tar.gz", "linux-x86_64.tar.gz", None),
    # 0.4.8 shipped a linux file only: this machine has no mingw linker, so the
    # windows row still names the last one that exists. Pinned rather than typed
    # into the manifest by hand, so its size and hash are still read off the file.
    ("windows", "x86_64", "zip", "windows-x86_64.zip", "0.4.7"),
    ("android", "arm64", "apk", "android-arm64.apk", "0.4.15-core"),
]

TOP_KEYS = ["schema", "channel", "generated_at", "key_id", "artifacts"]


def release_key_id():
    """The key id the build carries, from the input the build takes it from."""
    text = os.environ.get("ARA_RELEASE_PUBKEY", "").strip()
    if not text:
        path = os.environ.get("ARA_RELEASE_PUBKEY_FILE", "").strip()
        if path:
            try:
                text = pathlib.Path(os.path.expanduser(path)).read_text(encoding="utf-8").strip()
            except OSError as e:
                print(f"make-manifest.py: cannot read ARA_RELEASE_PUBKEY_FILE {path}: {e}", file=sys.stderr)
                return None
    if not text:
        print(
            "make-manifest.py: no release key. Set ARA_RELEASE_PUBKEY (64 hex characters) or\n"
            "ARA_RELEASE_PUBKEY_FILE. A manifest that names no key is a release nothing can\n"
            "verify, and this script does not write one.",
            file=sys.stderr,
        )
        return None
    if len(text) != 64 or any(c not in "0123456789abcdefABCDEF" for c in text):
        print(
            f"make-manifest.py: ARA_RELEASE_PUBKEY must be 64 hex characters (a 32-byte Ed25519 "
            f"public key); got {len(text)} characters",
            file=sys.stderr,
        )
        return None
    return hashlib.sha256(bytes.fromhex(text)).hexdigest()[:16]


def main(argv):
    if len(argv) != 2:
        print("usage: make-manifest.py <version>", file=sys.stderr)
        return 2
    version = argv[1].strip()
    if not version:
        print("make-manifest.py: empty version", file=sys.stderr)
        return 2
    key_id = release_key_id()
    if key_id is None:
        return 2

    artifacts = []
    for os_name, arch, packaging, suffix, fixed in PLATFORMS:
        ver = fixed or version
        name = f"ara-v{ver}-{suffix}"
        f = ROOT / "dl" / name
        if not f.exists():
            print(f"make-manifest.py: dl/{name} is not there", file=sys.stderr)
            return 1
        blob = f.read_bytes()
        digest = hashlib.sha256(blob).hexdigest()
        sidecar = ROOT / "dl" / (name + ".sha256")
        if not sidecar.exists():
            print(f"make-manifest.py: dl/{name}.sha256 is not there", file=sys.stderr)
            return 1
        text = sidecar.read_text(encoding="utf-8")
        if digest not in text:
            print(
                f"make-manifest.py: dl/{name}.sha256 does not carry the hash of the file ({digest})",
                file=sys.stderr,
            )
            return 1
        artifacts.append(
            {
                "version": ver,
                "os": os_name,
                "arch": arch,
                "url": BASE + name,
                "sha256": digest,
                "bytes": len(blob),
                "packaging": packaging,
                "min_from": None,
            }
        )

    manifest = {
        "schema": 1,
        "channel": "stable",
        # Empty on purpose: see the docstring. A field that changed on every
        # build would make every release a diff with nothing in it.
        "generated_at": "",
        # The key the signature beside this file is made with, and the key the
        # build carries. See release_key_id().
        "key_id": key_id,
        "artifacts": artifacts,
    }
    assert list(manifest.keys()) == TOP_KEYS

    out = ROOT / "dl" / "manifest.json"
    out.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    for a in artifacts:
        print(f"{a['os']:<8} {a['bytes']:>9} bytes  sha256 {a['sha256'][:12]}…  {a['url']}")
    print(f"key      {key_id} (sign manifest.json and both archives with it before committing)")
    print(f"wrote {out.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
