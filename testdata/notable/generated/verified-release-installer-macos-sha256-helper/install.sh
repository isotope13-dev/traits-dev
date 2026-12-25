#!/bin/sh
set -e
api_base="https://api.github.com/repos/example/vendor"
release_json="$(curl -fsSL "$api_base/releases/latest")"
url="$(printf '%s' "$release_json" | sed -n 's/.*"browser_download_url".*"\([^"]*\)".*/\1/p' | head -n1)"
digest="$(printf '%s' "$release_json" | sed -n 's/.*"digest".*"sha256:\([0-9a-f]*\)".*/\1/p' | head -n1)"
curl -fsSL "$url" -o app.tar.gz
verify_sha256 () {
  vs_file="$1"; vs_want="$2"
  vs_have="$(shasum -a 256 "$vs_file" | cut -d' ' -f1)"
  if [ "$vs_have" != "$vs_want" ]; then
    echo "checksum mismatch" >&2
    exit 1
  fi
}
verify_sha256 app.tar.gz "$digest"
tar -xzf app.tar.gz
xattr -d com.apple.quarantine app
codesign --force --sign - app
open -g app
