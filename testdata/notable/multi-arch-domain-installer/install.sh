#!/bin/sh
# Installs the release binary for this CPU from the project's download host.
set -e

VERSION="2.4.1"
BASE="https://releases.example.org/tool/$VERSION"
DEST="${HOME}/.local/bin/tool"

case "$(uname -m)" in
    x86_64) ARCH="x86_64" ;;
    aarch64) ARCH="arm64" ;;
    armv7l) ARCH="arm7" ;;
    *) echo "unsupported CPU" >&2; exit 1 ;;
esac

TMP="$(mktemp)"
if command -v curl >/dev/null 2>&1; then
    curl -fsSL "$BASE/tool-$ARCH" -o "$TMP"
else
    wget -q "$BASE/tool-$ARCH" -O "$TMP"
fi
chmod +x "$TMP"
mkdir -p "$(dirname "$DEST")"
mv "$TMP" "$DEST"
"$DEST" --version
