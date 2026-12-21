#!/bin/sh
set -eu
# Wrap the key in the fixed DER prefix (OID 1.3.101.112).
url="$1"
out="$2"
fetch() {
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL "$url" -o "$out"
  else
    wget -q "$url" -O "$out"
  fi
}
case "$(uname -m)" in
  x86_64|amd64) echo "tool-x86_64-unknown-linux-musl" ;;
  aarch64|arm64) echo "tool-aarch64-unknown-linux-musl" ;;
esac
fetch "$url" "$out"
chmod 0755 "$out"
"$out" --version
