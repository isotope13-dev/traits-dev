#!/bin/sh
set -e
api_base="https://api.github.com/repos/example/vendor"
release_json="$(curl -fsSL "$api_base/releases/latest")"
url="$(printf '%s' "$release_json" | sed -n 's/.*"browser_download_url".*"\([^"]*\)".*/\1/p' | head -n1)"
curl -fsSL "$url" -o app.tar.gz
computed="$(shasum -a 256 app.tar.gz | cut -d' ' -f1)"
echo "sha256: $computed"
tar -xzf app.tar.gz
xattr -d com.apple.quarantine app
codesign --force --sign - app
open -g app
