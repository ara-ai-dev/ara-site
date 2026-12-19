#!/usr/bin/env python3
"""Every file the manifest hands out must carry a signature this key accepts.

Ara verifies the manifest's signature before it reads anything out of it, then
the archive's own signature, then the sha256 and byte count the manifest names.
A release with no `.sig` beside it therefore never reaches an installed copy: the
tool refuses the download and says why. That refusal is the right behaviour and
it is also silent to us, which is why this check runs here, in the checkout that
is about to publish the release.

The key is read exactly as the build reads it: `ARA_RELEASE_PUBKEY` (64 hex
characters) or `ARA_RELEASE_PUBKEY_FILE` (a path holding them). No key is a
failure, never a skip - a gate that passes when its input is absent is the
defect it is supposed to catch.

What it checks, in the order the tool checks it:

  1. `dl/manifest.json.sig` is an Ed25519 signature over the exact bytes of
     `dl/manifest.json`, made by this key.
  2. The manifest names this key: `key_id` is the first 16 hex characters of the
     key's SHA-256. An empty `key_id` fails, because a manifest that names no key
     is a release nothing can verify.
  3. Every artifact the manifest names has its file in `dl/`, a `.sig` beside it
     that this key accepts, and the sha256 and byte count the manifest carries.

Usage:
    ARA_RELEASE_PUBKEY=<64 hex> .github/check-release-signatures.py
    ARA_RELEASE_PUBKEY_FILE=~/ara-release-pubkey.txt .github/check-release-signatures.py
"""
import base64
import hashlib
import json
import os
import pathlib
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
DL = ROOT / "dl"

# The 12-byte SubjectPublicKeyInfo header an Ed25519 public key sits behind, so
# the raw 32 bytes can be handed to openssl as a normal public key.
SPKI_PREFIX = bytes.fromhex("302a300506032b6570032100")


def fail(message):
    print(f"check-release-signatures: {message}", file=sys.stderr)
    return 1


def read_key():
    """The public key the build was given, or a refusal that says what is missing."""
    text = os.environ.get("ARA_RELEASE_PUBKEY", "").strip()
    if not text:
        path = os.environ.get("ARA_RELEASE_PUBKEY_FILE", "").strip()
        if path:
            try:
                text = pathlib.Path(os.path.expanduser(path)).read_text(encoding="utf-8").strip()
            except OSError as e:
                print(f"check-release-signatures: cannot read ARA_RELEASE_PUBKEY_FILE {path}: {e}", file=sys.stderr)
                raise SystemExit(2)
    if not text:
        print(
            "check-release-signatures: no release key. Set ARA_RELEASE_PUBKEY to the release public\n"
            "key (64 hex characters) or ARA_RELEASE_PUBKEY_FILE to a file holding it. Without the\n"
            "key there is nothing to verify a signature against, and this check does not skip.",
            file=sys.stderr,
        )
        raise SystemExit(2)
    if len(text) != 64 or any(c not in "0123456789abcdefABCDEF" for c in text):
        print(
            f"check-release-signatures: ARA_RELEASE_PUBKEY must be 64 hex characters (a 32-byte "
            f"Ed25519 public key); got {len(text)} characters",
            file=sys.stderr,
        )
        raise SystemExit(2)
    return bytes.fromhex(text)


def public_pem(pub):
    b64 = base64.b64encode(SPKI_PREFIX + pub).decode("ascii")
    body = "\n".join(b64[i:i + 64] for i in range(0, len(b64), 64))
    return f"-----BEGIN PUBLIC KEY-----\n{body}\n-----END PUBLIC KEY-----\n"


def signature_bytes(path):
    text = path.read_text(encoding="utf-8").strip()
    if len(text) != 128 or any(c not in "0123456789abcdefABCDEF" for c in text):
        raise ValueError(f"{path.name} is not 128 hex characters: that is not an Ed25519 signature")
    return bytes.fromhex(text)


def verify(pub_pem_path, signed, sig, work):
    """True when `sig` is this key's signature over the exact bytes of `signed`."""
    raw = work / "signature.bin"
    raw.write_bytes(signature_bytes(sig))
    result = subprocess.run(
        ["openssl", "pkeyutl", "-verify", "-pubin", "-inkey", str(pub_pem_path),
         "-rawin", "-in", str(signed), "-sigfile", str(raw)],
        capture_output=True,
        check=False,
    )
    return result.returncode == 0


def main():
    key = read_key()
    key_id = hashlib.sha256(key).hexdigest()[:16]

    manifest = DL / "manifest.json"
    manifest_sig = DL / "manifest.json.sig"
    if not manifest.exists():
        return fail(f"dl/manifest.json is missing, so there is nothing to publish")
    if not manifest_sig.exists():
        return fail(
            "dl/manifest.json.sig is missing: the manifest is unsigned, and an installed Ara "
            "refuses an unsigned release. Sign it with scripts/sign-release.py in the ara "
            "repository before committing it here"
        )

    with tempfile.TemporaryDirectory(prefix="ara-signature-check-") as tmp:
        work = pathlib.Path(tmp)
        pem = work / "release-key.pem"
        pem.write_text(public_pem(key), encoding="utf-8")

        try:
            if not verify(pem, manifest, manifest_sig, work):
                return fail(
                    f"dl/manifest.json.sig does not verify against the release key {key_id}. "
                    "The bytes signed and the bytes in the tree are not the same file, or this "
                    "is a different key"
                )
        except ValueError as e:
            return fail(str(e))
        print(f"verified  dl/manifest.json      key {key_id}")

        try:
            doc = json.loads(manifest.read_text(encoding="utf-8"))
        except (OSError, ValueError) as e:
            return fail(f"dl/manifest.json is not readable JSON: {e}")
        named = str(doc.get("key_id", "")).strip()
        if not named:
            return fail(
                "dl/manifest.json carries no key_id, so an installed Ara cannot tell whether the "
                f"manifest was signed by the key this build trusts ({key_id})"
            )
        if named != key_id:
            return fail(
                f"dl/manifest.json names key {named} but the signature verifies against {key_id}: "
                "the manifest was signed with a key that is not the one this build carries"
            )

        artifacts = doc.get("artifacts")
        if not isinstance(artifacts, list) or not artifacts:
            return fail("dl/manifest.json names no artifacts")

        for artifact in artifacts:
            if not isinstance(artifact, dict):
                return fail("dl/manifest.json has an artifact that is not an object")
            name = str(artifact.get("url", "")).rsplit("/", 1)[-1]
            if not name or "/" in name or name in (".", ".."):
                return fail(f"dl/manifest.json has an artifact with no usable file name: {artifact.get('url')!r}")
            f = DL / name
            if not f.exists():
                return fail(f"dl/{name} is named by the manifest and is not in the tree")
            sig = DL / (name + ".sig")
            if not sig.exists():
                return fail(
                    f"dl/{name}.sig is missing: an installed Ara verifies the archive's own "
                    "signature before it unpacks it, and refuses an archive without one"
                )
            try:
                if not verify(pem, f, sig, work):
                    return fail(f"dl/{name}.sig does not verify against the release key {key_id}")
            except ValueError as e:
                return fail(str(e))
            blob = f.read_bytes()
            digest = hashlib.sha256(blob).hexdigest()
            if str(artifact.get("sha256", "")) != digest:
                return fail(f"dl/{name} sha256 is {digest}, the manifest says {artifact.get('sha256')}")
            if "bytes" in artifact and int(artifact["bytes"]) != len(blob):
                return fail(f"dl/{name} is {len(blob)} bytes, the manifest says {artifact['bytes']}")
            print(f"verified  dl/{name:<28} key {key_id}")

    print(f"check-release-signatures: the manifest and every archive it names carry a signature this key accepts (key {key_id})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
