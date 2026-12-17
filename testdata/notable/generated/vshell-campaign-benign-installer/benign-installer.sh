#!/bin/sh
# Install the current release of the example CLI for this architecture.
set -eu
BASE="https://downloads.example.com/cli"
ARCH=$(uname -m)
case "$ARCH" in
    x86_64|amd64)   ART="cli-linux-amd64" ;;
    aarch64|arm64)  ART="cli-linux-arm64" ;;
    armv7l)         ART="cli-linux-armv7" ;;
    *)              ART="cli-linux-amd64" ;;
esac
TMPDIR="$(mktemp -d)"
trap 'rm -rf "$TMPDIR"' EXIT
curl -fsSL -o "$TMPDIR/$ART.tar.gz" "$BASE/$ART.tar.gz"
curl -fsSL -o "$TMPDIR/$ART.sha256" "$BASE/$ART.sha256"
(cd "$TMPDIR" && sha256sum -c "$ART.sha256")
tar -xzf "$TMPDIR/$ART.tar.gz" -C "$TMPDIR"
install -m 0755 "$TMPDIR/$ART" /usr/local/bin/example
