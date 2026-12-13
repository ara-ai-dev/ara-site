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

Usage:
    .github/make-manifest.py 0.1.10

Refuses when a file it needs is missing, when a .sha256 sidecar disagrees with
the file it describes, or when the version it was given does not appear in every
file name it writes down.
"""
import hashlib
import json
import pathlib
import sys

BASE = "https://ara-ai-dev.github.io/ara-site/dl/"
ROOT = pathlib.Path(__file__).resolve().parent.parent

# The platform table. A new platform is a row here and a file in dl/, and the
# guard refuses a manifest that describes fewer platforms than the page offers.
PLATFORMS = [
    # (os, arch, packaging, suffix)
    ("linux", "x86_64", "tar.gz", "linux-x86_64.tar.gz"),
    ("windows", "x86_64", "zip", "windows-x86_64.zip"),
]

TOP_KEYS = ["schema", "channel", "generated_at", "key_id", "artifacts"]


def main(argv):
    if len(argv) != 2:
        print("usage: make-manifest.py <version>", file=sys.stderr)
        return 2
    version = argv[1].strip()
    if not version:
        print("make-manifest.py: empty version", file=sys.stderr)
        return 2

    artifacts = []
    for os_name, arch, packaging, suffix in PLATFORMS:
        name = f"ara-v{version}-{suffix}"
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
                "version": version,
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
        # Empty until a release key is compiled into the tool. The tool reads a
        # manifest with no key as an unverified notice, which is what it is.
        "key_id": "",
        "artifacts": artifacts,
    }
    assert list(manifest.keys()) == TOP_KEYS

    out = ROOT / "dl" / "manifest.json"
    out.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    for a in artifacts:
        print(f"{a['os']:<8} {a['bytes']:>9} bytes  sha256 {a['sha256'][:12]}…  {a['url']}")
    print(f"wrote {out.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
