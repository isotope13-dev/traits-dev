#!/usr/bin/env bash
set -eu
case "${HOSTTYPE}" in
  aarch64) asset="tool-arm64" ;;
  *) asset="tool-amd64" ;;
esac
work="$(mktemp -d)"
aria2c --quiet -d "$work" -o "$asset" "https://github.com/example/tool/releases/latest/download/${asset}"
install -m 755 "$work/$asset" "$HOME/.local/bin/tool"
rm -rf "$work"
echo "Installed to ~/.local/bin/tool"
