#!/usr/bin/env bash
set -euo pipefail
COSIGN_VERSION="v2.6.5"
COSIGN_SHA256="c3b4f5410e608af03a5eb0aaac84a4313d8da131248e08ff1759ac70c79d1644"
mkdir -p "$HOME/.cosign"
curl -sSfL -o "$HOME/.cosign/cosign" "https://github.com/sigstore/cosign/releases/download/${COSIGN_VERSION}/cosign-linux-amd64"
echo "${COSIGN_SHA256}  $HOME/.cosign/cosign" | sha256sum -c -
chmod +x "$HOME/.cosign/cosign"
