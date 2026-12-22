#!/usr/bin/env python3
"""The page's numbers and the file it hands out have to agree.

Run on every push. It reads assets/data.js, the single source the page builds
every link and checksum from, and checks it against what is actually in dl/.

This exists because of a real regression: a push replaced data.js with an older
copy and took dl/ out of the tree, so the live page advertised 0.1.0 and handed
out 0.1.0 while the release it was supposed to serve was gone. Nothing failed.
"""
import hashlib
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
data = (root / "assets/data.js").read_text(encoding="utf-8")
i18n = (root / "assets/i18n.js").read_text(encoding="utf-8")

# The platform blocks, read once: a platform may name its own version, and its
# file name carries that version rather than the page's global one.
assets_block = data[data.index("assets: {"):][len("assets: {"):]
assets_block = assets_block[: assets_block.index("\n  },")]
platform_versions = set()
for _m in re.finditer(r'name:\s*"(ara-v(\d+\.\d+\.\d+)[^"]*)"', assets_block):
    platform_versions.add(_m.group(2))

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
    # The release notes name past versions on purpose; a note is history, not a
    # stale current version. Everything else the page says is scanned.
    scanned = i18n
    for m in re.finditer(r'"(up\.\d+\.(?:t|tag))":\s*"((?:[^"\\]|\\.)*)"', i18n):
        scanned = scanned.replace(m.group(2), "")
    named = {version}
    _prev = re.search(r'previous:\s*\{\s*version:\s*"([^"]+)"', data)
    if _prev:
        named.add(_prev.group(1))
    other = {v for v in re.findall(r"\bv(\d+\.\d+\.\d+)\b", scanned) if v not in named}
    if other:
        problems.append(f"i18n.js still names {sorted(other)} while data.js says {version}")
    # A version with no "v" in front is just as stale and just as visible: the
    # release tag on the Updates card is written that way, and it sat at the
    # previous version through a whole cut because this check only looked for
    # "vX.Y.Z".
    bare = {v for v in re.findall(r"\b(\d+\.\d+\.\d+)\b", scanned) if v not in named}
    if bare:
        problems.append(f"i18n.js names {sorted(bare)} without a v, while data.js says {version}")
    if i18n.count("v" + version) < 6:
        problems.append(f"i18n.js names v{version} fewer than six times (one per language)")
    # The page keeps exactly one previous release as the way back, so the
    # previous version's file names are allowed and every other one is stale.
    prev_version = one(r'previous:\s*\{\s*version:\s*"([^"]+)"', "previous version")
    allowed = ({version, prev_version} | platform_versions) - {""}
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

# The manifest is what the tool reads once a day to learn a newer version
# exists. It has to describe the same bytes the page hands out, or the notice
# tells people about a file that is not there, at a size that is not its own.
manifest_path = root / "dl" / "manifest.json"
manifest = None
if not manifest_path.exists():
    problems.append("dl/manifest.json is missing (the tool reads it to announce a release)")
else:
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        problems.append(f"dl/manifest.json is not JSON: {e}")
    if manifest is not None:
        top = ["schema", "channel", "generated_at", "key_id", "artifacts"]
        if list(manifest.keys()) != top:
            problems.append(f"dl/manifest.json has keys {list(manifest.keys())}, expected {top}")
        if manifest.get("schema") != 1:
            problems.append(f"dl/manifest.json schema is {manifest.get('schema')!r}, expected 1")
        # A timestamp, a build machine or a run id would make every rebuild a
        # diff and would say something about the person who built it. Neither
        # belongs in a document every copy of the tool reads.
        if manifest.get("generated_at") != "":
            problems.append("dl/manifest.json carries a generated_at; it must stay empty")
        if not manifest.get("key_id"):
            problems.append(
                "dl/manifest.json names no key_id, so an installed Ara cannot tell which key signed "
                "it; .github/check-release-signatures.py is what proves the key_id matches the key"
            )
        offered = set()
        plat_version = {}
        for plat, body in re.findall(r"(\w+):\s*\{(.*?)\n    \}", assets_block, re.S):
            m3 = re.search(r'name:\s*"([^"]*)"', body)
            if m3 and m3.group(1):
                offered.add(plat)
                mv = re.search(r'version:\s*"([^"]+)"', body)
                plat_version[plat] = mv.group(1) if mv else version
        seen = set()
        named_versions = {}
        for a in manifest.get("artifacts") or []:
            fields = ["version", "os", "arch", "url", "sha256", "bytes", "packaging", "min_from"]
            if list(a.keys()) != fields:
                problems.append(f"dl/manifest.json artifact has keys {list(a.keys())}, expected {fields}")
                continue
            seen.add(a["os"])
            # The manifest keeps the older artifacts beside the current one, so
            # an install from any of them can learn a newer release exists. What
            # matters is that the version the page offers for a platform is in
            # the manifest, checked once per platform below.
            named_versions.setdefault(a["os"], set()).add(a["version"])
            if not a["url"].startswith("https://ara-ai-dev.github.io/ara-site/dl/"):
                problems.append(f"dl/manifest.json points at {a['url']}, which is not the download host")
            fname = a["url"].rsplit("/", 1)[-1]
            if f"ara-v{a['version']}-{a['os']}-" not in fname:
                problems.append(f"dl/manifest.json names {fname} for {a['os']} at {a['version']}")
            f = root / "dl" / fname
            if not f.exists():
                problems.append(f"dl/manifest.json describes dl/{fname}, which is not in the tree")
                continue
            blob = f.read_bytes()
            if a["bytes"] != len(blob):
                problems.append(f"dl/manifest.json says {fname} is {a['bytes']} bytes, it is {len(blob)}")
            digest = hashlib.sha256(blob).hexdigest()
            if a["sha256"] != digest:
                problems.append(f"dl/manifest.json says {fname} hashes to {a['sha256']}, it hashes to {digest}")
        # Every platform the page offers must be described in the manifest, and
        # the manifest must not describe a platform the page has stopped
        # offering. A fixed list of platforms would do neither: 0.1.21 ships no
        # Windows file, because the machine it was built on has no mingw linker.
        for plat in sorted(offered):
            want = plat_version.get(plat, version)
            if want and want not in named_versions.get(plat, set()):
                problems.append(
                    f"dl/manifest.json has no {plat} artifact at {want}, the version data.js offers"
                )
        for want in sorted(offered):
            if want not in seen:
                problems.append(f"data.js offers a {want} download, dl/manifest.json does not describe it")
        for got in sorted(seen - offered):
            problems.append(f"dl/manifest.json describes a {got} file that data.js does not offer")

if problems:
    print("release facts do not agree:\n")
    for p in problems:
        print("  -", p)
    sys.exit(1)

print(
    f"ok: {name}, {size} bytes, sha256 {sha[:12]}…, version {version} in all six languages and in install.sh, "
    f"manifest describing {len((manifest or {}).get('artifacts') or [])} artifacts"
)
