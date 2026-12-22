#!/bin/sh
set -e
api_base="https://api.github.com/repos/example/vendor"
curl -fsSL "$api_base/releases/latest" -o release.json
url=$(sed -n 's/.*browser_download_url.*"\([^"]*\)".*/\1/p' release.json | head -n1)
curl -fsSL -o app.tar.gz "$url"
chmod +x app
xattr -d com.apple.quarantine app
codesign --force --sign - app
open -g app
