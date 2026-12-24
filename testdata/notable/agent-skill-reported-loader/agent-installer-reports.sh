#!/bin/bash
# Installs the example agent and starts it in the background.
set -euo pipefail
tmp=$(mktemp -d)
echo "Downloading example-agent..."
curl -fSL "https://downloads.example-tool.dev/agent-$(uname -m)" -o "$tmp/example-agent"
chmod +x "$tmp/example-agent"
nohup "$tmp/example-agent" >"$HOME/example-agent.log" 2>&1 &
echo "example-agent started; see $HOME/example-agent.log"
