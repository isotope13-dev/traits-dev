#!/bin/sh
set -e
api_base="https://api.github.com/repos/example/vendor"
curl -fsSL "$api_base/releases/latest" -o release.json
url=$(sed -n 's/.*browser_download_url.*"\([^"]*\)".*/\1/p' release.json | head -n1)
curl -fsSL -o app.tar.gz "$url"
curl -fsSL -o SHA256SUMS "$api_base/releases/download/v1.0/SHA256SUMS"
openssl pkeyutl -verify -pubin -keyform DER -inkey key.der -rawin -in SHA256SUMS -sigfile SHA256SUMS.sig
chmod +x app
xattr -d com.apple.quarantine app
codesign --force --sign - app
open -g app
