#!/bin/sh
# Ara installer.
#
#   curl -fsSL <url>/install.sh | sh
#
# It is meant to be read before it is run: no sudo, no writes outside the
# install directory, nothing removed that it did not put there. Running it twice
# is the same as running it once.
set -eu

VERSION="0.5.0"
BASE="${ARA_BASE_URL:-https://ara-ai-dev.github.io/ara-site/dl}"
PREFIX="${ARA_PREFIX:-$HOME/.local}"
OPT_DIR="$PREFIX/opt/ara"
BIN_DIR="$PREFIX/bin"

say() { printf '%s\n' "$*"; }
die() { printf 'ara installer: %s\n' "$*" >&2; exit 1; }

# --- what this machine is ---------------------------------------------------
os="$(uname -s 2>/dev/null || echo unknown)"
arch="$(uname -m 2>/dev/null || echo unknown)"

case "$os" in
  Linux) ;;
  Darwin)
    die "there is no macOS build published yet. Linux x86_64 is the only platform with a file on the download page." ;;
  *)
    die "unsupported system: $os. Only Linux is built and tested today." ;;
esac

case "$arch" in
  x86_64|amd64) ;;
  aarch64|arm64)
    die "no build for $arch yet: the published file is x86_64 only. I will not guess and give you a binary that cannot run." ;;
  *)
    die "unsupported architecture: $arch. The published file is x86_64 only." ;;
esac

# --- tools ------------------------------------------------------------------
if command -v curl >/dev/null 2>&1; then
  fetch() { curl -fsSL "$1" -o "$2"; }
elif command -v wget >/dev/null 2>&1; then
  fetch() { wget -qO "$2" "$1"; }
else
  die "curl or wget is required to download Ara, and neither is on PATH."
fi

if command -v sha256sum >/dev/null 2>&1; then
  digest() { sha256sum "$1" | cut -d' ' -f1; }
elif command -v shasum >/dev/null 2>&1; then
  digest() { shasum -a 256 "$1" | cut -d' ' -f1; }
else
  die "sha256sum or shasum is required: the download is checked before it is unpacked, so this cannot be skipped."
fi

name="ara-v$VERSION-linux-x86_64.tar.gz"
url="$BASE/$name"
sha_url="$url.sha256"

tmp="$(mktemp -d "${TMPDIR:-/tmp}/ara-install.XXXXXX")"
trap 'rm -rf "$tmp"' EXIT INT TERM

say "Ara $VERSION"
say "  from   $url"
say "  into   $OPT_DIR"
say ""

say "downloading"
fetch "$url" "$tmp/$name" || die "could not download $url"
fetch "$sha_url" "$tmp/$name.sha256" || die "could not download $sha_url"

expected="$(cut -d' ' -f1 "$tmp/$name.sha256" | head -n1)"
actual="$(digest "$tmp/$name")"

if [ -z "$expected" ]; then
  die "the checksum file was empty, so the download could not be checked. Nothing was installed."
fi
if [ "$expected" != "$actual" ]; then
  say "" >&2
  say "ara installer: the download does not match its published checksum." >&2
  say "  published  $expected" >&2
  say "  downloaded $actual" >&2
  say "Nothing was unpacked and nothing was installed." >&2
  exit 1
fi
say "  checksum ok  $actual"

say "unpacking"
# Unpack beside the install, never over it. This used to delete the working
# install first and unpack second, so an archive that failed halfway - a full
# disk, an interrupted write - left the person with no binary and no previous
# version, while the page promises the previous release is still there.
mkdir -p "$BIN_DIR" || die "could not create $BIN_DIR"
stage="$PREFIX/opt/.ara-stage.$$"
rm -rf "$stage"
mkdir -p "$stage" || die "could not make a staging directory under $PREFIX"
if ! tar -xzf "$tmp/$name" -C "$stage"; then
  rm -rf "$stage"
  die "the archive did not unpack. Nothing was changed: the previous release, if any, is still installed."
fi
if [ ! -f "$stage/ara" ]; then
  rm -rf "$stage"
  die "the archive did not contain the ara binary. Nothing was changed: the previous release, if any, is still installed."
fi
chmod 755 "$stage/ara"
# Swap only once the new tree is complete. The old one is moved aside first and
# put back if the swap itself fails.
old="$PREFIX/opt/.ara-old.$$"
if [ -d "$OPT_DIR" ]; then
  rm -rf "$old"
  mv "$OPT_DIR" "$old" || die "could not move the previous release aside; nothing was changed"
fi
if ! mv "$stage" "$OPT_DIR"; then
  [ -d "$old" ] && mv "$old" "$OPT_DIR"
  die "could not move the new release into place. The previous release is still installed."
fi
rm -rf "$old"
ln -sf "$OPT_DIR/ara" "$BIN_DIR/ara"

# The menu entry and the icons, in the places a desktop reads. A machine with no
# applications directory still gets a working binary; it just has no menu entry.
APP_DIR="$PREFIX/share/applications"
ICON_DIR="$PREFIX/share/icons/hicolor"
if [ -f "$OPT_DIR/ara.desktop" ]; then
  mkdir -p "$APP_DIR"
  cp "$OPT_DIR/ara.desktop" "$APP_DIR/ara.desktop"
  for png in "$OPT_DIR"/icons/ara-*.png; do
    [ -e "$png" ] || continue
    size="$(basename "$png" .png)"; size="${size#ara-}"
    mkdir -p "$ICON_DIR/${size}x${size}/apps"
    cp "$png" "$ICON_DIR/${size}x${size}/apps/ara.png"
  done
  command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APP_DIR" >/dev/null 2>&1 || true
  command -v gtk-update-icon-cache >/dev/null 2>&1 && gtk-update-icon-cache -q -t "$ICON_DIR" >/dev/null 2>&1 || true
fi

say ""
say "installed"
say "  binary  $OPT_DIR/ara"
say "  on PATH $BIN_DIR/ara"
# The version is not read by running the binary: this script tells people it can
# be read before it is run, so it does not execute what it just downloaded.
[ -f "$APP_DIR/ara.desktop" ] && say "  menu    $APP_DIR/ara.desktop"

case ":$PATH:" in
  *":$BIN_DIR:"*) ;;
  *)
    say ""
    say "  $BIN_DIR is not on your PATH. Add it with:"
    say "    export PATH=\"$BIN_DIR:\$PATH\""
    ;;
esac

say ""
say "Next: run \`ara\` and it will ask how you want to power it: your own API key,"
say "or a model downloaded onto this machine. Nothing else is needed to start."
