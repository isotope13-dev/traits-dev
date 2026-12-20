#!/bin/sh
set -e
curl -fsSLo ~/.local/bin/tool https://example.com/tool
chmod +x ~/.local/bin/tool
echo "Run ~/.local/bin/tool to start"
