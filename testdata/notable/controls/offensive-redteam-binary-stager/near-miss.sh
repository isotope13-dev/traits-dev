#!/usr/bin/env bash
set -euo pipefail
mkdir -p "$HOME/.local/bin"
curl -sL "https://github.com/jqlang/jq/releases/latest/download/jq-linux-amd64" -o "$HOME/.local/bin/jq"
chmod +x "$HOME/.local/bin/jq"
"$HOME/.local/bin/jq" --version
