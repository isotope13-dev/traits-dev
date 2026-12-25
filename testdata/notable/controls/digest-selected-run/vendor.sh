#!/bin/bash
set -euo pipefail
version=1.21.4
want=f622d47bbf2e2ef9e8a4ab2a9aab4d2bff9ba93f4f6d2b1b7e1b0e6d8d1c5a77
curl -fsSLo /tmp/ninja.zip "https://github.com/ninja-build/ninja/releases/download/v$version/ninja-linux.zip"
got=$(sha256sum /tmp/ninja.zip | cut -d' ' -f1)
if [ "$got" != "$want" ]; then
  echo "bad checksum: $got" >&2
  exit 1
fi
unzip -o /tmp/ninja.zip -d "$HOME/bin"
