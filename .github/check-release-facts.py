#!/usr/bin/env python3
"""The page's numbers and the file it hands out have to agree.

Run on every push. It reads assets/data.js, the single source the page builds
every link and checksum from, and checks it against what is actually in dl/.

This exists because of a real regression: a push replaced data.js with an older
copy and took dl/ out of the tree, so the live page advertised 0.1.0 and handed
out 0.1.0 while the release it was supposed to serve was gone. Nothing failed.
"""
import hashlib
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
data = (root / "assets/data.js").read_text(encoding="utf-8")
i18n = (root / "assets/i18n.js").read_text(encoding="utf-8")

problems = []


def one(pattern, what):
    m = re.search(pattern, data)
    if not m:
        problems.append(f"data.js: no {what} found")
        return ""
    return m.group(1)


version = one(r'version:\s*"([^"]+)"', "version")
name = one(r'name:\s*"(ara-v[^"]+)"', "linux asset name")
size = one(r'size:\s*(\d+)', "linux asset size")
sha = one(r'sha256:\s*"([0-9a-f]{64})"', "linux asset sha256")
version_line = one(r'versionLine:\s*"([^"]*)"', "versionLine")

if version and version_line and f"ara {version} (" not in version_line:
    problems.append(f"versionLine {version_line!r} does not name version {version}")

# The download file named in data.js has to be in the tree, at the size and hash
# the page prints.
if name:
    f = root / "dl" / name
    if not f.exists():
        problems.append(f"dl/{name} is missing (data.js tells visitors to download it)")
    else:
        blob = f.read_bytes()
        if size and str(len(blob)) != size:
            problems.append(f"dl/{name} is {len(blob)} bytes, data.js says {size}")
        digest = hashlib.sha256(blob).hexdigest()
        if sha and digest != sha:
            problems.append(f"dl/{name} sha256 is {digest}, data.js says {sha}")
        sums = root / "dl" / (name + ".sha256")
        if not sums.exists():
            problems.append(f"dl/{name}.sha256 is missing")
        else:
            text = sums.read_text(encoding="utf-8").strip()
            if sha and sha not in text:
                problems.append(f"dl/{name}.sha256 does not carry {sha}")
            if name not in text:
                problems.append(f"dl/{name}.sha256 does not name {name}")

# No other version may survive anywhere the page reads from: a stale string in
# one of the six languages is as wrong as a stale file.
if version:
    other = {v for v in re.findall(r"\bv(\d+\.\d+\.\d+)\b", i18n) if v != version}
    if other:
        problems.append(f"i18n.js still names {sorted(other)} while data.js says {version}")
    if i18n.count("v" + version) < 6:
        problems.append(f"i18n.js names v{version} fewer than six times (one per language)")
    # The page keeps exactly one previous release as the way back, so the
    # previous version's file names are allowed and every other one is stale.
    prev_version = one(r'previous:\s*\{\s*version:\s*"([^"]+)"', "previous version")
    allowed = {version, prev_version} - {""}
    stale = {n for n in re.findall(r"ara-v(\d+\.\d+\.\d+)-", data) if n not in allowed}
    if stale:
        problems.append(f"data.js still names a file for {sorted(stale)}")
    if prev_version and prev_version == version:
        problems.append(f"data.js offers {version} as its own previous release")

# The way back has to be real: the previous release's files must be in dl/ at
# the size and hash the page prints, or the line offers a download that is not
# there.
if prev_version:
    section = data[data.index("previous:"):]
    # These names are not the outer ones on purpose. Reusing `name`, `size` and
    # `sha` here rebound them, and the "ok:" line at the bottom then named the
    # last previous asset instead of the current one: a passing check that read
    # like it had checked the wrong file.
    for pname, psize, psha in re.findall(
        r'name:\s*"(ara-v[^"]+)",\s*size:\s*(\d+),\s*sha256:\s*"([0-9a-f]{64})"', section
    ):
        if not pname.startswith("ara-v" + prev_version + "-"):
            problems.append(f"previous release names {pname}, which is not v{prev_version}")
        f = root / "dl" / pname
        if not f.exists():
            problems.append(f"dl/{pname} is missing (the page offers it as the way back)")
            continue
        blob = f.read_bytes()
        if str(len(blob)) != psize:
            problems.append(f"dl/{pname} is {len(blob)} bytes, data.js says {psize}")
        digest = hashlib.sha256(blob).hexdigest()
        if digest != psha:
            problems.append(f"dl/{pname} sha256 is {digest}, data.js says {psha}")
        sums = root / "dl" / (pname + ".sha256")
        if not sums.exists():
            problems.append(f"dl/{pname}.sha256 is missing")
        elif psha not in sums.read_text(encoding="utf-8"):
            problems.append(f"dl/{pname}.sha256 does not carry {psha}")

# Six languages, or the line is missing on one of the pages.
if prev_version and i18n.count('"dl.previous"') < 6:
    problems.append('i18n.js has "dl.previous" fewer than six times (one per language)')

# The installer sits beside the tarball and carries a version of its own. Left
# behind by a release, it installs the old build while every other check here
# stays green, which is the quietest way this page can lie.
if version:
    installer = root / "dl" / "install.sh"
    if not installer.exists():
        problems.append("dl/install.sh is missing (the installer the page's one-liner runs)")
    else:
        m = re.search(r'^VERSION="([^"]+)"', installer.read_text(encoding="utf-8"), re.M)
        if not m:
            problems.append("dl/install.sh has no VERSION= line, so it cannot be checked")
        elif m.group(1) != version:
            problems.append(f"dl/install.sh installs {m.group(1)} while data.js says {version}")

if problems:
    print("release facts do not agree:\n")
    for p in problems:
        print("  -", p)
    sys.exit(1)

print(f"ok: {name}, {size} bytes, sha256 {sha[:12]}…, version {version} in all six languages and in install.sh")
