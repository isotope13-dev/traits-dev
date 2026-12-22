#!/bin/sh
# Benign near-miss shell installer: multiarch official HTTPS release installer
BASE=https://releases.example.com/cli/v1.4.0
TMP_BIN=/tmp/example-cli
arch=$(uname -m 2>/dev/null)
case "$arch" in
  x86_64|amd64) PKG=cli-linux-amd64 ;;
  aarch64|arm64) PKG=cli-linux-arm64 ;;
  armv7*) PKG=cli-linux-armv7 ;;
  *) exit 1 ;;
esac
rm -f "$TMP_BIN"
curl -fsSL -o "$TMP_BIN" "$BASE/$PKG"
chmod 755 "$TMP_BIN"
install -m 0755 "$TMP_BIN" /usr/local/bin/example-cli
