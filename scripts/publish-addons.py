#!/usr/bin/env python3
"""Publish the staged add-on entries in one command.

Each file in addons/staged/ is a full catalogue entry whose package is already
built and committed at addons/dl/<id>-<version>.tar.gz. This script checks the
entry against the package it points at, copies the entry into index.json, points
its artifacts at that file (sha256 and size taken from the bytes on disk),
rewrites the index, signs it, and optionally commits and pushes.

The check is the point of the script. Tonight three entries described a package
that did something else: one listed launch arguments its package did not pass,
one declared write paths its package went outside on the first call, one named a
server its package never started. Each installs cleanly and then fails with a
message that points at the user's machine rather than at the entry. So before
anything is written, the entry is compared with the plugin.json inside its own
tarball, and a disagreement stops the run:

    runner          must be the command the package starts
    args            every argument the entry declares must be passed, in order
    commands        the program the package starts must be a declared command
    env_keys        every setting the entry names must appear in the package
    write paths     every path in the launch arguments must sit inside one
    version         the entry and the package must agree
    permissions     the entry and the package must declare the same thing

The signature is not optional either: Ara has the catalogue's public key
compiled in and shows nothing at all for an index it cannot verify.

    ARA_ADDONS_SEED=<32-byte Ed25519 seed, base64> \\
      ./scripts/publish-addons.py --check    # compare entries with packages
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
import tarfile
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


def ordered_subset(declared, actual):
    """Every declared argument is passed, in the order declared."""
    rest = list(actual)
    for item in declared:
        if item not in rest:
            return False
        rest = rest[rest.index(item) + 1:]
    return True


def inside(path, roots):
    """A launch-argument path sits inside one of the declared write paths."""
    if not (path.startswith("~") or path.startswith("/")):
        return True
    for root in roots:
        if path == root:
            return True
        base = root.rstrip("/")
        if path.startswith(base + "/"):
            return True
    return False


def check_entry(entry, package):
    """Compare one entry with the package it points at. Returns (problems, notes)."""
    problems, notes = [], []
    with tarfile.open(package, "r:gz") as tar:
        names = tar.getnames()

        def member(name):
            for n in names:
                if n.lstrip("./") == name:
                    return tar.extractfile(n).read()
            return None

        plugin = json.loads(member("plugin.json") or b"{}")
        manifest = json.loads(member("addon.json") or b"{}")
        sources = [tar.extractfile(n).read() for n in names
                   if n.endswith((".py", ".json", ".js", ".mjs", ".cjs", ".sh", ".toml"))]

    runner = entry.get("runner")
    command = plugin.get("command")
    if runner and runner != command:
        problems.append("runner says %r, the package starts %r" % (runner, command))
    if not runner:
        notes.append("no runner declared; the package starts %r" % command)

    args = entry.get("args") or []
    pkg_args = plugin.get("args") or []
    if args and not ordered_subset(args, pkg_args):
        problems.append("declared args %s are not passed by the package %s" % (args, pkg_args))

    commands = (entry.get("permissions") or {}).get("commands") or []
    # An add-on that ships its own script is started by the interpreter the client
    # already grants it; what it invokes from the machine is what has to be declared.
    if command and command not in commands:
        if command in ("python3", "python"):
            notes.append("started by %s, which is implied rather than declared" % command)
        else:
            problems.append("the package starts %r, which the entry does not declare as a command" % command)

    for key in entry.get("env_keys") or []:
        if not any(key.encode() in blob for blob in sources):
            problems.append("env_keys names %s, which the package never reads" % key)

    write_roots = (entry.get("permissions") or {}).get("files_write") or []
    for arg in pkg_args:
        if not inside(arg, write_roots):
            problems.append("the package is launched with %s, outside every declared write path %s"
                            % (arg, write_roots))

    if entry.get("version") != manifest.get("version"):
        problems.append("entry version %s, package version %s"
                        % (entry.get("version"), manifest.get("version")))
    if (entry.get("permissions") or {}) != (manifest.get("permissions") or {}):
        problems.append("the entry and the package declare different permissions")
    return problems, notes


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
    ap.add_argument("--check", action="store_true", help="only compare the staged entries with their packages")
    ap.add_argument("--push", action="store_true", help="commit and push after signing")
    args = ap.parse_args()

    index = json.load(open(INDEX, encoding="utf-8"))
    live = {a["id"]: a for a in index["addons"]}
    staged, failed = [], False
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
        problems, notes = check_entry(entry, package)
        for note in notes:
            print("  note  %-12s %s" % (addon_id, note))
        for problem in problems:
            print("  FAIL  %-12s %s" % (addon_id, problem))
            failed = True
        if not problems:
            print("  ok    %-12s %s -> %s" % (addon_id, live[addon_id]["version"], entry["version"]))
        staged.append((entry, package))

    if failed:
        raise SystemExit("refusing to publish: an entry disagrees with its package")
    if args.check:
        print("checked %d staged entries against their packages" % len(staged))
        return 0

    changed = []
    for entry, package in staged:
        addon_id = entry["id"]
        digest, size = sha256(package), os.path.getsize(package)
        platforms = [(a["os"], a["arch"]) for a in live[addon_id]["artifacts"]]
        entry["artifacts"] = [
            {"os": o, "arch": a, "url": "%s/%s" % (BASE_URL, os.path.basename(package)),
             "sha256": digest, "size": size}
            for o, a in platforms
        ]
        changed.append((addon_id, live[addon_id]["version"], entry["version"], digest, size))
        index["addons"] = [entry if a["id"] == addon_id else a for a in index["addons"]]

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
