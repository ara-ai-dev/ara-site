#!/usr/bin/env python3
"""Publish the staged add-on entries in one command.

Each file in addons/staged/ is a full catalogue entry whose package is already
built and committed at addons/dl/<id>-<version>.tar.gz. This script copies the
entry into index.json, points its artifacts at that file (sha256 and size taken
from the bytes on disk), rewrites the index, signs it, and optionally commits
and pushes.

The signature is not optional: Ara has the catalogue's public key compiled in
and shows nothing at all for an index it cannot verify.

    ARA_ADDONS_SEED=<32-byte Ed25519 seed, base64> \\
      ./scripts/publish-addons.py            # write and sign
      ./scripts/publish-addons.py --push     # ... and commit + push

Nothing is deleted: a published artefact stays reachable after the index moves
past it, because a recorded hash is a promise that the bytes are still there.
"""
import argparse
import base64
import hashlib
import json
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ADDONS = os.path.join(ROOT, "addons")
STAGED = os.path.join(ADDONS, "staged")
INDEX = os.path.join(ADDONS, "index.json")
BASE_URL = "https://ara-ai-dev.github.io/ara-site/addons/dl"


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def sign(index_path):
    key = os.environ.get("ARA_ADDONS_KEY")
    seed = os.environ.get("ARA_ADDONS_SEED")
    keyform = []
    if not key and seed:
        raw = base64.b64decode(seed.strip())
        if len(raw) != 32:
            raise SystemExit("ARA_ADDONS_SEED is not a 32-byte Ed25519 seed")
        der = bytes.fromhex("302e020100300506032b657004220420") + raw
        tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".der")
        tmp.write(der)
        tmp.close()
        key, keyform = tmp.name, ["-keyform", "DER"]
    if not key:
        raise SystemExit("no ARA_ADDONS_KEY or ARA_ADDONS_SEED: the index would be unsigned, "
                         "and Ara refuses an unsigned index")
    sig = tempfile.NamedTemporaryFile(delete=False).name
    subprocess.run(["openssl", "pkeyutl", "-sign", "-rawin", *keyform,
                    "-inkey", os.path.expanduser(key), "-in", index_path, "-out", sig], check=True)
    blob = open(sig, "rb").read()
    os.unlink(sig)
    if len(blob) != 64:
        raise SystemExit("the signature is %d bytes, not 64: that key is not Ed25519" % len(blob))
    with open(index_path + ".sig", "w") as f:
        f.write(blob.hex() + "\n")
    print("signed: index.json.sig")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--push", action="store_true", help="commit and push after signing")
    args = ap.parse_args()

    index = json.load(open(INDEX, encoding="utf-8"))
    live = {a["id"]: a for a in index["addons"]}
    changed = []
    for name in sorted(os.listdir(STAGED)):
        if not name.endswith(".json"):
            continue
        entry = json.load(open(os.path.join(STAGED, name), encoding="utf-8"))
        addon_id = entry["id"]
        if addon_id not in live:
            raise SystemExit("%s is not in the catalogue; this script moves entries, it does not add them"
                             % addon_id)
        package = os.path.join(ADDONS, "dl", "%s-%s.tar.gz" % (addon_id, entry["version"]))
        if not os.path.isfile(package):
            raise SystemExit("no package for %s %s at %s" % (addon_id, entry["version"], package))
        digest, size = sha256(package), os.path.getsize(package)
        platforms = [(a["os"], a["arch"]) for a in live[addon_id]["artifacts"]]
        entry["artifacts"] = [
            {"os": o, "arch": a, "url": "%s/%s" % (BASE_URL, os.path.basename(package)),
             "sha256": digest, "size": size}
            for o, a in platforms
        ]
        old = live[addon_id]["version"]
        index["addons"] = [entry if a["id"] == addon_id else a for a in index["addons"]]
        changed.append((addon_id, old, entry["version"], digest, size))

    if not changed:
        print("nothing staged")
        return 0

    index["updated"] = subprocess.run(["date", "-u", "+%Y-%m-%dT%H:%M:%SZ"],
                                      capture_output=True, text=True).stdout.strip()
    blob = json.dumps(index, indent=2, ensure_ascii=False).encode("utf-8") + b"\n"
    with open(INDEX, "wb") as f:
        f.write(blob)
    sign(INDEX)

    for addon_id, old, new, digest, size in changed:
        print("%-12s %s -> %-8s %7d  %s" % (addon_id, old, new, size, digest))

    if args.push:
        subprocess.run(["git", "-C", ROOT, "add", "addons"], check=True)
        subprocess.run(["git", "-C", ROOT, "commit", "-q", "-m",
                        "addons: publish %s" % ", ".join("%s %s" % (c[0], c[2]) for c in changed)],
                       check=True)
        subprocess.run(["git", "-C", ROOT, "push", "origin", "HEAD:main"], check=True)
        print("pushed")
    else:
        print("written and signed; not committed (pass --push)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
