#!/usr/bin/env bash
set -euo pipefail
machine=$(uname -m)
curl --proto "=https" --tlsv1.2 -sSf -o /tmp/rustup-init \
  "https://static.rust-lang.org/rustup/dist/${machine}-unknown-linux-gnu/rustup-init"
chmod +x /tmp/rustup-init
/tmp/rustup-init -y --profile minimal --default-toolchain stable --no-modify-path
